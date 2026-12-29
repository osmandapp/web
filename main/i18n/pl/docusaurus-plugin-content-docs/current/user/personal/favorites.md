---
source-hash: 5f0c40dafc071f723cf3e409a25e2160e91c3a7a655a401e44f1a51a32852653
sidebar_position: 7
title:  Ulubione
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

**Ulubione** to funkcja OsmAnd, która pozwala tworzyć zakładki (notatki) na mapie. Te ulubione punkty są domyślnie wyświetlane jako żółte gwiazdki, ale można je w pełni dostosować za pomocą różnych kolorów, kształtów i ikon. Ulubione są pogrupowane w dedykowaną warstwę mapy, która staje się widoczna od *6 poziomu powiększenia*.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Wprowadzenie do ulubionych android](@site/static/img/personal/favorites_intro_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Wprowadzenie do ulubionych ios](@site/static/img/personal/favorites_intro_ios.png)

</TabItem>

</Tabs>


## Punkt ulubiony {#favorite-point}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Warstwa ulubionych Android](@site/static/img/map/favorites_layer.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Warstwa ulubionych iOS](@site/static/img/map/favorites_layer_ios.png)

</TabItem>

</Tabs>

Ulubione są częścią specjalnej warstwy mapy i można je [pokazać lub ukryć](../map/point-layers-on-map.md#favorites) wraz z ich [nazwami](../map/point-layers-on-map.md#favorite-and-poi-names) na mapie. Dotknięcie punktu ulubionego otwiera [menu kontekstowe](../map/map-context-menu.md#favorites--track-points-from-the-group), umożliwiając przeglądanie szczegółów oraz [edycję lub usunięcie](../map/map-context-menu.md#add--edit-favorite) punktu.


### Tworzenie {#create}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Dodaj opis ulubionego Android](@site/static/img/personal/favorite_add_descr_android.png)  ![Grupa ulubionych Android](@site/static/img/personal/favorite_group_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Dodaj opis ulubionego iOS](@site/static/img/personal/favorite_add_descr_ios.png)  ![Grupa ulubionych iOS](@site/static/img/personal/favorite_group_ios.png)

</TabItem>

</Tabs>

Aby dodać punkt ulubiony:

1. Wybierz [POI](../map/point-layers-on-map.md#points-of-interest-pois) lub strukturę na mapie.  
    Krótkie dotknięcie dla POI lub długie dotknięcie dla ogólnego punktu na mapie.
2. Wybierz [Dodaj (☆)](../map/map-context-menu.md#add--edit-favorite) z menu kontekstowego mapy.

Podczas dodawania punktu z danych OSM, odpowiednie informacje o POI są automatycznie dołączane. Możesz również utworzyć ulubiony punkt przez [długie dotknięcie](../map/map-context-menu.md#select-any-point-long-tap) dowolnej lokalizacji na mapie.

***Pola dla punktu ulubionego:***

- **Nazwa** — Unikalna nazwa w obrębie grupy (*Wymagane*).
- **Adres** i **Opis** (*Opcjonalne*).
- **Grupa** — Wybierz z istniejącej [Grupy ulubionych](#manage-favorites) lub utwórz nową. Na Androidzie możesz również wybrać podfolder w grupie lub utworzyć nowy. Zagnieżdżone foldery są wyświetlane z pełną ścieżką (na przykład *Podróże* / *Włochy* / *Rzym*).
- **Wizualna personalizacja** — Ikona, kolor, kształt mogą odpowiadać domyślnemu [wyglądowi grupy](#change-group-appearance) lub być dostosowane indywidualnie.
- **Multimedia** (*tylko Android*) — Dołącz zdjęcia, filmy, nagrania audio lub obrazy z Galerii lub Plików.

**UWAGA:** Jeśli warstwa Ulubione jest wyłączona w [Skonfiguruj mapę](../map/configure-map-menu), dodanie nowego punktu ulubionego automatycznie włącza warstwę, aby nowo dodany ulubiony był widoczny na mapie.


### Edytuj / Zastąp / Usuń {#edit--replace--delete}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Edycja ulubionego Android](@site/static/img/personal/favorite_edit_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Edycja ulubionego iOS](@site/static/img/personal/favorite_edit_ios.png)

</TabItem>

</Tabs>

Aby zmodyfikować punkt ulubiony:

1. [Dotknij](../map/map-context-menu.md#select-an-object-single-tap) ulubionego punktu na mapie lub przejdź do [Moje ulubione](#manage-favorites).
2. Wybierz **Edytuj ulubiony** z [*menu kontekstowego mapy*](../map/map-context-menu.md#add--edit-favorite).

***Dostępne opcje:***

- **Edytuj szczegóły** — Nazwa, ikona, grupa, adres, opis i dołączone multimedia.
- **Zastąp lokalizację** — Zastąp inny punkt tym. Przydatne do aktualizacji konkretnego punktu (np. *Mój zaparkowany samochód*) lub tworzenia nowego.
- **Usuń** — Usuń ulubiony punkt za pomocą opcji usuwania, dostępnej przez menu Edytuj lub za pomocą przycisku usuwania w systemie Android.


### Ikony ulubionych {#favorite-icons}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>* → *Wybierz ulubiony* → *<Translate android="true" ids="favourites_context_menu_edit,select_icon_profile_dialog_title"/>*

![Moje miejsca ulubione android](@site/static/img/personal/favorite_icon_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>* → *Wybierz ulubiony* → *<Translate ios="true" ids="ctx_mnu_edit_fav,select_icon_profile_dialog_title"/>*

![moje_miejsca_ios](@site/static/img/personal/favorite_icon_3_ios.png)

</TabItem>

</Tabs>

Ekran **Wybierz ikonę** grupuje ikony według [kategorii](../search/search-poi.md#categories-and-their-filters). Wiersz chipów kategorii u góry pozwala od razu przejść do sekcji kategorii na liście poniżej. Dotknij ikony lupy, aby znaleźć ikonę po nazwie lub słowie kluczowym.

- *Ostatnio używane* — Ostatnio wybrane ikony pojawiają się we własnej sekcji, umożliwiając szybkie ponowne użycie.
- *Specjalne* — Zestaw ikon ogólnego przeznaczenia (gwiazda, flaga, znacznik, serce, aparat i inne), niepowiązanych z konkretną kategorią.


### Specjalne ulubione (Osobiste) {#special-favorites-personal}

Folder *Osobiste* zawiera specjalne punkty, takie jak **<Translate android="true" ids="favorite_home_category"/>** i **<Translate android="true" ids="work_button"/>**, często używane w [nawigacji](../navigation/setup/route-navigation.md#select-start-point). Ten folder nie ma *menu z trzema kropkami*, a jego parametrów nie można zmienić.


### Multimedia (tylko Android) {#media}

![Multimedia](@site/static/img/personal/media_actions.webp) ![Multimedia](@site/static/img/personal/media_menu.webp)

Sekcja Multimedia umożliwia dołączanie zdjęć, filmów, nagrania audio i obrazów do punktu ulubionego. Multimedia można dodać podczas tworzenia ulubionego, później z ekranu Edytuj ulubiony lub bezpośrednio z menu kontekstowego ulubionego. Aby dołączyć multimedia, dotknij przycisku *+* na ekranie Edytuj ulubiony lub *Dodaj* w menu kontekstowym i wybierz jedną z dostępnych opcji:
- **Zrób zdjęcie** — Zrób nowe zdjęcie aparatem urządzenia.
- **Zrób notatkę wideo** — Nagraj nowy film.
- **Zrób notatkę audio** — Nagraj notatkę audio. Jeśli OsmAnd nie ma uprawnienia do nagrywania dźwięku, urządzenie poprosi o jego udzielenie.
- **Wybierz z Galerii** — Wybierz istniejący obraz z urządzenia.
- **Wybierz z Plików** — Wybierz obraz z systemu plików.

Po dołączeniu multimediów pojawiają się one w karcie Multimedia w menu kontekstowym ulubionego. Jeśli nie dołączono żadnych multimediów, karta pokazuje *Brak multimediów* oraz przycisk *Dodaj*. Ta sama karta Multimedia jest również dostępna dla [Punktów trasy](../map/tracks/track-context-menu.md#points--waypoints).

Notatki audio, wideo i zdjęciowe utworzone za pomocą [wtyczki Media](../plugins/audio-video-notes.md) są również zapisywane jako ulubione z dołączonymi multimediami. Wszystkie multimedia dołączone do ulubionych są też dostępne na [karcie Media](../personal/myplaces.md#media) w Moich miejscach.

Karta Multimedia wyświetla podglądy dołączonych elementów. Wyświetlane elementy są zgodne z wybranym porządkiem sortowania. Dotknij *Wyświetl wszystko*, aby otworzyć pełną galerię. Galeria wyświetla wszystkie multimedia dołączone do wybranego ulubionego.

Dotknij dowolnego elementu, aby otworzyć go w widoku pełnoekranowym. Zdjęcia i filmy można przeglądać bezpośrednio, a nagrania audio zawierają elementy sterujące odtwarzaniem.

Galeria zawiera następujące opcje:
- **Sortowanie** — Dotknij paska sortowania u góry, aby wybrać kolejność: Najbliższe, Ostatnio zmodyfikowane, Nazwa A - Z, Nazwa Z - A, Najnowsze najpierw, Najstarsze najpierw, Najdłuższe najpierw lub Najkrótsze najpierw.
- **Podsumowanie** — Pod elementami galeria pokazuje liczbę zdjęć, filmów i notatek audio oraz ich łączny rozmiar.
- **Przycisk +** — Dodaj nowe multimedia.
- **Edytuj** (ikona ołówka) — Przejdź do trybu zaznaczania. Możesz też długo dotknąć dowolnego elementu.

W trybie zaznaczania dotykaj elementów, aby je zaznaczyć, lub użyj opcji Zaznacz wszystko. Menu z trzema kropkami oferuje:
- **Eksportuj** — Wyeksportuj zaznaczone pliki multimedialne.
- **Usuń** — Usuń zaznaczone multimedia z ulubionego. Multimedia przechowywane przez OsmAnd i niedołączone do żadnego innego elementu są również usuwane z urządzenia.

Multimedia zarejestrowane w OsmAnd są nazywane według wzorca `Type_YYYY-MM-DD_HH-mm-ss_location.ext`, na przykład `Photo_2026-10-01_09-36-45_0hZTCM5Q--.jpg`. Nazwa zawiera typ multimediów, datę i godzinę utworzenia oraz lokalizację, w której zostały zarejestrowane, zakodowaną jako [OSM Shortlink](https://wiki.openstreetmap.org/wiki/Shortlink).


## Zarządzaj ulubionymi {#manage-favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Moje miejsca ulubione android](@site/static/img/personal/my_places_android_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>*

![moje_miejsca_ios](@site/static/img/personal/my_places_ios_new.png)

</TabItem>

</Tabs>

Sekcja **Ulubione** pozwala na:

- [Wyszukiwanie](#order--sorting--search) określonych ulubionych lub grup. Na iOS grupy ulubionych (foldery) są podzielone na trzy sekcje: **Przypięte**, **Widoczne** i **Ukryte**. Puste sekcje nie są wyświetlane.
- [Operacje zbiorcze](#bulk-edit--delete) — Udostępnianie, przenoszenie lub usuwanie wielu ulubionych naraz.

### Kolejność / Sortowanie / Wyszukiwanie {#order--sorting--search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ulubione android](@site/static/img/personal/favorites_points_sorting.webp) ![Ulubione android](@site/static/img/personal/favorites_folders_sorting.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Ulubione iOS](@site/static/img/personal/favorites_points_sorting_ios.webp) ![Ulubione iOS](@site/static/img/personal/favorites_folders_sorting.webp)
</TabItem>

</Tabs>

- **Sortowanie** — Foldery i punkty ulubione można sortować za pomocą dostępnych opcji sortowania w menu listy. Dla punktów ulubionych dostępne są następujące opcje: *Nazwa A – Z*, *Nazwa Z – A*, *Ostatnio zmodyfikowane*, *Najbliższe bieżącej lokalizacji*, *Najbliższe środka mapy*, *Najnowsza data jako pierwsza* i *Najstarsza data jako pierwsza*. Dla folderów ulubionych dostępne są następujące opcje: *Nazwa A – Z*, *Nazwa Z – A*, *Ostatnio zmodyfikowane*, *Najnowsza data jako pierwsza* i *Najstarsza data jako pierwsza*. Domyślnie elementy są sortowane według Nazwa A – Z. Przypięte foldery są zawsze wyświetlane na górze listy. Są one wizualnie oddzielone od reszty folderów separatorami. 
- **Wyszukiwanie** — Użyj [Wyszukiwania globalnego](../search/search-all.md), aby znaleźć ulubione według nazwy. Aby wyszukać punkty ulubione tylko w liście Ulubione w zakładce Moje miejsca, dotknij ikony *Szukaj* (lupa).

### Edycja zbiorcza / Usuwanie {#bulk-edit--delete}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Akcje ulubionych android](@site/static/img/personal/favorites_group_actions.png) ![Akcja usuwania ulubionych android](@site/static/img/personal/favorites_actions.png)

Aby zarządzać wieloma ulubionymi lub folderami, wejdź w tryb *Wybierania*. Tryb Wybierania można otworzyć na dwa sposoby:
- Dotknij *menu z trzema kropkami* w prawym górnym rogu i wybierz *Wybierz*.
- Długo dotknij punkt ulubiony lub folder.

Po włączeniu tryb Wybierania obok elementów na liście pojawiają się pola wyboru. Wybierz wymagane ulubione lub foldery, dotykając pól wyboru. Aby wybrać wszystkie elementy na liście, dotknij ikony Wybierz wszystko w prawym górnym rogu.

Dostępne akcje zależą od typu wybranego elementu. Gdy wybrane są foldery, dostępne są następujące akcje:
- **Udostępnij** — Eksportuj wybrane foldery jako plik GPX Ulubionych.
- **Usuń** — Usuń wybrane foldery.

Gdy wybrane są punkty ulubione, dostępne są następujące akcje:
- **Przenieś** — Przenieś wybrane ulubione do innego folderu.
- **Dodaj do znaczników mapy** — Dodaj wybrane punkty do listy znaczników mapy.
- **Dodaj do śladu** — Dodaj wybrane punkty do śladu.
- **Dodaj do nawigacji** — Rozpocznij nawigację do wybranego punktu.
- **Usuń** — Usuń wybrane ulubione.

</TabItem>

<TabItem value="ios" label="iOS">

![Akcje ulubionych ios](@site/static/img/personal/favorites_actions_folders.webp) ![Akcje ulubionych ios](@site/static/img/personal/favorites_actions_points.webp)

Aby zarządzać wieloma punktami ulubionymi lub folderami, wejdź w tryb *Wybierania*, dotykając *menu z trzema kropkami* w prawym górnym rogu i wybierając *Wybierz*. Po włączeniu trybu Wybierania obok elementów na liście pojawiają się pola wyboru. Wybierz wymagane punkty ulubione lub foldery, dotykając pól wyboru. Aby wybrać wszystkie elementy na liście, dotknij ikony Wybierz wszystko w prawym górnym rogu.

Dostępne akcje dla wybranych punktów ulubionych są następujące:

- **Udostępnij** — Eksportuj wybrane punkty jako plik Favorites.gpx.
- **Przenieś** — Przenieś wybrane punkty ulubione do innego folderu.
- **Zmień wygląd** — Zmień kolor, ikonę i kształt wybranych punktów ulubionych. Wybierz *<Translate ios="true" ids="shared_string_unchanged"/>*, aby zachować indywidualny styl każdego punktu.
- **Dodaj do znaczników mapy** — Dodaj wybrane punkty do listy znaczników mapy.
- **Dodaj do śladu** — Dodaj wybrane punkty do śladu.
- **Dodaj do nawigacji** — Dodaj wybrane punkty do nawigacji.
- **Usuń** — Usuń wybrane punkty ulubione.

Dla wybronych folderów dostępne są te same akcje, z następującymi dodatkowymi opcjami:

- **Wyświetlanie na mapie** / **Ukryj na mapie** — Pokaż lub ukryj punkty ulubione z wybronych folderów na mapie.
- **Przypnij** / **Odepnij folder** — Przypnij lub odepnij wybrane foldery.

</TabItem>

</Tabs>


### Akcje grupy ulubionych {#favorite-group-actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Funkcje folderu ulubionych android](@site/static/img/personal/favorites_folder_functions.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Akcje ulubionych ios](@site/static/img/personal/favorite_add_new_group_2_ios.webp)

</TabItem>

</Tabs>

Na Androidzie użyj ***menu z trzema kropkami*** obok każdego folderu, aby zarządzać grupami ulubionych. Na iOS użyj ***długiego dotknięcia*** folderu, aby zarządzać grupami ulubionych: 

- **<Translate android="true" ids="shared_string_show_on_map"/>** / **Ukryj na mapie** — Przełącz tę opcję, aby wyświetlić lub ukryć punkty ulubione z folderu na mapie.
- **<Translate android="true" ids="pin_folder"/>** — Przypnij wybrony folder, aby utrzymać go na górze listy ulubionych dla szybszego dostępu.
- **<Translate android="true" ids="shared_string_rename"/>** — Użyj tej opcji, aby zmienić nazwę wybranego folderu.
- [<Translate android="true" ids="change_default_appearance"/>](#change-group-appearance) — Dostosuj wygląd punktów ulubionych w folderze na mapie, zmieniając ich ikony, kolory lub etykiety.
- **<Translate android="true" ids="shared_string_share"/>** — Udostępnij punkty ulubione w folderze, eksportując je jako plik *Favorites.gpx*, co ułatwia transfer lub tworzenie kopii zapasowej danych.
- **<Translate android="true" ids="shared_string_move"/>** — Przenieś wybrany folder, w tym wszystkie punkty ulubione i zagnieżdżone podfoldery, do innego folderu. Bieżący folder i jego podfoldery nie mogą zostać wybrane jako miejsce docelowe.
- **<Translate android="true" ids="shared_string_add_to_map_markers"/>** / **Usuń ze znaczników mapy** — Dodaj wszystkie punkty ulubione z folderu do *listy znaczników mapy* lub usuń je w razie potrzeby, aby ułatwić sobie odniesienie.
- **<Translate android="true" ids="add_to_a_track"/>** — Dodaj wszystkie punkty ulubione z wybranego folderu do śladu. Otwiera to ekran wyboru śladu, w którym możesz wybrać lub utworzyć ślad.
- **<Translate android="true" ids="add_to_navigation"/>** — Dodaj do nawigacji wszystkie punkty ulubione z wybranego folderu, łącznie z podfolderami.
- **<Translate android="true" ids="shared_string_delete"/>** — Trwale usuń wybrany folder ulubionych i wszystkie punkty w nim zawarte.

### Zmień wygląd grupy {#change-group-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *Menu z trzema kropkami → Zmień domyślny wygląd*

![Funkcje folderu ulubionych android](@site/static/img/personal/favorite_change_appearance_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *Długie dotknięcie folderu → Domyślny wygląd*

![Akcje ulubionych ios](@site/static/img/personal/favorite_add_new_group_3_ios.webp)

</TabItem>

</Tabs>

Opcja **Zmień wygląd grupy** pozwala ustawić domyślny styl dla wszystkich ulubionych w folderze. Możesz dostosować następujące parametry:

- **Ikona** — Wybierz ikonę z dostępnych kategorii.
- **Kolor** — Wybierz jednolity kolor, aby wyróżnić ulubione.
- **Kształt** — Wybierz kształt znacznika (koło, kwadrat, ośmiokąt).

Jeśli ulubione w folderze mają już różne ikony, kolory lub kształty, wyświetlany jest stan *Oryginalny*. Oznacza to, że każde ulubione zachowuje swój aktualny styl, chyba że wybierzesz nowy. Podczas zapisywania zostaniesz również poproszony o wybranie, jak zmiany powinny być zastosowane:

- **Zastosuj tylko do nowych punktów** — Istniejące ulubione pozostają niezmienione; nowe ulubione odziedziczą domyślny wygląd.
- **<Translate android="true" ids="apply_to_existing"/>** (*tylko Android*) — Zaktualizuj tylko ulubione już znajdujące się w folderze.
- **Zastosuj do wszystkich punktów** — Zastosuj nowy styl zarówno do istniejących, jak i przyszłych ulubionych.

W systemie iOS, aby zaktualizować tylko ulubione już znajdujące się w folderze, stuknij *<Translate ios="true" ids="apply_to_existing"/>* na dole ekranu *<Translate ios="true" ids="default_appearance"/>*. Zmiany są stosowane natychmiast.

Ta elastyczność pozwala na ujednolicenie wyglądu folderu lub zachowanie unikalnych personalizacji, jednocześnie ustawiając domyślne wartości dla nowych punktów.


## Eksport / Import {#export--import}

OsmAnd oferuje kilka metod [tworzenia kopii zapasowych](./import-export.md) i [przywrócenia](./import-export.md#import) ulubionych:

- **Lokalizacje kopii zapasowych** — Pamięć lokalna, [OsmAnd Cloud](../personal/osmand-cloud.md) (tylko z [subskrypcją OsmAnd Pro lub OsmAnd Start](../purchases/index.md)), lub aplikacje komunikatorów internetowych.

- **Format pliku** — Ulubione są zapisywane jako pliki `.gpx` (favorites.gpx). Użyj formatu `.osf`, aby wykonać kopię zapasową ulubionych wraz z dołączonymi multimediami. Import kopii zapasowej przywraca zarówno punkty ulubione, jak i powiązane multimedia.


### Darmowa kopia zapasowa w chmurze {#free-cloud-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Funkcje folderu ulubionych android](@site/static/img/personal/favorites_free_backup_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>*

![Akcje ulubionych ios](@site/static/img/personal/favorites_free_backup_2_ios.webp)

</TabItem>

</Tabs>

[Darmowa kopia zapasowa ulubionych](../personal/osmand-cloud.md#osmand-start) to specjalny plan zakupu, który pozwala na tworzenie kopii zapasowych ulubionych punktów (lokalizacji) dla wersji **Android, iOS** lub **Web** w aplikacji OsmAnd i przywracanie ich z OsmAnd Cloud. Ten plan jest dostępny dla użytkowników [OsmAnd Free lub Maps+](../purchases/index.md).  

*Darmowa kopia zapasowa ulubionych* oferuje następujące korzyści:

- **Nie jest wymagana żadna płatność**. Korzystaj z funkcji tworzenia kopii zapasowych bez kupowania płatnych subskrypcji.
- **Zapisuj ulubione punkty**. Regularnie zapisuj swoje ulubione punkty w OsmAnd, aby uniknąć ich utraty w przypadku awarii urządzenia lub usunięcia aplikacji.
- **Przenoś ulubione punkty**. Importuj swoje ulubione punkty na nowe urządzenie za pomocą funkcji *Darmowa kopia zapasowa ulubionych*, jeśli używasz OsmAnd na wielu urządzeniach.  


### Jak utworzyć kopię zapasową {#how-to-create-a-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Funkcje folderu ulubionych android](@site/static/img/personal/favorites_free_backup_purch_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>*

![Akcje ulubionych ios](@site/static/img/personal/favorites_free_backup_purch_ios.png)

</TabItem>

</Tabs>

Do korzystania z funkcji *Darmowa kopia zapasowa ulubionych* potrzebne jest konto OsmAnd Cloud. Jeśli masz konto w *OsmAnd Pro* lub aktywne konto w *OsmAnd Cloud*, nie zobaczysz banera promocyjnego.  

- *Baner Darmowa kopia zapasowa ulubionych*. Dotknij tego banera, aby rozpocząć proces tworzenia kopii zapasowej.
- *Ukończ krok rejestracji*, jeśli nie masz konta OsmAnd Cloud, postępując zgodnie z instrukcjami w [przewodniku rejestracji](../personal/osmand-cloud.md#login).
- *Przejdź do menu Zakupy OsmAnd* (*Menu → Ustawienia → Zakupy*).
- *[Pakiet OsmAnd Start](../personal/osmand-cloud.md#osmand-start)*. Wybierz tę opcję, aby uzyskać dostęp do funkcji Darmowa kopia zapasowa ulubionych.
- *Utwórz kopię zapasową* swoich ustawień.


### Grupa ulubionych {#favorite-group}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Funkcje folderu ulubionych android](@site/static/img/personal/favorites_folder_functions_2_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Akcje ulubionych ios](@site/static/img/personal/favorites_actions_1_ios.webp) 
</TabItem>

</Tabs>

- Aby udostępnić wiele folderów ulubionych, zobacz sekcję [Edycja zbiorcza / Usuwanie](#bulk-edit--delete).
- Aby udostępnić pojedynczy folder ulubionych, zobacz sekcję [Akcje grupy ulubionych](#favorite-group-actions). Na Androidzie, jeśli folder zawiera dołączone multimedia, pojawia się dolny panel Udostępnij. Możesz wybrać:
    - *Tylko punkty* — Udostępnij punkty ulubione z folderu jako plik GPX.
    - *Punkty i multimedia* — Udostępnij punkty ulubione i dołączone multimedia jako archiwum.


### Automatyczna kopia zapasowa ulubionych {#automatic-favorites-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *Android → data → net.osmand → files → backup*

![Eksport kopii zapasowej ulubionych Android](@site/static/img/personal/favorites_backup_export_andr.png)  ![Automatyczna kopia zapasowa ulubionych android](@site/static/img/personal/favorites_autobackup_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *Pliki → Na moim iPhonie → OsmAnd Maps → favourites_backup*

![Automatyczna kopia zapasowa ulubionych ios](@site/static/img/personal/favorites_autobackup.png)  

</TabItem>

</Tabs>

OsmAnd automatycznie tworzy **plik kopii zapasowej** za każdym razem, gdy ulubione są edytowane, zachowując łącznie do 10 plików kopii zapasowych, przy czym nie więcej niż 2 nowe kopie zapasowe dziennie.

- **Android**: Kopie zapasowe są przechowywane w *Android → data → net.osmand → files → backup*. Użyj menedżera plików innej firmy, aby uzyskać do nich dostęp.

- **iOS**: Pliki znajdują się w *Pliki → Na moim iPhonie → OsmAnd Maps → favourites_backup*.

**Ręczny eksport kopii zapasowej**  

- Przejdź do *<Translate android="true" ids="shared_string_menu,shared_string_settings,export_to_file,shared_string_resources,favorites_backup"/>*.
- Eksportuj plik `.osf` do pamięci lokalnej, usług chmurowych lub udostępnij go bezpośrednio.

:::caution
W najnowszych wersjach systemu ***Android*** dostęp do katalogów systemowych jest ograniczony. Jednak po wyodrębnieniu pliku ulubionych z archiwum nadal można go przesłać do komunikatorów, usług chmurowych itp.  
:::


### Ulubione w pliku GPX {#favorites-in-gpx-file}

Wszystkie informacje o ulubionym są przechowywane i opisywane za pomocą tagów. Tworząc punkt ulubiony, możesz napisać własny [opis](#favorite-point) lub skorzystać z informacji z danych [użytecznego miejsca (POI)](../map/point-layers-on-map.md#points-of-interest-pois) OSM, z których został utworzony Twój punkt. Ulubione punkty, POI i punkty trasy używają tych samych **tagów** do przechowywania informacji i są zapisywane w **formacie pliku GPX**.

Jeśli włączona jest [wtyczka Edycja OpenStreetMap](../plugins/osm-editing.md), ulubiony utworzony z obiektu OpenStreetMap zapisuje również odnośnik do tego obiektu w tagu `osm_url`, na przykład `https://www.openstreetmap.org/node/7235345886`. Odnośnik jest zachowywany w wyeksportowanych i udostępnionych plikach ulubionych oraz w kopiach zapasowych.

Ulubione mogą również zawierać odnośniki do dołączonych multimediów za pomocą standardowych elementów GPX `<link>`. 


```xml
<gpx version="1.1" creator="OsmAnd" xmlns="http://www.topografix.com/GPX/1/1" xmlns:osmand="https://osmand.net" xmlns:test="https://test.net" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">
    <wpt lat="37.5460870" lon="-77.4532843">
        <time>2023-06-07T12:31:35Z</time>
        <name>Test</name>
        <type>SOTM</type>
        <extensions>
            <osmand:address>Floyd Avenue (The Fan) 907, Richmond</osmand:address>
            <osmand:icon>place_town</osmand:icon>
            <osmand:background>circle</osmand:background>
            <osmand:color>#ff4e4eff</osmand:color>
            <osmand:osm_url>https://www.openstreetmap.org/node/7235345886</osmand:osm_url>
            <test:country>United States</test:country>
            <test:state>Virginia</test:state>
            <test:telephone>(804) 828-0100</test:telephone>
            <test:postcode>23284</test:postcode>
            <test:start_date>Thursday, June 8, 2023</test:start_date>
        </extensions>
    </wpt>
</gpx>
```  


## Powiązane artykuły {#related-articles}

- [Zarządzaj śladami](../personal/tracks/manage-tracks.md#import--export-track)
- [Historia wyszukiwania](../search/search-history.md#export-and-share)
- [Schematy palet kolorów](../personal/color-palette-schemes.md)