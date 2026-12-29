---
source-hash: 26e431e3610f66aa4ec61a74e1ce1e920f6146542cfa39555d64c8a1855707c1
sidebar_position: 11
sidebar_label: Podróże
title: Podróże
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

Sekcja Podróże w Planerze internetowym pokazuje mapę cieplną publicznych śladów GPS przesłanych do OpenStreetMap i pozwala otworzyć każdy ślad, który się na nią składa. Im jaśniejsza linia, tym więcej śladów przebiega przez dane miejsce. Możesz filtrować ślady według aktywności i daty przesłania, znajdować ślady przebiegające przez dowolny punkt na mapie, wyświetlać ich szczegóły i pobierać je jako pliki GPX.

Sekcja Podróże jest bezpłatna i działa bez konta OsmAnd. Logowanie jest potrzebne tylko do zapisania śladu w OsmAnd Cloud lub do zgłoszenia błędu w śladzie.

![Mapa cieplna w sekcji Podróże](@site/static/img/web/travel_heatmap.webp)


## Jak otworzyć {#how-to-open}

Otwórz *Menu → Podróże* na [osmand.net/map](https://osmand.net/map/) lub przejdź bezpośrednio do [osmand.net/map/travel](https://osmand.net/map/travel/).

Adres strony zachowuje wybrane aktywności, zakres dat, filtry, otwarty ślad i położenie mapy, więc możesz udostępnić link do tego samego widoku.


## Aktywność i data {#activity-and-date}

- **Aktywność** — aktywności, których ślady są pokazywane na mapie cieplnej. Opcje *Wszystkie aktywności*, *Pieszo + rower* i *Bez silnika* wybierają typowe zestawy jednym kliknięciem. Pod nimi znajdują się grupy aktywności: *Jazda samochodem*, *Motocykl*, *Pieszo*, *Sporty zimowe*, *Rower*, *Sporty lotnicze*, *Sporty wodne* i *Inne*. Rozwiń grupę, aby wybrać pojedyncze aktywności, na przykład *Kolarstwo górskie* w grupie *Rower*. Grupy i aktywności bez śladów w bieżącym widoku mapy są wyszarzone.
- **Data** — dwa suwaki ustawiają zakres miesięcy, w których ślady przesłano do OpenStreetMap. Mapa cieplna aktualizuje się podczas przeciągania suwaka.

Po otwarciu sekcji Podróże pokazywane są wszystkie aktywności z całego okresu. Przycisk **Przywróć ustawienia domyślne** na górze panelu wybiera *Pieszo + rower* z ostatnich 10 lat.

![Lista aktywności w sekcji Podróże](@site/static/img/web/travel_activity.webp)

### Ślady w tym widoku mapy {#tracks-in-this-map-view}

Pod filtrami panel pokazuje, ile śladów znajduje się w bieżącym widoku mapy, na przykład **Ślady w tym miejscu: 3 245 z 5 522**. Pierwsza liczba to ślady wybranych aktywności z wybranego zakresu dat. Druga to ślady tych samych aktywności ze wszystkich dat. Wiersz poniżej wymienia największe grupy aktywności, na przykład *Jazda samochodem 2 298 · Rower 471*, a *+3 więcej* pokazuje, ile innych grup ma ślady w widoku.

Kliknij ten blok, aby otworzyć *Ślady w tym widoku mapy*: każdą grupę aktywności w widoku wraz z paskiem i liczbą śladów. Zaznacz lub odznacz tu grupę, aby zmienić filtr aktywności, albo rozwiń ją, aby zobaczyć pojedyncze aktywności.

![Ślady w tym widoku mapy](@site/static/img/web/travel_tracks_in_view.webp)


## Wygląd {#appearance}

Przycisk **Wygląd** (ikona palety) na górze panelu otwiera ustawienia mapy cieplnej. Są one zapisywane w Twojej przeglądarce, a przycisk resetowania w panelu Wygląd przywraca ich wartości domyślne.

- **Algorytm** — *Gładki* rysuje miękkie linie, *Ostre cienkie linie (małe powiększenie)* zachowuje wyraźne linie przy oddalonej mapie, a *Surowe komórki* pokazuje siatkę komórek mapy, z których zbudowana jest mapa cieplna.
- **Kolory** — paleta kolorów mapy cieplnej: *Turbo* (domyślna), *Żywa (jasna mapa)*, *Gorąca (ciemna mapa)* i *Niebieska (ciemna mapa)*.
- **Skala** — *Wyrównana* rozkłada kolory równomiernie na ślady w widoku, więc miejsca z 1, 2 i 3 śladami otrzymują różne kolory. *Logarytmiczna* korzysta ze skali logarytmicznej.
- **Szara mapa** — pokazuje szarą mapę bazową pod mapą cieplną.
- **Szerokość** i **Poświata** — szerokość i poświata linii. Niedostępne dla opcji *Surowe komórki*.
- **Nieprzezroczystość** — nieprzezroczystość mapy cieplnej.
- **Min. śladów na komórkę** — minimalna liczba śladów potrzebna do narysowania miejsca na mapie cieplnej. Przy wartości *1* pokazywany jest każdy ślad. Wyższe wartości pozostawiają tylko trasy, z których korzysta wiele osób.

![Wygląd w sekcji Podróże](@site/static/img/web/travel_appearance.webp)


## Znajdowanie śladów na mapie {#find-tracks-on-the-map}

Kliknij dowolne miejsce na mapie, aby zobaczyć ślady, które tamtędy przebiegają. W tym punkcie pojawia się okrąg wyszukiwania, a panel wyświetla listę przecinających go śladów, na przykład *Ślady: 16 (promień 443 m)*. Znalezione ślady są rysowane na mapie w kolorach swoich aktywności.

- **Przesunięcie okręgu** — przeciągnij go po mapie.
- **Zmiana promienia** — przeciągnij uchwyt na krawędzi okręgu. Dymek pokazuje promień, od 10 m do 50 km. Po puszczeniu uchwytu lista zostaje zaktualizowana.
- **Usunięcie punktu** — kliknij **✕** w nagłówku listy.

Każdy ślad na liście pokazuje nazwę, odległość, średnią prędkość, liczbę punktów, aktywność, datę przesłania do OpenStreetMap i link do jego identyfikatora OSM. Przycisk sortowania w nagłówku listy porządkuje ślady według nazwy, odległości, daty lub czasu trwania. Domyślnie jako pierwsze pokazywane są najnowsze ślady.

Jeśli przez okrąg przebiega zbyt wiele śladów, panel prosi o przybliżenie mapy i ponowne kliknięcie albo o wybranie mniejszej liczby aktywności lub miesięcy. Przy dużym promieniu wyświetlane są tylko najbliższe ślady.

![Okrąg wyszukiwania i lista śladów w sekcji Podróże](@site/static/img/web/travel_search.webp)

### Filtry {#filters}

**Uwaga:** Przycisk **Filtry** (ikona koła zębatego) staje się dostępny po kliknięciu punktu na mapie. Kropka na przycisku oznacza, że niektóre filtry różnią się od domyślnych.

Filtry dotyczą śladów znalezionych wokół punktu:

- **Promień** — *Automatycznie (wg powiększenia)* lub stały promień od 100 m do 50 km.
- **Filtry tagów** — pokazują tylko ślady z wpisanymi tagami. *Pasuje do dowolnego tagu* zachowuje ślady z co najmniej jednym z tagów, a *Zawiera wszystkie tagi* — ślady ze wszystkimi tagami.
- **Filtry zaawansowane** — zakresy dla *Odległość*, *Maks. odległość między punktami*, *Prędkość*, *Maksymalna prędkość*, *Zakres czasu* i *Punkty trasy*. Granice suwaków zależą od śladów znalezionych wokół punktu.
- **Pokaż ikony startu i mety** — oznacza na mapie start i metę znalezionych śladów.

Przycisk resetowania w panelu Filtry przywraca domyślne filtry.

![Filtry w sekcji Podróże](@site/static/img/web/travel_filters.webp)


## Szczegóły śladu {#track-details}

Wybierz ślad na liście, aby go otworzyć. Ślad jest pokazywany na mapie, a panel wyświetla informacje o nim na kartach *Przegląd* i *Punkty*:

- Punkty, odległość, czas, prędkość (min./śr./maks.), czas w ruchu, podjazdy/zjazdy i wysokość (min./śr./maks.).
- Wykres wysokości, prędkości i nachylenia.
- Opis, aktywność, identyfikator OSM (link do śladu w OpenStreetMap) i data dodania.

Przyciski na górze karty śladu:

- **Pobierz** — pobiera oryginalny plik GPX.
- **Zapisz w chmurze** — zapisuje ślad w Twoim [OsmAnd Cloud](../personal/osmand-cloud.md). Dostępne po zalogowaniu.

![Szczegóły śladu w sekcji Podróże](@site/static/img/web/travel_track_details.webp)


## Zgłaszanie błędu {#report-a-mistake}

**Uwaga:** Aby wysłać opinię, zaloguj się na swoje konto OsmAnd. Opinie innych użytkowników są widoczne bez logowania.

Na dole karty śladu sekcja **Zauważyłeś błąd?** pokazuje opinie wysłane już dla tego śladu. Aby dodać swoją:

1. W polu **Co jest nie tak?** wybierz *Ślad jest poprawny*, *Nieprawidłowa aktywność*, *Słaby zapis GPS*, *Linia odbiega od rzeczywistej trasy*, *Narysowany lub zaplanowany, nie nagrany* lub *To nie jest prawdziwy ślad*.
2. Opcjonalnie wybierz opcję **Rzeczywista aktywność** i dodaj **Komentarz**.
3. Kliknij **Dodaj**.

Po wysłaniu możesz zmienić opinię za pomocą przycisku **Aktualizuj** lub usunąć ją za pomocą **Usuń moją opinię**. Opinie pomagają lepiej przypisywać ślady do aktywności.

![Zgłaszanie błędu w sekcji Podróże](@site/static/img/web/travel_feedback.webp)


## Źródła śladów {#track-sources}

Sekcja Podróże pokazuje tylko publiczne ślady GPS z OpenStreetMap. Ślady zarejestrowane w OsmAnd nie są dodawane automatycznie. Aby dodać swój ślad, prześlij go z aplikacji do OpenStreetMap ([Prześlij ślad GPS](../plugins/osm-editing.md#upload-gps-track)). Panel zawiera też link do strony śladów GPS w OpenStreetMap i do tej instrukcji (*Ślady GPS z OpenStreetMap · Jak przesłać*).


## Powiązane artykuły {#related-articles}

- [Wprowadzenie do planera internetowego](./web-overview.md)
- [Ślady](./web-tracks.md)
- [Edycja OpenStreetMap](../plugins/osm-editing.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)
