---
source-hash: 36e97b90c3769611facb2ea509fb7332fc9cfadf389290599e8b1eb4dd90b35a
sidebar_position: 7
title:  Raster Haritalar (Çevrimiçi / Çevrimdışı)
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

## Genel Bakış {#overview}

Raster haritalar, OsmAnd vektör haritalarına önemli ve kullanışlı eklemelerdir. Çeşitli harita kaynaklarını vektör haritalarla birleştirmenize olanak tanır. Örneğin, tepeler ve yamaçlar hakkındaki bilgiler bir raster katman olarak görüntülenir. Yürüyüş parkurları, yağmur haritaları, gerçek zamanlı trafik verileri ve uydu görüntülerinin saydam bir temel vektör harita üzerinde bir katmanını görüntüleyebilirsiniz. Ayrıca varsayılan haritaları web'deki raster döşemelere de geçirebilirsiniz.

OsmAnd'daki raster haritalar tipik olarak bir ızgarada düzenlenmiş küçük görüntüler (döşemeler) kümesi olarak teslim edilir. Yolları, noktaları ve poligonları veri olarak depolayan vektör haritaların aksine, raster döşemeler önceden oluşturulmuş görüntülerdir ve her pikselin sabit bir değeri olduğu için yüksek yakınlaştırma seviyelerinde pikselli görünebilir.

**Avantajlar:**
- Raster haritalar önceden oluşturulduğu için daha hızlı yüklenir, cihazın verileri gerçek zamanlı olarak işlemesi ve oluşturması gerekmez.
- Raster haritalar göz atarken dinamik olarak yüklenebilir.
- Çevrimdışı bir önbellek oluşturabilir ve yalnızca eksik döşemeleri gerektiğinde indirebilirsiniz.
- Raster haritalar için sınırsız sayıda harici web kaynağı kullanabilirsiniz, bu da uydu görünümleri veya özel haritalar gibi farklı harita türleri için esneklik sağlar.
- Trafik bilgileri gibi raster veriler, sona erme süresinden sonra düzenli olarak güncellenebilir (örneğin, yapılandırmaya bağlı olarak her 20-30 dakikada bir).

**Dezavantajlar:**
- Raster haritalar vektör haritalardan önemli ölçüde daha fazla yer kaplar. Örneğin, bir şehir haritası vektör harita olarak 15 MB olabilir, ancak yakınlaştırma seviyesi 15'te 50 MB'a, yakınlaştırma seviyesi 16'da 200 MB'a ve yakınlaştırma seviyesi 17'de 800 MB'a kadar çıkabilir.
- Daha fazla bilgi almak için raster haritalardaki belirli yerlere veya nesnelere dokunamazsınız.
- Raster haritalar belirli nesneleri hariç tutmak için stilize edilemez veya değiştirilemez.
- Çok fazla yakınlaştırma, özellikle yüksek çözünürlüklü döşemeler mevcut değilse, görüntünün pikselli görünmesine neden olabilir.
- Haritayı metni döndürmeden döndürmek mümkün değildir, bu da etiketleri okumayı zorlaştırabilir.


## Kullanım Durumları {#use-cases}

Raster haritaların geniş bir kullanım alanı vardır. İşte en popüler olanlardan bazıları:

- Uydu görüntüleri bir altlık olarak.
- Gerçek zamanlı trafik bilgileri.
- Yağmur tahmini bir katman olarak.
- Tepelerin ve yamaçların gölgelendirmesiyle topografik haritalar.
- Aktif bisiklet ve koşu rotaları bir katman olarak.
- Gerçek zamanlı gemi bilgileri.
- OSM düzenlemesi için çevrimiçi OpenStreetMap döşemeleri.

![Çevrimiçi haritalara genel bakış](@site/static/img/plugins/online-maps/online-maps-overview.png)

:::tip
Ayrıca haritaların [ana kaynağını](#main) vektör haritalardan çevrimiçi döşemelere değiştirebilirsiniz.
:::


## Başlarken {#getting-started}

**Eklentiyi etkinleştirin**.

- **iOS**. *iOS* için bu özellik varsayılan olarak çalışır.
- **Android**. *Android* için, OsmAnd'da raster haritaları kullanmak için [Çevrimiçi haritalar eklentisini](../plugins/online-map.md) etkinleştirmeniz gerekir. Şu adımları izleyin: *<Translate android="true" ids="shared_string_menu,plugin_settings,shared_string_online_maps"/> → &#8942; → <Translate android="true" ids="shared_string_enable"/>*

**[Katman parametrelerini değiştirin](#layers)**. Raster harita katmanlarını harmanlamak için, ekran kaydırıcısını kullanarak katman görünürlüğünü ayarlayabilirsiniz. Ayrıca, poligonları gizleyerek vektör harita stilini değiştirebilir, böylece alt katmanlar daha görünür hale gelir. Bu, özellikle uydu görüntülerini görüntülerken kullanışlıdır.


## Katmanlar {#layers}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Haritaları göster](@site/static/img/plugins/online-maps/show-maps-andr_new.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Haritaları göster](@site/static/img/plugins/online-maps/show-maps-ios_new.png)  

</TabItem>

</Tabs>

OsmAnd'da raster haritalar, çevrimdışı kullanım için optimize edilmiş varsayılan vektör haritaların yanı sıra ek bir harita kaynağı olarak hizmet edebilir.  

Temel haritanızı tamamlamak için bir veya iki çevrimiçi döşeme katmanı ekleme esnekliğine sahipsiniz. Bu, ekranınızda aynı anda üç harita katmanına kadar (artı Arazi) görüntülemenizi sağlar (artı Arazi). Bunları bir pasta gibi düşünün: [**Alt Katman**](#underlay) (alttaki raster taban), [**Ana**](#main) (vektör veya raster çekirdek), [**Üst Katman**](#overlay) (üstteki raster), tümünün üzerinde [**Arazi**](#terrain) gölgelendirmesiyle. Örneğin, uydu görüntüsünü Alt Katman olarak, OsmAnd'ın çevrimdışı vektör haritasını Ana katman olarak azaltılmış görünürlükle ve bisiklet yolu haritasını Üst Katman olarak kullanabilirsiniz.

>[Vektör haritalar](./vector-maps.md), [Ana](#main) katmanında (**yalnızca** orada ve varsayılan olarak) kullanılabilir. Raster haritalar üç katmanda da kullanılabilir: Ana, Alt Katman ve Üst Katman.



Bu katmanları daha hızlı değiştirmek istiyorsanız ([Ana harita kaynağı](#main), [Üst Katman](#overlay), [Alt Katman](#underlay) ve [Arazi](#terrain)), harita ekranına bir [Hızlı Eylem (Özel düğme)](../widgets/quick-action.md) ekleyebilir ve buna karşılık gelen harita eylemlerini atayabilirsiniz.

Katmanlarınızla harmanlamak için temel haritanın görünürlüğünü de ayarlayabilirsiniz. Gerekirse, hızlı ayarlamalar için ana ekranda bir kaydırıcı etkinleştirebilirsiniz.

### Ana {#main}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_map,layer_map,gpx_add_track"/>*  

![Haritaları göster](@site/static/img/plugins/online-maps/map_source_1.png) ![Haritaları göster](@site/static/img/plugins/online-maps/map_source_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,configure_map,map_settings_type,shared_string_online_maps,map_settings_install_more"/>*  

![Haritaları göster](@site/static/img/plugins/online-maps/map_type_new.png)

</TabItem>

</Tabs>

Varsayılan olarak, ana harita [Çevrimdışı vektör haritalarına](./vector-maps.md) (OsmAnd haritaları) ayarlanmıştır, çevrimdışı kullanım için optimize edilmiştir. Listeden (_Daha fazla ekle_(Android) veya _Daha fazla yükle_ (iOS)) farklı bir harita kaynağı seçebilir veya [kendi stilinizi ekleyebilirsiniz](#add-new-online-source).

### Üst Katman {#overlay}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_map,layer_overlay"/>*  

![Alt katman / üst katman yapılandırması Android](@site/static/img/plugins/online-maps/overlay-andr.webp)  

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,configure_map,map_settings_overunder,map_settings_over"/>*  

![Alt katman / üst katman yapılandırması iOS](@site/static/img/plugins/online-maps/overlay-ios.webp)  

</TabItem>

</Tabs>

1. Üst katman haritasını *açın/kapatın*.
2. *<Translate android="true" ids="overlay_transparency"/>* (*Android*) / *<Translate ios="true" ids="visibility"/>* (*iOS*). %0'da Üst Katman haritası gizlenir; %100'de tamamen görünür.
3. *<Translate android="true" ids="show_transparency_seekbar"/>* (*Android*) / *<Translate ios="true" ids="map_settings_show_slider_map"/>* (*iOS*). Görünürlük ayarına hızlı erişim.
4. *Katman üstü harita kaynağı* (*Android*) / *Mevcut katmanlar* (*iOS*). Yüklemek veya güncellemek için bir döşeme haritası seçebilirsiniz.
5. *Harita sembollerini göster* - metin, yol işaretleri ve diğerleri gibi.  
6. *Çevrimiçi kaynak ekle* (*iOS*). [Yeni çevrimiçi kaynak ekleyin](#add-new-online-source).
7. *Belgelerden içe aktar* (*iOS*).

### Alt Katman {#underlay}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_map,layer_underlay"/>*  

![Alt katman / üst katman yapılandırması Android](@site/static/img/plugins/online-maps/underlay-andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,configure_map,map_settings_overunder,map_settings_under"/>*

![Alt katman / üst katman yapılandırması iOS](@site/static/img/plugins/online-maps/underlay-ios.webp)  

</TabItem>

</Tabs>

1. Alt katman haritasını *açın/kapatın*.
2. *<Translate android="true" ids="map_transparency"/>*. %100'de temel harita tamamen görünür; %0'da yalnızca Alt Katman haritası gösterilir.
3. *<Translate android="true" ids="show_transparency_seekbar"/>* (*Android*) / *<Translate ios="true" ids="map_settings_show_slider_map"/>* (*iOS*). Görünürlük ayarına hızlı erişim.
4. *Alt katman harita kaynağı* (*Android*) / *Mevcut katmanlar* (*iOS*). Yüklemek veya güncellemek için bir döşeme haritası seçebilirsiniz.
5. *Poligonları göster/gizle*.
6. *Çevrimiçi kaynak ekle* (*iOS*). [Yeni çevrimiçi kaynak ekleyin](#add-new-online-source).
7. *Belgelerden içe aktar* (*iOS*).

### Arazi {#terrain}

![Arazi katmanları](@site/static/img/plugins/online-maps/terrain_two_layers.png)

Raster haritalar bağlamında, [Arazi](../plugins/topography.md#terrain) düz bir harita üzerinde manzaranın şeklini görselleştirmeye yardımcı olan bir kabartma gölgelendirme katmanını ifade eder. Bu katman, yamaçların ve arazi formlarının algısını iyileştirmek için temel haritanın üzerine raster arazi verilerine dayanarak görüntülenir.

Arazi gölgelendirmesi, OsmAnd'da mevcut raster katmanlarından biridir ve yükseklik verilerinden türetilmiş renklendirilmiş bir kabartma görselleştirmesini temsil eder. 

Arazi katmanını kullanmak için şunları yapmanız gerekir:
1. Topografya eklentisini satın alın:
    - [Android satın alımları](../purchases/android.md)
    - [iOS satın alımları](../purchases/ios.md)
2. [Topografya eklentisini](../plugins/topography.md) etkinleştirin:  
    *Menü → Eklentiler → ︙ → Etkinleştir*
3. Gerekli bölgenizi seçin ve Hillshades veya Slopes (Maps+ için) veya Terrain map 3D (Pro için) indirin.
4. İndirme işlemi, seçilen bölgenin boyutuna ve İnternet bağlantınızın hızına bağlı olarak biraz zaman alabilir.

Arazi görselleştirmesi, diğer raster katmanlarla ve varsayılan vektör haritayla birleştirilebilir.

Daha gelişmiş arazi özellikleri, 3D kabartma (yalnızca Pro) ve ek araziyle ilgili seçenekler dahil, [Topografya](../plugins/topography.md) makalesinde açıklanmıştır.


## Haritaları Hazırlama/Kopyalama {#preparecopy-maps}

Yeni bir raster harita eklemenin, başka bir cihazdan kopyalamanın, bir bilgisayarda hazırlamanın ve çevrimdışı kullanılacak döşemeleri önceden indirmenin birden fazla yolu vardır. Örneğin, [MOBAC, OsmAndMapCreator vb.](../../technical/map-creation/index.md) gibi özel yazılımlar kullanarak bir bilgisayarda kendi harita paketinizi oluşturabilirsiniz. Tipik olarak raster haritalar `.sqlitedb` uzantılı dosyalar olarak dağıtılır.

OsmAnd'da henüz tanımlanmamış yeni bir raster harita kaynağı eklemek için ana yöntemler şunlardır:

- Hazır `.sqlitedb` dosyasını OsmAnd ile açın.
- Başka bir OsmAnd uygulamasından hazırlanmış çevrimiçi haritaları özel bir `.osf` **paketi** olarak [İçe/dışa aktarma işlevselliği](../personal/import-export.md) aracılığıyla içe aktarın.
- Mobil cihazın kendisinde yeni bir çevrimiçi harita kaynağı oluşturun.
- Çevrimiçi harita kaynağı parametreleriyle sihirli bir URL hazırlayın ve OsmAnd ile açın.


### Yeni Çevrimiçi Kaynak Ekle {#add-new-online-source}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_map,layer_map,shared_string_add_manually"/>*

![Çevrimiçi kaynak ekle](@site/static/img/plugins/online-maps/add-online-source-2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,configure_map,map_settings_overunder,add_online_source"/>*

![Çevrimiçi kaynak ekle](@site/static/img/plugins/online-maps/add-online-source-2_ios.png)

</TabItem>

</Tabs>

Bir raster harita kaynağı oluşturmak için, Mercator Projeksiyonunda harita döşemelerini dağıtan belirli bir URL olan bir **döşeme URL'sini** bilmeniz gerekir. Örneğin, bir döşeme URL'si şöyle görünebilir: `https://tile.osmand.net/hd/6/55/25.png`, burada `tile.osmand.net/hd/` temel URL'dir.

Yeni bir çevrimiçi harita kaynağı kurarken yapılandırılacak temel parametreler şunlardır:

| Parametre | Açıklama |
|:------------|:---------------|
| *<Translate ios="true" ids="shared_string_name"/>* | Yeni çevrimiçi harita kaynağı için bir ad sağlayın. |
| *<Translate ios="true" ids="edit_tilesource_url_to_load"/>* | Çevrimiçi döşeme kaynağı için URL'yi girin veya yapıştırın. Döşeme URL biçimine uyduğundan emin olun. URL, OsmAnd'ın belirli bir döşeme için otomatik olarak değiştireceği belirli yer tutucular içerebilir. En yaygın kullanılan yer tutucular, [OpenStreetMap slippy map tilenames convention](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames) temel alınarak: <ul><li>`{z}` veya `{0}`: Yakınlaştırma seviyesi</li><li>`{x}` veya `{1}`: Döşeme X indeksi</li><li>`{y}` veya `{2}`: Döşeme Y indeksi</li></ul> Daha az yaygın kullanılan yer tutucuların örnekleri için, [önceden tanımlanmış çevrimiçi raster harita kaynaklarını](https://github.com/osmandapp/web/blob/main/main/static/tile_sources.xml) görün. |
| *<Translate ios="true" ids="shared_string_zoom_levels"/>* | Bu parametre, haritanın nasıl görüntülendiğini etkiler. <br/><ul><li>Bir *harita türü* olarak, harita seçilen yakınlaştırma seviyeleriyle sınırlı olacaktır.</li><li>Bir *katman üstü/alt katman* olarak, harita seçilen yakınlaştırma seviyelerinde görünecek ve bu seviyelerin dışında büyütme veya küçültme uygulanacaktır.</li></ul> |
| *<Translate ios="true" ids="res_expire_time"/>* | Önbelleğe alınmış döşemelerin yenilenme süresini (dakika cinsinden) ayarlayın. Döşemelerin otomatik olarak yeniden yüklenmesini istemiyorsanız bu alanı boş bırakabilirsiniz. <br/><ul><li>1 gün = 1440 dakika</li><li>1 hafta = 10.080 dakika</li><li>30 gün = 43.200 dakika</li></ul> |
| *<Translate ios="true" ids="res_mercator"/>* | Kaynağa bağlı olarak *Sözde-Mercator projeksiyonu* ve *Eliptik Mercator projeksiyonu* arasında seçim yapın. |
| *<Translate ios="true" ids="res_source_format"/> / <Translate android="true" ids="storage_format"/>* | Döşemelerin nasıl depolanacağını seçin: ya bir *SQLiteDB dosyasında* ya da *döşeme başına bir görüntü dosyası* olarak. |


### Harita Kaynağını Yüklemek için Sihirli URL {#magic-url-to-install-map-source}

Çevrimiçi haritalar, OsmAnd Raster harita listesine özel bir bağlantı ile eklenebilir. Bu bağlantıya tıklayın ve açmak için OsmAnd'ı seçin:

`https://osmand.net/add-tile-source?name=TEST&min_zoom=9&max_zoom=15&url_template=https://a.tile.opentopomap.org/{0}/{1}/{2}.png`

|Bağlantı parametresi|Örnek|
|:--------|:---------------|
| [Sabit kısım]| `https://osmand.net/add-tile-source` |
|[Ayırıcılar]| ?   & |
|[Ad]|name=TEST|
|[URL]|url_template=https://a.tile.opentopomap.org/{0}/{1}/{2}.png|
|[Yakınlaştırma seviyeleri]|min_zoom=9 / max_zoom=15|

Eklenen Çevrimiçi haritayı [Ana / Alt Katman / Üst Katman](#layers) menüsünün listesinde bulabilirsiniz.


## Harita Verilerini Yönet {#manage-map-data}

Raster haritalar önemli miktarda disk alanı kaplayabilir, bu nedenle düzenli olarak kontrol etmeniz gerekebilir. Büyük veri kümeleri için *SQLite raster kaynağı* kullanılması önerilir, çünkü tüm döşemeleri 1 büyük dosyada (SQLite veritabanı) depolayacaktır.

- [**SQ Lite formatı**](../../technical/osmand-file-formats/osmand-sqlite.md)
- [**Metainfo formatı**](../../technical/osmand-file-formats/osmand-metainfo.md)

Döşeme formatını değiştirmek için, çevrimiçi haritaların düzenleme menüsünde <Translate android="true" ids="storage_format"/> seçeneğini seçebilirsiniz:

- **Android**: *<Translate android="true" ids="shared_string_menu,maps_and_resources,download_tab_local,quick_action_map_source_title"/> → çevrimiçi haritaları seçin →  
&#8942; → <Translate android="true" ids="shared_string_edit,storage_format,sqlite_db_file"/> / <Translate android="true" ids="one_image_per_tile"/>*
- **iOS**: *<Translate ios="true" ids="shared_string_menu,res_mapsres,download_tab_local,online_raster_maps"/> → i → <Translate ios="true" ids="shared_string_edit,res_source_format,sqlite_db_file"/> / <Translate ios="true" ids="one_image_per_tile"/>*


### Döşeme Önbelleğini Temizle {#clear-tile-cache}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,maps_and_resources,download_tab_local,quick_action_map_source_title"/> → çevrimiçi haritaları seçin →  
&#8942; → <Translate android="true" ids="clear_tile_data"/>*

![Çevrimiçi kaynaklar listesi](@site/static/img/plugins/online-maps/clear_cache_android.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,res_mapsres,download_tab_local,online_raster_maps"/> → i → <Translate ios="true" ids="shared_string_clear_cache"/>*

![Çevrimiçi kaynaklar listesi](@site/static/img/plugins/online-maps/clear_cache_ios.png)
</TabItem>

</Tabs>

Çevrimiçi raster haritaları Ana / Katman Üstü / Alt Katman olarak kullanırken döşemeler önbellekte depolanır. SQ Lite dosyanızın boyutunu çevrimiçi harita adınızın altında listede görebilirsiniz. Bazen döşemelerin görüntülenmesini hızlandırmak veya verileri güncellemek için düzenli temizlik gerekebilir.  

### Döşemeleri İndir / Güncelle {#download--update-tiles}

Raster haritalara çevrimdışı erişmek istiyorsanız, döşemeleri önceden yüklemeniz gerekebilir. Bu, mobil cihazınızda yapılabilir, ancak bazı hizmetlerin büyük paket indirmelerini engelleyebileceğini unutmayın. Seçilen alanlar için zaten indirilmiş döşemeleri güncellemek için aynı özelliği de kullanabilirsiniz, aksi takdirde OsmAnd önbellekte zaten depolanmış döşemeleri görüntülemeye devam edecektir.  

Haritaların bir süre sonra döşemeleri otomatik olarak güncellemesi için bir [Son Kullanma Süresi](#add-new-online-source) ayarlayabilirsiniz, ardından OsmAnd döşemeleri görüntülendiği anda yeniden yükleyecektir.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

<table class="images">
    <tr>
        <td><img src={require('@site/static/img/plugins/online-maps/download-online-maps-1.png').default} alt="raster haritalar"/></td>
        <td><img src={require('@site/static/img/plugins/online-maps/download-online-maps-2.png').default} alt="raster haritalar"/></td>
        <td><img src={require('@site/static/img/plugins/online-maps/download-online-maps-3.png').default} alt="raster haritalar"/></td>
        <td><img src={require('@site/static/img/plugins/online-maps/download-online-maps-4.png').default} alt="raster haritalar"/></td>
    </tr>
</table>  

</TabItem>

<TabItem value="ios" label="iOS">  

![Karoları indir iOS](@site/static/img/plugins/online-maps/online-maps-download-tiles-ios.png)

</TabItem>

</Tabs>

- Raster döşemeleri indirmek veya güncellemek için, çevrimiçi haritanın kaynağını [Ana harita kaynağı](#layers) (**Android / iOS**) olarak seçmeniz gerekir. Ayrıca [Katman Üstü](#overlay) haritası veya [Alt Katman](#underlay) için çevrimiçi döşemeleri ayrı ayrı seçebilirsiniz (Yalnızca **Android** için).

- OsmAnd uygulamasının **Android** sürümü için, cihazınızın ekran boyutuna göre bir alan seçmeniz ve haritaya uzun dokunmanız gerekir. Ardından harita bağlam menüsünden [*Eylemler*](../map/map-context-menu.md#update--download-online-maps) ve *Haritayı İndir* veya *Haritayı Güncelle* seçeneğini seçin. Harita İndirme ekranında, gerekli ayarlarda değişiklikler yapın ve İndir'e dokunun.  

- OsmAnd uygulamasının **iOS** sürümünde, haritaya uzun dokunmanız, ardından harita bağlam menüsünden [*Eylemler*](../map/map-context-menu.md#update--download-online-maps) ve *Haritayı İndir* veya *Haritayı Güncelle* seçeneğini seçmeniz gerekir. Harita İndirme ekranında, gerekli alanı seçebilir ve gerekli ayarları değiştirebilirsiniz. Tüm parametreleri ayarladıktan sonra, döşeme sayısını ve indirme boyutunu görebilirsiniz.


### Parametreleri Değiştir {#change-parameters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,maps_and_resources,download_tab_local,quick_action_map_source_title"/> → çevrimiçi haritaları seçin →  &#8942; → <Translate android="true" ids="shared_string_edit"/>*

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,res_mapsres,download_tab_local,online_raster_maps"/> → i → <Translate ios="true" ids="shared_string_edit"/>*

</TabItem>

</Tabs>

Raster haritalar, döşemeler zaten eşlenmişse olduğu gibi kullanılabilir. Raster haritalar çevrimiçi olarak sağlanıyorsa, her zaman yapılandırılması gereken bir temel URL vardır. Raster haritalar için değiştirilebilecek birkaç temel parametre daha vardır, bunları makalenin [bu bölümünde](#add-new-online-source) okuyabilirsiniz. Daha karmaşık parametreler, [SQ Lite formatının](../../technical/osmand-file-formats/osmand-sqlite.md) dahili bileşenlerinde kodlanmıştır.


## İlgili Makaleler {#related-articles}

- [İçe / Dışa Aktar](../personal/import-export.md)
- [Hızlı Eylem (Özel düğme)](../widgets/quick-action.md)
- [Çevrimiçi Haritalar](../plugins/online-map.md)
- [Topografya](../plugins/topography.md)
- [Çevrimdışı Raster & Vektör Haritalar Oluştur](../../technical/map-creation/create-offline-maps-yourself.md)