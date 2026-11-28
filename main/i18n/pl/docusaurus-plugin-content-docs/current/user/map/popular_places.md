---
source-hash: ff258064d779b26129f3ed54a6c4982b439d96449a0d7c6d702aefdfb1ea57ae
sidebar_position: 8
title: Popularne miejsca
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

:::tip Zakup
Funkcja **Popularne miejsca** to [funkcja płatna](../purchases/index.md).  
:::

Funkcja **Popularne miejsca** w OsmAnd podświetla godne uwagi punkty orientacyjne i atrakcje, wykorzystując otwarte dane strukturalne z [Wikidata](https://www.wikidata.org) i [Wikipedii](https://www.wikipedia.org/). Pomaga użytkownikom odkrywać znane miejsca dzięki wielojęzycznym opisom i zdjęciom.

Każde miejsce uwzględnione w tej funkcji jest powiązane z **identyfikatorem Wikidata**, co umożliwia OsmAnd wyświetlanie zweryfikowanych nazw, podglądów obrazów i linków do artykułów w Wikipedii. To narzędzie **nie** pokazuje wszystkich punktów OpenStreetMap (OSM). Jest ograniczone do POI z odniesieniami do Wikidata.

Obecnie wyselekcjonowana baza danych zawiera około **50 000 do 150 000 najwyżej ocenianych miejsc** na całym świecie, wybranych spośród ponad **1 miliona** obiektów Wikidata + OSM.

:::note
*To pierwsza wersja funkcji Popularne miejsca. Opinie są mile widziane na [GitHub](https://github.com/osmandapp/OsmAnd)*.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Popularne miejsca](@site/static/img/map/popular_places/popular_places.png) ![Popularne miejsca](@site/static/img/map/popular_places/popular_places_1.png)

</TabItem>

</Tabs>


## Źródła danych {#data-sources}

**Popularne miejsca** opierają się na ustrukturyzowanych treściach z [Wikidata](https://www.wikidata.org) i [Wikipedii](https://www.wikipedia.org/).

Wyświetlane są tylko POI z połączonym **identyfikatorem Wikidata**. Te identyfikatory łączą obiekty na mapie ze zweryfikowanymi nazwami, opisami i obrazami.

Możesz wyświetlić link do Wikidata bezpośrednio w [Menu kontekstowym mapy](../map/map-context-menu.md). Dotknięcie tagu Wikidata otwiera pełną stronę obiektu w witrynie Wikidata.

Obrazy i inne treści oparte na Wikidata w Popularnych miejscach są odświeżane według harmonizmu i mogą nie pojawić się natychmiast po zmianach w Wikidata lub Wikimedia Commons. Aktualna częstotliwość odświeżania: dwa razy w miesiącu — **10.** i **20.** dnia.

Dowiedz się, jak znaleźć identyfikator Wikidata: [Wikipedia: Finding a Wikidata ID](https://en.wikipedia.org/wiki/Wikipedia:Finding_a_Wikidata_ID)


## Jak używać {#how-to-use}

Funkcja **Popularne miejsca** obejmuje zarówno wyselekcjonowaną listę pobliskich punktów orientacyjnych, jak i warstwę POI opartych na Wikipedii na mapie.

Istnieją dwa główne sposoby dostępu do tej funkcji:

- **Wersja bezpłatna**  
  Dostęp przez [Wyszukiwanie](#explore-in-search) w celu przeglądania pobliskich miejsc w widoku listy.  
  *<Translate android="true" ids="android_button_seq"/> only*. Przejdź do: *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>*
  
  Ta lista Eksploruj pokazuje miejsca z Wikipedii/Wikidata uszeregowane według popularności w pobliżu i działa online. Wyświetla do 50 miejsc. Ponieważ wyniki Eksploruj/Wikipedia są uszeregowane według ocen, kolejność w tych wynikach może różnić się od zwykłego wyszukiwania POI.

- **Wersje płatne** *(Maps+ i OsmAnd Pro)*  
  Włącz nakładkę wizualną w [Konfiguracji mapy](#enable-layer).  
  *<Translate android="true" ids="android_button_seq"/> & iOS*. Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*  

  W tym trybie popularne POI pojawiają się bezpośrednio na mapie z miniaturkami podglądu i treściami z Wikipedii.

  Możesz przełączać się między źródłami Wikipedii **online** i **offline** w ustawieniach nakładki. Dowiedz się więcej w sekcji [Włącz warstwę](#enable-layer).


## Eksploruj w wyszukiwaniu {#explore-in-search}

<InfoAndroidOnly/>

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>*

![Tryb Odkrywaj](@site/static/img/map/popular_places/popular_places_search.webp) ![Tryb Odkrywaj](@site/static/img/map/popular_places/popular_places_search_2.webp)

</TabItem>

</Tabs>

Sekcja **<Translate android="true" ids="popular_places_nearby"/>** wyświetla przewijaną listę najwyżej ocenianych punktów orientacyjnych w pobliżu Twojej bieżącej lokalizacji. Każdy element zawiera:

- Nazwa miejsca.
- Krótki opis.
- Tag kategorii POI.
- Odległość i kierunek.
- Miniatura obrazu (jeśli dostępna).

Dotknij **Pokaż wszystko**, aby wyświetlić pełną listę, lub **Pokaż na mapie**, aby wyświetlić wszystkie wymienione POI na mapie.

Dotknięcie dowolnego miejsca otwiera [menu kontekstowe POI](./map-context-menu.md), w którym można przeglądać zdjęcia i uzyskiwać dostęp do powiązanych [treści z Wikipedii](../plugins/wikipedia.md).

:::tip
Tryb eksploracji oparty na wyszukiwaniu działa **tylko online** w wersji bezpłatnej.  
Aby korzystać z niego **offline**, potrzebujesz subskrypcji [Maps+ lub OsmAnd Pro](../purchases/android.md) oraz pobranych [map Wikipedii](../plugins/wikipedia.md).
:::


## Włącz warstwę {#enable-layer}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*

![Menu popularnych miejsc](@site/static/img/map/popular_places/popular_places_menu.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,configure_map"/> → Popularne miejsca (Wikipedia)*

![Menu popularnych miejsc](@site/static/img/map/popular_places/popular_places_menu_ios.png)

</TabItem>

</Tabs>

Funkcja **Popularne miejsca (Wikipedia)** jest dostępna w menu [Konfiguracja mapy](./configure-map-menu.md). Aby wyświetlać popularne miejsca bezpośrednio na mapie, włącz warstwę POI z danymi z Wikipedii, używając obrazów z Wikidata.

Przed użyciem tej funkcji:

- Upewnij się, że [wtyczka Wikipedia](../plugins/wikipedia.md) jest włączona.
- Pobierz dane Wikipedii dla swojego regionu, jeśli chcesz korzystać z nich w trybie offline.

### Opcje warstwy {#layer-options}

Po włączeniu dostępne stają się następujące opcje:

- **<Translate android="true" ids="poi_osmwiki"/>** – Włącz/wyłącz POI z Wikipedii na mapie.

- **Źródło POI** – Przełączaj między:
  - tryb *Tylko offline* — używa pobranych danych mapy Wikipedii dla Twojego regionu. 
  - tryb *Tylko online* — ładuje miejsca i podglądy obrazów online. Wyniki online mogą zależeć od ustawień wybranego języka.

- **<Translate android="true" ids="shared_string_language"/>** – Wybierz język opisów z Wikipedii.

- **<Translate android="true" ids="show_image_previews"/>** – Pokaż miniatury obrazów z Wikidata obok POI. Jeśli podglądy obrazów są wyłączone, Popularne miejsca są wyświetlane z ikonami zamiast miniaturek na mapie. Podglądy obrazów używają obrazów powiązanych z Wikidata/Wikipedia: w trybie *Tylko offline* podglądy zależą od pobranych danych Wikipedii, podczas gdy w trybie *Tylko online* podglądy są pobierane online.

Dotknięcie POI na mapie otwiera [menu kontekstowe POI](./map-context-menu.md), w którym można przeglądać [zdjęcia online](#online-photos) i uzyskiwać dostęp do powiązanych [artykułów z Wikipedii](../plugins/wikipedia.md).


## Zdjęcia online {#online-photos}

*<Translate android="true" ids="help_article_map_map_context_menu_name,online_photos"/>*

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu kontekstowe zdjęć online Android](@site/static/img/map/popular_places/online_photos_android.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu kontekstowe zdjęć online iOS](@site/static/img/map/popular_places/online_photos_ios.png)

</TabItem>

</Tabs>

Jest to sekcja w [menu kontekstowym POI](./map-context-menu.md), która wyświetla podgląd zdjęcia wybranego popularnego miejsca (Wikipedia) oraz zdjęcia powiązane z POI w OpenStreetMap. Zdjęcie z tagu [`mapillary`](https://wiki.openstreetmap.org/wiki/Key:mapillary) POI jest wyświetlane jako pierwsze, nawet gdy [wtyczka Mapillary](../plugins/mapillary.md) jest wyłączona. W systemie Android zdjęcia z tagu [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax) są wyświetlane jako następne, więc kolejność jest taka: Mapillary, Panoramax, Wikimedia. Możesz przewijać w poziomie, aby przeglądać dostępne zdjęcia, lub dotknąć dowolnego obrazu, aby otworzyć go w [trybie pełnoekranowym](#gallery).

Obrazy przeglądane online są automatycznie buforowane dla dostępu offline. Buforowane zdjęcia wyświetlają mały znacznik offline w rogu. Siatka podglądu dostosowuje się do rozmiaru ekranu na iPadOS i macOS, zapewniając wygodne rozmieszczenie obrazów na większych wyświetlaczach. OsmAnd unika również wyzwalania powtarzających się żądań sieciowych po zamknięciu sekcji Zdjęcia online oraz anuluje poprzednie żądania podczas szybkiego przełączania między różnymi POI.

### Galeria {#gallery}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu galerii – Android](@site/static/img/map/gallery_menu_android.png)
![Menu galerii – Android](@site/static/img/map/gallery_menu_android_1_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu galerii – iOS](@site/static/img/map/gallery_menu_ios.png)
![Menu galerii – iOS](@site/static/img/map/gallery_menu_ios_1.png)

</TabItem>

</Tabs>

**Menu Galerii** może wyświetlić do **100 obrazów** związanych z wybranym punktem POI. Aby wyświetlić te obrazy, dotknij **Pokaż wszystko** (Android) / **Zobacz wszystko** (iOS). Możesz przesuwać palcem po wszystkich dostępnych zdjęciach. Krótkie dotknięcie zdjęcia otwiera szczegółowy widok pokazujący: *Opis (do dwóch linii, tylko Android)*, *Nazwa*, *Data dodania*, *Autor*, *Licencja*.

Na iOS, iPadOS i macOS możesz nawigować po zdjęciach za pomocą klawiszy klawiatury (←/→ do poruszania się między obrazami, Enter/Spacja do otwierania).

Możesz także wykonać następujące czynności na każdym zdjęciu:

- **Udostępnij**  
  Udostępnij wybrane zdjęcie za pomocą dowolnej kompatybilnej aplikacji zainstalowanej na urządzeniu (np. komunikatora, e-maila lub mediów społecznościowych). Udostępniona treść zawiera obraz i link do jego źródła (jeśli jest dostępny).

- **Szczegóły**  
  Otwórz szczegółowy widok pokazujący metadane obrazu, w tym: *Opis (pełny tekst)*, *Nazwa*, *Data dodania*, *Autor*, *Licencja*, *Źródło* i *Link bezpośredni*. Na Androidzie zdjęcia z Mapillary pokazują *Autor*, *Dodano* (data wykonania), *Źródło*, *Licencja* oraz *Link* do strony zdjęcia w serwisie [Mapillary](https://www.mapillary.com/).

  **Uwaga:** Język opisu zależy od języka wyświetlania aplikacji. Jeśli opis w wybranym języku nie jest dostępny, OsmAnd pokazuje wersję angielską lub pierwszą dostępną tłumaczenie.

- **Otwórz w przeglądarce**  
  Uruchom stronę źródłową obrazu (zwykle na [Wikimedia Commons](https://commons.wikimedia.org/) lub stronę przeglądarki zdjęć w przypadku zdjęć z Mapillary) w domyślnej przeglądarce. Pozwala to na wyświetlenie pełnego obrazu, informacji o licencji i powiązanych treści.

- **Pobierz**  
  Zapisz obraz w pamięci urządzenia. Pobrany obraz można znaleźć w domyślnym folderze Pobrane na urządzeniu i uzyskać do niego dostęp w trybie offline.

**Uwaga:** Pobieranie zapisuje obraz w pamięci urządzenia na stałe do użytku offline, podczas gdy buforowane zdjęcia są przechowywane automatycznie i dostępne offline tylko w aplikacji.


## Powiązane artykuły {#related-articles}

- [Menu kontekstowe mapy](./map-context-menu.md)
- [Konfiguracja mapy](./configure-map-menu.md)
- [Wyszukiwanie POI](../search/search-poi.md)
- [Wtyczka Wikipedia](../plugins/wikipedia.md)