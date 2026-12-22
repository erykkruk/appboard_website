import type { SiteLocale } from "@/lib/i18n/locales";
import type { FaqEntry } from "@/lib/schema";

export interface FaqCategoryContent {
  entries: FaqEntry[];
  title: string;
}

export interface FaqOutroContent {
  accountCta: string;
  demoCta: string;
  lead: string;
  title: string;
}

export interface FaqPageContent {
  categories: FaqCategoryContent[];
  eyebrow: string;
  lead: string;
  outro: FaqOutroContent;
  title: string;
}

const EN: FaqPageContent = {
  categories: [
    {
      entries: [
        {
          answer:
            "AppBoard is one panel for managing your App Store and Google Play listings - metadata, screenshots, versions, reviews and ASO research - instead of jumping between App Store Connect and the Play Console. It's built for indie developers and small teams shipping the same app on both stores.",
          question: "What is AppBoard?",
        },
        {
          answer:
            "Yes. The live demo is a real AppBoard workspace pre-filled with example apps, reviews and listing history. It opens in one click - no signup and no store credentials - so you can click through every screen before deciding. The free ASO check-up works on any App Store or Google Play link without an account, and in your own workspace you add an app by pasting its store link.",
          question: "Can I try it without connecting my own apps?",
        },
        {
          answer:
            "No. Paste a link to your app's store page and AppBoard imports the public listing, the screenshots, ratings and reviews on its own: from the App Store in the languages its page has in the link's country, from Google Play in one language. The import does not bring the App Store subtitle, and Apple does not publish the keyword field, so both start empty. Connecting the store API is optional: it adds one-click publishing, screenshot upload and replying to reviews from the panel. Without it you copy the finished text into the console and mark it done in AppBoard.",
          question: "Do I need App Store Connect or Google Play API access?",
        },
        {
          answer:
            "You sign in with your email and a one-time code we send you. There's no password to create or remember, and nothing to reset.",
          question: "How does login work?",
        },
        {
          answer:
            "Under a minute from a store link - paste it and the listing is in. Connecting the store API for publishing takes about ten more minutes if you have your keys ready: an App Store Connect API key or a Google Play service account.",
          question: "How long does setup take?",
        },
        {
          answer:
            "Yes. AppBoard is an open-source product, and the whole tool runs in the web panel - there's no desktop app, no plugin and nothing to install. Any modern browser is enough.",
          question: "Is AppBoard open source, and do I need to install anything?",
        },
      ],
      title: "Getting started",
    },
    {
      entries: [
        {
          answer:
            "Both. App Store Connect connects with an API key - Issuer ID, Key ID and the .p8 file. Google Play connects with a service account JSON. Apps from both stores then sit side by side in one workspace.",
          question: "Which stores does AppBoard support?",
        },
        {
          answer:
            "Google's Reporting API doesn't expose apps that are still in draft, so a brand-new app won't show up on its own. Upload an app bundle for it in the Play Console first, then register its package manually and AppBoard will track it from then on.",
          question: "Why doesn't my Google Play draft app appear?",
        },
        {
          answer:
            "Yes. Press Sync All in the app to load what changed in the store console. In a language you have already edited in AppBoard, the editor keeps your text, so press \"store version\" next to the field on Text & keywords to take the new one. The page of an App Store version has no such button, so correct the text there by hand. For which screenshots are live and in what order, go by the store console. A full re-import is for the switch to a different account. It deletes the local data of that store: unpublished drafts, the change history, tracked keywords with their positions and editor scenes cannot be restored, and apps added by link do not come back. It brings back only the list of apps. Then open each app and press Sync All for its texts, and once more for the screenshots of every language, before you open Text & keywords.",
          question: "Can I re-sync everything from a store?",
        },
        {
          answer:
            "Yes. Your workspace holds all your apps from both stores, and app groups link the Android and iOS versions of the same app so you edit and compare them together.",
          question: "Can I manage multiple apps?",
        },
      ],
      title: "Stores & connections",
    },
    {
      entries: [
        {
          answer:
            "Encrypted at rest. By default AppBoard uses a key that stays on the server, separate from the database. If you want end-to-end encryption, turn on the optional vault in Settings: your passphrase then protects the key, and while the vault is locked the servers cannot read your credentials.",
          question: "How are my store credentials stored?",
        },
        {
          answer:
            "This only concerns the optional vault. There's no recovery code and no backdoor: a reset wipes the stored credentials and disconnects your stores, and you enter your keys again. Your apps, drafts and history stay. Without the vault there is no passphrase to forget.",
          question: "What happens if I forget my passphrase?",
        },
        {
          answer:
            "Read your apps, listings, screenshots and reviews, and send your changes and replies when you trigger them. New reviews are also synced once a day in the background. Listing text is never published to a store without an explicit action from you.",
          question: "What can AppBoard actually do with my keys?",
        },
        {
          answer:
            "The panel never shows them again after you save them, and every account has its own workspace, so other AppBoard users cannot reach your apps or your keys. AppBoard's server decrypts them when it talks to the store for you. With the optional vault it can do that only while the vault is unlocked.",
          question: "Who can see my credentials?",
        },
      ],
      title: "Security",
    },
    {
      entries: [
        {
          answer:
            "Not by itself. Listing text you edit stays a draft until you publish it, and you see a per-field diff of what will change first. Screenshots are different: they go to the store as soon as you upload them, on the App Store into the version you are editing and on Google Play into your store listing.",
          question: "Can AppBoard break my live listing?",
        },
        {
          answer:
            "Text changes you publish from the Text & keywords page, per field and per language, shown as a red/green diff. You can see what changed and when, and bring an old value back as a draft. Screenshots are not part of the history.",
          question: "What's tracked in history?",
        },
        {
          answer:
            "You can push a version as a draft or send it for review. When Google does not accept a draft for your app, the changes go to review right away. AppBoard doesn't override your managed publishing setting - that stays in the Play Console.",
          question: "What publishing options exist on Google Play?",
        },
        {
          answer:
            "Screenshots are managed per device and per language with the size shown in each slot, and the built-in editor composes scenes - device frame, background, headline - and exports each image at a fixed size for the device you pick, with language variants of the same scene.",
          question: "How does AppBoard handle screenshots?",
        },
        {
          answer:
            "Upload one wide panorama and AppBoard splits it into 2-10 consecutive screenshots (at most 8 for Google Play) for the panoramic store-listing effect. If an image has the wrong size, the crop tool turns it, for the App Store, into a size Apple accepts for iPhone, iPhone Duo or iPad.",
          question: "What about panoramas and wrong-sized images?",
        },
      ],
      title: "Editing & publishing",
    },
    {
      entries: [
        {
          answer:
            "Your own. AI runs through your OpenRouter key with any model you choose, and you pay the provider directly - AppBoard doesn't mark up or resell tokens.",
          question: "Whose AI key does AppBoard use?",
        },
        {
          answer:
            "It drafts descriptions, translations, keyword ideas and review replies. Everything the AI writes for listings and reviews is a suggestion you review and approve before it reaches a store.",
          question: "What does the AI actually do?",
        },
        {
          answer:
            "Yes. Scraping, rank tracking and heuristic grouping of negative reviews all work without an AI key. Adding your own key layers deeper AI analysis on top.",
          question: "Does research work without AI?",
        },
        {
          answer:
            "Yes. You can research any app on the stores - its keywords, the markets it ranks in and its reviews. With your own AI key you also get a comparison of its reviews with yours and an analysis of its icon and screenshots.",
          question: "Can I research competitors?",
        },
      ],
      title: "AI & research",
    },
    {
      entries: [
        {
          answer:
            "AppBoard is free while it's in beta. No credit card is required, and you'll get advance notice before any paid plan is introduced.",
          question: "How much does AppBoard cost?",
        },
        {
          answer:
            "Early users get notice and a migration path onto whatever plan fits - no silent charging and no surprise switch from free to paid.",
          question: "What happens to my account after the beta?",
        },
      ],
      title: "Billing",
    },
  ],
  eyebrow: "FAQ",
  lead: "Honest answers about how AppBoard connects to your stores, keeps your credentials encrypted, and lets you edit and publish without breaking anything live.",
  outro: {
    accountCta: "Create free account",
    demoCta: "Explore the live demo",
    lead: "The fastest way to get an answer is to try it. Open the live demo and click through a real workspace, or create your own account free while AppBoard is in beta.",
    title: "Still have a question?",
  },
  title: "Everything people ask before trusting us with their store keys",
};

const PL: FaqPageContent = {
  categories: [
    {
      entries: [
        {
          answer:
            "AppBoard to jeden panel do zarządzania listingami w App Store i Google Play: metadane, screenshoty, wersje, opinie i research ASO, zamiast skakania między App Store Connect a Play Console. Powstał z myślą o indie deweloperach i małych zespołach, które wydają tę samą aplikację w obu sklepach.",
          question: "Czym jest AppBoard?",
        },
        {
          answer:
            "Tak. Demo na żywo to prawdziwy workspace AppBoard wypełniony przykładowymi aplikacjami, opiniami i historią listingów. Otwiera się jednym kliknięciem, bez rejestracji i bez danych dostępowych do sklepów, więc obejrzysz każdy ekran, zanim się zdecydujesz. Darmowy ASO check-up działa bez konta na dowolnym linku z App Store albo Google Play, a we własnym workspace dodasz aplikację, wklejając link ze sklepu.",
          question: "Czy mogę to sprawdzić bez podłączania własnych aplikacji?",
        },
        {
          answer:
            "Nie. Wklej link do strony aplikacji w sklepie, a AppBoard sam zaimportuje publiczny listing, zrzuty ekranu, oceny i opinie: z App Store w językach, które strona aplikacji ma w kraju z linku, z Google Play w jednym. Import nie obejmuje podtytułu z App Store, a Apple nie publikuje pola słów kluczowych, więc na początku oba są puste. Podłączenie API sklepu jest opcjonalne: daje publikację jednym kliknięciem, wgrywanie zrzutów i odpowiadanie na opinie z panelu. Bez niego kopiujesz gotowy tekst do konsoli i oznaczasz w AppBoard jako wdrożony.",
          question: "Czy potrzebuję dostępu do API App Store Connect albo Google Play?",
        },
        {
          answer:
            "Logujesz się mailem i jednorazowym kodem, który Ci wysyłamy. Nie ma hasła do wymyślania ani zapamiętywania, więc nie ma też czego resetować.",
          question: "Jak działa logowanie?",
        },
        {
          answer:
            "Niecała minuta od linku ze sklepu: wklejasz i listing jest w środku. Podłączenie API sklepu do publikacji to jakieś dziesięć minut więcej, jeśli masz pod ręką klucze: API key z App Store Connect albo konto serwisowe Google Play.",
          question: "Ile trwa konfiguracja?",
        },
        {
          answer:
            "Tak. AppBoard jest produktem open source, a całe narzędzie działa w panelu webowym: nie ma aplikacji desktopowej, nie ma wtyczek, nie ma czego instalować. Wystarczy dowolna nowoczesna przeglądarka.",
          question: "Czy AppBoard jest open source i czy muszę coś instalować?",
        },
      ],
      title: "Pierwsze kroki",
    },
    {
      entries: [
        {
          answer:
            "Oba. App Store Connect podłączasz przez API key: Issuer ID, Key ID i plik .p8. Google Play podłączasz przez JSON konta serwisowego. Aplikacje z obu sklepów stoją potem obok siebie w jednym workspace.",
          question: "Które sklepy obsługuje AppBoard?",
        },
        {
          answer:
            "Reporting API Google nie pokazuje aplikacji, które są nadal w wersji draft, więc zupełnie nowa aplikacja sama się nie pojawi. Najpierw wgraj jej app bundle w Play Console, potem zarejestruj jej pakiet ręcznie, a AppBoard będzie ją od tego momentu śledzić.",
          question: "Dlaczego nie widzę mojej aplikacji w wersji draft z Google Play?",
        },
        {
          answer:
            "Tak. Kliknij w aplikacji Sync All, żeby wczytać zmiany z konsoli sklepu. W języku, który był już edytowany w AppBoard, edytor zachowuje Twój tekst, więc kliknij \"store version\" przy polu na stronie Text & keywords, żeby wziąć nowy. Strona wersji App Store nie ma takiego przycisku, więc tam popraw tekst ręcznie. To, które screenshoty są w sklepie i w jakiej kolejności, sprawdzaj w konsoli sklepu. Pełny re-import służy do przejścia na inne konto. Usuwa lokalne dane danego sklepu: nieopublikowanych draftów, historii zmian, śledzonych słów kluczowych z pozycjami i scen z edytora nie da się przywrócić, a aplikacje dodane przez link nie wracają. Przywraca tylko listę aplikacji. Potem otwórz każdą aplikację i kliknij Sync All, żeby wczytać teksty, i jeszcze raz, żeby wczytać screenshoty we wszystkich językach, zanim otworzysz Text & keywords.",
          question: "Czy mogę zsynchronizować wszystko od nowa ze sklepu?",
        },
        {
          answer:
            "Tak. Twój workspace mieści wszystkie Twoje aplikacje z obu sklepów, a grupy aplikacji łączą wersję Android i iOS tej samej aplikacji, żeby edytować je i porównywać razem.",
          question: "Czy mogę zarządzać wieloma aplikacjami?",
        },
      ],
      title: "Sklepy i połączenia",
    },
    {
      entries: [
        {
          answer:
            "W postaci zaszyfrowanej. Domyślnie AppBoard używa klucza, który zostaje na serwerze, poza bazą danych. Jeśli chcesz szyfrowania end-to-end, włącz w ustawieniach opcjonalny sejf: klucz jest wtedy chroniony Twoim hasłem, a dopóki sejf jest zamknięty, serwery nie odczytają Twoich danych dostępowych.",
          question: "Jak przechowywane są moje dane dostępowe do sklepów?",
        },
        {
          answer:
            "Dotyczy to tylko opcjonalnego sejfu. Nie ma kodu odzyskiwania ani tylnej furtki: reset kasuje zapisane dane dostępowe i odłącza sklepy, a klucze wpisujesz od nowa. Aplikacje, drafty i historia zostają. Bez sejfu nie ma hasła, które można zapomnieć.",
          question: "Co się stanie, jeśli zapomnę hasła do sejfu?",
        },
        {
          answer:
            "Odczytać aplikacje, listingi, zrzuty ekranu i opinie oraz wysłać Twoje zmiany i odpowiedzi, kiedy to uruchomisz. Nowe opinie pobiera też sam, raz dziennie. Teksty listingu nie trafiają do sklepu bez Twojej świadomej akcji.",
          question: "Co AppBoard może właściwie zrobić moimi kluczami?",
        },
        {
          answer:
            "Panel nie pokazuje ich ponownie po zapisaniu, a każde konto ma własny workspace, więc inni użytkownicy AppBoard nie dostaną się do Twoich aplikacji ani kluczy. Serwer AppBoard odszyfrowuje je, gdy łączy się ze sklepem w Twoim imieniu. Z opcjonalnym sejfem może to zrobić tylko wtedy, gdy sejf jest odblokowany.",
          question: "Kto widzi moje dane dostępowe?",
        },
      ],
      title: "Bezpieczeństwo",
    },
    {
      entries: [
        {
          answer:
            "Sam z siebie nie. Edytowane teksty listingu pozostają wersją roboczą, dopóki ich nie opublikujesz, a przed publikacją widzisz diff pole po polu. Ze screenshotami jest inaczej: trafiają do sklepu od razu po wgraniu, w App Store do wersji, którą edytujesz, a w Google Play do Twojego listingu.",
          question: "Czy AppBoard może zepsuć mój listing w sklepie?",
        },
        {
          answer:
            "Zmiany tekstów opublikowane ze strony Text & keywords, per pole i per język, pokazane jako czerwono-zielony diff. Widzisz, co się zmieniło i kiedy, a starą wartość możesz przywrócić jako wersję roboczą. Screenshoty nie trafiają do historii.",
          question: "Co trafia do historii?",
        },
        {
          answer:
            "Możesz wysłać wersję jako draft albo zgłosić ją do weryfikacji. Gdy Google nie przyjmie draftu w Twojej aplikacji, zmiany od razu idą do weryfikacji. AppBoard nie nadpisuje Twojego ustawienia managed publishing, ono zostaje w Play Console.",
          question: "Jakie opcje publikacji są w Google Play?",
        },
        {
          answer:
            "Screenshotami zarządzasz per urządzenie i per język, z wymiarem pokazanym przy każdym slocie, a wbudowany edytor składa sceny z ramki urządzenia, tła i nagłówka, po czym eksportuje każdy obraz w stałym rozmiarze dla wybranego urządzenia, z wariantami językowymi tej samej sceny.",
          question: "Jak AppBoard obsługuje screenshoty?",
        },
        {
          answer:
            "Wrzucasz jedną szeroką panoramę, a AppBoard tnie ją na od 2 do 10 kolejnych screenshotów (w Google Play najwyżej 8), żeby uzyskać panoramiczny efekt w listingu. Jeśli obraz ma zły rozmiar, narzędzie do kadrowania w przypadku App Store dopasowuje go do rozmiaru, który Apple akceptuje dla iPhone, iPhone Duo albo iPad.",
          question: "A co z panoramami i obrazami w złym rozmiarze?",
        },
      ],
      title: "Edycja i publikacja",
    },
    {
      entries: [
        {
          answer:
            "Twojego własnego. AI działa na Twoim kluczu OpenRouter z dowolnym wybranym modelem, a za tokeny płacisz bezpośrednio dostawcy. AppBoard nie dolicza marży ani nie odsprzedaje tokenów.",
          question: "Na czyim kluczu AI działa AppBoard?",
        },
        {
          answer:
            "Pisze opisy, tłumaczenia, pomysły na słowa kluczowe i odpowiedzi na opinie. Wszystko, co AI pisze do listingów i opinii, jest propozycją, którą przeglądasz i akceptujesz, zanim trafi do sklepu.",
          question: "Co właściwie robi AI?",
        },
        {
          answer:
            "Tak. Scraping, śledzenie pozycji i heurystyczne grupowanie negatywnych opinii działają bez klucza do AI. Własny klucz dokłada do tego głębszą analizę AI.",
          question: "Czy research działa bez AI?",
        },
        {
          answer:
            "Tak. Możesz zbadać dowolną aplikację ze sklepów: jej słowa kluczowe, rynki, na których jest w rankingu, i jej opinie. Z własnym kluczem do AI dostajesz też porównanie jej opinii z opiniami Twojej aplikacji oraz analizę jej ikony i screenshotów.",
          question: "Czy mogę badać konkurencję?",
        },
      ],
      title: "AI i research",
    },
    {
      entries: [
        {
          answer:
            "AppBoard jest darmowy przez całą betę. Nie trzeba podawać karty, a o wprowadzeniu jakiegokolwiek płatnego planu uprzedzimy z wyprzedzeniem.",
          question: "Ile kosztuje AppBoard?",
        },
        {
          answer:
            "Wcześni użytkownicy dostają informację i ścieżkę przejścia na plan, który im pasuje. Bez cichego naliczania opłat i bez nagłego przełączenia z darmowego na płatny.",
          question: "Co stanie się z moim kontem po becie?",
        },
      ],
      title: "Płatności",
    },
  ],
  eyebrow: "FAQ",
  lead: "Szczere odpowiedzi na to, jak AppBoard łączy się z Twoimi sklepami, trzyma dane dostępowe zaszyfrowane i pozwala edytować oraz publikować bez psucia tego, co jest na żywo.",
  outro: {
    accountCta: "Załóż darmowe konto",
    demoCta: "Zobacz demo na żywo",
    lead: "Najszybciej odpowiesz sobie sam: otwórz demo na żywo i poklikaj po prawdziwym workspace albo załóż własne konto, darmowe na czas bety.",
    title: "Masz jeszcze pytanie?",
  },
  title: "Wszystko, o co ludzie pytają, zanim powierzą nam klucze do sklepów",
};


const DE: FaqPageContent = {
  categories: [
    {
      entries: [
        {
          answer:
            "AppBoard ist ein Panel für Ihre Einträge im App Store und bei Google Play: Metadaten, Screenshots, Versionen, Rezensionen und ASO-Research, statt ständig zwischen App Store Connect und der Play Console zu wechseln. Gebaut für Indie-Entwickler und kleine Teams, die dieselbe App in beiden Stores veröffentlichen.",
          question: "Was ist AppBoard?",
        },
        {
          answer:
            "Ja. Die Live-Demo ist ein echter AppBoard-Workspace, gefüllt mit Beispiel-Apps, Rezensionen und Eintragsverlauf. Sie öffnet sich mit einem Klick, ohne Registrierung und ohne Store-Zugangsdaten, sodass Sie jeden Screen ansehen können, bevor Sie sich entscheiden. Der kostenlose ASO-Check funktioniert ohne Konto mit jedem Link aus App Store oder Google Play, und im eigenen Workspace fügen Sie eine App per Store-Link hinzu.",
          question: "Kann ich es testen, ohne eigene Apps zu verbinden?",
        },
        {
          answer:
            "Nein. Fügen Sie einen Link zur Store-Seite Ihrer App ein, und AppBoard importiert den öffentlichen Eintrag, die Screenshots, Bewertungen und Rezensionen von selbst: aus dem App Store in den Sprachen, die die App-Seite im Land des Links hat, aus Google Play in einer Sprache. Der Import bringt den Untertitel aus dem App Store nicht mit, und Apple veröffentlicht das Keyword-Feld nicht, daher sind beide zu Beginn leer. Die Store-API zu verbinden ist optional: Sie bringt Veröffentlichen mit einem Klick, Screenshot-Upload und Antworten auf Rezensionen aus dem Panel. Ohne sie kopieren Sie den fertigen Text in die Konsole und markieren ihn in AppBoard als erledigt.",
          question: "Brauche ich Zugang zur API von App Store Connect oder Google Play?",
        },
        {
          answer:
            "Sie melden sich mit Ihrer E-Mail-Adresse und einem Einmalcode an, den wir Ihnen schicken. Es gibt kein Passwort, das Sie sich ausdenken oder merken müssten, und nichts zurückzusetzen.",
          question: "Wie funktioniert die Anmeldung?",
        },
        {
          answer:
            "Unter einer Minute mit einem Store-Link: einfügen, und der Eintrag ist drin. Die Store-API zum Veröffentlichen zu verbinden dauert etwa zehn Minuten mehr, wenn die Schlüssel bereitliegen: ein App-Store-Connect-API-Key oder ein Google-Play-Service-Account.",
          question: "Wie lange dauert die Einrichtung?",
        },
        {
          answer:
            "Ja. AppBoard ist ein Open-Source-Produkt und läuft vollständig im Web-Panel. Es gibt keine Desktop-App, kein Plugin und nichts zu installieren. Ein moderner Browser genügt.",
          question: "Ist AppBoard Open Source, und muss ich etwas installieren?",
        },
      ],
      title: "Erste Schritte",
    },
    {
      entries: [
        {
          answer:
            "Beide. App Store Connect wird über einen API-Key verbunden: Issuer ID, Key ID und die .p8-Datei. Google Play über das JSON eines Service-Accounts. Die Apps aus beiden Stores liegen danach nebeneinander in einem Workspace.",
          question: "Welche Stores unterstützt AppBoard?",
        },
        {
          answer:
            "Googles Reporting-API gibt Apps im Entwurfsstatus nicht heraus, eine brandneue App taucht also nicht von allein auf. Laden Sie zuerst in der Play Console ein App Bundle für die App hoch und erfassen Sie dann ihr Package manuell. Danach verfolgt AppBoard sie normal weiter.",
          question: "Warum erscheint meine Google-Play-App im Entwurf nicht?",
        },
        {
          answer:
            "Ja. Klicken Sie in der App auf Sync All, um Änderungen aus der Store-Konsole zu laden. In einer Sprache, die Sie schon in AppBoard bearbeitet haben, behält der Editor Ihren Text. Klicken Sie dann auf der Seite Text & keywords neben dem Feld auf \"store version\", um den neuen zu übernehmen. Die Seite einer App-Store-Version hat diesen Button nicht, korrigieren Sie den Text dort von Hand. Welche Screenshots live sind und in welcher Reihenfolge, prüfen Sie in der Store-Konsole. Ein vollständiger Re-Import ist für den Wechsel zu einem anderen Konto gedacht. Er löscht die lokalen Daten dieses Stores: Unveröffentlichte Entwürfe, der Änderungsverlauf, beobachtete Keywords mit ihren Positionen und Editor-Szenen lassen sich nicht wiederherstellen, und per Link hinzugefügte Apps kommen nicht zurück. Er holt nur die Liste der Apps. Öffnen Sie danach jede App und klicken Sie auf Sync All für die Texte und noch einmal für die Screenshots aller Sprachen, bevor Sie Text & keywords öffnen.",
          question: "Kann ich alles aus einem Store neu synchronisieren?",
        },
        {
          answer:
            "Ja. Ihr Workspace enthält alle Ihre Apps aus beiden Stores, und App-Gruppen verbinden die Android- und die iOS-Fassung derselben App, sodass Sie beide gemeinsam bearbeiten und vergleichen.",
          question: "Kann ich mehrere Apps verwalten?",
        },
      ],
      title: "Stores und Verbindungen",
    },
    {
      entries: [
        {
          answer:
            "Verschlüsselt. Standardmäßig nutzt AppBoard einen Schlüssel, der auf dem Server bleibt, getrennt von der Datenbank. Wenn Sie Ende-zu-Ende-Verschlüsselung möchten, schalten Sie in den Einstellungen den optionalen Tresor ein: Dann schützt Ihre Passphrase den Schlüssel, und solange der Tresor gesperrt ist, können die Server Ihre Zugangsdaten nicht lesen.",
          question: "Wie werden meine Store-Zugangsdaten gespeichert?",
        },
        {
          answer:
            "Das betrifft nur den optionalen Tresor. Es gibt weder einen Wiederherstellungscode noch eine Hintertür: Ein Zurücksetzen löscht die gespeicherten Zugangsdaten und trennt Ihre Stores, danach tragen Sie Ihre Schlüssel neu ein. Apps, Entwürfe und Verlauf bleiben erhalten. Ohne Tresor gibt es keine Passphrase, die Sie vergessen könnten.",
          question: "Was passiert, wenn ich meine Passphrase vergesse?",
        },
        {
          answer:
            "Ihre Apps, Einträge, Screenshots und Rezensionen lesen und Ihre Änderungen und Antworten senden, wenn Sie es auslösen. Neue Rezensionen holt AppBoard außerdem einmal am Tag im Hintergrund. Texte Ihres Eintrags gehen nie ohne Ihre ausdrückliche Aktion in einen Store.",
          question: "Was kann AppBoard mit meinen Schlüsseln tatsächlich tun?",
        },
        {
          answer:
            "Das Panel zeigt sie nach dem Speichern nicht mehr an, und jedes Konto hat seinen eigenen Workspace. Andere AppBoard-Nutzer kommen also weder an Ihre Apps noch an Ihre Schlüssel. Der AppBoard-Server entschlüsselt sie, wenn er in Ihrem Auftrag mit dem Store spricht. Mit dem optionalen Tresor geht das nur, solange er entsperrt ist.",
          question: "Wer kann meine Zugangsdaten sehen?",
        },
      ],
      title: "Sicherheit",
    },
    {
      entries: [
        {
          answer:
            "Nicht von selbst. Texte Ihres Eintrags bleiben ein Entwurf, bis Sie sie veröffentlichen, und vorher sehen Sie einen Diff pro Feld. Screenshots dagegen gehen sofort nach dem Hochladen an den Store: im App Store in die Version, die Sie gerade bearbeiten, bei Google Play in Ihren Store-Eintrag.",
          question: "Kann AppBoard meinen laufenden Eintrag beschädigen?",
        },
        {
          answer:
            "Textänderungen, die Sie auf der Seite Text & keywords veröffentlichen, pro Feld und pro Sprache, dargestellt als rot-grüner Diff. Sie sehen, was sich wann geändert hat, und können einen alten Wert als Entwurf zurückholen. Screenshots gehören nicht zum Verlauf.",
          question: "Was wird im Verlauf festgehalten?",
        },
        {
          answer:
            "Sie können eine Version als Entwurf hochladen oder zur Prüfung einreichen. Wenn Google für Ihre App keinen Entwurf annimmt, gehen die Änderungen sofort in die Prüfung. AppBoard überschreibt Ihre Einstellung zur verwalteten Veröffentlichung nicht, die bleibt in der Play Console.",
          question: "Welche Veröffentlichungsoptionen gibt es bei Google Play?",
        },
        {
          answer:
            "Screenshots werden pro Gerät und pro Sprache verwaltet, mit der Größe an jedem Slot, und der eingebaute Editor baut ganze Szenen aus Geräterahmen, Hintergrund und Überschrift und exportiert jedes Bild in einer festen Größe für das gewählte Gerät, inklusive Sprachvarianten derselben Szene.",
          question: "Wie geht AppBoard mit Screenshots um?",
        },
        {
          answer:
            "Laden Sie ein breites Panorama hoch, und AppBoard teilt es in 2 bis 10 aufeinanderfolgende Screenshots (bei Google Play höchstens 8) für den Panorama-Effekt im Store-Eintrag. Wenn ein Bild die falsche Größe hat, bringt das Zuschneidewerkzeug es für den App Store auf eine Größe, die Apple für iPhone, iPhone Duo oder iPad akzeptiert.",
          question: "Was ist mit Panoramen und Bildern in falscher Größe?",
        },
      ],
      title: "Bearbeiten und veröffentlichen",
    },
    {
      entries: [
        {
          answer:
            "Ihren eigenen. Die KI läuft über Ihren OpenRouter-Key mit jedem Modell Ihrer Wahl, und Sie zahlen direkt beim Anbieter. AppBoard schlägt nichts auf und verkauft keine Token weiter.",
          question: "Wessen KI-Key nutzt AppBoard?",
        },
        {
          answer:
            "Sie entwirft Beschreibungen, Übersetzungen, Keyword-Ideen und Antworten auf Rezensionen. Alles, was die KI für Einträge und Rezensionen schreibt, ist ein Vorschlag, den Sie prüfen und freigeben, bevor er einen Store erreicht.",
          question: "Was macht die KI konkret?",
        },
        {
          answer:
            "Ja. Scraping, Rank-Tracking und die heuristische Gruppierung negativer Rezensionen funktionieren ohne KI-Key. Ein eigener Key legt die tiefere KI-Analyse obendrauf.",
          question: "Funktioniert Research auch ohne KI?",
        },
        {
          answer:
            "Ja. Sie können jede App in den Stores untersuchen: ihre Keywords, die Märkte, in denen sie rankt, und ihre Rezensionen. Mit einem eigenen KI-Key kommen ein Vergleich ihrer Rezensionen mit denen Ihrer App und eine Analyse von Icon und Screenshots dazu.",
          question: "Kann ich den Wettbewerb untersuchen?",
        },
      ],
      title: "KI und Research",
    },
    {
      entries: [
        {
          answer:
            "AppBoard ist während der Beta kostenlos. Eine Kreditkarte ist nicht nötig, und vor der Einführung eines kostenpflichtigen Plans erhalten Sie rechtzeitig Bescheid.",
          question: "Was kostet AppBoard?",
        },
        {
          answer:
            "Frühe Nutzer bekommen eine Ankündigung und einen Wechselpfad auf den passenden Plan. Keine stille Abbuchung und kein überraschender Sprung von kostenlos auf kostenpflichtig.",
          question: "Was passiert nach der Beta mit meinem Konto?",
        },
      ],
      title: "Abrechnung",
    },
  ],
  eyebrow: "FAQ",
  lead: "Ehrliche Antworten dazu, wie AppBoard sich mit Ihren Stores verbindet, Ihre Zugangsdaten verschlüsselt hält und Sie bearbeiten und veröffentlichen lässt, ohne etwas Laufendes zu beschädigen.",
  outro: {
    accountCta: "Kostenloses Konto anlegen",
    demoCta: "Live-Demo ansehen",
    lead: "Am schnellsten bekommen Sie eine Antwort, indem Sie es ausprobieren. Öffnen Sie die Live-Demo und klicken Sie durch einen echten Workspace, oder legen Sie Ihr eigenes Konto an, kostenlos während der Beta.",
    title: "Noch eine Frage offen?",
  },
  title: "Alles, was Leute fragen, bevor sie uns ihre Store-Schlüssel anvertrauen",
};

const ES: FaqPageContent = {
  categories: [
    {
      entries: [
        {
          answer:
            "AppBoard es un solo panel para gestionar tus fichas de App Store y Google Play: metadatos, capturas, versiones, reseñas e investigación ASO, en lugar de saltar entre App Store Connect y Play Console. Está pensado para desarrolladores indie y equipos pequeños que publican la misma app en las dos tiendas.",
          question: "¿Qué es AppBoard?",
        },
        {
          answer:
            "Sí. La demo en vivo es un espacio de trabajo real de AppBoard con apps de ejemplo, reseñas e historial de fichas. Se abre con un clic, sin registro y sin credenciales de tienda, así que puedes recorrer todas las pantallas antes de decidir. El ASO check-up gratuito funciona sin cuenta con cualquier enlace de App Store o Google Play, y en tu propio espacio de trabajo añades una app pegando su enlace de la tienda.",
          question: "¿Puedo probarlo sin conectar mis propias apps?",
        },
        {
          answer:
            "No. Pega un enlace a la página de tu app en la tienda y AppBoard importa por su cuenta la ficha pública, las capturas, las valoraciones y las reseñas: de App Store en los idiomas que la página de la app tiene en el país del enlace, de Google Play en un solo idioma. La importación no trae el subtítulo de App Store y Apple no publica el campo de keywords, así que ambos empiezan vacíos. Conectar la API de la tienda es opcional: añade la publicación con un clic, la subida de capturas y las respuestas a reseñas desde el panel. Sin ella copias el texto final a la consola y lo marcas como hecho en AppBoard.",
          question: "¿Necesito acceso a la API de App Store Connect o Google Play?",
        },
        {
          answer:
            "Entras con tu correo y un código de un solo uso que te enviamos. No hay contraseña que inventar ni recordar, y nada que restablecer.",
          question: "¿Cómo funciona el acceso?",
        },
        {
          answer:
            "Menos de un minuto con un enlace de la tienda: lo pegas y la ficha ya está dentro. Conectar la API de la tienda para publicar lleva unos diez minutos más si tienes las claves a mano: una clave de API de App Store Connect o una cuenta de servicio de Google Play.",
          question: "¿Cuánto se tarda en configurarlo?",
        },
        {
          answer:
            "Sí. AppBoard es un producto open source y funciona entero en el panel web. No hay aplicación de escritorio, ni plugin, ni nada que instalar. Basta con un navegador moderno.",
          question: "¿AppBoard es open source y hay que instalar algo?",
        },
      ],
      title: "Primeros pasos",
    },
    {
      entries: [
        {
          answer:
            "Las dos. App Store Connect se conecta con una clave de API: issuer ID, key ID y el archivo .p8. Google Play, con el JSON de una cuenta de servicio. Las apps de ambas tiendas quedan luego una al lado de la otra en el mismo espacio de trabajo.",
          question: "¿Qué tiendas admite AppBoard?",
        },
        {
          answer:
            "La API de informes de Google no expone las apps que siguen en borrador, así que una app recién creada no aparece sola. Sube primero un app bundle de la app en Play Console y después registra su paquete a mano. A partir de ahí, AppBoard la seguirá con normalidad.",
          question: "¿Por qué no aparece mi app en borrador de Google Play?",
        },
        {
          answer:
            "Sí. Pulsa Sync All en la app para cargar lo que cambió en la consola de la tienda. En un idioma que ya editaste en AppBoard, el editor conserva tu texto, así que pulsa \"store version\" junto al campo en la página Text & keywords para tomar el nuevo. La página de una versión de App Store no tiene ese botón, así que corrige allí el texto a mano. Qué capturas están publicadas y en qué orden, compruébalo en la consola de la tienda. Una reimportación completa sirve para cambiar a otra cuenta. Borra los datos locales de esa tienda: los borradores sin publicar, el historial de cambios, las keywords seguidas con sus posiciones y las escenas del editor no se pueden recuperar, y las apps añadidas por enlace no vuelven. Solo recupera la lista de apps. Después abre cada app y pulsa Sync All para cargar los textos, y otra vez para las capturas de todos los idiomas, antes de abrir Text & keywords.",
          question: "¿Puedo volver a sincronizar todo desde una tienda?",
        },
        {
          answer:
            "Sí. Tu espacio de trabajo reúne todas tus apps de las dos tiendas, y los grupos de apps enlazan la versión Android y la iOS de la misma app para editarlas y compararlas juntas.",
          question: "¿Puedo gestionar varias apps?",
        },
      ],
      title: "Tiendas y conexiones",
    },
    {
      entries: [
        {
          answer:
            "Cifradas. Por defecto AppBoard usa una clave que se queda en el servidor, separada de la base de datos. Si quieres cifrado de extremo a extremo, activa el baúl opcional en los ajustes: tu frase de paso protege entonces la clave y, mientras el baúl está bloqueado, los servidores no pueden leer tus credenciales.",
          question: "¿Cómo se guardan mis credenciales de tienda?",
        },
        {
          answer:
            "Solo afecta al baúl opcional. No hay código de recuperación ni puerta trasera: al restablecer el baúl se borran las credenciales guardadas y se desconectan las tiendas, y después vuelves a introducir tus claves. Las apps, los borradores y el historial se conservan. Sin el baúl no hay ninguna frase de paso que olvidar.",
          question: "¿Qué pasa si olvido mi frase de paso?",
        },
        {
          answer:
            "Leer tus apps, fichas, capturas y reseñas, y enviar tus cambios y respuestas cuando tú lo lanzas. Además, AppBoard trae las reseñas nuevas una vez al día en segundo plano. Los textos de la ficha nunca se publican en una tienda sin una acción expresa tuya.",
          question: "¿Qué puede hacer AppBoard realmente con mis claves?",
        },
        {
          answer:
            "El panel no las vuelve a mostrar después de guardarlas y cada cuenta tiene su propio espacio de trabajo, así que otros usuarios de AppBoard no llegan a tus apps ni a tus claves. El servidor de AppBoard las descifra cuando habla con la tienda en tu nombre. Con el baúl opcional solo puede hacerlo mientras está desbloqueado.",
          question: "¿Quién puede ver mis credenciales?",
        },
      ],
      title: "Seguridad",
    },
    {
      entries: [
        {
          answer:
            "Por sí solo, no. Los textos de la ficha que editas son un borrador hasta que los publicas, y antes ves un diff campo por campo. Con las capturas es distinto: llegan a la tienda en cuanto las subes, en el App Store a la versión que estás editando y en Google Play a tu ficha.",
          question: "¿Puede AppBoard romper mi ficha publicada?",
        },
        {
          answer:
            "Los cambios de texto que publicas desde la página Text & keywords, por campo y por idioma, mostrados como un diff en rojo y verde. Ves qué cambió y cuándo, y puedes recuperar un valor anterior como borrador. Las capturas no forman parte del historial.",
          question: "¿Qué queda registrado en el historial?",
        },
        {
          answer:
            "Puedes subir una versión como borrador o enviarla a revisión. Si Google no acepta un borrador para tu app, los cambios pasan a revisión de inmediato. AppBoard no pisa la configuración de publicación gestionada que tengas puesta, eso sigue en Play Console.",
          question: "¿Qué opciones de publicación hay en Google Play?",
        },
        {
          answer:
            "Las capturas se gestionan por dispositivo y por idioma, con la medida indicada en cada hueco, y el editor integrado compone escenas con marco de dispositivo, fondo y titular, y exporta cada imagen con un tamaño fijo para el dispositivo elegido, con variantes de idioma de la misma escena.",
          question: "¿Cómo trata AppBoard las capturas?",
        },
        {
          answer:
            "Sube un panorama ancho y AppBoard lo parte en 2 a 10 capturas consecutivas (8 como máximo en Google Play) para el efecto panorámico en la ficha. Si una imagen tiene el tamaño equivocado, la herramienta de recorte la convierte, para el App Store, a un tamaño que Apple acepta para iPhone, iPhone Duo o iPad.",
          question: "¿Y los panoramas y las imágenes con tamaño incorrecto?",
        },
      ],
      title: "Edición y publicación",
    },
    {
      entries: [
        {
          answer:
            "La tuya. La IA funciona con tu clave de OpenRouter y el modelo que elijas, y pagas directamente al proveedor. AppBoard no aplica margen ni revende tokens.",
          question: "¿Qué clave de IA usa AppBoard?",
        },
        {
          answer:
            "Redacta descripciones, traducciones, ideas de keywords y respuestas a reseñas. Todo lo que la IA escribe para fichas y reseñas es una propuesta que revisas y apruebas antes de que llegue a la tienda.",
          question: "¿Qué hace la IA exactamente?",
        },
        {
          answer:
            "Sí. El scraping, el seguimiento de posiciones y la agrupación heurística de reseñas negativas funcionan sin clave de IA. Añadir tu clave suma encima el análisis con IA.",
          question: "¿Funciona el research sin IA?",
        },
        {
          answer:
            "Sí. Puedes investigar cualquier app de las tiendas: sus keywords, los mercados donde posiciona y sus reseñas. Con tu propia clave de IA tienes además una comparación de sus reseñas con las de tu app y un análisis de su icono y sus capturas.",
          question: "¿Puedo investigar a la competencia?",
        },
      ],
      title: "IA e investigación",
    },
    {
      entries: [
        {
          answer:
            "AppBoard es gratis mientras está en beta. No hace falta tarjeta y te avisaremos con antelación antes de introducir cualquier plan de pago.",
          question: "¿Cuánto cuesta AppBoard?",
        },
        {
          answer:
            "Quien llegue pronto recibirá aviso y una vía de migración al plan que le encaje. Sin cargos silenciosos y sin saltos por sorpresa de gratis a pago.",
          question: "¿Qué pasa con mi cuenta después de la beta?",
        },
      ],
      title: "Facturación",
    },
  ],
  eyebrow: "FAQ",
  lead: "Respuestas honestas sobre cómo AppBoard se conecta con tus tiendas, mantiene cifradas tus credenciales y te deja editar y publicar sin romper nada de lo que ya está en vivo.",
  outro: {
    accountCta: "Crear cuenta gratis",
    demoCta: "Ver la demo en vivo",
    lead: "La forma más rápida de resolver una duda es probarlo. Abre la demo en vivo y recorre un espacio de trabajo real, o crea tu propia cuenta gratis mientras AppBoard está en beta.",
    title: "¿Te queda alguna duda?",
  },
  title: "Todo lo que preguntan antes de confiarnos las claves de su tienda",
};

export const FAQ_PAGE_CONTENT: Record<SiteLocale, FaqPageContent> = {
  de: DE,
  en: EN,
  es: ES,
  pl: PL,
};
