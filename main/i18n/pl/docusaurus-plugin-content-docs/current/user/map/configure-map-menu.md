---
source-hash: 510f93e06d6ab11973aa140ebc913985289cb17222d781b3246763be07d21bf9
sidebar_position: 4
title:  Skonfiguruj mapę
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';


## Przegląd {#overview}

Menu **Skonfiguruj mapę** jest ważnym elementem *Menu głównego* OsmAnd, w którym można dostosować wyświetlanie mapy do własnych potrzeb. Można wyróżnić ulubione punkty, znaczniki nawigacyjne lub specjalne punkty zainteresowania na mapie, wyświetlać określone trasy lub pliki GPX innych firm, nakładać informacje o rzeźbie terenu, obrazy satelitarne lub inne dostępne obrazy rastrowe, wyświetlać informacje o transporcie publicznym i zmieniać styl mapy.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Sekcja **Pokaż**:  

![Skonfiguruj mapę android](@site/static/img/map/configure_map_show1_new_andr.png)  
![Skonfiguruj mapę android](@site/static/img/map/configure_map_show2_new_andr.webp)  

Sekcja **Topografia**:  

![Skonfiguruj mapę android](@site/static/img/map/configure_map_topography_andr_new.webp)  

Sekcja **OpenStreetMap**:  

![Skonfiguruj mapę android](@site/static/img/map/configure_map_osm_andr.png)  

Sekcje **Trasy i renderowanie mapy**:  

![Skonfiguruj mapę android](@site/static/img/map/configure_map_routes&Map_rendering_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Sekcja **Wyświetlanie na mapie**:  

![Skonfiguruj mapę iOS](@site/static/img/map/configure_map_show1_ios_new.png)  

Sekcja **Topografia**:  

![Skonfiguruj mapę iOS](@site/static/img/map/configure_map_topography_ios_new.png)  

Sekcja **OpenStreetMap**:  

![Skonfiguruj mapę iOS](@site/static/img/map/configure_map_osm_ios.png)  

Sekcja **Trasy**:  

![Skonfiguruj mapę iOS](@site/static/img/map/configure_map_routes_new_ios.png)

Sekcje **Typ mapy i styl mapy**:  

![Skonfiguruj mapę iOS](@site/static/img/map/configure_map_style_ios.png)

Sekcje **Nakładka/podkładka i język**:  

![Skonfiguruj mapę iOS](@site/static/img/map/configure_map_overlay_ios.png)

</TabItem>

</Tabs>


Menu **<Translate android="true" ids="configure_map"/>** jest podzielone na dwie kategorie:

- [Parametry stylu mapy](#map-style-parameters). **<Translate android="true" ids="map_widget_map_rendering"/>** (lub **<Translate ios="true" ids="map_widget_renderer"/>**) to grupa ustawień, które pozwalają zmienić sposób wyświetlania mapy głównej.  
- [Warstwy mapy](#map-layers). Te warstwy pozwalają na umieszczenie informacji na wierzchu (lub pod spodem) głównej warstwy mapy, ale nie zmieniają sposobu wyświetlania samej mapy.  

**Uwagi:**

- Aby zmienić informacje na ekranie (widżety, ikony), można dokonać ustawień w [<Translate android="true" ids="layer_map_appearance"/>](../widgets/index.md).
- Ustawienia Skonfiguruj mapę zależą od twojego [profilu](../personal/profiles.md).
- Zwróć uwagę - menu Skonfiguruj mapę **zamyka się** po dotknięciu pola mapy.

## Warstwy mapy {#map-layers}

- [Warstwa mapy wektorowej](../map/vector-maps.md) - wyświetla wszystkie informacje z mapy wektorowej, w tym OpenStreetMap, linie konturowe i dane nautyczne.
- [Źródła map rastrowych](../map/raster-maps.md#layers) - pozwala na wybór podkładu / głównego źródła / nakładki mapy z poziomami widoczności.
- [Teren](../plugins/topography.md#hillshade-slope-and-altitude-layers) - wyświetla informacje o nachyleniu / cieniowaniu wzgórz, rzeźbę 3D.
- [Budynki 3D](../map/vector-maps.md#3d-buildings) - wyświetla modele budynków objętościowych na mapie.
- [Granice pobranych map](../map/vector-maps.md#show-borders) - wyświetla wszystkie granice pobranych map na głównej warstwie mapy.
- [Siatka współrzędnych](../map/vector-maps.md#coordinates-grid) - kontroluje widoczność siatki współrzędnych na mapie.

## Warstwy danych mapy {#map-data-layers}

   - [Ulubione](../map/point-layers-on-map.md) - wyświetla ulubione punkty.
   - [POI](../map/point-layers-on-map.md) - wyświetla punkty zainteresowania wybranych kategorii.
   - [Znaczniki mapy](../map/point-layers-on-map.md) - wyświetla znaczniki mapy.
   - [Etykiety nakładki](../map/point-layers-on-map.md) - pokazuje nazwy punktów i ulubionych na mapie.
   - [Transport](../map/vector-maps.md#transport) - pokazuje przystanki transportu publicznego.
   - [Trasy](../map/tracks/index.md) - wyświetla zaimportowane, zaplanowane lub nagrane trasy nad mapą.
   - [Zdjęcia na poziomie ulicy](../plugins/mapillary.md#map-layer) - wyświetla punkty z dostępnymi zdjęciami na poziomie ulicy.
   - [Panoramax](../plugins/panoramax.md#map-layer) - wyświetla na mapie zdjęcia z poziomu ulicy z serwisu Panoramax (tylko Android).
   - [Przewodniki turystyczne](../plan-route/travel-guides.md) - wyświetla przewodniki turystyczne na mapie.
   - [Popularne miejsca](../map/popular_places.md) - podświetla popularne miejsca na podstawie artykułów z Wikipedii i wyświetla je na mapie.
   - [Edycja OSM](../plugins/osm-editing.md#osm-editing-layer) - wyświetla edycje OpenStreetMap, notatki i warstwy pomocnicze związane z mapowaniem.
   - [Inne warstwy wtyczek](../plugins/index.md#configure-plugin) - wiele wtyczek dodaje swoje warstwy z dodatkowymi informacjami.

## Parametry stylu mapy {#map-style-parameters}

Ustawienia stylu mapy zależą od głównego stylu mapy wyświetlanego. Więcej informacji na ten temat można przeczytać w artykule [Style mapy](../map/vector-maps).

   - [Styl mapy](../map/vector-maps.md#map-styles) - obejmuje OsmAnd (Miasto), Topo, Nautyczny i inne.
   - [Tryb mapy](../map/vector-maps.md#map-mode) - pozwala wybrać widok mapy i nawigację w zależności od pory dnia.
   - [Widok globu](../map/interact-with-map.md#globe-view) - przełącza mapę między standardowym widokiem płaskim a sferycznym widokiem Ziemi.
   - [Przybliżenie](../map/vector-maps.md#map-magnifier) - pozwala zmienić powiększenie mapy.
   - [Rozmiar tekstu](../map/vector-maps.md#text-size) - pozwala zwiększyć lub zmniejszyć rozmiar tekstu na mapie.
   - [Język mapy](../map/vector-maps.md#map-language) - pozwala wybrać preferowany język wyświetlany na mapie.
   - [Szczegóły](../map/vector-maps.md#details) - pokazuje określone obiekty.
   - [Ukryj](../map/vector-maps.md#hide) - ukrywa określone obiekty.
   - [Trasy](../map/vector-maps.md#routes) - pozwala na podświetlenie tras i ich symboli.  


## Dostosowywanie interfejsu (Android) {#ui-customization-android}

Dla każdego wybranego profilu w systemie Android można zmienić kolejność elementów menu <Translate android="true" ids="configure_map"/>, ukryć elementy, zresetować ustawienia domyślne lub skopiować je z innego profilu. Pomoże to poprawić interakcję z aplikacją OsmAnd.  

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_profile,ui_customization,configure_map"/>*  

![Elementy menu Skonfiguruj mapę ](@site/static/img/settings/configure-screen-ui-customization.png)