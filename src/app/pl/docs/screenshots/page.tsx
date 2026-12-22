import { DocsLayout } from "@/components/layout/docs-layout";
import { ScreenshotFrame } from "@/components/ui";
import { getDocPagePl } from "@/lib/i18n/content/docs";
import { buildAlternates } from "@/lib/i18n/routes";
import { buildPageMetadata } from "@/lib/seo";

import type { Metadata } from "next";
import type { JSX } from "react";

const SLUG = "screenshots";
const page = getDocPagePl(SLUG);

export const metadata: Metadata = buildPageMetadata({
  description: page?.description ?? "",
  languages: buildAlternates(`/docs/${SLUG}`),
  locale: "pl_PL",
  path: `/pl/docs/${SLUG}`,
  title: page?.title,
});

export default function ScreenshotsPlPage(): JSX.Element {
  return (
    <DocsLayout locale="pl" slug={SLUG}>
      <p>
        Screenshoty w sklepie są uporządkowane według typu urządzenia i języka.
        App Store przyjmuje tylko dokładne wymiary w pikselach, Google Play cały
        zakres. AppBoard pokazuje wymagania od razu przy slocie i ma wbudowany
        edytor, który eksportuje w odpowiednim rozmiarze.
      </p>

      <ScreenshotFrame
        alt="Menedżer screenshotów w AppBoard pogrupowany według typu urządzenia i języka, z wbudowanym edytorem"
        src="/images/panel/app-screenshots-en.png"
      />

      <h2>Typy urządzeń i języki</h2>
      <p>
        Screenshoty są grupowane per urządzenie i per język. W Google Play oznacza
        to zestaw na telefon plus zestawy na tablety 7 cali i 10 cali, a w App
        Store zestawy iPhone (6,5 cala), iPhone Duo i iPad (12,9 i 13 cali).
        Ekran zewnętrzny i wewnętrzny iPhone Duo mają jeden wspólny zestaw, do 10
        screenshotów. Przełącz język, aby zarządzać zlokalizowanymi zestawami
        screenshotów niezależnie od siebie.
      </p>

      <h2>Wymagania co do rozmiarów</h2>
      <p>
        Każdy slot pokazuje dokładne wymiary w pikselach, jakich oczekuje. Kilka
        stałych grafik, na które trafisz:
      </p>
      <table>
        <thead>
          <tr>
            <th>Zasób</th>
            <th>Wymiary</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ikona aplikacji w Google Play</td>
            <td>512 × 512</td>
          </tr>
          <tr>
            <td>Grafika promocyjna Google Play</td>
            <td>1024 × 500</td>
          </tr>
          <tr>
            <td>Screenshoty urządzeń</td>
            <td>Rozmiary w pikselach per urządzenie, pokazane w każdym slocie</td>
          </tr>
        </tbody>
      </table>

      <h2>Wbudowany edytor</h2>
      <p>
        Edytor screenshotów składa pełne grafiki sklepowe w przeglądarce: wybierasz
        tło (jednolite albo gradient), wrzucasz screenshot swojej aplikacji w ramkę
        urządzenia, iPhone, iPhone Duo, iPad albo Android, ustawiasz go i
        obracasz, a na wierzchu dodajesz tekst nagłówka. Sceny zapisują się per
        język i urządzenie, a eksport wychodzi dokładnie w kanonicznych wymiarach
        dla wybranego typu urządzenia, więc sklep nie odbije Ci uploadu przez
        niezgodny rozmiar.
      </p>
      <p>
        PNG pobrany z edytora ma kanał alfa, chociaż każdy piksel jest w pełni
        kryjący. Gdy wgrywasz go przez AppBoard, panel sam usuwa ten kanał. Jeśli
        wgrywasz plik ręcznie w App Store Connect albo Play Console, usuń go
        wcześniej.
      </p>

      <ScreenshotFrame
        alt="Edytor screenshotów w AppBoard z warstwową sceną: gradientowe tło, ramka urządzenia z Androidem, tekst nagłówka i eksport w dokładnych wymiarach"
        src="/images/panel/editor.png"
      />

      <h3>Warianty językowe</h3>
      <p>
        Scena nie jest przypisana do jednej lokalizacji. Użyj wariantów językowych,
        aby wygenerować tę samą kompozycję dla każdego języka, w którym wydajesz
        aplikację: ten sam układ, przetłumaczony nagłówek, bez projektowania
        czegokolwiek od nowa.
      </p>

      <h2>Dzielenie panoramy</h2>
      <p>
        Aby uzyskać panoramiczny efekt na listingu, wgraj jeden szeroki obraz, a
        AppBoard potnie go pionowo na 2-10 równych części i wgra każdą z nich jako
        kolejny screenshot. Google Play przyjmuje najwyżej 8 screenshotów na typ
        urządzenia, więc tam wybierz nie więcej niż 8 części. Najpierw kadrujesz i przybliżasz, potem wybierasz
        liczbę części, a podgląd podziału pokazuje dokładnie, gdzie wypadną cięcia.
      </p>

      <ScreenshotFrame
        alt="Okno Split Panorama dzielące jeden szeroki obraz na trzy kolejne screenshoty sklepowe z przerywanymi liniami cięcia"
        src="/images/panel/panorama.png"
      />

      <h2>Kadrowanie co do piksela</h2>
      <p>
        Narzędzie do kadrowania otwiera się dla wgrywanych obrazów. Dla App Store
        jest zablokowane na proporcjach docelowego urządzenia w orientacji
        pionowej albo poziomej. Przybliżasz i pozycjonujesz, a obraz trafia w
        jeden z dokładnych rozmiarów, które Apple akceptuje dla danego
        urządzenia: iPhone (6,5 cala), oba ekrany iPhone Duo albo iPad.
      </p>
      <p>
        Presety kadrowania trzymają się rozmiarów App Store. Grafiki do Google
        Play wysyłaj przyciskiem &quot;Export and upload&quot; w edytorze albo
        wgraj gotowe pliki w Play Console.
      </p>

      <ScreenshotFrame
        alt="Okno Crop Screenshot z presetami pionowymi i poziomymi oraz dokładnym celem 1242 × 2688 pikseli"
        src="/images/panel/crop.png"
      />

      <blockquote>
        <p>
          <strong>Uwaga:</strong> App Store odrzuca screenshoty, które nie mają
          dokładnie jednego z jego rozmiarów. Korzystaj z rozmiaru pokazanego przy
          slocie albo eksportuj z edytora, który od razu celuje w dokładne
          piksele.
        </p>
      </blockquote>

      <h2>Publikowanie screenshotów</h2>
      <p>
        Screenshoty nie są draftami. W App Store wgranie, zmiana kolejności,
        kopiowanie i usunięcie trafiają od razu do wersji, którą edytujesz.
        Screenshoty na iPada sprawdzaj, układaj i usuwaj w App Store Connect. W
        Google Play od razu do Twojego listingu trafia wgranie i kopiowanie.
        Kolejność i usuwanie screenshotów z Google Play załatwisz w Play Console.
        Teksty działają inaczej i
        czekają jako draft, dopóki ich nie{" "}
        <a href="/pl/docs/publishing">opublikujesz</a>.
      </p>
    </DocsLayout>
  );
}
