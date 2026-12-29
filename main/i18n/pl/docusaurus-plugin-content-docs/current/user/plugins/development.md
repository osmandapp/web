---
source-hash: 5acc7ffd79cb3364603ff9f8ce25067b6d406eb2b290e4de032c76fe8c9fb856
sidebar_position: 11
title:  Wtyczka deweloperska OsmAnd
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

Funkcje testowe aplikacji są zebrane we wtyczce deweloperskiej OsmAnd. Używaj ich na własne ryzyko.

Wtyczka deweloperska OsmAnd pozwala wypróbować nowe funkcje aplikacji lub skonfigurować OsmAnd do celów testowych: symulować trasy nawigacyjne, sprawdzać wydajność renderowania ekranu itp. Wtyczka jest przeznaczona dla *deweloperów i doświadczonych użytkowników* i nie jest wymagana do codziennego korzystania z aplikacji.  


## Wymagane parametry konfiguracyjne {#required-setup-parameters}

Aby aktywować specjalne funkcje dla deweloperów i testerów:

1. [Włącz](../plugins/index.md#enable--disable) wtyczkę deweloperską OsmAnd w sekcji Wtyczki w *Menu głównym*.
2. Dokonaj niezbędnych ustawień w [menu Ustawienia](#plugin-settings) wtyczki.  
3. W razie potrzeby włącz **widżety deweloperskie**.  


## Ustawienia wtyczki {#plugin-settings}

:::info Informacja  
Ustawienia wtyczki deweloperskiej OsmAnd są globalne i dotyczą wszystkich profili.  
:::  

Użyj jednej z następujących ścieżek, aby otworzyć ustawienia wtyczki:  

- *Menu główne → Wtyczki → Wtyczka deweloperska OsmAnd → Ustawienia*.
- *Menu główne → [Ustawienia globalne](../personal/global-settings.md) → Profil → Ustawienia wtyczki Wtyczka deweloperska OsmAnd*.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Ustawienia deweloperskie Android](@site/static/img/plugins/development/development_settings_1_andr.webp) ![Ustawienia deweloperskie 2 Android](@site/static/img/plugins/development/development_settings_2_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

![Ustawienia deweloperskie iOS](@site/static/img/plugins/development/development_ios_3_new.png)

</TabItem>

</Tabs>  


### Teren {#terrain}

- **Użyj rastrowego [formatu SQLite](../../technical/osmand-file-formats/osmand-sqlite) dla cieniowania wzgórz i nachylenia** (*Android*). Podczas używania silnika renderowania V2, zamiast obliczania cieniowania wzgórz lub nachyleń z mapy terenu 3D, użyj map rastrowych w starym formacie do tego celu. Może to znacznie przyspieszyć renderowanie.


### Rozwiązywanie problemów {#troubleshooting}

- **Symuluj swoją pozycję** (*Android* / *iOS*). [Symuluje](#gpx-track-simulation) lokalizację i ruch przy użyciu śladu GPX.
- **<Translate ios="true" ids="battery_saving_mode"/>** (*iOS*). To ustawienie ogranicza [częstotliwość odświeżania mapy](#map-rendering-fps-widget) do 20 klatek na sekundę, aby zmniejszyć zużycie baterii i nagrzewanie się urządzenia. Ruch mapy staje się mniej płynny. Wyłącza także płynne pojawianie się i znikanie ikon oraz etykiet na mapie. Na Androidzie to ustawienie znajduje się w [Ustawieniach ogólnych](../personal/global-settings.md#battery-saving-mode).
- **Użyj ikon pozycji lokalizacji 3D** (*iOS*). Pozwala wybrać ikonę 3D dla [ikony Moja lokalizacja](../personal/profiles.md#my-location-appearance).
- **Symuluj dane OBD** (*Android* / *iOS*). Umożliwia symulację użycia [skanera OBD](./vehicle-metrics.md).
- **<Translate android="true" ids="trace_rendering"/>** (*Android* / *iOS*). Wyświetla wydajność renderowania i nawigacji.
- **<Translate android="true" ids="show_debug_tile"/>** (*Android* / *iOS*). Wyświetla informacje debugowania rasteryzacji kafelków.
- **Wyłącz warstwy mapy** (*Android*). Wyłącza wszystkie warstwy mapy nad mapą wektorową (wymagany restart).
- **Bufor Logcat** (*Android*). Sprawdzaj i udostępniaj szczegółowe logi aplikacji.  
- **Pokaż komunikat o naciśniętym klawiszu** (*Android*). Wyświetla komunikat o klawiszu.
- **<Translate android="true" ids="write_bearing"/>** (*Android*). <Translate android="true" ids="write_bearing_description"/>. Namiar to kierunek kompasu od bieżącej pozycji do zamierzonego celu. Wpływa na *[nagrywanie trasy](../plugins/trip-recording.md)*.  
- **<Translate android="true" ids="write_heading"/>** (*Android*). <Translate android="true" ids="write_heading_description"/>. Kurs to kierunek kompasu od bieżącej pozycji w stronę północy geograficznej. Ta opcja jest domyślnie włączona. Wpływa na *[nagrywanie trasy](../plugins/trip-recording.md)*.
- **<Translate android="true" ids="enable_msaa"/>** (*Android*) / **<Translate ios="true" ids="enable_msaa_carplay"/>** (*iOS*). Włącza wielopróbkowe wygładzanie krawędzi w celu wygładzenia renderowania mapy. Poprawia jakość wizualną [ikony Moja lokalizacja](../personal/profiles.md#my-location-appearance) i linii trasy poprzez redukcję postrzępionych krawędzi. Na Androidzie ta opcja wpływa na renderowanie mapy na urządzeniu oraz podczas używania [Android Auto](../navigation/auto-car.md). Na iOS dotyczy tylko [CarPlay](../navigation/car-play.md).


### Testowanie aplikacji {#application-testing}

- **Symuluj pierwsze uruchomienie aplikacji** (*Android*). Ustawia flagę wskazującą pierwsze uruchomienie aplikacji, pozostawiając wszystkie inne ustawienia bez zmian.  
- **Testuj komunikaty głosowe** (*Android*). Wybierz głos i przetestuj, odtwarzając komunikaty.  
- **<Translate ios="true" ids="show_touches"/>** (*iOS*). Podświetla dotknięcia ekranu za pomocą wskaźników wizualnych.
- **Przezroczysty pasek stanu** (*Android*). Mapa staje się widoczna pod paskiem stanu.  
- **Pokaż baner wersji darmowej** (*Android*). Wyświetla baner wersji darmowej nawet w wersji płatnej.  
- **Pokaż informacje debugowania** (*Android*). Wyświetla informacje graficzne o umiejscowieniu każdego tekstu na mapie.
- **Zezwalaj na wyświetlanie na wierzchu** (*Android*). Pozwala na wyświetlanie tekstów mapy jeden na drugim.


### Algorytmy wewnętrzne {#internal-algorithms}

- **Tryb awaryjny** (*Android*). Uruchamia OsmAnd bez natywnej biblioteki C++, używając implementacji Java do renderowania map i obliczania tras. Aplikacja automatycznie przełącza się w ten tryb, jeśli natywna biblioteka ulegnie awarii podczas uruchamiania, umożliwiając uruchomienie i dalsze korzystanie z aplikacji. Renderowanie mapy i obliczanie tras są zauważalnie wolniejsze, gdy tryb awaryjny jest aktywny.
- **<Translate android="true" ids="use_spatial_search"/>** (*Android* / *iOS*). Używa [wyszukiwania przestrzennego](../search/search-all.md#spatial-search) do zapytań o POI i adresy. Ta opcja jest domyślnie włączona. Wyłącz ją, aby korzystać ze standardowego silnika wyszukiwania. W systemie iOS ta opcja znajduje się w sekcji *<Translate ios="true" ids="shared_string_search"/>*.


### Ustawienia pamięci {#memory-settings}

:::caution Tylko dla Androida
:::  

- Opcja **Pamięć przydzielona do wyznaczania tras** pozwala określić ilość pamięci przydzielonej do obliczania długich tras. Możesz użyć tej opcji, jeśli w *Ustawieniach nawigacji* wybrano [Standardowe wyznaczanie trasy A*](../navigation/guidance/navigation-settings.md#development-settings).

***Obliczanie ekstra-długich tras:***

- Wyższy przydział pamięci może wpłynąć na wydajność innych aplikacji.
- [Obliczanie 50-kilometrowych tras dla pieszych](../troubleshooting/navigation.md#calculation-of-50-km-routes-for-pedestrians)

- **Pamięć Java** pokazuje, ile pamięci Java zużywa aplikacja i otwiera narzędzia histogramu sterty: *Zbierz i analizuj teraz*, *Udostępnij raport* i *Zbierz przy wysokim zużyciu* (domyślnie wyłączone). Zobacz [Histogram sterty dla problemów z pamięcią](../troubleshooting/crash-logs.md#heap-histogram-for-memory-problems-android), kiedy ich używać.


### Informacje i statystyki {#info-and-statistics}

:::caution Tylko dla Androida
:::  

- **Przydzielona pamięć**. Wyświetla przydzieloną pamięć systemową dla aplikacji OsmAnd.  
- **Całkowita pamięć natywna**. Wyświetla całkowitą ilość pamięci natywnej przydzielonej aplikacji, w tym pamięć proporcjonalną.  
- **Informacje A-GPS**. Wskazuje, kiedy ostatnio pobrano dane A-GPS.  
- **Informacje o dniu/nocy**.  Wskazuje dzisiejsze godziny wschodu i zachodu słońca.  
- **Statystyki zużycia energii (średnia z 1 / 5 / 15 minut)**. Wyświetla poziom naładowania baterii na minutę (%) oraz średnie zużycie energii (mAh) w odstępach 1, 5 i 15 minut.  
- **Statystyki renderowania (średnia z 1 / 5 / 15 minut)**. Pokazuje statystyki renderowania, w tym FPS z ostatnich 1000 klatek, średnie użycie procesora (kafelki), procesora (czas bezczynności) i procesora (tryb gotowości) w odstępach 1, 5 i 15 minut.  

**Przycisk:**

- **Zresetuj ustawienia wtyczki do domyślnych**. Resetuje wszystkie ustawienia wtyczki do wartości domyślnych.

    ![Ustawienia deweloperskie Android](@site/static/img/plugins/development/devplugin_stat_and.png)


## Widżet FPS renderowania mapy {#map-rendering-fps-widget}

:::info  Ważne
Widżety deweloperskie OsmAnd można dodać do ekranu tylko wtedy, gdy włączona jest wtyczka deweloperska OsmAnd.  
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate android="true" ids="map_widget_left,developer_widgets,map_widget_rendering_fps"/>*

![Widżet deweloperski FPS 1](@site/static/img/plugins/development/dev_widgets_fps_1.png) ![Widżet deweloperski FPS 2](@site/static/img/plugins/development/dev_widgets_fps_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate ios="true" ids="map_widget_left,developer_widgets,map_widget_rendering_fps"/>*  

![Widżet deweloperski iOS 2](@site/static/img/plugins/development/dev_widgets_ios_fps_2.png)

</TabItem>

</Tabs>  

[Widżet FPS](../widgets/info-widgets.md#map-rendering-fps) pokazuje, jak szybko mapa i jej elementy są wyświetlane i odświeżane. Wartość liczbowa jest podawana w klatkach na sekundę (FPS).


## Widżety pozycji kamery {#camera-position-widgets}

:::info  Ważne
Widżety deweloperskie OsmAnd można dodać do ekranu tylko wtedy, gdy włączona jest wtyczka deweloperska OsmAnd.  
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate android="true" ids="map_widget_left,developer_widgets"/>*  

![Widżety pozycji kamery 1](@site/static/img/plugins/development/dev_widgets_camera.png) ![Widżety pozycji kamery 2](@site/static/img/plugins/development/dev_widgets_camera_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate ios="true" ids="map_widget_left,developer_widgets"/>*

![Widżety pozycji kamery 1](@site/static/img/plugins/development/dev_widgets_camera_ios.png) ![Widżety pozycji kamery 2](@site/static/img/plugins/development/dev_widgets_camera_2_ios.png)

</TabItem>

</Tabs>  

Możesz użyć [widżetów pozycji kamery](../widgets/info-widgets.md#camera-widgets), aby nadać mapie OsmAnd realistyczny wygląd i dopasować ją do zdjęć Ziemi wykonanych zarówno z góry, jak i z kosmosu.  


### Pochylenie kamery {#camera-tilt}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Widżet pochylenia kamery Android 1](@site/static/img/plugins/development/developer_widg_cam_tilt_1.png) ![Widżet pochylenia kamery Android 2](@site/static/img/plugins/development/developer_widg_cam_tilt_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Widżet pochylenia kamery iOS 1](@site/static/img/plugins/development/developer_widg_cam_tilt_ios_1.png) ![Widżet pochylenia kamery iOS 2](@site/static/img/plugins/development/developer_widg_cam_tilt_ios_2.png)  

</TabItem>

</Tabs>  

Widżet pochylenia kamery wyświetla nachylenie między centralnym wektorem widoku kamery (obserwatora) oraz wyimaginowanym płaskim gruntem ziemi. Domyślna wartość to 90 stopni (bez pochylenia).  

:::note  
Pochylenie kamery jest zmieniane przez poruszanie kamerą (obserwatorem), podczas gdy centralny punkt na mapie (na który patrzymy) pozostaje ten sam. Odległość do niego (w rzeczywistości powiększenie) nie zmienia się.
Jednocześnie, z powodu wyimaginowanego ruchu obserwatora, zmienia się odległość od kamery do powierzchni.
:::


### Wysokość kamery {#camera-elevation}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Widżet wysokości kamery Android 1](@site/static/img/plugins/development/developer_widg_cam_elevation_1.png) ![Widżet wysokości kamery Android 2](@site/static/img/plugins/development/developer_widg_cam_elevation_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Widżet wysokości kamery iOS 1](@site/static/img/plugins/development/developer_widg_cam_elevation_ios_1.png) ![Widżet wysokości kamery iOS 2](@site/static/img/plugins/development/developer_widg_cam_elevation_ios_2.png)  

</TabItem>

</Tabs>  

Widżet wysokości kamery pokazuje wysokość kamery nad poziomem powierzchni. Wysokość kamery jest podawana w metrach / kilometrach.  


### Poziom powiększenia {#zoom-level}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Widżet poziomu powiększenia Android 1](@site/static/img/plugins/development/developer_widget_zoom_2_andr.png) ![Widżet poziomu powiększenia Android 2](@site/static/img/plugins/development/developer_widg_zoom_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Widżet poziomu powiększenia iOS 1](@site/static/img/plugins/development/developer_widget_zoom_ios_1_ios.png) ![Widżet poziomu powiększenia iOS 2](@site/static/img/plugins/development/developer_widget_zoom_ios_2_ios.png)  

</TabItem>

</Tabs>  

Widżet ma dwa widoki, które przełącza się, dotykając go:  

- **<Translate android="true" ids="map_widget_zoom_level"/>**. Pokazuje bieżący poziom powiększenia mapy.
- **<Translate android="true" ids="map_widget_map_scale"/>**. Pokazuje bieżący stosunek odległości na mapie do odpowiadającej jej odległości na ziemi. Przykłady: "1 : 3 000", "1 : 3,3 M" "1: 340 K".  

:::note

- Początkowy poziom powiększenia (0) to poziom, na którym cała powierzchnia ziemi (pełna mapa) jest wyświetlana na ekranie, a jej rozmiar to 256 na 256 pikseli.  
- Każdy kolejny poziom powiększenia zmniejsza wyimaginowaną odległość do ziemi około 2 razy.

:::

### Odległość do celu {#distance-to-target}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Widżet odległości do celu 1 Android](@site/static/img/plugins/development/developer_widg_distance_to_target_1.png) ![Widżet odległości do celu 2 Android](@site/static/img/plugins/development/developer_widg_distance_to_target_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Widżet odległości do celu 1 iOS](@site/static/img/plugins/development/developer_widg_distance_to_target_ios_1.png) ![Widżet odległości do celu 2 iOS](@site/static/img/plugins/development/developer_widg_distance_to_target_ios_2.png)  
</TabItem>

</Tabs>  

Widżet odległości od kamery do celu pokazuje odległość między kamerą (obserwatorem) a środkiem mapy. Odległość ta jest wyświetlana w metrach / kilometrach.  


### Porównanie ze zdjęciem satelitarnym {#comparison-with-a-satellite-imagery}

![Porównanie](@site/static/img/plugins/development/comparison.png)

Porównanie mapy OsmAnd z powierzchnią ziemi ujawnia następujące prawidłowości:  

- Maksymalne zniekształcenie obserwuje się przy dużych powiększeniach (powiększenie 6-7 dla nachylenia kamery 90 stopni).  
- W miarę zmniejszania się nachylenia kamery (od 90 do 10 stopni) zniekształcenie mapy wzrasta.  
- Zniekształcenia zaczynają być obserwowane wcześniej na dużych szerokościach geograficznych.

Poniższa tabela zawiera informacje o nachyleniu kamery oraz odległości do celu i poziomie powiększenia, przy którym zniekształcenia mapy OsmAnd stają się widoczne. Jeśli kamera będzie się nadal oddalać od celu, obserwowane zniekształcenie mapy OsmAnd będzie rosło.  

|Nachylenie (90) |Szer. geogr. |Maks. powiększenie |Wysokość, km |Zniekształcenie|  
|-----|-----|-----|-----|-----|
|90|26|6|5500|5%|
|90|50|6|2500|5%|
|90|66|7|1300|5%|
|**Nachylenie (60)** |**Szer. geogr.** |**Maks. powiększenie** |**Wysokość, km** |**Zniekształcenie**|
|65|26|8|1100|6.5%|
|65|50|8|800|6.5%|
|65|66|9|630|6.5%|
|**Nachylenie (45)** |**Szer. geogr.** |**Maks. powiększenie** |**Wysokość, km** |**Zniekształcenie**|
|45|26|9|350|7.5%|
|45|50|9|320|7.5%|
|45|66|8|210|7.5%|
|**Nachylenie (20)** |**Szer. geogr.** |**Maks. powiększenie** |**Wysokość, km** |**Zniekształcenie**|
|20| 26|12|30|10%|
|20| 50|11|30|10%|
|20| 66|11|30|10%|


## Widżet informacji o pamięci {#memory-info-widget}

Ten widżet został zaprojektowany specjalnie dla Ciebie podczas korzystania z OsmAnd, aby zapewnić wygodniejszą i bardziej informacyjną interakcję z zużyciem pamięci urządzenia. Pozwala on łatwo i szybko monitorować różne typy pamięci używane przez aplikację, co jest szczególnie przydatne podczas korzystania z OsmAnd do nawigacji. Przeczytaj więcej o widżecie w artykule [Widżety informacyjne](../widgets/info-widgets.md#memory-info).


## Symulacja śladu GPX {#gpx-track-simulation}

OsmAnd daje możliwość symulacji lokalizacji i ruchu urządzenia za pomocą śladu GPX. W tym celu użyj opcji *<Translate android="true" ids="simulate_location_by_gpx"/>* w [ustawieniach](#plugin-settings) wtyczki deweloperskiej OsmAnd:  

- Dotknij *<Translate android="true" ids="simulate_location_by_gpx"/>*.  
- Wybierz ślad, aby symulować lokalizację i ruch urządzenia.
- Wybierz prędkość symulacji ruchu.
- Dotknij przycisku Start.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Ustawienia deweloperskie Android](@site/static/img/plugins/development/simulate_position_andr_1.png) ![Ustawienia deweloperskie Android](@site/static/img/plugins/development/simulate_position_andr_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Ustawienia deweloperskie iOS](@site/static/img/plugins/development/development_plugin_choose_track_1_ios.png) ![Ustawienia deweloperskie iOS](@site/static/img/plugins/development/development_plugin_choose_track_ios.png)  

</TabItem>

</Tabs>  

Po uruchomieniu symulacji zobaczysz na głównym ekranie aplikacji, że znacznik nawigacji porusza się zgodnie ze śladem GPX. Dotknij [przycisku mojej pozycji](../map/interact-with-map.md#my-position-and-zoom), aby zsynchronizować *Moją lokalizację* (symulowaną geolokalizację urządzenia) ze środkiem mapy.  
Aby zatrzymać symulację ruchu urządzenia, wróń do [ustawieniach](#plugin-settings) wtyczki deweloperskiej OsmAnd i dotknij **stop** w opcji **symuluj swoją pozycję**.

- Dostęp do *<Translate android="true" ids="simulate_location_by_gpx"/>* można również uzyskać poprzez **[menu Szybkich akcji](../widgets/quick-action.md#navigation)**.
- Prędkość ruchu podczas symulacji można ustawić jako równą zarejestrowanej prędkości (1) lub szybszą (x2, x3, x4).
- Możesz również symulować ruch wzdłuż śladu GPX z [menu nawigacji](../navigation/setup/route-navigation.md#simulated-navigation) bez włączania wtyczki deweloperskiej OsmAnd. W takim przypadku Twoja lokalizacja nie będzie synchronizowana ze śladem.


## Powiązane artykuły {#related-articles}

- [Interakcja z mapą](../../user/map/interact-with-map.md)
- [Ustawienia globalne](../../user/personal/global-settings.md)
- [Mapy wektorowe (Style map)](../../user/map/vector-maps.md)