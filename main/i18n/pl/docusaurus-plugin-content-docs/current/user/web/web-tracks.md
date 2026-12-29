---
source-hash: 691acdae756813975ca88fcb3e5fbca82e793e2046cb84c4dd634c1119a51b49
sidebar_position: 5
sidebar_label: Ślady
title: Ślady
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

Planer internetowy oferuje prosty sposób pracy z Twoimi osobistymi danymi bezpośrednio w przeglądarce. Po zalogowaniu możesz otworzyć swoje ślady, dostosować je, utworzyć nowe lub wgrać pliki z komputera. 

Wszystkie zmiany są automatycznie synchronizowane za pośrednictwem [OsmAnd Cloud](../personal/osmand-cloud.md), więc wszystko, co zaktualizujesz w sieci, pojawi się na Twoich urządzeniach, a wszystko, co utworzysz na telefonie, pojawi się tutaj. Ułatwia to przechodzenie między platformami i utrzymywanie spójności danych, gdziekolwiek używasz OsmAnd.


## Jak używać {#how-to-use}

To funkcja płatna <ProFeature/>. Aby z niej skorzystać, zaloguj się na konto OsmAnd Pro.

![Logowanie do śladów](@site/static/img/web/track_login.png) ![Logowanie do śladów](@site/static/img/web/track_login_2.png)

Sekcja Ślady zawiera wszystkie narzędzia i akcje związane ze śladami. Dostępne są następujące opcje:

- Wyświetlanie śladów z [OsmAnd Cloud](#cloud-tracks).
- Dodawanie śladów na mapie (folder **Widoczne na mapie**).
- Przeglądanie informacji o śladach i wykresów.
- Modyfikowanie śladów i dodawanie ich do chmury.
- Pobieranie i usuwanie śladów.
- Tworzenie nowych folderów lub usuwanie ich.
- Pobieranie folderów jako kolekcja OSF lub OBF.


## Import śladów {#import-tracks}

Możesz importować ślady GPX do Planera internetowego za pomocą przycisku Import lub przeciągając i upuszczając pliki GPX bezpośrednio na mapę.

Aby zaimportować ślad metodą przeciągnij i upuść:
- Otwórz sekcję Ślady.
- Przeciągnij jeden lub więcej plików GPX z komputera.
- Upuść pliki na mapę lub do określonego folderu śladów.

Gdy plik jest przeciągany nad mapę, dostępny obszar upuszczania jest podświetlony. Jeśli upuścisz plik bezpośrednio na mapę, zostanie zaimportowany do folderu Import. Jeśli upuścisz go do istniejącego folderu, zostanie zaimportowany do tego folderu. Bez aktywnej subskrypcji [OsmAnd Pro](../purchases/index.md) upuszczenie pliku otwiera okno z informacją, że import śladów wymaga OsmAnd Pro.

Maksymalny rozmiar pliku to 20 MB dla plików GPX i KML oraz 2 MB dla plików KMZ. Większe pliki nie są importowane, zamiast tego pojawia się ostrzeżenie. Podczas importu kilku plików naraz wszystkie odrzucone pliki są wymienione w jednym komunikacie. Śladów większych niż 20 MB, które są już przechowywane w OsmAnd Cloud, również nie można otworzyć w wersji internetowej, a powiadomienie sugeruje otwarcie ich w aplikacji OsmAnd.

Po zakończeniu importu ślad pojawia się na liście śladów, jest synchronizowany z [OsmAnd Cloud](../personal/osmand-cloud.md) i staje się dostępny na wszystkich urządzeniach podłączonych do tego samego konta.

Jeśli śladu nie można zaimportować lub zapisać w OsmAnd Cloud, okno błędu pokazuje nazwę pliku oraz, jeśli jest dostępny, powód zgłoszony przez serwer.

![Przeciągnij i upuść](@site/static/img/web/drag_and_drop.png)


## Widoczne na mapie {#visible-on-the-map}

Widok **Widoczne na mapie** zawiera listę wszystkich śladów, które są obecnie wyświetlane na mapie. Dowolny ślad można dodać do tej listy z głównego panelu Ślady, korzystając z opcji **⋮ → Uczyń ślad widocznym**.

Ślady widoczne na mapie są podświetlone na niebiesko, natomiast ślady obecnie ukryte pojawiają się na szaro. Przełącznik obok każdego śladu pozwala szybko go pokazać lub ukryć. Przycisk **Ukryj wszystkie** wyłącza wszystkie widoczne ślady naraz.

Pod główną listą sekcja **Ostatnio widoczne** wyświetla ślady, które były wcześniej pokazywane na mapie. Ułatwia to ponowne włączenie śladu bez ponownego wyszukiwania go w folderach lub w OsmAnd Cloud.

![Widoczne na mapie](@site/static/img/web/visible_new.png) ![Widoczne na mapie](@site/static/img/web/visible_new_2.png)


## Menu folderu śladów {#track-folder-menu}

![Menu folderu śladów](@site/static/img/web/collection_new.png)

Kliknij przycisk z trzema kropkami (⋮), aby otworzyć menu *Folder śladów*. Stąd możesz:

 - Pobierz jako OSF.
 - Pobierz jako kolekcję OBF. Eksportuj folder w formacie binarnym OsmAnd, wybierając plik [OBF](https://osmand.net/docs/technical/osmand-file-formats/osmand-obf/) lub [Travel OBF](https://osmand.net/blog/routes#generated-travel-routes).
      -  **Plik OBF**. Możesz pobrać mapę offline OBF i otworzyć ją w OsmAnd na urządzeniu. Jest odpowiednia do wyświetlania dużej liczby śladów na mapie.
      -  **Travel OBF**. Możesz również zaimportować mapę śladów jako książkę podróży, co pozwala na wybór indywidualnych śladów na mapie i używanie ich jak zwykłych plików GPX. Książka podróży obsługuje również funkcje takie jak wyświetlanie śladów jako punktów, filtrowanie śladów według typu aktywności oraz filtrowanie punktów trasy.
 - Zmień nazwę. Otwiera okno dialogowe, w którym możesz wprowadzić nową nazwę dla wybranego folderu. Zmiana jest synchronizowana z OsmAnd Cloud i pojawi się na wszystkich podłączonych urządzeniach.
 - Usuń. Otwiera okno dialogowe z potwierdzeniem. Usunięcie folderu usuwa go na stałe wraz ze wszystkimi zawartymi w nim śladami. Ta akcja jest również synchronizowana za pośrednictwem OsmAnd Cloud.

![Menu folderu śladów](@site/static/img/web/collection_rename.png) ![Menu folderu śladów](@site/static/img/web/collection_delete.png)

### Foldery inteligentne {#smart-folders}

**Foldery inteligentne** utworzone na urządzeniach mobilnych mogą być synchronizowane i wyświetlane w wersji webowej za pośrednictwem OsmAnd Cloud. Aby upewnić się, że pojawiają się w wersji webowej, synchronizacja [Ustawień OsmAnd](../personal/osmand-cloud.md#select-data-to-back-up) musi być włączona w ustawieniach Chmury.  
Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,backup_data"/>*

Foldery inteligentne są obecnie przechowywane jako część ustawień globalnych, więc są przesyłane do Chmury tylko wtedy, gdy synchronizacja Ustawień jest aktywna. Po utworzeniu lub edytowaniu folderu inteligentnego zaleca się uruchomienie ręcznej synchronizacji w celu zaktualizowania danych.

W wersji webowej Foldery inteligentne są wyświetlane na liście śladów z charakterystyczną ikoną gwiazdki, co ułatwia ich odróżnienie od zwykłych folderów. Nazwa folderu jest synchronizowana w pierwszej kolejności, natomiast lista śladów zależy od konfiguracji folderu na urządzeniu.

Ślady są wyświetlane tylko wtedy, gdy konfiguracja folderu inteligentnego jest obsługiwana w wersji webowej. Obejmuje to zarówno [ustawienia filtrów](../personal/tracks/smart-folder.md#search-filter), jak i [opcje grupowania](../personal/tracks/smart-folder.md#managing-smart-folders). Jeśli używane są nieobsługiwane parametry (na przykład najbliższe miasto), folder może pojawić się bez śladów. Aby zapewnić najlepszą kompatybilność, używaj popularnych parametrów, takich jak aktywność, data, odległość lub czas trwania.

Synchronizacja folderów inteligentnych może się różnić w zależności od platformy i konfiguracji synchronizacji. Aby uzyskać najbardziej spójne wyniki, upewnij się, że synchronizacja Chmury jest włączona i aktualna na wszystkich urządzeniach.

W menu z trzema kropkami (⋮) dostępne są dodatkowe działania dla folderu inteligentnego. Możesz użyć opcji *Pobierz jako OSF*, *Pobierz jako kolekcję OBF*, *Zmień nazwę* lub *Usuń*.

![Inteligentne foldery](@site/static/img/web/smart_folder_new.png) ![Inteligentne foldery](@site/static/img/web/smart_folder_menu_new.png)


## Ślady w chmurze {#cloud-tracks}

Ślady GPX, które masz w [OsmAnd Cloud](../personal/osmand-cloud.md), będą dostępne do wyświetlania i edycji po zalogowaniu. Tylko użytkownicy **Pro** <ProFeature/> mają do nich dostęp. Użytkownicy [**OsmAnd Start**](../personal/osmand-cloud.md#osmand-start) mogą pobrać swoje dane z Chmury nawet po wygaśnięciu subskrypcji Pro.

Po wybraniu śladu mapa automatycznie centruje się i dostosowuje poziom powiększenia, aby wyświetlić cały ślad w obszarze widocznym na mapie.

Widoczny ślad możesz też otworzyć bezpośrednio z mapy. Najedź kursorem na linię śladu, aby zobaczyć jego nazwę, a następnie kliknij linię lub tuż obok niej, aby otworzyć panel śladu. Kliknięty punkt jest oznaczony zarówno na linii śladu, jak i na wykresie. Przesuwaj wskaźnik po wykresie, aby zobaczyć inne punkty śladu, lub kliknij w innym miejscu mapy, aby usunąć oznaczenie.

Użyj przycisku **Fokus**, aby ukryć wszystkie inne punkty ulubione i ślady na mapie, co ułatwia przeglądanie wybranego śladu. Wyłącz tryb Fokus, aby przywrócić widoczność innych obiektów mapy.

Po wybraniu śladu z chmury dostępne są następujące funkcje:
- *Informacje* - wyświetlanie danych śladu.
- *Wysokość* - wykres wysokości.
- *Prędkość* - wykres prędkości.
- *Nachylenie* - wykres nachylenia.
- *Przelicz Wysokość (Satelita)* - przelicza wartości wysokości dla wybranego śladu i wyświetla je na wykresie wysokości.
- *Typ drogi* - dzieli ślad na segmenty według klasyfikacji dróg.
- *Nawierzchnia* - pokazuje typy nawierzchni śladu wzdłuż trasy.
- *Gładkość* - wyświetla gładkość segmentów na podstawie tagów OSM.

![OsmAnd Web — edycja GPX w chmurze](@site/static/img/web/cloud_track_new.png) ![OsmAnd Web — edycja GPX w chmurze](@site/static/img/web/cloud_track_details_new.png)


## Powiązane artykuły {#related-articles}

- [Zarządzanie trasami](../personal/tracks/manage-tracks.md)
- [Analizator śladów](../web/web-tracks-analyzer.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)