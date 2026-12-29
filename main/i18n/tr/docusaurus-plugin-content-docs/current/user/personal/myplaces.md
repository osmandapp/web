---
source-hash: d133c22a33fd4d63a08daa811ecf1bf62fb966db490fca41322c51c064862c8f
sidebar_position: 6
title: Yerlerim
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

## Genel Bakış {#overview}

**Yerlerim**, OsmAnd uygulamasında tüm kişisel verileri yönetmek ve özelleştirmek için merkezi bir merkezdir. Bu bölümü, önemli veya sık ziyaret edilen olarak işaretlenmiş [Favori noktaları](#favorites) düzenlemek için kullanabilirsiniz. [Parkurlar](#tracks) sekmesi, rotalarınızın ve seyahatlerinizin ayrıntılı bir geçmişini tutmanıza yardımcı olmak için GPX dosyalarını görüntülemenize, içe aktarmanıza, kaydetmenize ve oluşturmanıza olanak tanır. Ayrıca [OpenStreetMap Düzenlemelerinizi](#openstreetmap-edits) yönetebilir, harita iyileştirmelerine ve güncellemelerine katkıda bulunmayı kolaylaştırabilirsiniz. Android'de [Ortam](#media) sekmesi, haritada kaydedilen medya ve favorilere eklenen dosyalar dahil tüm fotoğraflarınızı, videolarınızı ve sesli notlarınızı tek bir yerde toplar. iOS'ta Yerlerim ayrıca yer imlerine eklenmiş [Seyahat Rehberlerine](#travel-guides) erişim sağlar ve kaydedilen seyahat içeriğini düzenlemenize ve hızlıca açmanıza olanak tanır.

## Yerlerim Menüsü {#my-places-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,shared_string_my_places"/>*  

![Yerlerim android](@site/static/img/personal/my_places_android_new.png) ![Yerlerim menüsü Android](@site/static/img/personal/my_places_menu_android_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places"/>*  

![Yerlerim ios](@site/static/img/personal/my_places_ios_2.png)  ![Yerlerim menüsü iOS](@site/static/img/personal/my_places_menu_ios.webp)

</TabItem>

</Tabs>

Yerlerim kategorilere göre organize edilmiştir. İlgili veriyi yönetmek için bir sekme seçin.

**Not:** *Yerlerim* menüsünde depolanan tüm veriler, cihazınızdaki uygulamalar aracılığıyla özel bir `.osf` formatı kullanılarak taşınabilir. Bu işlem, verileri cihazlar arasında kaydetmeyi ve aktarmayı basitleştirir ve diğer OsmAnd kullanıcılarıyla paylaşmanıza olanak tanır. 

### Favoriler {#favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Favoriler menüsü android](@site/static/img/personal/favorites_menu_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Favoriler menüsü iOS](@site/static/img/personal/favorites_menu_tab_ios.webp)

</TabItem>

</Tabs>

**Favoriler**, önemli veya sık ziyaret edilen konumları yer imlerine eklemenizi sağlar. Bu favori noktalar klasörler halinde düzenlenir ve farklı renkler, şekiller ve simgelerle özelleştirilebilir. Tekrar tekrar aramanıza gerek kalmadan **Yerlerim** menüsü aracılığıyla herhangi bir favori yere hızlıca gidebilirsiniz.

Tam talimatlar için [Favoriler](../personal/favorites.md) makalesine bakın.

### Parkurlar {#tracks}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_files"/>*

![İzlerle Yerlerim Android](@site/static/img/personal/tracks/view_all_tracks_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_tracks"/>*

![İzlerle Yerlerim iOS](@site/static/img/personal/tracks/my_places_tracks_menu_ios.webp)

</TabItem>

</Tabs>

**Parkurlar**, OsmAnd içinde rotaları kaydetmek, oluşturmak ve yönetmek için güçlü araçlar sunar. [Navigasyon](../navigation/setup/gpx-navigation.md), [seyahat kaydı](../plugins/trip-recording.md) veya harici GPX dosyalarını [entegre etmek](../personal/tracks/manage-tracks.md#import) için kullanılabilirler.

Kapsamlı rehberlik için [Parkurları Yönet](../personal/tracks/manage-tracks.md) makalesine bakın.

### OpenStreetMap Düzenlemeleri {#openstreetmap-edits}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Paylaş](@site/static/img/plugins/osm-editing/my_places_osm.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Paylaş](@site/static/img/plugins/osm-editing/my_places_osm_ios.webp)

</TabItem>

</Tabs>

OsmAnd'ın **OpenStreetMap Düzenlemeleri** özelliği, harita verilerine ekleme, değiştirme veya yorum yapma yoluyla küresel haritalama topluluğuna katkıda bulunmanızı sağlar.

Adım adım talimatlar için [OSM Düzenleme eklentisine](../plugins/osm-editing.md) bakın.

### Ortam {#media}

<InfoAndroidOnly />

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_media"/>*

![Yerlerim Ortam sekmesi](@site/static/img/personal/my_places_media_android.webp)

**Ortam** sekmesi, OsmAnd'daki tüm fotoğrafları, videoları ve sesli notları gösterir: [Ortam eklentisi](../plugins/audio-video-notes.md) ile haritada kaydedilen notlar, [favorilere](../personal/favorites.md#media) eklenen dosyalar ve haritada gösterilen parkurların yol noktalarına eklenen medya.

**Sıralama ve görünüm.** Medyanın nasıl görüntüleneceğini değiştirmek için listenin üstündeki çipleri kullanın:

- **Sıralama** — <Translate android="true" ids="gallery_sort_nearest"/>, <Translate android="true" ids="gallery_sort_last_modified"/>, <Translate android="true" ids="gallery_sort_name_a_z"/>, <Translate android="true" ids="gallery_sort_name_z_a"/>, <Translate android="true" ids="gallery_sort_newest_first"/>, <Translate android="true" ids="gallery_sort_oldest_first"/>, <Translate android="true" ids="gallery_sort_size_large_small"/>, <Translate android="true" ids="gallery_sort_size_small_large"/>, <Translate android="true" ids="gallery_sort_duration_long_short"/>, <Translate android="true" ids="gallery_sort_duration_short_long"/>.
- **<Translate android="true" ids="shared_string_grid"/>** — Liste ve ızgara görünümleri arasında geçiş yapar.
- **<Translate android="true" ids="shared_string_group"/>** — Medyayı türe göre gruplar: <Translate android="true" ids="shared_string_photo"/>, <Translate android="true" ids="shared_string_video"/> ve <Translate android="true" ids="shared_string_audio"/>.

Her liste öğesi bir önizleme, dosya adı ile tarih, boyut ve süre bilgilerini gösterir. Bu ayrıntıların sırası seçilen sıralamaya göre değişir. Süre yalnızca ses ve video için gösterilir. Medya bir favoriye veya parkura eklenmişse, onun adı üçüncü satırda gösterilir. Listenin altında, fotoğraf, video ve sesli notların sayısını ve toplam boyutunu gösteren bir özet bulunur.

**Öğe menüsü.** Menüsünü açmak için bir medya öğesinin yanındaki **⋮** simgesine dokunun:

- **<Translate android="true" ids="shared_string_view"/>** — Medyayı tam ekran görüntüleyicide açar. Ses oynatılmaya başlar.
- **<Translate android="true" ids="shared_string_show_on_map"/>** — Haritayı medyanın konumuna ortalar. Yalnızca koordinatları olan medya için kullanılabilir.
- **<Translate android="true" ids="shared_string_details"/>** — Medya [ayrıntılarını](#media) açar.
- **<Translate android="true" ids="shared_string_rename"/>** — Dosya adını değiştirir. OsmAnd'da çekilen veya kaydedilen medyada yeni ad, otomatik oluşturulan kısmın önüne eklenir; böylece dosya tarihini, saatini ve konumunu korur, örneğin `Beach Photo_2026-10-06_13-19-50_0jfaIJpQ--.jpg`. [Dosya adlandırma kalıbına](../personal/favorites.md#media) bakın.
- **<Translate android="true" ids="attach_to_favorite"/>** — Medyanın ekleneceği favorileri seçmek için favori listesini açar.
- **<Translate android="true" ids="shared_string_share"/>** — Dosyayla birlikte sistemin paylaşım menüsünü açar.
- **<Translate android="true" ids="shared_string_delete"/>** — Dosyayı cihazdan kalıcı olarak siler ve eklendiği tüm favorilerden kaldırır.

**Ayrıntılar.** <Translate android="true" ids="shared_string_details"/> ekranı, medyanın bir önizlemesini ve aşağıdaki bölümleri gösterir:

- **<Translate android="true" ids="shared_string_file"/>** — Ad, biçim, oluşturulma tarihi ve saati, boyut, çözünürlük (fotoğraf ve videolar), süre (ses ve video) ve seçili koordinat biçiminde konum. Konumu haritada açmak için konum simgesine dokunun.
- **<Translate android="true" ids="shared_string_attached_to"/>** — Medyanın eklendiği favoriler. Medyayı bir favoriden kaldırmak için favorinin yanındaki **⋮** simgesine dokunup *<Translate android="true" ids="shared_string_detach"/>* seçeneğini veya favorinin bağlam menüsünü açmak için *<Translate android="true" ids="shared_string_show"/>* seçeneğini belirleyin.

Daha fazla bilgi için [Ortam eklentisi](../plugins/audio-video-notes.md) sayfasına bakın.

### Seyahat Rehberleri (iOS) {#travel-guides}

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_travel_guides"/>*

![Seyahat Rehberleri iOS](@site/static/img/plan-route/travel_guides_ios.webp)

**Seyahat** bölümü, çevrimdışı erişim için kaydedilen yer imli seyahat rehberlerini ve makaleleri içerir. Kaydedilen seyahat içeriğinizi Yerlerim'den hızlıca açabilir, düzenleyebilirsiniz. Seyahat bölümü yalnızca birden fazla seyahat rehberi yer imlerine eklendiğinde görüntülenir.

Ayrıntılı bilgi için [Seyahat Rehberleri](../plan-route/travel-guides.md) makalesine bakın.

## İlgili Makaleler {#related-articles}

- [Parkurları Yönet](../personal/tracks/manage-tracks.md#import--export-track)
- [Favoriler](../personal/favorites.md)
- [OpenStreetMap Düzenleme](../plugins/osm-editing.md)
- [Ortam](../plugins/audio-video-notes.md)
- [Seyahat Rehberleri](../plan-route/travel-guides.md)
- [Arama Geçmişi](../search/search-history.md#export-and-share)
- [Renk Paleti Şemaları](../personal/color-palette-schemes.md)