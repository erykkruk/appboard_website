import { describe, expect, it } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

const CONTENT_DIR = join(import.meta.dir, "content");
const APP_DIR = join(import.meta.dir, "..", "..", "app");
const PUBLIC_DIR = join(import.meta.dir, "..", "..", "..", "public");

/** A string that is a path on this site and nothing else. */
const INTERNAL_PATH = /^\/(?!\/)\S*$/;

const routes = new Set(
  [...new Bun.Glob("**/page.tsx").scanSync(APP_DIR)].map(
    (file) => `/${file.replace(/\/?page\.tsx$/, "")}`,
  ),
);

function findPaths(value: unknown, trail: string): [trail: string, path: string][] {
  if (typeof value === "string") {
    return INTERNAL_PATH.test(value) ? [[trail, value]] : [];
  }

  if (typeof value !== "object" || value === null) {
    return [];
  }

  return Object.entries(value).flatMap(([key, child]) =>
    findPaths(child, `${trail}.${key}`),
  );
}

function isDead(path: string): boolean {
  const [pathname] = path.split(/[?#]/);

  return !routes.has(pathname) && !existsSync(join(PUBLIC_DIR, pathname));
}

describe("links in the content files", () => {
  for (const file of new Bun.Glob("*.ts").scanSync(CONTENT_DIR)) {
    it(`${file} points only at pages and files that exist`, async () => {
      const content = await import(join(CONTENT_DIR, file));
      const dead = findPaths(content, file)
        .filter(([, path]) => isDead(path))
        .map(([trail, path]) => `${trail} -> ${path}`);

      expect(dead).toEqual([]);
    });
  }

  it("finds the links it is meant to check", async () => {
    const { HOME_CONTENT } = await import("./content/home");
    const paths = findPaths(HOME_CONTENT.de, "de").map(([, path]) => path);

    expect(paths).toContain("/de/docs");
    expect(isDead("/de/docs#top")).toBe(false);
    expect(isDead("/de/docs/no-such-guide")).toBe(true);
  });
});
