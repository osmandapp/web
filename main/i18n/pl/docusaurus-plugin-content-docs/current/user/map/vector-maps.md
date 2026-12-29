---
source-hash: 178d141932f7b8720f2c8c3d8aecc4e60ae376a12c49b662bf86080720fb83d6
sidebar_position: 5
title:  Mapy wektorowe 
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';
import ProFeature from '@site/src/components/buttons/ProFeature.mdx';import InfoAndroidOnly from '@site/src/components/_infoAndroidOnly.mdx';


## Przegląd {#overview}

Mapy wektorowe są przeznaczone do użytku jako domyślne źródło danych map w OsmAnd, więc **musisz je pobrać na swoje urządzenie**. Mapy wektorowe obsługują ogromną liczbę stylów map dla różnych aktywności, takich jak jazda na rowerze, piesze wędrówki, jazda samochodem lub skuterem śnieżnym i inne.  

Każdy styl mapy można dostosować, aby podświetlić lub ukryć określone obiekty oraz przełączać się między trybem dziennym i nocnym. Dane mapy wektorowej można rozszerzyć o dane wektorowe i wyświetlać w domyślnym stylu mapy, takie jak informacje o *liniach konturowych*. Możesz *stworzyć własny styl mapy OsmAnd*, aby wyświetlić wymagane informacje.

Mapy wektorowe reprezentują dane przestrzenne, takie jak drogi, budynki, punkty i wielokąty, za pomocą geometrii matematycznej przechowywanej w formacie binarnym. Każdy element (węzeł, linia lub wielokąt) jest definiowany przez współrzędne i renderowany dynamicznie zgodnie z poziomem powiększenia oraz stylem mapy.

Ponieważ dane wektorowe nie są przechowywane jako stałe obrazy, ich wygląd, w tym kolor, szerokość linii, przezroczystość lub wzór, można łatwo modyfikować. To podejście umożliwia efektywne renderowanie, niskie zużycie pamięci i płynne skalowanie na dowolnym poziomie powiększenia bez utraty jakości.

:::info Uwaga
Bardzo małe wielokąty mogą być uproszczone lub zniekształcone podczas generowania danych mapy. Obiekty o powierzchni mniejszej niż około jeden metr kwadratowy mogą nie być wyświetlane. Aby uzyskać poprawną wizualizację, małe elementy powinny być mapowane jako pojedyncze węzły zamiast wielokątów.
:::


## Przypadki użycia {#use-cases}

Konfigurowalne style mapy to jedna z głównych zalet OsmAnd. Możesz dostosować wyświetlanie mapy do siebie i swoich hobby, dostosować wyświetlanie lub ukrywanie niektórych obiektów mapy, rozmiary i kolory tych obiektów oraz zmieniać skalę wyświetlania niektórych obiektów.


## Renderowanie mapy {#map-rendering}

### Style map {#map-styles}

OsmAnd oferuje kilka wbudowanych stylów map wektorowych zoptymalizowanych dla różnych aktywności. Oprócz domyślnych stylów możesz tworzyć i instalować własne niestandardowe style mapy na podstawie reguł renderowania.

Szczegółowy opis dostępnych stylów oraz instrukcje tworzenia niestandardowych stylów znajdziesz w artykule [Style map](../map/map-styles.md).

### Tryb mapy {#map-mode}

<Tabs groupId="operating-systems" queryString="current-os">  

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,map_widget_map_rendering,map_mode"/>*  

![Tryb mapy](@site/static/img/map/map_mode_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,map_widget_renderer,map_mode"/>*

![Tryb mapy](@site/static/img/map/map_mode_4-9_ios.png)

</TabItem>

</Tabs>

Mapa może być wyświetlana w jasnym lub ciemnym motywie w zależności od trybu wybranego z listy opcji. Domyślnie i dla wszystkich nowych użytkowników [styl mapy](#map-styles) jest zgodny z motywem wybranym w ustawieniach systemowych urządzenia.

- **<Translate android="true" ids="daynight_mode_day"/>**. Zawsze wyświetla mapę w jasnym motywie dla optymalnej widoczności w ciągu dnia.

- **<Translate android="true" ids="daynight_mode_night"/>**. Zawsze pokazuje mapę w ciemnym motywie, idealnym na noc lub w warunkach słabego oświetlenia.

- **Wschód / zachód słońca**. Automatycznie przełącza między motywami dziennym i nocnym zgodnie z lokalnymi czasami wschodu i zachodu słońca, które są szczegółowo opisane w tej zakładce w aplikacji.

- **<Translate android="true" ids="daynight_mode_sensor"/>** (*Tylko Android*). Wykorzystuje czujnik światła urządzenia do automatycznego przełączania między jasnym i ciemnym motywem w zależności od poziomu oświetlenia otoczenia.

- **<Translate android="true" ids="daynight_mode_app_theme"/>**. Wyświetlanie mapy dostosowuje się do ogólnego motywu aplikacji, pokazując tryb dzienny w jasnym motywie i tryb nocny w ciemnym motywie. 

### Styl drogi {#road-style}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,map_widget_map_rendering,rendering_attr_roadStyle_name"/>*

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,map_widget_renderer,rendering_attr_roadStyle_name"/>*

</TabItem>

</Tabs>

Specjalne ustawienia dla dróg, w których można zmienić kolory, aby pasowały do atlasu drogowego lub dodać drogi o wysokim kontraście lub pogrubione kontury dróg.

- **<Translate android="true" ids="rendering_value_default_name"/>**. Domyślny styl dla autostrad. Spójrz na [Legendę mapy](../map-legend/index.md).  
![Styl dróg na mapie - domyślny](@site/static/img/map/map-road-style-default.png)

- **<Translate android="true" ids="rendering_value_germanRoadAtlas_name"/>**. Styl niemieckiego atlasu drogowego.  
![Styl dróg na mapie - niemiecki](@site/static/img/map/map-road-style-german.png)

- **<Translate android="true" ids="rendering_value_americanRoadAtlas_name"/>**. Styl amerykańskiego atlasu drogowego.  
![Styl dróg na mapie - amerykański](@site/static/img/map/map-road-style-american.png)

- **<Translate android="true" ids="rendering_value_highContrastRoads_name"/>**. Wysoki kontrast dróg.  
![Styl dróg na mapie - wysoki kontrast](@site/static/img/map/map-road-style-high-contrast.png)
- **Blady**. Mniej kontrastowe kolory dróg.  
![Styl dróg na mapie - pogrubiony kontur](@site/static/img/map/map-road-style-pale.png)

- **<Translate android="true" ids="rendering_value_boldOutline_name"/>**. Pogrubiony kontur dla dróg.  
![Styl dróg na mapie - pogrubiony kontur](@site/static/img/map/map-road-style-bold-outline.png)

### Szczegóły {#details}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,map_widget_map_rendering,rendering_category_details"/>*

</TabItem>

<TabItem value="ios" label="iOS">

  
*<Translate ios="true" ids="shared_string_menu,configure_map,map_widget_renderer,rendering_category_details"/>*  

</TabItem>

</Tabs>

- **<Translate ios="true" ids="rendering_attr_moreDetailed_name"/>**. Pokazuje wielokąty, szlaki, punkty i znaki na mapie przy małym powiększeniu. Oznacza to, że można zobaczyć więcej szczegółów na mapie przy małym powiększeniu. Należy pamiętać, że renderowanie na urządzeniu może nie być szybkie.  
    ![Parametr mapy - Więcej szczegółów](@site/static/img/map/map-parameter-more-details.png)

- **<Translate ios="true" ids="rendering_attr_showSurfaces_name"/>**. Pokazuje rodzaj nawierzchni drogi. Kolor drogi pomaga zrozumieć, jaka jest nawierzchnia drogi, na przykład asfalt, trawa lub piasek. Zobacz [Legendę mapy](../map-legend/index.md).  
    ![Parametr mapy - Nawierzchnia drogi](@site/static/img/map/map-parameter-road-surface.png)

- **<Translate ios="true" ids="rendering_attr_showSurfaceGrade_name"/>**. Wskazuje jakość drogi. Wskazuje gładkość (nachylenie) drogi. Jak gładkie są twoje drogi: dobre, złe, być może okropne itp. Spójrz na [Legendę mapy](../map-legend/index.md), aby określić gładkość drogi.  
    ![Parametr mapy - Gładkość drogi](@site/static/img/map/map-parameter-road-smoothness.png)

- **<Translate ios="true" ids="rendering_attr_showAccess_name"/>**.  Pokazuje dostępność drogi: prywatna lub dozwolona, tylko dla służb ratunkowych lub droga płatna. Zobacz [Legendę mapy](../map-legend/index.md), aby znaleźć dostępne drogi.  
    ![Parametr mapy - Dostęp do drogi](@site/static/img/map/map-parameter-road-access.png)

- **<Translate ios="true" ids="rendering_attr_showLez_name"/>**. Funkcja [Strefy Niskiej Emisji (LEZ)](https://wiki.openstreetmap.org/wiki/Tag:boundary%3Dlow_emission_zone) wyświetla zielone granice i etykiety "LEZ" na mapach dla obszarów w miastach, gdzie dostęp jest ograniczony dla niektórych zanieczyszczających pojazdów. Strefy LEZ mają na celu poprawę jakości powietrza poprzez ograniczenie wjazdu pojazdów, które spełniają określone normy emisji. Korzystanie z tej funkcji pomaga użytkownikom unikać kar poprzez identyfikację i omijanie tych zielonych stref, zapewniając zgodność z lokalnymi przepisami ochrony środowiska podczas podróży przez centra miast.  

    ![Parametr mapy - Strefy niskiej emisji](@site/static/img/map/map-parameter-low-emission-zones.png)

- **<Translate ios="true" ids="rendering_attr_coloredBuildings_name"/>**. Różne kategorie budynków, takie jak mieszkalne, przemysłowe i handlowe, są oznaczone kolorami. Szczegóły można znaleźć w [Legendzie mapy](../map-legend/index.md).  
    ![Parametr mapy - Kolorowe budynki](@site/static/img/map/map-parameter-coloured-buildings.png)

- **<Translate ios="true" ids="rendering_attr_streetLighting_name"/>**. Wyświetla oświetlone i nieoświetlone ulice, a także drogi podziemne i tymczasowo oświetlone. Sprawdź [Legendę mapy](../map-legend/index.md) w celu uzyskania szczegółów.  
    ![Parametr mapy - Oświetlenie ulic](@site/static/img/map/map-parameter-street-lighting.png)

- **<Translate ios="true" ids="rendering_attr_OSMMapperAssistant_name"/>**. Zaprojektowana dla maperów, ta funkcja pokazuje odniesienia, uwagi i komentarze innych użytkowników na mapie.  
    ![Parametr mapy - Asystent mapy](@site/static/img/map/map-parameter-map-assistant.png)

- **<Translate ios="true" ids="rendering_attr_depthContours_name"/>**. Pokazuje izobaty. Musisz zainstalować [wtyczkę Morską](../plugins/nautical-charts) i pobrać mapy morskie.  
    ![Parametr mapy - Izobaty](@site/static/img/map/map-parameter-depth-contours.png)

- **<Translate android="true" ids="rendering_attr_natureReserves_name"/>**. Pokazuje zieloną ramkę i etykiety "NR" dla [terytorium rezerwatu przyrody](https://wiki.openstreetmap.org/wiki/Tag:leisure%3Dnature_reserve). Podkreśla obszary chronione zieloną granicą i etykietą "NR" dla stref ochrony dzikiej przyrody.  

    &nbsp;&nbsp;&nbsp;![Parametr mapy - Rezerwat przyrody](@site/static/img/map/nature-reserve.png)

### Ukryj {#hide}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,map_widget_map_rendering,shared_string_hide"/>*  

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,map_widget_renderer,rendering_category_hide"/>*

</TabItem>

</Tabs>  

Aby poprawić widoczność mapy, może być konieczne ukrycie niektórych obiektów. Na przykład można ukryć wodę podczas korzystania z [map satelitarnych online z warstwą podkładu](../map/raster-maps.md#layers).

- **<Translate android="true" ids="rendering_attr_noAdminboundaries_name"/>**. Ukryj granice regionalne wewnątrz krajów, ale granice państwowe są widoczne.
- **<Translate android="true" ids="rendering_attr_noPolygons_name"/>**. Ukryj wszystkie wielokąty obiektów naturalnych, funkcja specjalna dla [warstwy podkładu/nakładki](../map/raster-maps.md#layers).
- **<Translate android="true" ids="rendering_attr_hideBuildings_name"/>**. Ukryj wszystkie wielokąty budynków.
- **<Translate android="true" ids="rendering_attr_hideWaterPolygons_name"/>**. Ukryj wszystkie wielokąty wód (morza, jeziora, zbiorniki itp.)
- **<Translate android="true" ids="rendering_attr_hideHouseNumbers_name"/>**. Ukryj numery domów na mapie.
- **<Translate android="true" ids="rendering_attr_showProposed_name"/>**. Ukryj obiekty proponowane - te obiekty, które są planowane do budowy, ale mają tylko projekt (projektowane drogi, skrzyżowania, budynki i inne).
- **<Translate android="true" ids="rendering_attr_hideIcons_name"/>**. Ukryj ikony POI z mapy. Jednak etykiety tych POI nadal będą widoczne na mapie.
- **<Translate android="true" ids="rendering_attr_hidePOILabels_name"/>**. Ukryj etykiety POI z mapy. Jednak ikony POI nadal będą widoczne na mapie.
- **<Translate android="true" ids="rendering_attr_hideUnderground_name"/>**. Ukryj wszystkie obiekty podziemne, takie jak tunele, przejścia, piętra itp. Specjalne do czyszczenia map miast z nieużytecznych obiektów.
- **<Translate android="true" ids="rendering_attr_hideOverground_name"/>**. Ukryj wszystkie obiekty naziemne. Specjalne, aby zobaczyć tylko obiekty podziemne, takie jak tunele, przejścia itp.

### Transport {#transport}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,shared_string_show,icon_group_transport"/>*

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,map_widget_renderer,rendering_category_transport"/>*

</TabItem>

</Tabs>  

Podczas nawigacji po miastach potrzebny jest bardziej kontrastowy widok transportu publicznego i przystanków. Możesz dotknąć przystanku transportu publicznego i wybrać jedną z tras lub przystanków z listy. W tym ustawieniu wyświetlane są również trasy pociągów.

- **<Translate android="true" ids="rendering_attr_transportStops_name"/>**. Pokazuje przystanki transportu publicznego.  
    ![Transport na mapie - przystanki](@site/static/img/map/map-transport-stops.png)

- **<Translate android="true" ids="rendering_attr_publicTransportMode_name"/>**. Pokazuje trasy autobusowe, trolejbusowe i minibusowe.  
    ![Transport na mapie - autobus](@site/static/img/map/map-transport-bus.png)

- **<Translate android="true" ids="rendering_attr_tramTrainRoutes_name"/>**. Pokazuje trasy tramwajowe i kolejowe.  
    ![Transport na mapie - tramwaj](@site/static/img/map/map-transport-tram.png)

- **<Translate android="true" ids="rendering_attr_subwayMode_name"/>**. Pokazuje trasy podziemne.  
    ![Transport na mapie - metro](@site/static/img/map/map-transport-subway.png)


## Renderowanie tekstu {#text-rendering}

### Przybliżenie {#map-magnifier}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Możesz wybrać to ustawienie przez długie naciśnięcie przycisku "+" lub "-" na ekranie lub:  
*<Translate android="true" ids="shared_string_menu,configure_map,map_widget_map_rendering,map_magnifier"/>*  

</TabItem>

<TabItem value="ios" label="iOS">  

Możesz wybrać to ustawienie przez długie naciśnięcie przycisku "+" lub "-" na ekranie lub:  
*<Translate ios="true" ids="shared_string_menu,configure_map,map_widget_renderer,map_magnifier"/>*

</TabItem>

</Tabs>

To ustawienie pomaga zmienić powiększenie mapy. Ma zastosowanie do map rastrowych i wektorowych. W przypadku map rastrowych stosuje efekt powiększenia, dzięki czemu etykiety tekstowe wyglądają na większe lub mniejsze. W przypadku map wektorowych sprawia, że mapa wygląda na bardziej lub mniej szczegółową, jeśli ustawisz ją na niską wartość, mapa będzie wyglądać na zaszumioną/wolną.  

- **75%**  
    ![Przybliżenie 75%](@site/static/img/map/map-magnifier-75.png)

- **200%**  
    ![Przybliżenie 200%](@site/static/img/map/map-magnifier-200.png)

### Rozmiar tekstu {#text-size}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,map_widget_map_rendering,text_size"/>*

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,map_widget_renderer,text_size"/>*

</TabItem>

</Tabs>  

- **100%**  
    ![Rozmiar tekstu mapy 100%](@site/static/img/map/map-text-size-100.png)

- **200%**  
    ![Rozmiar tekstu mapy 200%](@site/static/img/map/map-text-size-200.png)

### Język mapy {#map-language}

Opcja **Język mapy** konfiguruje pisownię nazw na mapie OsmAnd dla poziomów powiększenia od 7 do 20 włącznie. Dla poziomów powiększenia od 2 do 6 nazwy są wyświetlane w języku ustawionym dla OsmAnd w menu ustawień systemowych (patrz sekcja *[Jak zmienić język aplikacji](../start-with/first-steps.md#how-to-change-app-language)*).  

Jeśli nazwy na mapie nie są przetłumaczone na wymagany język przez społeczność OSM, można użyć [nazw transliterowanych](https://en.wikipedia.org/wiki/Transliteration): *<Translate android="true" ids="use_latin_name_if_missing"/>* (Android) lub *<Translate ios="true" ids="translit_names"/>* (iOS) przełącznik.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,map_widget_map_rendering,map_locale"/>*

- **Nazwy lokalne**   
    ![Język mapy - nazwy lokalne](@site/static/img/map/map-language-local-names_2.png)

- **Preferowany język** (ukraiński)   
    ![Język mapy - ukraiński](@site/static/img/map/map-language-urkanian_2.png)

- **Użyj nazwy łacińskiej, jeśli brakuje**   
    ![Język mapy - transliteracja](@site/static/img/map/map-language-transliterate_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,shared_string_language,map_locale"/>*

- **Nazwy lokalne**    
    ![Język mapy - nazwy lokalne](@site/static/img/map/map-language-local-names_2.png)

- **Preferowany język** (ukraiński)  
    ![Język mapy - ukraiński](@site/static/img/map/map-language-urkanian_2.png)

- **Pokaż nazwy lokalne**  (dodaje drugą etykietę, jeśli nazwa lokalna jest inna)  
    ![Język mapy - lokalny](@site/static/img/map/map-language-show-local_2.png)

- **Transliteruj nazwy**    
    ![Język mapy - transliteracja](@site/static/img/map/map-language-transliterate_2.png)

</TabItem>

</Tabs>  

### Czcionki mapy (Android) {#map-fonts-android}

*<Translate android="true" ids="shared_string_menu,maps_and_resources,other_menu_group,fonts_header"/>*  

![Wersja czcionek mapy Android](@site/static/img/map/map_fonts.png) ![Wersja czcionek mapy](@site/static/img/map/map_fonts_1.png)

W przypadku map w języku chińskim uproszczonym/tradycyjnym, japońskim i koreańskim mogą pojawić się nieprawidłowe znaki lub symbole (takie jak kwadraty), jeśli na urządzeniu brakuje niezbędnych czcionek. Ten problem występuje podczas renderowania nazw lokalnych i można go rozwiązać, pobierając wymagane czcionki za pośrednictwem OsmAnd.  

Niektóre powiązane problemy z czcionkami zostały udokumentowane na GitHub: [3911](https://github.com/osmandapp/OsmAnd/issues/3911), [8187](https://github.com/osmandapp/OsmAnd/issues/8187), [9400](https://github.com/osmandapp/OsmAnd/issues/9400), [10862](https://github.com/osmandapp/OsmAnd/issues/10862).


## Renderowanie topografii {#topography-rendering}

### * Linie konturowe {#-contour-lines}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name"/>*  

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,srtm_plugin_name"/>*

</TabItem>

</Tabs>

![Styl mapy linii konturowych](@site/static/img/map/contour_lines.png)

Linie konturowe w OsmAnd są wyświetlane jako linie wysokości na mapach wektorowych. Aby z nich korzystać, należy najpierw włączyć [wtyczkę Rzeźba terenu](../plugins/topography.md), pobrać niezbędne dane regionalne i skonfigurować wyświetlanie. Ta funkcja nie jest domyślnie włączona i wymaga [zakupu](../purchases/index.md).  

Linie konturowe są kompatybilne ze wszystkimi stylami map i można je dostosować za pomocą menu [Linie konturowe](../plugins/topography.md#contour-lines). Aby uzyskać więcej szczegółów, odwiedź artykuł [Wtyczka Rzeźba terenu](../plugins/topography.md).

### Teren {#terrain}

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,shared_string_terrain"/>*

Opcja Teren pozwala dostosować trzy funkcje, takie jak zacienienie wzgórz, nachylenie i wysokość. Więcej szczegółów znajdziesz w artykule [Topografia](../plugins/topography.md#terrain).

### Budynki 3D {#3d-buildings}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android"> 

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,enable_3d_objects"/>*  

![Budynki 3D](@site/static/img/map/3d_buildings_1_new.png) ![Budynki 3D](@site/static/img/map/3d_buildings_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,srtm_plugin_name,enable_3d_objects"/>*

![Budynki 3D](@site/static/img/map/3d_buildings_1_ios_new.png) ![Budynki 3D](@site/static/img/map/3d_buildings_2_ios.png)

</TabItem>

</Tabs>

Funkcja **Budynki 3D** wyświetla budynki jako objętościowe modele 3D zamiast płaskich kształtów. Budynki są generowane z [danych OpenStreetMap](https://wiki.openstreetmap.org/wiki/Simple_3D_Buildings).

Na Androidzie ta opcja jest dostępna tylko po włączeniu wtyczki Rzeźba terenu. Szczegóły znajdziesz w artykule [Wtyczka Rzeźba terenu](../plugins/topography.md#3d-buildings).

### Rzeźba 3D {#3d-relief}

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,relief_3d"/>*

Funkcja Rzeźba 3D tworzy wypukłą rzeźbę terenu i zapewnia trójwymiarową reprezentację krajobrazu. Rzeźba 3D działa offline i może być używana z [mapami wektorowymi OsmAnd](../map/vector-maps.md) lub dowolnymi [mapami rastrowymi](../map/raster-maps.md#layers) jako [Źródłem mapy](../map/raster-maps.md#main) lub jako [Podkładem/Nakładką](../map/raster-maps.md#overlay). Więcej szczegółowych informacji znajdziesz [tutaj](../plugins/topography.md#3d-relief).

### * Głębokość morska {#-nautical-depth}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,nautical_depth"/>*  

![Szerokość głębokości morskich Android](@site/static/img/map/nautical_depth_width_and.png)  ![Kolor głębokości morskich Android](@site/static/img/map/nautical_depth_color_and.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,srtm_plugin_name,nautical_depth"/>*  

![Szerokość głębokości morskich Android](@site/static/img/map/nautical_depth_width_ios.png)  ![Kolor głębokości morskich Android](@site/static/img/map/nautical_depth_color_ios.png)

</TabItem>

</Tabs>

Linie konturowe głębokości morskiej reprezentują obszary o równej głębokości, pomagając wizualizować zmiany topografii podwodnej. Ta funkcja jest dostępna we wszystkich stylach i trybach mapy i można ją dostosować z włączoną lub bez włączonej wtyczki Widok mapy morskiej.  

Aby uzyskać więcej szczegółów na temat widoku mapy morskiej, odwiedź stronę [wtyczki Mapy morskie](../plugins/nautical-charts).

### Widok globu {#globe-view}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,show_spherical_map"/>*

![Widok globusa](@site/static/img/map/globe_view_1.png) ![Widok globusa](@site/static/img/map/globe_view_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,srtm_plugin_name,show_spherical_map"/>*

![Widok globusa](@site/static/img/map/globe_view_1_ios.png) ![Widok globusa](@site/static/img/map/globe_view_2_ios_new.png)

</TabItem>

</Tabs>

**Widok globu** umożliwia wyświetlanie mapy jako sferycznej Ziemi zamiast płaskiej projekcji. Ten tryb zmienia geometrię powierzchni mapy i dostosowuje interakcję z mapą do nawigacji sferycznej. Więcej informacji znajdziesz w sekcji [Widok globu](../map/interact-with-map.md#globe-view) w artykule Interakcja z mapą.


## Dodatkowe ustawienia {#additional-settings}

### Pokaż granice {#show-borders}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,show_borders_of_downloaded_maps"/>*

![Granice map Android](@site/static/img/map/show-borders-andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,show_borders_of_downloaded_maps"/>*

![Granice map iOS](@site/static/img/map/show-borders-ios.png)

</TabItem>

</Tabs>

Ta funkcja pozwala przełączać widoczność granic dla wcześniej pobranych map z listy dostępnych map. Jej głównym celem jest pomoc w uporządkowaniu głównej mapy poprzez ukrycie konturów pobranych map, co jest szczególnie przydatne, jeśli masz zainstalowanych wiele map.  

Domyślnie granice map pojawią się po powiększeniu do poziomu 7 i znikną na poziomie powiększenia 3 i niższym.

:::tip Kolor Pokaż granice pobranych map
Gdy funkcja *Pokaż granice pobranych map* jest włączona, pobrane mapy są pokolorowane na **zielono** zarówno w wersji OsmAnd na Androida, jak i na iOS.  

Na Androidzie zarchiwizowane mapy są wyświetlane na **pomarańczowo**. W systemie iOS mapy, które można zaktualizować, są również oznaczone na **pomarańczowo**.
:::

### Siatka współrzędnych {#coordinates-grid}

:::tip Zakup
Dostosowywanie kolorów siatki współrzędnych to [funkcja płatna](../purchases/index.md).  
:::

Przejdź do: *Menu → Skonfiguruj mapę → Pokaż → Siatka współrzędnych*  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu siatki współrzędnych](@site/static/img/map/coordinates_grid_settings_andr.webp) ![Menu siatki współrzędnych](@site/static/img/map/coordinates_grid_format_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu siatki współrzędnych](@site/static/img/map/coordinates_grid_settings_ios.webp) ![Menu siatki współrzędnych](@site/static/img/map/coordinates_grid_format_ios.webp)

</TabItem>

</Tabs>

Funkcja **Siatka współrzędnych** nakłada na mapę siatkę odniesienia, umożliwiając wizualizację linii szerokości i długości geograficznej lub linii siatki metrycznej, w zależności od wybranego systemu współrzędnych. Ta funkcja jest przydatna do precyzyjnego odniesienia lokalizacji i nawigacji geoprzestrzennej. 

Możesz skonfigurować następujące opcje:
- **Poziomy powiększenia:** ustaw minimalny i maksymalny poziom powiększenia (0 - 22), na którym siatka jest widoczna.
- **Pozycja etykiet:** wybierz między *Krawędziami* (domyślnie) lub *Środkiem* dla etykiet siatki.
- **Kolor siatki:** dostępny oddzielnie dla trybu Dzień/Noc. 
- **Format współrzędnych:** wybierz spośród kilku dostępnych formatów (patrz lista poniżej).

***Dostępne formaty współrzędnych:***

- **WGS84** (EPSG:4326) -  **DD°MM′SS″** (Stopnie, Minuty, Sekundy)
- **WGS84** (EPSG:4326) - **DD.DDDDD°** (Stopnie dziesiętne - domyślny format WGS84)
- **WGS84** (EPSG:4326) - **DD°MM.MMM′** (Stopnie, Minuty dziesiętne)
- **UTM** (EPSG:6387, Uniwersalny poprzeczny odwzorowanie Mercatora - system siatki strefowej). Minimalny poziom powiększenia to 9, jednocześnie wyświetlana jest tylko jedna strefa UTM, ponieważ strefy są oddzielone południkami co 6°.
- **OLC** (Kod lokalizacji Open Location Code, znany również jako Plus Code)
- **MGRS** (Wojskowy System Siatki Odniesienia)
- **Szwajcarski system współrzędnych** - Swiss Grid (CH1903) i Swiss Grid (CH1903+)
- **Maidenhead** (System lokalizatora Maidenhead)

Sekcja **Ostatnie** pokazuje ostatnio używane systemy współrzędnych. Aby dodać inny obsługiwany system współrzędnych, dotknij *Wybierz inny format*. Możesz wyszukać według nazwy systemu współrzędnych lub kodu EPSG, a następnie dotknąć *+*, aby dodać go do listy.

**Uwaga:** Lista zawiera tylko systemy współrzędnych, które siatka może wyświetlić dokładnie: systemy mierzone w metrach, z jedną transformacją układu odniesienia do WGS 84, obowiązującą na całym obszarze systemu. Systemy mierzone w stopach lub innych jednostkach niemetrycznych oraz systemy wymagające kilku transformacji regionalnych nie są dostępne dla siatki.

Domyślnie siatka używa formatu DDD.DDDDD. Format wybrany w tym menu dotyczy tylko siatki współrzędnych.

[Szybka akcja](../widgets/quick-action.md#overview): Możesz również dodać szybki przełącznik *Pokaż/Ukryj siatkę współrzędnych* do grupy [Skonfiguruj mapę](../widgets/quick-action.md#configure-map) dla szybkiego dostępu.


## Trasy {#routes}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,rendering_category_routes"/>*

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,rendering_category_routes"/>*

</TabItem>

</Tabs>

![Trasy na mapie - trasy rowerowe](@site/static/img/map/map-routes-cycle-routes.png)  ![Trasy na mapie - sieć szlaków pieszych](@site/static/img/map/map-routes-hiking-network.png)

Trasa to ścieżka, która jest z góry określona i należy nią podążać, aby dotrzeć do określonego celu. Trasa może być zoptymalizowana dla różnych rodzajów podróży, takich jak jazda na rowerze, piesze wędrówki, bieganie, transport publiczny i inne. Możesz przeczytać więcej o trasach i ich typach w artykule [Trasy](../map/routes/index.md).


## Powiązane artykuły {#related-articles}

- [Interakcja z mapą](../map/interact-with-map.md)
- [Skonfiguruj mapę](../map/configure-map-menu.md)
- [Style map](../map/map-styles.md)
- [Trasy](../map/routes/index.md)
- [Import / Eksport](../personal/import-export.md)
- [Schematy palet kolorów](../personal/color-palette-schemes.md)