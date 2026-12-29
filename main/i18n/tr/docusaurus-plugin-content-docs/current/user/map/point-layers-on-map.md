---
source-hash: 7cb20b27542cf8325a4ae1b3e67f747b555de3b32ae25fb9b353bd02150d9280
sidebar_position: 8
title:  Haritadaki Noktalar
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';


## Genel Bakış {#overview}

Harita, [Favoriler](#favorites), [İlgi Çekici Noktalar](#points-of-interest-pois), [İşaretleyiciler](#markers), [Wikipedia](#-wikipedia), [Arama sonuçları](#search-results-poi), [Ortam notları](#-media-points-android) ve [OSM düzenleme](#-osm-edit-points) gibi noktaları görüntüleyebilir.


## Favoriler {#favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_map,shared_string_favorites"/>*

![Favoriler katmanı Android](@site/static/img/map/favorites_layer.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,configure_map,shared_string_favorites"/>*

![Favoriler katmanı iOS](@site/static/img/map/favorites_layer_ios.png)  

</TabItem>

</Tabs>

[Favoriler](../personal/favorites.md) kullanıcılar tarafından işaretlenen özel noktalardır. Varsayılan olarak, haritada sarı yıldızlar olarak görünürler, ancak herhangi bir renk, şekil ve simgeyle özelleştirilebilirler. Yakınlaştırma seviyesi 6'dan itibaren haritada görünür hale gelirler.

:::info
OsmAnd'in Android sürümünde, haritada ve arama sırasında yalnızca belirli grup favorilerini görüntüleyebilirsiniz. *Menü → Yerlerim → Favoriler*'e gidin, &#8942; öğesine dokunun ve *Haritada göster* veya gösterme seçeneğini belirleyin.
:::


## Favori ve İÇN Adları {#favorite-and-poi-names}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_map,layer_amenity_label"/>*

![Favori etiketleri katmanı](@site/static/img/map/favorite_labels_layer.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,configure_map,layer_amenity_label"/>*

![Favori etiketleri katmanı](@site/static/img/map/favorite_labels_layer.png)  

</TabItem>

</Tabs>

Varsayılan olarak, Favoriler ve ilgi çekici noktalar (İÇN) adları olmadan görüntülenir, böylece harita metinle dolmaz. Adları Haritayı Yapılandır menüsünden etkinleştirebilirsiniz.  


## İlgi Çekici Noktalar (İÇN'ler) {#points-of-interest-pois}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_map,layer_poi"/>*

![İÇN katmanı Android](@site/static/img/map/poi_overlay_android.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,configure_map,poi_overlay"/>*

![İÇN katmanı iOS](@site/static/img/map/poi_overlay_ios.png)  

</TabItem>

</Tabs>

[İlgi çekici noktalar (İÇN'ler)](https://wiki.openstreetmap.org/wiki/Points_of_interest), harita üzerinde bir sembolle işaretlenmiş belirli konumlardır. İlginç veya faydalı yerleri ve nesneleri gösterirler ve [Vektör Haritalarının](../map/vector-maps.md) bir parçasıdırlar.  

En dikkat çekici İÇN'ler haritada otomatik olarak görüntülenir. Ancak, belirli bir İÇN türünü (örneğin *Restoranlar*) seçebilirsiniz ve bunların tümü haritada **turuncu bir daire** ile vurgulanacaktır (yakınlaştırma seviyesi 9'dan itibaren).  

Bir ilgi çekici nokta hakkındaki ayrıntılı bilgiler, noktaya [dokunduğunuzda](../map/map-context-menu.md#select-an-object-single-tap) görünen [Bağlam menüsünde](../map/map-context-menu.md) bulunabilir.  


### İÇN Türleri {#poi-types}

![Tek İÇN Seçimi](@site/static/img/map/single_selection_android.png) ![Çoklu İÇN Seçimi](@site/static/img/map/multiple_selection_android.png)

Standart OsmAnd İÇN türlerinden birini veya çoğunu seçebilir veya kendi [İÇN filtrenizi](../search/search-poi.md) oluşturup İÇN'leri haritada görüntülemek için seçebilirsiniz.

**Android**. Bir veya daha fazla ilgi çekici nokta seçimi arasında geçiş yapmak için sol alt düğmeye dokunun.

**iOS**. Bir kategoriyi haritada göstermek için ona dokunun. Birkaç kategori seçebilirsiniz; bunlar listenin en üstündeki *<Translate ios="true" ids="shared_string_visible_on_map"/>* grubuna taşınır. Seçili bir kategoriyi gizlemek için ona tekrar dokunun veya hepsini gizlemek için *<Translate ios="true" ids="shared_string_clear_all"/>* öğesine dokunun. Bir İÇN türünü bulmak için arama alanına adını girin.


### Harita Stili İÇN {#map-style-poi}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_map,map_widget_map_rendering,shared_string_hide"/>*

![Harita stili üzerinde İÇN](@site/static/img/map/poi_layer.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,configure_map,configure_map,rendering_category_hide"/>*

![Topo stili üzerinde İÇN](@site/static/img/map/poi_layer_topo_style.png)  

</TabItem>

</Tabs>

OsmAnd'deki her İÇN türüne belirli bir simge ve renk atanmıştır. İÇN'nin [yakınlaştırma seviyesi](../map/vector-maps.md#details) ve tasarımı bazı [harita stillerinde](../map/map-styles.md) farklı olabilir.  

OsmAnd [harita stilinde](../map/map-styles.md) ibadet yerleri (kiliseler, camiler, sinagoglar, tapınaklar ve diğerleri) seçici olarak görüntülenir. Düşük yakınlaştırma seviyelerinde yalnızca en dikkat çekici olanlar gösterilir, diğerleri yakınlaştırdıkça görünür. [*<Translate android="true" ids="rendering_attr_moreDetailed_name"/>*](../map/vector-maps.md#details) ayarı etkinleştirildiğinde, tüm ibadet yerleri daha düşük bir yakınlaştırma seviyesinde görünür. [Gece modunda](../map/vector-maps.md#map-mode) simgeleri, gündüz modunda olduğu gibi arka plan dairesi olmadan gösterilir.

Daha fazla bilgi için [okuyun](../map/vector-maps.md#hide).


## İşaretleyiciler {#markers}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,map_markers_item"/>*

![Harita işaretleyicileri Android](@site/static/img/map/map_markers_android.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,map_markers"/>*

![Harita işaretleyicileri iOS](@site/static/img/map/map_markers_ios.png)  

</TabItem>

</Tabs>

[Harita işaretleyicileri](../personal/markers.md) haritada bayrak olarak işaretlenmiş geçici noktalardır. Görünümleri **oklar** (Haritadaki oklar) ve **mesafe göstergesi** (Yön çizgileri) kullanılarak özelleştirilebilir.  

İşaretleyicilerin görünümü hakkında daha fazla bilgiyi bu [makalede](../personal/markers#appearance-on-the-map) okuyabilirsiniz.


## İz Noktaları {#track-waypoints}

![Haritadaki iz](@site/static/img/map/track_point_on_map.png)

İz noktaları (ara noktalar) İz (GPX) dosyalarının bir parçasıdır. Bu noktalar, iz haritada ise otomatik olarak görüntülenir. [Favoriler](#favorites) gibi görünür ve yapılandırılabilirler - simge, adlar, renk, şekil. Ara nokta nasıl oluşturulur ve eklenir, [makalede](../map/tracks/track-context-menu.md#add-waypoint-to-a-track) okuyun.  

Haritadaki izler hakkında daha fazla bilgi için [okuyun](../map/tracks/index.md).


## Arama Sonuçları (İÇN) {#search-results-poi}

![İÇN araması](@site/static/img/map/poi_search.png) ![İÇN arama sonucu](@site/static/img/map/poi_search_result.png)

Arama sonuçları, haritada özel bir İÇN katmanı olarak görüntülenebilir. Arama sırasında, İÇN'leri haritada görüntülemek için özel bir satıra (**<Translate android="true" ids="shared_string_show_on_map"/>**) dokunun.  

İÇN'leri kapatmak için sağ üst köşedeki **X** tuşuna basın.  

[Arama](../search/index.md) hakkında daha fazla bilgi edinin.


## * Sokak Seviyesi Görüntüleri {#-street-level-imagery}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_map,street_level_imagery"/>*

![Mapillary filtresi](@site/static/img/map/mapillary_filter.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,configure_map,street_level_imagery"/>*

![Mapillary sokak görünümü](@site/static/img/map/mapillary_street-view.png)

</TabItem>

</Tabs>

[Sokak seviyesi görüntüleri (Mapillary)](../plugins/mapillary.md) haritada yeşil noktalar olarak görüntülenir. Sokak görünümünün fotoğrafları bu noktalara eklenir. Bir [filtre](../plugins/mapillary.md#data-filtering) oluşturabilir ve haritada görüntülemek istediğiniz fotoğrafları seçebilirsiniz. Bir sokak görünümü fotoğrafını açmak için yeşil noktaya dokunun.  

[Mapillary eklentisi](../plugins/mapillary.md) gerektirir.

Android'de [Panoramax](../plugins/panoramax.md) sokak düzeyinde görüntüleri mor çizgiler ve fotoğraf noktaları olarak gösterilir. Fotoğrafları katkıda bulunana, tarihe veya türe göre [filtreleyebilirsiniz](../plugins/panoramax.md#data-filtering). Bir fotoğrafı açmak için fotoğraf noktasına dokunun.

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/>*

[Panoramax eklentisi](../plugins/panoramax.md) gerektirir.


## * Park Noktası {#-parking-point}

![Sınırlı park](@site/static/img/map/context_menu_limited_parking.png) ![Sınırsız park](@site/static/img/map/context_menu_unlimited_parking.png)

Bir [Park noktası](../plugins/parking.md), kullanıcılar tarafından haritada aracın tam konumu hakkında bilgi depolamak için işaretlenmiş bir noktadır. Sınırsız ve sınırlı park bölgelerine ayrılabilir.  

[Park konumu eklentisi](../plugins/parking.md) gerektirir.


## * Wikipedia {#-wikipedia}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*

![Haritadaki Wikipedia](@site/static/img/map/map-wikipedia-on-map.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,configure_map,download_wikipedia_maps"/>*

![Wikipedia dili - iOS](@site/static/img/map/map-wikipedia-language-ios.png)

</TabItem>

</Tabs>

OsmAnd, "W" logosuyla işaretlenmiş ve Wikipedia makalelerine bağlantılı özel ilgi çekici noktalara sahiptir. Bu noktalar, arama yoluyla veya <Translate android="true" ids="configure_map"/> → <Translate android="true" ids="layer_poi"/>'ye giderek diğer İÇN türleri gibi görüntülenebilir. Ancak, Wikipedia makalelerini **mevcut dillere** göre filtrelemenin özel bir yolu vardır.  

Wikipedia özelliğini OsmAnd'de nasıl indireceğinizi ve kullanacağınızı [buradan](../plugins/wikipedia.md) okuyun.


## * Ortam Noktaları (Android) {#-media-points-android}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_map,shared_string_media"/>*

![S/G İÇN](@site/static/img/map/av_poi.png)

</TabItem>

</Tabs>

Ortam noktaları, kullanıcılar tarafından oluşturulan ve haritada gösterilen ses, video ve fotoğraf notlarıdır.  

[Ortam eklentisi](../plugins/audio-video-notes.md) gerektirir.


## * OSM Düzenleme Noktaları {#-osm-edit-points}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_map,layer_osm_edits"/>*

![OSM düzenleme İÇN](@site/static/img/map/osm_edit_poi.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,configure_map,configure_map,osm_edits_title"/>*

![OSM düzenleme İÇN](@site/static/img/map/osm_edit_poi.png)

</TabItem>

</Tabs>

OSM düzenleme noktaları, [OpenStreetMap projesine](https://www.openstreetmap.org/) eklenmek üzere kullanıcılar tarafından oluşturulan İÇN'lerdir.  

[OSM Düzenleme eklentisi](../plugins/osm-editing.md) gerektirir.


## * OSM Notları {#-osm-notes}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_map,layer_osm_bugs"/>*

![OSM notları](@site/static/img/map/osm_note.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,configure_map,configure_map,osm_notes_online_layer"/>*

![OSM notları](@site/static/img/map/osm_note.png)

</TabItem>

</Tabs>

OSM notları, [OpenStreetMap](https://www.openstreetmap.org/) harita verileriyle ilgili sorunları bildirmek için kullanıcı tarafından oluşturulan İÇN'lerdir. Yeni notlar (henüz OpenStreetMap'e yüklenmemiş) yeşil renkte **+** ile, kapalı notlar yeşil renkte "V" ile ve açık notlar kırmızı renkte işaretlenir. Notları görüntülemek için yakınlaştırma seviyesini özelleştirebilir ve kapalı notları gösterip göstermeyeceğinizi seçebilirsiniz.  

[OSM Düzenleme eklentisi](../plugins/osm-editing.md) gerektirir.


## Rota Boyunca Noktalar {#points-along-the-route}

Ara noktalar, İÇN'ler, Favori noktalar ve Sesli/görüntülü notlar, konumları ve rotaları [GPX (GPS Değişim Formatı)](https://en.wikipedia.org/wiki/GPS_Exchange_Format) olarak kaydetme kavramına atıfta bulunur. Bunları tanımlamak ve düzenlemek için [aynı etiketleri](../map/tracks/track-context-menu.md#display-custom-gpx-tags) kullanabilirsiniz.  

[Ara noktalar](#track-waypoints) bir harita veya rota üzerindeki tek tek noktalardır. Seyahatlerinizi kaydetmek veya gezinmek için önemli olabilecek belirli yerleri işaretlemek için kullanılabilirler. Örneğin, önemli bir kavşağı veya yön değişikliğini belirtmek için haritada bir ara nokta oluşturabilirsiniz.  

[İlgi çekici noktalar (İÇN'ler)](#points-of-interest-pois) kullanıcılar için özel ilgi çekici yerlerdir. Bunlar, işaretler, restoranlar, oteller, benzin istasyonları ve not almak veya ziyaret etmek isteyebileceğiniz diğer ilgi çekici yerler olabilir.  

[Favori noktalar](#favorites), kullanıcıların özellikle önemli veya ilginç bulduğu ve favori yerler listelerine kaydettiği yerlerdir. Yerler, daha sonra bulmak ve geri dönmek isteyebileceğiniz herhangi bir konumu içerebilir.

[Ortam notları](#-media-points-android). GPX formatında, sesli ve görüntülü kayıtları ara noktalar olarak kaydedebilirsiniz. Bu, medya dosyalarını harita veya rota üzerindeki belirli konumlara ilişkilendirmenize olanak tanır.  

Tüm bu nokta türleri, konum bilgisi sağlamak ve navigasyon ve rota planlamasına yardımcı olmak için GPX formatında kaydedilebilir. Farklı amaçlara hizmet ederler, ancak genel fikir, coğrafi bilgileri depolamak ve iletmek, böylece navigasyon görevlerinizde kullanabilmenizdir.


## İlgili Makaleler {#related-articles}

- [Harita menüsünü yapılandır](../map/configure-map-menu.md)
- [Vektör haritaları (Harita stilleri)](./vector-maps.md)
- [Raster Haritalar (Çevrimiçi / Çevrimdışı)](./raster-maps.md)