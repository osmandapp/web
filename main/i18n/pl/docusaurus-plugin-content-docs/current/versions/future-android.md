---
source-hash: 2da53a8aa242bb195e58636b6ecf74b3bda942f80025c592da823faa4061ce50
sidebar_position: 4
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


# Android 5.5 {#android-55}



## Dołącz do wersji beta {#join-beta}

OsmAnd codziennie udostępnia kilka gotowych do użycia kompilacji, co pozwala śledzić nowe funkcje i uczestniczyć w procesie tłumaczenia OsmAnd. Możesz wziąć udział w testowaniu wersji beta OsmAnd za pomocą Google Play.

<div class="button-row">
  <a class="button button--active" href="https://play.google.com/apps/testing/net.osmand.plus">OsmAnd+</a>
  <a class="button button--active" href="https://play.google.com/apps/testing/net.osmand">OsmAnd</a>
</div>  

<br/>


## Co nowego {#whats-new}

- **[Wyszukiwanie przestrzenne](https://osmand.net/blog/offline-search-video)** jest domyślnie włączone, z dokładniejszym rankingiem, synonimami i sugerowanymi poprawkami błędnie napisanych słów.
- **[Android Auto](https://osmand.net/docs/user/navigation/auto-car)** jest bezpłatny dla wszystkich użytkowników i oferuje [sugestie z ostatnich miejsc docelowych](https://osmand.net/docs/user/navigation/auto-car#dashboard-suggestions), automatyczną [Swobodną jazdę](https://osmand.net/docs/user/navigation/auto-car#destination-points) podczas jazdy oraz obsługę [Asystenta Google i Gemini](https://osmand.net/docs/user/navigation/auto-car#voice-control).
- **[Darmowa wersja](https://osmand.net/docs/user/purchases/android#free-and-paid-features)** zawiera wszystkie mapy jednego regionu.
- Nowa **wtyczka Panoramax** ze zdjęciami z poziomu ulicy jako warstwą mapy, filtrowanymi według autora, daty i typu.
- Realistyczne **[cienie słoneczne](https://osmand.net/docs/user/plugins/topography#sun-position)** rzucane przez budynki 3D i teren oraz regulowane **[Cienie terenu](https://osmand.net/docs/user/plugins/topography#terrain-shadows-android)** dla Rzeźby 3D.
- Biblioteka multimediów w **[Moich miejscach](https://osmand.net/docs/user/personal/myplaces)**, która gromadzi Twoje zdjęcia, filmy i notatki audio w jednym miejscu.
- Linie przerywane i kropkowane w **[wyglądzie śladu](https://osmand.net/docs/user/map/tracks/appearance#track-appearance-settings)**, dostępne także jako domyślny wygląd folderu.
- Nowe ustawienia prędkości podróży z zakresem prędkości do obliczania trasy i czasem przybycia opartym na Twojej rzeczywistej prędkości w **[parametrach pojazdu](https://osmand.net/docs/user/navigation/guidance/vehicle-parameters#default-speed)**.
- Nowa **[Szybka akcja](https://osmand.net/docs/user/widgets/quick-action#my-places)** do pokazywania lub ukrywania jednego lub kilku śladów jednym dotknięciem.
- Etykiety **[warstwic](https://osmand.net/docs/user/plugins/topography#contour-lines)** mogą być skierowane w górę stoku, jak na papierowych mapach topograficznych.
- Obsługa mierników mocy BLE w **[czujnikach zewnętrznych](https://osmand.net/docs/user/plugins/external-sensors#pair-new-sensor)**.

<!--
- Navigation settings included in route links.
- The trip recording "Notification" option is renamed to "Start from notification" to make clear it only adds a start button.
-->


## Poprawki błędów {#bug-fixes}

- Naprawiono [problem](https://github.com/osmandapp/OsmAnd/issues/24228), w którym opróżnienie kosza OsmAnd Cloud przywracało usunięte dane.
- Poprawiono [komunikaty o ponownym obliczeniu trasy](https://github.com/osmandapp/OsmAnd/issues/25544), które nie odpowiadały rzeczywistemu odchyleniu od trasy.
- Naprawiono [kompas wskazujący kierunek odwrócony o 180°](https://github.com/osmandapp/OsmAnd/issues/26147) w odwróconej orientacji pionowej.
- Przywrócono [postoje z zerową prędkością](https://github.com/osmandapp/OsmAnd/issues/26351) na wykresach prędkości.
- Rozwiązano problem [znikającego przycisku Start](https://github.com/osmandapp/OsmAnd/issues/26305) nagrywania podróży przy dużej czcionce lub rozmiarze wyświetlania.
- Zapobiegnięto [niezastosowaniu wyglądu śladu](https://github.com/osmandapp/OsmAnd/issues/25686) po synchronizacji z Cloud.
- Przywrócono [symbole OSMC](https://github.com/osmandapp/OsmAnd/issues/26148) na liście Co tu jest, która otwiera się po dotknięciu nakładających się tabliczek tras.
- Zaktualizowano [czasy zaćmień Słońca](https://github.com/osmandapp/OsmAnd/issues/25830), aby pokazywały czasy lokalne zamiast światowych.

<!--
- Fixed the parking position marker not showing when Favorites are hidden.
- Fixed imported Favorites going to the wrong folder.
-->
