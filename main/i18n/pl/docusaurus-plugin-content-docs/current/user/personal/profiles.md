---
source-hash: e731aa673b163fa8f8b94c9222e3ef3825584263789a0825611b71ac9d83ff92
sidebar_position: 4
title:  Profile (Ustawienia)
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

OsmAnd oferuje szereg domyślnych profili dostosowanych do różnych aktywności, w tym jazdy samochodem, jazdy na rowerze, spacerów i bardziej specjalistycznych aktywności, takich jak jazda na nartach i pływanie łodzią. Profile te mają na celu poprawę jakości nawigacji w zależności od wykonywanej aktywności. Każdy profil zawiera konfigurowalne opcje, umożliwiające dostosowanie ustawień i włączenie dodatkowych wtyczek w celu dopasowania do własnych preferencji.

- Niektóre profile, takie jak *Narty* i *Łódź*, mają **dodatkowe funkcje**, które stają się dostępne dopiero po włączeniu odpowiednich wtyczek.

     - Wtyczki można aktywować, przechodząc do *Menu → Wtyczki → Widok mapy narciarskiej* lub *Widok mapy morskiej*.
     - Włączenie wtyczek zapewnia profilom podstawowe funkcje spełniające określone wymagania tych działań.

- Należy pamiętać, że niektóre profile, takie jak **Ciężarówka**, **Motocykl**, **Motorower**, **Pociąg**, **Samolot**, **Łódź** i **Jazda konna**, nie są domyślnie aktywowane.

     - Aby uzyskać dostęp do tych profili i korzystać z nich, należy je ręcznie włączyć w *<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles"/>*.
     - Ta metoda pomaga utrzymać uporządkowaną i odpowiednią listę profili poprzez aktywację tylko tych wymaganych do określonych działań.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

- *<Translate android="true" ids="shared_string_menu,configure_profile"/>* (Przeglądaj mapę lub dowolny inny profil)
- *<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles"/>*  

![Ustawienia profili Android](@site/static/img/personal/profiles/profile_settings_overview_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles"/>*

![Ustawienia profili iOS](@site/static/img/personal/profiles/profile_settings_ios.png)

</TabItem>

</Tabs>


## Konfiguracja profilu {#profile-configuration}

:::caution Stosowanie ustawień tylko do określonego profilu
Wszystkie ustawienia dotyczą wyłącznie aktualnie wybranego profilu aplikacji.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ustawienia profili Android](@site/static/img/personal/profiles/profile_settings_menu_1_andr.png)  ![Ustawienia profili Android](@site/static/img/personal/profiles/profile_settings_menu_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Ustawienia profili iOS](@site/static/img/personal/profiles/profile_settings_menu_2_ios.png)

</TabItem>

</Tabs>

Ta sekcja zawiera wszystkie ustawienia związane z wyglądem, opcjami nawigacji, wyświetlaniem mapy, menu ustawień i ekranem profilu.


### Darmowa kopia zapasowa w chmurze {#free-cloud-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_profile"/>*

![Funkcje folderu Ulubione Android](@site/static/img/personal/profile_settings_free_backup_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles"/>*

![Akcje Ulubionych iOS](@site/static/img/personal/profile_settings_free_backup_ios.png)

</TabItem>

</Tabs>

OsmAnd pozwala na [tworzenie kopii zapasowych](../personal/osmand-cloud.md#osmand-start) ustawień profilu aplikacji w OsmAnd Cloud, zapewniając, że konfiguracje są bezpiecznie przechowywane i łatwo przywracane w wersjach na Androida, iOS i w przeglądarce. Ta funkcja tworzenia kopii zapasowych chroni ustawienia w przypadku awarii urządzenia lub ponownej instalacji aplikacji. Możesz skorzystać z tego specjalnego planu, używając [OsmAnd Start](../personal/osmand-cloud.md#osmand-start).  

Aby korzystać z *Darmowej kopii zapasowej ustawień*, musisz mieć konto [OsmAnd Cloud](../personal/osmand-cloud.md#login). Jeśli masz subskrypcję *OsmAnd Pro* lub aktywne konto *OsmAnd Cloud*, baner promocyjny nie będzie wyświetlany.


## Ustawienia ogólne {#general-settings}

Ta sekcja zawiera ustawienia motywu aplikacji i przycisku kompasu, jednostek i formatów danych mapy i profilu, zewnętrznych urządzeń wejściowych i wiele innych ustawień w celu stworzenia optymalnej konfiguracji dla wybranego profilu.

### Wygląd {#appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_profile,general_settings_2,shared_string_appearance"/>*

![Ustawienia ogólne profili Wygląd Android](@site/static/img/personal/profiles/profiles_appearance_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,general_settings_2,shared_string_appearance"/>*

![Ustawienia ogólne profili Wygląd iOS](@site/static/img/personal/profiles/profiles_appearance_3_ios.webp)

</TabItem>

</Tabs>

- **<Translate android="true" ids="choose_osmand_theme"/>**. Umożliwia ustawienie motywu dziennego i nocnego dla aplikacji, który można zastosować do jednego profilu lub wszystkich naraz. Ta opcja nie zmienia ustawień [trybu mapy](../map/vector-maps.md#map-mode).
  - *Motyw <Translate android="true" ids="dark_theme"/>*
  - *Motyw <Translate android="true" ids="light_theme"/>*
  - *<Translate android="true" ids="system_default_theme"/>*  
      Stosuje motyw systemowy. Domyślnie i dla wszystkich nowych użytkowników styl mapy odpowiada jasnemu lub ciemnemu motywowi wybranemu w ustawieniach systemowych urządzenia.
- **<Translate android="true" ids="rotate_map_to"/>**. Umożliwia wybór [trybu orientacji mapy](../map/interact-with-map.md#map-orientation-modes) dla wybranego profilu.
  - *<Translate android="true" ids="rotate_map_manual_opt"/>*
  - *<Translate android="true" ids="rotate_map_bearing_opt"/>*
  - *<Translate android="true" ids="rotate_map_compass_opt"/>*
  - *<Translate android="true" ids="rotate_map_north_opt"/>*

- **<Translate android="true" ids="map_screen_orientation"/>**. Ustawia i blokuje pozycję ekranu w aplikacji OsmAnd. Ta funkcja nie jest obsługiwana na iPadzie.
  - *<Translate android="true" ids="map_orientation_portrait"/>*
  - *<Translate android="true" ids="map_orientation_portrait_inverted"/>*
  - *<Translate android="true" ids="map_orientation_landscape"/>*
  - *<Translate android="true" ids="map_orientation_landscape_inverted"/>*
  - *<Translate android="true" ids="map_orientation_default"/>*  

- **[<Translate android="true" ids="screen_control"/>](../navigation/guidance/voice-navigation.md#screen-control)** (*tylko Android*). Otwiera menu sterowania ekranem, w którym można wybrać opcje ekranu urządzenia podczas nawigacji w celu oszczędzania zużycia baterii urządzenia.  

- **Pozostaw ekran włączony** (*tylko iOS*). Określa, kiedy ekran urządzenia pozostaje włączony, gdy OsmAnd jest otwarty.
  - *<Translate ios="true" ids="shared_string_system_default"/>*. Ekran wyłącza się zgodnie z czasem automatycznej blokady ustawionym w ustawieniach urządzenia.
  - *Podczas nawigacji*. Ekran pozostaje włączony, gdy nawigacja jest aktywna, a po jej wstrzymaniu lub zatrzymaniu wyłącza się zgodnie z czasem automatycznej blokady. Ta opcja nie jest dostępna dla profilu *<Translate ios="true" ids="rendering_value_browse_map_name"/>*.
  - *<Translate ios="true" ids="shared_string_always"/>*. Ekran pozostaje włączony przez cały czas, gdy OsmAnd jest otwarty.
  - Domyślnie profil *<Translate ios="true" ids="rendering_value_browse_map_name"/>* używa opcji *<Translate ios="true" ids="shared_string_system_default"/>*, a pozostałe profile używają opcji *Podczas nawigacji*.


### Jednostki i formaty {#units--formats}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ustawienia ogólne profili Jednostki i formaty Android](@site/static/img/personal/profiles/units_formats_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Ustawienia ogólne profili Jednostki i formaty iOS](@site/static/img/personal/profiles/units_formats_ios.png)

</TabItem>

</Tabs>

W sekcji **Jednostki i formaty** można dostosować jednostki miary i formaty, aby dostosować je do osobistych preferencji i standardów regionalnych, zapewniając, że wszystkie dane są wyświetlane w wygodny i znajomy sposób.


<!--

<table>
    <thead>
        <tr>
            <th>Parameter</th>
            <th>Format</th>
            <th>Note</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td rowspan=4 align="left">**<Translate android="true" ids="driving_region"/>**</td>
            <td rowspan=2 align="left"><Translate android="true" ids="shared_string_automatic"/></td>
            <td align="left">According to the device location.</td>
        </tr>
        <tr>
            <td rowspan=2 align="left"><Translate android="true" ids="driving_region_europe_asia"/></td>
            <td align="left"><Translate android="true" ids="right_side_navigation"/>, <Translate android="true" ids="si_km_m"/></td>
        </tr>
        <tr>
            <td align="left"><Translate android="true" ids="driving_region_us"/></td>
            <td align="left"><Translate android="true" ids="right_side_navigation"/>, <Translate android="true" ids="si_mi_feet"/></td>
        </tr>
    </tbody>
</table>

-->

|  |  |  |
|:------------|:---------------|:---------------|
| **<Translate android="true" ids="driving_region"/>** | <Translate android="true" ids="shared_string_automatic"/> | <ul><li>Zgodnie z lokalizacją urządzenia</li></ul> |
|            | <Translate android="true" ids="driving_region_europe_asia"/>   | <ul><li><Translate android="true" ids="right_side_navigation"/></li><li><Translate android="true" ids="si_km_m"/></li></ul>  |
|            | <Translate android="true" ids="driving_region_us"/>   |  <ul><li><Translate android="true" ids="right_side_navigation"/></li><li><Translate android="true" ids="si_mi_feet"/></li></ul>  |
|            | <Translate android="true" ids="driving_region_canada"/>   | <ul><li><Translate android="true" ids="right_side_navigation"/></li><li><Translate android="true" ids="si_km_m"/></li></ul>   |
|            | <Translate android="true" ids="driving_region_uk"/>  |  <ul><li><Translate android="true" ids="left_side_navigation"/></li><li><Translate android="true" ids="si_mi_meters"/></li></ul>   |
|            | <Translate android="true" ids="driving_region_japan"/>   | <ul><li><Translate android="true" ids="left_side_navigation"/></li><li><Translate android="true" ids="si_km_m"/></li></ul>   |
|            | <Translate android="true" ids="driving_region_india"/>   | <ul><li><Translate android="true" ids="left_side_navigation"/></li><li><Translate android="true" ids="si_km_m"/></li></ul>   |
|            | <Translate android="true" ids="driving_region_australia"/>   |  <ul><li><Translate android="true" ids="left_side_navigation"/></li><li><Translate android="true" ids="si_km_m"/></li></ul>  |
|  |  |  |
| **<Translate android="true" ids="routing_attr_length_name"/>** | <Translate android="true" ids="si_km_m"/> | 1 km / 1000 m |
|          | <Translate android="true" ids="si_mi_feet"/> | 0.62 ml / 3281 ft (1000 m) |
|          | <Translate android="true" ids="si_mi_meters"/> | 0.62 ml / 1000 m |
|          | <Translate android="true" ids="si_mi_yard"/> | 1094 ya / 0.62 ml (1000 m) |
|          | <Translate android="true" ids="si_nm_ft"/>, <Translate android="true" ids="si_nm_mt"/> | 0.54 nmi / 3280.84 ft / 1000 m<br/>Długość stosuje się do wartości odległości poziomej (np. odległości jazdy/trasy i odległości manewrów w nawigacji).|
|  |  |  |
| **Wysokość** | <ul><li><Translate android="true" ids="shared_string_meters"/></li><li><Translate android="true" ids="shared_string_feet"/></li></ul> | 1 m / 3.28 ft<br/>Wysokość stosuje się do wartości wysokości/wzniesienia i powiązanych metryk (pod górę/w dół, zakres wysokości) w widżetach Wysokość, Informacjach o trasie nawigacyjnej i Statystykach śladu oraz etykietach wysokości szczytów górskich na mapie.<br/>Domyślnie Wysokość jest synchronizowana z Długością i staje się niezależna dopiero po ręcznej zmianie przez użytkownika. |
|  |  |  |
| **<Translate android="true" ids="coordinates_format"/>** | <Translate android="true" ids="dd_mm_mmmm_format"/> | Przykład: 50.12333° 19.93233° (szer. dł.) |
|          | <Translate android="true" ids="dd_mm_mmm_format"/> | Przykład: 50°7.393′ 19°55.941′ (szer. dł.)  |
|          | <Translate android="true" ids="dd_mm_ss_format"/> | Przykład: 50°7′23.6″ 19°55′56.4″ (szer. dł.) 23°27′30″ |
|          | <Translate android="true" ids="navigate_point_format_utm"/> | 34N 5552876 423678 (Strefa Współrzędna północna Współrzędna wschodnia) . [<Translate android="true" ids="utm_format_descr"/>](https://en.wikipedia.org/wiki/Universal_Transverse_Mercator_coordinate_system) |
|          | <Translate android="true" ids="navigate_point_format_mgrs"/> | Przykład: 34U DA 23678 52873 . [<Translate android="true" ids="mgrs_format_descr"/>](https://en.wikipedia.org/wiki/Military_Grid_Reference_System)  |
|          | <Translate android="true" ids="navigate_point_format_olc"/> | Przykład:  9F2X4WFJ+7W ([Open Location Code](https://en.wikipedia.org/wiki/Open_Location_Code) reprezentuje obszar 9m x 14m)  |
|          | <Translate android="true" ids="navigate_point_format_swiss_grid"/> | Przykład: 2 215 227.87, 830 915.9 ([Szwajcarski system współrzędnych](https://en.wikipedia.org/wiki/Swiss_coordinate_system#:~:text=The%20Swiss%20coordinate%20system%20(or,Office%20of%20Topography%20(Swisstopo).)))  |
|          | <Translate android="true" ids="navigate_point_format_swiss_grid_plus"/> | Przykład: 4 215 227.87, 1 830 915.9 ([Szwajcarski system współrzędnych](https://en.wikipedia.org/wiki/Swiss_coordinate_system#:~:text=The%20Swiss%20coordinate%20system%20(or,Office%20of%20Topography%20(Swisstopo).))) |
|          | <Translate android="true" ids="navigate_point_format_maidenhead"/> | Przykład: KN29AS 19CX. [<Translate android="true" ids="maidenhead_format_descr"/>](https://en.wikipedia.org/wiki/Maidenhead_Locator_System) |
|  |  |  |
| **<Translate android="true" ids="angular_measeurement"/>** (*Android*) / **<Translate ios="true" ids="angular_units"/>** (iOS)| Stopnie 180° | Wszystkie wartości kątowe mają odczyty od 0° do 180° i od 0° do -180°.  |
|          | Stopnie 360° | Wszystkie wartości kątowe mają odczyty od 0° do 360°.  |
|          | <Translate android="true" ids="shared_string_milliradians"/> | Wszystkie wartości kątowe mają [wartość w miliradianach](https://en.wikipedia.org/wiki/Milliradian).  |
|  |  |  |
| **<Translate android="true" ids="external_device_characteristic_speed"/>** | <Translate android="true" ids="si_kmh"/> | 90 km/h  |
|          | <Translate android="true" ids="si_mph"/> | 55.92 mph  |
|          | <Translate android="true" ids="si_m_s"/> | 25 m/s |
|          | <Translate android="true" ids="si_min_m"/> | 1.073 min/m |
|          | <Translate android="true" ids="si_min_km"/> | 0.667 min/km |
|          | <Translate android="true" ids="si_nm_h"/> | 48.59 kn |
|  |  |  |
| **<Translate android="true" ids="shared_string_volume"/>** | <Translate android="true" ids="litres"/> | Europa, Azja, Ameryka Łacińska, Kanada, Japonia, Indie, Australia |
|  | <Translate android="true" ids="imperial_gallons"/> | Wielka Brytania i podobne |
|  | <Translate android="true" ids="us_gallons"/> | Stany Zjednoczone |
|  |  |  |
| **<Translate android="true" ids="shared_string_temperature"/>**| <Translate android="true" ids="system_default_theme"/> |  |
|  | <Translate android="true" ids="weather_temperature_celsius"/> |  |
|  | <Translate android="true" ids="weather_temperature_fahrenheit"/> |  |
|  |  |  |
| **<Translate android="true" ids="distance_during_navigation"/>** | <Translate android="true" ids="precise"/> | *Dla precyzyjnych pomiarów*, wybierz sposób wyświetlania informacji o odległości w widżetach nawigacyjnych, takich jak odległość do punktu, następny zakręt lub określony pas ruchu. |
|          | <Translate android="true" ids="round_up"/> | *Dla lepszej czytelności*, liczby wyświetlane w widżetach nawigacyjnych (odległość do punktu, następny zakręt lub pas ruchu) będą zaokrąglane w dół, aby miały mniej cyfr. <br/> Na przykład: 3672 m *→* 3.6 km,&nbsp; 462 m *→* 400 m,&nbsp; 184 m *→* 150 m,&nbsp; 47 m *→* 40 m,&nbsp; 18 m *→* 15 m. |


### Inne {#other}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_profile,general_settings_2,shared_string_other"/>*

![Ustawienia ogólne profili Inne Android](@site/static/img/personal/profiles/other_settings_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,general_settings_2,shared_string_others"/>*

![Ustawienia ogólne profili Inne iOS](@site/static/img/personal/profiles/profile_general_settings_other_ios.png)  

</TabItem>

</Tabs>

Sekcja **Inne** zawiera dodatkowe ustawienia profilu umożliwiające dostosowanie interfejsu i sterowania wejściowego OsmAnd. Ustawienia te pozwalają na konfigurację urządzeń zewnętrznych, dostosowanie preferencji animacji i przełączanie trybu pełnoekranowego.

- [<Translate android="true" ids="external_input_device"/>](../map/interact-with-map.md#external-input-devices) – Podłącz zewnętrzne kontrolery, takie jak *<Translate ios="true" ids="sett_wunderlinq_ext_input"/>*, *<Translate ios="true" ids="sett_generic_ext_input"/>* lub *<Translate android="true" ids="sett_parrot_ext_input"/>*, aby obsługiwać OsmAnd za pomocą fizycznych przycisków.

- **<Translate android="true" ids="position_animation"/>** / **Animuj własną pozycję** – Ikona [pozycji](../map/interact-with-map.md#my-position-and-zoom) animuje się z każdym otrzymanym punktem GPS (raz na sekundę). Może być zauważalne niewielkie opóźnienie w jej ruchu, zwłaszcza podczas szybkiego poruszania się lub wahań sygnału GPS. Możesz dostosować ten efekt za pomocą ustawienia *Czas predykcji* (tylko Android): wyższe wartości zwiększają płynność, ale dodają opóźnienie, niższe wartości zmniejszają opóźnienie, ale mogą sprawić, że ruch będzie mniej płynny.

- **<Translate android="true" ids="use_volume_buttons_as_zoom"/>** (*tylko Android*) – Włącz lub wyłącz możliwość używania przycisków głośności urządzenia do [przybliżania i oddalania](../map/interact-with-map.md#my-position-and-zoom) mapy.

- [<Translate android="true" ids="use_kalman_filter_compass"/>](../map/interact-with-map.md#rotate-by-compass) (*tylko Android*) – Wygładza obrót mapy za pomocą [płynnego ruchu](https://en.wikipedia.org/wiki/Kalman_filter), redukując nagłe zmiany pozycji. Wprowadza to niewielkie opóźnienie (*poniżej 1 sekundy*).

<!-- - [<Translate android="true" ids="use_magnetic_sensor"/>](../map/interact-with-map.md#rotate-by-compass) (*Android only*) – Uses your device’s [magnetic sensor](https://en.wikipedia.org/wiki/Kalman_filter) to stabilize map rotation, reducing abrupt changes. This also introduces a slight delay.-->

- **<Translate android="true" ids="tap_on_map_to_hide_interface"/>** (*tylko Android*) – Dotknij pustego miejsca na mapie, aby ukryć przyciski sterujące i widżety, maksymalizując widoczność mapy. Stuknij wiersz ustawienia, aby wybrać, które paski systemowe mają być również ukrywane: *<Translate android="true" ids="fullscreen_mode_status_bar"/>* (<Translate android="true" ids="fullscreen_mode_status_bar_descr"/>; domyślnie wyłączone) i *<Translate android="true" ids="fullscreen_mode_navigation_bar"/>* (<Translate android="true" ids="fullscreen_mode_navigation_bar_descr"/>; domyślnie włączone). Przesuń palcem od krawędzi ekranu, aby na chwilę wyświetlić ukryte paski, i ponownie stuknij mapę, aby przywrócić wszystko. Gdy pasek stanu jest ukryty na urządzeniu z wycięciem na aparat, mapa wypełnia obszar wycięcia. Ustawienia dotyczą bieżącego profilu, a po ich zamknięciu możesz wybrać *<Translate android="true" ids="apply_to_all_profiles"/>*.

- [<Translate android="true" ids="do_not_use_animations"/>](../map/interact-with-map.md#remove-animations) (*tylko Android*) – Wyłącz animacje w trybie nawigacji, aby przyspieszyć przejścia między ekranami.



## Ustawienia nawigacji {#navigation-settings}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_profile,routing_settings_2"/>*

![Ustawienia nawigacji Android](@site/static/img/navigation/navigation_settings_overview_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,routing_settings_2"/>*  

![Ustawienia nawigacji iOS](@site/static/img/navigation/navigation_settings_overview_2_ios.png)

</TabItem>

</Tabs>

Szczegółowy przegląd opcji nawigacji znajduje się w artykule [Ustawienia nawigacji](../navigation/guidance/navigation-settings.md), który wyjaśnia, jak skonfigurować OsmAnd w celu uzyskania optymalnego doświadczenia nawigacyjnego.

- [Typ nawigacji](../navigation/guidance/navigation-settings.md#navigation-type) - Wybierz odpowiedni tryb nawigacji w zależności od metody podróży i dostępności Internetu.

- [Parametry trasy](../navigation/guidance/navigation-settings.md#route-parameters) - Zdefiniuj, w jaki sposób OsmAnd oblicza trasy, w tym preferencje dotyczące unikania niektórych dróg lub wybierania typów tras.

- [Alerty ekranowe](../navigation/guidance/navigation-settings.md#screen-alerts) - Włącz *Widżet alertów*, aby wyświetlać powiadomienia w czasie rzeczywistym o ograniczeniach prędkości, zakrętach i innych ważnych warunkach drogowych.

- [Komunikaty głosowe](../navigation/guidance/navigation-settings.md#voice-prompts) - Włącz wskazówki dźwiękowe, aby otrzymywać mówione instrukcje nawigacyjne podczas jazdy lub spaceru po wybranej trasie.

- [Parametry pojazdu](../navigation/guidance/navigation-settings.md#vehicle-parameters) – Skonfiguruj ustawienia specyficzne dla pojazdu, takie jak maksymalna prędkość i wysokość pojazdu, aby zapewnić dokładne wyznaczanie tras i unikać dróg z ograniczeniami.

- [Dostosuj linię trasy](../navigation/guidance/navigation-settings.md#customize-route-line) – Dostosuj kolor, szerokość i styl linii trasy wyświetlanej na mapie, aby zapewnić lepszą widoczność podczas nawigacji.

- [Mapa podczas nawigacji](../navigation/guidance/navigation-settings.md#map-during-navigation) – Wyświetlaj pozycjonowanie w czasie rzeczywistym na mapie, śledź postępy na trasie i poprawiaj orientację za pomocą punktów orientacyjnych.

- [Szczegółowe prowadzenie po śladzie](../navigation/guidance/navigation-settings.md) – Popraw nawigację zakręt po zakręcie, dopasowując trasę do zmapowanych dróg. Dostępne ustawienia: *Pytaj za każdym razem* lub *Zawsze*.

:::info
W profilu *Przeglądaj mapę* nie ma ustawień nawigacji.  
:::


## Skonfiguruj mapę {#configure-map}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

- *<Translate android="true" ids="shared_string_menu,configure_profile,configure_map"/>*  
- *<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles"/>* *→ Skonfiguruj mapę*

![Ustawienia Skonfiguruj mapę profili Android](@site/static/img/personal/profiles/profile_configure_map_1_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,configure_map"/>*  

![Ustawienia Skonfiguruj mapę profili iOS](@site/static/img/personal/profiles/profile_configure_map_ios.png)

</TabItem>

</Tabs>

Menu [<Translate android="true" ids="configure_map"/>](../map/configure-map-menu.md) pozwala dostosować ustawienia wyświetlania mapy dla wybranego profilu, umożliwiając lepszą wizualizację kluczowych elementów mapy.  

Za pomocą tego menu można:

- **Wyróżnić ważne elementy mapy**, w tym [punkty ulubione](../personal/favorites.md), [znaczniki nawigacyjne](../personal/markers.md) lub specjalne [punkty POI](../map/point-layers-on-map.md#points-of-interest-pois) na mapie.

- **Wyświetlać określone trasy i pliki GPX**, w tym ślady innych firm do nawigacji lub analizy.

- **Nakładać dodatkowe warstwy mapy**, takie jak [informacje o rzeźbie terenu](../plugins/topography.md), **zdjęcia satelitarne** lub inne dostępne [mapy rastrowe](../map/raster-maps.md).

- **Włączyć wizualizację transportu publicznego**, pokazując [trasy i przystanki](../map/public-transport.md) w celu lepszego planowania podróży.

- **Dostosować wygląd mapy**, wybierając inny [styl mapy](../map/map-styles.md), aby dopasować go do swoich potrzeb.


## Konfiguruj ekran {#configure-screen}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

- Przejdź do: *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*  
- Przejdź do: *Menu → Ustawienia → Profil aplikacji → Konfiguruj ekran*

![Menu Konfiguruj ekran](@site/static/img/widgets/configure_screen_overview_1-1_andr.png)  ![Menu Konfiguruj ekran](@site/static/img/widgets/configure_screen_overview_3_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*  

![Menu Konfiguruj ekran](@site/static/img/widgets/configure_screen_overview_ios_1.png)  ![Menu Konfiguruj ekran](@site/static/img/widgets/configure_screen_overview_ios_2.png)

</TabItem>

</Tabs>

[<Translate android="true" ids="map_widget_config"/>](../widgets/configure-screen.md) to menu, które pozwala skonfigurować widżety dla wybranego profilu, które mają być wyświetlane na mapie. Na tym ekranie można włączyć i skonfigurować widżety [informacyjne](../widgets/info-widgets.md) i [nawigacyjne](../widgets/nav-widgets.md), a także inne elementy.


## Wygląd profilu {#profile-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_profile,profile_appearance"/>*

![Wygląd profili](@site/static/img/personal/profiles/profile_appearance_1_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,profile_appearance"/>*  

![Wygląd profili](@site/static/img/personal/profiles/profile_appearance_1_ios_new.png)

</TabItem>

</Tabs>

Ustawienia **Wygląd profilu** pozwalają dostosować nazwę i wizualną reprezentację profilu. Można tu również zmodyfikować wygląd [Mojej pozycji](#my-location-appearance). Chociaż *nazwa profilu* musi być unikalna, *ikony* i *kolory* mogą być takie same w różnych profilach. Zmiany te zostaną zastosowane w różnych częściach aplikacji, takich jak menu [Przygotowanie trasy](../navigation/setup/route-navigation.md).


## Wygląd mojej pozycji {#my-location-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_profile,profile_appearance"/>*

![Wygląd mojej pozycji](@site/static/img/personal/profiles/location_appearance_andr.png)

Ustawienia **Wygląd mojej pozycji** pozwalają dostosować sposób wyświetlania pozycji na mapie, zarówno w spoczynku (Odpoczynek), jak i w ruchu (Nawigacja). Ruch jest wykrywany przez system operacyjny, gdy prędkość urządzenia jest **większa od zera**.

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,profile_appearance"/>*  

![Wygląd mojej pozycji](@site/static/img/personal/profiles/location_appearance_2_ios_new.png)

Ustawienia **Wygląd mojej pozycji** pozwalają dostosować sposób wyświetlania pozycji na mapie, zarówno w spoczynku (Odpoczynek), jak i w ruchu (Nawigacja). Ruch jest wykrywany przez system operacyjny, gdy prędkość urządzenia jest **większa od zera**.

Użyj **<Translate ios="true" ids="icon_size"/>**, aby dostosować rozmiar ikony pozycji Moja pozycja niezależnie od rozmiu tekstu w aplikacji. Możesz ustawić różne rozmiary dla trybów Odpoczynek i Nawigacja. Rozmiar można dostosować od 50% do 300% (50, 75, 100, 125, 150, 200, 250, 300%). Domyślna wartość to 100%. Dotknij Rozmiar ikony, aby otworzyć ustawienia rozmiaru, a następnie użyj suwaka lub przycisków krokowych + / – do zmiany wartości. Użyj **<Translate ios="true" ids="reset_to_default"/>**, aby wrócić do 100%.

</TabItem>

</Tabs>


### Kąt widzenia i promień pozycji {#view-angle-and-location-radius}

Możesz dostosować elementy wizualne związane z Twoją pozycją i zastosować je osobno lub razem dla pozycji **Spoczynek** i **Nawigacja**. Zarówno w trybie 2D, jak i 3D, *Kąt widzenia* i *Promień pozycji* są wyświetlane w tym samym kolorze wybranym dla [profilu nawigacyjnego](#profile-appearance), bezpośrednio pod ikoną [Moja pozycja](../map/interact-with-map.md#my-position-and-zoom).

- **<Translate android="true" ids="view_angle"/>** – Wyświetla obszar w kształcie **stożka**, wskazujący kierunek, w którym jesteś obecnie zwrócony.  
- **<Translate android="true" ids="location_radius"/>** – Pokazuje **okrągły obszar** wokół ikony, reprezentujący dokładność bieżącej pozycji.


### Niestandardowe ikony 3D {#custom-3d-icons}

Aby uzyskać bardziej spersonalizowane wrażenia, możesz tworzyć i dodawać **niestandardowe ikony 3D** do OsmAnd.  

***Jak dodać niestandardową ikonę pozycji 3D:***

1. **Utwórz model 3D**. Zaprojektuj swoją ikonę w formatach [MTL i OBJ](https://en.wikipedia.org/wiki/Wavefront_.obj_file).

2. **Zintegruj model z OsmAnd:**  
   - Opracuj [niestandardową wtyczkę](../plugins/custom.md), korzystając z dostarczonego [przykładu wtyczki](https://osmand.net/uploads/plugins/model.plugin/1/model.plugin-1.osf).  
   - Umieść pliki ikon 3D w następujących ścieżkach:  

     `..osmand/models/icon_folder_name/custom_3d_file.mtl`  
     `..osmand/models/icon_folder_name/custom_3d_file.obj`

   - Alternatywnie, skopiuj pliki **MTL i OBJ** bezpośrednio do folderu OsmAnd, używając tej samej struktury katalogów.  

### Tryby orientacji mapy {#map-orientation-modes-my-location}

Możesz kontrolować zachowanie ikony **Moja pozycja** za pomocą różnych [trybów orientacji mapy](../widgets/map-buttons.md#compass).  

- Jeśli ikona pozycji **drży lub obraca się** w spoczynku, przełącz się z **Trybu kierunku ruchu** ([Obróć mapę według namiaru](../map/interact-with-map.md#rotate-map-by-bearing)) na inny tryb.  
- Dostosuj dodatkowe ustawienia w *Menu → Ustawienia → Profile aplikacji → Wygląd profilu → Opcje*.
- Dowiedz się więcej o śledzeniu namiaru i kierunku w sekcji [Widżet namiaru](../widgets/nav-widgets#bearing-widget).  


## Dostosowywanie interfejsu użytkownika {#ui-customization}

<InfoAndroidOnly />

:::note Dla nieużywanych wtyczek
Aby ukryć wszystkie parametry sterowania nieużywanych [wtyczek](../plugins/index.md#configure-plugin), wyłącz je.
:::

*<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles,ui_customization"/>*

![Dostosowywanie interfejsu użytkownika profilu Android](@site/static/img/personal/profiles/profile_ui_customization_android.png)  

Dzięki funkcji dostosowywania interfejsu użytkownika można dostosować liczbę elementów w akcjach, takich jak [<Translate android="true" ids="shared_string_drawer"/>](../start-with/main-menu.md#customize-advanced-use-of-android), [<Translate android="true" ids="configure_map"/>](../map/configure-map-menu.md) i [<Translate android="true" ids="context_menu_actions"/>](../map/map-context-menu.md). Informacje o liczbie dodanych elementów ze wszystkich możliwych można znaleźć pod tytułem każdej funkcji.


### Szuflada {#drawer}

![Szuflada profilu Android](@site/static/img/personal/profiles/profile_drawer_moving_android.png)  ![Resetowanie profilu Android](@site/static/img/personal/profiles/profile_drawer_reset_item_android.png)  

- **Główne widoczne elementy** - W sekcji *Dostosuj interfejs użytkownika* można *zmieniać kolejność, ukrywać i przywracać* elementy z [Szuflady](../start-with/main-menu.md#customize-advanced-use-of-android), aby dopasować je do własnych preferencji.

- **<Translate android="true" ids="reset_to_default"/>** - Przywraca *oryginalną listę elementów* w szufladzie, natychmiast cofając wszelkie dostosowania.

- **<Translate android="true" ids="copy_from_other_profile"/>** - Umożliwia skopiowanie *układu szuflady* z innego profilu OsmAnd w celu zachowania spójnej konfiguracji w różnych profilach.

### Konfiguracja mapy {#configuring-the-map}

![Menu Skonfiguruj mapę profilu Android](@site/static/img/personal/profiles/profile_configure_map_visible_andr.png) ![Menu Skonfiguruj mapę profilu Android](@site/static/img/personal/profiles/profile_configure_map_show_andr.png)

- **Menu Skonfiguruj mapę** - W sekcji *Dostosuj interfejs użytkownika* można *zmieniać kolejność lub ukrywać elementy* z menu [Skonfiguruj mapę](../map/configure-map-menu.md), co pozwala na szybki dostęp do często używanych ustawień.

- **<Translate android="true" ids="reset_to_default"/>** - Przywraca *oryginalną listę elementów* w menu Skonfiguruj mapę, usuwając wszelkie zmiany.

- **<Translate android="true" ids="copy_from_other_profile"/>** - Kopiuje *układ menu Skonfiguruj mapę* z innego profilu OsmAnd.


### Akcje menu kontekstowego {#context-menu-actions}

![Menu kontekstowe profilu Android](@site/static/img/personal/profiles/profile_context_menu_visible_andr.png)  ![Resetowanie menu Skonfiguruj mapę profilu Android](@site/static/img/personal/profiles/profile_context_menu_hidden_2_andr.png)

- **Menu kontekstowe mapy** - W sekcji Dostosuj interfejs użytkownika można zmieniać kolejność lub ukrywać elementy w [menu kontekstowym mapy](../map/map-context-menu.md), aby zoptymalizować dostęp do często używanych funkcji.

- **<Translate android="true" ids="reset_to_default"/>** – Przywraca *domyślną listę elementów* w menu kontekstowym mapy, natychmiast cofając wszelkie modyfikacje.

- **<Translate android="true" ids="copy_from_other_profile"/>** – Kopiuje *układ menu kontekstowego* z innego profilu OsmAnd w celu zachowania spójności w różnych profilach.


## Ustawienia wtyczek {#plugin-settings}

:::caution Dostęp do ustawień wtyczek
Aby uzyskać dostęp do ustawień wtyczki, należy najpierw [**włączyć wtyczkę**](../plugins/index.md#enable--disable) w *sekcji Wtyczki w menu głównym*.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles,plugin_settings"/>*  

![Ustawienia wtyczek profilu Android](@site/static/img/personal/profiles/profile_plugins_1_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,plugins_menu_group"/>*

![Ustawienia wtyczek profilu iOS](@site/static/img/personal/profiles/profile_plugins_1_ios.png)

</TabItem>

</Tabs>

Wtyczki odblokowują dodatkowe funkcje aplikacji i mogą być [płatne lub bezpłatne](../plugins/index.md#purchase). Niektóre wtyczki mają własne [ustawienia](../plugins/index.md#plugin-settings), inne nie. OsmAnd daje możliwość skonfigurowania wtyczek dla każdego profilu osobno.


- **Nagrywanie podróży**. Ten element otwiera [ustawienia nagrywania podróży](../plugins/trip-recording.md#recording-settings) dla wybranego profilu, w których można wybrać dowolne parametry nagrywania podróży.

- **Pogoda**. Interaktywne warstwy mapy [Pogoda](../plugins/weather.md#weather-settings) pozwalają monitorować temperaturę, ciśnienie powietrza, zachmurzenie, prędkość wiatru i opady w Twoim mieście lub w dowolnym innym miejscu na mapie globalnej.

- **Notatki audio/wideo** (*tylko Android*). Ten element otwiera [ustawienia wtyczki audio-wideo](../plugins/audio-video-notes.md#plugin-settings) dla wybranego profilu. Wtyczka *Notatki audio/wideo* rozszerza funkcjonalność OsmAnd, umożliwiając tworzenie notatek w różnych formatach, takich jak zdjęto, wideo lub audio, i powiązanie ich z lokalizacją geograficzną lub bieżącą lokalizacją.  

- **Edycja OpenStreetMap**. Ten element otwiera [ustawienia wtyczki edycji OpenStreetMap](../plugins/osm-editing.md#settings) dla wybranego profilu. Dzięki OsmAnd i wtyczce do edycji OSM możesz współtworzyć OpenStreetMap.org, tworząc lub modyfikując POI, dodając lub komentując notatki i przesyłając nagrane ślady GPX.

- **Czujniki zewnętrzne**. Po dotknięciu elementu w sekcji *Ustawienia wtyczek* otwierane są [ustawienia czujników zewnętrznych](../plugins/external-sensors.md#sensor-settings) dla wybranego profilu. Wtyczka Czujniki zewnętrzne umożliwia odczytywanie i rejestrowanie danych z bezprzewodowych czujników zewnętrznych oraz wyświetlanie ich za pomocą widżetów w aplikacji OsmAnd.

- **Dostępność** (*tylko Android*). Ten element otwiera [ustawienia wtyczki Dostępność](../plugins/accessibility.md#plugin-settings) dla wybranego profilu. Ustawienia wtyczki Dostępność pozwalają dostosować aplikację do własnych potrzeb. Wszystkie ustawienia dotyczą procesu nawigacji i są ustawiane indywidualnie dla każdego profilu.

- **Rozwój OsmAnd**. To menu otwiera [ustawienia wtyczki deweloperskiej OsmAnd](../plugins/development.md#plugin-settings), w których można skonfigurować aplikację OsmAnd do celów testowych lub zapoznać się z nadchodzącymi funkcjami. Ustawienia te są przeznaczone dla programistów i nie są wymagane do normalnego korzystania z aplikacji.  

  > ***Zmiana ustawień wtyczki deweloperskiej OsmAnd wpływa na wszystkie profile.***

- **Wikipedia**. To menu otwiera *[ustawienia wtyczki Wikipedia](../plugins/wikipedia.md#wikipedia-settings)* dla wybranego profilu. Możesz wybrać język, w którym będą wyświetlane artykuły, zdecydować, czy pobierać obrazy z Wikipedii, oraz wyczyścić pamięć podręczną obrazów. Posiadanie Wikipedii podczas podróży wzbogaca wrażenia, dostarczając informacji o odwiedzanych miejscach. Działa w trybie offline i wyświetla odpowiednie artykuły z Wikipedii bezpośrednio na mapie, związane z punktami POI.

- **Metryki pojazdu**. To menu otwiera *[ustawienia wtyczki metryk pojazdu](../plugins/vehicle-metrics.md#scanner-settings)*. Umożliwia podłączenie skanera OBD-II do OsmAnd.

- **Śledzenie statków AIS** (tylko Android). To menu otwiera *[ustawienia wtyczki śledzenia statków AIS](../plugins/ais-tracker.md#plugin-settings)*. Ta wtyczka umożliwia podłączenie trackera AIS do OsmAnd.



## Akcje {#actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ustawienia akcji profili Android](@site/static/img/personal/profiles/profile_actions_settings_android.png)  

</TabItem>

<TabItem value="ios" label="iOS">

![Ustawienia akcji profili iOS](@site/static/img/personal/profiles/profile_actions_settings_ios.png)  

</TabItem>

</Tabs>

Akcje z wybranym profilem:  

- [Eksportuj profil](https://osmand.net/docs/user/personal/import-export#export) - Eksportuj wszystkie ustawienia wybranego profilu w formacie OSF.

- **Kopiuj z innego profilu** - Kopiuje wszystkie ustawienia z innego istniejącego profilu w aplikacji OsmAnd.

- **Przywróć domyślne** - Przywraca wszystkie ustawienia do stanu początkowego.

- **Usuń profil**:
    - Ta akcja jest dostępna tylko dla systemu *Android* i tylko dla *profilu niestandardowego*.
    - Profili domyślnych nie można usunąć.
    - Aby dodać profil, przejdź do *Menu → Ustawienia → Profile aplikacji → + Nowy profil*.


## Powiązane artykuły {#related-articles}

- [Zarządzaj śladami](../personal/tracks/manage-tracks.md#import--export-track)
- [Historia wyszukiwania](../search/search-history.md#export-and-share)
- [Schematy palet kolorów](../personal/color-palette-schemes.md)