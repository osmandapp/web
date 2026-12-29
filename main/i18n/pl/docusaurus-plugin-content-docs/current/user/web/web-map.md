---
source-hash: 08b7dc41984ceb8233706355b4691209c15d17a0430de1562a11cb1adcc40045
sidebar_position: 3
sidebar_label: Mapa
title: Globalna mapa na stronie internetowej
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';
import ProFeature from '@site/src/components/buttons/ProFeature.mdx';
import InfoAndroidOnly from '@site/src/components/_infoAndroidOnly.mdx';

<!--
<InfoIncompleteArticle/>


:::info
The *[osmand.net/map](https://osmand.net/map/)* site is currently being developed and tested.  
**Therefore, the layout and operation of some functions on the site may be different from those described in this article.**

We created the [Discussion theme](https://github.com/osmandapp/OsmAnd/discussions/16567) on our GitHub so you can leave feedback there.
:::
-->


## Przegląd {#overview}

Mapa internetowa OsmAnd to globalna mapa oparta na danych [OpenStreetMap (OSM)](https://www.openstreetmap.org/). Umożliwia użytkownikom przeglądanie własnych danych, takich jak ślady i ulubione, tworzenie tras nawigacyjnych dla dowolnego profilu oraz dostęp do dodatkowych funkcji, takich jak pogoda, publiczne ślady GPX, POI i obrazy z Wikimedii. Przeglądaj i dostosowuj doświadczenie ze swoimi danymi bezpośrednio w przeglądarce.

![OsmAnd Web — widok ogólny](@site/static/img/web/web_map_all.png)


## Menu kontekstowe mapy {#map-context-menu}

Aby je otworzyć, kliknij prawym przyciskiem myszy w dowolnym miejscu na mapie. Menu to zawiera następujące działania:

<!--
- **Where am I** – Quickly find your current location on the map. This feature displays the nearest addresses to the selected point on the map.
-->

- **Otwórz pogodę** – Uzyskaj dostęp do [menu Pogoda](../web/web-weather.md), aby wyświetlić szczegóły pogody.
- **Utwórz nową trasę** – Otwiera narzędzie [*Planowanie trasy*](../web/web-navigation.md) z wybraną lokalizacją jako punktem początkowym lub docelowym.
- **Dodaj ulubione** –  Umożliwia utworzenie i zapisanie [ulubionego](../web/web-favorites.md#favorites-actions) w dowolnym punkcie na mapie w celu łatwego dostępu.
- **Trasa z** –  Ustawia wybrany punkt jako [lokalizację początkową](../web/web-navigation.md#start-a-route) dla nawigacji.
- **Trasa do** – Ustawia wybrany punkt jako [cel nawigacji](../web/web-navigation.md#start-a-route).
- **Kopiuj współrzędne** – Kopiuje współrzędne wybranego punktu do użytku zewnętrznego.
- **Pokaż regiony** – Wyświetla regiony powiązane z wybraną lokalizacją.

<!--
- **Add pin** – Places a pin to mark a location on the map. ([Example](https://osmand.net/map/?pin=37.546483,-77.446446#15/37.5458/-77.4470))

![Map Context menu](@site/static/img/web/map_context_menu.png)

Add pin option will be added back once it becomes available again.
-->

![Menu kontekstowe mapy](@site/static/img/web/map_context_menu_2_new.png)


## Wybrany obiekt {#selected-object}

Gdy obiekt na mapie (taki jak POI, ulubione lub punkt nawigacyjny) jest wybrany, jest podświetlony większą pinezką. W danym momencie może być wybrany tylko jeden obiekt.

Jeśli wybrany obiekt jest już widoczny na ekranie, mapa się nie przesuwa. Jeśli znajduje się poza bieżącym widokiem, mapa centruje się na nim bez zmiany poziomu powiększenia.

Wybrany znacznik pozostaje widoczny podczas powiększania mapy.

Pobliskie znaczniki mogą być ukryte, aby ułatwić zobaczenie wybranego obiektu.

Gdy typ mapy [OsmAnd wektorowa (interaktywna)](#map-type) jest włączony, możesz wybierać obiekty bezpośrednio na mapie, w tym POI, budynki, numery domów i przystanki transportu publicznego. Gdy najedziesz kursorem na obiekt, który można wybrać, wskaźnik zmienia się w dłoń ze wskazującym palcem. Obiektów bez nazwy lub ikony, takich jak drogi i ścieżki bez nazw, nie można wybrać.

Wybranie obiektu otwiera panel ze szczegółami:

- **POI** — panel pokazuje te same informacje i szybkie działania, co wyniki [wyszukiwania](web-search.md) oraz [nakładka POI](#poi-overlay).
- **Obiekt bez danych POI** — na przykład budynek lub numer domu. Panel pokazuje typ obiektu, adres i współrzędne.
- **Przystanek transportu publicznego** — panel może również zawierać sekcję Trasy z filtrem typu transportu, jak opisano w sekcji [Przystanki transportu](#transport-stops).

Jeśli w wybranym punkcie znajduje się kilka obiektów, panel pokazuje je pojedynczo. Użyj strzałek obok przycisku zamykania, aby przełączać się między nimi. Strzałka wstecz pojawia się od drugiego obiektu, a strzałka do przodu jest nieaktywna przy ostatnim.

![Zaznaczony obiekt](@site/static/img/web/selected_object_favorite.png) ![Zaznaczony obiekt](@site/static/img/web/several_objects.webp)



## Menu Skonfiguruj mapę {#configure-map-menu}

Menu Skonfiguruj mapę umożliwia zarządzanie ustawieniami wyświetlania danych mapy, takich jak warstwy POI, ulubione, ślady, linie konturowe, rzeźba terenu i typ mapy. To menu jest dostępne po zalogowaniu się na konto OsmAnd. Aby je otworzyć, kliknij przycisk w **lewym górnym rogu** lub uzyskaj dostęp przez **Menu**.

- [Nakładka POI...](#poi-overlay). Umożliwia wybór i wyświetlanie potrzebnych kategorii POI na mapie.
- [Ulubione](#favorites). Przełączanie wyświetlania ulubionych na mapie.
- [Ślady](#tracks). Zawiera ślady GPX widoczne na mapie.
- [Przystanki transportu](#transport-stops). Przełączanie wyświetlania przystanków transportu publicznego na mapie. 
- [Linie konturowe](#contour-lines). Przełączanie wyświetlania linii konturowych na mapie.
- [Teren](#terrain). Włącz lub wyłącz schemat kolorów terenu na mapie.
- [OsmAnd wektorowa (interaktywna) / OsmAnd rastrowa (kafelki)](#map-type). Pokazuje aktualnie używany typ mapy i umożliwia przełączanie między mapą wektorową a rastrową.

![Menu Skonfiguruj mapę](@site/static/img/web/configure_map_web_new_2.webp)


### Nakładka POI {#poi-overlay}

Funkcja nakładki POI umożliwia wyświetlanie punktów zainteresowania (POI) na mapie według wybranych kategorii. Jest to przydatne, gdy chcesz przeglądać miejsca bezpośrednio na mapie.

Aby otworzyć nakładkę: *Menu Skonfiguruj mapę → Nakładka POI*...Lista nakładek zawiera 18 kategorii. Możesz włączyć jedną kategorię lub wiele kategorii w dowolnej kombinacji. Gdy co najmniej jedna kategoria jest włączona, nakładka zapewnia działanie **Odznacz wszystko**, aby wyczyścić zaznaczenie naraz.

**Uwaga:** Jeśli szukasz konkretnego miejsca, możesz również użyć [**sekcji Wyszukaj**](web-search.md) na mapie.

Gdy POI są wyświetlane, wybranie znacznika POI na mapie otwiera panel szczegółów, który pokazuje informacje dostępne dla tego obiektu. W zależności od POI, może zawierać: nazwę miejsca i typ, adres, pola kontaktowe, identyfikatory związane z OSM i współrzędne, linki referencyjne (Wikipedia, Wikidata), gdy są dostępne. 

Dla POI z zdjęciami online, panel szczegółów pokazuje blok Zdjęcia online z miniaturkami. Wyświetl wszystko otwiera widok galerii z pełną listą zdjęć. W przeglądarce zdjęć OsmAnd Web wyświetla metadane zdjęcia, gdy są dostępne, w tym: datę, autora, licencję i opis.

W panelu szczegółów POI dostępne są szybkie działania z przycisków akcji:
- *Dodaj do ulubionych* — zapisuje POI do twoich Ulubionych.
- *Udostępnij* — generuje udostępnialny link, który otwiera POI bezpośrednio w OsmAnd Web. Link zawiera nazwę POI, typ i współrzędne (pinezka).
- *Trasa z* — ustawia wybrany POI jako punkt startowy i otwiera panel Trasy, abyś mógł wybrać cel i profil.
- *Nawigacja* — ustawia wybrany POI jako punkt docelowy nawigacji.

![Menu POI](@site/static/img/web/poi_categories.png) ![Menu POI](@site/static/img/web/poi_photo_new.png)


### Ulubione {#favorites}

Z jednym kliknięciem możesz przełączać ulubione włączone lub wyłączone na mapie. Jednak wyświetlane będą tylko ulubione z włączoną opcją [**Wyświetlanie na mapie**](../web/web-favorites.md#manage-favorites).


### Ślady {#tracks}

Ta sekcja zawiera listę twoich [**śladów GPX widocznych na mapie**](../web/web-tracks.md#visible-on-the-map) oraz **Ostatnio widoczne** ślady.

- Możesz bezpośrednio włączać i wyłączać ślady.  
- Włączaj lub wyłączaj ślady z listy **Ostatnio widoczne**.  

Każdy ślad ma **Menu** (⋮) z następującymi poleceniami:

- **Ukryj ślad**: Ukrywa aktualnie widoczny ślad na mapie.  
- **Uczyń ślad widocznym**: Wyświetla ślad z listy Ostatnio widoczne na mapie.  
- **Wygląd**: Otwiera panel Wygląd dla śladu z OsmAnd Cloud. Pod tą pozycją menu pokazuje ostatnio używane kolory. Kliknij kolor, aby zastosować go do śladu.
- **Zmień nazwę**: Umożliwia zmianę nazwy śladu w celu łatwiejszej identyfikacji.  
- **Duplikuj**: Tworzy kopię śladu.
- **Udostępnij**: Otwiera ekran udostępniania (taki sam jak dla [Ulubionych](../web/web-favorites.md#share)).
- **Pobierz**: Zapisuje ślad na urządzeniu lokalnym.  
- **Usuń**: Trwale usuwa ślad z listy.

Gdy otworzysz ślad, wyświetlany jest panel z górnym paskiem akcji. Pasek pokazuje nazwę śladu i zapewnia szybki dostęp do działań. Oprócz poleceń menu z trzema kropkami, górny pasek zawiera **Edytuj** i **Wygląd**. W przypadku śladów z OsmAnd Cloud opcja Wygląd otwiera panel, w którym możesz zmienić kolor i szerokość śladu (*Cienka*, *Średnia*, *Gruba* lub *Niestandardowa* od 1 do 24) oraz włączyć lub wyłączyć *Strzałki kierunku* i *Ikony startu i mety*. Mapa pokazuje podgląd zmian. Kliknij **Zastosuj**, aby je zapisać. **Przywróć domyślne** przywraca wartości z pliku GPX; kliknij **Zastosuj**, aby je zapisać.

Panel śladu zawiera następujące zakładki:

- Przegląd — pokazuje ogólne informacje o śladzie.
- Ślad — obecnie niezaimplementowane.
- Punkty — pokazuje punkty trasy i punkty nawigacyjne pogrupowane według typu.

![Menu Skonfiguruj mapę — Ślady](@site/static/img/web/configure_map_track_new.webp) ![Menu Skonfiguruj mapę — Ślady](@site/static/img/web/configure_map_track_2_new.webp)

### Przystanki transportu {#transport-stops}

Opcja **Przystanki transportu** umożliwia wyświetlanie przystanków transportu publicznego bezpośrednio na mapie. Po włączeniu znaczniki przystanków pojawiają się na całej mapie, reprezentując miejsca, w których zatrzymują się trasy transportu publicznego. Wybranie przystanku transportu otwiera panel kontekstowy z informacjami o tym przystanku i trasach transportu przebiegających przez niego. Panel przystanku zawiera kilka sekcji.

**1. Informacje o przystanku**

Górna sekcja pokazuje podstawowe informacje o wybranym przystanku, w tym jego nazwę i lokalizację. Przyciski szybkich akcji pozwalają na: *Dodanie przystanku do Ulubionych, Udostępnienie linku do przystanku, Rozpoczęcie nawigacji z przystanku, Ustawienie przystanku jako celu*.

**2. Trasy**

Sekcja Trasy zawiera listę wszystkich tras transportu publicznego przebiegających przez wybrany przystanek. Każdy element wyświetla: typ transportu, numer trasy i nazwę trasy.

Wybranie trasy otwiera panel szczegółów trasy pokazujący dodatkowe informacje o tej trasie, w tym liczbę przystanków i średni interwał między pojazdami (jeśli dostępne).

Panel szczegółów trasy wyświetla również pełną listę przystanków wzdłuż trasy. Aktualnie wybrany przystanek jest podświetlony, a możesz wybrać inny przystanek, aby zobaczyć jego lokalizację na mapie. Przystanki przed wybranym przystankiem mogą być zwinięte w jeden element (na przykład „15 przystanków przed”).

Przyciski nawigacyjne pozwalają na poruszanie się między przystankami wzdłuż trasy za pomocą kontrolek *Poprzedni* i *Następny*. Gdy przystanek jest wybrany, jego lokalizacja jest podświetlona na mapie. Wybrana trasa i jej przystanki są również wyświetlane na mapie, aby pomóc w wizualizacji kierunku trasy.

**3. Filtr typu transportu**

Filtr typu transportu pozwala na filtrowanie tras wyświetlanych na liście. Domyślnie filtr jest ustawiony na *Wszystkie* i wyświetla wszystkie dostępne trasy. Możesz wybrać konkretny typ transportu (na przykład Autobus, Tramwaj lub Metro), aby pokazać tylko trasy tego typu. Filtr resetuje się do *Wszystkie* za każdym razem, gdy panel przystanku jest otwierany.

**4. Pobliskie trasy**

Sekcja Pobliskie trasy może wyświetlać dodatkowe trasy zlokalizowane blisko wybranego przystanku. Pomaga to szybko odkryć alternatywne opcje transportu w okolicy.

![Przystanki transportu](@site/static/img/web/configure_map_transport_stops.png)

### Linie konturowe {#contour-lines}

**Linie konturowe** pokazują ukształtowanie terenu i jego wysokość. To funkcja płatna, dostępna w [Maps+ lub OsmAnd Pro](https://osmand.net/docs/user/purchases/).

Aby je wyświetlić, włącz przełącznik **Linie konturowe** w menu Skonfiguruj mapę. Przełącznik jest domyślnie wyłączony.

Linie konturowe są dostępne na mapie [OsmAnd wektorowa (interaktywna)](#map-type). Jeśli wybrana jest mapa rastrowa, pozycja ta pokazuje podpowiedź *Dostępne z mapami wektorowymi*. Kliknij ją, aby zmienić typ mapy na wektorową, a następnie włącz przełącznik.

Poziom szczegółowości zależy od powiększenia mapy, które jest pokazane w adresie URL strony po znaku `#`:

- **Powiększenie 13** — na mapie pojawiają się linie konturowe.
- **Powiększenie 14** — pojawiają się etykiety wysokości, z odstępami od 20 m lub 200 stóp.
- **Powiększenie 15 i większe** — pojawiają się bardziej szczegółowe etykiety, z odstępami od 10 m lub 40 stóp.

Wysokość jest pokazywana w stopach, jeśli wybrana opcja [Jednostki długości](#units) używa stóp, a w metrach dla wszystkich pozostałych opcji.

![Menu Skonfiguruj mapę — Linie konturowe](@site/static/img/web/configure_map_contour_lines.webp)

### Teren {#terrain}

Sekcja **Teren** jest funkcją płatną, dostępną w [Maps+ lub OsmAnd Pro](https://osmand.net/docs/user/purchases/). Aby korzystać z tej funkcji, musisz najpierw zalogować się na swoje konto OsmAnd.

W tej sekcji możesz:

- Wybrać **schemat kolorów** dla terenu:
  - **Cieniowanie wzgórz**
  - **Nachylenie**
  - **Wysokość**
- Dostosować widoczność wybranej warstwy terenu od **0% do 100%**.

![Menu Skonfiguruj mapę — Teren](@site/static/img/web/configure_map_terrain.png)

### Typ mapy {#map-type}

Wybierz element typu mapy w menu Skonfiguruj mapę, aby wybrać jedną z następujących opcji:

- **OsmAnd wektorowa (interaktywna)** — domyślny typ mapy. Pokazuje szczegółowe dane mapy w stylu podobnym do aplikacji OsmAnd. W tym typie mapy możesz [wybierać obiekty bezpośrednio na mapie](#selected-object).
- **OsmAnd rastrowa (kafelki)** — mapa wyświetlana w postaci gotowych obrazów. W tym typie mapy możesz wybierać tylko znaczniki wyświetlane nad mapą, takie jak wyniki [wyszukiwania](web-search.md), znaczniki [nakładki POI](#poi-overlay), [ulubione](#favorites) i [przystanki transportu](#transport-stops).

Wybrany typ mapy jest zapisywany i stosowany przy następnym otwarciu mapy. **Przywróć domyślne** w nagłówku menu Skonfiguruj mapę przełącza mapę z powrotem na **OsmAnd wektorowa (interaktywna)**.

Podczas wczytywania mapy wektorowej na przycisku Skonfiguruj mapę wyświetlany jest pierścień postępu.

Mapa wektorowa wymaga przeglądarki z obsługą WebGL. Jeśli WebGL jest niedostępny, mapa automatycznie przełącza się na **OsmAnd rastrowa (kafelki)**.


## Ustawienia {#settings}

W planerze internetowym ustawienia *Ogólne* (Język wyświetlania, Jednostki długości, Jednostka prędkości) są dostępne dla wszystkich użytkowników, niezależnie od tego, czy jesteś zalogowany, czy nie. Po zalogowaniu się na konto OsmAnd w panelu Ustawień pojawia się dodatkowa sekcja OsmAnd Cloud. Możesz przeczytać o OsmAnd Cloud [tutaj](./web-cloud.md).

### Język {#language}

Aby przełączyć język interfejsu:

*Idź do: Menu → ⚙ Ustawienia → Język wyświetlania*

![Język w wersji internetowej](@site/static/img/web/web_language.png)

### Jednostki {#units}

*Idź do: Menu → ⚙ Ustawienia → Jednostki długości*  
*Idź do: Menu → ⚙ Ustawienia → Jednostka prędkości*

Możesz wybrać, które jednostki są używane do wyświetlania odległości, wysokości i prędkości na mapie, w szczegółach trasy i w narzędziach pomiarowych. Pomaga to utrzymać OsmAnd spójny z twoimi zwykłymi nawykami lub standardami regionalnymi.

Opcja **Jednostki długości** określa, jak pokazywana jest pozioma odległość i wysokość:
- Kilometry/metrów.
- Mile/stóp.
- Mile/metrów.
- Mile/jardów.
- Mile morskie/metrów.
- Mile morskie/stóp. 

Na przykład, odległość 10 km będzie pokazana jako około 6,21 mi, jeśli wybierzesz jedną z opcji Mile/..., lub jako około 5,40 mil morskich, gdy wybrana jest Mile morskie/...

Opcja **Jednostka prędkości** kontroluje, jak wyświetlana jest bieżąca prędkość i limity prędkości:
- Kilometry na godzinę.
- Mile na godzinę.
- Metry na sekundę.
- Minuty na milę.
- Minuty na kilometr.
- Mile morskie na godzinę (węzły). 

Na przykład, prędkość 90 km/h odpowiada 25 m/s lub około 55,92 mph.

![Jednostki w wersji internetowej](@site/static/img/web/web_units_len.png) ![Jednostki w wersji internetowej](@site/static/img/web/web_units_spe.png)


<!--
## Map style {#map-style}

In this section of the menu, you can change the map style. You can read more about how to do this in the article [Vector Maps (Map Styles)](../map/vector-maps.md) for the OsmAnd app. The settings in the web version are no different.  
**Some examples:**

- Nautical map style

![OsmAnd Web Map Style](@site/static/img/web/web_map_style_nautical.png)

- Topo map style

![OsmAnd Web Favorites add](@site/static/img/web/web_map_style_topo.png)
-->


## Schematy URL {#url-schemes}

Aby ułatwić korzystanie z serwisu internetowego (i aplikacji) OsmAnd, można skorzystać z bezpośrednich linków. Są to specjalne adresy URL, które umożliwiają przesyłanie danych o lokalizacji i zawierają szczegółowe informacje o pinezkach, śladach, pogodzie i nie tylko.

Te adresy URL można kopiować i udostępniać za pomocą dowolnego nośnika obsługiwanego przez urządzenie i są one zgodne zarówno z wersją OsmAnd na Androida, jak i iOS.

1. **URL z pinezką na mapie:**

  https://osmand.net/map/?pin=52.491143,7.116394#9/52.3924/6.3116

  ![OsmAnd Web — tworzenie śladu](@site/static/img/plan-route/web_url_pin.png)

  Mapa otwiera się wycentrowana na pinezce. Poziom przybliżenia jest pobierany z części adresu URL po znaku `#`. Jeśli adres URL nie ma takiej części, mapa otwiera się na poziomie przybliżenia 9. Dotyczy to również linków utworzonych przyciskiem *Udostępnij* w [menu kontekstowym POI](../web/web-search.md#poi-actions).

2. **URL bez pinezki na mapie:**

  https://osmand.net/map/#9/52.3924/6.3116

  ![OsmAnd Web — tworzenie śladu](@site/static/img/plan-route/web_url_without.png)

3. **URL z nawigacją:** `osmand.net/map/navigate`

  https://osmand.net/map/navigate/?start=52.236210,5.119629&finish=52.412472,4.855957&type=osmand&profile=car&pin=52.491143,7.116394#9/52.3873/5.2570

  ![OsmAnd Web — tworzenie śladu](@site/static/img/plan-route/web_url_track.png)

W zależności od określonych parametrów, ciągi URL mogą zawierać:

- **latitude**: wartość szerokości geograficznej jako liczba.  
- **longitude**: wartość długości geograficznej jako liczba.  
- **start-finish**: współrzędne do nawigacji.  
- **profile**: profil nawigacji (np. samochód, rower).  
- **zoom**: poziom powiększenia.

4. **Pogoda**&nbsp; – &nbsp;`osmand.net/map/weather`

***Na przykład***, można uzyskać bezpośredni dostęp do strony pogody z określonymi współrzędnymi:  
    [`https://osmand.net/map/weather/#9/52.2394/21.0362`](https://osmand.net/map/weather/#9/52.2394/21.0362)

5. **Konto**&nbsp; – &nbsp;`osmand.net/map/account`

6. **Skonfiguruj mapę**&nbsp; – &nbsp;`osmand.net/map/configure/`

7. **Ślady**&nbsp; – &nbsp;`osmand.net/map/mydata/tracks`

8. **Ulubione**&nbsp; – &nbsp;`osmand.net/map/mydata/favorites`

9. **Ustawienia**&nbsp; – &nbsp;`osmand.net/map/settings`

10. **Planuj trasę**&nbsp; - &nbsp;`osmand.net/map/plan`

11. Bezpośredni link do bieżącej [**strony Eksploruj**](https://osmand.net/docs/user/web/web-search#explore)&nbsp; - &nbsp;`osmand.net/map/search`

12. **Szczegóły POI**&nbsp; – &nbsp;`osmand.net/map/poi/`

13. **Obiekt mapy bez danych POI** (na przykład budynek)&nbsp; – &nbsp;`osmand.net/map/obj/`


## Powiązane artykuły {#related-articles}

- [Menu kontekstowe mapy](../map/map-context-menu.md)
- [Konto OsmAnd](./web-cloud.md)
- [Ślady](./web-tracks.md)
- [Ulubione](./web-favorites.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)