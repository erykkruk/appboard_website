import { DocsLayout } from "@/components/layout/docs-layout";
import { getDocPage } from "@/lib/docs";
import { buildAlternates } from "@/lib/i18n/routes";
import { buildPageMetadata } from "@/lib/seo";

import type { Metadata } from "next";
import type { JSX } from "react";

const SLUG = "security";
const page = getDocPage(SLUG);

export const metadata: Metadata = buildPageMetadata({
  description: page?.description ?? "",
  languages: buildAlternates(`/docs/${SLUG}`),
  path: `/docs/${SLUG}`,
  title: page?.title,
});

export default function SecurityPage(): JSX.Element {
  return (
    <DocsLayout slug={SLUG}>
      <p>
        Store credentials - your App Store Connect API key and Google Play service
        account - are the most sensitive data in AppBoard. They are always
        encrypted before they are stored. By default the server holds the key. If
        you turn on the optional vault, your passphrase protects it instead.
      </p>

      <h2>The default: a server key</h2>
      <p>
        AppBoard encrypts store credentials with a server key that is kept outside
        the database, so a copy of the database alone does not reveal them. There
        is nothing to set up and nothing to unlock. In this mode the server can
        decrypt the credentials whenever it needs to talk to a store for you.
      </p>

      <h2>The optional vault</h2>
      <p>
        For end-to-end encryption, open Settings, find the{" "}
        <strong>Encryption Vault</strong> card and choose{" "}
        <strong>Enable encryption</strong>. Your browser creates a new encryption
        key and locks it with a <strong>passphrase you set</strong>. The
        passphrase never leaves your browser. Credentials you saved earlier are
        encrypted again with the new key, and the vault covers every store
        connection in your workspace.
      </p>

      <h2>Unlocking</h2>
      <p>
        You unlock the vault by entering your passphrase. While it&apos;s locked,
        AppBoard can&apos;t decrypt your keys, so changes to connected apps and
        any action that needs to reach a store are refused, and the interface
        prompts you to unlock first. Background jobs that need your keys, such as
        the daily review sync, are skipped. Apps added from a store link have no
        credentials and keep working.
      </p>
      <p>
        While the vault is unlocked, the server keeps the key in memory and uses
        it to talk to your stores. It drops the key when you lock the vault, after
        30 minutes without use, or when the server restarts.
      </p>

      <h2>Turning the vault off</h2>
      <p>
        <strong>Disable encryption</strong> encrypts your credentials with the
        server key again and removes the vault. You need to unlock it first. Your
        store connections stay as they are.
      </p>

      <h2>Resetting the vault</h2>
      <p>
        If you forget the passphrase, the only path forward is a reset - and a
        reset <strong>wipes the vault and every stored credential</strong>. There
        is no recovery code and no backdoor; that&apos;s what makes the vault
        end-to-end encrypted. Your apps, drafts and history stay. After a reset
        you reconnect your stores, and you can turn the vault on again with a new
        passphrase.
      </p>

      <blockquote>
        <p>
          <strong>Heads up:</strong>{" "}
          resetting the vault permanently destroys all
          stored credentials with no recovery. Keep your passphrase in a password
          manager, and only reset if you&apos;re prepared to reconnect every
          store.
        </p>
      </blockquote>

      <h2>Practical tips</h2>
      <ul>
        <li>
          If you use the vault, save the passphrase in a password manager before
          you enable it.
        </li>
        <li>
          Expect to unlock the vault again when you come back after a longer
          break.
        </li>
        <li>
          Losing the .p8 or service account JSON isn&apos;t catastrophic - you can
          revoke and regenerate them at the store and re-add the connection.
        </li>
      </ul>
    </DocsLayout>
  );
}
