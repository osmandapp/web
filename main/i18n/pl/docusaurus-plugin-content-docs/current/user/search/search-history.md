---
source-hash: f736fa6f9a132ad30c83656b385f838fd6b8a151376ed7d03b7db6b93f111c79
sidebar_position: 3
title:  Przeglądaj w wyszukiwaniu
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';
import InfoAndroidOnly from '@site/src/components/_infoAndroidOnly.mdx';


## Przegląd {#overview}

Zakładka **Przeglądaj** w narzędziu Wyszukaj pomaga odkrywać popularne miejsca wokół Ciebie i szybko wracać do miejsc, których wcześniej szukałeś lub do których nawigowałeś. Zawiera dwie sekcje: [Popularne miejsca w pobliżu](#popular-places-nearby) i [Historia](#history-items).

*Historia* to zapis wszystkich wyszukiwań i celów nawigacji, które zostały wprowadzone lub wyszukane w aplikacji w okresie jej użytkowania. Narzędzie to pozwala na łatwe odnalezienie i dostęp do wcześniej wyszukiwanych lokalizacji, co ułatwia nawigację i oszczędza czas.

OsmAnd zapewnia kilka sposobów przeglądania historii.

- Przycisk [Szukaj](../widgets/map-buttons.md#search) jest zawsze wyświetlany na mapie, a jego dotknięcie przeniesie Cię do [ekranu ogólnego](#how-to-use) narzędzia.
- Na Androidzie przejdź do głównego *Menu → Szukaj → zakładka Przeglądaj*.
- Przygotowując się do rozpoczęcia trasy, dotknij *Nawigacja → Ustaw cel → Pole wyszukiwania*.
- Blok informacyjny w menu nawigacyjnym [przygotowania trasy](../navigation/setup/route-navigation.md#navigation-menu) wyświetla listę ostatnich punktów docelowych, które również są częścią historii wyszukiwania.
- Historia wyszukiwania jest dostępna w [Android Auto](../navigation/auto-car.md#search) i [CarPlay](../navigation/car-play.md#search).


## Jak używać {#how-to-use}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Przeglądaj w wyszukiwaniu](@site/static/img/search/explore_search_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Historia wyszukiwania](@site/static/img/search/history_search_ios.webp)

</TabItem>

</Tabs>

Zakładka **Przeglądaj** otwiera się po otwarciu narzędzia Wyszukaj. Zakładka Przeglądaj dostarcza istotnych informacji o miejscach wokół Ciebie i Twoich poprzednich działaniach.

- *Odkrywanie miejsc w pobliżu*. Sekcja [Popularne miejsca w pobliżu](#popular-places-nearby) pokazuje znane punkty orientacyjne i atrakcje wokół Ciebie, dzięki czemu możesz znaleźć interesujące miejsca bez wprowadzania zapytania.
- *Ponowne wyszukiwanie*. Możesz użyć historii wyszukiwania, aby ponownie wyszukać wcześniej wyszukiwane miejsca lub adresy bez konieczności ponownego wprowadzania zapytania.
- *Szybki dostęp do często odwiedzanych miejsc*. Jeśli często odwiedzasz określone miejsca, takie jak dom, praca lub ulubione miejsca, Historia wyszukiwania zapisuje te miejsca, zapewniając szybki dostęp do nich.
- *Śledzenie poprzednich podróży*. Historia wyszukiwania może być przydatna do śledzenia poprzednich podróży i tras. Możesz śledzić trasy, które przebyłeś wcześniej, lub [planować następną trasę](../plan-route/create-route.md) na podstawie poprzednich.
- *Wyszukiwanie miejsc w określonym okresie*. Na ekranie Historii elementy posortowane według *Ostatnie* są grupowane według okresów: *Dziś*, *Wczoraj*, *Ostatni tydzień*, a następnie według miesięcy. Aby znaleźć konkretny element, na Androidzie dotknij tytułu *Historia* u góry ekranu i wprowadź jego nazwę. Na iOS wpisz nazwę, typ lub kategorię elementu w polu wyszukiwania u góry ekranu.
- *Usuwanie wpisów*. Historia wyszukiwania zapewnia możliwość [usuwania](#delete) poprzednich wpisów, co może być przydatne dla zachowania poufności lub utrzymania porządku w historii.


## Popularne miejsca w pobliżu {#popular-places-nearby}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Popularne miejsca w pobliżu](@site/static/img/search/popular_places_nearby.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Historia wyszukiwania](@site/static/img/search/popular_places_ios.webp)

</TabItem>

</Tabs>

Sekcja **Popularne miejsca w pobliżu** wyświetla dobrze znane punkty orientacyjne i atrakcje w pobliżu lokalizacji. Każdy element może zawierać nazwę miejsca, jego kategorię, odległość i kierunek oraz obrazek podglądu, jeśli jest dostępny.

- Na Androidzie sekcja wyświetla przewijaną listę. Dotknij *Wyświetl wszystko*, aby otworzyć pełną listę, lub *Wyświetlanie na mapie*, aby wyświetlić te miejsca na mapie.
- Na iOS sekcja wyświetla 3 miejsca. Sekcja jest domyślnie rozwinięta. Dotknij tytułu sekcji, aby ją zwinąć lub rozwinąć; OsmAnd zapamiętuje Twój wybór. Dotknij *Wyświetl wszystko*, aby otworzyć ekran *Popularne miejsca*, na którym możesz przeszukiwać listę według nazwy, sortować miejsca według opcji *Trafność* lub *Najbliższe* oraz dotknąć *Wyświetlanie na mapie*, aby wyświetlić te miejsca na mapie.

Jeśli nie ma połączenia z Internetem, sekcja wyświetla kartę *Brak połączenia z Internetem*. Dotknij *Spróbuj ponownie*, aby ponownie załadować listę. Jeśli nie ma miejsc do pokazania, sekcja wyświetla listę [map Wikipedii](../plugins/wikipedia.md) dostępnych do pobrania lub komunikat *Brak miejsc w widocznym regionie*.

Więcej szczegółów znajdziesz w artykule [Popularne miejsca](../map/popular_places.md#explore-in-search).


## Elementy historii {#history-items}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Sekcja historii](@site/static/img/search/history_section_list.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Historia wyszukiwania](@site/static/img/search/history_search.webp)

</TabItem>

</Tabs>

Sekcja **Historia** zakładki Przeglądaj wyświetla do 25 najnowszych elementów. Sekcja jest domyślnie rozwinięta. Dotknij tytułu sekcji, aby ją zwinąć lub rozwinąć; OsmAnd zapamiętuje Twój wybór. Dotknij *Zobacz wszystko*, aby otworzyć pełny ekran *Historia*.

Jeśli zarówno *Historia wyszukiwania*, jak i *Historia nawigacji* są wyłączone, w sekcji wyświetlana jest karta *Historia jest wyłączona*. Dotknij *Otwórz ustawienia Historii*, aby je włączyć.

Każde pole na liście Historii zawiera niektóre z **informacji** dostępnych dla aplikacji.

- Ikona identyfikująca typ lub kategorię znalezionego obiektu.
- Nazwa obiektu, lokalizacja, adres lub typ zapytania. W przypadku śladów wyświetlane są informacje o odległości, liczbie punktów trasy i czasie.
- Odległość od bieżącej lokalizacji do punktu i kierunek według kompasu.


### Sortowanie i filtrowanie {#sort-and-filter}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Sekcja historii](@site/static/img/search/history_section_android.webp) ![Sekcja historii](@site/static/img/search/history_section_2_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Sekcja historii](@site/static/img/search/history_section_ios.webp) ![Sekcja historii](@site/static/img/search/history_section_2_ios.webp)

</TabItem>

</Tabs>

Na pełnym ekranie *Historia* możesz sortować i filtrować elementy historii za pomocą następujących opcji:

1. **Sortuj według**:
    - *Ostatnie* — wyświetla najpierw ostatnio dodane elementy. Po wybraniu tej opcji elementy są grupowane według czasu, np. Dziś, Wczoraj, Ostatni tydzień i wcześniejsze okresy.
    - *Najbliższe* — sortuje elementy według odległości od bieżącej lokalizacji.
    - *Najbliższe do centrum mapy* — sortuje elementy według odległości od bieżącego centrum mapy. Gdy wybrana jest jedna z opcji sortowania według odległości, grupy czasowe nie są wyświetlane.

2. **Typ** — filtruje elementy historii według:
    - *Wszystkie* — wyświetla wszystkie dostępne elementy historii.
    - *Wyszukiwanie* — wyświetla elementy z historii wyszukiwania.
    - *Nawigacja* — wyświetla elementy z historii nawigacji.

    Jeśli *Historia wyszukiwania* lub *Historia nawigacji* jest wyłączona w ustawieniach Historii, filtr *Typ* jest niedostępny.

3. **Filtry kategorii** — filtrują elementy historii według kategorii. Dostępne filtry kategorii zależą od typów elementów dostępnych w Historii. Na przykład możesz zobaczyć kategorie takie jak POI, Ślad, Lokalizacja, Ulubione lub Adres. Możesz wybrać kilka kategorii jednocześnie.

4. **Ustawienia** — dotknij ikony koła zębatego w prawym górnym rogu, aby otworzyć ustawienia Historii, gdzie możesz włączyć lub wyłączyć *Historię wyszukiwania*, *Historię nawigacji* i *Historię znaczników mapy*, wykonać kopię zapasową historii jako plik (*Android*) lub ją wyeksportować (*iOS*) oraz wyczyścić całą historię.


### Typy obiektów {#type-of-objects}

Na listę Historii wyszukiwania trafiają następujące **typy obiektów**:

- **Lokalizacje**. Może to być adres, nazwa firmy, numer trasy, współrzędne, znaczniki, użyteczne miejsca publiczne (POI), notatki OSM lub miejsca, które dotknięto na mapie.
- **Ślady i punkty trasy**. Lista zawiera utworzone, zarejestrowane lub pobrane ślady, które były używane na poprzednich trasach, ślady otwarte z poziomu wyszukiwania oraz punkty trasy, jeśli nawigowano do nich osobno.
- **Ulubione i zdjęcia**. Ulubione punkty i notatki ze zdjęciami (*Android*), które zostały otwarte.
- **Cele**. Punkty, do których nawigowano.
- **Kategorie i filtry POI**. Kategorie i [filtry niestandardowe](./search-poi.md#custom-poi-filter) otwarte z poziomu wyszukiwania.


## Akcje {#actions}

W narzędziu Historia wyszukiwania można [usunąć](#delete) niepotrzebne zapytania, wszystkie naraz lub pojedynczo. Możesz użyć [eksportu](#export-and-share) historii. Aplikacja na Androida zapewnia dodatkową akcję [udostępniania](#share-android) elementów wyszukiwania jako plik [GPX](../../technical/osmand-file-formats/osmand-gpx.md).

Możesz **wyłączyć lub włączyć** wyświetlanie całej historii wyszukiwania. W takim przypadku zapytania nie są usuwane z urządzenia. Przełącznik znajduje się w ustawieniach Historii, które można otworzyć ikoną koła zębatego na ekranie [Historia](#sort-and-filter) lub z *Menu → Ustawienia → Ustawienia OsmAnd → Historia*. Na Androidzie przełącznik znajduje się również u góry ekranu [usuwania](#delete).


### Usuwanie {#delete}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Usuwanie historii wyszukiwania](@site/static/img/search/history_search_delete_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Usuwanie historii wyszukiwania](@site/static/img/search/history_search_delete_ios.png)

</TabItem>

</Tabs>

Po dłuższym korzystaniu z OsmAnd lista *Historii wyszukiwania* może stać się zbyt długa, więc usunięcie zapytań wyszukiwania pomaga ją wyczyścić. Możesz usunąć zapytania, które nie są już istotne lub których nie zamierzasz już używać w przyszłości, co ułatwia przeszukiwanie listy, zwłaszcza gdy trzeba szybko znaleźć określone zapytania.

Należy **długo dotknąć dowolnego elementu zapytania na liście**, aby otworzyć ekran usuwania.

- *Zaznacz lub odznacz losowe elementy* - dotknij wymaganego elementu na liście.
- *Wybierz okres dostępny do usunięcia*, taki jak dzień, ostatnie 7 dni lub miesiąc - zaznacz pole z podtytułem na liście.
- *Możesz usunąć całą historię* za jednym razem, dotykając przycisku *Zaznacz wszystko* u dołu ekranu.
- *Menu → Ustawienia → Ustawienia OsmAnd → Historia → Akcje*. Ta sekcja zawiera przycisk **Wyczyść całą historię** (*Android*)/**Usuń całą historię** (*iOS*).


### Eksport i udostępnianie {#export-and-share}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_settings,shared_string_history"/>*

![Ustawienia ogólne Historia Android](@site/static/img/personal/profiles/general_settings_history_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_settings,shared_string_history"/>*

![Ustawienia ogólne Historia iOS](@site/static/img/personal/profiles/history_settings_ios.png)

</TabItem>

</Tabs>

Dostępnych jest kilka opcji eksportu historii wyszukiwania. Wszystkie pliki są eksportowane w formacie `.osf` (OsmAnd settings File).

1. *Menu → Ustawienia → Ustawienia OsmAnd → Historia → Historia wyszukiwania*.
    Eksport jest dostępny za pomocą menu ustawień OsmAnd. W przypadku Androida przejście tą ścieżką prowadzi do ekranu usuwania, na którym dostępne jest [Udostępnianie historii](#share-android). W przypadku systemu iOS można wybrać poszczególne elementy lub całą historię na ekranie, a po dotknięciu przycisku *Eksportuj* przejść do menu *Lokalna kopia zapasowa*.

2. *Menu → Ustawienia → Ustawienia OsmAnd → Historia → Akcje → Kopia zapasowa jako plik* (Android).
    *Menu → Ustawienia → Ustawienia OsmAnd → Historia → Akcje → Eksportuj* (iOS).
    Dotknięcie tych elementów przenosi do menu *Import/Eksport* (Android) lub *Lokalna kopia zapasowa* (iOS). Rozwiń listę *Moje miejsca* i znajdź *Historię wyszukiwania*. Wszystkie zapytania są eksportowane od razu w jednym pliku.

3. *Menu → Ustawienia → Import/Eksport → Eksportuj do pliku* (Android).
    *Menu → Ustawienia → Lokalna kopia zapasowa → Kopia zapasowa jako plik* (iOS).
    Więcej szczegółów można przeczytać w artykule [Import/Eksport](../personal/import-export.md#export).

4. [OsmAnd Cloud](../personal/osmand-cloud.md#select-data-to-back-up)
    Możesz użyć Chmury do tworzenia kopii zapasowych historii wyszukiwania. W menu *Zmiany lokalne* lub *Ustawienia → Kopia zapasowa danych → Moje miejsca → Historia wyszukiwania*.

![Ustawienia historii](@site/static/img/search/history_search_share_andr.png)

Eksportowanie elementów lub całej historii wyszukiwania może być przydatne w następujących przypadkach:

- *Kopia zapasowa*. Możesz utworzyć kopię zapasową historii wyszukiwania, aby zapisać informacje przed ich usunięciem i przywrócić je w razie potrzeby.
- *Przenoszenie na inne urządzenie*. Zmieniając urządzenia, można użyć funkcji eksportu lub Chmury, aby przenieść historię wyszukiwania na nowe urządzenie bez konieczności ponownego wyszukiwania i wprowadzania danych.
- *Analiza i przetwarzanie danych*. Możesz wyeksportować historię wyszukiwania w celu analizy danych lub użyć jej w innych aplikacjach.
- [Udostępnij](#share-android) historię wyszukiwania innym użytkownikom OsmAnd.


### Udostępnij (Android) {#share-android}

![Ustawienia historii](@site/static/img/search/history_search_share_andr.png)

Kroki udostępniania elementów historii wyszukiwania są podobne do [eksportu](#export-and-share), z tą różnicą, że eksportujesz całą historię naraz jako plik [osf](../../technical/osmand-file-formats/osmand-osf.md), podczas gdy możesz udostępniać pojedyncze wybrane pliki w formacie gpx.

Na ekranie [usuwania](#delete) wybierz wymagane elementy z listy Historii wyszukiwania. W prawym górnym rogu ekranu znajduje się ikona wskazująca udostępnianie. Wybierz dostępną aplikację lub akcję z listy, aby udostępnić.


## Powiązane artykuły {#related-articles}

- [Wyszukaj wszystko](./search-all.md)
- [Wyszukaj adres](./search-address.md)
- [Wyszukaj POI](./search-poi.md)
- [Wyszukaj współrzędne](./search-coordinates.md)