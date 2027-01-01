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

## Beta'ya Katılın {#join-beta}

iOS beta sürümleri (TestFlight) genellikle haftalık olarak (Ekip Sprint demosundan sonra) sağlanır. Açıklama içermezler ve sürekli sürümlere sahip olabilirler. Kararlı ve kullanıma hazır oldukları varsayılır.  

<div>
  <a class="button button--active" href="https://testflight.apple.com/join/7poGNCKy">TestFlight'a Katılın</a>
</div>

<br/>


## Yenilikler {#whats-new}

- **[CarPlay](https://osmand.net/docs/user/navigation/car-play)** şu anda tüm kullanıcılar için ücretsizdir ve harita yönlendirmesi ile kare hızı için yeni [ayarlar](https://osmand.net/docs/user/navigation/car-play#settings) kazanır; Ana ekran, Navigasyon menüsünden tek dokunuşla erişilebilir.
- **[Ücretsiz sürüm](https://osmand.net/docs/user/purchases/ios#free-and-paid-features)** bir bölgenin tüm haritalarını içerir.
- Yeniden tasarlanan **[Arama](https://osmand.net/docs/user/search/search-all)**, haritanın üzerinde bir yan panel olarak açılır; sıralama, arama alanı ve POI türleri için çipler ile yakınlardaki popüler mekanları ve geçmişinizi içeren yeni bir **[Gezin](https://osmand.net/docs/user/search/search-history)** sekmesi sunar.
- EPSG sistemleri, Maidenhead konum belirleyicisi ve İsviçre Izgarası dahil yeni **[koordinat biçimleri](https://osmand.net/docs/user/search/search-coordinates#customize-coordinate-format)**; bir birincil biçim ve tercih edilenler listesi ile.
- Dikey ve Yatay için ayrı **[widget düzenleri](https://osmand.net/docs/user/widgets/configure-screen#single-and-separate-layouts)** ve üst ile alt paneller için **[Geniş veya Kompakt](https://osmand.net/docs/user/widgets/configure-screen#panels-layout)** seçeneği.
- Widget boyutu, simgeler ile metin ve arka plan renkleriyle özelleştirilebilir **[widget paneli görünümü](https://osmand.net/docs/user/widgets/configure-screen#widget-panel-appearance)**.
- Her profil için yeni **[Ekranı açık tut](https://osmand.net/docs/user/personal/profiles#appearance)** ayarı: sistem zaman aşımını izleyin, ekranı yalnızca navigasyon sırasında açık tutun veya her zaman açık tutun.
- **[Kontur çizgisi](https://osmand.net/docs/user/plugins/topography#contour-lines)** etiketleri, kağıt topografik haritalarda olduğu gibi yokuş yukarıya bakabilir.
- Aynı anda **[birkaç Favoriyi değiştirdiğinizde](https://osmand.net/docs/user/personal/favorites#bulk-edit--delete)** tam görünüm ayarları; aynı ayarlar **[Favori ekle ve Ara nokta ekle](https://osmand.net/docs/user/widgets/quick-action#my-places)** hızlı eylemlerinde de kullanılabilir.
- **[Ara hedefler](https://osmand.net/docs/user/navigation/setup/route-details#turn-by-turn-information)**, numaraları, adları ve başlangıçtan itibaren mesafe ve süreyle rota ayrıntılarında görünür.

## Hata düzeltmeleri {#bug-fixes}

- OsmAnd Cloud çöp kutusunun boşaltılmasının silinen haritaları ve Favorileri geri yüklediği [sorun](https://github.com/osmandapp/OsmAnd-iOS/issues/5696) düzeltildi.
- Arka planda kaydedilen izlerde [yüksekliğin 0'a düşmesi](https://github.com/osmandapp/OsmAnd-iOS/issues/5526) düzeltildi.
- Birkaç cihazda haritalar güncellendikten sonra [OsmAnd Cloud eşitleme çakışmaları](https://github.com/osmandapp/OsmAnd-iOS/issues/5463) çözüldü.
- [Gizli klasörlerdeki Favorilerin](https://github.com/osmandapp/OsmAnd-iOS/issues/5558) arama sonuçlarında görünmesi engellendi.
- Haritada bir ize dokunduğunuzda [Rota planla'nın kapanması](https://github.com/osmandapp/OsmAnd-iOS/issues/5947) düzeltildi.
- Yollara bağla işleminden sonra araba rotaları için gösterilen [yaya seyahat süresi](https://github.com/osmandapp/OsmAnd-iOS/issues/5787) düzeltildi.
- [Kayıt izine eklenen ara noktaların](https://github.com/osmandapp/OsmAnd-iOS/issues/5893) dokunmalara yanıt vermemesi düzeltildi.
- İz kaydı sırasında [ara nokta simgesinin yanıp sönmesi](https://github.com/osmandapp/OsmAnd-iOS/issues/2764) durduruldu.

<!--
- Fixed map updates for mappers with Devanagari and Eastern Arabic numerals.
- Fixed the map zooming out when you add a Quick Action while moving.
- Fixed KML import creating an empty track.
-->









