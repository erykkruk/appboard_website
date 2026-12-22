import { DocsLayout } from "@/components/layout/docs-layout";
import { getDocPagePl } from "@/lib/i18n/content/docs";
import { buildAlternates } from "@/lib/i18n/routes";
import { buildPageMetadata } from "@/lib/seo";

import type { Metadata } from "next";
import type { JSX } from "react";

const SLUG = "security";
const page = getDocPagePl(SLUG);

export const metadata: Metadata = buildPageMetadata({
  description: page?.description ?? "",
  languages: buildAlternates(`/docs/${SLUG}`),
  locale: "pl_PL",
  path: `/pl/docs/${SLUG}`,
  title: page?.title,
});

export default function SecurityPlPage(): JSX.Element {
  return (
    <DocsLayout locale="pl" slug={SLUG}>
      <p>
        Dane dostępowe do sklepów, czyli Twój API key do App Store Connect i
        service account Google Play, to najbardziej wrażliwe dane w AppBoard.
        Zawsze są szyfrowane, zanim zostaną zapisane. Domyślnie klucz trzyma
        serwer. Jeśli włączysz opcjonalny sejf (vault), klucz jest chroniony Twoim
        passphrase.
      </p>

      <h2>Domyślnie: klucz serwera</h2>
      <p>
        AppBoard szyfruje dane dostępowe do sklepów kluczem serwera, który leży
        poza bazą danych, więc sama kopia bazy ich nie ujawnia. Nie musisz niczego
        ustawiać ani odblokowywać. W tym trybie serwer może odszyfrować dane
        dostępowe zawsze, gdy łączy się ze sklepem w Twoim imieniu.
      </p>

      <h2>Opcjonalny sejf</h2>
      <p>
        Jeśli chcesz szyfrowania end-to-end, otwórz ustawienia, znajdź kartę{" "}
        <strong>Encryption Vault</strong> i wybierz{" "}
        <strong>Enable encryption</strong>. Przeglądarka tworzy nowy klucz
        szyfrujący i zamyka go za pomocą{" "}
        <strong>passphrase, które sam ustawiasz</strong>. Passphrase nigdy nie
        opuszcza przeglądarki. Dane dostępowe zapisane wcześniej są szyfrowane
        ponownie nowym kluczem, a sejf obejmuje wszystkie połączenia ze sklepami w
        Twoim workspace.
      </p>

      <h2>Odblokowywanie</h2>
      <p>
        Sejf odblokowujesz, wpisując swoje passphrase. Gdy jest zamknięty,
        AppBoard nie potrafi odszyfrować Twoich kluczy, więc zmiany w podłączonych
        aplikacjach i każda akcja wymagająca kontaktu ze sklepem są odrzucane, a
        interfejs prosi o wcześniejsze odblokowanie. Zadania w tle, które
        potrzebują kluczy, na przykład codzienna synchronizacja opinii, są
        pomijane. Aplikacje dodane z linku do sklepu nie mają danych dostępowych i
        działają dalej.
      </p>
      <p>
        Gdy sejf jest odblokowany, serwer trzyma klucz w pamięci i używa go do
        kontaktu z Twoimi sklepami. Usuwa go, gdy zamkniesz sejf, po 30 minutach
        bez użycia albo po restarcie serwera.
      </p>

      <h2>Wyłączenie sejfu</h2>
      <p>
        <strong>Disable encryption</strong> szyfruje dane dostępowe z powrotem
        kluczem serwera i usuwa sejf. Najpierw trzeba go odblokować. Połączenia ze
        sklepami zostają bez zmian.
      </p>

      <h2>Reset sejfu</h2>
      <p>
        Jeśli zapomnisz passphrase, jedyne wyjście to reset, a reset{" "}
        <strong>czyści sejf i wszystkie zapisane dane dostępowe</strong>. Nie ma
        kodu odzyskiwania ani żadnej furtki i właśnie to sprawia, że sejf jest
        szyfrowany end-to-end. Aplikacje, drafty i historia zostają. Po resecie
        podłączasz sklepy od nowa, a sejf możesz włączyć ponownie z nowym
        passphrase.
      </p>

      <blockquote>
        <p>
          <strong>Uwaga:</strong> reset sejfu bezpowrotnie niszczy wszystkie
          zapisane dane dostępowe, bez możliwości odzyskania. Trzymaj passphrase w
          menedżerze haseł i resetuj tylko wtedy, gdy jesteś gotowy podłączyć
          każdy sklep od nowa.
        </p>
      </blockquote>

      <h2>Praktyczne wskazówki</h2>
      <ul>
        <li>
          Jeśli używasz sejfu, zapisz passphrase w menedżerze haseł, zanim go
          włączysz.
        </li>
        <li>
          Licz się z tym, że po dłuższej przerwie sejf trzeba odblokować ponownie.
        </li>
        <li>
          Utrata pliku .p8 albo JSON-a service accounta nie jest katastrofą, bo
          możesz je unieważnić i wygenerować ponownie w sklepie, a potem dodać
          połączenie jeszcze raz.
        </li>
      </ul>
    </DocsLayout>
  );
}
