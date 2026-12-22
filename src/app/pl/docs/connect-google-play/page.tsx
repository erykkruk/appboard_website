import { DocsLayout } from "@/components/layout/docs-layout";
import { getDocPagePl } from "@/lib/i18n/content/docs";
import { buildAlternates } from "@/lib/i18n/routes";
import { buildPageMetadata } from "@/lib/seo";

import type { Metadata } from "next";
import type { JSX } from "react";

const SLUG = "connect-google-play";
const page = getDocPagePl(SLUG);

export const metadata: Metadata = buildPageMetadata({
  description: page?.description ?? "",
  languages: buildAlternates(`/docs/${SLUG}`),
  locale: "pl_PL",
  path: `/pl/docs/${SLUG}`,
  title: page?.title,
});

export default function ConnectGooglePlayPlPage(): JSX.Element {
  return (
    <DocsLayout locale="pl" slug={SLUG}>
      <p>
        AppBoard łączy się z Google Play przez service account, którego zapraszasz
        do swojego Play Console. Klucz JSON tego service accounta to dane
        dostępowe, których AppBoard używa do czytania i aktualizowania Twoich
        listingów.
      </p>

      <h2>Utwórz i zaproś service account</h2>
      <ol>
        <li>
          W projekcie Google Cloud włącz Google Play Developer API i Google Play
          Developer Reporting API. Przez to drugie AppBoard znajduje Twoje
          aplikacje. Potem utwórz service account i wygeneruj dla niego{" "}
          <strong>klucz JSON</strong>.
        </li>
        <li>
          W Play Console, w sekcji <strong>Users and permissions</strong>, zaproś
          adres e-mail service accounta i nadaj mu uprawnienia View app
          information, Manage store presence oraz, jeśli chcesz czytać opinie
          i odpowiadać na nie w AppBoard, Reply to reviews.
        </li>
        <li>
          Zacznij nowe połączenie z Google Play w AppBoard i wgraj klucz JSON.
          Zostanie <a href="/pl/docs/security">zaszyfrowany</a>, zanim trafi do
          bazy.
        </li>
      </ol>
      <p>
        Gdy połączenie jest gotowe, otwórz każdą aplikację i kliknij Sync All,
        żeby wczytać jej teksty. Gdy skończy, kliknij jeszcze raz, żeby wczytać
        screenshoty we wszystkich językach. Zrób to, zanim otworzysz Text &amp;
        keywords.
      </p>

      <h2>Ręczna rejestracja aplikacji w wersji draft</h2>
      <p>
        AppBoard znajduje Twoje aplikacje przez Google Play Developer Reporting
        API. To API nie pokazuje aplikacji w wersji draft, które nie miały jeszcze
        żadnego wydania, więc nie zaimportują się automatycznie.
      </p>
      <p>
        Dla nich AppBoard wspiera{" "}
        <strong>ręczną rejestrację pakietu</strong>. Najpierw wgraj app bundle tej
        aplikacji w Play Console, bo API Google działa tylko z aplikacjami, które
        mają już wgrany build. Potem podaj package name aplikacji i sprawdź, czy
        pojawiła się na dashboardzie. Aplikacje już zaimportowane zostają. Od tej chwili AppBoard nie
        szuka już sam nowych aplikacji w tym połączeniu, więc każdą kolejną też
        dodaj po package name.
      </p>

      <h2>Pełny re-import</h2>
      <p>
        Jeśli Twoje lokalne aplikacje rozjechały się z tym, co jest na koncie, na
        przykład zostały nieaktualne wpisy, konsola została przeorganizowana albo
        po prostu chcesz zacząć od zera, uruchom{" "}
        <strong>pełny re-import</strong>. AppBoard czyści lokalnie zapisane
        aplikacje dla tego sklepu i pobiera na nowo listę aplikacji. Potem otwórz
        każdą aplikację i kliknij Sync All, żeby wczytać jej teksty. Gdy skończy,
        kliknij jeszcze raz, żeby wczytać screenshoty we wszystkich językach. Zrób
        to, zanim otworzysz Text &amp; keywords.
      </p>
      <p>
        Jeśli zmieniło się tylko coś w Play Console, kliknij w aplikacji Sync All.
        W języku, który był już edytowany w AppBoard, edytor zachowuje Twój tekst,
        więc kliknij &quot;store version&quot; przy polu na stronie Text &amp;
        keywords, żeby wziąć nowy. To, które screenshoty są w sklepie i w jakiej
        kolejności, sprawdzaj w Play Console.
      </p>

      <blockquote>
        <p>
          <strong>Uwaga:</strong> pełny re-import usuwa lokalne aplikacje dla
          danego sklepu, zanim pobierze je ponownie. Razem z nimi znika
          bezpowrotnie wszystko, co istnieje tylko w AppBoard: nieopublikowane
          drafty, historia zmian, śledzone słowa kluczowe z historią pozycji,
          sceny z edytora, profile ASO i przypisanie do grup aplikacji.
        </p>
        <p>
          Ręcznie zarejestrowane package names zostają zapisane w połączeniu.
          Dopóki jakieś są, re-import pobiera tylko te aplikacje, więc pozostałe
          zarejestruj wcześniej po package name.
        </p>
      </blockquote>

      <h2>Publikowanie do Play</h2>
      <p>
        Gdy <a href="/pl/docs/publishing">publikujesz</a>, AppBoard może wysłać
        Twoje zmiany jako draft albo zgłosić je do weryfikacji. Gdy Google
        nie przyjmie draftu w Twojej aplikacji, zmiany od razu idą do weryfikacji.
        To, co dzieje się z nimi po zatwierdzeniu przez Google, ustawiasz w Play Console:
        gdy managed publishing jest wyłączone, trafiają do sklepu automatycznie, a
        gdy jest włączone, czekają, aż je tam opublikujesz.
      </p>
    </DocsLayout>
  );
}
