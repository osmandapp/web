---
source-hash: 0777f7978057e45db06348c7727c8588a1deffed11152e596787dc4b192770c9
sidebar_position: 13.5
title:  Panoramax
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

<InfoAndroidOnly />

## Przegląd {#overview}

Wtyczka Panoramax wyświetla zdjęcia z poziomu ulicy z serwisu [Panoramax](https://panoramax.xyz/) jako warstwę na mapie OsmAnd. Panoramax to sfederowana platforma, na której autorzy udostępniają zdjęcia ulic na otwartej licencji. Warstwa pokazuje, gdzie zdjęcia zostały już zrobione, dzięki czemu możesz obejrzeć miejsce, zanim się tam wybierzesz, lub zaplanować, gdzie trzeba jeszcze zrobić nowe zdjęcia.

Do wyświetlania warstwy i zdjęć wymagane jest połączenie z internetem.

Zdjęcia powiązane z POI w OpenStreetMap za pomocą tagu [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax) są wyświetlane w sekcji [Zdjęcia online](../map/popular_places.md#online-photos) menu kontekstowego POI, nawet gdy wtyczka Panoramax jest wyłączona.


## Wymagane parametry konfiguracyjne {#required-setup-parameters}

Aby wyświetlić zdjęcia z poziomu ulicy Panoramax na mapie OsmAnd:

1. Włącz [wtyczkę Panoramax](../plugins/index.md#enable--disable) w sekcji *Wtyczki* w *Menu głównym*.
2. Włącz [warstwę Panoramax](#enable-layer) dla wymaganego profilu w menu *Skonfiguruj mapę*.


## Warstwa mapy {#map-layer}

![Warstwa Panoramax na mapie Android](@site/static/img/plugins/panoramax/panoramax_map_layer_andr.webp)

Warstwa Panoramax pojawia się na mapie po przybliżeniu do poziomu ulicy:

- **Fioletowe linie** — sekwencje, czyli trasy, wzdłuż których zrobiono serię zdjęć.
- **Punkty** — pojedyncze zdjęcia. Pojawiają się na liniach po dalszym przybliżeniu.

Stuknij punkt, aby otworzyć zdjęcie w [przeglądarce zdjęć Panoramax](#photo-viewer). Jeśli punkt zdjęcia nakłada się na inny obiekt na mapie, wybierz *<Translate android="true" ids="panoramax_image"/>* z listy obiektów w tym miejscu.


### Włącz warstwę {#enable-layer}

![Warstwa Panoramax w menu Skonfiguruj mapę Android](@site/static/img/plugins/panoramax/panoramax_configure_map_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/>*

Aby wyświetlić warstwę, włącz wiersz **<Translate android="true" ids="panoramax"/>** w sekcji *Pokaż* menu [Skonfiguruj mapę](../map/configure-map-menu.md). Warstwę włącza się i wyłącza osobno dla każdego profilu.

Stuknij przycisk z trzema kropkami (&#8285;) obok wiersza, aby otworzyć [ustawienia warstwy](#data-filtering).


### Filtrowanie danych {#data-filtering}

![Filtry Panoramax Android](@site/static/img/plugins/panoramax/panoramax_filters_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/> → &#8285;*

Możesz filtrować warstwę, aby wyświetlać tylko potrzebne zdjęcia:

- **<Translate android="true" ids="street_level_imagery"/>** — wyświetla lub ukrywa warstwę Panoramax na mapie.
- **<Translate android="true" ids="mapillary_menu_title_username"/>** — wyświetla tylko zdjęcia wybranego autora. Zacznij wpisywać nazwę użytkownika i wybierz ją z podpowiedzi. Jeśli nie ma autora o takiej nazwie, pojawia się komunikat *<Translate android="true" ids="wrong_user_name"/>*.
- **<Translate android="true" ids="shared_string_date"/>** — wyświetla tylko zdjęcia zrobione w wybranym okresie. Ustaw daty *<Translate android="true" ids="mapillary_menu_date_from"/>* i *<Translate android="true" ids="shared_string_to"/>*.
- **<Translate android="true" ids="mapillary_menu_title_pano"/>** — wyświetla tylko zdjęcia 360°.
- **<Translate android="true" ids="mapillary_menu_title_tile_cache"/>** — stuknij **<Translate android="true" ids="shared_string_reload"/>**, aby wczytać aktualne dane warstwy. Wybrane filtry zostają zachowane.

Stuknij **<Translate android="true" ids="shared_string_apply"/>**, aby wyświetlić przefiltrowane zdjęcia na mapie, lub **<Translate android="true" ids="shared_string_reset"/>**, aby wyczyścić wszystkie filtry. Filtry są takie same dla wszystkich profili i są zachowywane po ponownym uruchomieniu aplikacji.


## Przeglądarka zdjęć {#photo-viewer}

![Przeglądarka zdjęć Panoramax Android](@site/static/img/plugins/panoramax/panoramax_photo_viewer_andr.webp)

Po stuknięciu punktu zdjęcia na mapie zdjęcie otwiera się nad mapą. W przeglądarce zdjęć możesz:

- Przechodzić do poprzedniego lub następnego zdjęcia w sekwencji albo odtworzyć sekwencję.
- Zobaczyć autora, datę zrobienia zdjęcia i jego licencję.
- Przeciągać zdjęcie 360°, aby się rozejrzeć.

Wybrane zdjęcie jest oznaczone na mapie. Znacznik pokazuje, gdzie zrobiono zdjęcie, a jego stożek — kierunek patrzenia. Gdy przechodzisz od zdjęcia do zdjęcia lub obracasz zdjęcie 360°, znacznik podąża za widokiem.

Aby otworzyć zdjęcie w witrynie Panoramax, stuknij przycisk z trzema kropkami (&#8285;) i wybierz **<Translate android="true" ids="open_panoramax"/>**.

**Uwaga:** Bez połączenia z internetem przeglądarka wyświetla komunikat *<Translate android="true" ids="panoramax_no_internet_desc"/>* Stuknij **<Translate android="true" ids="retry"/>** po przywróceniu połączenia.


## Szybka akcja {#quick-action}

[Szybka akcja](../widgets/quick-action.md) **Pokaż/ukryj Panoramax** włącza lub wyłącza warstwę Panoramax jednym stuknięciem. Znajdziesz ją w kategorii *Skonfiguruj mapę* szybkich akcji.


## Powiązane artykuły {#related-articles}

- [Zdjęcia online](../map/popular_places.md#online-photos)
- [Mapillary](./mapillary.md)
- [Skonfiguruj mapę](../map/configure-map-menu.md)
- [Szybka akcja](../widgets/quick-action.md)