---
source-hash: 1dedf30fcafbdd4bf9df2e543bf8db14623c9186c879536ea1c090f7aff4544b
sidebar_position: 16
title: Topografia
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
Wtyczka Topografia jest [płatną funkcją](../purchases/index.md).  
:::

Topografia jest ważną cechą kartografii, która dostarcza informacji do wizualnej oceny rzeźby terenu.
Informacje topograficzne, takie jak [Linie konturowe](#contour-lines), [Teren](#terrain) (*Cieniowanie wzgórz* i *Nachylenie*) oraz [Rzeźba 3D](#3d-relief), pomagają w wizualnej ocenie ukształtowania terenu poprzez pokazanie wysokości, rzeźby, skrajności, stromości lub punktów o tej samej wysokości.

Każda funkcja udostępniana przez tę wtyczkę jest niezależną warstwą mapy, która po włączeniu może być wyświetlana nad lub pod głównym źródłem mapy, w zależności od [ustawień](../map/raster-maps.md#overlay).  

Wtyczka Topografia zapewnia dostęp do następujących typów map:  

- [Linie konturowe](#contour-lines). Jest to [mapa wektorowa](../map/vector-maps.md) reprezentowana w [**metrach** lub **stopach**](#contour-lines-meters-or-feet). Linie konturowe pokazują poziomy wysokości i pomagają wizualizować teren.
- [Cieniowanie wzgórz](#hillshade-slope-and-altitude-layers). Rodzaje map z cieniowaniem wzgórz i zboczy sprawiają, że rzeźba terenu jest bardziej widoczna i pomaga w wizualnej interpretacji terenu.
- [Nachylenie](#hillshade-slope-and-altitude-layers). [Warstwa rastrowa](../map/raster-maps.md), która dostarcza informacji o stromości zboczy, co może być ważne przy planowaniu trasy i dla bezpieczeństwa.
- [Rzeźba 3D](#3d-relief). Jest to [mapa wektorowa](../map/vector-maps.md), która zapewnia trójwymiarową reprezentację terenu, dostępna tylko z [subskrypcją OsmAnd Pro](../purchases/index.md).


<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

| Linie konturowe | Cieniowanie wzgórz | Nachylenie |
|:---|:---|:---|
| ![Linie konturowe Android](@site/static/img/plugins/contour-lines/Contour_lines_android.png) | ![Cieniowanie wzgórz Android](@site/static/img/plugins/contour-lines/Hillshade_android.png) | ![Nachylenie Android](@site/static/img/plugins/contour-lines/Slopes_android.png) |

</TabItem>

<TabItem value="ios" label="iOS">

| Linie konturowe | Cieniowanie wzgórz | Nachylenie |
|:---|:---|:---|
| ![Linie konturowe iOS](@site/static/img/plugins/contour-lines/Contour_lines_ios.png) | ![Cieniowanie wzgórz iOS](@site/static/img/plugins/contour-lines/Hillshades_ios.png) | ![Nachylenie iOS](@site/static/img/plugins/contour-lines/Slopes_ios.png) |

</TabItem>

</Tabs>

### Licencja na dane DEM używane przez OsmAnd do wykrywania terenu {#license-for-dem-data-used-by-osmand-for-terrain-detection}

Dane o wysokości na mapie (między 70 stopniem szerokości geograficznej północnej a 70 stopniem szerokości geograficznej południowej) zostały uzyskane z pomiarów wykonanych w ramach *Shuttle Radar Topography Mission (SRTM)*. Wykorzystano w niej *Advanced Spaceborne Thermal Emission and Reflection Radiometer (ASTER)*, podstawowe narzędzie obrazowania w *Systemie Obserwacji Ziemi NASA*.  
W Ameryce Północnej mapy terenu i linie konturowe korzystają z krajowych danych wysokościowych o wysokiej rozdzielczości: około 10 m w kontynentalnych Stanach Zjednoczonych i około 30 m na Alasce oraz w większości Kanady i Meksyku.  
Pełne informacje można znaleźć w [Licencji](https://github.com/osmandapp/OsmAnd/blob/master/LICENSE#L146).


<details>
<summary>Dane DEM (DSM)</summary>
   - <a href="https://www.eorc.jaxa.jp/ALOS/en/index_e.htm">ALOS DEM</a>. Oryginalne dane użyte w tym produkcie pochodzą z AW3D agencji JAXA.<br/>
	- <a href="http://hydro.iis.u-tokyo.ac.jp/~yamadai/MERIT_DEM">MERIT DEM.</a><br/>
	- <a href="https://doi.org/10.7910/DVN/OHHUKH">ArcticDEM</a>: Porter, Claire; Morin, Paul; Howat, Ian; Noh, Myoung-Jon; Bates, Brian; Peterman, Kenneth; Keesey, Scott; Schlenk, Matthew; Gardiner, Judith; Tomko, Karen; Willis, Michael; Kelleher, Cole; Cloutier, Michael; Husby, Eric; Foga, Steven; Nakamura, Hitomi; Platson, Melisa; Wethington, Michael, Jr.; Williamson, Cathleen; Bauer, Gregory; Enos, Jeremy; Arnold, Galen; Kramer, William; Becker, Peter; Doshi, Abhijit; D’Souza, Cristelle; Cummins, Pat; Laurier, Fabien; Bojesen, Mikkel, 2018, “ArcticDEM”, Harvard Dataverse, V1.<br/>
	- <a href="https://sonny.4lima.de">Sonny's LiDAR Digital Terrain Models of Europe</a> (DTM).<br/>
	- <a href="https://www.usgs.gov/3d-elevation-program">USGS 3D Elevation Program (3DEP)</a> za pośrednictwem <a href="https://apps.nationalmap.gov/downloader/">The National Map</a> (Stany Zjednoczone, Alaska) oraz <a href="https://portal.opentopography.org/raster?opentopoID=OTNED.012021.4269.2">USGS 1 arc-second DEM</a> w <a href="https://opentopography.org/">OpenTopography</a> (Kanada, Meksyk), w tym dane z <a href="https://natural-resources.canada.ca/">Natural Resources Canada (NRCan)</a> i <a href="https://www.inegi.org.mx/">INEGI</a>.

</details>


## Wymagane parametry konfiguracyjne {#required-setup-parameters}

Aby wyświetlić dane **Linii konturowych** i **Terenu (Cieniowanie wzgórz, Nachylenie)** na mapie:

1. **Zakup**: [plan zakupów OsmAnd+, OsmAnd Maps+ lub OsmAnd Pro](../plugins/index.md#purchase)
2. [Włącz](../plugins/index.md#enable--disable) wtyczkę Topografia w sekcji Wtyczki w *Menu głównym*.
3. [Pobierz](#download-maps): mapy Linii konturowych, Cieniowania wzgórz, Nachylenia lub mapy Terenu (3D).
4. **Włącz i dostosuj**: Linie konturowe, Cieniowanie wzgórz lub Nachylenie dla widoku mapy.
5. Możesz również obejrzeć [samouczek na YouTube](https://www.youtube.com/watch?v=z8kp_M3FKoc&feature=emb_logo&ab_channel=BartEisenberg).  

Aby wyświetlić [**Rzeźbę 3D**](#3d-relief), należy zakupić plan *OsmAnd Pro*, który obejmuje dostęp do wtyczki Topografia.


## Pobierz mapy {#download-maps}

Aby rozpocząć pracę z funkcjonalnością wtyczki, należy pobrać interesujące mapy. Niektóre mapy, takie jak Linie konturowe dla regionów górskich, mogą być dość duże, przekraczając 2 GB, i mogą nie być obsługiwane na przestarzałych urządzeniach.

W celu zapewnienia stabilnej pracy i oszczędności zasobów można pobrać mapę nie całego kraju, ale jego poszczególnych regionów, jeśli takie regiony są oferowane w aplikacji. Informacje o rozmiarze każdego typu mapy są podane pod ich nazwą.


### Mapy rzeźby 3D {#3d-relief-maps}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,maps_and_resources,regions"/>*

![Pobieranie linii konturowych Android](@site/static/img/plugins/contour-lines/downl_pack_andr_5.png)  ![Pobieranie linii konturowych Android](@site/static/img/plugins/contour-lines/downl_pack_andr_4.png)

</TabItem>  

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,res_mapsres,res_worldwide"/>*

![Pobieranie linii konturowych iOS](@site/static/img/plugins/contour-lines/downl_pack_ios_1.png) ![Pobieranie linii konturowych iOS](@site/static/img/plugins/contour-lines/downl_pack_ios_2.png)

</TabItem>

</Tabs>

Należy pobrać mapy **Teren (3D)**, aby wyświetlić Cieniowanie wzgórz, Nachylenie i Rzeźbę 3D. Po pobraniu map można wyświetlić **Linie konturowe** i **Teren** za pomocą sekcji [Skonfiguruj mapę](../map/configure-map-menu.md) w *Menu głównym*.

Jeśli mapa wyświetlana na ekranie nie została pobrana, to w *Menu → Skonfiguruj mapę → sekcja Topografia → Teren* na dole listy funkcji zostanie wyświetlona sekcja *Pobierz mapy* z sugerowanymi dodatkowymi mapami.


### Linie konturowe (metry lub stopy) {#contour-lines-meters-or-feet}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Okno pobierania linii konturowych Android](@site/static/img/plugins/contour-lines/contour_lines_download_dialogue_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Okno pobierania linii konturowych iOS](@site/static/img/plugins/contour-lines/ios_cont_lines_meters_feet1.png)

</TabItem>

</Tabs>  

W przypadku [**Linii konturowych**](#contour-lines) należy określić, w jakich [jednostkach](../personal/profiles.md#units--formats) (metry czy stopy) będą one wyświetlane na mapie i pobrać odpowiednią wersję mapy na urządzenie.

**Opcje jednostek nie są wymienne**, więc jeśli chcesz przełączyć się z metrów na stopy lub odwrotnie, musisz odinstalować poprzednią wersję mapy Linii konturowych, aby pobrać nową wersję.


## Linie konturowe {#contour-lines}

:::tip Zakup
Linie konturowe to [płatna funkcja](../purchases/index.md).  
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,download_srtm_maps"/>*

![Menu linii konturowych Android](@site/static/img/plugins/contour-lines/topography_plugin_contour_lines_1_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,srtm_plugin_name"/> → Linie konturowe*

![Menu linii konturowych iOS](@site/static/img/plugins/contour-lines/topography_plugin_contour_lines_1_ios.webp)

</TabItem>

</Tabs>  

[Linie konturowe](../map/vector-maps.md#-contour-lines) są graficzną reprezentacją wzniesień na mapie i są dostępne jako mapy wektorowe. Tworzą one linie odpowiadające punktom o tej samej wysokości, które tworzą kontury pozwalające określić, w którym kierunku i jak bardzo nachylona jest powierzchnia.

Podczas korzystania z [Silnika renderowania mapy](../personal/global-settings.md#map-rendering-engine):

- **Wersja 2 (OpenGL)**. Linie konturowe są obsługiwane zarówno w widoku 3D, jak i w trybie rzeźby 3D.
- **Wersja 1**. Linie konturowe nie są obsługiwane w przypadku korzystania z map kafelkowych pobieranych z Internetu.

**Ustawienia wyglądu**:

- *<Translate android="true" ids="download_srtm_maps"/>*. Włącz lub wyłącz linie konturowe.
- *<Translate android="true" ids="show_from_zoom_level"/>*. Zdefiniuj [poziomy powiększenia](../map/interact-with-map.md#my-position-and-zoom), przy których widoczne są linie konturowe.
- *<Translate android="true" ids="srtm_color_scheme"/>*. Wybierz kolor wyświetlania linii konturowych.
- *<Translate android="true" ids="rendering_attr_contourWidth_name"/>*. Dostosuj szerokość linii konturowych.
- *<Translate android="true" ids="rendering_attr_contourDensity_name"/>*. Wybierz gędze linii konturowych (Niska, Średnia, Wysoka). Wyższa gęstość może wpłynąć na szybkość ładowania.
- *<Translate android="true" ids="maps_and_resources"/>*. Przeglądaj i pobieraj mapy linii konturowych dla bieżącego regionu i pobliskich obszarów.

**Ustawienia etykiet**:

- *<Translate android="true" ids="rendering_attr_contourLabelDirection_name"/>*. Wybierz, jak zorientowane są liczby wysokości na liniach konturowych:
    - *<Translate android="true" ids="rendering_value_upright_name"/>*. Liczby obracają się wraz z mapą, dzięki czemu pozostają czytelne na ekranie.
    - *<Translate android="true" ids="rendering_value_uphill_name"/>*. Górna część każdej liczby jest zwrócona w stronę wyżej położonego terenu, jak na papierowych mapach topograficznych. Liczby zachowują ten kierunek podczas obracania mapy, więc mogą pojawiać się na ekranie do góry nogami.

Krótkie kreski na liniach konturowych wskazują w dół stoku.


## Teren {#terrain}

:::tip Zakup
Teren to [płatna funkcja](../purchases/index.md).  
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,shared_string_terrain"/>*

![Menu terenu Android](@site/static/img/plugins/contour-lines/topography_plugin_terrain_menu_1_andr.webp)  ![Menu terenu Android](@site/static/img/plugins/contour-lines/topography_plugin_terrain_menu_4_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,srtm_plugin_name,shared_string_terrain"/>*

![Menu terenu iOS](@site/static/img/plugins/contour-lines/topography_plugin_terrain_menu_1_ios.png)   ![Menu terenu iOS](@site/static/img/plugins/contour-lines/topography_plugin_terrain_menu_2_ios_new.png)

</TabItem>

</Tabs>  

Opcja **Teren** włącza i pozwala dostosować trzy funkcje, takie jak *Cieniowanie wzgórz*, *Nachylenie* i *Wysokość*. W systemie iOS menu Wizualizacja zawiera również [*Cienie terenu*](#terrain-shadows), tryb cieniowania terenu w czasie rzeczywistym oparty na Rzeźbie 3D.  
Cechy szczególne:  

- Tylko jedna opcja może być włączona w tym samym czasie: Cieniowanie wzgórz, Nachylenie, Wysokość lub Cienie terenu (ta ostatnia jest dostępna tylko w systemie iOS).
- Jeśli po pobraniu i włączeniu odpowiedniej mapy nie widać żadnych zmian, zaleca się ponowne uruchomienie aplikacji.
- W systemie Android ekran Teren pokazuje również wiersze [Rzeźba 3D](#3d-relief) i [Budynki 3D](#3d-buildings), które otwierają ich ustawienia. Wiersze te pozostają widoczne, gdy przełącznik Teren jest wyłączony.

Menu **Teren** zawiera wybór [wizualizacji](#default-color-scheme) z opcją [modyfikacji](#modify-color-scheme) (dla [subskrybentów Pro](../../user/purchases/index.md)), możliwość zmiany przezroczystości warstwy na mapie ([widoczność](#visibility)) i wyboru [poziomu powiększenia](#zoom-levels) dla jej wyświetlania, informacje o rozmiarze [danych w pamięci podręcznej](#cache-size) oraz listę [map](../../user/personal/maps-resources.md) potrzebnych do wyświetlenia warstwy.


## Warstwy Cieniowanie wzgórz, Nachylenie i Wysokość {#hillshade-slope-and-altitude-layers}

| Cieniowanie wzgórz | Nachylenie | Wysokość |
| ------ | ------- | ------- |
| ![Cieniowanie wzgórz](../../../blog/2023-08-28-terrain/img/hillshade.png) | ![Nachylenie](../../../blog/2023-08-28-terrain/img/slope.png) | ![Nachylenie](../../../blog/2023-08-28-terrain/img/slope.png) |

**Cieniowanie wzgórz** opiera się na symulacji oświetlenia powierzchni przy użyciu danych o terenie. Metoda ta polega na tworzeniu cieni i podświetleń w oparciu o kąt nachylenia powierzchni względem źródła światła. W rezultacie na mapie widoczne są naturalne wzgórza, doliny i inne szczegóły terenu.  

**Nachylenie** określa kąt nachylenia powierzchni na podstawie danych o wysokości punktów na mapie. Obliczenia kąta nachylenia są wykonywane z uwzględnieniem zmian wysokości i odległości między punktami, a zmiana ta jest przedstawiana jako kąt nachylenia.  

**Wysokość** reprezentuje wysokość punktów na mapie względem poziomu morza. Pomaga zrozumieć, jak zmienia się wysokość terenu. Funkcja ta jest szczególnie przydatna podczas aktywności takich jak turystyka piesza czy kolarstwo górskie, gdzie znajomość wysokości może pomóc w planowaniu tras i zarządzaniu wysiłkiem fizycznym. Dane o wysokości pochodzą z modeli wysokościowych i zapewniają wyraźny widok wysokich i niskich punktów, ułatwiając ocenę trudności trasy lub identyfikację szczytów i dolin na trasie.

Mapy rastrowe **Cieniowanie wzgórz**, **Nachylenie** i **Wysokość** są tworzone na podstawie rastrowych danych o terenie, takich jak Cyfrowe Modele Wysokościowe (DEM).

**Zastosowanie:**

- *Nawigacja.* Pomaga zidentyfikować strome zbocza, zarówno zjazdowe, jak i podjazdowe, co może mieć kluczowe znaczenie dla bezpiecznej nawigacji.
- *Planowanie tras.* Pomaga wybrać najbardziej odpowiednie trasy, biorąc pod uwagę ukształtowanie terenu.
- *Ocena terenu.* Jest to wygodne do wizualizacji krajobrazu, zwłaszcza jeśli spacerujesz lub jeździsz na rowerze.


### Cienie terenu (iOS) {#terrain-shadows}

![Cienie terenu iOS](@site/static/img/plugins/contour-lines/terrain_shadows_ios.png)

**Cienie terenu** zapewniają dynamiczne cieniowanie w czasie rzeczywistym na podstawie geometrii terenu 3D. W przeciwieństwie do rastrowych map Cieniowania wzgórz, efekt cieniowania jest generowany bezpośrednio na urządzeniu przy użyciu danych terenowych i automatycznie dostosowuje się do bieżącej perspektywy mapy.

Cienie terenu wymagają Rzeźby 3D i automatycznie ją włączają po wybraniu. Funkcja ta ma na celu poprawę czytelności terenu przy jednoczesnym zachowaniu niskiego wpływu na wydajność.


### Domyślny schemat kolorów {#default-color-scheme}

| Cieniowanie wzgórz | Nachylenie | Wysokość |
| ------ | ------- | ------- |
|![Cieniowanie wzgórz](@site/static/img/plugins/contour-lines/color_scheme_hillshade_menu_2.png)|![Nachylenie](@site/static/img/plugins/contour-lines/color_scheme_slope_menu_2.png)| ![Menu](@site/static/img/plugins/contour-lines/color_scheme_altitude_menu.png) |

- *Cieniowanie wzgórz* wykorzystuje ciemne odcienie do pokazywania zboczy, szczytów i nizin. Wirtualne słońce ma stały azymut (kierunek) 315 stopni.

- *Nachylenie* wykorzystuje kolory do wizualizacji stromości terenu. Więcej na ten temat można przeczytać [tutaj](https://en.wikipedia.org/wiki/Grade_(slope)). Każdy kolor odpowiada kątowi odchylenia od poziomu. Dodatkowy schemat kolorów *Nachylenia*, ***Lawinowy***, jest dostępny w menu **Modyfikuj**.

- *Wysokość*. Mapa wysokości koloruje każdy piksel zgodnie z obliczoną wysokością mapy, używając gradientu z zdefiniowanego schematu kolorów. Zazwyczaj schematy wysokości są bardzo zależne od lokalizacji. W obszarach górskich preferowane jest rozłożenie kolorów na szerszy zakres wysokości, a na terenach płaskich wybiera się schemat kolorów z małym zakresem między minimalną a maksymalną wysokością.


### Modyfikuj schemat kolorów {#modify-color-scheme}

:::info Funkcja Pro
*[Modyfikuj schemat kolorów](../../user/personal/color-palette-schemes.md#terrain)* to płatna funkcja [**OsmAnd Pro**](../purchases/index.md) <ProFeature />.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Zmień schemat kolorów](@site/static/img/plugins/contour-lines/modify_color_scheme_slope_andr_new.webp)   ![Zmień schemat kolorów](@site/static/img/plugins/contour-lines/modify_color_scheme_2_2_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Zmień schemat kolorów](@site/static/img/plugins/contour-lines/modify_color_scheme_palette_ios.png)   ![Zmień schemat kolorów](@site/static/img/plugins/contour-lines/modify_color_scheme_palette_ios_2.png)

</TabItem>

</Tabs>

Funkcja *Modyfikuj schemat kolorów* pozwala wybrać schemat kolorów:

- Z [predefiniowanej listy](#default-color-scheme).
- Z plików palet kolorów utworzonych na komputerze. Niestandardowe pliki można dodać do OsmAnd za pomocą [narzędzia importu/eksportu](../personal/import-export.md).
- Z palet utworzonych lub edytowanych bezpośrednio w aplikacji.

Niestandardowe palety opierają się na skalach kolorów, gdzie każdy kolor odpowiada konkretnej wartości danych terenowych, takiej jak *Wysokość* lub *Nachylenie*.  
Możesz:

- zdefiniować kroki wartości (poziomy wysokości lub procenty nachylenia);
- przypisać kolory do każdego kroku;
- dodać lub usunąć kroki, aby dostosować skale kolorów.

**Uwaga:** Cieniowanie wzgórz wykorzystuje stały algorytm cieniowania i nie obsługuje niestandardowych palet kolorów.

Aby uzyskać zaawansowaną personalizację palet za pomocą plików palet, zobacz artykuł [Schematy kolorów](../personal/color-palette-schemes.md#palette-modify).

### Widoczność {#visibility}

| Widoczność 31% | Widoczność 74% |
| ------ | ------- |
| ![Widoczność ](../../../blog/2023-08-28-terrain/img/31.png) | ![Widoczność ](../../../blog/2023-08-28-terrain/img/74.png) |

Funkcja *Widoczność* służy do regulacji przezroczystości cieni dla Cieniowania wzgórz oraz kolorów używanych do reprezentowania kąta w parametrze Nachylenie. W przypadku [Cieni terenu](#terrain-shadows) w systemie iOS Widoczność kontroluje siłę efektu cieniowania terenu.

### Poziomy powiększenia {#zoom-levels}

![Powiększenie](../../../blog/2023-08-28-terrain/img/zoom.png)  

Funkcja *Poziomy powiększenia* pozwala ustawić minimalne i maksymalne wartości poziomów powiększenia mapy, w zakresie od 4 do 19, przy których będą wyświetlane warstwy mapy Cieniowanie wzgórz lub Nachylenie.

Poziomy powiększenia nie są dostępne dla Cieni terenu w systemie iOS, ponieważ ta wizualizacja jest renderowana dynamicznie i nie zależy od zakresów widoczności warstwy rastrowej.

### Rozmiar pamięci podręcznej {#cache-size}

**Rozmiar pamięci podręcznej** to sekcja informacyjna, która wyświetla ilość pamięci na urządzeniu aktualnie używanej na dane *Terenu*. Za każdym razem, gdy przeglądasz informacje o *Cieniowaniu wzgórz* lub *Nachyleniu* na mapie, wszystkie te dane są tymczasowo przechowywane w pamięci podręcznej w celu szybkiego dostępu i późniejszego wykorzystania, unikając dodatkowego obciążenia procesora urządzenia.  

**Czyszczenie pamięci podręcznej** jest czasami konieczne, aby zwolnić miejsce na urządzeniu lub rozwiązać potencjalne problemy z wydajnością. Aby wyczyścić pamięć podręczną, należy przejść do *Ustawień systemowych* urządzenia, a następnie ścieżka może być następująca: *Aplikacje → OsmAnd → Pamięć → Wyczyść pamięć podręczną*.


### Silnik renderowania (Android) {#rendering-engine-android}

**Cieniowanie wzgórz** i **Nachylenie** są wyświetlane i dostosowywane w dowolnym wybranym [Silniku renderowania mapy](../personal/global-settings.md#map-rendering-engine).

1. Jeśli używasz **Silnika renderowania mapy w wersji 1**, musisz użyć normalnego [pobierania](../start-with/download-maps.md) map rastrowych Cieniowania wzgórz i Nachylenia.

2. Jeśli używasz **Silnika renderowania mapy w wersji 2 (OpenGL)**:
    - Możesz nadal używać normalnego pobierania map rastrowych Cieniowania wzgórz i Nachylenia. Aby to zrobić, musisz jednak aktywować [wtyczkę deweloperską OsmAnd](../plugins/development.md) i włączyć ustawienie [Użyj formatu rastrowego SQLite dla cieniowania wzgórz i nachylenia](../plugins/development.md#terrain).

    - Alternatywnie możesz użyć pobierania [Mapy terenu (3D)](../personal/maps-resources.md#paid-map-content). Oszczędza to miejsce w pamięci urządzenia, a efekty Cieniowania wzgórz, Nachylenia i Rzeźby 3D będą generowane na podstawie tych danych przez Twoje urządzenie.


### Szybkie akcje {#quick-actions}

![Pytania i odpowiedzi dotyczące terenu](@site/static/img/plugins/contour-lines/QA_for_terrain.png)

Możesz użyć przycisków *Szybkiej akcji* na ekranie mapy, aby przełączać widoczność warstw [Linii konturowych](#contour-lines), [Terenu](#terrain) oraz [schematu kolorów terenu](../../user/personal/color-palette-schemes.md#quick-actions). W zależności od warstwy wybranej w menu Skonfiguruj mapę, przypisanie akcji *Teren* do przycisku spowoduje wyświetlenie *Cieniowania wzgórz*, *Nachylenia* lub *Wysokości*.  

Główne ustawienia *Pokaż lub ukryj typy map* znajdują się w sekcji Topografia w menu Skonfiguruj mapę. W artykule [Szybka akcja](../widgets/quick-action.md#configure-map) można znaleźć listę warstw dostępnych do wyświetlenia. Jeśli potrzebujesz szybkiego dostępu do tej konfiguracji mapy, użyj narzędzia *Przycisk niestandardowy*.

- Przejdź do [Dodaj akcję](../widgets/quick-action.md#custom-buttons): *Menu → Konfiguruj ekran → Przycuki niestandardowe → Szybka akcja → Dodaj akcja → Skonfiguruj mapę*.
- Dodaj jeden lub więcej przycisków Szybkiej akcji, aby zmienić widoczność określonej warstwy topograficznej.


## Budynki 3D {#3d-buildings}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,enable_3d_objects"/>* 

![Budynki 3D](@site/static/img/map/3d_buildings_4_new.webp) ![Budynki 3D](@site/static/img/map/3d_buildings_3_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,srtm_plugin_name,enable_3d_objects"/>*

![Budynki 3D](@site/static/img/map/3d_buildings_1_ios_new.png) ![Budynki 3D](@site/static/img/map/3d_buildings_highlight_ios.png)

</TabItem>

</Tabs>

Funkcja **Budynki 3D** wyświetla budynki jako objętościowe modele 3D zamiast płaskich kształtów. Budynki są generowane z [danych OpenStreetMap](https://wiki.openstreetmap.org/wiki/Simple_3D_Buildings), wykorzystując informacje o wysokości z tagów takich jak `height` i `building:levels`, jeśli są dostępne.  

W przypadku złożonych konstrukcji OsmAnd używa `building:part` do renderowania poszczególnych części budynku o różnych wysokościach i kształtach.  

Jeśli [dane OpenStreetMap](https://wiki.openstreetmap.org/wiki/Tag:tunnel%3Dbuilding_passage) obejmują przejścia przez budynki mapowane za pomocą tagu `tunnel=building_passage`, OsmAnd renderuje widoczne otwory w modelu budynku 3D, tak aby drogi lub ścieżki piesze przechodzące przez budynek były wyświetlane poprawnie.  

Budynki 3D mogą mieć różne kształty dachów na podstawie [danych OpenStreetMap](https://wiki.openstreetmap.org/wiki/Key:roof:shape). Tag `roof:shape` definiuje geometrię dachu, natomiast `roof:levels` i `roof:height` dostarczają informacji o jego wysokości.

Budynki 3D są pokazywane tylko na wyższych poziomach powiększenia (widok miasta/ulicy), gdzie można wyświetlić poszczególne budynki. Podczas powiększania lub pomniejszania oraz przesuwania mapy budynki 3D pojawiają się i znikają z płynną animacją zanikania. Gdy POI lub wybrana lokalizacja (takiej jak pinezka na mapie lub cel nawigacji) znajduje się wewnątrz budynku, OsmAnd podświetla odpowiadający budynek, aby ułatwić jego identyfikację na mapie.

Użyj głównego przełącznika, aby włączyć lub wyłączyć renderowanie 3D budynków. Po włączeniu ustawienie wyświetla również bieżący [Poziom szczegółowości](#performance) (Niski lub Wysoki) pod głównym przełącznikiem (*tylko Android*). Aby zobaczyć budynki w 3D, przechyl mapę, umieszczając dwa palce na ekranie i przesuwając w górę. W tym widoku budynki mogą częściowo zasłaniać drogi lub etykiety mapy w zależności od ustawienia widoczności.

Na Androidzie ta opcja jest dostępna tylko wtedy, gdy wtyczka Topografia jest włączona.  
Przejdź do: *<Translate android="true" ids="shared_string_menu,plugin_settings,srtm_plugin_name"/>*

Ustawienia budynków 3D są podzielone na dwie grupy, **Wygląd** i **Wydajność**, a po nich następuje osobne ustawienie [**Pozycja słońca**](#sun-position) (*tylko Android*).

### Wygląd {#appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Budynki 3D](@site/static/img/map/3d_buildings_color.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Budynki 3D](@site/static/img/map/3d_buildings_color_ios.png)

</TabItem>

</Tabs>

Elementy sterujące **<Translate android="true" ids="shared_string_appearance"/>** określają, jak budynki 3D wyglądają na mapie. Obejmują one dwa ustawienia: Kolor i Widoczność. 

**<Translate android="true" ids="shared_string_color"/>** pozwala zmienić kolor budynku. Po dotknięciu Koloru OsmAnd otwiera oddzielny ekran podglądu, na którym możesz zobaczyć mapę podczas dostosowywania ustawienia. Ekran podglądu pokazuje żywą mapę, dzięki czemu możesz natychmiast zobaczyć, jak wybrany kolor wpływa na budynki.
- **Styl mapy** — używa domyślnego koloru budynku z aktualnie wybranego stylu mapy.
- **Niestandardowy** — pozwala ustawić niestandardowy kolor budynku oddzielnie dla trybu Dzień / Noc.

:::tip Zakup
Personalizacja kolorów budynków 3D to [płatna funkcja](../purchases/index.md).  
:::

Jeśli niestandardowe kolory nie zostały zakupione, zobaczysz stan pusty z krótkim opisem i przyciskiem Pobierz. Jeśli opcja Niestandardowy jest dostępna, możesz przełączać między Dniem i Nocą, wybrać kolor z palety (lub otworzyć Wszystkie kolory), a następnie dotknąć Zastosuj.

**<Translate android="true" ids="gpx_visibility_txt"/>** kontroluje przezroczystość (przezroczystość) budynków 3D. Użyj suwaka, aby ustawić widoczność jako procent. Suwak pozwala na wartości od 10% do 100%, z domyślnym 50%. Niższe wartości sprawiają, że budynki są bardziej przezroczyste i pomagają w czytelności dróg/etykiet. Wyższe wartości sprawiają, że budynki wyglądają bardziej solidnie i wizualnie dominują. Dotknięcie Widoczności otwiera również oddzielny ekran podglądu z suwakiem.

Na ekranach podglądu (Kolor / Widoczność) możesz użyć Resetuj do domyślnych z paska aplikacji, aby przywrócić wartość domyślną.

### Wydajność {#performance}

Elementy sterujące **<Translate android="true" ids="performance"/>** określają, jak renderowane są budynki 3D. Obejmują one trzy ustawienia: Poziom szczegółowości, Odległość widoku i Cienie.

**<Translate android="true" ids="level_of_details"/>** określa złożoność geometrii budynku 3D:
- Niski (domyślny) — prostsza geometria.
- Wysoki — bardziej szczegółowa geometria. Animacja zanikania dla budynków 3D jest dostępna tylko przy tym ustawieniu.

**<Translate android="true" ids="view_distance"/>** kontroluje, jak daleko od kamery renderowane są budynki 3D:
- Blisko (domyślny) — renderuje budynki bliżej Ciebie.
- Daleko — renderuje budynki z większej odległości.

**<Translate android="true" ids="cast_shadows"/>** (*tylko Android*) kontroluje cienie słoneczne na mapie:
- Wyłączone (domyślnie) — budynki są rysowane bez cieni.
- Włączone — budynki rzucają cienie na ziemię i na ściany sąsiednich budynków w kierunku ustawionym w [<Translate android="true" ids="map_widget_sun_position"/>](#sun-position). Gdy [Rzeźba 3D](#3d-relief) jest włączona, teren również rzuca cienie. Ciemność cieni budynków zależy od [Widoczności](#appearance) budynków 3D.

Wszystkie trzy opcje wydajności używają dwupozycyjnego przełącznika bezpośrednio na ekranie ustawień budynków 3D. Cienie są ustawiane osobno dla każdego profilu i są dostępne tylko w silniku renderowania [Wersja 2 (OpenGL)](#rendering-engine-android).

**Uwaga:** Używanie *Wysokiego szczegółu* i *Dalekiej odległości widoku* poprawia wygląd wizualny, ale może wpłynąć na wydajność i zwiększyć zużycie baterii.


### Pozycja słońca {#sun-position}

<InfoAndroidOnly />

![Słońce](@site/static/img/map/sun_setting.webp) ![Cienie słońca](@site/static/img/map/sun_shadows.webp)

Ustawienie **<Translate android="true" ids="map_widget_sun_position"/>** określa kierunek światła dla cieni budynków oraz dla Cieni terenu Rzeźby 3D. Możesz je otworzyć z ekranu budynków 3D i z ekranu Rzeźby 3D. Wiersz pokazuje bieżący kierunek słońca, a dotknięcie go otwiera panel podglądu z trzema trybami:

- **<Translate android="true" ids="sun_light_live"/>** — używa rzeczywistego położenia słońca nad środkiem mapy w bieżącym czasie. Azymut i Wysokość są pokazane informacyjnie.
- **<Translate android="true" ids="shared_string_date"/>** — używa rzeczywistego położenia słońca nad środkiem mapy w wybranej dacie i godzinie. Czas jest ustawiany w strefie czasowej Twojego urządzenia.
- **<Translate android="true" ids="shared_string_manual"/>** — pozwala ustawić kierunek światła za pomocą dwóch suwaków:
    - *<Translate android="true" ids="shared_string_azimuth"/>* — kontroluje poziomy kierunek źródła światła (kierunek słońca według kompasu).
    - *<Translate android="true" ids="altitude"/>* — kontroluje wysokość słońca nad horyzontem.

Zmiany są natychmiast widoczne na mapie. Dotknij Zastosuj, aby potwierdzić wybraną pozycję słońca. Resetuj do domyślnych przełącza na tryb Ręczny z azymutem 315° i wysokością 45°.

**Uwaga:** Pozycja słońca jest dostępna tylko w silniku renderowania [Wersja 2 (OpenGL)](#rendering-engine-android).


## Rzeźba 3D {#3d-relief}

:::info Funkcja Pro
Rzeźba 3D to płatna funkcja [**OsmAnd Pro**](../purchases/index.md) <ProFeature />.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,relief_3d"/>*

![Rzeźba 3D](@site/static/img/map/configure_map_topography_andr_new.webp) ![Rzeźba 3D](@site/static/img/plugins/contour-lines/3drelief_screen_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,srtm_plugin_name,shared_string_terrain,shared_string_relief_3d"/>*

![Rzeźba 3D](@site/static/img/plugins/contour-lines/3drelief_switch_ios.png)

</TabItem>

</Tabs>  

Funkcja Rzeźba 3D tworzy wypukłą rzeźbę i zapewnia trójwymiarową reprezentację krajobrazu. Rzeźba 3D działa w trybie offline i może być używana z [mapami wektorowymi OsmAnd](../map/vector-maps.md) lub dowolnymi [mapami rastrowymi](../map/raster-maps.md#layers) jako [Źródło mapy](../map/raster-maps.md#main) lub jako [Podkład/Nakładka](../map/raster-maps.md#overlay).

W systemie Android Rzeźba 3D ma własny ekran ustawień z głównym przełącznikiem, [<Translate android="true" ids="vertical_exaggeration"/>](#vertical-exaggeration), [<Translate android="true" ids="terrain_shadows"/>](#terrain-shadows-android) i [<Translate android="true" ids="map_widget_sun_position"/>](#sun-position). Pozycja Rzeźba 3D w menu Skonfiguruj mapę pokazuje, czy Rzeźba 3D jest włączona, oraz bieżącą intensywność Cieni terenu. Rzeźbę 3D możesz też otworzyć z ekranu Teren.

***Jak wyświetlić Rzeźbę 3D na mapie.***

- Zakup subskrypcję **OsmAnd Pro** dla [iOS](../purchases/ios.md#pro-features) lub [Androida](../purchases/android.md#pro-features).

- Przejdź do [*<Translate Android="true" ids="shared_string_menu,configure_map"/>*](../map/configure-map-menu.md):
    - **Android**: przewiń do sekcji *<Translate android="true" ids="srtm_plugin_name"/> → <Translate android="true" ids="relief_3d"/>*.
    - **iOS**: przewiń do sekcji *<Translate ios="true" ids="srtm_plugin_name"/> → <Translate ios="true" ids="shared_string_terrain,shared_string_relief_3d"/>*.

- Pobierz [Mapę terenu (3D)](#3d-relief-maps) dla regionów, jeśli jest to konieczne.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

| Warstwa mapy wektorowej | Warstwa mapy rastrowej |
| ------ | ------- |
| ![Rzeźba 3D](@site/static/img/plugins/contour-lines/3drelief_button_android_1.png) | ![Rzeźba 3D](@site/static/img/plugins/contour-lines/3drelief_button_android_2.png) |

</TabItem>  

<TabItem value="ios" label="iOS">

| Warstwa mapy wektorowej | Warstwa mapy rastrowej |
| ------ | ------- |
| ![Rzeźba 3D](@site/static/img/plugins/contour-lines/3drelief_button_ios_1.png)  | ![Rzeźba 3D](@site/static/img/plugins/contour-lines/3drelief_button_ios_2.png) |

</TabItem>

</Tabs>

### Przewyższenie pionowe {#vertical-exaggeration}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,relief_3d"/> → Przewyższenie pionowe*

![Przewyższenie pionowe Android](@site/static/img/plugins/contour-lines/vertical_exag_and.png)

</TabItem>  

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map,srtm_plugin_name,shared_string_terrain,shared_string_relief_3d"/> → Przewyższenie pionowe*

![Przewyższenie pionowe iOS](@site/static/img/plugins/contour-lines/vertical_exag.png)

</TabItem>

</Tabs>

*Przewyższenie pionowe* to specjalny współczynnik dla *rzeźby 3D*. Można zmieniać skalę (*Przewyższenie pionowe*) od x1 do x3. Funkcja ta pozwala na oglądanie gładszych konturów terenu ze zwiększoną szczegółowością.

### Cienie terenu (Android) {#terrain-shadows-android}

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,relief_3d,terrain_shadows"/>*

![Cienie terenu Android](@site/static/img/plugins/contour-lines/terrain_shadows_andr.webp)

**<Translate android="true" ids="terrain_shadows"/>** cieniują rzeźbę 3D w czasie rzeczywistym, na podstawie geometrii terenu i [Pozycji słońca](#sun-position). Są rysowane zawsze, gdy Rzeźba 3D jest włączona.

Dotknij *Cienie terenu*, aby otworzyć panel podglądu, ustaw intensywność od 10% do 100% (domyślnie 40%) i dotknij Zastosuj. Intensywność jest ustawiana osobno dla każdego profilu.

**Uwaga:** Gdy Teren pokazuje Cieniowanie wzgórz, Cienie terenu są wyłączone, ponieważ Cieniowanie wzgórz już cieniuje rzeźbę.


### Cieniowanie wzgórz i Rzeźba 3D {#hillshade-and-3d-relief}

| Cieniowanie wzgórz | Rzeźba 3D |
|--------|---------|
| ![Warstwy terenu](@site/static/img/plugins/online-maps/hillshade_3d_relief_1.png) | ![Warstwy terenu](@site/static/img/plugins/online-maps/hillshade_3d_relief_2.png) |

**Cieniowanie wzgórz** to typ mapy, który wyświetla teren za pomocą cieni, tworząc wizualną reprezentację nachylenia i kształtu powierzchni ziemi.  
**Rzeźba 3D** to funkcja, która dodaje do mapy efekty trójwymiarowe.  

Jeśli **wyłączysz** *Cieniowanie wzgórz* i **włączysz** *Rzeźbę 3D*, cienie rzeźby będą nadal widoczne, ponieważ *Cieniowanie wzgórz* i *Rzeźba 3D* to dwa różne sposoby wizualizacji mapy. *Cieniowanie wzgórz* tworzy cienie na podstawie terenu i dodaje je do mapy, podczas gdy *Rzeźba 3D* modeluje elementy 3D, aby pokazać głębię i kształt terenu, a cienie są częścią wizualizacji. Funkcje te mogą działać równolegle, a wyłączenie *Cieniowania wzgórz* nie wpływa na sposób wyświetlania efektów 3D. W systemie Android te cienie rzeźby to [Cienie terenu](#terrain-shadows-android), które są wyłączone, gdy Teren pokazuje Cieniowanie wzgórz.  

Gdy **Cieniowanie wzgórz** jest **włączone**, obraz z cieniami rzeźby wydaje się bardziej szczegółowy, ciemniejszy i bardziej schodkowy niż obraz *Rzeźby 3D*. Wyjaśnieniem jest to, że *Cieniowanie wzgórz* podkreśla gradienty i kontrasty terenu, tworząc ostrzejszy i bardziej szczegółowy obraz. Funkcja *Rzeźba 3D* nadaje mapie bardziej płynny i wygładzony wygląd, łagodząc teren i potencjalnie zmniejszając widoczność niektórych drobniejszych szczegółów.


## Łączenie typów warstw {#combine-layer-types}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Linie konturowe połączone z Cieniowaniem wzgórz](@site/static/img/plugins/contour-lines/4_hillshade_n_contour.png) ![Linie konturowe połączone z Nachyleniem](@site/static/img/plugins/contour-lines/5_slope_n_contour.png)

</TabItem>  

<TabItem value="ios" label="iOS">

![Linie konturowe połączone z Cieniowaniem wzgórz w iOS](@site/static/img/plugins/contour-lines/ios_hillshade_n_cont_lines1.png) ![Linie konturowe połączone z Nachyleniem w iOS](@site/static/img/plugins/contour-lines/ios_slope_n_cont_lines1.png)

</TabItem>

</Tabs>

OsmAnd pozwala na łączenie wielu typów warstw mapy w celu uzyskania bardziej wizualnego wyświetlania.

- Połączenie **Linii konturowych** i **Cieniowania wzgórz** jest optymalne do wizualnej i numerycznej oceny stromości zboczy górskich.
- Połączenie warstw **Linii konturowych** i **Nachylenia** jest najlepsze do oceny stromości zboczy i znajdowania punktów o tej samej wysokości.
- Połączenie warstw **Rzeźby 3D** i **Cieniowania wzgórz** pozwala uzyskać bardziej realistyczną i wizualną reprezentację terenu, rzeźby i szczegółów krajobrazu. To połączenie jest szczególnie odpowiednie dla terenów górzystych i pagórkowatych.


## Powiązane artykuły {#related-articles}

- [Interakcja z mapą](../../user/map/interact-with-map.md)
- [Ustawienia globalne](../../user/personal/global-settings.md)
- [Mapy wektorowe (Style mapy)](../../user/map/vector-maps.md)

### Częste problemy i rozwiązania {#common-issues-and-solutions}

<!-- Troubleshooting Steps-->

1. Jak przywrócić zakup wtyczki Topografia (dawniej Linie konturowe). [(sprawdź)](../troubleshooting/purchases_payments.md#how-to-restore-the-topography-formerly-contour-lines-plugin-purchase).
2. Linie konturowe, dane o wysokości lub rzeźba 3D nie są wyświetlane. [(sprawdź)](../troubleshooting/maps-data#contour-lines-elevation-data-or-3d-relief-are-not-displayed)
3. Mapa automatycznie przełącza w tryb 3D podczas nawigacji:  
    - Upewnij się, że przycisk **Tryb 3D** jest wyłączony w **Menu → Konfiguruj ekran → Przycuki → Przycuki domyślne**.  
    - Sprawdź, czy w **Menu → Skonfiguruj mapę → Topografia** są włączone jakiekolwiek funkcje Terenu, które mogą wywoływać efekt 3D.