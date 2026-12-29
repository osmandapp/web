---
source-hash: 0bc81eafff7150743637316f7738ae435973dfc6235d1a4c588fd8797364a379
sidebar_position: 11
title:  Chmura OsmAnd
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';
import Poll from '@site/src/components/home/Poll';
import ProFeature from '@site/src/components/buttons/ProFeature.mdx';
import InfoAndroidOnly from '@site/src/components/_infoAndroidOnly.mdx';


## Przegląd {#overview}

:::info Funkcja Pro
Pełny dostęp do Chmury OsmAnd jest częścią [**OsmAnd Pro**](../purchases/index.md) <ProFeature />. Bezpłatne kopie zapasowe obsługiwanych typów danych są dostępne w ramach [OsmAnd Start](#osmand-start).
:::

:::note wieloplatformowość  
Chmura OsmAnd to niezależna usługa przechowywania w chmurze, która *nie jest powiązana* z konkretną wersją platformy Android, iOS ani internetową.  
:::  

Chmura OsmAnd pozwala na **przechowywanie i synchronizację osobistych ustawień i danych aplikacji** na wielu urządzeniach. Możesz uzyskać dostęp do tych danych na dowolnym urządzeniu, na którym zainstalowany jest OsmAnd, w tym w aplikacji na komputery stacjonarne. Wszystkie zmiany dokonane w aplikacji mogą być **synchronizowane między platformami**, zapewniając bezproblemowy dostęp do zapisanych danych.


## Wieloplatformowość {#cross-platform}

Chmura OsmAnd umożliwia tworzenie kopii zapasowych, przywracanie i synchronizowanie danych między systemami Android, iOS i [wersją internetową](../web/index.md). Dzięki możliwościom wieloplatformowym możesz przenosić **ustawienia profilu**, **ścieżki**, **ulubione**, **edycje/notatki OSM** i wiele więcej między urządzeniami. Dodatkowo **wersja internetowa** umożliwia planowanie tras i zapisywanie ich do późniejszego wykorzystania na połączonych urządzeniach.  

OsmAnd obsługuje **użycie wieloplatformowe** na *([Android](../purchases/android.md) ← → [iOS](../purchases/ios.md) → [Web](https://osmand.net/map))* w następujących krokach:

1. **Zarejestruj [konto](#login) w Chmurze OsmAnd**:
 
    1.1 **Zasubskrybuj OsmAnd Pro, aby uzyskać pełny dostęp do Chmury.**  
   Dowiedz się więcej o zakupach dla [Androida](../purchases/android.md#how-to-buy) lub [iOS](../purchases/ios.md#how-to-buy).

    2.1 **Użyj darmowego planu OsmAnd Start** do tworzenia kopii zapasowych w chmurze ulubionych, ustawień, edycji/notatek OSM, historii wyszukiwania i nawigacji, aktywnych znaczników, historii znaczników, grup planu podróży (Android) i Szybkich działań.
   Darmowy limit przestrzeni dyskowej wynosi **5 MB**.

2. **Użyj zarejestrowanego adresu e-mail** jako loginu do aktywacji [OsmAnd Pro](../purchases/cross.md), [OsmAnd Maps+](../purchases/cross.md) lub OsmAnd Start na innych platformach.

:::note  
**OsmAnd Pro** to wieloplatformowa subskrypcja, która obejmuje wszystkie funkcje OsmAnd. Możesz ją kupić w jednym sklepie (np. Google Play, Huawei AppGallery) i używać jej również na **iOS**. Twój **[zarejestrowany e-mail](#login)** jest Twoim loginem do aktywacji OsmAnd Pro [na różnych platformach](../purchases/cross.md). 
:::


## Logowanie {#login}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,register_opr_create_new_account"/> / <Translate android="true" ids="register_opr_have_account"/>*  

![Logowanie do Chmury OsmAnd](@site/static/img/personal/osmand-cloud/cloud_1.png)  ![Logowanie do Chmury OsmAnd](@site/static/img/personal/osmand-cloud/cloud_17.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud"/> → <Translate ios="true" ids="shared_string_get"/> / <Translate ios="true" ids="register_opr_have_account"/>*

![Logowanie do Chmury OsmAnd](@site/static/img/personal/osmand-cloud/cloud_first_screen_ios.png)  ![Logowanie do Chmury OsmAnd](@site/static/img/personal/osmand-cloud/cloud_ios_2.png)

</TabItem>

</Tabs>

Aby tworzyć kopie zapasowe i przywracać dane, musisz być zalogowany na swoje konto w Chmurze OsmAnd.  

- Aby się zarejestrować lub zalogować, potrzebujesz aktywnej subskrypcji [OsmAnd Pro](#cross-platform) lub [OsmAnd Start](#osmand-start). Możesz sprawdzić status swojej subskrypcji w aplikacji OsmAnd:  
  *Menu → Ustawienia → Zakupy*.

- Twoje konto w Chmurze **musi być zarejestrowane na urządzeniu, na którym pierwotnie dokonano zakupu**.

- *Proces logowania*:  
  - Wprowadź swój adres e-mail i dotknij **Kontynuuj**.  
  - Kod weryfikacyjny zostanie wysłany na Twój e-mail w celu potwierdzenia.
  - Przeczytaj [tutaj](../troubleshooting/purchases_payments.md#verification-code-for-osmand-cloud-not-received), co zrobić, jeśli nie otrzymasz kodu weryfikacyjnego.  
  - Użyj tego konta, aby zalogować się do Chmury OsmAnd na innych urządzeniach.

- Jeśli masz subskrypcję **OsmAnd Pro**, możesz nadal korzystać z konta w Chmurze OsmAnd przez **dodatkowy rok** po wygaśnięciu subskrypcji.  

:::tip Rozwiązywanie problemów z logowaniem
Jeśli napotkasz problemy podczas rejestracji:

- Upewnij się, że rejestrujesz się na **tym samym urządzeniu**, na którym dokonano zakupu.  
- Sprawdź swoje **połączenie internetowe** przed ponowną próbą.

:::


## OsmAnd Start {#osmand-start}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,purchases"/>*  

![Chmura OsmAnd](@site/static/img/personal/osmand-cloud/cloud_osmand_start_1_andr.png)   ![Chmura OsmAnd](@site/static/img/personal/osmand-cloud/cloud_osmand_start_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,purchases"/>*

![Chmura OsmAnd](@site/static/img/personal/osmand-cloud/cloud_osmand_start_1_ios.png)   ![Chmura OsmAnd](@site/static/img/personal/osmand-cloud/cloud_osmand_start_2_ios.png)  

</TabItem>

</Tabs>  

Plan **OsmAnd Start** zapewnia bezpłatny dostęp do **Chmury OsmAnd** z **5 MB** przestrzeni dyskowej wspólnej dla wszystkich wymienionych niżej obsługiwanych typów kopii zapasowych. Ten plan jest dostępny dla użytkowników [OsmAnd Free lub Maps+](../purchases/index.md).

Funkcje zawarte w OsmAnd Start:

- [Darmowa kopia zapasowa ulubionych](../personal/favorites.md#free-cloud-backup) – Przechowuj ważne lokalizacje i trasy w Ulubionych i uzyskuj do nich dostęp z dowolnego urządzenia podłączonego do Chmury OsmAnd.  
- [Darmowa kopia zapasowa ustawień](../personal/profiles.md#free-cloud-backup) – Zapisuj ustawienia aplikacji OsmAnd w Chmurze OsmAnd i przywracaj je na innych urządzeniach, aby zapewnić płynne działanie.  
- [Edycje/notatki OSM](../plugins/osm-editing.md) – Wnoś wkład w OpenStreetMap, tworząc i edytując dane mapy, dodając notatki i zapisując zmiany bezpośrednio w Chmurze OsmAnd.
- [Historia wyszukiwania i nawigacji](../search/search-history.md) – Twórz kopię zapasową historii wyszukiwania i wcześniej używanych celów nawigacji.
- [Znaczniki na mapie](../personal/markers.md) – Twórz kopię zapasową aktywnych znaczników i historii znaczników.
- [Grupy planu podróży](../personal/markers.md) – Twórz kopię zapasową grup znaczników i ich punktów (tylko Android).
- [Szybkie działania](../widgets/quick-action.md) – Twórz kopię zapasową przycisków Szybkiego działania i skonfigurowanych w nich działań.

Każdy skompresowany plik może mieć do **2 MB** w ramach wspólnego limitu **5 MB**.

### Jak aktywować OsmAnd Start {#how-to-activate-osmand-start}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Funkcje folderu Ulubione na Androidzie](@site/static/img/personal/favorites_free_backup_purch_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,my_favorites"/>*

![Działania w Ulubionych na iOS](@site/static/img/personal/favorites_free_backup_purch_ios.png)

</TabItem>

</Tabs>

**Aby korzystać z OsmAnd Start, potrzebujesz konta w Chmurze OsmAnd**.

Aby użyć OsmAnd Start, wykonaj następujące kroki:

- **Zarejestruj konto w Chmurze OsmAnd** - Instrukcje znajdziesz w sekcji [Logowanie](#login)..
- Otwórz *Menu → Ustawienia → Zakupy*.
- Wybierz **OsmAnd Start** z dostępnych opcji.
- **Utwórz kopię zapasową**, aby rozpocząć przechowywanie danych w Chmurze OsmAnd.

:::note Ograniczenia subskrypcji
Jeśli masz już subskrypcję **OsmAnd Pro** lub **aktywne konto w Chmurze OsmAnd**, plan **OsmAnd Start** nie będzie dostępny.
:::


## Ostatnia synchronizacja {#last-sync}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud"/>*  

![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_16.png)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud"/>*

![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_ios_8-1.png)  

</TabItem>

</Tabs>  

**Ostatnia synchronizacja** to rozwijane menu, które pokazuje, jak dawno temu dane były ostatnio synchronizowane między tym urządzeniem a chmurą.

- *Zmiany lokalne*. Pokazuje całkowitą liczbę zmian lokalnych, które nie zostały przesłane do chmury.
- *Zmiany w chmurze*. Całkowita liczba zmian przesłanych do chmury z innych urządzeń od ostatniej synchronizacji.
- *Konflikty*. Całkowita liczba niespójności między zmianami lokalnymi a zmianami w chmurze.
- *Synchronizuj teraz*. Wybierz tę opcję, aby zsynchronizować wszystkie wybrane sekcje danych w menu [ustawień](#settings), które zostały zmienione na tym urządzeniu i w chmurze.  

**Synchronizuj teraz** łączy przyciski *Prześlij wszystko* i *Pobierz wszystko* w menu Zmiany, w sekcjach [Lokalne i Chmura](#local-and-cloud). **Konflikty** nie są synchronizowane w ten sposób.

**Uwaga:** Jeśli nazwa pliku w Chmurze OsmAnd jest zbyt długa dla twojego urządzenia, ten plik nie zostanie pobrany, a reszta danych zsynchronizuje się jak zwykle. Podczas ręcznej synchronizacji OsmAnd wyświetla komunikat *<Translate android="true" ids="cloud_file_name_too_long"/>*. Aby pobrać plik, zmień jego nazwę w Chmurze OsmAnd, na przykład w [witrynie OsmAnd](../web/web-tracks.md).

<!--
#### Syncing GPX Collections {#syncing-gpx-collections}

OsmAnd supports grouping GPX tracks into **collections**, which allows you to organize related tracks under a single label.

When using **OsmAnd Cloud**, GPX collections are:

- Backed up along with your personal data.
- Synchronized across devices.
- Restored with the same **collection structure** (including the name and all associated tracks).

> *This ensures that your route organization is preserved, even after reinstalling the app or switching to a new device.*

To use this feature:

1. Create or assign tracks to a collection via *Menu → My Places → Tracks*.
2. Go to *Menu → Settings → OsmAnd Cloud → Back up data* and enable synchronization.
3. On another device, sign in with the same OsmAnd Cloud account and restore the data.
-->

## Kosz {#trash}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,help_article_personal_storage_name,shared_string_trash"/>*

![Kosz w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_trash_1_andr.png)  ![Kosz w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_trash_2_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_trash"/>*

![Kosz w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/trash_ios.png) ![Kosz w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/trash_2_ios.png)

</TabItem>

</Tabs>  

Funkcja **Kosz** pozwala przeglądać i zarządzać plikami, które zostały usunięte z Chmury OsmAnd. Ma na celu zapobieganie przypadkowemu usunięciu plików i nieodwracalnej utracie danych.

- **Wyświetl pliki**. *Kosz* wyświetla listę wszystkich wcześniej usuniętych plików z folderu *Zmiany w chmurze*. Wszystkie pliki zawierają informacje o dacie i godzinie ich usunięcia. Są one pogrupowane według miesięcy i posortowane od najnowszych usuniętych do najstarszych plików pozostałych w Koszu.
- **Opróżnij Kosz**.  

    ![Kosz w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_trash_3_andr.png)  

    Aby zwolnić miejsce zajmowane przez wszystkie pliki usunięte z Chmury, możesz użyć funkcji *Opróżnij Kosz*. Jest ona dostępna z *menu z trzema kropkami* w prawym górnym rogu ekranu Kosza. Pliki są usuwane na stałe, bez możliwości ich przywrócenia.

- **Zarządzanie pojedynczymi plikami**.  

    ![Kosz w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_trash_4_andr.png)  

    - *<Translate ios="true" ids="restore_from_trash"/>*. Dzięki tej funkcji możesz przywrócić pliki do Chmury OsmAnd. Po dotknięciu wybrany plik jest przenoszony z Kosza do sekcji *Zmiany* do folderu *Chmura*.
    - *<Translate ios="true" ids="download_to_device"/>*. Ta funkcja pozwala pobrać plik na urządzenie. Jeśli w folderze znajduje się wybrany plik o tej samej nazwie, wyświetlone zostanie okno dialogowe *Plik już istnieje*, w którym można wybrać opcję działania: *Zastąp* lub *Zachowaj oba*.
    - *<Translate ios="true" ids="shared_string_delete_immediately"/>*. Ta funkcja pozwala na trwałe usunięcie wybranego pliku bez możliwości jego przywrócenia. Należy zachować ostrożność podczas korzystania z tej funkcji, ponieważ operacja jest nieodwracalna.


## Ustawienia {#settings}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings"/>*

![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/deletion_option_new.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings"/>*

![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_ios_3-2.png)  

</TabItem>

</Tabs>

Ta sekcja służy do edycji i zarządzania Chmurą OsmAnd.  


### Wybierz dane do kopii zapasowej {#select-data-to-back-up}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,backup_data"/>*

![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_3.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,backup_data"/>*

![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_ios_10.png)  

</TabItem>

</Tabs>

W tym menu możesz wybrać, które dane i foldery mają być przesyłane do Chmury:

1. **Ustawienia**. Ta zakładka obejmuje wszystkie Twoje ustawienia, takie jak ogólne preferencje, określone profile, szybkie akcje, POI i ustawienia unikania dróg.

2. **Moje miejsca**. Ta zakładka zawiera dane z menu [Moje miejsca](../personal/myplaces), w tym ulubione, dołączone multimedia (tylko Android), ścieżki, notatki OSM, znaczniki i inne elementy.

3. **Zasoby**. Tutaj możesz wybrać tworzenie kopii zapasowych zasobów, takich jak ulubione, informacje o trasach, komunikaty głosowe i dodatkowe elementy.

Wszystkie [mapy](../start-with/download-maps.md) są przechowywane na urządzeniu, na którym zostały wcześniej pobrane. Chmura OsmAnd przechowuje tylko informacje o tym, jakie masz mapy i datę ich ostatniej modyfikacji.

Wyłączenie kopii zapasowej dla określonego typu danych po prostu zatrzymuje jego synchronizację z Chmurą. Twoje istniejące dane pozostają przechowywane i mogą być ponownie zarchiwizowane później, jeśli to potrzebne.


### Zarządzaj przestrzenią dyskową {#manage-storage}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,backup_version_history"/>*

![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_19-1.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,manage_storage"/>*

![Ekran danych kopii zapasowej na iOS](@site/static/img/personal/osmand-cloud/cloud_ios_13.png)  

</TabItem>

</Tabs>  

Sekcja menu **<Translate android="true" ids="backup_version_history"/>** (Android) / **<Translate ios="true" ids="manage_storage"/>** (iOS) wyświetla informacje o tym, ile z 3,15 gigabajtów pamięci w *Ustawieniach*, *Moich miejscach* i *Zasobach* jest używane. Możesz wyświetlić rozmiar przechowywanych danych dla każdego typu i usunąć je z Chmury OsmAnd, jeśli to potrzebne. 

Usunięcie danych z Chmury nie wpływa na ich status kopii zapasowej ani na lokalne kopie na urządzeniu. Wszystkie usunięte elementy pozostają dostępne w Koszu przez 30 dni i mogą być przywrócone w tym okresie.

### Automatyczna kopia zapasowa {#auto--backup}

<InfoAndroidOnly />

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,auto_backup_title"/>*

![Automatyczna kopia zapasowa na Androidzie](@site/static/img/personal/osmand-cloud/auto_backup_android.png)

Automatyczna kopia zapasowa automatycznie zapisuje wybrane dane OsmAnd do Chmury w regularnych odstępach czasu, gdy aplikacja jest aktywna. Pomaga to chronić Twoje dane i utrzymywać ich synchronizację między urządzeniami korzystającymi z tego samego konta. Ekran automatycznej kopii zapasowej jest podzielony na trzy rozwijane sekcje: *Ustawienia*, *Moje miejsca* i *Zasoby*.

Zachowanie automatycznej kopii zapasowej:

- Automatyczna kopia zapasowa uruchamia się około co godzinę, gdy OsmAnd działa na pierwszym planie. Ten interwał nie jest obecnie regulowany w aplikacji. Można go zmienić, importując plik .osf.
- Automatyczna kopia zapasowa może rozpocząć się po otwarciu lub powrocie do ekranu mapy.
- Oprócz zaplanowanych uruchomień, automatyczna kopia zapasowa może również rozpocząć się po zmianach w niektórych typach danych (na przykład Ulubionych), używając włączonych typów kopii zapasowych w ustawieniach automatycznej kopii zapasowej.
- Możesz włączać/wyłączać każdy element lub całe sekcje niezależnie.
- Twoje dane pozostają dostępne lokalnie, nawet jeśli automatyczna kopia zapasowa jest wyłączona.


### Konto {#account}

![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_9-1.png)

Ta sekcja zawiera informacje o tym, które z Twoich kont jest połączone z Chmurą OsmAnd i zawiera przycisk wylogowania. Aby utworzyć kopię zapasową lub przywrócić dane, będziesz musiał zalogować się ponownie.


### Opcja usunięcia {#deletion-option}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,backup_danger_zone"/>*

![Chmura OsmAnd](@site/static/img/personal/osmand-cloud/cloud_8.png)   ![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_7.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,backup_danger_zone"/>*

![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_ios_11.png)   ![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_ios_12.png)

</TabItem>

</Tabs>  

Działania, które można wykonać w sekcji **Strefa niebezpieczna** w menu Ustawienia, są nieodwracalne i dlatego wymagają szczególnej uwagi.

1. **Usuń wszystkie moje dane**. Ta opcja pozwala usunąć wszystkie dane wcześniej przesłane do Chmury OsmAnd, w tym całą historię wersji. Pamiętaj, że po usunięciu tych danych nie można ich przywrócić.

2. **Usuń stare wersje**. Ta opcja umożliwia usunięcie historii zmian dla wcześniej przesłanych danych. Bieżąca wersja danych zostanie zachowana na serwerze, ale nie będzie można powrócić do poprzednich wersji.

3. **Usuń konto**. Aby usunąć konto, należy przejść przez proces weryfikacji. Jednorazowe hasło do potwierdzenia zostanie wysłane na Twój adres e-mail zarejestrowany w Chmurze OsmAnd.
    - Wszystkie dane z Chmury OsmAnd zostaną usunięte. Dane na urządzeniu pozostaną nienaruszone.
    - Twoje konto i wszystkie jego szczegóły zostaną usunięte.
    - Urządzenia dodatkowe zostaną wylogowane z Chmury OsmAnd i utracą dostęp do płatnych funkcji.  

    ![Chmura OsmAnd](@site/static/img/personal/osmand-cloud/cloud_deletion_2_andr.png)


## Lista zmian {#list-of-changes}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_11.png)  

</TabItem>

<TabItem value="ios" label="iOS">

![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_ios_9-1.png)  

</TabItem>

</Tabs>  

W sekcji [Ostatnia synchronizacja](#last-sync) rozwijanego menu dotknij dowolnego elementu, aby otworzyć sekcję Zmiany. Ta sekcja zawiera trzy zakładki wyświetlające wszystkie dostępne zmiany do edycji. Jeśli lista jest pusta, od ostatniej synchronizacji nie nastąpiły żadne zmiany.

- Każdy element na liście **Zmian** zawiera **datę i dokładny czas** ostatniej synchronizacji, a także opcje natychmiastowego pobrania lub przesłania odpowiedniej wersji.

- **Pobieranie zmian z chmury spowoduje nadpisanie zmian lokalnych**. Podobnie, przesłanie danych lokalnych usuwa odpowiednie zmiany z wersji w chmurze.

- W każdej zakładce dane są **sortowane według typu i alfabetycznie**, aby pomóc Ci szybko znaleźć określone elementy, zwłaszcza podczas zarządzania wieloma plikami w Chmurze OsmAnd.


### Lokalne i Chmura {#local-and-cloud}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,cloud_recent_changes,download_tab_local"/> / <Translate android="true" ids="shared_string_cloud"/>*

![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,cloud_recent_changes,download_tab_local"/> / <Translate ios="true" ids="shared_string_cloud"/>*

![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_ios_6.png)  

</TabItem>

</Tabs>

- **Lokalne** - Możesz zsynchronizować wszystkie zmiany lokalne, które nie są jeszcze w chmurze, dotykając **Prześlij wszystko**. Alternatywnie możesz przesłać określone zmiany, wybierając je z listy i wybierając **Prześlij wersję lokalną**.  

    Zmiany, które zostały pomyślnie przesłane do chmury, są automatycznie usuwane z zakładki *Zmiany → Lokalne* po określonym czasie.  

- **Chmura** - Zakładka **Chmura** wyświetla listę zmian dostępnych do pobrania z chmury. Możesz pobrać wszystkie zmiany naraz za pomocą przycisku na dole ekranu lub pobrać je pojedynczo.  


### Konflikty {#conflicts}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,cloud_recent_changes,cloud_conflicts"/>*

![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_13-2.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,cloud_recent_changes,cloud_conflicts"/>*

![Zmiany w Chmurze OsmAnd](@site/static/img/personal/osmand-cloud/cloud_ios_7.png)  

</TabItem>

</Tabs>

**Konflikt** występuje, gdy **wersja lokalna** i **wersja w chmurze** pliku nie pasują do siebie.  

- Możesz albo **zastąpić wersję w chmurze** zmianami lokalnymi, albo **pobrać wersję z chmury** na swoje urządzenie.

- Gdy konflikt zostanie rozwiązany, jest on automatycznie usuwany z listy. Przetwarzanie zwykle zajmuje tylko kilka chwil.

- Dotknięcie pliku w folderze **Konflikty** wyświetla szczegóły dotyczące wersji **Lokalnej** i **w Chmurze**, w tym czasy ostatniej modyfikacji i przesłania.

- Możesz wybrać jedną z następujących akcji:  
  - **Prześlij wersję lokalną** – Zastępuje wersję w chmurze plikiem lokalnym.  
  - **Pobierz wersję z chmury** – Zastępuje plik lokalny wersją z chmury.


<!--
## Action Guides {#action-guides}

- Restore your data after purchases expire.
- It is absolutely crucial that your Cloud account be registered on the device where the purchase was originally made.
- Access for one more year after the subscription ends.

:::tip
If you have problems with the registration of your account:

- Check if you are registering on the device on which the purchase was made.
- You need to have an active Internet connection.

:::  
-->

## Powiązane artykuły {#related-articles}

- [Zakupy na Androida](../purchases/android.md)
- [Zakupy na iOS](../purchases/ios.md)
- [Zakupy wieloplatformowe](../purchases/cross.md)
- [Mapy i zasoby](../personal/maps-resources.md)