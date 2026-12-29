---
source-hash: d87b1741585c35fa39f8bc1e8d1cc99637b5755bd9068e0f5c28a2f2409f8270
sidebar_position: 1
title: Tümünü Ara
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

<!--
<InfoIncompleteArticle/>
-->

## Genel Bakış {#overview}

**Arama**, konumları hızlı bir şekilde bulmak için kullanışlı bir araçtır. Bir konumu adres, koordinatlar, ilgi çekici noktalar (POI) veya önceki aramalarla bulmak için Aramayı kullanabilirsiniz. [Adres Ara](#search-address), tam bir konum elde etmek istediğiniz adresi girmenizi sağlar. [Koordinat](#search-coordinates) araması enlem ve boylam gibi coğrafi koordinatlarla çalışır. [POI](#search-poi) araması ile kafeler, oteller veya benzin istasyonları gibi belirli kategorilerdeki yakındaki yerleri arayabilirsiniz. Arama aracındaki [Gezin](#search-explore) sekmesi yakındaki popüler yerleri vurgular ve son ziyaret edilen konumlara hızlı erişim sağlar. Arama özelliği, gezileri planlamayı, bilinmeyen arazide gezinmeyi ve yakındaki POI'leri bulmayı kolaylaştırır.


## Nasıl Kullanılır {#how-to-use}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Android'de POI listesi arama](@site/static/img/search/search_online_2_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![iOS'ta POI listesi arama](@site/static/img/search/poi_list_1_ios.webp)  

</TabItem>

</Tabs>

Aramanıza başlamak için aşağıdaki adımlardan birini uygulamanız gerekir:

- Harita uygulama ekranındaki [Ara düğmesine](../widgets/map-buttons.md#search) dokunun ve sorgunuzu girin.

- Ana *Menü → Ara → arama sorgunuzu girin*.

- Bir rotaya başlamaya hazırlanırken, [*Navigasyon → Hedef belirle → Arama alanı*](../navigation/setup/route-navigation.md#set-target-point) *→ arama sorgusu* üzerine dokunun.  


Önemli bilgi:

- ***OsmAnd ile arama yapmak için indirilmiş çevrimdışı vektör haritaları gereklidir***.

- Başlangıçta, **arama, cihaz ekranının görünür alanındaki haritada bulunan verilere dayanır**, ancak orada hiçbir şey bulunamazsa, OsmAnd arama yarıçapını artırmayı teklif eder.  

### Temel Sorgular {#basic-queries}

***Sorgu listesi*:**

- Tüm mevcut formatlarda koordinatlar.
- Adres:
    - Cadde, Ev Numarası;
    - Şehir, Cadde;
    - Cadde Kesişimleri;
    - Şehir;
    - Tiger verileri;
    - Posta Kodu, Ev Numarası;
    - Posta Kodu, Cadde, Ev Numarası.
- Ek filtrelerle POI'yi ada ve kategoriye göre arayın.
- Ek filtrelerle OSM rotalarını ada ve kategoriye göre arayın.
- En belirgin zirveleri ve volkanları arayın.
- Seyahat rehberi makalelerine göre arayın (ilgili Seyahat rehberleri dosyasının indirilmesi gerekir).
- Favoriler ve Yol Noktalarına göre arayın.
- POI alt kategori adlarına göre simgeleri arayın.
- Parkurlara göre arayın.
- İşletme mekanlarına ve marka adlarına göre arayın.
- Çevrimiçi arama (Nominatim).
- URL araması (Google ve OsmAnd). OsmAnd, `maps.app.goo.gl` adresinden gelen kısa bağlantılar dahil olmak üzere birçok paylaşılan Google Haritalar bağlantısını tanıyabilir.
- Arama Geçmişi.

<!--
***Desteklenen formatlar*:**  

***Etiketler*** bir arama sorgusu olarak kullanılabilir. Bunlar ***bir anahtar ve bir değerden*** oluşur, örneğin:
*addr:street=StreetName*.  
Karışıklığı önlemek için bazen anahtar veya değer tırnak içine alınır: **key="value" veya "key"="value"**. Tırnak işaretleri ve eşittir işareti etiket içeriğinin bir parçası değildir.
-->

### Arama Sonuçlarını Sıralama {#sorting-search-results}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Android'de arama sonuçlarını sıralama](@site/static/img/search/search_sort_by.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![iOS'ta arama sonuçlarını sıralama](@site/static/img/search/search_sort_by_ios.webp)

</TabItem>

</Tabs>

OsmAnd, arama sonuçlarını birkaç kritere göre otomatik olarak sıralar:

1. **Eşleşen sorgular** — Girdiğiniz kelimelerle tam veya kısmi eşleşmeler içeren sonuçlar daha üstte görüntülenir.

2. **Alaka düzeyi** — Arama sorgusuyla yakından eşleşen isimli nesneler genellikle sonuçlarda daha üstte gösterilir.

3. **Nesne türü** — Sorguya bağlı olarak, sonuçlar şehirler, caddeler, adresler veya POI'ler gibi farklı nesne türlerini içerebilir.

4. **Mesafe** — Sonuçların benzer eşleşme kriterleri ve nesne türleri olduğunda, kullanıcının mevcut konumuna en yakın sonuçlar önce gösterilir.

5. **Önem** — İyi bilinen simgeler veya sıkça referans verilen yerler, arama sorgusuyla yakından eşleştiğinde sonuçlarda daha üstte görünebilir.

Ayrıca arama sonuçları listesinin üstündeki sıralama çipini kullanarak arama sonuçlarının sıralama düzenini manuel olarak değiştirebilirsiniz. Çip seçili seçeneği gösterir. Çipe dokunun ve *Sıralama ölçütü* menüsünde aşağıdakilerden birini seçin:
- **Alaka düzeyi** — Arama sonuçlarını arama sorgusuna göre sıralar.
- **En yakın** — Arama sonuçlarını mesafeye göre sıralar, en yakın sonuçlar önce gösterilir.


### Tam Metin Arama {#full-text-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Android'de favori arama](@site/static/img/search/favorite_search_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![iOS'ta favori arama](@site/static/img/search/favorite_search_ios.webp)  

</TabItem>

</Tabs>

Bir sorgu girerken görünen noktalar listesinden harita üzerinde gerekli konumu bulabilirsiniz.

1. Arama çubuğuna adı veya adresi yazmaya başlayın.

2. Siz yazdıkça, liste sorgunuzla eşleşen sonuçları görüntüler. Sonuçlar [Arama Sonuçlarını Sıralama](#sorting-search-results) bölümünde açıklandığı gibi sıralanır.

3. Ada göre arama yaparken OsmAnd, arama sonuçlarında temsil edilen türlere göre POI türü çipleri görüntüler. Sonuçları seçilen POI türüne göre filtrelemek için bir çipe dokunun. Birden fazla POI türü seçebilirsiniz. Seçildikten sonra bir çip listenin ilk konumuna taşınır. Bir çipi tekrar seçmek için dokunarak seçimini kaldırabilir ve tam arama sonuçlarına dönebilirsiniz.

4. Bir [marka adı](../search/search-poi.md#how-to-use) girerseniz, liste bu ada göre, en yakın mesafeye göre sıralanmış sonuçlarla başlayacaktır.

5. Arama sonuçları ayrıca bir [Seyahat rehberi makalesi](../plan-route/travel-guides.md#travel-article) içerebilir. Buna dokunmak, harita üzerinde bir konum göstermek yerine doğrudan makaleyi açar.

Hiçbir şey bulunamazsa, arama sonuçları sorgunuzu ve arama yarıçapını içeren *Sonuç bulunamadı* mesajını gösterir. Daha geniş bir alanda aramak için *Yarıçapı artır* düğmesine dokunun. Bir POI kategorisine süzgeç uygulanmışsa, süzgeçleri sıfırlamak için *Süzgeçleri temizle* düğmesine dokunun.

:::note Adres aramalarındaki TIGER veri sınırlamaları
OsmAnd, ABD adresleri hakkında bilgi sağlamak için ABD haritalarına [**TIGER verilerini**](../../technical/algorithms/trace-address-search-issues.md#us-address-search-and-tiger-data) entegre etmiştir. TIGER veri kümesi **aralık tabanlıdır** ve kesin ev numaralarını içermez, bu nedenle bazı adresler eksik veya yanlış olabilir.
:::

### Uzamsal Arama {#spatial-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Android'de Uzamsal Arama](@site/static/img/search/spatial_search.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![iOS'ta Uzamsal Arama](@site/static/img/search/spatial_search_ios.webp)

</TabItem>

</Tabs>

Uzamsal Arama, yalnızca adların sorgunuzla ne kadar eşleştiğini değil, nesnelerin birbirine göre nerede bulunduğunu da dikkate alan bir arama motorudur. OsmAnd'ın, bir yer adı ve bir POI kategorisi gibi birkaç bölümü birleştiren sorguları doğru yorumlamasına yardımcı olur.

Uzamsal Arama varsayılan olarak etkindir ve POI ile adres sorguları için kullanılır. Bunun yerine standart arama motorunu kullanmak için [OsmAnd Geliştirme eklentisi](../plugins/development.md#internal-algorithms) ayarlarına gidin ve *<Translate android="true" ids="use_spatial_search"/>* seçeneğini kapatın. iOS'ta bu seçenek *<Translate ios="true" ids="shared_string_search"/>* bölümündedir.

**Not:** Uzamsal Arama, Temmuz 2026 veya daha yeni sürümlü haritalarla çalışır. OsmAnd'ı 5.5'ten eski bir sürümden güncelledikten sonra haritalarınız eskiyse, *<Translate android="true" ids="outdated_maps_warning_title"/>* mesajı bir kez gösterilir. Harita güncellemelerinin listesini açmak için *<Translate android="true" ids="shared_string_update"/>* düğmesine dokunun. Arama konumunun 100 km yakınında daha eski sürümlü bir harita indirilmişse, standart arama motoru kullanılır ve arama sonuçlarının en üstündeki bir satır haritalarınızı güncellemeyi önerir. *<Translate android="true" ids="maps_and_resources,download_tab_updates"/>* ekranını açmak için bu satıra dokunun. Güncellemeden sonra, bir sonraki sorgunuzdan itibaren Uzamsal Arama kullanılır.

Uzamsal Arama ile şunları yapabilirsiniz:
- Belirli bir yerdeki POI'yi arayın. Tek bir sorguda bir kategori ve bir yer adı girin, örneğin Hotel Berlin. Yer adı arama alanı olarak kullanılır ve kategori bunun içinde aranır.
- İki koşulla eşleşen yerleri arayın. İkisini de karşılayan yerleri bulmak için iki kategori veya bir kategori ile bir özellik girin, örneğin Fuel Diesel veya Cafe Vegan. Fuel McDonald's gibi bir sorgu, McDonald's yakınında bulunan akaryakıt istasyonlarını bulur. Kelimelerin sırası önemlidir. İlk kelime neyi aradığınızı, ikincisi ise onun neyin yakınında olması gerektiğini belirler. Örneğin, McDonald’s Fuel akaryakıt istasyonlarının yakınında bulunan McDonald’s restoranlarını bulur.
- Bulunan bir yerin çevresinde arayın. Bir kategori ve bir yer adı girin, örneğin *Hotel Berlin*, ardından arama sonuçlarının üstündeki *Hotel near Berlin* öğesine dokunun. Bu yerin adı [Etrafta ara](#search-around) çipine eklenir.
- Sorgularınızda cadde adlarının farklı biçimlerini ve çevrilmiş kategori adlarını kullanın. Kategoriler; uygulama dilindeki adlarıyla, İngilizce adlarıyla, [harita dilindeki](../map/vector-maps.md#map-language) adlarıyla ve arama yaptığınız bölgenin ana dilindeki adlarıyla bulunur. Örneğin, uygulama Ukraynaca iken Leipzig'de `schule` araması Okul kategorisini bulur.
- Bir kategoriyi, insanların onun için sık kullandığı başka sözcüklerle bulun. Örneğin, `RV park` Karavan alanı kategorisini bulur.
- Eczane, otopark veya restoran gibi popüler POI kategorilerine göre arama yaparken daha hızlı sonuç alın.
- Adres sonuçlarını iki satır halinde görün. İlk satır ev numarasını ve caddeyi, ikinci satır ise şehri gösterir. Bir caddenin binalarının listesini görmek için sonuçlarda o caddeye dokunun.
- İdari sınırlar gibi alanları bulun. Bunlar sonuçlarda *<Translate android="true" ids="city_type_boundary"/>* türüyle görünür.
- Aynı ada sahip Wikipedia makalelerini ve adresleri ayrı sonuçlar olarak görün.
- Yerleri, birkaç POI türünün paylaştığı bir özelliğe, örneğin bir tıbbi uzmanlık alanına göre bulun. Örneğin, `Paediatrics` satırı bu uzmanlık alanına sahip türleri (*Hastane, Doktorlar…*) listeler. Doktorlar, klinikler ve hastaneler dahil bu uzmanlık alanına sahip tüm yerleri görmek için satıra dokunun.
- Posta hizmeti veren mağazaları bulun. Bunları sonuçlarda görmek için `Post partner` yazın. `Post office` kategorisi yalnızca postaneleri gösterir.
- Bir sözcükte yazım hatası olduğunda düzeltilmiş bir sorgu alın. Dört veya daha fazla harfli bir sözcükte bir harf eksik, fazla, yanlış veya yer değiştirmişse, sonuçlarda düzeltilmiş sorguyu ve turuncu bir arama simgesini içeren bir satır görünür. Düzeltilmiş sorguyla arama yapmak için satıra dokunun. Örneğin, `dersden` için `dresden` önerilir.

Bir sözcük yazarken arama sonuçları, eşleşen POI kategorilerini satırlar halinde ve adı eşleşen yerleri gösterir. Bir kategorinin yerleri, kategori adındaki bir sözcüğü tam olarak yazdıktan sonra sonuçlarda görünür. Örneğin, `ca` kategori satırlarını ve eşleşen adları gösterir, `cafe` ise kafeleri listeler.

Aradığınız yer arama konumundan uzaktaysa, tüm sonuçlar gösterilene kadar *<Translate android="true" ids="show_more"/>* düğmesine, ardından listenin altındaki *<Translate android="true" ids="increase_search_radius"/>* düğmesine dokunun. Yarıçapı 700 km'ye kadar iki kez artırabilirsiniz. Bundan sonra düğme artık gösterilmez.

**Not:** Kısa bir sözcük indirilen haritalarınızdaki çok sayıda nesneyle eşleşiyorsa, yalnızca tam sözcük olarak eşleştirilir. Bu sözcükle başlayan sonuçları görmek için daha fazla harf yazın.

### Etrafta Ara {#search-around}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Etrafta ara](@site/static/img/search/search_around_berlin.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![iOS'ta etrafta arama](@site/static/img/search/search_around_ios.webp)  

</TabItem>

</Tabs>

Harita merkezi konumunuzdan 50 m'den fazla uzaktaysa ve harita konumunuzu takip etmiyorsa, arama harita merkezi çevresinde yapılır ve arama alanında *Arama N km uzakta* yazar. Sıralama çipinin yanında arama alanını gösteren bir çip görünür. Android'de bu çip, harita merkezi konumunuzdan 70 km'den fazla uzaktayken görünür. iOS'ta ise arama harita merkezi çevresinde yapıldığında her zaman görünür. Çip seçili seçeneği gösterir. Çipe dokunun ve aşağıdakilerden birini seçin:
- **Harita merkezi** — Haritanın mevcut merkezinin etrafında arama yapar. Bu seçenek varsayılan olarak seçilidir. iOS'ta seçenek, harita merkezinden konumunuza olan mesafeyi gösterir.
- **Konumum** (*Android*) / **Yakınımda** (*iOS*) — Mevcut konumunuzun etrafında arama yapar.
- **Yer adı** — [Uzamsal Arama](#spatial-search) ile bulduğunuz bir yerin etrafında arama yapar. Örneğin, *Hotel Berlin* girin, ardından arama sonuçlarının üstündeki *Hotel near Berlin* öğesine dokunun. Çipte *Berlin* görünür ve Berlin çevresindeki oteller gösterilir. Standart arama motoru kullanıldığında bu seçenek kullanılamaz. 

### Haritada Ara {#search-on-the-map}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Android'de POI arama](@site/static/img/search/poi_overlay_android_new.png) ![Android'de POI arama](@site/static/img/search/poi_overlay_android_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

![iOS'ta POI arama](@site/static/img/search/poi_overlay_ios_new.png) ![iOS'ta POI arama](@site/static/img/search/poi_overlay_ios_new.webp)

</TabItem>

</Tabs>

OsmAnd, cihazınızın ekranındaki bir haritada görüntülenen noktaları aramanıza olanak tanır. Bunu yapmak için:

- Arama aracına ulaşmak için [yollardan birini](#how-to-use) kullanın. iOS'ta Arama bir yan panel olarak açılır ve açıkken haritayı kaydırıp yakınlaştırabilirsiniz.
- Arama kutusuna adı veya adresi yazmaya başlayın.
- *Haritada göster* düğmesi, sonuçlar en az bir cadde, POI veya başka bir harita nesnesi içerdiğinde görünür. Bu, arama sonuçları ekranının altında bulunan bir Kayan Eylem Düğmesidir (FAB). Sonuçlar yalnızca kategoriler, koordinatlar, Favoriler veya arama önerileri içeriyorsa düğme gizlenir.
- Haritaya gitmek için bu düğmeye dokunun. Bulunan yerler haritada gösterilir. [Bağlam menüsünü](../map/map-context-menu.md) açmak için bir yere dokunun.
- Ekranın üst kısmında sorgunuzu yazmaya devam edebilirsiniz.
- Bulunan yerleri liste olarak görmek için arama araç çubuğundaki *Liste* düğmesine dokunun. Liste, haritanın üzerinde bir panelde açılır.
- iOS'ta, aramayı kapattıktan sonra bulunan kategoriyi haritada [POI katmanı](../map/point-layers-on-map.md#points-of-interest-pois) olarak tutmak için arama araç çubuğundaki *<Translate ios="true" ids="poi_filter_keep_on_map"/>* simgesine dokunun. Simge, henüz katmanda olmayan POI kategorileri ve kaydedilmiş özel süzgeçler için görünür.

Haritadan geri döndüğünüzde, önceki arama ekranı yeniden açılır.


### Yakınlarda Ara {#search-nearby}

![Android'de arama](@site/static/img/search/search_all_near_location_andr_new.png)

Belirli bir konumun yakınında aramayı kullanabilirsiniz. Bunu yapmak için, arama menüsündeki listeden gerekli noktayı [seçin](#full-text-search) veya doğrudan harita üzerinde seçin. [Harita bağlam menüsünde](../map/map-context-menu.md#actions), *Eylemler → Yakınlarda ara* seçeneğini seçin.


## Adres Ara {#search-address}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Android'de arama](@site/static/img/search/search_address_2_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![iOS'ta arama](@site/static/img/search/street_search_ios_2.webp)  

</TabItem>

</Tabs>

**Adres Ara**, OpenStreetMap verilerini kullanır. Bu arama türü, hazır sıralanmış bir listeden belirli bir adresin konumunu ve yol tarifini bulmanızı sağlar. Daha fazla bilgiyi [Adres Ara](./search-address.md) makalesinde okuyun.


## Aramada Gezin {#search-explore}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Gezin araması](@site/static/img/search/explore_search_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Geçmiş araması](@site/static/img/search/history_search_ios.webp)

</TabItem>

</Tabs>

Arama aracındaki **Gezin** sekmesi, mevcut konumunuzun yakınındaki yerleri hızlıca keşfetmenize ve geçmişinize erişmenize yardımcı olur. Daha fazla bilgi için [Aramada Gezin](./search-history.md) makalesine bakın.


## POI Ara {#search-poi}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Android'de POI arama](@site/static/img/search/search_poi_categoties_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![iOS'ta POI arama](@site/static/img/search/poi_list_1_ios.webp)

</TabItem>

</Tabs>

**POI Ara**, kategorilere göre sıralanmış bir listedir ve mevcut konumunuzun veya haritadaki seçili bir alanın yakınındaki yerleri ve hizmetleri kolayca bulmanızı sağlar.

- [Özel POI araması](./search-poi.md#customize-poi-search), aramanızı basitleştirmek ve kişiselleştirmek için farklı POI kategorilerini birleştirmenize olanak tanır.  
Örneğin, belirli bir alanda veya bir rotanın belirli bir bölümünde birkaç tür hizmet bulmanız gerekiyorsa.

- OsmAnd, arama sonuçlarına hızlı erişim sağlayan gerçek zamanlı çalışan bir [Çevrimiçi arama](./search-poi.md#online-search) sunar.  
Bölgenin haritaları mevcut olmadığında kullanışlıdır, ancak sürekli ve istikrarlı bir İnternet bağlantısı gereklidir.

- Daha fazla bilgi için [POI Ara](./search-poi.md) makalesini okuyun.


## Koordinat Ara {#search-coordinates}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Android'de koordinat arama](@site/static/img/search/coordinates_search_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![iOS'ta koordinat arama](@site/static/img/search/coordinates_search_ios.png)

</TabItem>

</Tabs>

Koordinat araması doğru bir konum sağlar. Örneğin, bir harita, GPS cihazı veya çevrimiçi hizmetler gibi diğer kaynaklardan elde edilen kesin koordinatları girebilirsiniz; bu, tam adresi olmayan yerler söz konusu olduğunda özellikle kullanışlıdır. Daha fazla bilgi için [Koordinat Ara](./search-coordinates.md) makalesine bakın.


## İlgili Makaleler {#related-articles}

- [Adres Ara](./search-address.md)
- [Aramada Gezin](./search-history.md)
- [POI Ara](./search-poi.md)
- [Koordinat Ara](./search-coordinates.md)
- [Popüler Yerler](../map/popular_places.md)