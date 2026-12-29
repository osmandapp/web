---
source-hash: 0777f7978057e45db06348c7727c8588a1deffed11152e596787dc4b192770c9
sidebar_position: 13.5
title:  Panoramax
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

<InfoAndroidOnly />

## Genel Bakış {#overview}

Panoramax eklentisi, [Panoramax](https://panoramax.xyz/) kaynaklı sokak düzeyinde görüntüleri OsmAnd haritasında bir katman olarak gösterir. Panoramax, katkıda bulunanların açık lisanslı sokak düzeyinde fotoğraflar paylaştığı federe bir platformdur. Katman, fotoğrafların daha önce nerelerde çekildiğini gösterir; böylece bir yere gitmeden önce orayı inceleyebilir veya hâlâ yeni görüntü kaydedilmesi gereken yerleri planlayabilirsiniz.

Katmanı ve fotoğrafları görüntülemek için internet bağlantısı gereklidir.

OpenStreetMap'te [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax) etiketiyle bir POI'ye bağlanan fotoğraflar, Panoramax eklentisi devre dışı olsa bile POI bağlam menüsünün [Çevrimiçi fotoğraflar](../map/popular_places.md#online-photos) bölümünde gösterilir.


## Gerekli Kurulum Parametreleri {#required-setup-parameters}

OsmAnd haritasında Panoramax sokak düzeyinde görüntülerini görüntülemek için:

1. *Ana Menü*'nün *Eklentiler* bölümünde [Panoramax eklentisini](../plugins/index.md#enable--disable) etkinleştirin.
2. *Haritayı yapılandır* menüsünde gerekli profil için [Panoramax katmanını](#enable-layer) açın.


## Harita Katmanı {#map-layer}

![Haritada Panoramax katmanı Android](@site/static/img/plugins/panoramax/panoramax_map_layer_andr.webp)

Panoramax katmanı, sokak seviyesine kadar yakınlaştırdığınızda haritada görünür:

- **Mor çizgiler** — diziler, yani bir dizi fotoğrafın çekildiği güzergahlar.
- **Noktalar** — tek tek fotoğraflar. Daha fazla yakınlaştırdıkça çizgilerin üzerinde görünürler.

Fotoğrafı [Panoramax fotoğraf görüntüleyicisinde](#photo-viewer) açmak için bir noktaya dokunun. Bir fotoğraf noktası haritadaki başka bir nesneyle üst üste geliyorsa, bu konumdaki nesneler listesinden *<Translate android="true" ids="panoramax_image"/>* öğesini seçin.


### Katmanı Etkinleştir {#enable-layer}

![Haritayı yapılandır menüsünde Panoramax katmanı Android](@site/static/img/plugins/panoramax/panoramax_configure_map_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/>*

Katmanı görüntülemek için [Haritayı yapılandır](../map/configure-map-menu.md) menüsünün *Göster* bölümündeki **<Translate android="true" ids="panoramax"/>** satırını açın. Katman, her profil için ayrı ayrı açılıp kapatılır.

[Katman ayarlarını](#data-filtering) açmak için satırın yanındaki üç nokta düğmesine (&#8285;) dokunun.


### Veri Filtreleme {#data-filtering}

![Panoramax filtreleri Android](@site/static/img/plugins/panoramax/panoramax_filters_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/> → &#8285;*

Yalnızca ihtiyacınız olan fotoğrafları göstermek için katmanı filtreleyebilirsiniz:

- **<Translate android="true" ids="street_level_imagery"/>** — haritada Panoramax katmanını gösterir veya gizler.
- **<Translate android="true" ids="mapillary_menu_title_username"/>** — yalnızca seçilen katkıda bulunanın çektiği fotoğrafları gösterir. Bir kullanıcı adı yazmaya başlayın ve önerilerden seçin. Bu ada sahip bir katkıda bulunan bulunamazsa, *<Translate android="true" ids="wrong_user_name"/>* mesajı görüntülenir.
- **<Translate android="true" ids="shared_string_date"/>** — yalnızca seçilen dönemde çekilen fotoğrafları gösterir. *<Translate android="true" ids="mapillary_menu_date_from"/>* ve *<Translate android="true" ids="shared_string_to"/>* tarihlerini ayarlayın.
- **<Translate android="true" ids="mapillary_menu_title_pano"/>** — yalnızca 360° fotoğrafları gösterir.
- **<Translate android="true" ids="mapillary_menu_title_tile_cache"/>** — katmanın güncel verilerini yüklemek için **<Translate android="true" ids="shared_string_reload"/>** öğesine dokunun. Seçilen filtreler korunur.

Filtrelenen fotoğrafları haritada göstermek için **<Translate android="true" ids="shared_string_apply"/>** öğesine, tüm filtreleri temizlemek için **<Translate android="true" ids="shared_string_reset"/>** öğesine dokunun. Filtreler tüm profiller için aynıdır ve uygulama yeniden başlatıldıktan sonra da korunur.


## Fotoğraf Görüntüleyici {#photo-viewer}

![Panoramax fotoğraf görüntüleyici Android](@site/static/img/plugins/panoramax/panoramax_photo_viewer_andr.webp)

Haritada bir fotoğraf noktasına dokunduğunuzda, fotoğraf haritanın üzerinde açılır. Fotoğraf görüntüleyicide şunları yapabilirsiniz:

- Dizideki önceki veya sonraki fotoğrafa geçebilir ya da diziyi oynatabilirsiniz.
- Fotoğrafı çeken kişiyi, fotoğrafın çekildiği tarihi ve lisansını görebilirsiniz.
- Etrafa bakmak için 360° bir fotoğrafı sürükleyebilirsiniz.

Seçilen fotoğraf haritada işaretlenir. İşaretçi fotoğrafın nerede çekildiğini, işaretçinin konisi ise bakış yönünü gösterir. Fotoğraftan fotoğrafa geçtiğinizde veya 360° bir fotoğrafı döndürdüğünüzde, işaretçi görünümü takip eder.

Fotoğrafı Panoramax web sitesinde açmak için üç nokta düğmesine (&#8285;) dokunun ve **<Translate android="true" ids="open_panoramax"/>** öğesini seçin.

**Not:** İnternet bağlantısı olmadığında görüntüleyici *<Translate android="true" ids="panoramax_no_internet_desc"/>* mesajını gösterir. Bağlantı yeniden kurulduktan sonra **<Translate android="true" ids="retry"/>** öğesine dokunun.


## Hızlı Eylem {#quick-action}

**Göster / Gizle Panoramax** [Hızlı eylemi](../widgets/quick-action.md), Panoramax katmanını tek dokunuşla açar veya kapatır. Bu eylemi hızlı eylemlerin *Haritayı yapılandır* kategorisinde bulabilirsiniz.


## İlgili Makaleler {#related-articles}

- [Çevrimiçi Fotoğraflar](../map/popular_places.md#online-photos)
- [Mapillary](./mapillary.md)
- [Haritayı Yapılandır](../map/configure-map-menu.md)
- [Hızlı Eylem](../widgets/quick-action.md)