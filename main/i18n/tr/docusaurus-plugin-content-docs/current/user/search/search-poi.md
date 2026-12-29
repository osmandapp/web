---
source-hash: a7447cd8882de6d02aef7b67d1f8447bdfcc0bbf3bbd7e3ff86e48b6391b7e96
sidebar_position: 4
title: POI Ara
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

OsmAnd'daki [OsmAnd İlgi Çekici Noktası](https://wiki.openstreetmap.org/wiki/Points_of_interest) (POI) işlevselliği, mevcut konumunuzun veya haritada seçilen bir alanın yakınındaki ilgi çekici yerleri, rotaları ve hizmetleri bulmada doğruluk, görünürlük ve kolaylık sağlar.  

Arama çubuğu, ilgilendiğiniz yerlerle ilgili anahtar kelimeleri girmenizi sağlar. POI araması ayrıca, aradığınızı hızlı bir şekilde bulmanıza yardımcı olmak için [kategoriye göre](#poi-search-by-categories) sıralanmış uygun bir liste sunar ve [filtre](#save-new-custom-filters) yalnızca ilgili sonuçları görüntülemek için belirli POI özelliklerini seçmenize olanak tanır.  

[Özel Arama](#customize-poi-search), birden fazla kategori ve alt kategori seçeneğine izin vererek arama işlevselliğini geliştirir. Oluşturulan filtreleri gelecekte kullanmak üzere kaydedebilir, böylece belirli kriterleri veya tercihleri karşılayan POI'leri hızlı bir şekilde bulmayı kolaylaştırabilirsiniz. Daha fazla ayrıntı için, özel filtreleri kaydetme bölümüne [buradan](#save-new-custom-filters) bakın.  

OsmAnd, **Kategoriler arama** bölümünün bulunduğu Arama aracına ulaşmak için çeşitli yollar sunar.

- [Arama düğmesi](../widgets/map-buttons.md#search) her zaman haritada görüntülenir ve üzerine dokunmak sizi aracın [genel ekranına](#how-to-use) götürür, burada *Kategoriler* sekmesini bulabilirsiniz.
- Ana *Menü → Ara → Kategoriler sekmesine* gidin.
- Bir rotayı başlatmaya hazırlanırken, [*Navigasyon → Hedef belirle → Arama alanı → Kategoriler sekmesine*](../navigation/setup/route-navigation.md#set-target-point) dokunun.  
- Ana [*Menü → Haritayı yapılandır → POI katmanı → Ara*](../map/point-layers-on-map.md#points-of-interest-pois) bölümüne gidin.


## Nasıl Kullanılır {#how-to-use}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![POI Ara Android](@site/static/img/search/poi_overlay_android_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![POI Ara iOS](@site/static/img/search/poi_overlay_ios_new.png)

</TabItem>

</Tabs>

*OsmAnd'daki tüm POI türlerini burada bulabilirsiniz:* [github bağlantısı](https://github.com/osmandapp/OsmAnd-resources/blob/dd575efb5aa4ec7e359bb50e8dc6de7c358ff258/poi/poi_types.xml).

- **İlgi Çekici Noktası (POI) türüne ve adına göre arama**:
    - Şunları aramanıza olanak tanır:
       - Yakındaki ilgi çekici noktalar (POI) veya belirli POI kategorileri için.
       - [OSM rotaları](../map/routes/types-of-routes.md) için ada, referans numarasına veya ilişki kimliğine göre `O+relation_id` biçimini kullanarak (örneğin: [Les Portes de Paris](https://hiking.waymarkedtrails.org/#route?id=13363916&map=12.0/48.8671/2.3788), GR 75, O13363916).
       - Wikidata tanımlayıcılarıyla bağlantılı nesneler için (örneğin: [Q3406840](https://www.wikidata.org/wiki/Q3406840)).
       - [Popüler yerler (Wikipedia)](../map/popular_places.md).
       - Bir şehir adı ile POI adı veya türünü birleştirerek yerler için (örneğin: Berlin havalimanı, Bratislava Billa).
    - Kategoriye, mesafeye veya derecelendirmeye göre filtreleme ve sıralama mümkündür.

Arama sonuçlarında görüntülenen simge, haritada ve nesne bağlam menüsünde kullanılan simgeye karşılık gelir.

Arama sonuçları, POI'nin bulunduğu şehir gibi ek konum bilgilerini içerebilir. Bu, markalar veya popüler yerler ararken aynı ada sahip yerleri ayırt etmenize yardımcı olur.
    
- **Haritada POI'leri ara** - Haritada göster:
    - *Haritayı yapılandır → POI katmanını göster...* bölümündeki [**listeden**](../map/point-layers-on-map.md#points-of-interest-pois) gerekli kategorileri seçebilir ve beklenen konumdaki simgelere göre arama yapabilirsiniz.
    - Önce bir arama sorgusu girebilir veya *Menü → Ara → Kategoriler* bölümünde POI aramaya başlayabilir ve ardından **Haritada göster**'e tıklayabilirsiniz.

- **Marka araması**:
    - Bir işletme mekanını marka adına göre aramak (Audi, Starbucks veya Aldi gibi) farklı POI'leri türe göre aramaya çok benzer, temel fark, marka listesinin harita içinde sağlanması ve her güncellemede değişime tabi olmasıdır. 
    - Marka, OSM etiketi [***marka*** *adı*](https://wiki.openstreetmap.org/wiki/Key:brand) ile tanımlanır ve OsmAnd, harita başına maksimum 1000 marka ile sınırlı türde markaları toplar, ancak komşu haritalar arasında marka listesinin uyumlu olmasını sağlar.
    - Marka araması büyük/küçük harfe duyarlı değildir. Örneğin, `starbucks`, `Starbucks` veya `STARBUCKS` girmek aynı sonuçları döndürecektir.
    - Yalnızca harita veri indeksinde bulunan markalar arama sonuçlarında görünecektir.

![POI Ara Android](@site/static/img/search/brand_search_andr.png) ![POI Ara Android](@site/static/img/search/brand_search_2_andr.png)


:::note
Bu görevlerden bazılarını (adresleri, POI'leri bulma) gerçekleştirmek için çevrimdışı vektör harita dosyasına sahip olmanız gerekir. Başlangıçta, arama, [cihaz ekranının görünür alanındaki](./search-all.md#how-to-use) haritada bulunan verilere dayanır.
:::  

### Arama İpuçları {#search-tips}

OsmAnd'daki POI araması, yer adları, markalar ve konumların farklı giriş formatlarını ve kombinasyonlarını destekler. Beklenen sonucu bulamazsanız, aşağıdaki yaklaşımları deneyin.

**1. Seçili bir şehir içinde arama**

Birçok yerin aynı ada sahip olması durumunda, önce şehri aramak ve haritada açmak, ardından o alanda yeri aramak daha kolay olabilir.

Örnek iş akışı:  
- **Viyana** için arama yapın.
- Şehri haritada açın.
- **McDonald's** için arama yapın.

Bu, sonuçları seçili alan ve yakındaki nesnelerle sınırlar.

**2. Daha spesifik arama sorguları kullanın**

Çok kısa sorgular veya kısaltmalar, birden fazla nesne adıyla eşleştiği için birçok sonuç döndürebilir.

Örnek:  
`St.`  
→ birçok sonuç

`St. Volodymyr's Cathedral`  
→ belirli nesne

**3. Alternatif adlara göre arama**

OpenStreetMap'teki bazı yerlerin ek ad etiketleri vardır:  
- `alt_name`
- `short_name`

OsmAnd araması bu adları dikkate alır, bu nedenle bir adın farklı varyantlarını aramak aynı nesneyi döndürebilir.

**4. Bir yer birden fazla arama sonucuna görünebilir**

Bazı POI'lerin birden fazla özelliği veya kategorisi vardır.

Örnek:  
`Sport = soccer; beachvolleyball`

Bu yer, şunlar için aranırken görünebilir:  
- soccer
- plaj voleybolu
- spor merkezi


## Kategorilere Göre POI Arama {#poi-search-by-categories}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![POI Ara Android](@site/static/img/search/search_poi_categoties_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![POI Ara iOS](@site/static/img/search/poi_list_1_ios.webp)

</TabItem>

</Tabs>

**Kategorilere Göre Ara** aracı, farklı kategorilere ayrılmış nesneleri, yerleri ve rotaları hızlı bir şekilde bulmanızı sağlar. 

OsmAnd'daki POI kategorileri OpenStreetMap etiketlerine dayanır. Bazı yerler, harita verilerinde daha spesifik bir tür mevcut değilse daha genel bir kategori altında görünebilir (örneğin, bir kilise `Place of worship` altında görünebilir). OsmAnd'ın tanımadığı türdeki ofisler `Company` altında görünür.

Her kategorinin benzersiz bir özellik kümesi vardır ve bu araç, ek özellikler için farklı değerler seçerek arama sonuçlarını iyileştirmenize olanak tanıyan filtrelere sahiptir. Yerleri bir özelliğe göre de bulabilirsiniz: özelliğin adını arama çubuğuna yazın, örneğin `Smoking`, ve bu özelliğin mevcut olduğu yerleri görmek için önerilen kategoriyi seçin.

Nasıl çalışır:

- *Kategori Seçimi* - Restoranlar, oteller, mağazalar, OSM rotaları, popüler Wikipedia yerleri ve diğerleri gibi ilgilendiğiniz kategoriyi önerilen kategoriler listesinden seçersiniz.
- *Özellik Filtreleri* - Bir kategori seçtikten sonra, uygulama aramayı iyileştirmek için kullanılabilecek ek özellikleri gösterir. Örneğin, Restoranlar kategorisi için mutfak türü (İtalyan, Çin vb.), fiyat aralığı, derecelendirme ve park yeri mevcudiyeti gibi filtreleri seçebilirsiniz.
- *Filtreleri Uygulama* - Filtrelerde gerekli değerleri seçersiniz ve ardından uygulama, belirtilen özelliklerle eşleşen yalnızca bu özellikleri göstermek için bu filtreleri arama sonuçlarına uygular.
- *Sonuçları Görüntüleme* - Filtreleri uyguladıktan sonra, OsmAnd kategori ve özellik setine uyan kısa bilgilerle bir liste görüntüler.

iOS'ta *Özel kategori ekle*, *Kategorileri yeniden düzenle* ve *Özel kategorileri sil* eylemleri kategori listesinin sonundadır. *Özel kategorileri sil* yalnızca özel kategoriler oluşturduysanız görünür.

<!--
Faydaları:

- *Kullanıcı Özelleştirmesi* - Özellik filtreleri, aramaları belirli ihtiyaçlarını ve tercihlerini karşılayacak şekilde özelleştirmenize olanak tanır.
- *İyileştirilmiş sonuçlar* - Filtreler, arama sonuçlarını iyileştirmeye yardımcı olarak daha alakalı ve doğru hale getirir.
- *Birden Çok Kategori* - OpenStreetMap veritabanı, farklı tür ve kategorilerdeki siteleri bulmanızı sağlayan kapsamlı bir POI kategorileri setine sahiptir.

POI kategori araması, ihtiyaçlarınıza göre ilgi çekici yerleri hızlı bir şekilde bulmanızı ve seçmenizi sağlar. Seyahat etmek, yakındaki Hizmetleri veya ilgi çekici yerleri bulmak ve seçilen POI kategorilerine göre rotaları planlamak için kullanışlı bir araçtır.  

OsmAnd, girilen kelimelere göre POI'lerin adlarını ve kategorilerini bulmaya başlar. İlk sonuçlar kategoriler olacak, ikinci sonuçlar ek bilgi, tam ad, kategori adı, POI'ye yön ve mesafe, çalışma süresi ile POI olacaktır. İstenen kategoriye basmak, bu kategorinin POI listesini açar. 

Listedeki seçilen POI'ye dokunmak, POI'nin [Harita Bağlam menüsünü](../map/map-context-menu.md#select-an-object-single-tap) açar.   
-->

### Filtre Türleri {#types-of-filters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![POI Ara Android](@site/static/img/search/search_poi_filter_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![POI Ara iOS](@site/static/img/search/search_poi_filter_ios.webp)

</TabItem>

</Tabs>

**Filtre** işleviyle gerekli özellikleri seçebilir ve sonuç olarak yalnızca ilgili nesneleri içeren bir liste elde edebilirsiniz. Filtreyi kullanmak için:

- Kategori listesinden ilgilendiğiniz kategoriyi seçin.
- Açılan ekranda, giriş alanının altında *Sıralama ölçütü* çipinin yanındaki filtre çipine dokunun. iOS'ta bu çipin adı *Süzgeçler*'dir ve uygulanan filtrelerin sayısını gösterir.
- Filtrede özellik türünü seçin.
- Sonuçları göstermek için Android'de filtre ekranının altındaki *<Translate android="true" ids="apply_filters"/>* düğmesine, iOS'ta ise sağ üst köşedeki onay işareti düğmesine dokunun.

![POI Ara Android](@site/static/img/search/search_poi_filter_icon_andr.webp)  

Özellikler filtrede iki şekilde gösterilir:

- *Tek değerli özellik* — bir anahtar, örneğin *Bisiklet*. Yalnızca bu özelliğe sahip yerleri göstermek için açın.
- *Birden çok değerli özellik* — başlık olarak özellik adına sahip bir grup. Grubu genişletin ve ihtiyacınız olan değerleri seçin, örneğin *Karavan erişimi* → *Ayrılmış*, *Evet*.

Her özellik, arama konumunun çevresinde o özelliğe sahip yerlerin sayısını gösterir; gruplar ve değerler bu sayıya göre sıralanır. Bir grup, yeri bulunan en fazla 5 değer gösterir; geri kalanını görmek için *Tümünü göster*'e dokunun. Yakında hiç yeri olmayan gruplar *Diğer* altında daraltılır.

Bir filtre, seçilen kategoriye bağlı olarak oldukça fazla sayıda öğeden oluşabilir. Her kategorinin, türe göre klasörler halinde düzenlenmiş, kendisine özgü bir dizi filtresi vardır. Toplamda *21 varsayılan kategori* vardır. Bazıları burada listelenmiştir:

 1. **<Translate android="true" ids="poi_filter_accomodation"/>**. [Konaklama](https://wiki.openstreetmap.org/wiki/Key:building#Accommodation), oteller, moteller, hosteller, misafirhaneler ve kamp alanları gibi geçici konaklama sağlayan tesisleri içerir. Bu yerler, seyahat ederken konforlu bir konaklama için olanaklar ve Hizmetler sunar.    
        *10* tür filtre içerir: **Buzdolabı** (*2* değeri vardır), **Isıtma** (*7* değeri vardır), **İnternet erişim ücreti** (*3* değeri vardır), **İnternet erişim türü** (*3* değeri vardır), **Şilte** (*2* değeri vardır), **Ödeme türü** (*10*'dan fazla değeri vardır), **Duş** (*1* değeri vardır), **Sigara içme** (*6* değeri vardır), **Yıldız derecelendirmesi** (*10* değeri vardır), **Tekerlekli sandalye erişilebilirliği** (*4* değeri vardır), Şimdi açık / 7/24 açık.

 2. **Kafe ve restoran**. [Kafe](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Dcafe) ve [restoranlar](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Drestaurant) yemek hizmeti veren yerleri temsil eder.   
        *23* tür filtre içerir: **Klima** (*2* değeri vardır), **Kafe** (*1* değeri vardır), **Bebek bakım masası** (*3* değeri vardır), **Kahve** (*2* değeri vardır), **Mutfak** (*10*'dan fazla değeri vardır), **Teslimat** (*1* değeri vardır), **Diyet** (*7* değeri vardır), **Yemek** (*10*'dan fazla değeri vardır), **İçme suyu dolumu** (*1* değeri vardır), **Arabaya servis** (*1* değeri vardır), **İnternet erişim ücreti** (*3* değeri vardır), **İnternet erişim türü** (*3* değeri vardır), **Canlı müzik** (*1* değeri vardır), **Mikro bira fabrikası** (*1* değeri vardır), **Organik ürünler** (*2* değeri vardır), **Açık havada oturma** (*1* değeri vardır), **Ödeme türü** (*10*'dan fazla değeri vardır), **Rezervasyon** (*5* değeri vardır), **Sigara içme** (*6* değeri vardır), **Paket servis** (*1* değeri vardır), **Tema** (*20*'den fazla değeri vardır), **Tür** (*3* değeri vardır), **Tekerlekli sandalye erişilebilirliği** (*4* değeri vardır), Şimdi açık / 7/24 açık.

 3. **Şarj istasyonu**. Bir [şarj istasyonu](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Dcharging_station), elektrikli araç sahiplerinin arabalarını, motosikletlerini veya diğer elektrikli araçlarını şarj edebilecekleri bir altyapı tesisidir. Bu noktalar, araç akülerine enerji sağlamak için şarj cihazları ve uygun bağlantılar sağlar.
        *36* tür filtre içerir: **Uygulama ile kimlik doğrulama** (*1* değeri vardır), **Çip kart ile kimlik doğrulama** (*1* değeri vardır), **Anahtar ile kimlik doğrulama** (*1* değeri vardır), **Telefon araması ile kimlik doğrulama** (*1* değeri vardır), **Kısa mesaj ile kimlik doğrulama** (*1* değeri vardır), **Kimlik doğrulama gerekmez** (*1* değeri vardır), **Bisiklet erişimi** (*1* değeri vardır), **Otobüs erişimi** (*2* değeri vardır), **Temassız kimlik doğrulama** (*1* değeri vardır), **Ücret** (*2* değeri vardır), **Ağır vasıta erişimi** (*5* değeri vardır), **İnternet erişim ücreti** (*3* değeri vardır), **İnternet erişim türü** (*3* değeri vardır), **Motorlu araç erişimi** (*1* değeri vardır), **Otopark ücreti** (*2* değeri vardır), **Ödeme türü** (*10*'dan fazla değeri vardır), **Scooter erişimi** (*1* değeri vardır), **Soket** (*20*'den fazla değeri vardır), **Tekerlekli sandalye erişilebilirliği** (*4* değeri vardır), **ayrı konnektör türleri için konnektör çıkış gücü ve voltaj filtreleri** (*17* filtre, her birinin *3* değeri vardır), Şimdi açık / 7/24 açık.  

 4. **Market ve süpermarket**. [Market](https://wiki.openstreetmap.org/wiki/Tag:shop%3Dconvenience) ve [süpermarket](https://wiki.openstreetmap.org/wiki/Tag:shop%3Dsupermarket) perakende tesislerini temsil eder.  
        *17* tür filtre içerir: **Toplu alım** (*2* değeri vardır), **Kafe** (*1* değeri vardır), **Nakit çekme** (*4* değeri vardır), **Bebek bakım masası** (*3* değeri vardır), **Kahve** (*2* değeri vardır), **Teslimat** (*1* değeri vardır), **Diyet** (*7* değeri vardır), **Arabaya servis** (*1* değeri vardır), **Dondurma** (*1* değeri vardır), **İnternet erişim ücreti** (*3* değeri vardır), **Üyelik gerekli** (*2* değeri vardır), **Organik ürünler** (*2* değeri vardır), **Ödeme türü** (*10*'dan fazla değeri vardır), **İkinci el ürünler** (*2* değeri vardır), **Self servis kasa** (*2* değeri vardır), **Tür** (*3* değeri vardır), **Tekerlekli sandalye erişilebilirliği** (*4* değeri vardır), Şimdi açık / 7/24 açık.

 5. **<Translate android="true" ids="poi_filter_emergency"/>**. [Acil durum](https://wiki.openstreetmap.org/wiki/Key:emergency), hastaneler, polis karakolları, itfaiye istasyonları ve ilk yardım tıbbi merkezleri gibi acil durum hizmetleriyle ilişkili tesisleri ve konumları içerir.  
        Herhangi bir filtre içermez.

 6. **Akaryakıt istasyonu**. Bir [akaryakıt istasyonu](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Dfuel), benzin istasyonu, gaz istasyonu ve benzin garajı olarak da bilinir. Motorlu araçların yakıt ikmali yapabileceği perakende tipi tesistir.    
        *17* tür filtre içerir: **Otomatik yakıt dağıtıcıları** (*1* değeri vardır), **Kafe** (*1* değeri vardır), **Araç yıkama** (*2* değeri vardır), **Nakit çekme** (*4* değeri vardır), **Basınçlı hava** (*1* değeri vardır), **Yakıt kartları** (*6* değeri vardır), **Yakıt türü** (*20*'den fazla değeri vardır), **Yakıt türü (havacılık)** (*4* değeri vardır), **İnternet erişim ücreti** (*3* değeri vardır), **Ödeme türü** (*20*'den fazla değeri vardır), **Tuvalet** (*1* değeri vardır), **Self servis kasa** (*2* değeri vardır), **Self servis** (*2* değeri vardır), **Kar motosikleti erişimi** (*3* değeri vardır), **Tür** (*3* değeri vardır), **Elektrik süpürgesi** (*1* değeri vardır), **Tekerlekli sandalye erişilebilirliği** (*4* değeri vardır), Şimdi açık / 7/24 açık.  

 7. **Finans**. [Finans](https://wiki.openstreetmap.org/wiki/Tag:office%3Dfinancial) finans sektöründeki şirketlerin ofisleri için kullanılır.  
        *5* tür filtre içerir.  

 8. **Yiyecek**. [Yiyecek](https://wiki.openstreetmap.org/wiki/Category:Food_and_beverages) yiyecek ve içecek sağlayan tüm yerleri içerir.  
        *24* tür filtre içerir.

 9. **Sağlık Hizmetleri**. [Sağlık Hizmetleri](https://wiki.openstreetmap.org/wiki/Healthcare)  farklı tesis türlerinde farklı profesyoneller tarafından sağlanan hizmetleri içerir.  
        *13* tür filtre içerir.

 10. **Eğlence**. [Eğlence](https://wiki.openstreetmap.org/wiki/Category:Leisure) çeşitli eğlence yerlerini ve tesislerini içerir.  
        *15* tür filtre içerir.

 11. **Denizcilik**. Denizcilik türleriyle ilgili POI'leri içerir.  
        Herhangi bir filtre içermez.

 12. **<Translate android="true" ids="poi_filter_closest_poi"/>**. Size yakın olan POI'leri içerir.  
        *216* tür filtre içerir.

 13. **<Translate android="true" ids="poi_filter_parking"/>**. [Otopark](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Dparking), halk, müşteriler veya diğer yetkili kullanıcılar tarafından arabalar ve kamyonlar gibi araçları park etmek için kullanılan tesisleri içerir, genellikle otopark (İngiliz İngilizcesi) veya park alanı (Amerikan İngilizcesi) olarak bilinir.  
        *34* tür filtre içerir.

 14. **Kişel ulaşım**. Tüm [araç türleri](https://wiki.openstreetmap.org/wiki/Pl:Key:amenity#Transport) sizin mülkiyetinizde olabilir.  
        *38* tür filtre içerir.

 15. **Popüler yerler (Wikipedia)**. Bu kategoride arama yapmak için, ilgilendiğiniz bölgenin [Wikipedia haritasını](../plugins/wikipedia.md#overview) indirmeniz gerekir.  
        Herhangi bir filtre içermez.

 16. **<Translate android="true" ids="poi_filter_public_transport"/>**. Şehir veya bölgedeki tüm sakinlere ve ziyaretçilere açık, kamu amaçlı insan taşımak için tasarlanmış bir ulaşım sistemidir.  
        *9* tür filtre içerir.

 17. **Rotalar**. Çeşitli etkinlik türleri için [OSM rotalarını](../map/routes/types-of-routes.md) içerir.  
        *14* tür filtre içerir: **Kontrol noktası**, **Bisiklet ağı düğümü**, **Yürüyüş ağı düğümü**, **Rota ağı (bisiklet)** , **Rota ağı (yürüyüş)**, **Rota noktası kategorisi**, **Hava Sporları**, **Bisiklet**, **Sürüş**, **Yaya**, **Motosiklet**, **Diğer rotalar**, **Su sporları**, **Kış sporları**.

 18. **Gezilecek yerler**. İnsanların ilgi çekici yerleri veya siteleri ziyaret ederek güzelliklerini, tarihlerini veya önemlerini tanımak ve keyfini çıkarmak için yaptıkları bir aktivitedir.  
        *8* tür filtre içerir.

 19. **Spor**. Spor aktiviteleri için alanları içerir.  
        *11* tür filtre içerir.

 20. **Mağaza**. [Mağaza](https://wiki.openstreetmap.org/wiki/Key:shop), bakkarlar, giyim mağazaları, elektronik mağazaları ve diğerleri gibi çeşitli mal veya hizmetler sunan çeşitli işletmeleri ve işyerlerini ifade eder.  
        *36* tür filtre içerir.

 21. **Turizm**. [Turizm](https://wiki.openstreetmap.org/wiki/Key:tourism), turistler için özel ilgi çekici yerleri ve şeyleri, görülecek yerleri, kalınacak yerleri ve turistlere bilgi ve destek sağlayan şeyleri ve yerleri içerir.  
        *32* tür filtre içerir.


### Kategorileri Yeniden Düzenle {#rearrange-categories}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![POI Ara Android](@site/static/img/search/search_poi_rearrange_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![POI Ara iOS](@site/static/img/search/search_poi_rearrange_ios.png)

</TabItem>

</Tabs>

Kategorileri Yeniden Düzenle özelliği, yalnızca ihtiyacınız olan kategorileri listelemenize ve bunları kullanmak için en rahat ettiğiniz sıraya göre düzenlemenize olanak tanır.

Açıklama ve nasıl kullanılır:

- Başlangıçta, *liste alfabetik olarak sıralanır.* Oluşturulan kategoriler de alfabetik sıraya göre eklenir.
- Kategori listesindeki değişiklikler her profil için ayrı ayrı yapılır.
- Kategorileri sürükleyip bırakarak listedeki doğru konuma taşıyın.
- Gereksiz kategorileri *gizlemek için* **eksi** simgesine dokunun.
- **Mevcut**. Daha önce *Gizli* kategoriler, **artı** simgesine dokunarak görüntülenen listeye geri döndürülebilir.
- Listeyi önceden ayarlanmış duruma döndürmek için **Sıfırla** düğmesini kullanın.
- [Özel Arama](#customize-poi-search) veya [Filtreler](#save-new-custom-filters) ile oluşturulan kategoriler, **Sil** simgesi kullanılarak silinebilir.  

![POI Ara Android](@site/static/img/search/search_poi_rearrange_del_andr.png)  


### Çevrimiçi Arama {#online-search}

<InfoAndroidOnly/>

![POI Ara Android](@site/static/img/search/search_online_2_andr_new.png)  

**Çevrimiçi Arama**, konumları, adresleri ve ilgi çekici noktaları gerçek zamanlı olarak bulmanızı sağlar. OsmAnd, OpenStreetMap tarafından geliştirilen ve kullanıcıların metin sorgularını coğrafi koordinatlara ve tersine çeviren çevrimiçi bir coğrafi kodlayıcı olan [Nominatim](https://nominatim.openstreetmap.org/ui/search.html) kullanır.  

Çevrimiçi Arama aşağıdaki özellikleri içerir:

1. **Konuma göre arama** - Bir şehir, cadde, mahalle veya başka bir konumun adını girebilirsiniz ve OsmAnd sorguya uyan sonuçları sağlayacaktır.
2. **Coğrafi kodlama** - Çevrimiçi arama, metin sorgularınızı coğrafi koordinatlara dönüştürerek hassas konumlandırma sağlar.
3. **Ters coğrafi kodlama** - Coğrafi koordinatları girebilirsiniz ve Arama, karşılık gelen konumu bir şehir adı, cadde adı veya haritadaki yer olarak döndürecektir.
4. **İlgi Çekici Noktalara göre arama** - Farklı noktaları ada veya kategoriye göre aramanıza olanak tanır.

Çevrimiçi Arama kullanımı:

- Çevrimiçi arama, verilerin güncel olmasını ve güncellemelerin mevcut olmasını sağlar, çünkü Hizmet sürekli güncellenir ve açık veri kaynaklarını kullanır.
- Dünyanın farklı bölgelerindeki ilgi çekici yerleri bulmanızı sağlayan geniş bir yer ve nesne kapsamı sağlar.
- Çevrimiçi aramalar gerçek zamanlıdır ve arama sonuçlarına hızlı erişim sağlar.
- İyi İnternet kapsama alanına sahip şehirlerde ve otoyollarda kullanışlıdır.
- Bölgenin haritaları yoksa ve bunları indirmek imkansızsa çevrimiçi arama kullanışlıdır.
- *Sürekli ve kararlı bir İnternet bağlantısı gerektirir.*  

Sonuçları iyileştirmek için, Arama aracını kullanmadan önce, belirli bir konumu bulmanız gereken yere yaklaşmak için haritayı yakınlaştırın. Yakınlarda hiçbir şey bulunamazsa [arama yarıçapını artırabilirsiniz](./search-all.md#how-to-use). Çevrimdışı arama yaparken, gerekli sonuçlar mevcut değilse, OsmAnd çevrimiçi aramayı kullanmayı önerir.  

Çevrimiçi Navigasyon hakkında bilgiyi [Çevrimiçi yönlendirme](../navigation/routing/online-routing.md) makalesinde bulabilirsiniz.


## POI Aramasını Özelleştir {#customize-poi-search}

POI Arama Özelleştirmesi, farklı kategorilerden POI'leri bulmanızı ve daha doğru ve kişiselleştirilmiş bir arama için bunları birleştirmenizi sağlayan gelişmiş bir arama özelliğidir. Standart POI araması, önceden tanımlanmış bazı kategorilerle sınırlı olsa da, Özel POI araması, farklı POI türlerini seçme ve birleştirme esnekliği sağlar.  

Örneğin, en yakın yemek yeme yerini bulmak ve ardından ilacınızı almak için restoranları ve eczaneleri aynı anda arayabilirsiniz. Veya arabanızla ilgili bir sorun yaşadığınızda en yakın benzin istasyonunu ve araba servisini arayabilirsiniz.  

Bu işlevsellik çeşitli durumlarda özellikle kullanışlıdır:  

- *Seyahat*. Seyahat ederken, özel arama kullanarak farklı ilgi çekici yerleri hızlı bir şekilde bulabilir ve bunları optimal bir rota oluşturmak için birleştirebilirsiniz.
- *Acil durumlar*. Birkaç tür hizmeti hızlı bir şekilde bulmanız gerekiyorsa, ihtiyacınız olan tüm bilgileri almak için özel bir POI araması kullanabilirsiniz.
- *Yakındaki Hizmetleri Ara*. Özel Arama, belirli bir mahallede veya rotanın belirli bir bölümünde birkaç tür hizmeti bulmanız gerekiyorsa, kolay arama için farklı POI kategorilerini birleştirmenize olanak tanır.

### Özel POI Filtresi {#custom-poi-filter}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Özel arama Android](@site/static/img/search/search_custom_filter_andr.png)   ![Özel arama Android](@site/static/img/search/search_custom_filter_second_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

<!--
![Özel POI iOS](@site/static/img/search/custom_poi_ios.png)   ![Özel POI türleri iOS](@site/static/img/search/custom_poi_types_ios.png)
-->

![Özel POI iOS](@site/static/img/search/custom_poi_filter_1_ios.png)   ![Özel POI türleri iOS](@site/static/img/search/custom_poi_filter_2_ios.png)

</TabItem>

</Tabs>  

*Özel POI filtresi*, ilgili değerlerden oluşan tesis kategorileri kümelerini içerir. OsmAnd, bir veya daha fazla önerilen kategoriden gerekli POI türlerini toplamanıza ve birleştirmenize olanak tanır.  

Haritada yerleri bulmak için özel filtreler oluşturmak üzere, ilgili kategori ve alt kategorileri seçin. Bu filtreleri daha sonra kullanmak üzere [kaydedebilir](#save-new-custom-filters) veya gerektiğinde [düzenleyebilirsiniz](#edit-an-existing-filter). Alternatif olarak, *Göster* düğmesine dokunarak filtrelenmiş verileri kaydetmeden görüntüleyebilirsiniz. Ancak, filtreleri kaydetmezseniz, aramaları değiştirdiğinizde veya arama aracından çıktığınızda tüm seçimlerin iptal edileceğini unutmayın.

- Her tesis kategorisi, POI türleri için mevcut genel değerlerin bir listesini içerir.
- İlgilendiğiniz türün alanına dokunarak bunları tek tek seçme veya seçimini kaldırma seçeneğiniz vardır.
- *Tümünü seç* - Bunu yapmak için geçiş düğmesini seçin.
- Gereksiz olanları hariç tutarak listeyi iyileştirin - *POI türlerini ara* alanına önerilen adı yazmaya başlayın.  

### Kategoriler ve Filtreleri {#categories-and-their-filters}

1. **<Translate android="true" ids="amenity_type_administrative"/>**. 25 tür içerir: *Parseller, Mercan adası, İlçe, Şehir, Şehir bloğu, Ülke, Adliye, Gümrü, Diplomatik ofis, Çiftlik, Hükümet, Mezra, Ada, Adacık, İzole edilmiş konut, Yerleşim yeri, Mahalle, Polis, Cezaevi, Mahalle, Yerleşim alanı, Banliyö, Kasaba, Belediye binası, Köy*.  

2. **Noel**. 5 tür filtre içerir: *Noel etkinliği, Noel pazarı, Noel piramidi, Noel mağazası, Noel ağacı*.

3. **<Translate android="true" ids="amenity_type_education"/>**. 18 tür içerir: *Hayvan eğitimi, Çocuk bakımı, Kolej, Dans okulu, Dojo, Sürücü eğitim yeri, Sürücü kursu, Eğitim kurumu, Anaokulu, Dil okulu, Kütüphane, Gezici kütüphane durağı, Müzik okulu, Okul, Öğrenci yurdu, Eğitim tesisi, Özel ders okulu, Üniversite*.  

4. **<Translate android="true" ids="amenity_type_emergency"/>**. 26 tür filtre içerir.  

<!--
5. **Acil durum altyapısı**. 12 tür filtre içerir.  
-->

5. **<Translate android="true" ids="amenity_type_finance"/>**. 12 tür filtre içerir.

6. **Yiyecek**. 12 tür filtre içerir.  

7. **Tehlike**. 5 tür içerir: *Çığ tehlikesi, Erozyon tehlikesi, Sel tehlikesi, Nükleer tehlike, Kaygan yol*. Tehlike kategorisi, düğümlerde hazard=* etiketli POI'leri ve aynı etiketle işaretlenmiş yol veya yol segmentlerini (ways) içerir, eğer bunlar aranabilir nesneler olarak dışa aktarılırsa. Haritada kullanılan tüm tehlike simgelerinin görsel bir genel bakışını görmek için [Tehlike](https://osmand.net/docs/user/map-legend/osmand/#hazard1) bölümüne bakın.

8. **<Translate android="true" ids="amenity_type_healthcare"/>**. 31 tür filtre içerir.

9. **<Translate android="true" ids="amenity_type_leisure"/>**. 148 tür filtre içerir.  

10. **<Translate android="true" ids="amenity_type_man_made"/>**. 121 tür filtre içerir.  

11. **<Translate android="true" ids="amenity_type_military"/>**. 7 tür içerir: *Tehlike alanı, Askeri sığınak, Askeri deniz üssü, Askeri ofis, Askeri menzil, Askeri bölge, Nükleer patlama alanı*.  

12. **<Translate android="true" ids="amenity_type_natural"/>**. 50 tür filtre içerir.  

13. **Denizcilik**. 41 tür filtre içerir.  

14. **<Translate android="true" ids="amenity_type_office"/>**. 39 tür filtre içerir.

15. **Popüler yerler (Wikipedia)**. 1 tür içerir: *Wikipedia*.

<!--
17. **Özel erişim**. Herhangi bir filtre içermez.
-->

16. **Rotalar**. 15 tür filtre içerir.  

17. **Hizmet**. 111 tür filtre içerir.

18. **<Translate android="true" ids="amenity_type_sport"/>**. 119 tür filtre içerir.  

19. **Mağaza**. 156 tür filtre içerir.  

20. **<Translate android="true" ids="amenity_type_tourism"/>**. 103 tür filtre içerir.

21. **Ulaşım**. 97 tür filtre içerir. 

22. **Seyahat**. 2 tür filtre içerir.

23. **Kullanıcı tanımlı**. 1 tür içerir: *Kullanıcı Tanımlı Diğer Posta Kodu*.

<!--
:::note Android için OsmAnd 5.0'dan itibaren
Arama için mevcut:

- `amenity=place_of_worship` etiketine dayalı dini POI'ler, kiliseler, camiler veya sinagoglar gibi dine özgü konumlara ayrılmıştır.
- "bank", "gençlik bankı" (`amenity=bench`) gibi küçük tesisler kategori listesinde mevcuttur.
:::
-->

### Yeni Özel Filtreleri Kaydet {#save-new-custom-filters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">


![Özel POI kaydet Android](@site/static/img/search/custom_poi_save_android.png) ![Özel POI kaydet Android](@site/static/img/search/custom_poi_save_1_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Özel POI kaydet iOS](@site/static/img/search/custom_poi_save_2_ios.png)

</TabItem>

</Tabs>

Özel bir filtreyi **kaydetmek** için filtre türlerini seçin ve ardından:

- *Göster* düğmesine dokunun ve iOS için *Kaydet* düğmesini veya Android için *kaydetme eylemini gösteren simgeye* sahip düğmeyi seçin.
- Yeni kategori için bir ad girin.
- Filtreniz, Arama aracındaki *Kategoriler sekmesi* listesinde görünecektir.  

Başka bir **kaydetme** yolu:

- *[kategori](#poi-search-by-categories) → [filtre simgesi](#types-of-filters) →* özellik *türlerini* seçin *→ üç nokta menüsü → Filtreyi kaydet*.


### Mevcut Bir Filtreyi Düzenle {#edit-an-existing-filter}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Özel POI sil Android](@site/static/img/search/custom_poi_delete_5_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Özel POI sil iOS](@site/static/img/search/custom_poi_delete_4_ios.webp)

</TabItem>

</Tabs>

Ana ekrandan:

- *Arama* menüsünü açmak için cihaz ekranının sol üst köşesindeki *Büyüteç* düğmesine dokunun.
- *Kategoriler* sekmesini seçin.
- Kaydedilmiş bir özel kategori seçin ve arama sonuçları ekranı görünür.
- *Süzgeçler* ekranını açmak için *Sıralama ölçütü* çipinin yanındaki filtre çipine dokunun.
- *Üç nokta menüsüne* dokunun.
- Açılır menüden **Filtreyi düzenle**'yi seçin.
- Düzenledikten sonra özel bir POI aramasını kaydetmek için:  
    - POI kategorilerini ve bunlar için filtre türlerini seçin *→* *Göster → üç nokta menüsü → Farklı Kaydet →* yeni bir filtre adı girin veya mevcut olana değişiklikleri *kaydedin*.


### Özel POI Filtresini Sil {#delete-custom-poi-filter}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Özel POI sil Android](@site/static/img/search/custom_poi_delete_4_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Özel POI sil iOS](@site/static/img/search/custom_poi_delete_2_ios.webp)

</TabItem>

</Tabs>

Yalnızca filtreler veya özel arama kullanılarak oluşturulan kategorileri silebilirsiniz.

- [Kategoriler](#poi-search-by-categories) sekmesine gidin ve gerekli olanı seçin.
- *Sıralama ölçütü* çipinin yanındaki filtre çipine dokunun.
- *Filtreler* menüsünde, ekranın sağ üst köşesinde bulunan *üç nokta menüsüne* ( &#8285; ) dokunun.
- **Filtreyi Sil**'i seçin.
- ***Silme işlemini geri alamazsınız.***


### Özel Kategorileri Sil (iOS) {#delete-custom-categories-ios}

![Özel POI sil iOS](@site/static/img/search/custom_poi_delete_3_ios.png)  

Yalnızca iOS uygulaması için ek bir seçenek **Özel Kategorileri Sil**'dir.

- Bu öğe, *Kategoriler* sekmesi listesinin sonundadır.
- İhtiyaç duyulmayan kategorileri tek tek veya *Tümünü seç* ile seçin.
- **Sil** düğmesine dokunun.  


## İlgili Makaleler {#related-articles}

- [Tümünü Ara](./search-all.md)
- [Adres Ara](./search-address.md)
- [Arama Geçmişi](./search-history.md)
- [Koordinat Ara](./search-coordinates.md)