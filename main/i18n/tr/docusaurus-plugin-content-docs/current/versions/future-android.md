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



## Beta'ya Katılın {#join-beta}

OsmAnd her gün çeşitli Kullanıma Hazır yapılar yayınlayarak yeni özellikleri takip etmenize ve OsmAnd çeviri sürecine katılmanıza olanak tanır. Google Play'i kullanarak OsmAnd'ın beta sürümünü test etmeye katılabilirsiniz.

<div class="button-row">
  <a class="button button--active" href="https://play.google.com/apps/testing/net.osmand.plus">OsmAnd+</a>
  <a class="button button--active" href="https://play.google.com/apps/testing/net.osmand">OsmAnd</a>
</div>  

<br/>


## Yenilikler {#whats-new}

- **[Mekansal Arama](https://osmand.net/blog/offline-search-video)** varsayılan olarak etkindir; daha doğru sıralama, eş anlamlılar ve yanlış yazılmış kelimeler için önerilen düzeltmeler sunar.
- **[Android Auto](https://osmand.net/docs/user/navigation/auto-car)** tüm kullanıcılar için ücretsizdir ve [son hedeflerden öneriler](https://osmand.net/docs/user/navigation/auto-car#dashboard-suggestions), sürüş sırasında otomatik [Serbest sürüş](https://osmand.net/docs/user/navigation/auto-car#destination-points) ve [Google Assistant ile Gemini](https://osmand.net/docs/user/navigation/auto-car#voice-control) desteği kazanır.
- **[Ücretsiz sürüm](https://osmand.net/docs/user/purchases/android#free-and-paid-features)** bir bölgenin tüm haritalarını içerir.
- Haritada katman olarak sokak seviyesinde görüntüler sunan, katkıda bulunana, tarihe ve türe göre filtrelenebilen yeni **Panoramax eklentisi**.
- 3D binalar ve arazi tarafından oluşturulan gerçekçi **[güneş gölgeleri](https://osmand.net/docs/user/plugins/topography#sun-position)** ve 3D Kabartma için ayarlanabilir **[Arazi gölgeleri](https://osmand.net/docs/user/plugins/topography#terrain-shadows-android)**.
- Fotoğraflarınızı, videolarınızı ve sesli notlarınızı tek bir yerde toplayan **[Yerlerim](https://osmand.net/docs/user/personal/myplaces)** içinde medya kitaplığı.
- **[İz görünümünde](https://osmand.net/docs/user/map/tracks/appearance#track-appearance-settings)** kesikli ve noktalı çizgiler; klasörün varsayılan görünümü olarak da kullanılabilir.
- **[Araç parametrelerinde](https://osmand.net/docs/user/navigation/guidance/vehicle-parameters#default-speed)** rota hesaplaması için hız aralığı ve gerçek hızınıza dayalı varış zamanı içeren yeni Seyahat hızı ayarları.
- Bir veya birkaç izi tek dokunuşla göstermek ya da gizlemek için yeni **[Hızlı eylem](https://osmand.net/docs/user/widgets/quick-action#my-places)**.
- **[Kontur çizgisi](https://osmand.net/docs/user/plugins/topography#contour-lines)** etiketleri, kağıt topografik haritalarda olduğu gibi yokuş yukarıya bakabilir.
- **[Harici sensörlerde](https://osmand.net/docs/user/plugins/external-sensors#pair-new-sensor)** BLE güç ölçer desteği.

<!--
- Navigation settings included in route links.
- The trip recording "Notification" option is renamed to "Start from notification" to make clear it only adds a start button.
-->


## Hata düzeltmeleri {#bug-fixes}

- OsmAnd Cloud çöp kutusunun boşaltılmasının silinen verileri geri yüklediği [sorun](https://github.com/osmandapp/OsmAnd/issues/24228) düzeltildi.
- Rotadan gerçek sapmayla eşleşmeyen [rota yeniden hesaplama anonsları](https://github.com/osmandapp/OsmAnd/issues/25544) düzeltildi.
- Ters dikey yönde [pusulanın 180° yanlış gösterilmesi](https://github.com/osmandapp/OsmAnd/issues/26147) düzeltildi.
- Hız grafiklerinde [sıfır hızlı duraklamalar](https://github.com/osmandapp/OsmAnd/issues/26351) geri getirildi.
- Büyük yazı tipi veya ekran boyutunda gezi kaydı [Başlat düğmesinin kaybolması](https://github.com/osmandapp/OsmAnd/issues/26305) çözüldü.
- Cloud eşitlemesinden sonra [iz görünümünün](https://github.com/osmandapp/OsmAnd/issues/25686) uygulanmamış kalması engellendi.
- Üst üste binen rota levhalarına dokunduğunuzda açılan Burada ne var listesinde [OSMC sembolleri](https://github.com/osmandapp/OsmAnd/issues/26148) geri getirildi.
- [Güneş tutulması zamanları](https://github.com/osmandapp/OsmAnd/issues/25830) dünya geneli yerine yerel saatleri gösterecek şekilde güncellendi.

<!--
- Fixed the parking position marker not showing when Favorites are hidden.
- Fixed imported Favorites going to the wrong folder.
-->








