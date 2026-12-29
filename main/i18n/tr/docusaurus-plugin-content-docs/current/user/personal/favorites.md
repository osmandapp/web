---
source-hash: 5f0c40dafc071f723cf3e409a25e2160e91c3a7a655a401e44f1a51a32852653
sidebar_position: 7
title:  Favoriler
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


## Genel Bakış {#overview}

**Favoriler**, OsmAnd'ın harita üzerinde yer imleri (notlar) oluşturmanıza olanak tanıyan özelliğidir. Bu favori noktalar varsayılan olarak sarı yıldızlar olarak görüntülenir, ancak bunları farklı renkler, şekiller ve simgelerle tamamen özelleştirebilirsiniz. Favoriler, *6. yakınlaştırma seviyesinden* itibaren görünür hale gelen özel bir harita katmanında gruplandırılır.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favoriler giriş android](@site/static/img/personal/favorites_intro_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Favoriler giriş ios](@site/static/img/personal/favorites_intro_ios.png)

</TabItem>

</Tabs>


## Favori Noktası {#favorite-point}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favoriler katmanı Android](@site/static/img/map/favorites_layer.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Favoriler katmanı iOS](@site/static/img/map/favorites_layer_ios.png)

</TabItem>

</Tabs>

Favoriler özel bir harita katmanının parçasıdır ve bunları harita üzerinde [adlarıyla](../map/point-layers-on-map.md#favorite-and-poi-names) birlikte [gösterebilir veya gizleyebilirsiniz](../map/point-layers-on-map.md#favorites). Bir favori noktaya dokunmak, ayrıntıları görüntülemenize ve noktayı [düzenlemenize veya silmenize](../map/map-context-menu.md#add--edit-favorite) olanak tanıyan [Bağlam menüsünü](../map/map-context-menu.md#favorites--track-points-from-the-group) açar.


### Oluştur {#create}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favori açıklama ekleme Android](@site/static/img/personal/favorite_add_descr_android.png)  ![Favori grubu Android](@site/static/img/personal/favorite_group_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Favori açıklama ekleme iOS](@site/static/img/personal/favorite_add_descr_ios.png)  ![Favori grubu iOS](@site/static/img/personal/favorite_group_ios.png)

</TabItem>

</Tabs>

Bir favori nokta eklemek için:

1. Haritada bir [İÇN](../map/point-layers-on-map.md#points-of-interest-pois) veya bir yapı seçin.  
    Bir İÇN için kısa dokunuş veya genel bir harita noktası için uzun dokunuş.
2. Harita bağlam menüsünden [Ekle (☆)](../map/map-context-menu.md#add--edit-favorite) öğesini seçin.

OSM verilerinden bir nokta eklerken, ilgili İÇN bilgileri otomatik olarak dahil edilir. Ayrıca herhangi bir harita konumuna [uzun dokunarak](../map/map-context-menu.md#select-any-point-long-tap) bir favori oluşturabilirsiniz.

***Favori nokta için alanlar:***

- **Ad** — Grup içinde benzersiz bir ad (*Gerekli*).
- **Adres** ve **Açıklama** (*İsteğe bağlı*).
- **Grup** — Mevcut bir [Favori grubundan](#manage-favorites) seçin veya yeni bir tane oluşturun. Android'de ayrıca bir grup içindeki alt klasörü seçebilir veya yeni bir tane oluşturabilirsiniz. İç içe klasörler tam yollarıyla görüntülenir (örneğin, *Seyahat* / *İtalya* / *Roma*).
- **Görsel özelleştirme** — Simge, renk, şekil ya varsayılan [grup görünümüyle](#change-group-appearance) eşleşebilir ya da ayrı ayrı özelleştirilebilir.
- **Medya** (*Yalnızca Android*) — Fotoğraf, video, ses kaydı veya Galerinizden/Dosyalarınızdan görüntü ekleyin.

**NOT:** [Haritayı yapılandır](../map/configure-map-menu) bölümünde Favoriler katmanı devre dışı bırakılmışsa, yeni bir favori noktası eklemek katmanı otomatik olarak etkinleştirerek yeni eklenen favorinin haritada görünmesini sağlar.


### Düzenle / Değiştir / Sil {#edit--replace--delete}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favori düzenleme Android](@site/static/img/personal/favorite_edit_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Favori düzenleme iOS](@site/static/img/personal/favorite_edit_ios.png)

</TabItem>

</Tabs>

Bir favori noktayı değiştirmek için:

1. Haritadaki favoriye [dokunun](../map/map-context-menu.md#select-an-object-single-tap) veya [Favorilerim](#manage-favorites) bölümüne gidin.
2. [*Harita bağlam menüsünden*](../map/map-context-menu.md#add--edit-favorite) **Favoriyi düzenle** öğesini seçin.

***Mevcut seçenekler:***

- **Ayrıntıları düzenle** — Ad, simge, grup, adres, açıklama ve eklenen medya.
- **Konumu değiştir** — Başka bir noktayı bununla değiştirin. Belirli bir noktayı (örn. *Park ettiğim arabam*) güncellemek veya yeni bir tane oluşturmak için kullanışlıdır.
- **Sil** — Düzenle menüsü aracılığıyla veya Android'deki sil düğmesi aracılığıyla silme seçeneğini kullanarak favoriyi kaldırın.


### Favori Simgeleri {#favorite-icons}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>* → *Favoriyi seç* → *<Translate android="true" ids="favourites_context_menu_edit,select_icon_profile_dialog_title"/>*

![Yerlerim favoriler android](@site/static/img/personal/favorite_icon_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>* → *Favoriyi seç* → *<Translate ios="true" ids="ctx_mnu_edit_fav,select_icon_profile_dialog_title"/>*

![yerlerim_ios](@site/static/img/personal/favorite_icon_3_ios.png)

</TabItem>

</Tabs>

**Simge seç** ekranı simgeleri [kategorilere](../search/search-poi.md#categories-and-their-filters) göre gruplandırır. Üstteki kategori çipleri satırı, listedeki bir kategorinin bölümüne doğrudan atlamanızı sağlar. Bir simgeyi ada veya anahtar kelimeye göre bulmak için büyüteç simgesine dokunun.

- *Son kullanılan* — Son seçilen simgeler hızlı yeniden kullanım için kendi bölümlerinde görünür.
- *Özel* — Belirli bir kategoriye bağlı olmayan genel amaçlı simge kümesi (yıldız, bayrak, işaretçi, kalp, kamera ve diğerleri).


### Özel Favoriler (Kişisel) {#special-favorites-personal}

*Kişisel klasör*, genellikle [navigasyonda](../navigation/setup/route-navigation.md#select-start-point) kullanılan **<Translate android="true" ids="favorite_home_category"/>** ve **<Translate android="true" ids="work_button"/>** gibi özel noktaları içerir. Bu klasörün bir *üç nokta menüsü* yoktur ve parametreleri değiştirilemez.


### Medya (Yalnızca Android) {#media}

![Medya](@site/static/img/personal/media_actions.webp) ![Medya](@site/static/img/personal/media_menu.webp)

Medya bölümü, bir favori noktasına fotoğraf, video, ses kaydı ve görüntü eklemenize olanak tanır. Medya, favori oluşturulurken, daha sonra Favoriyi düzenle ekranından veya doğrudan favorinin bağlam menüsünden eklenebilir. Medya eklemek için Favoriyi düzenle ekranındaki *+* düğmesine veya bağlam menüsündeki *Ekle* öğesine dokunun ve mevcut seçeneklerden birini seçin:
- **Fotoğraf çek** — Cihaz kamerasıyla yeni bir fotoğraf çekin.
- **Video notu çek** — Yeni bir video kaydedin.
- **Ses notu kaydet** — Bir ses notu kaydedin. OsmAnd'ın ses kaydetme izni yoksa cihazınız bu izni vermenizi ister.
- **Galeriden seç** — Cihazınızdan mevcut bir görüntüyü seçin.
- **Dosyalardan seç** — Dosya sisteminden bir görüntü seçin.

Medya eklendikten sonra, favori bağlam menüsündeki Medya kartında görünür. Hiçbir medya eklenmemişse kart *Medya yok* ifadesini ve bir *Ekle* düğmesini gösterir. Aynı Medya kartı [Ara noktalar](../map/tracks/track-context-menu.md#points--waypoints) için de kullanılabilir.

[Ortam eklentisi](../plugins/audio-video-notes.md) ile oluşturulan ses, video ve fotoğraf notları da ekli medyaya sahip favoriler olarak kaydedilir. Favorilere eklenen tüm medya, Yerlerim'in [Ortam sekmesinde](../personal/myplaces.md#media) de bulunur.

Medya kartı, eklenen öğelerin önizlemelerini gösterir. Görüntülenen öğeler seçilen sıralama düzenini takip eder. Tam galeriyi açmak için *Tümünü göster* öğesine dokunun. Galeri, seçilen favoriye eklenen tüm medyayı görüntüler.

Herhangi bir öğeye dokunarak tam ekran görünümünde açabilirsiniz. Fotoğraflar ve videolar doğrudan görüntülenebilir, ses kayıtları ise oynatma kontrollerini içerir.

Galeri aşağıdaki seçenekleri içerir:
- **Sıralama** — Sıralamayı seçmek için üstteki sıralama çubuğuna dokunun: En yakın, Son değiştirilen, Ad A - Z, Ad Z - A, Önce en yeni tarih, Önce en eski tarih, Önce en uzun süre veya Önce en kısa süre.
- **Özet** — Öğelerin altında galeri, fotoğraf, video ve ses notlarının sayısını ve toplam boyutlarını gösterir.
- **+ düğmesi** — Yeni medya ekleyin.
- **Düzenle** (kalem simgesi) — Seçim moduna girin. Ayrıca herhangi bir öğeye uzun dokunabilirsiniz.

Seçim modunda öğeleri seçmek için dokunun veya Tümünü seç'i kullanın. Üç nokta menüsü şunları sunar:
- **Dışa aktar** — Seçilen medya dosyalarını dışa aktarın.
- **Sil** — Seçilen medyayı favoriden kaldırın. OsmAnd tarafından saklanan ve başka hiçbir öğeye eklenmemiş medya cihazdan da silinir.

OsmAnd'da çekilen medya, `Type_YYYY-MM-DD_HH-mm-ss_location.ext` kalıbı kullanılarak adlandırılır, örneğin `Photo_2026-10-01_09-36-45_0hZTCM5Q--.jpg`. Ad; medya türünü, oluşturulma tarih ve saatini ve medyanın çekildiği konumu içerir, konum bir [OSM Shortlink](https://wiki.openstreetmap.org/wiki/Shortlink) olarak kodlanır.

## Favorileri Yönet {#manage-favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Yerlerim favoriler android](@site/static/img/personal/my_places_android_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>*

![yerlerim_ios](@site/static/img/personal/my_places_ios_new.png)

</TabItem>

</Tabs>

**Favorilerim** bölümü şunları yapmanızı sağlar:

- Belirli favorileri veya grupları [arama](#order--sorting--search). iOS'ta favori grupları (klasörler) üç bölüme ayrılır: **Sabitlenmiş**, **Görünür** ve **Gizli**. Boş bölümler görüntülenmez.
- [Toplu işlemler](#bulk-edit--delete) — Paylaşma, taşıma veya birden fazla favoriyi aynı anda silme.

### Sıralama / Arama {#order--sorting--search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favoriler android](@site/static/img/personal/favorites_points_sorting.webp) ![Favoriler android](@site/static/img/personal/favorites_folders_sorting.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Favoriler iOS](@site/static/img/personal/favorites_points_sorting_ios.webp) ![Favoriler iOS](@site/static/img/personal/favorites_folders_sorting.webp)
</TabItem>

</Tabs>

- **Sıralama** — Favori klasörleri ve noktaları, liste menüsündeki mevcut sıralama seçeneklerini kullanarak sıralanabilir. Favori noktalar için mevcut seçenekler şunlardır: *Ad A – Z*, *Ad Z – A*, *Son değiştirilme*, *Geçerli konuma en yakın*, *Harita merkezine en yakın*, *En yeni tarih önce* ve *En eski tarih önce*. Favori klasörleri için mevcut seçenekler şunlardır: *Ad A – Z*, *Ad Z – A*, *Son değiştirilme*, *En yeni tarih önce* ve *En eski tarih önce*. Varsayılan olarak, öğeler Ad A – Z'ye göre sıralanır. Sabitlenmiş klasörler her zaman listenin en üstünde görüntülenir. Diğer klasörlerden görsel olarak bir ayırıcı ile ayrılırlar. 
- **Arama** — Favorileri ada göre bulmak için [Küresel arama](../search/search-all.md) kullanın. Favori listesinde Arama sekmesindeki favori noktaları aramak için *Ara* (büyüteç) simgesine dokunun.

### Toplu Düzenle / Sil {#bulk-edit--delete}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favoriler eylemleri android](@site/static/img/personal/favorites_group_actions.png) ![Favoriler eylemi sil android](@site/static/img/personal/favorites_actions.png)

Birden fazla favori veya klasörü yönetmek için *Seçim modu*na girin. Seçim modunu iki şekilde açabilirsiniz:
- Sağ üst köşedeki *üç nokta menüsüne* dokunun ve *Seç* seçeneğini seçin.
- Bir favori noktasına veya klasöre uzun dokunun.

Seçim modu etkinleştirildiğinde, listedeki öğelerin yanında onay kutuları görünür. Gerekli favorileri veya klasörleri onay kutularına dokunarak seçin. Listede tüm öğeleri seçmek için sağ üst köşedeki Tümünü seç simgesine dokunun.

Mevcut eylemler, seçilen öğe türüne bağlıdır. Klasörler seçildiğinde, aşağıdaki eylemler mevcuttur:
- **Paylaş** — Seçilen klasörleri Favorites GPX dosyası olarak dışa aktarın.
- **Sil** — Seçilen klasörleri kaldırın.

Favori noktalar seçildiğinde, aşağıdaki eylemler mevcuttur:
- **Taşı** — Seçilen favorileri başka bir klasöre taşıyın.
- **Harita işaretçilerine ekle** — Seçilen noktaları Harita işaretçileri listesine ekleyin.
- **İze ekle** — Seçilen noktaları bir ize ekleyin.
- **Navigasyona ekle** — Seçilen noktaya navigasyonu başlatın.
- **Sil** — Seçilen favorileri kaldırın.

</TabItem>

<TabItem value="ios" label="iOS">

![Favoriler eylemleri ios](@site/static/img/personal/favorites_actions_folders.webp) ![Favoriler eylemleri ios](@site/static/img/personal/favorites_actions_points.webp)

Birden fazla favori noktası veya klasörü yönetmek için sağ üst köşedeki *üç nokta menüsüne* dokunup *Seç* seçeneğini belirleyerek *Seçim modu*na girin. Seçim modu etkinleştirildiğinde, listedeki öğelerin yanında onay kutuları görünür. Gerekli favori noktalarını veya klasörleri onay kutularına dokunarak seçin. Listede tüm öğeleri seçmek için sağ üst köşedeki Tümünü seç simgesine dokunun.

Seçilen favori noktaları için mevcut eylemler şunlardır:

- **Paylaş** — Seçilen noktaları Favorites.gpx dosyası olarak dışa aktarın.
- **Taşı** — Seçilen favori noktalarını başka bir klasöre taşıyın.
- **Görünümü değiştir** — Seçilen favori noktalarının rengini, simgesini ve şeklini değiştirin. Her noktanın kendi stilini korumak için *<Translate ios="true" ids="shared_string_unchanged"/>* seçeneğini belirleyin.
- **Harita işaretçilerine ekle** — Seçilen noktaları Harita işaretçileri listesine ekleyin.
- **İze ekle** — Seçilen noktaları bir ize ekleyin.
- **Navigasyona ekle** — Seçilen noktaları navigasyona ekleyin.
- **Sil** — Seçilen favori noktalarını kaldırın.

Seçilen klasörler için aynı eylemler kullanılabilir ve şu ek seçenekler bulunur:

- **Haritada göster** / **Haritada gizle** — Seçilen klasörlerdeki favori noktaları haritada gösterin veya gizleyin.
- **Sabitle** / **Sabitlemeyi kaldır** — Seçilen klasörleri sabitleyin veya sabitlemeyi kaldırın.

</TabItem>

</Tabs>


### Favori Grup Eylemleri {#favorite-group-actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favoriler klasör işlevleri android](@site/static/img/personal/favorites_folder_functions.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Favoriler eylemleri ios](@site/static/img/personal/favorite_add_new_group_2_ios.webp)

</TabItem>

</Tabs>

Android'de her klasörün yanındaki ***Üç nokta menüsünü*** kullanarak favori gruplarını yönetin. iOS'ta klasöre ***uzun dokunarak*** favori gruplarını yönetin: 

- **<Translate android="true" ids="shared_string_show_on_map"/>** / **Haritada gizle** — Klasördeki favori noktaları haritada göstermek veya gizlemek için bu seçeneği açıp kapatın.
- **<Translate android="true" ids="pin_folder"/>** — Seçilen klasörü favoriler listesinin en üstünde tutmak için sabitleyin, daha hızlı erişim için.
- **<Translate android="true" ids="shared_string_rename"/>** — Seçilen klasörün adını değiştirmek için bu seçeneği kullanın.
- [<Translate android="true" ids="change_default_appearance"/>](#change-group-appearance) — Klasördeki favori noktaların haritada nasıl göründüğünü simgelerini, renklerini veya etiketlerini değiştirerek özelleştirin.
- **<Translate android="true" ids="shared_string_share"/>** — Klasördeki favori noktaları bir *Favorites.gpx* dosyası olarak dışa aktararak paylaşın, böylece verilerinizi aktarmak veya yedeklemek kolaylaşır.
- **<Translate android="true" ids="shared_string_move"/>** — Seçilen klasörü, içindeki tüm favori noktaları ve iç içe alt klasörleriyle birlikte başka bir klasöre taşıyın. Geçerli klasör ve alt klasörleri hedef olarak seçilemez.
- **<Translate android="true" ids="shared_string_add_to_map_markers"/>** / **Harita işaretçilerinden kaldır** — Klasördeki tüm favori noktaları *Harita işaretçileri listesine* ekleyin veya gerektiğinde kaldırın, kolay başvuru için.
- **<Translate android="true" ids="add_to_a_track"/>** — Seçilen klasördeki tüm favori noktaları bir ize ekleyin. Bu, iz seçme ekranını açar burada bir iz seçebilir veya oluşturabilirsiniz.
- **<Translate android="true" ids="add_to_navigation"/>** — Alt klasörler dahil, seçilen klasördeki tüm favori noktaları navigasyona ekleyin.
- **<Translate android="true" ids="shared_string_delete"/>** — Seçilen favoriler klasörünü ve içindeki tüm noktaları kalıcı olarak silin.

### Grup Görünümünü Değiştir {#change-group-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *Üç nokta menüsü → Varsayılan görünümü değiştir*

![Favoriler klasör işlevleri android](@site/static/img/personal/favorite_change_appearance_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *Klasöre uzun dokunun → Varsayılan görünüm*

![Favoriler eylemleri ios](@site/static/img/personal/favorite_add_new_group_3_ios.webp)

</TabItem>

</Tabs>

**Grup Görünümünü Değiştir** seçeneği, bir klasördeki tüm favoriler için varsayılan bir stil ayarlamanıza olanak tanır. Aşağıdaki parametreleri ayarlayabilirsiniz:

- **Simge** — Mevcut kategorilerden bir simge seçin.
- **Renk** — Favorileri vurgulamak için düz bir renk seçin.
- **Şekil** — Bir işaretçi şekli (daire, kare, sekizgen) seçin.

Klasördeki favoriler zaten farklı simgeler, renkler veya şekillere sahipse, *Orijinal durum* görüntülenir. Bu, her favorinin mevcut stilini koruduğu anlamına gelir, yeni bir tane seçmediğiniz sürece. Kaydederken, değişikliklerin nasıl uygulanacağını seçmeniz için ayrıca sorulacaktır:

- **Yalnızca yeni noktalara uygula** — Mevcut favoriler değişmez; yeni favoriler varsayılan görünümü miras alır.
- **<Translate android="true" ids="apply_to_existing"/>** (*Yalnızca Android*) — Yalnızca klasördeki mevcut favorileri güncelleyin.
- **Tüm noktalara uygula** — Yeni stili hem mevcut hem de gelecekteki favorilere uygulayın.

iOS'ta yalnızca klasördeki mevcut favorileri güncellemek için *<Translate ios="true" ids="default_appearance"/>* ekranının altındaki *<Translate ios="true" ids="apply_to_existing"/>* öğesine dokunun. Değişiklikler hemen uygulanır.

Bu esneklik, bir klasörün görünümünü standartlaştırmanıza veya benzersiz özelleştirmeleri korurken yeni noktalar için varsayılanlar ayarlamanıza olanak tanır.


## Dışa Aktar / İçe Aktar {#export--import}

OsmAnd, favorileri [yedeklemek](./import-export.md) ve [geri yüklemek](./import-export.md#import) için çeşitli yöntemler sunar:

- **Yedekleme konumları** — Yerel depolama, [OsmAnd Cloud](../personal/osmand-cloud.md) (yalnızca [OsmAnd Pro veya OsmAnd Start aboneliği](../purchases/index.md) ile) veya anlık mesajlaşma uygulamaları.

- **Dosya biçimi** — Favoriler `.gpx` dosyaları (favorites.gpx) olarak kaydedilir. Ekli medyasıyla birlikte favorileri yedeklemek için `.osf` biçimini kullanın. Yedeği içe aktarmak hem favori noktaları hem de ilişkili medyayı geri yükler.


### Ücretsiz Bulut Yedekleme {#free-cloud-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Favoriler klasör işlevleri android](@site/static/img/personal/favorites_free_backup_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>*

![Favoriler eylemleri ios](@site/static/img/personal/favorites_free_backup_2_ios.webp)

</TabItem>

</Tabs>

[Ücretsiz Favoriler Yedekleme](../personal/osmand-cloud.md#osmand-start), OsmAnd uygulamasında **Android, iOS** veya **Web** sürümleri için favori noktalarınızı (konumlarınızı) yedeklemenize ve bunları OsmAnd Cloud'dan geri yüklemenize olanak tanıyan özel bir satın alma planıdır. Bu plan, [OsmAnd Free veya Maps+](../purchases/index.md) kullanıcıları için mevcuttur.  

*Ücretsiz Favoriler Yedekleme* şu avantajları sunar:

- **Ödeme gerekmez**. Ücretli abonelik satın almadan yedekleme özelliğini kullanın.
- **Favori noktaları kaydedin**. Cihazınız çökerse veya uygulama silinirse kaybetmemek için OsmAnd'daki favori noktalarınızı düzenli olarak kaydedin.
- **Favori noktaları aktarın**. Birden fazla cihazda OsmAnd kullanıyorsanız, *Ücretsiz Favoriler Yedekleme* özelliği ile favori noktalarınızı yeni bir cihaza aktarın.  


### Yedekleme Nasıl Oluşturulur {#how-to-create-a-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Favoriler klasör işlevleri android](@site/static/img/personal/favorites_free_backup_purch_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>*

![Favoriler eylemleri ios](@site/static/img/personal/favorites_free_backup_purch_ios.png)

</TabItem>

</Tabs>

*Ücretsiz Ayarlar Yedekleme* özelliğini kullanmak için bir OsmAnd Cloud hesabına ihtiyacınız var. *OsmAnd Pro* hesabınız veya aktif bir *OsmAnd Cloud hesabı* varsa, tanıtım banner'ını görmezsiniz.  

- *Ücretsiz Favoriler Yedekleme banner'ı*. Yedekleme işlemini başlatmak için bu banner'a dokunun.
- Bir OsmAnd Cloud hesabınız yoksa [kayıt kılavuzundaki](../personal/osmand-cloud.md#login) talimatları izleyerek *kayıt adımını tamamlayın*.
- *OsmAnd Satın Almalar* menüsüne gidin (*Menü → Ayarlar → Satın Almalar*).
- *[OsmAnd Start paketi](../personal/osmand-cloud.md#osmand-start)*. Ücretsiz Ayarlar Yedekleme özelliğine erişmek için bu seçeneği seçin.
- Ayarlarınızın *bir yedeğini oluşturun*.


### Favori Grup {#favorite-group}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favoriler klasör işlevleri android](@site/static/img/personal/favorites_folder_functions_2_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Favoriler eylemleri ios](@site/static/img/personal/favorites_actions_1_ios.webp) 
</TabItem>

</Tabs>

- Birden fazla favori klasörünü paylaşmak için [Seçim modu](#bulk-edit--delete)na girin, gerekli klasörleri seçin ve *Paylaş* öğesine dokunun.
- Tek bir favori klasörünü paylaşmak için [Favori Grup Eylemleri](#favorite-group-actions) bölümüne bakın. Android'de klasör ekli medya içeriyorsa bir Paylaş alt sayfası görünür. Şunları seçebilirsiniz:
    - *Yalnızca noktalar* — Klasördeki favori noktaları GPX dosyası olarak paylaşın.
    - *Noktalar ve medya* — Favori noktaları ve ekli medyayı arşiv olarak paylaşın.


### Otomatik Favoriler Yedekleme {#automatic-favorites-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *Android → data → net.osmand → files → backup*

![Favoriler yedekleme dışa aktarma Android](@site/static/img/personal/favorites_backup_export_andr.png)  ![Favoriler otomatik yedekleme android](@site/static/img/personal/favorites_autobackup_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *Dosyalar → iPhone'umda → OsmAnd Haritaları → favourites_backup*

![Favoriler otomatik yedekleme ios](@site/static/img/personal/favorites_autobackup.png)  

</TabItem>

</Tabs>

OsmAnd, favoriler her düzenlendiğinde otomatik olarak bir **yedekleme dosyası** oluşturur ve toplamda en fazla 10 yedekleme dosyası tutar, günde en fazla 2 yeni yedekleme ile.

- **Android**: Yedeklemeler *Android → data → net.osmand → files → backup* konumunda saklanır. Bunlara erişmek için üçüncü taraf bir dosya yöneticisi kullanın.

- **iOS**: Dosyalar *Dosyalar → iPhone'umda → OsmAnd Haritaları → favourites_backup* konumunda bulunur.

**Manuel yedekleme dışa aktarma**  

- *<Translate android="true" ids="shared_string_menu,shared_string_settings,export_to_file,shared_string_resources,favorites_backup"/>* adresine gidin.
- `.osf` dosyasını yerel depolamaya, bulut hizmetlerine aktarın veya doğrudan paylaşın.

:::caution
***Android'in*** en son sürümlerinde sistem dizinlerine erişim kısıtlıdır. Ancak, favoriler dosyası arşivden çıkarıldıktan sonra, mesajlaşma uygulamalarına veya bulut hizmetlerine vb. iletilmesi hala mümkündür.  
:::


### GPX Dosyasındaki Favoriler {#favorites-in-gpx-file}

Bir Favori hakkındaki tüm bilgiler etiketler kullanılarak saklanır ve açıklanır. Bir Favori noktası oluştururken, kendi [açıklamanızı](#favorite-point) yazabilir veya noktanızın oluşturulduğu OSM [ilgi çekici nokta (İÇN)](../map/point-layers-on-map.md#points-of-interest-pois) verilerinden bilgileri kullanabilirsiniz. Favori noktaları, İÇN'ler ve Ara noktalar, bilgileri depolamak için aynı **etiketleri** kullanır ve **GPX dosya biçiminde** kaydedilir.  

[OSM Düzenleme eklentisi](../plugins/osm-editing.md) etkinse, OpenStreetMap nesnesinden oluşturulan bir Favori, bu nesneye giden bağlantıyı da `osm_url` etiketinde saklar, örneğin `https://www.openstreetmap.org/node/7235345886`. Bağlantı, dışa aktarılan ve paylaşılan Favori dosyalarında ve yedeklerde korunur.

Favoriler ayrıca standart GPX `<link>` öğelerini kullanarak ekli medyaya referanslar içerebilir. 


```xml
<gpx version="1.1" creator="OsmAnd" xmlns="http://www.topografix.com/GPX/1/1" xmlns:osmand="https://osmand.net" xmlns:test="https://test.net" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">
    <wpt lat="37.5460870" lon="-77.4532843">
        <time>2023-06-07T12:31:35Z</time>
        <name>Test</name>
        <type>SOTM</type>
        <extensions>
            <osmand:address>Floyd Avenue (The Fan) 907, Richmond</osmand:address>
            <osmand:icon>place_town</osmand:icon>
            <osmand:background>circle</osmand:background>
            <osmand:color>#ff4e4eff</osmand:color>
            <osmand:osm_url>https://www.openstreetmap.org/node/7235345886</osmand:osm_url>
            <test:country>United States</test:country>
            <test:state>Virginia</test:state>
            <test:telephone>(804) 828-0100</test:telephone>
            <test:postcode>23284</test:postcode>
            <test:start_date>Thursday, June 8, 2023</test:start_date>
        </extensions>
    </wpt>
</gpx>
```  


## İlgili Makaleler {#related-articles}

- [İzleri Yönet](../personal/tracks/manage-tracks.md#import--export-track)
- [Arama Geçmişi](../search/search-history.md#export-and-share)
- [Renk Paleti Şemaları](../personal/color-palette-schemes.md)