---
source-hash: 2df0aa40fa745d7bea67d053fadad8f1edc6460aba5fef619aa49fec471a010e
sidebar_position: 1
title:  Konfiguracja ekranu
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

Menu **Konfiguracja ekranu** w OsmAnd pozwala dostosować interfejs mapy poprzez dodawanie i rozmieszczanie widżetów, przycisków i szybkich akcji na wielu panelach.

Możesz:

- Dodawać widżety [informacyjne](../widgets/info-widgets.md), [nawigacyjne](../widgets/nav-widgets.md) i [związane ze znacznikami](../widgets/markers.md).
- Dodawać lub edytować [Szybkie akcje](../widgets/quick-action.md), [Przyciski niestandardowe](../widgets/quick-action.md#custom-buttons) i [Przyciski domyślne](../widgets/map-buttons.md).
- Organizować widżety w panelach (górnym, dolnym, lewym, prawym, środkowym).
- Tworzyć wiele **stron** w panelach bocznych, wybierać rozmiar widżetów.
- Wybierać wysokość wiersza i przełączać ikony widżetów.
- Dostosowywać [wygląd panelu widżetów](#widget-panel-appearance).

Wszystkie widżety są [zależne od profilu](../personal/profiles.md) — każdy profil ma swój własny układ, kolejność, widoczność i ustawienia.


<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*  

![Menu Konfiguracja ekranu](@site/static/img/widgets/configure_screen_overview.webp)  ![Menu Konfiguracja ekranu](@site/static/img/widgets/configure_screen_overview_2.webp)  

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*  

![Menu Konfiguracja ekranu](@site/static/img/widgets/configure_screen_overview_ios.webp)  

</TabItem>

</Tabs>


## Panele widżetów {#widget-panels}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_widgets"/>*  

![Konfiguracja ekranu](@site/static/img/widgets/configure_screen_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_widgets"/>*  

![Konfiguracja ekranu](@site/static/img/widgets/configure_screen_ios.png)

</TabItem>

</Tabs>

OsmAnd pozwala na organizację interfejsu mapy za pomocą konfigurowalnych paneli widżetów.  
Możesz dodawać, zmieniać kolejność, grupować i usuwać widżety w następujących panelach:

- **Panel górny**
- **Panel dolny**
- **Panel lewy**
- **Panel prawy**

Każdy panel obsługuje różne zachowania układu:

- **Panele górny i dolny** wyświetlają widżety w wierszach. Możesz umieścić jeden lub dwa widżety w wierszu i w razie potrzeby dodać wiele wierszy.
- **Panele lewy i prawy** obsługują wiele stron. Możesz grupować widżety na osobnych stronach i przełączać się między nimi.


### Katalog widżetów {#widgets-catalog}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu Konfiguracja ekranu](@site/static/img/widgets/configure_screen_widgets_panels_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu Konfiguracja ekranu](@site/static/img/widgets/configure_screen_widgets_panels_ios.png)

</TabItem>

</Tabs>

***Widżety nawigacyjne:***  

- [Namiar](../widgets/nav-widgets.md#bearing-widget).  
    Ten zestaw pokazuje bezwzględny lub względny namiar na cel w jednostkach kątowych.  
    Zawiera 3 widżety: *Namiar względny*, *Namiar magnetyczny*, *Namiar rzeczywisty*.

- [Profil wysokości](../widgets/nav-widgets#elevation-widget) (*Tylko góra/dół*, *Tylko Android*).  
    Wyświetla profil wysokości i nachylenie trasy.

- [Pasy ruchu](../widgets/nav-widgets#lanes) (*Tylko góra/dół*).  
    Wizualne prowadzenie po pasach ruchu.

- [Pasek znaczników mapy](../widgets/markers.md#configure-marker-widgets) (*Tylko góra/dół*).  
    Pokazuje odległość/kierunek do zapisanych znaczników.  
    Możliwość konfiguracji dla 1 lub 2 znaczników.

- [Punkt nawigacyjny](../widgets/nav-widgets.md#navigation-points).  
    Zestaw pokazuje pozostałą odległość do celu, punktu pośredniego, czas przybycia do punktu pośredniego lub czas podróży dla obliczonej trasy.  
    Zawiera 4 widżety: [Odległość do celu](../widgets/nav-widgets.md#distance-to-destination), [Odległość do punktu pośredniego](../widgets/nav-widgets.md#distance-to-intermediate), [Czas do punktu pośredniego](../widgets/nav-widgets.md#time-to-intermediate), [Czas do celu](../widgets/nav-widgets.md#time-to-destination).

- [Manewry na trasie](../widgets/nav-widgets.md#next-turn) (*Tylko panel lewy/prawy*).  
    Ten zestaw jest aktywowany podczas nawigacji i pokazuje odległość oraz strzałkę do następnego manewru.  
    Zawiera 3 widżety: *Następny zakręt*, *Następny zakręt (mały)*, *Drugi następny zakręt*.

- [Ograniczenie prędkości](../widgets/nav-widgets.md#speed-limit).  
    Wyświetla aktualne ograniczenie prędkości na drodze.

- [Prędkościomierz](../widgets/info-widgets.md#speedometer).  
    Pokazuje aktualną prędkość na podstawie danych GPS oraz ograniczenie prędkości na podstawie danych z [OpenStreetMap](https://wiki.openstreetmap.org/wiki/Key:maxspeed).

- [Nazwa ulicy](../widgets/nav-widgets#street-name) (*Tylko góra/dół*).  
    Wyświetla bieżącą lub nadchodzącą ulicę.

<br/>

***Widżety informacyjne:***

- [Wysokość](../widgets/info-widgets.md#altitude-widgets).  
    Zestaw wyświetla wysokość nad poziomem morza dla bieżącej lokalizacji lub dla bieżącego centrum mapy.  
    Zawiera 2 widżety: *Wysokość: bieżąca lokalizacja*, *Wysokość: centrum mapy*.

- [Średnia prędkość](../widgets/info-widgets.md#average-speed).  
    Pokazuje średnią prędkość bieżącej podróży.

- [Poziom baterii](../widgets/info-widgets.md#battery-level).  
    Wyświetla poziom naładowania baterii urządzenia.

- [Widżety współrzędnych](../widgets/info-widgets#coordinates-widget) (*Tylko góra/dół*).  
    Ten zestaw wyświetla współrzędne geograficzne bieżącej geolokalizacji.  
    Zawiera 2 widżety: *Współrzędne: centrum mapy*, *Współrzędne: bieżąca lokalizacja*.

- [Bieżąca prędkość](../widgets/info-widgets.md#current-speed).  
    Wyświetla prędkość z czujnika GPS.

- [Bieżący czas](../widgets/info-widgets.md#current-time).  
    Wyświetla bieżący czas systemowy.

- [Współczynnik schodzenia](../widgets/info-widgets.md#glide-ratio).  
    Widżety pokazują współczynnik schodzenia do celu oraz średni współczynnik schodzenia dla bieżącego lotu.  
    Zawiera 2 widżety: *Współczynnik schodzenia do celu*, *Średni współczynnik schodzenia*.

- [Informacje GPS](../widgets/info-widgets.md#gps-info) (*Tylko Android*).  
    Pokazuje liczbę wykrytych satelitów.

- [Znaczniki mapy](../widgets/markers.md).  
    Zestaw pokazuje odległość lub szacowany czas przybycia (ETA) dla pierwszych dwóch znaczników na [liście](https://osmand.net/docs/user/personal/markers#itinerary-list).  
    Zawiera 2 widżety: *Pierwszy znacznik*, *Drugi znacznik*.

- [Linijka promienia](../widgets/info-widgets.md#radius-ruler).  
    Pokazuje odległość między Twoją lokalizacją a punktem na mapie, otoczonym przez narzędzie [Linijka promienia](../widgets/radius-ruler.md).

- [Wschód, zachód słońca](../widgets/info-widgets.md#sun-position).  
    Pokazuje czas następnego wschodu lub zachodu słońca dla centrum mapy.  
    Zawiera 2 widżety: *Wschód słońca*, *Zachód słońca*.

<br/>

***Widżety oparte na wtyczkach:***  

- [Notatki audio/wideo](../widgets/info-widgets.md#audiovideo-notes-widget).  
    Szybki dostęp do nagrywania multimediów.  
    Zawiera 4 widżety: *Na żądanie*, *Nagraj dźwięisko*, *Nagraj wideo*, *Zrób zdjęcie*.

- [Widżety deweloperskie](../widgets/info-widgets.md#developer-widgets).  
    Wyświetla opcjonalne informacje.  
    Zawiera 5 widżetów: *FPS renderowania mapy*, *Nachylenie kamery*, *Wysokość kamery*, *Poziom powiększenia*, *Odległość od kamery do celu*, *Dostępna pamięć RAM*.  

- [Widżety czujników zewnętrznych](../widgets/info-widgets.md#external-sensors-widgets).  
    Zestaw pomaga śledzić dane z czujników BLE/ANT+ w czasie rzeczywistym.  
    Zawiera 6 widżetów: *Tętno*, *Moc roweru* (*Tylko Android*), *Kadencja roweru*, *Prędkość roweru*, *Dystans roweru*, *Temperatura*.

- [Mapillary](../widgets/info-widgets.md#mapillary-widget).  
    Otwiera aplikację Mapillary do przeglądania zdjęć na poziomie ulicy.

- [Status OsmAnd Tracker](../widgets/info-widgets.md#tracker-widget).  
    Szybki dostęp do aplikacji [OsmAnd Tracker](https://play.google.com/store/apps/details?id=net.osmand.telegram).

- [Widżet parkowania](../widgets/info-widgets.md#parking-widget).  
    Odległość od środka ekranu do zapisanej lokalizacji parkingu.

- [Nagrywanie trasy](../widgets/info-widgets.md#trip-recording-widgets).  
    Uruchamia i zatrzymuje nagrywanie śladu oraz wyświetla dane nagrywania śladu.  
    Zawiera 4 widżety: *Dystans*, *Czas trwania*, *Podjazd*, *Zjazd*.

- [Pogoda](../widgets/info-widgets.md#weather-widgets).  
    Wyświetla szczegółowe informacje o pogodzie.  
    Zawiera 5 widżetów: *Temperatura*, *Ciśnienie powietrza*, *Wiatr*, *Zachmurzenie*, *Opady*.

:::note Widżety zależne od panelu

- Dostępne tylko w **panelach górnym i dolnym** i muszą być umieszczone w osobnych wierszach: *Widżety współrzędnych, Widżet profilu wysokości, Widżet pasów ruchu, Pasek znaczników mapy, Widżet nazwy ulicy*.
- Dostępne tylko w **panelach lewym i prawym**: *Manewry na trasie*.

:::


### Wiersze {#rows}


<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu Konfiguracja ekranu](@site/static/img/widgets/configure_screen_widgets_rows_1_andr.png)  ![Menu Konfiguracja ekranu](@site/static/img/widgets/configure_screen_widgets_rows_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu Konfiguracja ekranu](@site/static/img/widgets/configure_screen_widgets_rows_1_ios.png)  ![Menu Konfiguracja ekranu](@site/static/img/widgets/configure_screen_widgets_rows_ios.png) 

</TabItem>

</Tabs>

Funkcja **Tryb wierszy** pozwala na dodanie dowolnej liczby wierszy do paneli górnego i dolnego. Możesz wyświetlać wiele widżetów w jednym wierszu, zwiększając ilość widocznych informacji.

***Jak konfigurować wiersze:***

- **Dodaj widżety**: Dotknij przycisku *Plus* (Android) lub *Dodaj widżet* (iOS), a następnie wybierz z listy dostępnych widżetów.
- **Zmień kolejność widżetów**: Dotknij przycisku *Ołówek* (Android) lub *Edytuj* (iOS), aby zmienić układ widżetów.
- **Dodaj wiersze**: Dotknij przycisku *Dodaj wiersz*, aby utworzyć nowe wiersze dla swoich widżetów.
- **Przenieś widżety**: Przeciągnij widżety między różnymi wierszami.
- **Dostęp do ustawień widżetu**: Dotknij ikony *"i"* (Android) lub strzałki *">"* (iOS), aby otworzyć ustawienia widżetu.
- **Zapisz zmiany**: Dotknij *Zastosuj* (Android) lub *Gotowe* (iOS), aby zapisać układ.


#### Typy i ograniczenia widżetów {#widget-types-and-restrictions}

Tryb ten pozwala na dodanie **więcej niż jednego widżetu w jednym wierszu** na panelach górnym i dolnym, aby wyświetlić tyle informacji, ile potrzeba.  

- **Widżety złożone**. W jednym wierszu można dodać tylko jeden widżet złożony. Należą do nich:
    - [Pasek znaczników mapy (*Tylko Android*)](../widgets/markers.md#configure-marker-widgets)
    - [Nazwa ulicy](../widgets/nav-widgets#street-name)
    - [Widżety współrzędnych](../widgets/info-widgets#coordinates-widget)
    - [Pasy ruchu](../widgets/nav-widgets#lanes)
    - [Profil wysokości (*Tylko Android*)](../widgets/nav-widgets#elevation-widget)
    - [Manewry na trasie](../widgets/nav-widgets.md#next-turn)

- **Widżety proste**. W jednym wierszu można dodać wiele prostych widżetów. Widżety te mogą wyświetlać *Nazwę*, *Jednostki miary*, *Wartość* i *Ikonę*. 

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Obrys widżetu Android](@site/static/img/widgets/simple_widgets_andr.png) 

</TabItem>

<TabItem value="ios" label="iOS">  

![Obrys widżetu iOS](@site/static/img/widgets/simple_widgets_ios.png) 

</TabItem>

</Tabs>


### Strony {#pages}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate android="true" ids="map_widget_left"/> → Edytuj → Dodaj stronę*  

![Strona widżetu](@site/static/img/widgets/widget_page_1_andr.png) ![Strona widżetu](@site/static/img/widgets/widget_page_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate ios="true" ids="map_widget_left"/> → Edytuj → Dodaj stronę*

![Strona widżetu](@site/static/img/widgets/widget_page_1_ios.png) ![Strona widżetu](@site/static/img/widgets/widget_page_2_ios.png)  

</TabItem>

</Tabs>

Widżety w prawym i lewym panelu można grupować w **Strony**. Funkcja **Tryb stron** pozwala na dodanie 5 stron do lewego i prawego panelu.

***Jak konfigurować wiersze:***

- **Dodaj stronę**. Przejdź do ustawień panelu lewego/prawego i dotknij *Edytuj → Dodaj stronę*.
- **Organizuj widżety według stron**. Ta funkcja jest przydatna, gdy potrzebne są różne zestawy widżetów do różnych zadań, takich jak nawigacja w porównaniu z przeglądaniem mapy.
- Strony pozwalają tworzyć **zestawy widżetów** dla określonych scenariuszy, poprawiając przepływ pracy i zmniejszając bałagan.


## Ustawienia widżetu {#widget-settings}

![Menu Konfiguracja ekranu](@site/static/img/widgets/configure_screen_widgets_settings_1_andr.png)   ![Menu Konfiguracja ekranu](@site/static/img/widgets/configure_screen_widgets_settings_2_andr.png)

Te ustawienia dotyczą tylko wybranego widżetu.

1. **Opcje rozmiaru widżetu** (*dla wszystkich paneli*):  
    Możesz dostosować rozmiar **Prostych widżetów** w **panelach górnym, dolnym, lewym i prawym**:

    - **Mały**. Idealny do kompaktowych wyświetlaczy, oszczędzając więcej miejsca na ekranie dla map.
    - **Średni** (*domyślny rozmiar widżetu*). Równoważy widoczność i wykorzystanie przestrzeni.
    - **Duży**. Zapewnia większe, bardziej widoczne informacje w widżecie.  

2. **Ukrywanie ikon widżetów** (*dla paneli górnego i dolnego*):

    - Poprawia czytelność i maksymalizuje przestrzeń na ważne dane.
    - Szczególnie przydatne przy wyświetlaniu wielu widżetów w tym samym **wierszu**.

3. **Widoczność etykiet tekstowych widżetów**

    - Widoczność etykiet tekstowych zależy od rozmiaru widżetu i lokalizacji panelu. W rozmiarach Średni i Duży etykiety są zawsze wyświetlane.
    - W rozmiarze Mały etykiety nie są pokazywane w panelach Lewy i Prawy. W panelach Górny i Dolny etykieta może być automatycznie ukryta (gdy jest umieszczona po prawej stronie), aby zachować pełną widoczność wartości liczbowych.
    - Nie ma oddzielnej opcji do włączania lub wyłączania etykiet tekstowych.

<!--
3. **Hiding widget text labels**:

    - Automatically hides text labels to keep numeric information fully visible in compact layouts.
    - Helps maintain a clean and readable widget arrangement when space is limited.  
--> 

4. **Indywidualny rozmiar dla różnych wierszy** (*dla wszystkich paneli*):

    - Widżety można indywidualnie dopasowywać, dostosowując rozmiar wiersza i kolumny.
    - **UWAGA:** Zmiana rozmiaru jednego widżetu w wierszu/kolumnie spowoduje zmianę rozmiaru wszystkich widżetów w tym wierszu/kolumnie.

5. **Aby zmienić rozmiar widżetu i widoczność ikony:**

    - Wybierz widżet, który już dodałeś do panelu.  
    - Dotknij ikony *Ustawienia* po prawej stronie pola widżetu.
    - Dotknij ustawienia *Rozmiar* i wybierz jeden z dostępnych rozmiarów.
    - Przełącz na pozycję Wyłączone w polu *Pokaż ikonę*.


## Wygląd panelu widżetów {#widget-panel-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_appearance"/>*

![Wygląd panelu widżetów](@site/static/img/widgets/widget_appearance.webp) ![Wygląd panelu widżetów](@site/static/img/widgets/widget_appearance_2.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_appearance"/>*

![Wygląd panelu widżetów](@site/static/img/widgets/widget_appearance_ios.webp) ![Wygląd panelu widżetów](@site/static/img/widgets/widget_appearance_2_ios.webp)

</TabItem>

</Tabs>

Ustawienia wyglądu pozwalają dostosować wygląd wszystkich widżetów w wybranym panelu. Każdy panel (*Górny*, *Dolny*, *Lewy*, *Prawy*) ma własne ustawienia wyglądu.

1. **Wysokość**. Kontroluje wysokość widżetów w wybranym panelu. Dla paneli Lewy i Prawy to ustawienie zmienia **Wysokość widżetu**. Dla paneli Górny i Dolny zmienia **Wysokość wiersza**. Dostępne opcje: *Oryginalna (domyślna)*, *Mała*, *Średnia*, *Duża*.

2. **Ikona**. Kontroluje widoczność ikony. Dostępne opcje: *Oryginalna (domyślna)*, *Włączona*, *Wyłączona*. 

3. **Kolor tekstu**. Zmienia kolor głównego tekstu widżetu. Dostępne opcje: *Domyślny*, *Automatyczny*, *Niestandardowy*. Gdy wybrano **Niestandardowy**, możesz skonfigurować oddzielne kolory dla trybów **Dzień** i **Noc**. Podgląd na żywo wyświetla wybrane kolory przed ich zastosowaniem.

4. **Kolor tekstu dodatkowego**. Zmienia kolor nazw widżetów i jednostek. Dostępne opcje: *Domyślny*, *Automatyczny*, *Niestandardowy*.

5. **Kolor tła**. Zmienia kolor tła widżetów w wybranym panelu. Dostępne opcje: *Domyślny*, *Przezroczysty*, *Niestandardowy*.

:::tip Zakup
Niestandardowy kolor tła to [funkcja płatna](../purchases/index.md).  
:::

6. **Podgląd**. Obszar podglądu pokazuje, jak będą wyglądać widżety z aktualnie wybranymi ustawieniami wyglądu.

7. **Kopiowanie ustawień wyglądu:**

    - Dotknij menu ⋮ w prawym górnym rogu.
    - Wybierz Kopiuj z.
    - Wybierz jedną z następujących opcji: *Inny profil* lub *Jeden z pozostałych paneli*.

8. **Przywróć domyślne**. Przywraca wszystkie ustawienia wyglądu wybranego panelu do wartości domyślnych.

    - *Android*. Dotknij ikony resetowania w prawym górnym rogu.
    - *iOS*. Dotknij *Przywróć domyślne* u dołu ekranu i potwierdź akcję.


## Dostosowywanie paneli {#panels-customization}

### Menu kontekstowe widżetu {#widget-context-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu kontekstowe widżetu](@site/static/img/widgets/widget_context_menu_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu kontekstowe widżetu](@site/static/img/widgets/widget_context_menu_ios_new.png)

</TabItem>

</Tabs>

**Menu kontekstowe widżetu** zapewnia szybki sposób zarządzania i konfigurowania widżetów bezpośrednio z ekranu mapy. Możesz uzyskać do niego dostęp poprzez ***długie dotknięcie*** dowolnego widżetu, aby dostosować układ widżetów bez opuszczania mapy.


- **Dodaj widżet po prawej/lewej** (tylko dla *paneli górnego i dolnego*)
    - Wybierz pozycję dla nowego widżetu względem bieżącego.
    - Wybierz widżet z listy [Dostępne widżety](#widgets-catalog).

- **Dodaj widżet powyżej/poniżej** (tylko dla *paneli lewego i prawego*)
    - Wybierz, czy umieścić nowy widżet powyżej, czy poniżej bieżącego widżetu.
    - Dotknij wymaganego widżetu na liście, aby dodać go w określonym miejscu.

- **Ustawienia**
    - Dostęp do ustawień widżetu (jeśli są dostępne), aby dostosować jego wygląd lub zachowanie.

- **Usuń**
    - Usuń widżet z panelu.
    - Monit o potwierdzenie zapewnia, że działanie jest zamierzone.

- **Pokaż ślad na mapie** 
    - Dostępne dla widżetów [Nagrywanie trasy](../plugins/trip-recording.md).
    - Wyświetla aktualnie nagrywany ślad na mapie.

- **Zresetuj średnią prędkość** (przykład *akcji specyficznych dla widżetu*)
    - Dostępne dla widżetu [Średnia prędkość](../widgets/info-widgets.md#average-speed).
    - Długie dotknięcie, aby natychmiast zresetować wartość prędkości podczas podróży.


### Kopie widżetów {#copies-of-widgets}

*Menu OsmAnd → Konfiguracja ekranu → Widżety → Panel*  

![Duplikat widżetu](@site/static/img/widgets/widget_dublicate.png)  

OsmAnd pozwala na dodawanie wielu instancji tego samego widżetu do różnych paneli lub stron. Ta funkcja jest szczególnie przydatna, gdy potrzebujesz spójnych informacji w różnych widokach lub profilach.  

***Jak duplikować widżety:***

- **Dodaj widżet**. Przejdź do: *Menu OsmAnd → Konfiguracja ekranu → Widżety → Panel →* **Dodaj** *widżet*.
- **Duplikuj za pomocą menu kontekstowego**. Dotknij widżetu i wybierz **Duplikuj** z listy akcji.
- **Metoda alternatywna**. Wybierz ten sam widżet z listy *Dostępne widżety* i dotknij *Dodaj*.


### Przenieś lub usuń {#move-or-delete}

*Menu OsmAnd → Konfiguracja ekranu → Widżety → Panel*  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu Konfiguracja ekranu](@site/static/img/widgets/configure_screen_remove_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu Konfiguracja ekranu](@site/static/img/widgets/configure_screen_remove_ios.png) 

</TabItem>

</Tabs>

Możesz zmieniać układ lub usuwać widżety z ekranu aplikacji za pomocą trybu **Edycja**.  

***Jak przenieść widżet:***

- Przejdź do: *Menu OsmAnd → Konfiguracja ekranu → Widżety → Panel → przycisk Edytuj*.
- Długo dotknij **ikony po prawej stronie** widżetu.
- Przeciągnij go na wymaganą pozycję na liście widżetów.

***Jak usunąć widżet:***  

- Postępuj tak samo jak powyżej.
- Dotknij **ikony minusa** po lewej stronie nazwy widżetu.
- Potwierdź usunięcie po wyświetleniu monitu.


## Układ ekranu mapy {#map-screen-layout}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*

![Układ ekranu mapy](@site/static/img/widgets/map_screen_layout_1.png) ![Układ ekranu mapy](@site/static/img/widgets/map_screen_layout_2.png)

Ustawienie **Układ ekranu mapy** pozwala kontrolować, jak panele widżetów są rozmieszczone na ekranie mapy. Pomaga zapobiegać nakładaniu się widżetów i przycisków oraz poprawia wykorzystanie przestrzeni na ekranie, zwłaszcza podczas przełączania między orientacjami pionową a poziomą.

Możesz otworzyć ustawienia układu ekranu mapy z menu Konfiguracja ekranu, bezpośrednio z akcji na ekranie lub za pośrednictwem menu z trzema kropkami.

</TabItem>

<TabItem value="ios" label="iOS"> 

Przejdź do: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/>*

![Układ ekranu mapy](@site/static/img/widgets/map_screen_layout_ios.webp) ![Układ ekranu mapy](@site/static/img/widgets/map_screen_layout_ios_2.webp) 

Ustawienia układu ekranu mapy pozwalają kontrolować, jak panele widżetów są rozmieszczone na ekranie mapy w orientacji **<Translate ios="true" ids="map_orientation_portrait"/>** i **<Translate ios="true" ids="map_orientation_landscape"/>**. Aby wybrać, jak orientacje współdzielą elementy ekranu, dotknij **⋮** i wybierz **<Translate ios="true" ids="screen_elements"/>**.

</TabItem>

</Tabs>

### Pojedynczy i oddzielne układy / Elementy ekranu {#single-and-separate-layouts}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → ⋮ → <Translate android="true" ids="map_screen_layout"/>*

![Układ ekranu mapy](@site/static/img/widgets/screen_layout_single.png) ![Układ ekranu mapy](@site/static/img/widgets/screen_layout_separate.png)

OsmAnd obsługuje dwa tryby układu dla ekranu mapy:
- **<Translate android="true" ids="single_layout"/>** – używa tego samego układu widżetów dla wszystkich orientacji ekranu. Ta opcja jest wybrona domyślnie.
- **<Translate android="true" ids="separate_layouts"/>** – pozwala skonfigurować różne układy widżetów dla orientacji pionowej i poziomej.

Gdy włączone są oddzielne układy, zmiany wprowadzone w jednej orientacji nie wpływają na drugą. Jest to przydatne, jeśli chcesz zoptymalizować ekran mapy w różny sposób dla użytku w orientacji pionowej i poziomej.

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → ⋮ → <Translate ios="true" ids="screen_elements"/>*

![Układ ekranu mapy](@site/static/img/widgets/screen_shared.webp) ![Układ ekranu mapy](@site/static/img/widgets/screen_independent.webp)

Ustawienie **<Translate ios="true" ids="screen_elements"/>** określa, czy orientacje **<Translate ios="true" ids="map_orientation_portrait"/>** i **<Translate ios="true" ids="map_orientation_landscape"/>** używają tych samych elementów ekranu, czy niezależnych zestawów:

- **<Translate ios="true" ids="screen_elements_shared"/>** – orientacja pozioma używa tych samych elementów ekranu co pionowa. Zmiany w jednej orientacji dotyczą obu. Ta opcja jest wybrana domyślnie.
- **<Translate ios="true" ids="screen_elements_independent"/>** – orientacje pionowa i pozioma mają niezależne zestawy elementów ekranu. Zmiany wprowadzone w jednej orientacji nie wpływają na drugą.

Dotknij **✓**, aby zastosować wybraną opcję.

Gdy wybrano **<Translate ios="true" ids="screen_elements_independent"/>**, panele widżetów i wygląd paneli widżetów są konfigurowane oddzielnie dla każdej orientacji.

</TabItem>

</Tabs>


### Zakładki pionowa i pozioma {#portrait-and-landscape-tabs}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Układ ekranu mapy](@site/static/img/widgets/screen_layout_tabs.png)

Gdy włączone są oddzielne układy, w menu Konfiguracja ekranu dostępne stają się dwie zakładki: **Pionowa** i **Pozioma**. Każda zakładka reprezentuje niezależny układ dla odpowiadającej orientacji ekranu. Możesz przełączać się między zakładkami, dotykając ich.

Możesz kopizować układ między orientacjami. Aby uzyskać dostęp do tych akcji, dotknij menu z trzema kropkami dla panelu widżetów:
- **<Translate android="true" ids="copy_from_portrait_layout"/>** – kopiuje listę widżetów z układu pionowego do układu poziomego.
- **<Translate android="true" ids="copy_from_landscape_layout"/>** – kopiuje listę widżetów z układu poziomego do układu pionowego.

Kopiowana jest tylko lista widżetów, a operacja dotyczy tego samego profilu.

![Układ ekranu mapy](@site/static/img/widgets/screen_layout_portrait.png) ![Układ ekranu mapy](@site/static/img/widgets/screen_layout_landscape.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Układ ekranu mapy](@site/static/img/widgets/screen_layout_landscape.webp)

Zakładki **<Translate ios="true" ids="map_orientation_portrait"/>** i **<Translate ios="true" ids="map_orientation_landscape"/>** są zawsze dostępne u góry menu **<Translate ios="true" ids="layer_map_appearance"/>**. Każda zakładka pokazuje ustawienia dla odpowiadającej orientacji ekranu. Gdy **<Translate ios="true" ids="screen_elements"/>** jest ustawione na **<Translate ios="true" ids="screen_elements_independent"/>**, menu otwiera się na zakładce bieżącej orientacji urządzenia. W przeciwnym razie otwiera się na zakładce Pionowa.

Gdy **<Translate ios="true" ids="screen_elements"/>** jest ustawione na **<Translate ios="true" ids="screen_elements_shared"/>**, zakładka Pozioma pokazuje:

- Kartę **<Translate ios="true" ids="screen_elements"/>** – opisuje bieżący tryb. Dotknij **<Translate ios="true" ids="switch_to_independent"/>**, aby otworzyć ustawienia Elementów ekranu.
- **<Translate ios="true" ids="panels_layout"/>** i **<Translate ios="true" ids="shared_string_appearance"/>** – ustawienia dla orientacji poziomej.

Panele widżetów, przyciski i inne ustawienia są konfigurowane na zakładce Pionowa i dotyczą obu orientacji.

Gdy **<Translate ios="true" ids="screen_elements"/>** jest ustawione na **<Translate ios="true" ids="screen_elements_independent"/>**, możesz skopiować listę widżetów panelu z drugiej orientacji. Otwórz panel widżetów, dotknij **⋮** i wybierz:

- **<Translate ios="true" ids="copy_from_landscape_layout"/>** – dostępne na zakładce Pionowa. Kopiuje listę widżetów panelu z układu poziomego.
- **<Translate ios="true" ids="copy_from_portrait_layout"/>** – dostępne na zakładce Pozioma. Kopiuje listę widżetów panelu z układu pionowego.

Kopiowana jest tylko lista widżetów, a operacja dotyczy tego samego profilu.

Na iPhone Duo ustawienie **<Translate ios="true" ids="unfolded_screen"/>** w *<Translate ios="true" ids="layer_map_appearance"/>* określa, czy po rozłożeniu urządzenia używany jest układ **<Translate ios="true" ids="map_orientation_portrait"/>**, czy **<Translate ios="true" ids="map_orientation_landscape"/>**. Ustawienie jest zapisywane osobno dla każdego profilu. Gdy urządzenie jest złożone, układ jak zwykle dostosowuje się do orientacji ekranu.

- **<Translate ios="true" ids="shared_string_never"/>** – na rozłożonym ekranie zawsze używany jest układ pionowy.
- **<Translate ios="true" ids="unfolded_screen_held_upright"/>** – układ poziomy jest używany, gdy urządzenie trzymasz pionowo, a układ pionowy, gdy trzymasz je bokiem.
- **<Translate ios="true" ids="unfolded_screen_held_sideways"/>** – układ pionowy jest używany, gdy urządzenie trzymasz pionowo, a układ poziomy, gdy trzymasz je bokiem.
- **<Translate ios="true" ids="shared_string_always"/>** – na rozłożonym ekranie zawsze używany jest układ poziomy. Ta opcja jest wybrana domyślnie.

</TabItem>

</Tabs>

### Układ paneli {#panels-layout}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,map_widget_config,panels_layout"/>*

![Układ ekranu mapy](@site/static/img/widgets/screen_layout_wide.png) ![Układ ekranu mapy](@site/static/img/widgets/screen_layout_compact.png)

Ustawienie **Układ paneli** kontroluje, jak wyświetlane są panele widżetów górny i dolny. 

**Uwaga:** Ta opcja jest dostępna tylko wtedy, gdy włączone są [Oddzielne układy](#single-and-separate-layouts).

Możesz wybrać między dwoma trybami:
- **<Translate android="true" ids="panels_layout_wide"/>** – panele górny i dolny rozciągają się na całą szerokość ekranu.
- **<Translate android="true" ids="panels_layout_compact"/>** – panele górny i dolny mieszczą się między panelami bocznymi a przyciskami mapy.

Układ paneli można skonfigurować niezależnie dla orientacji pionowej i poziomej, co pozwala na lepsze dostosowanie do różnych rozmiarów i orientacji ekranu.

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,panels_layout"/>*

![Układ ekranu mapy](@site/static/img/widgets/screen_layout_wide.webp) ![Układ ekranu mapy](@site/static/img/widgets/screen_layout_compact.webp)

Ustawienie **<Translate ios="true" ids="panels_layout"/>** kontroluje, jak wyświetlane są panele widżetów górny i dolny. Możesz wybrać między dwoma trybami:

- **<Translate ios="true" ids="panels_layout_wide"/>** – panele górny i dolny rozciągają się na całą szerokość ekranu. Ta opcja jest wybrana domyślnie.
- **<Translate ios="true" ids="panels_layout_compact"/>** – panele górny i dolny mieszczą się między panelami bocznymi a przyciskami mapy.

Podgląd pokazuje wybrany tryb dla bieżącej orientacji. Dotknij **✓**, aby zastosować wybrany tryb.

Układ paneli jest konfigurowany oddzielnie na zakładkach **<Translate ios="true" ids="map_orientation_portrait"/>** i **<Translate ios="true" ids="map_orientation_landscape"/>**, zarówno przy współdzielonych (**<Translate ios="true" ids="screen_elements_shared"/>**), jak i niezależnych (**<Translate ios="true" ids="screen_elements_independent"/>**) elementach ekranu.

</TabItem>

</Tabs>


## Przyciski {#buttons}

### Przyciski niestandardowe {#custom-buttons}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Strona widżetu](@site/static/img/widgets/conf_screen_buttons_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Strona widżetu](@site/static/img/widgets/conf_screen_buttons_2_ios.png)

</TabItem>

</Tabs>

**Szybka akcja (Przyciski niestandardowe)** pozwala na dodanie listy pojedynczych akcji ze wszystkich dostępnych [Szybkich akcji](../widgets/quick-action.md#custom-buttons). Akcje te mogą być przypisane do jednego lub więcej przycisków widżetów na ekranie mapy. Przyciski niestandardowe zapewniają szybki dostęp do często używanych akcji.

### Przyciski domyślne {#default-buttons}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Strona widżetu](@site/static/img/widgets/conf_screen_buttons_3_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Strona widżetu](@site/static/img/widgets/conf_screen_buttons_3_ios.png)

</TabItem>

</Tabs>

**Przyciski domyślne** pozwalają dostosować, które predefiniowane przyciski mapy są widoczne na ekranie mapy. Każdy przycisk na liście ma obok siebie przełącznik Wł./Wył. Możesz ukryć lub pokazać następujące przyciski:

    - [Tryb 3D](../widgets/map-buttons.md#3d-mode). Dla iOS przycisk jest zawsze dostępny. Dla Androida pojawia się na liście i jest dostępny do ustawienia, jeśli wybrany jest silnik renderowania mapy [Wersja 2 (OpenGL)](../personal/global-settings.md#map-rendering-engine).

    - [Kompas](../widgets/map-buttons.md#display-options). Wskazuje, jak mapa jest zorientowana na urządzeniu.  
    3 widoki: *Zawsze widoczny*, *Zawsze ukryty*, *Widoczny, jeśli mapa jest obrócona*.

    - [Skonfiguruj mapę](../map/configure-map-menu.md). Dostęp do opcji modyfikacji stylu mapy, warstw i dodatkowych ustawień.

    - [Menu](../widgets/map-buttons.md#main-menu). Otwiera główne menu aplikacji, dając dostęp do wszystkich funkcji.

    - [Moja lokalizacja](../widgets/map-buttons.md#my-position-and-zoom). Centruje mapę na Twojej bieżącej pozycji.

    - [Nawigacja](../widgets/map-buttons.md#navigation). Niezbędne do planowania trasy i rozpoczynania nawigacji.

    - [Szukaj](../widgets/map-buttons.md#search). Otwiera narzędzie wyszukiwania do znajdowania lokalizacji.

    - [Powiększ / pomniejsz](../widgets/map-buttons.md#my-position-and-zoom). Dostosowuje poziom powiększenia mapy, aby pokazać więcej lub mniej szczegółów.

Menu z **trzema kropkami** na ekranie Przycisków domyślnych zawiera takie akcje jak:

    - *Resetuj do domyślnych*. Pozwala przywrócić ustawienia przycisków do ich pierwotnego wyglądu.
    - *Kopiuj z innego profilu*. Wybierz profil z listy, aby skopiować ustawienia widoczności i wyglądu przycisków.
    - *Wygląd (tylko Android)*. Oferuje różnorodne opcje dostosowywania tego typu przycisków. Aby zmodyfikować wygląd przycisku, dotknij wymaganego przycisku z listy i wybierz opcję [Wygląd](#button-appearance).


### Wygląd przycisku {#button-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Wygląd przycisku](@site/static/img/widgets/button_appearance_settings_andr.png)

**Przejdź do** (dla przycisków niestandardowych): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,quick_action_item"/>* → menu z trzema kropkami → *<Translate android="true" ids="shared_string_appearance"/>*  
**Przejdź do** (dla wszystkich przycisków domyślnych): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → menu z trzema kropkami → *<Translate android="true" ids="shared_string_appearance"/>*  
**Przejdź do** (dla konkretnego przycisku domyślnego): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → wybierz przycisk → *<Translate android="true" ids="shared_string_appearance"/>*  

</TabItem>

<TabItem value="ios" label="iOS">  

![Wygląd przycisku](@site/static/img/widgets/button_appearance_settings_ios.png)

**Przejdź do** (dla przycisków niestandardowych): *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,shared_string_quick_actions"/>* → menu z trzema kropkami → *<Translate ios="true" ids="shared_string_appearance"/>*
**Przejdź do** (dla konkretnego przycisku domyślnego): *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → wybierz przycisk → *<Translate ios="true" ids="shared_string_appearance"/>*

</TabItem>

</Tabs>

Funkcja *Wygląd przycisku* umożliwia pełne dostosowanie wyglądu przycisków w interfejsie mapy. Te opcje dostosowywania są dostępne zarówno dla *Szybkiej akcji (Przyciski niestandardowe)*, jak i *Przycisków domyślnych*, zapewniając kompleksową kontrolę nad wyglądem interfejsu mapy i umożliwiając precyzyjną dostosowanie projektu przycisków.

***Opcje dostosowywania***:

- **Ikona**. Wybierz z listy ikon, które reprezentują już dodane akcje, co ułatwia identyfikację funkcji na pierwszy rzut oka.
- **Promień narożnika**. Dostosuj to ustawienie, aby zmienić kształt przycisku, od ostrych, kwadratowych narożników po gładkie, zaokrąglone krawędzie.
- **Rozmiar**. Wybierz rozmiar przycisku, który najlepiej pasuje do Twojego ekranu i wyróżnia się w razie potrzeby. 
- **Przezroczystość tła** (Android) / **Tło** (iOS). Kontroluj widoczność tła przycisku. Możesz ustawić je jako w pełni widoczne lub częściowo przezroczyste, lub wyświetlić tylko cień ramki i ikonę.


## Inne {#other}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_other"/>*

![Strona widżetu](@site/static/img/widgets/conf_screen_other_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/>* *→ Inne*

![Strona widżetu](@site/static/img/widgets/conf_screen_other_ios.png)

</TabItem>

</Tabs>

- [<Translate android="true" ids="display_position"/> / <Translate ios="true" ids="position_on_map"/>](#display-position-location-position-on-screen). [⬇](#display-position-location-position-on-screen)
- [Odległość po dotknięciu](#distance-by-tap). [⬇](#distance-by-tap)
- [Prędkościomierz](../widgets/info-widgets.md#speedometer). Pokazuje aktualną prędkość na podstawie danych GPS oraz ograniczenie prędkości na podstawie danych z [OpenStreetMap](https://wiki.openstreetmap.org/wiki/Key:maxspeed). Wyświetlane dane zależą również od ustawienia [Tolerancja ograniczenia prędkości](../navigation/guidance/voice-navigation.md#speed-limit) w OsmAnd.


### Pozycja wyświetlania (Pozycja lokalizacji na ekranie) {#display-position-location-position-on-screen}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Strona widżetu](@site/static/img/widgets/conf_screen_display_position_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Strona widżetu](@site/static/img/widgets/conf_screen_display_position_ios.png)

</TabItem>

</Tabs>

> *Pozycja lokalizacji na ekranie* to nazwa tego ustawienia w wersji OsmAnd na iOS.  

Pozwala ustawić umiejscowienie kursora *[Moja lokalizacja](../map/interact-with-map.md#my-position-and-zoom)* na mapie OsmAnd. Dostępne są trzy opcje:  

- **<Translate android="true" ids="position_on_map_center"/>**. Kursor jest zawsze umieszczony na środku ekranu.
- **<Translate android="true" ids="position_on_map_bottom"/>**. *Moja lokalizacja* jest umieszczona nieco poniżej środka ekranu. Ten tryb pozwala zobaczyć więcej informacji na mapie przed tobą, co jest przydatne podczas nawigacji.
- **<Translate android="true" ids="shared_string_automatic"/>**. Umieszcza *Moją lokalizację* w zależności od *[Orientacji mapy](../map/interact-with-map.md#map-orientation-modes)* (*Dół* - dla kierunku ruchu, *Środek* - dla wszystkich pozostałych).


### Odległość po dotknięciu {#distance-by-tap}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Odległość po dotknięciu Android](@site/static/img/widgets/distance_tap_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Odległość po dotknięciu iOS](@site/static/img/widgets/distance_tap_ios.png)

</TabItem>

</Tabs>

Narzędzie **Odległość po dotknięciu** pozwala mierzyć odległości między punktami na mapie bez używania [Linijki promienia](../widgets/radius-ruler.md#radius-ruler-widget) lub tworzenia trasy.

Istnieją dwa przypadki użycia:

- **Odległość od Twojej lokalizacji do punktu**  
  Dotknij dowolnego miejsca na mapie, a pojawi się prosta linia od Twojej bieżącej lokalizacji do dotkniętego punktu wraz z etykietą odległości. Linia pozostaje na ekranie nawet po dotknięciu innego miejsca.

- **Odległość między dowolnymi dwoma punktami**  
  Dotknij jednocześnie dwóch punktów na mapie (wielodotyk). Linia łączy te dwa punkty, a zmierzona odległość jest wyświetlana.

Możesz również dostosować rozmiar tekstu etykiety odległości. Przejdź do: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_other,map_widget_distance_by_tap,text_size"/>*. Wybierz między *<Translate android="true" ids="shared_string_normal"/>* (domyślnie) a *<Translate android="true" ids="shared_string_large"/>* (1,5× większy). Po wybraniu opcji Duży automatycznie dodawane jest dodatkowe odstępy między linią a etykietą dla lepszej czytelności. Zmiany są stosowane natychmiast, bez ponownego uruchamiania aplikacji.


## Akcje {#actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Przejdź do: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_actions"/>*  

![Strona widżetu](@site/static/img/widgets/widget_actions_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Przejdź do: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Dowolny panel*

![Strona widżetu](@site/static/img/widgets/widget_actions_ios.png)  

</TabItem>

</Tabs>

Dostęp do dodatkowych akcji na ekranie Konfiguracja ekranu:

- *Android*. Znajduje się na ekranie Konfiguracja ekranu na dole ekranu w sekcji *Akcje*: *Menu → Konfiguracja ekranu → Akcje*.
- *Android / iOS*. Znajduje się na ekranach każdego panelu w *menu z trzema kropkami* w prawym górnym rogu ekranu.

Dostępne akcje:

- **Resetuj do domyślnych**. Ta funkcja pozwala zresetować wszystkie ustawienia do wartości domyślnych, jeśli chcesz zacząć od nowa lub używać tylko predefiniowanych ustawień przy uruchamianiu OsmAnd.
- **Kopiuj z innego profilu**. Ta funkcja pozwala szybko importować ustawienia z innego profilu, wybrać wymagane z listy i skopiować.


## Przełącz profil {#switch-profile}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu Konfiguracja ekranu](@site/static/img/widgets/configure_screen_switch_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu Konfiguracja ekranu](@site/static/img/widgets/configure_screen_switch_ios.png)

</TabItem>

</Tabs>

- W przypadku urządzeń z systemem **Android** można zmieniać profile na górze ekranu głównego Konfiguracji ekranu za pomocą dostępnych ikon profili.  
- Jeśli używasz urządzenia z systemem **iOS**, dotknij ikony profilu w górnym rogu ekranu głównego Konfiguracji ekranu i wybierz z listy wymagany profil, aby go aktywować.  

**Uwaga**: Opcja *Przełącz profil* nie wyświetla wszystkich istniejących profili, a jedynie te, które zostały *włączone* w menu Ustawienia.


## Powiązane artykuły {#related-articles}

- [Przyciski mapy](./map-buttons.md)
- [Widżety informacyjne](./info-widgets.md)
- [Widżety nawigacyjne](./nav-widgets.md)
- [Linijka promienia i Linijka](./radius-ruler.md)
- [Widżety znaczników](./markers.md)
- [Szybka akcja](./quick-action.md)