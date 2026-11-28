---
source-hash: 19d6ff7c55c3913d09f5ad722d1053eb202a843057869e98633ff5ce9589d713
sidebar_position: 6
title: Koordinat Arama
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';


## Genel Bakış {#overview}

**OsmAnd Koordinat araması**, enlem ve boylama göre belirli bir konumu bulmanızı sağlar. Bu arama türü, bir konumu doğru bir şekilde tanımlamaya yardımcı olur. Özellikle kesin adresleri olmayan alanlar veya coğrafi çitler oluşturma veya açık alanda hassas konumlandırma gibi belirli coğrafi görevler için kullanışlıdır.

OsmAnd, **Koordinat araması**nın bulunduğu *Arama aracı → [Adres arama sekmesi](../search/search-address.md)* ulaşmak için çeşitli yollar sunar.

- Harita uygulama ekranındaki [Arama düğmesi](../widgets/map-buttons.md#search).
- Ana Android *Menü → Arama → Adres sekmesi → Koordinat Araması* yolunu izleyin.
- Bir rotayı başlatmaya hazırlanırken, *Navigasyon → Hedef belirle → Arama alanı → Adres sekmesi → Koordinat Araması* üzerine dokunun.  


## Nasıl Kullanılır {#how-to-use}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Koordinat Arama Android](@site/static/img/search/coordinates_search_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Koordinat Arama iOS](@site/static/img/search/coordinates_search_ios.png)

</TabItem>

</Tabs>

Koordinatlar mevcut herhangi bir formatta girilebilir, ancak bulunan konum, *Profili yapılandır → Genel ayarlar → Birimler ve formatlar* bölümünde belirtilen listedeki formatlarda, Birincil format ilk sırada olacak şekilde görüntülenir.

- Koordinat aramasını kullanmak için, her bir ilgili alana ayrı ayrı yazabilir veya daha önce kopyalanmış koordinatları arama alanına yapıştırabilir veya içine girebilirsiniz. Uygulama, uygun bir konum seçmenizi ister.
- Koordinat Araması, belirtilen format listedeki alanla değiştirildiğinde bir koordinat formatını diğerine otomatik olarak dönüştürür.
- Önerilen konuma dokunun ve [harita bağlam menüsü](../map/map-context-menu.md#select-any-point-long-tap) açılır.
- Daha fazla bilgiye buradan ulaşabilirsiniz [Coğrafi koordinatlar](https://en.wikipedia.org/wiki/Geographic_coordinate_system).


**Koordinat arama fonksiyonunun kapsamı**:

- *Hassas konum*. Koordinat araması doğru bir konum sağlar. Örneğin, bir harita, GPS cihazı veya çevrimiçi hizmetler gibi diğer kaynaklardan elde edilen kesin koordinatları girebilirsiniz.
- *Adresi olmayan yerler*. Koordinatlar, tam adresi olmayan veya adresi bilinmeyen yerler söz konusu olduğunda özellikle kullanışlıdır. Örneğin, uzak bir alan, denizde bir nokta veya bir dağ zirvesi olabilir. Koordinatları girerek, adresi bilmenize gerek kalmadan bu tür yerleri bulabilir ve bu yerlere gidebilirsiniz.
- *Konum paylaşımı*. Koordinatlara göre arama, bilgi girmek için uygun bir yol sağlar. Koordinatları manuel olarak girebilir veya diğer kaynaklardan kopyalayabilirsiniz. Bu, konumları başkalarıyla paylaşırken veya daha önce elde edilen koordinatları kullanırken faydalı olabilir.


## Koordinat Formatı {#coordinate-format}

Arama için koordinatları girmenin birkaç yolu vardır. Her birini kullanmak için giriş kurallarına uymak çok önemlidir, aksi takdirde uygulama konumu bulamaz.

### Ondalık Koordinatlar {#decimal-coordinates}

![Koordinat Arama Android](@site/static/img/search/coordinates_search_degrees_andr.png)  

**<Translate android="true" ids="navigate_point_format_D"/>**. Bu formatta, enlem ve boylam koordinatları ondalık formatta yazılır, örneğin Amsterdam için 52.37022° enlem ve 4.89517° boylam. Bu giriş yöntemi kullanımı kolaydır ve en yaygın olanıdır. Ondalık koordinatlar formatı hakkında daha fazla bilgiyi [buradan](https://en.wikipedia.org/wiki/Decimal_degrees) okuyabilirsiniz.  

- *Giriş kuralları*. Enlem ve boylam koordinatları ondalık formatta yazılır, burada enlem -90 ila 90 arasında ve boylam -180 ila 180 arasında değişir.
- *En sık kullanılan*. Ondalık koordinatlar navigasyon uygulamalarında, GPS cihazlarında, web haritalarında ve diğer coğrafi konumlandırma hizmetlerinde yaygın olarak kullanılır.  

### Derece ve Dakika {#degrees-and-minutes}

![Koordinat Arama Android](@site/static/img/search/coordinates_search_DM_andr.png)  

**<Translate android="true" ids="navigate_point_format_DM"/>**. Bu formatta, enlem ve boylam koordinatları derece ve dakika kullanılarak kaydedilir. Örneğin, San Francisco için 37:46.29 enlem ve -122:25.10 boylam. Bu format daha az doğru olabilir ve girmesi daha uzun sürebilir.
- *Giriş kuralları*. Enlem ve boylam koordinatları derece (:) ve dakika (:) kullanan bir formatta yazılır.
- *En sık kullanılan*. DM formatı genellikle deniz navigasyonunda, havacılıkta, astronomide ve topografik haritalama sistemlerinde bulunur.

### Derece, Dakika ve Saniye {#degrees-minutes-and-seconds}

![Koordinat Arama Android](@site/static/img/search/coordinates_search_DMS_andr.png)  

**<Translate android="true" ids="navigate_point_format_DMS"/>**. DMS koordinat formatı, değerlerin derece, dakika ve saniye olarak verildiği coğrafi koordinatları kaydeder. Dereceler (DDD) boylam için 0 ila 180 ve enlem için 0 ila 90 arasında değerler alabilir. Pozitif değerler doğu boylamını ve kuzey enlemini, negatif değerler ise batı boylamını ve güney enlemini gösterir. Dakikalar (MM) 0 ila 59 arasında değerler alabilir. Saniyeler (SS.S) bir saniyenin ondalık kesirini temsil eder ve ayrıca 0 ila 59.9 arasında değişebilir.
- *Giriş kuralları*. Enlem ve boylam koordinatları derece (:), dakika (:) ve saniye (.) kullanan bir formatta yazılır.
- *En sık kullanılan*. DMS formatı jeodezi, navigasyon uygulamaları, kartografi, astronomi ve konum koordinatlarının daha ayrıntılı bir şekilde ifade edilmesinin gerekli olduğu diğer alanlarda yaygın olarak kullanılır.

### Evrensel Enine Merkatör Sistemi {#universal-transversal-mercator-system}

![Koordinat Arama Android](@site/static/img/search/coordinates_search_UTM_andr.png)  

**<Translate android="true" ids="navigate_point_format_utm"/>**. Bu formatta, koordinatlar UTM bölgesi, Doğu ve Kuzey yönleri kullanılarak belirtilir. Örneğin, Amsterdam için koordinatlar yaklaşık olarak şu şekilde olabilir: bölge 31, Doğu yönü 581000, Kuzey yönü 5809000. UTM formatında koordinat girmek, sistem hakkında biraz bilgi gerektirebilir ve diğer formatlardan daha karmaşık olabilir, ancak iyi doğruluk sağlar ve küresel coğrafi konumlandırma standartlarını karşılar. UTM formatı hakkında daha fazla bilgiyi [buradan](https://en.wikipedia.org/wiki/Universal_Transverse_Mercator_coordinate_system) okuyabilirsiniz.
- *Giriş Kuralları*. Koordinatlar, UTM bölgesini ve Doğu ve Kuzey ofsetlerini kullanan bir formatta kaydedilir.
- *En sık kullanılan*. UTM formatı genellikle ölçme, haritalama ve coğrafi bilgi sistemlerinde ölçüm ve navigasyon için kullanılır.

### Açık Konum Kodu {#open-location-code} 

![Koordinat Arama Android](@site/static/img/search/coordinates_search_OLC_andr.png)  

**<Translate android="true" ids="navigate_point_format_olc"/>**  ((OLC) - 9F2X4WFJ+7W (Açık Konum Kodu 9m x 14m alanı temsil eder)), diğer adıyla **Plus Kodu**, küresel bir konum kodlama sistemidir. Gezegendeki herhangi bir konumun enlem ve boylamını belirtmek için harf ve sayı kombinasyonudur. Amsterdam için bir OLC kodu örneği: 9F3WCVWG+FP. Bu örnekte, "9F3WCVWG" kaba bir ızgarayı gösterir ve "+FP" o alan içindeki bir konumu belirtir. Daha fazla bilgiyi [buradan](https://en.wikipedia.org/wiki/Open_Location_Code) okuyun.
- *Giriş Kuralları*.  
     - OLC kodu, "C"den "Z"ye ( "I" ve "O" hariç) harflerden ve "2"den "9"a kadar sayılardan oluşan 4 ila 14 karakterden oluşur.
     - Kod, bir kıtayı veya alanı gösteren küresel bir önekle başlar.
     - Bunu, noktalarla ayrılmış karakter grupları takip eder. Her grup daha dar bir alanı temsil eder.
    - Konumu netleştirmek için, OLC kodundaki harfler ve rakamlar diğer karakterlerle tamamlanır.  
- *En sık kullanılan*. OLC, uzak bölgeler, çöller veya okyanuslar gibi kesin adreslerin mevcut olmadığı veya belirlenmesinin zor olduğu alanlarda sıklıkla kullanılır. Ayrıca coğrafi konumlandırma, teslimat, acil servisler ve geleneksel adreslerin kullanılmadığı yerlerde kesin konumun gerekli olduğu diğer alanlarla ilgili uygulamalarda ve hizmetlerde yaygın olarak kullanılır.

### Askeri Izgara Referans Sistemi {#military-grid-reference-system}

![Koordinat Arama Android](@site/static/img/search/coordinates_search_MGRS_andr.png)  

**<Translate android="true" ids="navigate_point_mgrs"/>**. Bu, askeri uygulamalarda sıklıkla kullanılan bir koordinat sistemidir. UTM sistemine dayanır ve ek bir kare ızgarası ile tamamlanır. Avustralya'daki bir konum için MGRS formatındaki koordinatlara bir örnek şöyle olabilir: 55HBE1234567890. Bu örnekte, "55H" MGRS bölgesini ve "BE" konumun bulunduğu kareyi temsil eder. "123456" doğuya doğru ofseti ve "7890" o kare içindeki kuzeye doğru ofseti temsil eder. MGRS, yüksek doğruluk ve coğrafi referanslama gerektiren alanlarda yaygın olarak kullanılır. Özellikle adreslerin net veya mevcut olmadığı ortamlar, örneğin askeri operasyonlar veya uzak bölgelerdeki keşif gezileri için kullanışlıdır. MGRS formatı hakkında daha fazla bilgiyi [buradan](https://en.wikipedia.org/wiki/Military_Grid_Reference_System) okuyabilirsiniz.  
- *Giriş kuralları*. Koordinatlar bir MGRS bölgesinden, bir kareden ve doğu ve kuzey ofsetlerini gösteren iki rakamdan oluşur.
- *En sık kullanılan*. MGRS formatı askeri navigasyon ve iletişimde yaygın olarak kullanılır ve açık hava meraklıları ve yürüyüşçüler için de faydalı olabilir.

### İsviçre Izgarası {#swiss-grid}

![Koordinat Arama Android](@site/static/img/search/coordinates_search_Swiss_andr.png)  

**İsviçre koordinat sistemi**. İsviçre Izgarası (CH1903) ve İsviçre Izgarası (CH1903+), İsviçre'de konumlandırma için yaygın olarak kullanılan koordinat sistemleridir. Her iki format da 1903'te tanıtılan ve İsviçre Uluslararası Izgarasının projeksiyonuna dayanan CH1903 sistemine dayanmaktadır. İsviçre Izgarası (CH1903) formatındaki örnek koordinatlar — Doğu: 600000; Kuzey: 200000. İsviçre Izgarası (CH1903+) formatında — Doğu: 600300; Kuzey: 200400. İsviçre Izgarası coğrafi koordinat sistemi hakkında daha fazla bilgiyi [buradan](https://en.wikipedia.org/wiki/Swiss_coordinate_system) okuyabilirsiniz.  
 - *Giriş kuralları*.  
    - CH1903 formatındaki koordinatlar iki bileşenden oluşur: Doğu ve Kuzey.
    - Doğu, Luzern Ekseni (sıfır Doğu) adı verilen bir noktadan metre cinsindendir.
    - Kuzey, ekvatordan metre cinsinden verilir.
    - CH1903+ formatı, CH1903 ile aynı giriş kurallarını kullanır, ancak daha hassas değerlerle.
    - CH1903+, İsviçre'deki tektonik hareketlerdeki değişikliklerin neden olduğu koordinatlardaki kaymaları hesaba katmak için düzeltmeler içerir.
- *En sık kullanılan*. İsviçre Izgarası (CH1903) ve İsviçre Izgarası (CH1903+) formatları İsviçre'de jeodezik ölçümler, kartografi, coğrafi bilgi sistemleri ve inşaat ve mühendislik için kullanılır. Bu formatlar, İsviçre'ye özgü yerel bir koordinat sistemi sağlar.

### Maidenhead Konum Belirleyici Sistemi {#maidenhead-locator-system}

![Koordinat Arama Android](@site/static/img/search/coordinates_search_maidenhead.webp)

**Maidenhead**. Bu, öncelikle amatör radyo operatörleri tarafından kullanılan bir coğrafi kod sistemidir. Coğrafi konumları kısa bir harf ve rakam dizisine kodlar, bu da konumları tanımlamayı ve konum bilgilerini değiştirmeyi kolaylaştırır. Maidenhead formatındaki koordinatlara bir örnek: KN29AS 19CX. İlk harf çifti büyük bir alanı tanımlar, ardından konumun hassasiyetini artıran rakamlar ve ek harf çiftleri gelir. Maidenhead Konum Belirleyici Sistemi hakkında daha fazla bilgiyi [buradan](https://en.wikipedia.org/wiki/Maidenhead_Locator_System) okuyabilirsiniz.  
- *Giriş kuralları*. Koordinatlar, harf ve rakam çiftlerinden oluşur. Daha uzun konum belirleyiciler daha yüksek konumsal doğruluk sağlar.  
- *En sık kullanılan*. Maidenhead Konum Belirleyici Sistemi, amatör radyo operatörleri tarafından istasyon konumu, radyo iletişimi ve yarışmalar için yaygın olarak kullanılır.

Her profil için ayrı ayrı farklı bir koordinat formatı listesi ayarlayabilirsiniz. Bunu yapmak için *Genel ayarlar → [Koordinat formatı](../personal/profiles.md#units--formats)* yolunu izleyin.


## Koordinat Formatını Özelleştir {#customize-coordinate-format}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Koordinat Arama Android](@site/static/img/search/customising_format.webp) ![Koordinat Arama Android](@site/static/img/search/searching_format.webp)

Mevcut profil için mevcut koordinat formatları listesini özelleştirebilirsiniz.  
Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_profile,general_settings_2,coordinates_format"/>*

</TabItem>

<TabItem value="ios" label="iOS">

![Koordinat Arama iOS](@site/static/img/search/customising_format_ios.webp) ![Koordinat Arama iOS](@site/static/img/search/searching_format_ios.webp)

Mevcut profil için mevcut koordinat formatları listesini özelleştirebilirsiniz.  
Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,general_settings_2,units_and_formats,coords_format"/>*

</TabItem>

</Tabs>

Listedeki ilk format **Birincil** formattır. [Harita bağlam menüsünde](../map/map-context-menu.md) ilk sırada gösterilir ve [koordinat widget'larında](../widgets/info-widgets.md#coordinates-widget) varsayılan olarak kullanılır.

Bu ekranda şunları yapabilirsiniz:  
- Birincil koordinat formatını ayarlamak, koordinat formatlarını yeniden sıralamak veya kaldırmak için *Düzenle* düğmesine dokunun. Listede en az bir koordinat formatı kalmalıdır.
- Başka bir koordinat formatı eklemek için + öğesine dokunun. *Format ekle* ekranında, 5.000'den fazla yerel ve ulusal EPSG kodundan oluşan bir veritabanında ülkeye, ada veya kimliğe göre arama yapın. Eklenen her format listenin sonunda görünür.
- Varsayılan koordinat formatları listesini geri yüklemek veya başka bir profilden koordinat formatlarını kopyalamak için ⋮ menüsünü açın. 

Koordinatlara göre arama yaparken, Son kullanılanlar listesinden bir koordinat formatı seçebilir veya tüm mevcut koordinat sistemlerine göz atmak için *Başka bir format seç* öğesine dokunabilirsiniz. Ayrıca koordinat sistemi adı veya EPSG koduyla arama yapabilirsiniz. *Son kullanılanlar* listesi, eklediğiniz son 5 formatı gösterir. EPSG formatları için koordinat alanları *Easting / X* ve *Northing / Y* alanlarıdır.


<!--

## Troubleshooting {#troubleshooting}

https://github.com/osmandapp/OsmAnd/issues/14081  

https://github.com/osmandapp/OsmAnd/issues/16114  

https://github.com/osmandapp/OsmAnd/issues/14081  

-->


## İlgili Makaleler {#related-articles}

- [Tümünü Ara](./search-all.md)
- [Adres Ara](./search-address.md)
- [Koordinat Girişi](../plan-route/coordinate-input.md)
- [Harita Bağlam Menüsü](../map/map-context-menu.md)
- [Bilgilendirici Widget'lar](../widgets/info-widgets.md)
- [Vektör Haritalar](../map/vector-maps.md)