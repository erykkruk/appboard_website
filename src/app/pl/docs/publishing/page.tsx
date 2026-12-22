import { DocsLayout } from "@/components/layout/docs-layout";
import { ScreenshotFrame } from "@/components/ui";
import { getDocPagePl } from "@/lib/i18n/content/docs";
import { buildAlternates } from "@/lib/i18n/routes";
import { buildPageMetadata } from "@/lib/seo";

import type { Metadata } from "next";
import type { JSX } from "react";

const SLUG = "publishing";
const page = getDocPagePl(SLUG);

export const metadata: Metadata = buildPageMetadata({
  description: page?.description ?? "",
  languages: buildAlternates(`/docs/${SLUG}`),
  locale: "pl_PL",
  path: `/pl/docs/${SLUG}`,
  title: "Publikowanie w App Store i Google Play",
});

export default function PublishingPlPage(): JSX.Element {
  return (
    <DocsLayout locale="pl" slug={SLUG}>
      <p>
        Publikowanie to świadomy krok, który wysyła Twoje drafty tekstów do
        sklepu. Dopóki nie opublikujesz, edytowane teksty listingu zostają
        lokalnie w AppBoard. Ze screenshotami jest inaczej: wgrany obraz trafia do sklepu od
        razu, zobacz{" "}
        <a href="/pl/docs/screenshots">Screenshoty i grafiki</a>.
      </p>
      <p>
        Nazwy i opisy produktów in-app i subskrypcji, linia copyright oraz dane
        dla App Review nie mają draftu: trafiają do sklepu, gdy AppBoard je
        zapisze.
      </p>

      <ScreenshotFrame
        alt="Strona publikacji w AppBoard z oczekującymi zmianami i opcjami wysyłki dla każdego sklepu"
        src="/images/panel/app-publish.png"
      />

      <h2>Przejrzyj oczekujące zmiany</h2>
      <p>
        Strona publikacji wypisuje każdą oczekującą zmianę per pole i per język,
        więc dokładnie widzisz, co zostanie wysłane, zanim to zatwierdzisz. Zmiany
        zgodne z aktualną wartością w sklepie nie są wypisywane, pokazują się
        tylko realne różnice.
      </p>

      <h2>Google Play</h2>
      <p>W aplikacjach z Play możesz:</p>
      <ul>
        <li>
          <strong>Wysłać jako draft</strong>, czyli zapisać zmiany w Play Console bez
          zgłaszania ich do weryfikacji, żeby zgłosić je stamtąd. Google nie
          przyjmuje tego w każdej aplikacji: gdy odmówi, zmiany od razu idą do
          weryfikacji. Jeśli nie mogą trafić do sklepu zaraz po zatwierdzeniu,
          przed wysłaniem włącz managed publishing w Play Console.
        </li>
        <li>
          <strong>Zgłosić zmiany do weryfikacji</strong>, czyli przekazać
          aktualizację do Google.
        </li>
      </ul>
      <p>
        To, czy zatwierdzona zmiana pójdzie od razu na żywo, czy poczeka, zależy od
        managed publishing w Twoim Play Console (wyłączone: trafia do sklepu
        automatycznie, włączone: czeka, aż ją tam opublikujesz), a nie od AppBoard.
      </p>

      <h2>App Store</h2>
      <p>
        W aplikacjach z App Store AppBoard wysyła lokalizacje wersji dla zmienionych
        języków z powrotem do App Store Connect. Osobna akcja pozwala opublikować
        wszystkie lokalizacje wersji w stanie dirty naraz, gdy pracujesz na wielu
        lokalizacjach.
      </p>

      <h2>Publikowanie wsadowe</h2>
      <p>
        Gdy wysyłasz kilka pozycji razem, AppBoard traktuje je jako paczkę i zwraca{" "}
        <strong>raport dla każdej pozycji</strong>: każdy język pokazuje, czy się udało, czy nie, więc jedna odrzucona pozycja nie zostawia
        Cię z pytaniem o resztę.
      </p>

      <blockquote>
        <p>
          <strong>Uwaga:</strong> publikowanie wysyła dane do żywego sklepu.
          Najpierw przejrzyj listę oczekujących zmian i pamiętaj, że to, co dzieje
          się po zatwierdzeniu przez Google, zależy od trybu publikacji w Twoim Play
          Console.
        </p>
      </blockquote>

      <h2>Po publikacji</h2>
      <p>
        Teksty edytowane na stronie Text &amp; keywords są zapisywane przy
        publikacji. Zajrzyj do sekcji{" "}
        <a href="/pl/docs/history-and-rollback">Historia i rollback</a>, żeby
        zobaczyć diff przed i po dla każdego pola i języka oraz przywrócić starą
        wartość jako draft. Historia nie obejmuje screenshotów ani tekstów
        edytowanych na stronie wersji App Store, więc zachowaj ich kopię.
      </p>
    </DocsLayout>
  );
}
