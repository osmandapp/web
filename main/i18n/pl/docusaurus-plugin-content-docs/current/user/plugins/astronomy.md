---
source-hash: 0bc5d1b764cab40892d234cdb526a78904f75c7073c9a61d6b8a905043b2f4c1
sidebar_position: 3
title:  Astronomia
unlistead: true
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

## Przegląd {#overview}

:::tip Zakup
Wtyczka Astronomia to [funkcja płatna](../purchases/index.md).  
:::

Wtyczka Astronomia wyświetla nakładkę nieba z gwiazdami, gwiazdozbiorami, Słońcem, Księżycem i planetami bezpośrednio na mapie. Używa katalogu niebieskiego offline do obliczania i wyświetlania bieżących oraz przyszłych pozycji obiektów niebieskich. Wtyczka pozwala również użytkownikom na eksplorowanie nocnego nieba, identyfikowanie obiektów oraz planowanie obserwacji poprzez przeglądanie ich ścieżek na niebie.

Wtyczka działa w pełni offline, korzystając z wbudowanych katalogów gwiazd, co umożliwia eksplorację nieba nawet bez połączenia z internetem.


## Wymagane parametry konfiguracji {#required-setup-parameters}
  
Następujące ustawienia są wymagane do wyświetlania nakładki Astronomii:

1. Włącz wtyczkę [**Astronomia**](../plugins/index.md#enable--disable) w sekcji *Wtyczki* w *Menu głównym*
2. Użyj **Menu → Mapa gwiazdowa**, aby otworzyć dedykowany ekran z niebem gwiazdowym, ustawieniami i kontrolami czasu.
3. Wybierz **czas i datę** za pomocą kontrolek na ekranie Mapy gwiazdowej.
4. Dostosuj, co jest wyświetlane na Mapie gwiazdowej, używając [**Konfiguruj widok**](#configure-view) — na przykład, przełącz widoczne obiekty i pomoce renderowania.
5. Dotknij przycisku **Zamknij (X)** u góry ekranu Mapy gwiazdowej, aby wyjść z Mapy gwiazdowej i wrócić do mapy Ziemi.

Na Androidzie wtyczka działa z obydwoma silnikami renderowania map, ale najlepiej sprawdza się w trybie OpenGL.

## Ekran Mapy gwiazdowej {#star-map-screen}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *Włączona wtyczka → <Translate android="true" ids="shared_string_menu,star_map"/>* 

![Ekran Mapy gwiazdowej](@site/static/img/plugins/starwatcher/view_new_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *Włączona wtyczka → <Translate ios="true" ids="shared_string_menu,star_map"/>* 

![Ekran Mapy gwiazdowej](@site/static/img/plugins/starwatcher/view_ios.webp)

</TabItem>

</Tabs>  

Dedykowany ekran **Mapy gwiazdowej** pokazuje interaktywną kopułę niebieską z gwiazdami, gwiazdozbiorami, planetami, ścieżkami Słońca i Księżyca. Na dole ekranu możesz uzyskać dostęp do następujących kontrolek: 
- [**Wyszukiwanie**](#search) — otwiera ekran Wyszukiwania, w którym możesz wyszukiwać obiekty niebieskie i przeglądać katalogi nieba oraz kategorie. 
- **Czas i data** — pozwala zmienić datę i czas, aby obserwować niebo w różnych momentach z przeszłości lub przyszłości. Jest to przydatne do planowania obserwacji, śledzenia ruchu obiektów lub nauki, jak niebo zmienia się w czasie. Jeśli ustawisz niestandardową datę/czas, znacznik pokazuje pełną datę i czas, a obok pojawia się przycisk resetu, aby wrócić do aktualnego czasu systemowego.
- **<Translate android="true" ids="magnitude_filter"/>** — pozwala ograniczyć, które gwiazdy są wyświetlane na podstawie ich jasności. Użyj suwaka, aby ustawić maksymalną wartość jasności. Niższe wartości pokazują tylko najjaśniejsze gwiazdy, podczas gdy wyższe wartości ujawniają słabsze gwiazdy i obiekty głębokiego nieba. Pomaga to zmniejszyć bałagan wizualny lub symulować to, co jest widoczne gołym okiem.
- **<Translate android="true" ids="zoomIn"/> / <Translate android="true" ids="zoomOut"/>** — płynnie zmieniają skalę Mapy gwiazdowej, o jeden krok przy każdym dotknięciu. Przyciski są wyświetlane na tabletach z Androidem oraz na Macu, w jednej kolumnie nad przyciskiem <Translate android="true" ids="magnitude_filter"/>.
- [**<Translate android="true" ids="astro_configure_view"/>**](#configure-view) — otwiera ustawienia wyświetlania, które kontrolują, jak obiekty, ścieżki i linie odniesienia są pokazywane na Mapie gwiazdowej.

Ekran renderuje pełną półkulę nieba nad twoją lokalizacją, wyrównaną z kierunkiem kompasu. Mapę gwiazdową można obracać ręcznie, przeciągając ekran. Po szybkim machnięciu niebo przez chwilę nadal się porusza, a następnie stopniowo zwalnia. Ręczne obracanie Mapy gwiazdowej nie wpływa na orientację mapy Ziemi. Mapa Ziemi zawsze podąża za [trybem orientacji mapy](../map/interact-with-map.md#map-orientation-modes) wybranym w twoich ustawieniach. Dotknij obiektów niebieskich, aby zobaczyć szczegóły, takie jak jasność, czasy wschodu/zachodu lub ścieżki.

Mapa gwiazdowa zachowuje ostatni widok. Po ponownym otwarciu, także po ponownym uruchomieniu aplikacji, pokazuje ten sam kierunek i poziom powiększenia, co w chwili zamknięcia.

Mapa gwiazdowa może również wyrównywać się z orientacją twojego urządzenia, gdy włączony jest tryb kompasu. W tym trybie niebo obraca się zgodnie z czujnikami akcelerometru i kompasu urządzenia, co pozwala na eksplorowanie nieba poprzez fizyczne poruszanie telefonem.


## Menu kontekstowe {#context-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Menu kontekstowe](@site/static/img/plugins/starwatcher/context_menu_view.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Menu kontekstowe](@site/static/img/plugins/starwatcher/context_menu_view_ios.webp)

</TabItem>

</Tabs> 

**Menu kontekstowe** dostarcza szczegółowych informacji o obiektach niebieskich oraz narzędzi do ich obserwacji. Otwiera się po dotknięciu obiektu niebieskiego na Mapie gwiazdowej.

Po wybraniu obiektu jest on podświetlony na Mapie gwiazdowej czerwonym markerem kołowym. Jego dobowy ruch jest również wizualizowany przez pierścień godzinowy (00–23), pokazujący, gdzie obiekt będzie się znajdował na niebie o każdej godzinie lokalnego dnia oraz kierunek jego ruchu.

Menu kontekstowe pojawia się na dole ekranu i zawiera informacje o obiekcie, szybkie akcje oraz zakładki do eksplorowania widoczności obiektu i harmonogramu obserwacji.

### Informacje o obiekcie {#object-information}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Informacje o obiekcie](@site/static/img/plugins/starwatcher/object_view_new.png) ![Informacje o obiekcie](@site/static/img/plugins/starwatcher/object_view_2.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Informacje o obiekcie](@site/static/img/plugins/starwatcher/object_view_ios.webp) ![Informacje o obiekcie](@site/static/img/plugins/starwatcher/object_view_2_ios.webp)

</TabItem>

</Tabs>

Górna sekcja Menu kontekstowego wyświetla nazwę obiektu i jego klasyfikację. Poniżej nazwy pokazany jest typ obiektu oraz jego gwiazdozbiór lub grupa nadrzędna. Na przykład:
- **Beta Ursae Minoris** — Gwiazda • Mała Niedźwiedzica
- **<Translate android="true" ids="astro_name_moon"/>** — Satelita • Ziemia
- **<Translate android="true" ids="astro_name_jupiter"/>** — Planeta • Układ słoneczny

Bloki szybkich informacji wyświetlają kluczowe parametry obserwacyjne:  
- <Translate android="true" ids="astro_rise"/> – czas, kiedy obiekt wschodzi nad horyzont.
- <Translate android="true" ids="astro_set"/> – czas, kiedy obiekt zachodzi poniżej horyzontu.
- <Translate android="true" ids="shared_string_azimuth"/> – kierunek obiektu względem północy (0°–360°).
- <Translate android="true" ids="altitude"/> – wysokość obiektu nad horyzontem.
- <Translate android="true" ids="shared_string_magnitude"/> – jasność obiektu widziana z Ziemi. 
- Odległość (*tylko iOS*) – odległość od Ziemi do wybranego obiektu niebieskiego.

Te wartości aktualizują się dynamicznie na podstawie wybranego czasu i lokalizacji użytkownika.

Poniżej bloków szybkich informacji menu może zawierać również dodatkowe informacje i zasoby dotyczące obiektu:
- <Translate android="true" ids="astro_offline_knowledge_base_title"/> – Umożliwia pobranie rozszerzonej bazy danych z artykułami Wikipedii i katalogami głębokiego nieba do użytku offline. Po pobraniu szczegółowe informacje o obiektach niebieskich można przeglądać bezpośrednio w aplikacji bez połączenia z internetem.
- <Translate android="true" ids="read_on_wiki"/> – Otwiera artykuł na Wikipedii o obiekcie. Jeśli artykuł jest dostępny w innych językach, w artykule pojawia się przycisk języka z kodem bieżącego języka (na przykład `En`). Dotknij go, aby wybrać inny język z listy.
- <Translate android="true" ids="astro_designations"/> – Pokazuje alternatywne nazwy i identyfikatory katalogowe dla obiektu (na przykład, HD, HIP, NGC). Ta sekcja jest dostępna dla obiektów, które mają wpisy w katalogach, takich jak gwiazdy i obiekty głębokiego nieba. Jeśli obiekt nie ma wspólnej nazwy, jeden z tych identyfikatorów jest używany jako nazwa podstawowa.
- <Translate android="true" ids="online_photos"/> – Wyświetla dostępne zdjęcia związane z wybranym obiektem niebieskim.

### Akcje {#actions}

Poniżej informacji o obiekcie Menu kontekstowe oferuje kilka akcji do interakcji z wybranym obiektem niebieskim:
- **<Translate android="true" ids="shared_string_save"/>** – dodaje obiekt do twojej listy Ulubionych dla szybkiego dostępu.
- **<Translate android="true" ids="astro_locate"/>** – centruje wybrany obiekt na Mapie gwiazdowej.
- **<Translate android="true" ids="astro_direction"/>** – pokazuje kierunek do obiektu na mapie, pomagając zorientować się podczas obserwacji nieba.
- **<Translate android="true" ids="astro_path"/>** – wyświetla dobową trajektorię obiektu na niebie, pozwalając zobaczyć, jak się porusza w ciągu dnia.

### Wykres widoczności {#visibility-graph}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Wykres widoczności](@site/static/img/plugins/starwatcher/visibility_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Wykres widoczności](@site/static/img/plugins/starwatcher/visibility_ios_new.webp)

</TabItem>

</Tabs>

Zakładka **Widoczność** pokazuje, jak wybrany obiekt porusza się po niebie w ciągu 24-godzinnego okresu.

Wykres wyświetla wysokość obiektu nad horyzontem w czasie.

- Oś pozioma reprezentuje czas od 12:00 do 12:00 następnego dnia.
- Oś pionowa reprezentuje wysokość od −30° do +90°.

Kolorowa krzywa pokazuje wysokość obiektu przez cały dzień. Strzałka w górę na wykresie oznacza wschód obiektu, a strzałka w dół jego zachód.

Tło wykresu reprezentuje stan nieba i zmienia się w zależności od pozycji Słońca. Pomaga to zidentyfikować, kiedy obserwacje są możliwe.

Kolory reprezentują różne warunki nieba:  
- jasnoniebieski — dzień
- ciemniejszy niebieski — zmierzch
- ciemnoniebieski / czarny — noc

Kolor trajektorii obiektu odzwierciedla również jego wysokość:  
- żółty – wysoko na niebie (najlepsza widoczność)
- pomarańczowy – średnia wysokość
- czerwony – blisko horyzontu
- fioletowy – poniżej horyzontu (niewidoczny)

Ruchomy wskaźnik pozwala na eksplorowanie pozycji obiektu w różnych czasach. Po przesunięciu wskaźnika aktualizowane są bieżący czas, wysokość i wartości azymutu. Wartość azymutu zawiera również odpowiadający jej kierunek kompasu (na przykład, 354° Az (N)).

Poniżej wykresu wyświetlane są ważne wydarzenia obserwacyjne: 
- **<Translate android="true" ids="astro_rise"/>** – kiedy obiekt wschodzi nad horyzont.
- **<Translate android="true" ids="astro_culmination"/>** – kiedy obiekt osiąga swoją najwyższą wysokość.
- **<Translate android="true" ids="astro_set"/>** – kiedy obiekt zachodzi poniżej horyzontu. Jeśli obiekt nigdy nie wschodzi lub nigdy nie zachodzi, odpowiednie wartości są ukryte.

Wykres otwiera się z wskaźnikiem umieszczonym na bieżącym czasie systemowym. Lokalizacja używana do obliczeń jest pokazana poniżej wykresu. Lokalizacja jest wyświetlana jako nazwa miasta. Na iOS po nazwie miasta wyświetlana jest strefa czasowa podanych godzin, na przykład `Canberra · Kyiv time (UTC+2)`. Wszystkie godziny na zakładce Widoczność są podane w strefie czasowej Twojego urządzenia. Jeśli w trakcie wyświetlanego dnia zmienia się czas, pokazywane są oba przesunięcia UTC, na przykład `UTC+3 → UTC+2`.

### Harmonogram obserwacji {#observation-schedule}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Harmonogram obserwacji](@site/static/img/plugins/starwatcher/schedule_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Harmonogram obserwacji](@site/static/img/plugins/starwatcher/schedule_ios_new.webp)

</TabItem>

</Tabs>

Zakładka **Harmonogram** wyświetla widoczność wybranego obiektu dla bieżącego tygodnia. Każdy wiersz reprezentuje jeden dzień i zawiera:  
- dzień tygodnia
- datę
- czas wschodu
- czas zachodu. Jeśli czas zachodu występuje następnego dnia, jest oznaczony ⁺¹
- mały wykres widoczności dla tego dnia

Mini wykres pokazuje, kiedy obiekt jest widoczny w ciągu dnia i jak zmienia się jego wysokość. Kolorowy odcinek paska reprezentuje okres, kiedy obiekt jest nad horyzontem. Mini wykres reprezentuje zakres czasu od 00:00 do 23:59 dla wybranego dnia.

Możesz nawigować między tygodniami za pomocą przycisków strzałkowych w nagłówku Harmonogramu. Przycisk kalendarza pozwala wrócić do bieżącego tygodnia.

Na iOS notatka pod harmonogramem pokazuje strefę czasową podanych godzin, na przykład `Kyiv time (UTC+3)`. Wszystkie godziny na zakładce Harmonogram są podane w strefie czasowej Twojego urządzenia. Jeśli w trakcie wyświetlanego tygodnia zmienia się czas, pokazywane są oba przesunięcia UTC.

<!--
## Celestial Object Info {#celestial-object-info}

![Object info popup](@site/static/img/plugins/starwatcher/object-info_new.png)

Tap any **star, planet, constellation, or Sun/Moon** on the **Star map screen** or **map overlay** to view detailed information. Selected object  is highlighted on the Star map by a red circle marker, and its daily motion is visualized by an hour ring (00–23) showing where the object will be at each hour local time and the direction of movement.

**Displayed data:**
- **Azimuth**: Direction from North (0°-360°) where the object appears in the sky
- **Altitude**: Height above horizon (0° at horizon, 90° at zenith)
- **Magnitude**: Brightness scale (-26 for Sun to +6 for faint stars; lower = brighter)
- **Rise/Set times**: When the object rises above/sets below horizon
- **Distance** (planets): Average distance from Earth in AU/km

**Wikipedia integration**: Tap **"Wikipedia"** in the info popup to open the object's page in your browser (e.g. Sirius, Orion, Venus). Works offline for cached data, online for full articles.

**Long-press** celestial objects to **pin** them as map markers with live position updates, or **share** coordinates for group stargazing.

This feature helps identify objects in real sky, plan observations, and learn astronomy facts directly from OsmAnd.
-->

## Wyszukiwanie gwiazd w AR (tryb aparatu) {#ar-star-finding}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Widok AR](@site/static/img/plugins/starwatcher/ar_view_android.webp)

Przejdź do: *Włączona wtyczka → <Translate android="true" ids="shared_string_menu,star_map"/> → Tryb AR* 

</TabItem>

<TabItem value="ios" label="iOS">

![Widok AR](@site/static/img/plugins/starwatcher/ar_view_ios.webp)

Przejdź do: *Włączona wtyczka → <Translate ios="true" ids="shared_string_menu,star_map"/> → Tryb AR*

</TabItem>

</Tabs>

Warstwa **Astronomii** współpracuje z **aparatem urządzenia**, aby umożliwić **obserwowanie gwiazd w rzeczywistości rozszerzonej (AR)**. Skieruj kamerę telefonu na prawdziwe nocne niebo i zobacz gwiazdy, planety, gwiazdozbiory, nakładki Słońca/Księżyca w czasie rzeczywistym.

**Jak działa wyszukiwanie gwiazd w AR:**
- **Widok na żywo z aparatu** pokazuje prawdziwe niebo z przezroczystymi nakładkami astronomicznymi wyrównanymi do horyzontu/kompasu.
- **Poruszaj kamerą**, aby skanować niebo — obiekty są podświetlane, gdy pojawiają się w twoim polu widzenia.
- **Dotknij podświetlonych obiektów**, aby zobaczyć azymut, wysokość, jasność, czasy wschodu/zachodu i link do Wikipedii.
- **Kalibracja kompasu** wymagana do dokładnego wyrównania (machnij telefonem w kształcie ósemki, jeśli potrzeba).

Tryb AR używa czujników urządzenia (żyroskop, akcelerometr i kompas) do wyrównania obiektów niebieskich z prawdziwym niebem.

**Idealne do:**
- Identyfikowania słabych gwiazd/planet niewidocznych gołym okiem.
- Lokalizowania gwiazdozbiorów przez poruszanie telefonem po niebie.
- Nawigacji po niebie w czasie rzeczywistym podczas wędrówek lub kempingu.


## Konfiguruj widok {#configure-view}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Konfiguruj widok](@site/static/img/plugins/starwatcher/half_state_new.png) ![Konfiguruj widok](@site/static/img/plugins/starwatcher/full_state.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Konfiguruj widok](@site/static/img/plugins/starwatcher/half_state_ios.webp) ![Konfiguruj widok](@site/static/img/plugins/starwatcher/full_state_ios.webp)

</TabItem>

</Tabs>

**<Translate android="true" ids="astro_configure_view"/>** pozwala kontrolować, jak wyświetlana jest Mapa gwiazdowa, poprzez włączanie lub wyłączanie trybów wizualnych, obiektów i pomocy renderowania.

Aby otworzyć Konfiguruj widok, dotknij przycisku Konfiguruj widok w prawym dolnym rogu ekranu Mapy gwiazdowej. Przycisk jest reprezentowany przez ikonę w stylu warstwy (ułożone kształty), wskazującą ustawienia wyświetlania i warstw. Konfiguruj widok otwiera się w stanie *Pół*, pokazując główne opcje wyświetlania. Przesuń panel w górę, aby rozwinąć go do stanu *Pełny* i uzyskać dostęp do wszystkich dostępnych ustawień. Aby zamknąć Konfiguruj widok, przesuń panel w dół raz, aby wrócić do stanu Pół, przesuń w dół ponownie, aby całkowicie go zamknąć, lub dotknij w dowolnym miejscu mapy poza panelem. Możesz również dotknąć przycisku Zamknij (X) w prawym górnym rogu panelu.

### Tryby i akcje {#modes-and-actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Konfiguruj widok](@site/static/img/plugins/starwatcher/view_with_map_new.png) ![Konfiguruj widok](@site/static/img/plugins/starwatcher/red_filter_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Konfiguruj widok](@site/static/img/plugins/starwatcher/view_with_map_ios.webp) ![Konfiguruj widok](@site/static/img/plugins/starwatcher/red_filter_ios.webp)

</TabItem>

</Tabs>

Ta sekcja kontroluje główne tryby wyświetlania Mapy gwiazdowej.

- **<Translate android="true" ids="map_2d"/> / <Translate android="true" ids="map_3d"/>**. Przełącza między widokiem ścieżki niebieskiej (2D), który pokazuje niebo jako projekcję kopuły z ścieżkami obiektów, a widokiem nieba w stylu globusa (3D) reprezentującym sferę niebieską.
- **<Translate android="true" ids="shared_string_map"/>**. Włącza dodatkowy widok mapy Ziemi wyświetlany poniżej Mapy gwiazdowej, pomagając powiązać obiekty niebieskie z twoimi rzeczywistymi otoczeniami geograficznymi.
- **<Translate android="true" ids="red_filter"/>**. Nakłada czerwony filtr koloru na cały ekran, aby zmniejszyć zanieczyszczenie światłem i zachować widzenie nocne podczas obserwacji ciemnego nieba. Na Androidzie pasek stanu i pasek nawigacyjny są ukryte, gdy filtr jest włączony, z wyjątkiem wyszukiwania. Przesuń palcem od krawędzi ekranu, aby wyświetlić je na chwilę.

### Widoczne obiekty {#visible-objects}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Konfiguruj widok](@site/static/img/plugins/starwatcher/solar_system.png) ![Konfiguruj widok](@site/static/img/plugins/starwatcher/constellations.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Konfiguruj widok](@site/static/img/plugins/starwatcher/solar_system_ios.webp) ![Konfiguruj widok](@site/static/img/plugins/starwatcher/constellations_ios.webp)

</TabItem>

</Tabs>

Ta sekcja pozwala wybrać, które typy obiektów niebieskich są wyświetlane na Mapie gwiazdowej.

| Obiekt | Opis |
|-------|-------------|
| <Translate android="true" ids="astro_solar_system"/> | Wyświetla Słońce, Księżyc i widoczne planety. |
| <Translate android="true" ids="astro_constellations"/> | Pokazuje linie i wzory gwiazdozbiorów utworzone przez gwiazdy. |
| <Translate android="true" ids="astro_stars"/> | Wyświetla pojedyncze gwiazdy widoczne na Mapie gwiazdowej. |
| <Translate android="true" ids="astro_nebulas"/> | Pokazuje obiekty mgławicowe, gdzie dostępne. |
| <Translate android="true" ids="astro_star_clusters"/> | Wyświetla gromady gwiazd jako oddzielne obiekty niebieskie. |
| <Translate android="true" ids="astro_deep_sky"/> | Przełącza obiekty głębokiego nieba, takie jak galaktyki, gromady galaktyk i czarne dziury. |

### Osobiste opcje wyświetlania {#personal-display-options}

**Osobiste opcje wyświetlania** kontrolują dodatkowe pomoce wizualne związane z uwagą użytkownika i obserwacją.

| Opcja | Opis |
|-------|-------------|
| <Translate android="true" ids="astro_direction"/> | Pokazuje wskaźnik kierunkowy, aby pomóc zorientować widok. |
| <Translate android="true" ids="astro_daily_path"/> | Wyświetla dobową ścieżkę wybranych obiektów niebieskich po niebie. |
| <Translate android="true" ids="shared_string_favorites"/> | Podświetla lub wyświetla obiekty oznaczone jako ulubione. |

### Pomoce renderowania {#rendering-aids}

**Pomoce renderowania** dodają linie odniesienia i siatki, które pomagają zorientować się na Mapie gwiazdowej.

| Pomoc | Opis |
|-------|-------------|
| <Translate android="true" ids="azimuthal_grid"/> | Dodaje siatkę opartą na azymucie do orientacji poziomej nieba. |
| <Translate android="true" ids="meridian_line"/> | Wyświetla linię południkową przecinającą niebo z północy na południe. |
| <Translate android="true" ids="equatorial_grid"/> | Pokazuje siatkę współrzędnych równikowych niebieskich. |
| <Translate android="true" ids="ecliptic_line"/> | Wyświetla linię ekliptyki reprezentującą pozorną ścieżkę Słońca. |
| <Translate android="true" ids="equator_line"/> | Wyświetla projekcję równika Ziemi na sferę niebieską, pomagając wizualizować rotację Ziemi względem nieba. |
| <Translate android="true" ids="galactic_line"/> | Pokazuje płaszczyznę galaktyki Drogi Mlecznej na niebie, wskazując główny kierunek dysku galaktycznego. |

<!-- 
## Astronomy Settings

*Main Menu → Plugins → Star map → ⚙️ button*

Choose visible layers and objects

### Star Layers

All astronomical data appears as map overlays, visible at zoom scales 5-15. Layers project the celestial sphere onto the flat map.

| Layer | Description |
|-------|-------------|
| Stars | Bright stars (up to magnitude 4-6) with labels and constellation lines |
| Constellations | Connects stars into familiar patterns like Orion or Big Dipper |
| Planets | Positions and daily paths for Mercury-Venus-Mars-Jupiter-Saturn (colored icons) |
| Sun & Moon | Arcs showing rise/set times and illumination phase |
| Horizon | Line separating visible sky from ground, with cardinal directions |

-->

## Wyszukiwanie {#search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Wyszukiwanie](@site/static/img/plugins/starwatcher/explore_screen.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Wyszukiwanie](@site/static/img/plugins/starwatcher/explore_screen_ios.webp)

</TabItem>

</Tabs>

Funkcja **Wyszukiwania** (**Przeglądaj** na iOS) w wtyczce Astronomia pozwala na znajdowanie obiektów niebieskich, eksplorowanie kategorii nieba oraz dostęp do danych obserwacyjnych. Aby otworzyć Wyszukiwanie, dotknij przycisku Wyszukiwania na Mapie gwiazdowej. Otwiera to ekran Wyszukiwania, który oferuje kilka sekcji do odkrywania i organizowania obiektów niebieskich. Ekran Wyszukiwania zawiera następujące sekcje:

**1. Obserwuj teraz**

Sekcja Obserwuj teraz podświetla obiekty niebieskie, które są widoczne teraz lub dzisiejszej nocy. Ta sekcja działa jako narzędzie rekomendacji, pokazując obiekty najlepiej nadające się do obserwacji na podstawie twojej bieżącej lokalizacji i czasu.

**2. Zaćmienia Słońca i Księżyca** (*tylko Android*)

Narzędzia [Zaćmienie Słońca](#solar-eclipse) i [Zaćmienie Księżyca](#lunar-eclipse) umożliwiają eksplorację zaćmień na całym świecie, obserwację ich przebiegu w czasie oraz sprawdzenie widoczności zaćmienia na mapie.

**3. Kategorie**

Sekcja Kategorie pozwala na przeglądanie obiektów według typu: Układ słoneczny, Gwiazdozbiory, Gwiazdy, Mgławice, Gromady gwiazd i Głębokie niebo. Każda kategoria otwiera listę obiektów z kluczowymi informacjami: nazwa obiektu, typ lub gwiazdozbiór, jasność (brightness) oraz czas wschodu lub zachodu (jeśli dotyczy).

### Zaćmienie Słońca (tylko Android) {#solar-eclipse}

![Zaćmienie Słońca](@site/static/img/plugins/starwatcher/solar_eclipse_andr.webp) ![Zaćmienie Słońca](@site/static/img/plugins/starwatcher/solar_eclipse_path_andr.webp)

**Solar Eclipse Explorer** umożliwia eksplorację minionych i nadchodzących zaćmień Słońca na całym świecie. Łączy Mapę gwiazdową z interaktywną osią czasu i wizualizacją na mapie, pokazując, jak rozwija się zaćmienie w różnych lokalizacjach.

Solar Eclipse Explorer zawiera następujące funkcje:

- **Nawigacja po zaćmieniach**. Użyj przycisków Poprzednie i Następne, aby przełączać się między dostępnymi zaćmieniami Słońca.
- **Oś czasu**. Oś czasu pokazuje początek, maksimum i koniec zaćmienia. Przesuń suwak, aby zobaczyć zaćmienie w dowolnym momencie podczas wydarzenia. Wszystkie informacje o zaćmieniu są automatycznie aktualizowane dla wybranego czasu.
- **Informacje o zaćmieniu**. Panel informacyjny wyświetla: typ zaćmienia, bieżącą datę i godzinę, obscurację zaćmienia, wysokość Słońca oraz współrzędne środka mapy. Wyświetlane informacje są obliczane dla bieżącego środka mapy.
- **Ścieżka zaćmienia**. Dotknij *Dopasuj do ścieżki zaćmienia*, aby wyśrodkować mapę na ścieżce zaćmienia. Dotknij *Pokaż mapę* lub *Ukryj mapę*, aby wyświetlić lub ukryć ścieżkę zaćmienia na mapie. Ścieżka zaćmienia pokazuje, gdzie zaćmienie jest widoczne i jak cień Księżyca przemieszcza się po powierzchni Ziemi.

:::warning

Nigdy nie patrz bezpośrednio na Słońce bez odpowiedniej ochrony do obserwacji Słońca. Czasy zaćmień są szacunkowe.

:::

### Zaćmienie Księżyca (tylko Android) {#lunar-eclipse}

![Zaćmienie Księżyca](@site/static/img/plugins/starwatcher/lunar_eclipse_andr.webp) ![Zaćmienie Księżyca](@site/static/img/plugins/starwatcher/lunar_eclipse_path_andr.webp)

**Lunar Eclipse Explorer** umożliwia eksplorację zaćmień Księżyca na całym świecie i obserwację, jak Księżyc przechodzi przez cień Ziemi.

Lunar Eclipse Explorer zawiera następującą funkcję:

- **Nawigacja po zaćmieniach**. Użyj przycisków Poprzednie i Następne, aby przełączać się między dostępnymi zaćmieniami Księżyca.
- **Typy zaćmień**. Eksplorator obsługuje: zaćmienia półcieniowe, zaćmienia częściowe i zaćmienia całkowite
- **Oś czasu**. Oś czasu pokazuje początek, maksimum i koniec zaćmienia. Znaczniki na osi czasu wskazują różne etapy zaćmienia. Przesuń suwak, aby obserwować zaćmienie w dowolnym momencie podczas wydarzenia.
- **Informacje o zaćmieniu**. Panel informacyjny wyświetla: fazę zaćmienia, obscurację zaćmienia, wysokość Księżyca oraz współrzędne środka mapy. Wyświetlane informacje są obliczane dla bieżącego środka mapy.
- **Mapa widoczności**. Dotknij *Dopasuj do widoczności*, aby wyśrodkować mapę na obszarze widoczności zaćmienia. Dotknij *Pokaż mapę* lub *Ukryj mapę*, aby wyświetlić lub ukryć warstwę widoczności. Warstwa widoczności wyróżnia regiony, w których Księżyc znajduje się nad horyzontem podczas zaćmienia.

:::warning

Kolory i jasność cienia są schematyczne i przeznaczone wyłącznie do wizualizacji.

:::

### Sortowanie i filtry {#sorting-and-filters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Sortowanie](@site/static/img/plugins/starwatcher/sorting.png) ![Filtry](@site/static/img/plugins/starwatcher/filters.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Sortowanie](@site/static/img/plugins/starwatcher/sorting_ios.webp) ![Filtry](@site/static/img/plugins/starwatcher/filters_ios.webp)

</TabItem>

</Tabs>

Dotknij paska wyszukiwania, aby otworzyć pełny interfejs wyszukiwania. Możesz udoskonalić wyniki za pomocą opcji sortowania i filtrowania.

Możesz sortować obiekty według:  
- Nazwy (A–Z lub Z–A)
- <Translate android="true" ids="astro_sort_brightest_first"/>
- <Translate android="true" ids="astro_sort_faintest_first"/>
- <Translate android="true" ids="astro_sort_rises_soonest"/>
- <Translate android="true" ids="astro_sort_sets_soonest"/>

Filtry pomagają zawęzić widoczne obiekty.

**Widoczność**  
- <Translate android="true" ids="astro_filter_show_all"/> — wyświetla wszystkie obiekty
- <Translate android="true" ids="astro_filter_visible_now"/> — obiekty obecnie nad horyzontem
- <Translate android="true" ids="astro_filter_visible_tonight"/> — obiekty widoczne między zachodem a wschodem słońca

**Dodatkowe filtry**  
- <Translate android="true" ids="astro_filter_naked_eye"/> — pokazuje tylko obiekty z jasnością ≤ 6

**Kategorie**  
Możesz filtrować wyniki według typu obiektu. Wybranie konkretnych kategorii automatycznie wyłącza opcję Wszystkie.

### Moje dane {#my-data}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Moje dane](@site/static/img/plugins/starwatcher/my_data_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Moje dane](@site/static/img/plugins/starwatcher/my_data_ios.webp)

</TabItem>

</Tabs>

Sekcja Moje dane zawiera obiekty, z którymi użytkownik wchodził w interakcję. Ta sekcja obejmuje trzy listy:

- <Translate android="true" ids="shared_string_favorites"/> — obiekty zapisane z menu kontekstowego.
- <Translate android="true" ids="astro_daily_path"/> — obiekty, dla których włączona jest ścieżka ruchu dobowego.
- <Translate android="true" ids="astro_directions"/> — obiekty z aktywnym wskaźnikiem kierunku na Mapie gwiazdowej.

Wybranie elementu otwiera menu kontekstowe obiektu.

### Katalogi {#catalogs}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Katalogi](@site/static/img/plugins/starwatcher/catalogs_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Katalogi](@site/static/img/plugins/starwatcher/catalogs_ios.webp)

</TabItem>

</Tabs>

Sekcja Katalogi zapewnia dostęp do katalogów astronomicznych dostępnych w wtyczce Astronomia.

Katalogi zawierają duże kolekcje obiektów niebieskich, takich jak gwiazdy, galaktyki, mgławice i gromady gwiazd. Otwarcie katalogu wyświetla listę obiektów zawartych w tym katalogu.

## Powiązane artykuły {#related-articles}

- [Interakcja z mapą](../../user/map/interact-with-map.md)
- [Ustawienia globalne](../../user/personal/global-settings.md)
- [Mapy wektorowe](../../user/map/vector-maps.md)