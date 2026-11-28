---
source-hash: fb2f9a2ac137e8c0c2fc36ec770f090860ed927919d72b4d6bd7d058e53126af
sidebar_position: 3
title:  Widżety informacyjne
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

Widżety informacyjne zapewniają szybki dostęp do ważnych danych. Mogą to być dane o prędkości, pogodzie, pozycji parkowania, dane z czujników zewnętrznych i wiele innych. Widżety można skonfigurować zgodnie z własnymi wymaganiami, włączając ich widoczność na ekranie aplikacji lub wyłączając je w razie potrzeby.

![Widżety informacyjne](@site/static/img/widgets/informational_widgets_all.png)


## Widżety wysokości   {#altitude-widgets}

Widżety wysokości wyświetlają wysokość bieżącej geolokalizacji nad poziomem morza oraz wysokość środka mapy.  


### Wysokość: Bieżąca lokalizacja   {#altitude-current-location}
  
:::note  Pobierz korektę wysokości dla świata
Od wersji Android 14 OsmAnd korzysta z wysokości nad poziomem morza (MSL) dostarczanej przez Google Play Services, jeśli jest dostępna. W takim przypadku mapa korekty wysokości dla świata nie jest wymagana.

Jeśli korzystasz ze źródła lokalizacji Android API lub wysokość MSL jest niedostępna, pobierz mapę korekty wysokości dla świata, aby poprawić dokładność wysokości.

- Przejdź do: *<Translate android="true" ids="shared_string_menu,maps_and_resources,download_tab_downloads,world_maps,index_item_world_altitude_correction"/>*.
- Aby zmienić źródło lokalizacji, przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_settings,location_source"/>*.
- Aby uzyskać więcej informacji, odwiedź [Mapy i zasoby](../personal/maps-resources.md#downloads-menu).
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Widżet wysokości Android](@site/static/img/widgets/altitude_widget_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">

![Widżet wysokości iOS](@site/static/img/widgets/altitude_widget_ios.png)  

</TabItem>

</Tabs>  

| | |
|:------------|:------------|
| Włącz |  **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="map_widget_altitude_current_location"/>* |
|   | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → <Translate ios="true" ids="map_widget_altitude_current_location"/>* |
| Poprzez dotknięcie | Bez zmian |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |
| Format | *Menu → Ustawienia → Profile aplikacji → Ustawienia ogólne → Jednostki i formaty → Jednostki długości* |  


### Wysokość: środek mapy {#elevation-map-center}

:::info Funkcja Pro
Widżet *Wysokość: środek mapy* to płatna funkcja [**OsmAnd Pro**](../purchases/index.md) <ProFeature />.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Widżet wysokości (środek mapy) Android](@site/static/img/widgets/elevation_widget_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">

![Widżet wysokości (środek mapy) iOS](@site/static/img/widgets/elevation_widget_2_ios.png)

</TabItem>

</Tabs>

Możesz użyć widżetu, aby dowiedzieć się, jaka jest wysokość bieżącego środka mapy nad poziomem morza. Do wyświetlania informacji w widżecie **Wysokość: środek mapy** potrzebna jest [mapa terenu (cieniowanie wzgórz i nachylenie)](../plugins/topography.md#download-maps) wymaganego obszaru.  

| | |
|:------------|:------------|
| Włącz |  **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="map_widget_altitude_map_center"/>* |
|   | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → <Translate ios="true" ids="map_widget_altitude_map_center"/>* |
| Poprzez dotknięcie | Bez zmian |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |
| Format | *Menu → Ustawienia → Profile aplikacji → Ustawienia ogólne → Jednostki i formaty → Jednostki długości* |


## Aktualny czas {#current-time}

![Widżet bieżącego czasu](@site/static/img/widgets/current_time_widget.png)

Ten widżet wyświetla aktualny czas pobrany z urządzenia.  

| | |
|:------------|:------------|
| Włącz |  **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="map_widget_plain_time"/>* |
|   | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → <Translate ios="true" ids="map_widget_plain_time"/>* |
| Poprzez dotknięcie | Bez zmian |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |
| Format | Ustawienia urządzenia konfigurują czas i format. |


## Aktualna prędkość {#current-speed}

![Widżet prędkości](@site/static/img/widgets/current_speed_widget.png)  

Widżet pokazuje aktualną prędkość wykrytą przez czujnik GPS.  

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="map_widget_current_speed"/>* |
|   | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → <Translate ios="true" ids="map_widget_current_speed"/>* |
| Poprzez dotknięcie  | Bez zmian |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |
| Format | *<Translate android="true" ids="shared_string_menu,configure_profile,general_settings_2,units_and_formats,default_speed_system"/>* |


## Średnia prędkość {#average-speed}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Widżet średniej prędkości Android](@site/static/img/widgets/average_speed_widget.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Widżet średniej prędkości iOS](@site/static/img/widgets/average_speed_widget_ios_2.png)

</TabItem>

</Tabs>  

Widżet **Średnia prędkość** oblicza i wyświetla średnią prędkość w wybranym przedziale czasowym bez konieczności nawigacji lub rejestrowania trasy. Jest przydatny do monitorowania zgodności prędkości na autostradach lub śledzenia średniej prędkości w ciągu ostatnich kilku minut jazdy na rowerze.

1. ***Konfiguracja widżetu.***  
   Aby dostosować ustawienia, dotknij przycisku **Ustawienia** (*Android*) lub **pola widżetu** (*iOS*). Dostępne opcje obejmują:

2. ***Przedział czasowy.***

   - Średnia prędkość jest obliczana na podstawie wybranego przedziału czasowego, który może wynosić od **15 sekund do 60 minut**.  

   - Obliczenia opierają się na danych GPS przy użyciu wzoru:  
   `Average Speed = AVERAGE(GPS_LOCATION.speed)`.

3. ***Uwzględnij postoje.***

   **Włączone** — jeśli zarejestrowana prędkość jest niższa niż 1 jednostka na godzinę, jest ona ignorowana, co zapobiega niepotrzebnym spadkom średniej prędkości podczas zatrzymywania się na światłach lub robienia krótkich przerw.  

   **Wyłączone** — postoje są wliczane do obliczeń, co oznacza, że długie pauzy zmniejszą ogólną średnią prędkość.

4. ***Resetuj średnią prędkość.***
   Możesz zresetować obliczanie średniej prędkości na dwa sposoby:

   - Długo dotknij widżetu, aby otworzyć [menu kontekstowe](../widgets/configure-screen.md#widget-context-menu) i wybierz *Resetuj średnią prędkość*.
   - Otwórz *ustawienia widżetu* za pomocą [menu Konfiguruj ekran](../widgets/configure-screen.md#widget-settings) i wybierz opcję resetowania.

Po zresetowaniu średnia prędkość jest ponownie obliczana na podstawie nowych danych GPS. Ta funkcja jest przydatna do monitorowania prędkości w czasie rzeczywistym, na przykład do śledzenia prędkości w obszarach z **kamerami do pomiaru średniej prędkości**.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Średnia prędkość](@site/static/img/widgets/average_speed_widget_4.png)  

</TabItem>

<TabItem value="ios" label="iOS">

![Widżety średniej prędkości](@site/static/img/widgets/average_speed_widget_ios_1.png)  ![Widżety średniej prędkości](@site/static/img/widgets/average_speed_widget_ios_3.png)

</TabItem>

</Tabs>  

| | |
|:------------|:------------|
| Włącz |  **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="map_widget_average_speed"/>* |
|   | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → <Translate ios="true" ids="map_widget_average_speed"/>* |
| Poprzez dotknięcie | Bez zmian |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu). <br/> Może być użyte do zresetowania średniej prędkości. |


## Współczynnik schodzenia {#glide-ratio}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

|Widżety| Widżety na ekranie|
|:--------|:---------|
|![Współczynnik schodzenia](@site/static/img/widgets/glide_ratio_3.png)|![Współczynnik schodzenia](@site/static/img/widgets/glide_ratio_2.webp)|

</TabItem>

<TabItem value="ios" label="iOS">

|Widżety| Widżety na ekranie|
|:--------|:---------|
|![Współczynnik schodzenia](@site/static/img/widgets/glide_ratio_1_widget_ios.png)|![Współczynnik schodzenia](@site/static/img/widgets/glide_ratio_widget_ios.png)|


</TabItem>

</Tabs>  

[Proste](../widgets/configure-screen.md#widget-panels) widżety *Współczynnik schodzenia* dostarczają cennych informacji o współczynniku schodzenia, które pomagają podejmować świadome decyzje podczas planowania tras lotniczych. Widżet *Współczynnik schodzenia* w OsmAnd pomaga ocenić efektywność zniżania lub wznoszenia podczas nawigacji do określonej lokalizacji (pozycji [znacznika](../personal/markers.md) na mapie). Oblicza on współczynnik schodzenia jako stosunek odległości do różnicy wysokości między bieżącą pozycją a zamierzonym celem. Więcej na ten temat można przeczytać [tutaj](https://en.wikipedia.org/wiki/Lift-to-drag_ratio#Glide_ratio).


**Zastosowanie widżetów:**

- *Planowanie lotów szybowcowych.* Dla pilotów szybowcowych widżet *Współczynnik schodzenia do celu* staje się niezbędnym narzędziem podczas planowania i wykonywania lotów szybowcowych. Piloci mogą oszacować, jak daleko mogą polecieć do celu, biorąc pod uwagę obecne warunki i wymagany współczynnik schodzenia.
- *Optymalizacja wznoszeń i zniżeń.* Średni współczynnik schodzenia pozwala pilotom optymalizować wznoszenia i zniżania w oparciu o bieżące warunki. Piloci mogą wybrać optymalny czas na wznoszenie, aby zmaksymalizować czas lotu, lub na zniżanie, aby osiągnąć punkt docelowy.
- *Reagowanie na zmieniające się warunki.* Widżet zapewnia ciągłe aktualizacje współczynnika schodzenia, co pozwala pilotom natychmiast reagować na zmiany warunków atmosferycznych lub tras. Mogą oni dostosować swój plan lotu, aby zapewnić bezpieczeństwo i wydajność.
- *Maksymalne wykorzystanie odległości poziomej.* Znajomość współczynnika schodzenia pozwala pilotom maksymalnie wykorzystać odległość poziomą do przemieszczania się do celu, co jest szczególnie ważne przy planowaniu długich lotów.
- *Redukcja ryzyka*. Widżet *Współczynnik schodzenia do celu* pomaga pilotom unikać sytuacji, w których osiągnięcie celu staje się niemożliwe z powodu niewystarczającego współczynnika schodzenia. Pomaga to zmniejszyć ryzyko i poprawić bezpieczeństwo lotu.


**Wartości dodatnie i ujemne:**

- **Wartości dodatnie** wskazują, że cel znajduje się na niższej wysokości niż bieżąca pozycja, co wymaga zniżania.
- **Wartości ujemne** wskazują, że cel znajduje się na wyższej wysokości, co wymaga wznoszenia. Na przykład "-90:1" oznacza, że po pokonaniu odległości 90 kilometrów należy wznieść się o 1 kilometr, aby osiągnąć cel.


**Zaokrąglanie/Formatowanie:**

- Wartość **≤ 0.1**:  
  - "0.05" jest wyświetlane jako "0".
- Wartość **> 0.1 and < 100**:  
  - na przykład "50.7643" jest wyświetlane jako "50.8:1".
- Wartość **> 100:**  
  - "102.35" jest wyświetlane jako "102:1."


### Współczynnik schodzenia do celu {#glide-ratio-to-target}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

- **Współczynnik schodzenia do celu** pokazuje dokładny współczynnik schodzenia wymagany do osiągnięcia punktu docelowego.
- **Wysokość celu** pokazuje wysokość punktu docelowego. Jako punkt docelowy należy użyć [znacznika mapy](../personal/markers.md).

Aby przełączać między tymi trybami, dotknij bezpośrednio widżetu. 

| | |
|:------------|:------------|
| Włącz | *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → Glide ratio* |
| Poprzez dotknięcie | Zmienia *Współczynnik schodzenia do celu* lub *Wysokość celu*  |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |

</TabItem>

<TabItem value="ios" label="iOS">

- **Współczynnik schodzenia do celu** pokazuje dokładny współczynnik schodzenia wymagany do osiągnięcia punktu docelowego.
- **Wysokość celu** pokazuje wysokość punktu docelowego. Jako punkt docelowy należy użyć [znacznika mapy](../personal/markers.md).

| | |
|:------------|:------------|
| Włącz | *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → Glide ratio* |
| Poprzez dotknięcie | Zmienia *Współczynnik schodzenia do celu* lub *Wysokość celu*  |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |

</TabItem>

</Tabs>  


### Średni współczynnik schodzenia {#average-glide-ratio}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

- **Średni współczynnik schodzenia** pokazuje średni współczynnik schodzenia dla określonego przedziału czasowego.
- **Średnia prędkość pionowa** pokazuje, jak szybko się wznosisz lub opadasz w danym przedziale czasowym: różnicę wysokości między pierwszym i ostatnim punktem przedziału, podzieloną przez czas między nimi. Wartości dodatnie oznaczają wznoszenie, ujemne — opadanie. Można ustawić przedział czasowy dla tego widżetu od 15 sekund do 60 minut.

| | |
|:------------|:------------|
| Włącz | *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → Glide ratio* |
| Poprzez dotknięcie | Zmienia *Średni współczynnik schodzenia* lub *Średnią prędkość pionową*  |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |

</TabItem>

<TabItem value="ios" label="iOS">

- **Średni współczynnik schodzenia** pokazuje średni współczynnik schodzenia dla określonego przedziału czasowego.
- **Średnia prędkość pionowa** pokazuje, jak szybko się wznosisz lub opadasz w danym przedziale czasowym: różnicę wysokości między pierwszym i ostatnim punktem przedziału, podzieloną przez czas między nimi. Wartości dodatnie oznaczają wznoszenie, ujemne — opadanie. Można ustawić przedział czasowy dla tego widżetu od 15 sekund do 60 minut.

| | |
|:------------|:------------|
| Włącz | *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → Glide ratio* |
| Poprzez dotknięcie | Zmienia *Średni współczynnik schodzenia* lub *Średnia prędkość pionowa*  |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |

</TabItem>

</Tabs>  


## Poziom baterii {#battery-level}

![Widżet poziomu baterii](@site/static/img/widgets/battery_level_widget.png)  

Widżet **Poziem baterii** wyświetla procent naładowania baterii urządzenia bezpośrednio na ekranie mapy i aktualizuje się automatycznie co najmniej raz na minutę.

- **iOS 17 i nowsze** — Ze względu na **ograniczenia prywatności**, dane o poziomie naładowania baterii są dostępne tylko w 5% przyrostach (np. 35%, 60% lub 85%). Jest to ograniczenie systemowe nałożone przez Apple.

- **Urządzenia z systemem Android** — widżet wyświetla dokładny procent naładowania baterii zgłaszany przez system, bez zaokrąglania.

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="map_widget_battery"/>* |
|   | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → <Translate ios="true" ids="map_widget_battery"/>* |
| Poprzez dotknięcie | Bez zmian |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |


## Widżet współrzędnych {#coordinates-widget}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Widżet współrzędnych Android](@site/static/img/widgets/coordinates_widget_1.png) ![Widżet współrzędnych Android](@site/static/img/widgets/coordinates_widget_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">

![Widżet współrzędnych iOS](@site/static/img/widgets/coordinates_widget_ios_2.png)  

</TabItem>

</Tabs>

OsmAnd oferuje dwa rodzaje widżetów współrzędnych:

- **Współrzędne: środek mapy** - pokazuje współrzędne geograficzne bieżącego środka mapy.
- **Współrzędne: bieżąca lokalizacja** - pokazuje współrzędne geograficzne bieżącej geolokalizacji.

Widżety współrzędnych są wyświetlane u góry ekranu. Ikony z zielonym tłem pokazują szerokość i długość geograficzną punktu w środku widocznej części mapy, a te z niebieskim tłem pokazują współrzędne bieżącej lokalizacji. Informacje o obsługiwanych *formatach współrzędnych* można znaleźć w artykule *[Wyszukiwanie współrzędnych](../search/search-coordinates.md#coordinate-format)*.

Każdy widżet współrzędnych ma własne ustawienie *Format*. Domyślnie widżet pokazuje współrzędne w formacie podstawowym z [listy formatów współrzędnych](../search/search-coordinates.md#customize-coordinate-format) profilu. Aby wybrać inny format, długo dotknij widżetu i wybierz *Ustawienia* w [menu kontekstowym widżetu](../widgets/configure-screen.md#widget-context-menu). Dwa widżety współrzędnych mogą pokazywać współrzędne w różnych formatach.

Wybrany format jest zapisywany w ustawieniach widżetu: jest kopiowany razem z ustawieniami profilu, a zresetowanie ustawień widżetu przywraca format podstawowy.

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → <Translate android="true" ids="top_widgets_panel"/>/<Translate android="true" ids="bottom_widgets_panel"/> → <Translate android="true" ids="coordinates_widget"/>* |
|   | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → <Translate ios="true" ids="top_widgets_panel"/>/<Translate ios="true" ids="bottom_widgets_panel"/> → <Translate ios="true" ids="coordinates"/>* |
| Poprzez dotknięcie | Kopiuje współrzędne do schowka. |
| Format | **Android:** *[Menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) → <Translate android="true" ids="shared_string_settings,navigate_point_format"/>* |
|   | **iOS:** *[Menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) → <Translate ios="true" ids="shared_string_settings,coords_format"/>* |


## Informacje GPS   {#gps-info}

<InfoAndroidOnly />

![Widżet informacji GPS Android](@site/static/img/widgets/gps_info_widget.png)

Widżet informacji GPS (Global Positioning System) pokazuje liczbę satelitów, które urządzenie aktualnie wykrywa i wykorzystuje. Można go użyć do sprawdzenia stanu GPS w przypadku słabego sygnału.  

Możesz zresetować bieżącą pamięć podręczną GPS poprzez:
*<Translate android="true" ids="shared_string_menu,open_settings,rendering_value_browse_map_name,configure_profile,debugging_and_development,agps_info"/>*.  

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="map_widget_gps_info"/>* |  
| Poprzez dotknięcie | Otwiera menu stanu GPS z narzędziami innych firm do konfiguracji wbudowanego urządzenia GPS. |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |


## Pozycja słońca {#sun-position}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Widżety zachodu i wschodu słońca](@site/static/img/widgets/sun_position.png) ![Widżety zachodu i wschodu słońca](@site/static/img/widgets/sun_position_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Widżety zachodu i wschodu słońca](@site/static/img/widgets/sun_position_4_ios.png) ![Widżety zachodu i wschodu słońca](@site/static/img/widgets/sun_position_3_ios.png)

</TabItem>

</Tabs>  

Widżety pozycji słońca pokazują czas następnego wschodu i zachodu słońca dla środka mapy. Po dotknięciu wyświetlają czas pozostały do spodziewanego zachodu lub wschodu słońca. W obu przypadkach czas jest oparty na skonfigurowanym czasie urządzenia.

- **<Translate ios="true" ids="map_widget_sun_position"/>**. <Translate ios="true" ids="map_widget_sun_position_desc"/>
- **<Translate ios="true" ids="map_widget_sunrise"/>**. <Translate ios="true" ids="map_widget_sunrise_desc"/>
- **<Translate ios="true" ids="map_widget_sunset"/>**. <Translate ios="true" ids="map_widget_sunset_desc"/>

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="map_widget_sun_position"/> → <Translate android="true" ids="map_widget_sun_position"/>, <Translate android="true" ids="shared_string_sunrise"/>, <Translate android="true" ids="shared_string_sunset"/>* |
|   |  **iOS**: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → <Translate ios="true" ids="map_widget_sun_position"/> → <Translate ios="true" ids="map_widget_sun_position"/>, <Translate ios="true" ids="map_widget_sunrise"/>, <Translate ios="true" ids="map_widget_sunset"/>* |
| Poprzez dotknięcie | Przełącza między pozostałym czasem a czasem następnego wschodu/zachodu słońca. |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |


## Linijka promienia {#radius-ruler}

:::note  
Bardziej szczegółowy opis można przeczytać tutaj: **[Linijka promienia i linijka](../widgets/radius-ruler)**.  
:::  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ekran linijki promienia](@site/static/img/widgets/radius_ruler_widget.png)

</TabItem>

<TabItem value="ios" label="iOS">

<table class="blogimage">
    <tr>
        <td><img src={require('@site/static/img/widgets/radius_ruler_widget_ios.png').default} alt="Linijka promienia"/></td>
        <td><img src={require('@site/static/img/widgets/radius_ruler_widget_ios_1.png').default} alt="Linijka promienia"/></td>
        <td><img src={require('@site/static/img/widgets/radius_ruler_widget_ios_2.png').default} alt="Linijka promienia"/></td>
    </tr>
</table>

</TabItem>

</Tabs>

Widżet Linijka promienia pokazuje odległość między Twoją lokalizacją a punktem środkowym Linijki promienia. Promień pierwszego okręgu jest równy [skali mapy](../widgets/radius-ruler.md#ruler).

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="radius_ruler_item"/>* |
|   |  **iOS**: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → <Translate ios="true" ids="map_widget_ruler_control"/>* |
| Poprzez dotknięcie | Zmienia stan widżetu między trybami czarnej skali, skali szarości i niewidocznym. |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |
| Format | *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,general_settings_2,units_and_formats,unit_of_length"/>*  |


## Prędkościomierz {#speedometer}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Prędkościomierz](@site/static/img/widgets/speedometer_1_andr_new.png)   ![Prędkościomierz](@site/static/img/widgets/speedometer_2_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Prędkościomierz](@site/static/img/widgets/speedometer_1_ios.png)   ![Prędkościomierz](@site/static/img/widgets/speedometer_2_ios_new.png)

</TabItem>

</Tabs>

**Widżet prędkościomierza** to graficzne przedstawienie aktualnej prędkości pojazdu na podstawie *danych otrzymanych z GPS*. Pozwala on w czasie rzeczywistym monitorować zgodność prędkości z dopuszczalnym limitem prędkości. Dopuszczalny limit prędkości jest dostarczany przez [dane OpenStreetMap](https://wiki.openstreetmap.org/wiki/Key:maxspeed) dla danego odcinka drogi oraz ustawienie [Tolerancja limitu prędkości](../navigation/guidance/voice-navigation.md#speed-limit) w OsmAnd.  

Gdy Twoja aktualna prędkość zbliża się do skonfigurowanej tolerancji limitu prędkości, widżet zmienia swój wygląd, aby zapewnić wczesne ostrzeżenie. Gdy limit prędkości zostanie przekroczony (z uwzględnieniem tolerancji), widżet przełącza się na bardziej wyraźne wskazanie „przekroczenia”. Wskazanie ostrzeżenia/przekroczenia jest pokazywane przez zmianę kolorów widżetu (tło, wartość prędkości i jednostki). Zmiana wyglądu może być animowana, aby przyciągnąć uwagę podczas przekraczania progu tolerancji lub limitu.

![Prędkościomierz](@site/static/img/widgets/speed_alert.gif)

- W *ustawieniach prędkościomierza* można wybrać rozmiar (**Wysokość**) widżetu na ekranie aplikacji jako *Mały*, *Średni* lub *Duży*.
- Można określić, kiedy otrzymywać **Ostrzeżenie o przekroczeniu prędkości**, wybierając *Zawsze* lub *Po przekroczeniu*. Jeśli ostrzeżenie o limicie prędkości jest ustawione na Zawsze, widżet może pokazywać zarówno wskazanie „zbliżanie się/tolerancja”, jak i „przekroczenie”. Jeśli ostrzeżenie o limicie prędkości jest ustawione na Po przekroczeniu, wskazanie jest pokazywane tylko po przekroczeniu limitu prędkości.

<table class="blogimage">
    <tr>
        <td><img src={require('@site/static/img/widgets/speedometer_4_andr.png').default} alt="Prędkościomierz"/></td>
        <td><img src={require('@site/static/img/widgets/speedometer_4_ios.png').default} alt="Prędkościomierz"/></td>
    </tr>
</table>

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_other,shared_string_speedometer"/>* |
|        | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,other_location"/>* *→ Prędkościomierz* |
| Format | *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,general_settings_2,units_and_formats,default_speed_system"/>*  |


## Widżety wtyczek {#plugin-widgets}

Te widżety są włączane i działają w połączeniu z odpowiednimi wtyczkami.


### Widżety nagrywania podróży   {#trip-recording-widgets}

:::note  
Bardziej szczegółowy opis można przeczytać tutaj: **[<Translate android="true" ids="record_plugin_name"/> plugin](../plugins/trip-recording.md)**.  
:::  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Widżet nagrywania podróży](@site/static/img/widgets/wid_trip_rec.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Widżet nagrywania podróży](@site/static/img/widgets/widget_trip_recording-_rec_ios.png)

</TabItem>

</Tabs>

Widżety nagrywania podróży odnoszą się do [wtyczki <Translate android="true" ids="record_plugin_name"/>](../plugins/trip-recording.md#widgets). Możesz używać widżetów do przeglądania krótkich informacji o nagrywaniu trasy na ekranie. Takich jak *Dystans*, *Czas trwania*, *Pod górę*, *Z góry*, *Maks. prędkość* i *Średnie nachylenie*.

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="map_widget_monitoring"/>* |
|   |  **iOS**: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="map_widget_monitoring"/>* |
| Poprzez dotknięcie | Rozpoczyna/Zatrzymuje nagrywanie trasy lub Wyświetla wykres. |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |


### Widżety czujników zewnętrznych {#external-sensors-widgets}

:::note
Aby dodać widżety czujników zewnętrznych do ekranu mapy, włącz wtyczkę OsmAnd [Czujniki zewnętrzne](../plugins/external-sensors.md).
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Widżety czujników zewnętrznych Android](@site/static/img/widgets/external-sensors-widgets_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Widżet nagrywania podróży](@site/static/img/widgets/external-sensors-widgets_ios.png)

</TabItem>

</Tabs>

Widżety odnoszą się do [wtyczki Czujniki zewnętrzne](../plugins/external-sensors.md#widgets). Możesz ich używać do przeglądania krótkich informacji z zewnętrznych czujników, takich jak: **<Translate android="true" ids="map_widget_ant_heart_rate"/>, <Translate android="true" ids="map_widget_ant_bicycle_power"/>** (*tylko Android*), **<Translate android="true" ids="map_widget_ant_bicycle_cadence"/>, <Translate android="true" ids="map_widget_ant_bicycle_speed"/>, <Translate android="true" ids="map_widget_ant_bicycle_dist"/>** i **<Translate android="true" ids="external_device_characteristic_temperature"/>**. Możesz również wybrać **poziom baterii** podłączonych czujników BLE, który będzie wyświetlany bezpośrednio w widżecie.  

- Aby dodać widżet — [włącz](../plugins/index.md#enable--disable) wtyczkę OsmAnd Czujniki zewnętrzne.

- Aby dodać czujniki, wybierz jedną z opcji:
  - Przejdź do *Menu → Wtyczki → Czujniki zewnętrzne → Ustawienia → Sparuj nowy czujnik*.
  - Przejdź do *Menu → Konfiguruj ekran → Wybierz panel → Dodaj widżet → Czujniki zewnętrzne → Wybierz czujnik → Ustawienia → Sparuj nowy czujnik*.

- Dodaj widżety, nawet jeśli nie jest podłączony żaden czujnik zewnętrzny.

- **Wszystkie dodane widżety są widoczne**, nawet jeśli nie jest podłączony żaden czujnik zewnętrzny.

- Użyj [wtyczki Nagrywanie podróży](../plugins/trip-recording.md#recording-settings), aby rejestrować dane z czujników.

- Przeczytaj o tym, jak wybrać, który czujnik (tego samego typu) ma być wyświetlany w widżecie [tutaj](../plugins/external-sensors.md#widget-settings).

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="external_sensor_widgets"/>* |
| | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → <Translate ios="true" ids="external_sensors_plugin_name"/>* |
| Poprzez dotknięcie | Bez zmian (*Android*) / Przełącza tryb między danymi czujnika a poziomem baterii (*iOS*). |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |


### Widżety metryk pojazdu {#vehicle-metrics-widgets}


:::note
Aby dodać widżety metryk pojazdu do ekranu mapy, włącz wtyczkę OsmAnd [Metryki pojazdu](../plugins/vehicle-metrics.md).
:::


<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Widżety metryk pojazdu Android](@site/static/img/widgets/vehicle_metrics_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Widżety metryk pojazdu Android](@site/static/img/widgets/vehicle_metrics_ios.png)

</TabItem>

</Tabs>


Widżety należą do [wtyczki Metryki pojazdu](../plugins/vehicle-metrics.md#widgets). Możesz ich używać do przeglądania informacji z podłączonego skanera OBD-II, takich jak (*14 metryk*): **Napięcie adaptera**,&nbsp; **Temperatura otoczenia**,&nbsp; **Napięcie baterii**,&nbsp; **Obliczone obciążenie silnika**,&nbsp; **Temperatura płynu chłodzącego**,&nbsp; **Temperatura oleju silnikowego**,&nbsp; **Czas pracy silnika**,&nbsp; **Prędkość obrotowa silnika** (*bezpłatne*),&nbsp; **Zużycie paliwa**,&nbsp; **Ciśnienie paliwa**,&nbsp; **Temperatura wlotu**,&nbsp; **Pozostałe paliwo**,&nbsp; **Pozycja przepustnicy** i **Prędkość pojazdu** (*bezpłatne*).  

- Aby dodać widżety metryk pojazdu do ekranu mapy, [włącz](../plugins/index.md#enable--disable) **wtyczkę Metryki pojazdu**.
- Możesz dodawać widżety, nawet jeśli nie jest podłączony żaden skanera OBD-II.
- Wszystkie dodane widżety są widoczne, niezależnie od tego, czy skaner OBD-II jest podłączony, czy nie.
- Aby uzyskać dokładne wartości **Zużycia paliwa**, określ _[pojemność zbiornika paliwa](../navigation/guidance/vehicle-parameters.md#overview)_ pojazdu w ustawieniach profilu. Tryby zużycia na odległość wymagają również danych GPS.
- Aby edytować widżet, dotknij widżetu dodanego do panelu, a następnie dotknij *Ustawienia* lub bezpośrednio dotknij *ikony Ustawienia* w polu widżetu.

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet →  <Translate android="true" ids="obd_widget_group"/>* |
|  | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet →  <Translate ios="true" ids="obd_plugin_name"/>* |
| Poprzez dotknięcie | Bez zmian |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |


### Widżety pogodowe {#weather-widgets}

:::note
Aby dodać widżety pogodowe do ekranu mapy, włącz wtyczkę OsmAnd [Pogoda](../plugins/weather.md).
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Widżet pogody Android](@site/static/img/widgets/weather_widgets_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Widżet pogody iOS](@site/static/img/widgets/weather_widgets_ios.png)

</TabItem>

</Tabs>  

Widżety pogodowe wyświetlają aktualne informacje o pogodzie dla centralnego punktu na mapie. Są one automatycznie włączane na ekranie podczas przeglądania za pomocą wtyczki (*Menu → Pogoda*) i można wybrać, które z nich umieścić na ekranie głównym do codziennego użytku (*Menu → Dostosuj ekran*). Więcej na ten temat można przeczytać w artykule [Wtyczka Pogoda](../plugins/weather.md).

- **Temperatura**. <Translate android="true" ids="temperature_widget_desc"/>
- **Ciśnienie powietrza**. <Translate android="true" ids="air_pressure_widget_desc"/>
- **Wiatr**. <Translate android="true" ids="wind_widget_desc"/>
- **Chmura**. <Translate android="true" ids="clouds_widget_desc"/>
- **Opady**. <Translate android="true" ids="precipitation_widget_desc"/>

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="shared_string_weather"/>* |
|   |  **iOS**: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → <Translate ios="true" ids="shared_string_weather"/>* |  
| Poprzez dotknięcie | Pokazuje w wyskakującym oknie dialogowym datę i godzinę, dla której informacje o pogodzie są istotne. |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |
| Format | *Menu → Wtyczki → Pogoda → Ustawienia* lub *Menu → Ustawienia → Profil aplikacji → Pogoda* |  


### Widżet parkowania {#parking-widget}

:::note
Aby dodać widżety parkowania do ekranu mapy, włącz wtyczkę OsmAnd [wtyczka pozycji parkowania](../plugins/parking.md).
:::  

![Widżet parkingu](@site/static/img/plugins/parking/parking_widget.png)  

Widżet wtyczki Parkowanie pokazuje odległość od środka ekranu do miejsca parkingowego. Aby ustawić miejsce parkingowe na mapie, powiększ do wymaganego poziomu, a następnie długo dotknij miejsca na mapie, aby otworzyć menu kontekstowe. Postępuj zgodnie z [tymi ustawieniami](../plugins/parking.md#set-a-spot).  

**Uwaga:** Widżet parkowania pojawi się tylko wtedy, gdy pozycja parkowania została dodana do mapy. Bez zapisanej pozycji parkowania widżet nie będzie widoczny.

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="map_widget_parking"/>* |
|   |  **iOS**: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → <Translate ios="true" ids="parking_place"/>* |
| Poprzez dotknięcie | Przesuwa widok mapy do pozycji parkowania. |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |
| Format | *<Translate android="true" ids="shared_string_menu,configure_profile,general_settings_2,units_and_formats,unit_of_length"/>* |


### Widżet Mapillary {#mapillary-widget}

:::note  
Aby dodać widżet Mapillary do ekranu mapy, włącz wtyczkę OsmAnd [Mapillary](../plugins/mapillary.md).  
:::  

![Widżet Mapillary](@site/static/img/widgets/mapillary_widget.png)

Jest to widżet wtyczki Mapillary, który zapewnia szybki dostęp do aplikacji Mapillary, która umożliwia dodawanie [*zdjęć na poziomie ulicy*](../plugins/mapillary.md#enable-layer). Widżet jest dodawany do mapy automatycznie po włączeniu wtyczki.

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="mapillary"/>* |
|   |  **iOS**: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → <Translate ios="true" ids="mapillary"/>* |
| Poprzez dotknięcie | Otwiera aplikację [Mapillary](https://www.mapillary.com/). |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |


### Widżet notatek audio/wideo {#audiovideo-notes-widget}

<InfoAndroidOnly />

:::note
Aby dodać widżety notatek audio/wideo do ekranu mapy, włącz wtyczkę OsmAnd [Notatki audio/wideo](../plugins/audio-video-notes.md).
:::

![Widżet notatek audio/wideo](@site/static/img/plugins/audio-video-notes/audio_video_notes_widget.png)  

Są to widżety wtyczki Notatki audio/wideo, które zapewniają szybki dostęp do rozpoczynania/zatrzymywania nagrywania notatek audio, wideo lub zdjęć.  

Możesz skonfigurować, która akcja jest domyślnie wybrana:

- *Na żądanie*. Stan domyślny. Za każdym razem wyświetlane jest okno dialogowe wyboru akcji.
- *Nagraj dźwięk* - nagrywa notatkę audio.
- *Nagraj wideo* - pozwala nagrać wideo.
- *Zrób zdjęcie* - pozwala zrobić zdjęcie.  

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="map_widget_av_notes"/>*  |
| Poprzez dotknięcie | Rozpoczyna / zatrzymuje robienie notatki  |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |


### Widżet Tracker {#tracker-widget}

<InfoAndroidOnly />

:::note
Aby dodać widżet Tracker do ekranu mapy, włącz wtyczkę OsmAnd [Tracker](../plugins/osmand-tracker.md).
:::  

Aby wtyczka i widżet działały, należy zainstalować [OsmAnd Online GPS Tracker](https://play.google.com/store/apps/details?id=net.osmand.telegram) z Google Play lub innych źródeł.  

Ten widżet wtyczki OsmAnd Tracker służy do szybkiego dostępu do aplikacji OsmAnd Tracker i udostępniania informacji o lokalizacji innym użytkownikom. Aplikacja wysyła wiadomości *Lokalizacja na żywo* do wybranych czatów w określonym czasie, wyświetla listę kontaktów i grup oraz sprawdza czaty pod kątem wiadomości z Twoją lokalizacją, które są następnie wyświetlane na mapie w OsmAnd.  

![Widżet trackera](@site/static/img/plugins/online-tracker/tracker_widget.png)

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="tracker_item"/>* |
| Poprzez dotknięcie | Otwiera aplikację OsmAnd Online GPS Tracker. |


### Widżety deweloperskie {#developer-widgets}

:::note
Aby dodać widżety deweloperskie do ekranu mapy, włącz wtyczkę OsmAnd [wtyczka rozwoju OsmAnd](../plugins/development.md).
:::

**Widżety deweloperskie** dostarczają informacji o [prędkości renderowania mapy](../plugins/development.md#map-rendering-fps-widget) i parametrach pozycji wirtualnej kamery, w tym [poziomie powiększenia](../plugins/development.md#zoom-level), [odległości](../plugins/development.md#distance-to-target) do środka mapy, [wysokości kamery](../plugins/development.md#camera-elevation) i [kącie nachylenia](../plugins/development.md#camera-tilt).  

#### FPS renderowania mapy {#map-rendering-fps}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Widżet FPS Android](@site/static/img/widgets/fps_widgets_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">

![Widżet FPS iOS](@site/static/img/widgets/fps_widget_ios.png)

</TabItem>

</Tabs>

[Widżet FPS renderowania mapy](../plugins/development.md#map-rendering-fps-widget) wyświetla prędkość renderowania mapy i jej elementów, mierzoną w klatkach na sekundę (FPS). Wyższa wartość FPS oznacza szybsze renderowanie i płynniejszą wydajność wizualną.

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="map_widget_rendering_fps"/>* |
|   |  **iOS**: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → <Translate ios="true" ids="developer_widgets,map_widget_rendering_fps"/>* |
| Poprzez dotknięcie | Bez zmian |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |


#### Widżety kamery {#camera-widgets}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Widżety pozycji kamery](@site/static/img/widgets/camera_position_widgets_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Widżety pozycji kamery 2](@site/static/img/widgets/camera_position_widgets_2_ios.png)

</TabItem>

</Tabs>

**Widżety kamery** pozwalają monitorować wyrównanie między mapą OsmAnd a powierzchnią ziemi.

- [Nachylenie kamery](../plugins/development.md#camera-tilt). Wyświetla kąt nachylenia kamery w trybie perspektywy. Wartość domyślna to 90° (bez nachylenia).
- [Wysokość kamery](../plugins/development.md#camera-elevation). Wskazuje wysokość kamery nad poziomem powierzchni.
- [Poziom powiększenia](../plugins/development.md#zoom-level). <Translate android="true" ids="map_widget_zoom_level_desc"/>
- [Odległość od kamery do celu](../plugins/development.md#distance-to-target). Mierzy odległość między kamerą a lokalizacją docelową na mapie.

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="developer_widgets"/>* |
|   |  **iOS**: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Wybierz panel → Dodaj widżet → <Translate ios="true" ids="developer_widgets"/>* |
| Poprzez dotknięcie | Przełącza między trybami (*Poziem powiększenia*)  / Bez zmian (*Inne*) |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |


#### Informacje o pamięci {#memory-info}

<InfoAndroidOnly />

![Widżety informacji o pamięci](@site/static/img/widgets/memory_info.png)

Widżet **Informacje o pamięci** to narzędzie deweloperskie do monitorowania, jak OsmAnd wykorzystuje pamięć urządzenia. Dostarcza informacji o różnych typach pamięci używanych przez aplikację.

Dostępne tryby:  
- **<Translate android="true" ids="memory_used_settings"/>** — Wyświetla ilość pamięci Java heap aktualnie używanej przez obiekty w aplikacji.
- **<Translate android="true" ids="memory_allocated_settings"/>** — Pokazuje ilość pamięci, którą Java Virtual Machine (JVM) aktualnie przydzieliła dla aplikacji.
- **<Translate android="true" ids="memory_limit_settings"/>** — Wskazuje maksymalny rozmiar Java heap dozwolony dla aplikacji przez system Android.
- **<Translate android="true" ids="memory_native_settings"/>** — Wyświetla ilość pamięci przydzielonej za pośrednictwem natywnego kodu (C/C++), w tym bibliotek systemowych i komponentów NDK.
- **<Translate android="true" ids="memory_graphics_settings"/>** — Pokazuje ilość pamięci używanej na zasoby graficzne, takie jak tekstury i bufory OpenGL.

**UWAGA:** Wartości pamięci mogą się zmieniać w zależności od procesów systemowych, aplikacji w tle i bieżącej aktywności w OsmAnd. Te wartości są dynamiczne i przeznaczone głównie do debugowania i monitorowania wydajności.

| | |
|:------------|:------------|
| Włącz | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Wybierz panel → Dodaj widżet → <Translate android="true" ids="developer_widgets,map_widget_memory_info"/>* |
| Poprzez dotknięcie | Bez zmian |
| Długie dotknięcie | Otwiera [menu kontekstowe widżetu](../widgets/configure-screen.md#widget-context-menu) |


## Powiązane artykuły {#related-articles}

- [Konfiguracja ekranu](./configure-screen.md)
- [Przyciski mapy](./map-buttons.md)
- [Widżety nawigacyjne](./nav-widgets.md)
- [Linijka promienia i linijka](./radius-ruler.md)
- [Widżety znaczników](./markers.md)
- [Szybka akcja](./quick-action.md)