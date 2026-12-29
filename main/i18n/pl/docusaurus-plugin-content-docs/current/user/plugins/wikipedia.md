---
source-hash: 15d49bb0a51bde6a96859143a096fc9ae43659fa8e1fada3dc9753b8a8f92c70
sidebar_position: 20
title:  Wikipedia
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



## Przegląd {#overview}

:::info Płatna funkcja
Wtyczka Wikipedia jest [płatną funkcją](../purchases/index.md) aplikacji OsmAnd.  
:::

Posiadanie Wikipedii podczas podróży pomaga dowiedzieć się więcej o odwiedzanych miejscach. Jest ona dostępna w trybie offline i pokazuje Popularne Miejsca (Android) / artykuły z Wikipedii (iOS) związane z punktami zainteresowania bezpośrednio na mapie.  

Wtyczka Wikipedia to oddzielna funkcja, którą można włączać i wyłączać w zależności od potrzeb. Po włączeniu umożliwia przesyłanie danych Wikipedii [pobranych](../personal/maps-resources#downloads-menu) dla każdego regionu geograficznego. Mapa zawiera dwa rodzaje załadowanej wiedzy z Wikipedii: krótkie informacje i pełny artykuł.  


Krótkie informacje są dostarczane przez punkty POI Wikipedii (skrót od "[punkt zainteresowania](../map/point-layers-on-map.md)"). Jeśli opcja Wikipedia jest włączona w menu, na mapie pojawia się punkt POI Wikipedii. Po dotknięciu punktu zainteresowania rozwija się on, aby dostarczyć krótkich informacji z Wikipedii, a także możliwość otwarcia pełnego artykułu. Punkt POI Wikipedii, jak również powiązane artykuły, są dostępne w trybie offline. Można je czytać w razie potrzeby, przełączać języki i wyszukiwać inne informacje w Wikipedii.  


[Wikipedia](https://en.wikipedia.org/wiki/Wikipedia) to darmowa, wielojęzyczna, otwarta encyklopedia internetowa tworzona i utrzymywana przez społeczność redaktorów-wolontariuszy przy użyciu systemu edycji opartego na wiki.  

&nbsp;  
![Wikipedia](@site/static/img/map/map-wikipedia.png)


## Wymagane parametry konfiguracyjne {#required-setup-parameters}

Aby wyświetlić dane Wikipedii na mapie, należy dokonać następujących ustawień:

1. [Kup](../plugins/index.md#purchase) i [Włącz](../plugins/index.md#enable--disable) wtyczkę Wikipedia w sekcji Wtyczki w *Menu głównym*.
2. Pobierz [pakiety Wikipedii](#download-wikipedia-packages) dla wymaganych regionów.  
3. Wyświetl [punkty POI Wikipedii](#display-wikipedia-on-the-map) na mapie dla wymaganego profilu.  
4. Skonfiguruj preferowane [języki](#set-preferred-language) do czytania artykułów.


## Pobieranie pakietów Wikipedii {#download-wikipedia-packages}

Dane Wikipedii są dostępne dla każdego regionu geograficznego. Jeśli są one załadowane dla jednego regionu, a nie załadowane dla innego, w pierwszym przypadku można pracować z informacjami z Wikipedii podczas przeglądania regionu na mapie, a w drugim przypadku region nie będzie miał żadnych informacji z Wikipedii. Po załadowaniu dane Wikipedii stają się dostępne ogólnie, a także w trybie offline.

Aby pobrać dane Wikipedii dla regionu, przejdź do [dostępnych pakietów do pobrania w *Menu głównym*](../start-with/download-maps.md#downloading-maps), znajdź potrzebny region i otwórz go. Dane Wikipedii będą znajdować się wśród innych pakietów.

Możesz otworzyć dane Wikipedii do pobrania według regionu w następujący sposób:

1. **Android**. Przejdź do: *<Translate android="true" ids="shared_string_menu,maps_and_resources,regions"/>*
2. **iOS**. Przejdź do: *<Translate ios="true" ids="shared_string_menu,res_mapsres,res_worldwide"/>*
3. Wybierz wymagany region. Po otwarciu regionu dane Wikipedii będą znajdować się wśród innych pakietów.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Aby zobaczyć, jakie dane zostały już pobrane, przejdź do *<Translate android="true" ids="shared_string_menu,download_tab_local,download_wikipedia_maps"/>*  

![Pobieranie Wikipedii w systemie Android](@site/static/img/plugins/wikipedia/download_wikipedia_android2.png)

</TabItem>

<TabItem value="ios" label="iOS">

Aby zobaczyć, jakie dane zostały już pobrane, przejdź do *<Translate ios="true" ids="shared_string_menu,res_mapsres,download_tab_local"/>*  

![Pobieranie Wikipedii w systemie iOS](@site/static/img/plugins/wikipedia/download_wikipedia_ios2.png)

</TabItem>

</Tabs>


## Wyświetlanie Wikipedii na mapie {#display-wikipedia-on-the-map}

Ładując dane Wikipedii dla wymaganych regionów, można kontrolować widoczność tych danych na mapie. Widoczność jest kontrolowana przez [Popularne miejsca (Wikipedia)](../map/point-layers-on-map.md#-wikipedia) **dla Androida** / [Punkty POI Wikipedii](../map/point-layers-on-map.md#-wikipedia) **dla iOS**, które mogą być pokazywane lub ukrywane dla wszystkich załadowanych regionów przez określony [profil](../personal/profiles.md), na przykład profil do jazdy samochodem, profil do jazdy na rowerze, inny profil do pokazywania transportu publicznego i inne.  

Aby pokazać lub ukryć punkty POI Wikipedii, najpierw wybierz profil, a następnie włącz/wyłącz opcję **Wikipedia**.

Aby pokazać/ukryć punkty POI Wikipedii, wykonaj następujące czynności:

1. Przejdź do: 

   **<Translate android="true" ids="android_button_seq"/>**: [*<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*](../map/popular_places.md#overview) 

   **<Translate ios="true" ids="ios_button_seq"/>**: *<Translate ios="true" ids="shared_string_menu,configure_map,download_wikipedia_maps"/>*

2. Wybierz profil i poszukaj sekcji *<Translate android="true" ids="shared_string_show"/>*/*<Translate ios="true" ids="shared_string_show_on_map"/>* w menu.  
3. Włącz opcję *<Translate android="true" ids="poi_osmwiki"/>* **dla Androida** / *<Translate ios="true" ids="download_wikipedia_maps"/>* **dla iOS**.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Punkty POI Wikipedii w systemie Android](@site/static/img/map/map-wikipedia-on-map.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Punkt POI Wikipedii w systemie iOS](@site/static/img/map/map-wikipedia-on-map_ios.png)

</TabItem>

</Tabs>


## Wyszukiwanie w Wikipedii {#search-wikipedia}

Po załadowaniu danych Wikipedii, niezależnie od trybu widoczności [punktów POI Wikipedii](../map/point-layers-on-map.md#-wikipedia) na mapie, możliwe jest [wyszukiwanie](../search/search-poi.md) dowolnych informacji z Wikipedii.

Po dotknięciu przycisku Wyszukaj pojawia się dodatkowy panel umożliwiający [wyszukiwanie](../search/index.md) w całym tekście i/lub w określonej kategorii. W pierwszym przypadku wyniki wyszukiwania pokażą punkty POI Wikipedii z odpowiednimi artykułami z Wikipedii wśród innych rodzajów informacji. W przypadku [wyszukiwania w kategorii Wikipedii](../search/search-poi.md#poi-search-by-categories), wyniki wyszukiwania pokażą tylko informacje z Wikipedii, posortowane według najbliższej lokalizacji do obszaru mapy, który jest aktualnie wyświetlany na ekranie.  

- W wersji na **Androida** można otworzyć [Wyszukiwanie](../search/index.md), dotykając *ikony Wyszukaj* w lewym górnym rogu ekranu i/lub dotykając *opcji Wyszukaj* w menu.
- W wersji na **iOS**, aby otworzyć [Wyszukiwanie](../search/index.md), ikona Wyszukaj znajduje się w lewym górnym rogu ekranu.
- Aby wyszukać według [kategorii](../search/search-poi.md#poi-search-by-categories) Wikipedii, wybierz: *<Translate android="true" ids="map_widget_search,search_categories,shared_string_wikipedia"/>*

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Kategoria Wikipedii w systemie Android](@site/static/img/map/map-wikipedia-search-on-map.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Kategoria Wikipedii w systemie iOS](@site/static/img/map/map-wikipedia-search-on-map_ios.png)

</TabItem>

</Tabs>

- W razie potrzeby dotknij opcji **Pokaż Wikipedię na mapie** u góry panelu wyszukiwania, a wyniki wyszukiwania z kategorii Wikipedii pojawią się na mapie.  


## Artykuł z Wikipedii {#wikipedia-article}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Aby otworzyć artykuł z Wikipedii:

1. Włącz [warstwę punktów POI Wikipedii](../map/point-layers-on-map.md#-wikipedia) dla określonego profilu.
2. Dotknij punktu POI na mapie.
3. W [menu kontekstowym](../map/map-context-menu.md) punktu POI dotknij [Szczegóły](../map/map-context-menu.md#details) (lub po prostu przeciągnij *menu kontekstowe* w górę), aby wyświetlić streszczenie wybranego [artykułu z Wikipedii](../map/map-context-menu.md#article-description).
4. Użyj przycisku *Czytaj pełny artykuł*, aby otworzyć pełną wersję artykułu z Wikipedii.
5. Jeśli dane Wikipedii nie zostały pobrane, pojawia się przycisk *Czytaj w Wikipedii*.
6. Dotknięcie tego przycisku otwiera okno dialogowe z następującymi opcjami: 
- Pobierz Wikipedię i otwórz w przeglądarce (wersja płatna).
- Czytaj Wikipedię w trybie offline i otwórz w przeglądarce (wersja darmowa).

![Francuski punkt POI Wikipedii w języku angielskim](@site/static/img/plugins/wikipedia/wikipedia_article_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

Aby otworzyć artykuł z Wikipedii:

1. Włącz [warstwę punktów POI Wikipedii](../map/point-layers-on-map.md#-wikipedia) dla określonego profilu.
2. Dotknij punktu POI na mapie.
3. W [menu kontekstowym](../map/map-context-menu.md) punktu POI dotknij [Szczegóły](../map/map-context-menu.md#details) (lub po prostu przeciągnij *menu kontekstowe* w górę), aby wyświetlić streszczenie wybranego [artykułu z Wikipedii](../map/map-context-menu.md#article-description).
4. Jeśli dotkniesz tego tekstu, zostaniesz przekierowany do artykułu z Wikipedii w trybie offline.
5. Użyj przycisku *Czytaj artykuł*, aby otworzyć pełną wersję artykułu z Wikipedii.

![Francuski punkt POI Wikipedii w języku angielskim w systemie iOS](@site/static/img/plugins/wikipedia/ios_wiki_language2.png)

</TabItem>

</Tabs>


## Ustawienia Wikipedii {#wikipedia-settings}

Możesz [ustawić język (języki)](#set-preferred-language), w którym wolisz czytać [artykuły](#wikipedia-article), dla każdego [profilu](../personal/profiles.md), skonfigurować [opcje pobierania obrazów](#download-images) oraz zarządzać [pamięcią podręczną obrazów](#image-cache). W systemie iOS opcje pobierania obrazów są ustawiane dla każdego profilu. W systemie Android dotyczą wszystkich profili.

Wszystkie ustawienia Wikipedii są zebrane w ustawieniach wtyczki Wikipedia:

- **Android**. Przejdź do: *<Translate android="true" ids="shared_string_menu,plugins_menu_group,shared_string_wikipedia,shared_string_settings"/>*. Użyj przycisku profilu u góry ekranu, aby wybrać profil, którego ustawienia chcesz zmienić.
- **iOS**. Przejdź do: *<Translate ios="true" ids="shared_string_menu,plugins_menu_group,download_wikipedia_maps"/> → &#x2699;*

### Ustaw preferowany język {#set-preferred-language}

W wersjach aplikacji OsmAnd na **Androida** i **iOS** można ustawić preferowany język (lub języki) wyświetlania artykułów z Wikipedii za pomocą menu *Skonfiguruj mapę*. Jeśli wybierzesz więcej niż jeden język, artykuły *Wikipedii* na mapie będą wyświetlane w dowolnym z nich. Przejdź do:

1. *<Translate android="true" ids="shared_string_menu,configure_map"/>*.
2. Wybierz potrzebny profil i w sekcji *<Translate android="true" ids="shared_string_show"/>* wybierz *<Translate android="true" ids="poi_osmwiki"/>* dla Androida / *<Translate ios="true" ids="download_wikipedia_maps"/>* dla iOS.  
3. Wyłącz opcję *<Translate android="true" ids="shared_string_all_languages"/>*.  
4. Wybierz określony język (języki) na otwartej liście.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ustawianie preferowanego języka w systemie Android](@site/static/img/plugins/wikipedia/and_select_languages_wiki1.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Ustawianie preferowanego języka w systemie iOS](@site/static/img/map/map-wikipedia-language-2-ios.png)

</TabItem>

</Tabs>

:::note
Preferowany język artykułów z Wikipedii można również ustawić w ustawieniach wtyczki Wikipedia:

- **Android**. *<Translate android="true" ids="shared_string_menu,plugins_menu_group,shared_string_wikipedia,shared_string_settings,shared_string_languages"/>*
- **iOS**. *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,plugins_menu_group,download_wikipedia_maps"/>*
- **iOS**. *<Translate ios="true" ids="shared_string_menu,plugins_menu_group,download_wikipedia_maps"/> → &#x2699;*

:::

### Przełączanie języków wewnątrz artykułu {#switch-languages-inside-the-article}

W przypadku, gdy *artykuł z Wikipedii* jest dostępny w różnych językach, można przełączyć język podczas czytania. Po dotknięciu odpowiedniej ikony w prawym górnym rogu ekranu zostaną wyświetlone opcje do wyboru.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Przełączanie języków dla określonego artykułu](@site/static/img/plugins/wikipedia/and_lang_inside_article.png)

</TabItem>  

<TabItem value="ios" label="iOS">

![Przełączanie języków dla określonego artykułu](@site/static/img/plugins/wikipedia/switch_languages_ios_1.png)

</TabItem>

</Tabs>


### Pobieranie obrazów {#download-images}

Możesz wybrać, czy chcesz pobierać obrazy z Wikipedii na swoje urządzenie, czy nie, wewnątrz *artykułu z Wikipedii*:

- **Android**. Otwórz *[Artykuł z Wikipedii](#display-wikipedia-on-the-map) → &#8942; → Opcje*
- **iOS**. Otwórz *[Artykuł z Wikipedii](#display-wikipedia-on-the-map) → Ikona obrazu*

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Przełączanie obrazów](@site/static/img/plugins/wikipedia/images_android.png)

</TabItem>  

<TabItem value="ios" label="iOS">

![Przełączanie obrazów](@site/static/img/plugins/wikipedia/images_menu_ios_2.png)

</TabItem>

</Tabs>

Dostęp do opcji pobierania obrazów można również uzyskać w *ustawieniach wtyczki Wikipedia*:

- **Android**. *<Translate android="true" ids="shared_string_menu,plugins_menu_group,shared_string_wikipedia,shared_string_settings,download_images"/>*
- **iOS**. *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,plugins_menu_group,download_wikipedia_maps,wikivoyage_download_pics"/>*
- **iOS**. *<Translate ios="true" ids="shared_string_menu,plugins_menu_group,download_wikipedia_maps"/> → &#x2699; → <Translate ios="true" ids="wikivoyage_download_pics"/>*

![Przełączanie obrazów](@site/static/img/plugins/wikipedia/images_menu_ios.png)

### Pamięć podręczna obrazów {#image-cache}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Pamięć podręczna obrazów w systemie Android](@site/static/img/plugins/wikipedia/image_cache_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Pamięć podręczna obrazów w systemie iOS](@site/static/img/plugins/wikipedia/image_cache_ios.webp)

</TabItem>

</Tabs>

Ustawienia wtyczki Wikipedia pokazują rozmiar obrazów zapisanych na Twoim urządzeniu. Pamięć podręczna obrazów jest współdzielona z Przewodnikami podróży, więc jej wyczyszczenie usuwa również zapisane obrazy przewodników podróży.

Aby usunąć zapisane obrazy, przejdź do:

- **Android**. *<Translate android="true" ids="shared_string_menu,plugins_menu_group,shared_string_wikipedia,shared_string_settings,images_cache"/>* → *<Translate android="true" ids="shared_string_clear"/>*
- **iOS**. *<Translate ios="true" ids="shared_string_menu,plugins_menu_group,download_wikipedia_maps"/> → &#x2699; → <Translate ios="true" ids="wikivoyage_download_pics,remove_cache"/>*


## Powiązane artykuły {#related-articles}

- [Interakcja z mapą](../../user/map/interact-with-map.md)
- [Ustawienia globalne](../../user/personal/global-settings.md)
- [Mapy wektorowe (Style map)](../../user/map/vector-maps.md)