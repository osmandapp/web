---
source-hash: 5817f269d9e628fcc7b7d03378650cc9a52f08177b4b21ca5f933a03a0e887bd
sidebar_position: 5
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

# iOS 5.5 {#ios-55}

## Dołącz do wersji Beta {#join-beta}

Wersje beta iOS (TestFlight) są zazwyczaj udostępniane co tydzień (po demo Team Sprint). Nie zawierają opisów i mogą mieć ciągłe wersjonowanie. Zakłada się, że są stabilne i gotowe do użycia.  

<div>
  <a class="button button--active" href="https://testflight.apple.com/join/7poGNCKy">Join TestFlight</a>
</div>

<br/>


## Co nowego {#whats-new}

- **[CarPlay](https://osmand.net/docs/user/navigation/car-play)** jest obecnie bezpłatny dla wszystkich użytkowników i oferuje nowe [ustawienia](https://osmand.net/docs/user/navigation/car-play#settings) orientacji mapy i liczby klatek na sekundę, a ekran główny jest dostępny jednym dotknięciem z menu Nawigacja.
- **[Darmowa wersja](https://osmand.net/docs/user/purchases/ios#free-and-paid-features)** zawiera wszystkie mapy jednego regionu.
- Przeprojektowane **[wyszukiwanie](https://osmand.net/docs/user/search/search-all)** otwiera się jako panel boczny nad mapą, z przyciskami sortowania, obszaru wyszukiwania i typów POI oraz nową kartą **[Przeglądaj](https://osmand.net/docs/user/search/search-history)** z popularnymi miejscami w pobliżu i Twoją historią.
- Nowe **[formaty współrzędnych](https://osmand.net/docs/user/search/search-coordinates#customize-coordinate-format)**, w tym systemy EPSG, lokalizator Maidenhead i siatka szwajcarska, z formatem podstawowym i listą preferowanych formatów.
- Osobne **[układy widżetów](https://osmand.net/docs/user/widgets/configure-screen#single-and-separate-layouts)** dla orientacji pionowej i poziomej, a także **[szerokie lub kompaktowe](https://osmand.net/docs/user/widgets/configure-screen#panels-layout)** panele górne i dolne.
- Konfigurowalny **[wygląd panelu widżetów](https://osmand.net/docs/user/widgets/configure-screen#widget-panel-appearance)** z rozmiarem widżetów, ikonami oraz kolorami tekstu i tła.
- Nowe ustawienie **[Utrzymuj ekran włączony](https://osmand.net/docs/user/personal/profiles#appearance)** dla każdego profilu: zgodnie z limitem czasu systemu, włączony tylko podczas nawigacji lub zawsze włączony.
- Etykiety **[warstwic](https://osmand.net/docs/user/plugins/topography#contour-lines)** mogą być skierowane w górę stoku, jak na papierowych mapach topograficznych.
- Pełne ustawienia wyglądu przy **[zmianie kilku Ulubionych](https://osmand.net/docs/user/personal/favorites#bulk-edit--delete)** jednocześnie oraz w szybkich akcjach **[Dodaj ulubione i Dodaj punkt trasy](https://osmand.net/docs/user/widgets/quick-action#my-places)**.
- **[Punkty pośrednie](https://osmand.net/docs/user/navigation/setup/route-details#turn-by-turn-information)** pojawiają się w szczegółach trasy z numerem, nazwą oraz odległością i czasem od startu.

## Poprawki błędów {#bug-fixes}

- Naprawiono [problem](https://github.com/osmandapp/OsmAnd-iOS/issues/5696), w którym opróżnienie kosza OsmAnd Cloud przywracało usunięte mapy i Ulubione.
- Poprawiono [spadek wysokości do 0](https://github.com/osmandapp/OsmAnd-iOS/issues/5526) w śladach nagranych w tle.
- Rozwiązano [konflikty synchronizacji OsmAnd Cloud](https://github.com/osmandapp/OsmAnd-iOS/issues/5463) po aktualizacji map na kilku urządzeniach.
- Zapobiegnięto pojawianiu się [Ulubionych z ukrytych folderów](https://github.com/osmandapp/OsmAnd-iOS/issues/5558) w wynikach wyszukiwania.
- Naprawiono [zamykanie Planowania trasy](https://github.com/osmandapp/OsmAnd-iOS/issues/5947) po dotknięciu śladu na mapie.
- Poprawiono [czas podróży pieszej](https://github.com/osmandapp/OsmAnd-iOS/issues/5787) wyświetlany dla tras samochodowych po użyciu Dołącz do dróg.
- Naprawiono [punkty trasy dodane do nagrywanego śladu](https://github.com/osmandapp/OsmAnd-iOS/issues/5893), które nie reagowały na dotknięcia.
- Zatrzymano [miganie ikony punktu trasy](https://github.com/osmandapp/OsmAnd-iOS/issues/2764) podczas nagrywania śladu.

<!--
- Fixed map updates for mappers with Devanagari and Eastern Arabic numerals.
- Fixed the map zooming out when you add a Quick Action while moving.
- Fixed KML import creating an empty track.
-->
