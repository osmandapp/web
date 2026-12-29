---
source-hash: aa2df187c6dd39cf02f3e15f514a0294bb46ae718ca466032c89d18b0501ab53
sidebar_position: 9
title:  Android Auto
ios: false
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

![Android Auto ekranı](@site/static/img/navigation/auto-car/android_auto_overview.png)  

[**Android Auto**](https://www.android.com/auto), Google tarafından geliştirilen ve kullanıcıların Android cihazlarını uyumlu araç multimedya sistemlerine bağlamasına olanak tanıyan bir yazılımdır. *Android Auto*, sürüş sırasında güvenli kullanım için OsmAnd uygulamasının uyarlanmış ve optimize edilmiş bir sürümünü sunarak uygulamanın navigasyon işlevlerine erişimi daha kolay ve güvenli hale getirir.  

**Android Auto** işlevi yalnızca [Google Play Store](https://play.google.com/store/apps/dev?id=8483587772816822023) adresinde bulunan OsmAnd uygulaması kullanıldığında desteklenir.

> **NOT**: *Android Auto, OsmAnd mobil uygulamasının doğrudan bir kopyası değildir. Güvenli sürüş sağlamak için temel navigasyon işlevlerine odaklanan basitleştirilmiş bir arayüze sahiptir. Bazı gelişmiş özellikler platform sınırlamaları nedeniyle desteklenmemektedir.*


### Bağlantı Ekranı {#connection-screen}

![Android Auto](@site/static/img/navigation/auto-car/android_auto_connect_screen.png)  

Cihazınız *Android Auto*'ya bağlıyken, uygulama ekranındaki harita kilitlenir. Bu, navigasyonun yalnızca araç ekranından kontrol edilmesini sağlayarak sürüş sırasında dikkat dağıtıcı unsurları en aza indiren kasıtlı bir güvenlik özelliğidir. Bağlantı ekranıyla ilgili [sıkça sorulan soruları](#common-issues-and-solutions) kontrol edin.


### Açılış Ekranı {#landing-screen}

<table class="image">
    <tr>
        <td><img src={require('@site/static/img/navigation/auto-car/android_auto_landing_screen_1.png').default} alt="AA"/></td>
        <td><img src={require('@site/static/img/navigation/auto-car/android_auto_landing_screen_2.png').default} alt="AA"/></td>
    </tr>
</table>

Uygulamayı açtığınızda, bir kategori listesi görüntülenir. Kolay gezinme için, ekranın sağ üst köşesindeki düğmeye dokunarak gizleyebilirsiniz.  

- Kategori listesini gizlemek için menü düğmesine dokunun.
- Listeye geri dönmek isterseniz, ekranın sağ üst köşesindeki işlev düğmelerinin yanındaki düğmeye dokunun.


### Harita ile Etkileşim {#interaction-with-the-map}

![Android Auto](@site/static/img/navigation/auto-car/android_auto_interaction_2.png)

*Android Auto*, OsmAnd arayüzünü araç multimedya sistemi ekranına uyarlanmış olarak görüntüler. Harita ile etkileşim aşağıdaki düğmelerle sınırlıdır:  

- [OsmAnd menüsü](#destination-points). Bir rota bitiş noktası veya serbest sürüş atamak için mevcut seçeneklerin bir listesini içerir.
- [Ayarlar](#voice-prompts). Bu düğme şunlardan sorumludur: 1. seçilen rotada gezinirken *sesli komutları* açma/kapama erişimi; 2. bir sonraki durak için rota ayrıntılarını (süre ve mesafe) gösterme.
- [Ara](#search). Düğmeye dokunmak, arama işlevlerine erişim sağlayan bir ekran açar.
- [Konumum](../widgets/map-buttons.md#my-position-and-zoom). Haritanın görünür kısmını, mevcut konumunuzun ekranın merkezinde olacak şekilde hareket ettirir.
- [Yakınlaştır](../widgets/map-buttons.md#my-position-and-zoom). Haritanın görünür kısmını yakınlaştırmanıza ve uzaklaştırmanıza olanak tanır. Harita ölçeklendirme için yakınlaştırma jesti kullanılabilir. Baş ünite tarafından desteklenmiyorsa, yakınlaştırma ayarı çift dokunma ve kaydırma jesti ile gerçekleştirilir.
- [Pusula](../widgets/map-buttons.md#compass). Cihazınızın ekranında dört mevcut harita yönlendirme modlarından hangisinin seçildiğini gösterir.


## Gerekli Kurulum Parametreleri {#required-setup-parameters}

### Navigasyonu Başlat {#start-navigation}

![Android Auto](@site/static/img/navigation/auto-car/android_auto_start_navigation.png)

OsmAnd'ın *Android Auto*'da çalışması için Android cihazınızı araç multimedya sisteminize [bağlamanız](#connection-screen) gerekir. Android işletim sistemi 6.0 veya daha yüksek bir sürüme güncellenmelidir.

- Cihazınızı nasıl bağlayacağınızı ve kuracağınızı öğrenmek için [**Android Auto**](https://support.google.com/androidauto/answer/6348029?hl=en) web sitelerini ziyaret edin.  

- Tüm araçlar cihaz bağlantı özelliğini desteklemez. *Android Auto* için [uyumluluk listesini](https://www.android.com/auto/compatibility/#compatibility-vehicles) kontrol edin.  

- *Android Auto*, navigasyon için Profiller listesindeki ilk [OsmAnd Sürüş profili](#profile-first) kullanır. Tercih edilen profili ilk sıraya ayarlayın, *Haritaya Göz At* profili hariç, *Android Auto* tarafından okunmaz. Bunu yapmak için OsmAnd *Menü → Ayarlar → Uygulama profilleri → Profil listesini düzenle* → [**Sürüş**](#profile-first) profilinizi ilk sıraya veya *Haritaya Göz At* profilinden sonra taşıyın.  

- *Android Auto*'nun mobil veri de dahil olmak üzere veri yoğun bir uygulama olduğunu ve sistemin kalitesinin bağlantınızın kalitesine ve İnternet erişim hızınıza bağlı olabileceğini unutmamak önemlidir.

### İlk Profil {#profile-first}

Araç ekranındaki *Android Auto*'da doğrudan bir profil seçemezsiniz.  
Cihazınızda zaten araç tipine karşılık gelen bir profil seçiliyse, örneğin *Sürüş*, *Kamyon*, *Araba*, *Motosiklet*, *Moped*, **uygulama otomatik olarak** Android Auto'ya bağlandığınızda uygun profili etkinleştirecektir. Örneğin, *Kamyon* profiliniz seçiliyse ve cihazınız **Android Auto**'ya bağlanırsa, uygulama bu profili etkinleştirecektir.

Cihazınızda araç tipinize karşılık gelen herhangi bir *Sürüş* profili seçili değilse, OsmAnd otomatik olarak *Sürüş* profiline geçecektir. Bu, temel navigasyon sağlamak ve belirli bir araç tipi için yanlış profil kullanmaktan kaynaklanan olası sorunları önlemek için yapılır.

**Neden önemli:**

1. **Sürüş güvenliği.** Farklı ulaşım türleri, sürüş sırasında farklı bilgiler ve ayarlar gerektirir. Örneğin, kamyon sürücüleri araçlarının yüksekliği, ağırlığı ve genişliği konusunda sınırlı olabilir, bu nedenle *Kamyon* profili onlara uygun kısıtlamalar ve yönergeler sağlar. Bisikletçiler ve motosikletçiler ise kamyonlar için veri olmadan bisiklet yolları ve rotaları hakkında bilgiye ihtiyaç duyarlar.

2. **Fayda ve Verimlilik.** Navigasyon, belirli bir ulaşım modunun ihtiyaçlarını karşılamak üzere özelleştirilmelidir. Bu, kullanıcıların optimum rotaları bulmak için harcadıkları süreyi azaltmalarına ve gereksiz trafik kısıtlamalarından kaçınmalarına olanak tanır.

3. **Hata önleme.** Seçilen ulaşım modu için belirli bir profil olmadığında *Sürüş* profiline geçmek, sürüş sırasında olası hataları ve yanlış anlaşılmaları önleyerek size minimum gerekli ayarlara ve bilgilere sürekli erişim sağlar.  


## Hedef Noktaları {#destination-points}

![Android Auto ekranı](@site/static/img/navigation/auto-car/android_auto_landing_screen_1.png)

Önceden ayarlanmış ve eklenmiş [İlgi Çekici Noktaları (POI'ler)](../map/point-layers-on-map.md#points-of-interest-pois), [Favorileri](../personal/favorites.md) veya [İşaretleyicileri](../personal/markers.md) hedef noktası olarak seçebilirsiniz. Ayrıca rota için kaydedilmiş veya indirilmiş bir [İz](../personal/tracks/manage-tracks.md) seçmek, [Ara'yı](../search/index.md) kullanmak veya rota [Geçmişi'nden](../search/search-history.md) bir hedef seçmek veya *Serbest sürüş* yapmak da mümkündür. Önceki rotanız ve son hedefleriniz de [Android Auto gösterge panelindeki kartlarda](#dashboard-suggestions) bulunur.

1. Haritada belirli bir konumu bitiş noktası olarak istiyorsanız, listeden uygun nokta kategorisini, [POI'ler](#poi-categories), [Favoriler](#favorites) veya [Harita İşaretleyicileri](#map-markers) öğesini seçin.  
  
    - Tüm kategoriler, araç multimedya sisteminiz tarafından sağlanan liste öğelerinden daha fazla öğe içeremez. Bu, *Android Auto*'daki listenin eksik olabileceği ve diğer tüm klasörlerin yalnızca cihazınızdaki OsmAnd uygulamasında mevcut olduğu anlamına gelir.
    - [Son değiştirilen](#folder-last-modified) klasörü, eklenme veya değiştirilme tarihine göre sıralanmış son hedeflerin bir listesini içerir.
    - Diğer tüm klasörlerin listesi en son güncellemeye göre sıralanır, yeni klasörler listenin en üstündedir. Sıralarını manuel olarak değiştirmek mümkün değildir.
    - Klasörlerdeki noktaların listesi, en yakın olandan başlayarak onlara olan mesafeye göre sıralanır. Her noktanın bir adı veya koordinatları, şekilli bir simgesi (varsayılan olarak veya OsmAnd uygulamasında sizin tarafınızdan seçilen renk ve simge seti) ve mevcut konumdan ona olan mesafesi vardır.  

2. Cihazın belleğinde depolanan son hedeflerden birini bulmak için [Geçmiş](#history) kategorisini seçin.  

3. Mevcut arama kategorilerinden bir hedef girmek için [Ara](#search) öğesini seçin.  

4. Belirli bir bitiş noktası olmadan bir yolculuk yapmak için **Serbest sürüş** öğesini seçin. Hesaplanmış bir rota yoksa ve hiçbir kategori seçmezseniz, aracınız 15 saniye boyunca 5 km/saatten hızlı hareket ettikten sonra OsmAnd *Serbest sürüş*'ü otomatik olarak başlatır. Böylece harita, Android Auto'ya yeniden bağlandıktan sonra araç ekranıyla hiç etkileşime girmeden görünür.

:::note
Sürüş sırasında, seçilen noktalar yaklaştığınızda veya geçtiğinizde [duyurulabilir](#voice-prompts). Sesli bildirimleri ayarlamak için ilgili makaledeki [Sesli komutlar](../navigation/guidance/voice-navigation.md) ayarlarına bakın.
:::  


### Geçmiş {#history}

![Android Auto](@site/static/img/navigation/auto-car/android_auto_history.png)  

Geçmiş kategorisinde, bitiş noktaları listesinden bir hedef seçebilirsiniz. En yeni olandan başlayarak en son kullanıma göre sıralanırlar. Bu, sık kullanılan rotalara hızlı erişim için uygun olabilir. Bir hedefi nasıl kullanacağınızı veya sileceğinizi öğrenmek için [Arama Geçmişi](../search/search-history.md) makalesini okuyun.  


### Gösterge Paneli Önerileri {#dashboard-suggestions}

![Android Auto](@site/static/img/navigation/auto-car/android_auto_dashboard_suggestions.webp)

Navigasyon etkin değilken OsmAnd, Android Auto gösterge panelinde en fazla beş öneri kartı gösterir; böylece uygulama menüsünü açmadan bir rotayı başlatabilirsiniz. Kartlar, [Geçmiş ayarlarında](../search/search-history.md#sort-and-filter) *Navigasyon geçmişi* açıkken kullanılabilir.

- **Önceki rota** — ilk karttır. Son rotanızın başlangıç noktasını, ara noktalarını ve hedefini geri yükler.
- **Son hedefler** — [Geçmiş](#history)'ten alınan ve en yeniden en eskiye sıralanan sonraki kartlardır. Her kart hedefin adını, adresini veya türünü ve hedef türünün simgesini gösterir.

![Android Auto](@site/static/img/navigation/auto-car/android_auto_card_countdown.webp)

Bir karttan rota başlatmak için:

1. Bir karta dokunun. OsmAnd tam ekran açılır ve rota önizlemesini gösterir.
2. **Başlat** düğmesi 10'dan geriye sayar ve navigasyon otomatik olarak başlar. Hemen başlamak için **Başlat**'a dokunun.
3. Önizlemeyi navigasyonu başlatmadan kapatmak için **Geri**'ye dokunun. Geri sayım sırasında başka bir ekran veya uygulama açarsanız geri sayım durur ve navigasyon yalnızca **Başlat**'a dokunduğunuzda başlar.

Rota için indirilmemiş haritalar gerekiyorsa OsmAnd *Eksik haritalar* ekranını gösterir ve navigasyonu başlatmaz.

**Not:** Kartlar navigasyon sırasında gizlenir. Bir karta dokunduktan veya kartları kaydırarak kaldırdıktan sonra Android Auto, bunları bir sonraki navigasyonunuz bittiğinde veya araca yeniden bağlandığınızda tekrar gösterir.


### POI Kategorileri {#poi-categories}

<table class="image">
    <tr>
        <td><img src={require('@site/static/img/navigation/auto-car/android_auto_poi_3.png').default} alt="AA"/></td>
        <td><img src={require('@site/static/img/navigation/auto-car/android_auto_poi_2.png').default} alt="AA"/></td>
    </tr>
</table>

POI'ler (İlgi Çekici Noktalar), haritada kullanıcılar için önemli veya ilgi çekici yerleri veya nesneleri tanımlayan bir nokta türüdür. [OsmAnd ayarlarında](../map/point-layers-on-map.md#poi-types) sağlanan özel simgelerle vurgulanır ve gruplara ayrılır.  

*Android Auto*'da bir POI'ye rota oluşturmak için şu adımları izleyin:

1. Mevcut kategoriler listesinden gerekli POI'yi seçin veya [Ara](#search) kullanarak POI'nin adını girin.
2. Bir kategoriye dokunmak, POI'lerin bir listesini içeren aşağıdaki ekranı açar.
3. Listedeki bir öğeye dokunmak navigasyonu açar.
4. OsmAnd rotayı hesaplar ve *Android Auto* ekranında görüntüler. O konuma gitmeye başlamak için **Başlat** düğmesine dokunun.
5. OsmAnd uygulamanızın [ayarlarına](../navigation/guidance/navigation-settings.md) ve aracınıza bağlı olarak, bir hedefe yönlendirmek için [sesli komutlar](#voice-prompts) alabilirsiniz.  


### Favoriler {#favorites}

<table class="image">
    <tr>
        <td><img src={require('@site/static/img/navigation/auto-car/android_auto_favorites_3.png').default} alt="AA"/></td>
        <td><img src={require('@site/static/img/navigation/auto-car/android_auto_favorites_4.png').default} alt="AA"/></td>
    </tr>
</table>  

*Favoriler*, OsmAnd'ın haritada bir tür yer imi (not) oluşturmanıza olanak tanıyan işlevlerinden biridir. *Android Auto* kullanırken Favori ekleyemez veya değiştiremezsiniz, yalnızca mevcut olanları kullanabilirsiniz. [Favoriler](../personal/favorites.md#manage-favorites) listesi OsmAnd uygulamasında *Menü → Yerlerim → Favoriler* altında bulunabilir. Bunları navigasyon için kullanmak istiyorsanız, cihazı araç multimedya sisteminize bağlamadan önce gerekli yerleri favorilere ekleyin.  

*Android Auto*'da favori bir noktaya rota oluşturmak için aşağıdaki adımları izleyin:  

1. Bir klasöre dokunmak, favori klasörlerin bir listesini içeren sonraki ekranı açar.
2. Listedeki bir öğeye dokunmak navigasyonu açar.


### Harita İşaretleyicileri {#map-markers}

![Android Auto](@site/static/img/navigation/auto-car/android_auto_markers_2.png)

Son hedefinizi bir Harita İşaretleyicisi olarak tanımlamak için, cihazınızı sisteme bağlamadan önce OsmAnd uygulamasında gerekli sayıda işaretleyici oluşturmanız gerekir. İşaretleyicilerin *Menü → Harita işaretleyicisi* listesinde mevcut olması gerekir. Bu, [İşaretleyiciler](../personal/markers.md) makalesinde daha ayrıntılı olarak açıklanmıştır.


### İzler {#tracks}

![Android Auto](@site/static/img/navigation/auto-car/android_auto_tracks.png)  

Bir hedefe rota oluşturmak için OsmAnd uygulamasında mevcut bir izi seçebilirsiniz. İz önceden [indirilebilir](../personal/tracks/manage-tracks.md#import), [kaydedilmiş](../plugins/trip-recording.md) olarak kullanılabilir veya [Rota planla](../plan-route/create-route.md) bölümünde oluşturulabilir.  

*Menü → Yerlerim → [İzler](../personal/tracks/manage-tracks.md)* listesindeki izlerden, araç multimedya sistemine bağlanmadan önce gerekli olanı seçin ve rota ya izin başlangıcına kadar oluşturulacak ya da iz boyunca mevcut yönü gösterecektir.

İzler doğrudan araç ekranında *Android Auto*'da da seçilebilir. Oluşturduğunuz klasörlerde düzenlenirler ve yakın zamanda açılan izlere kolay ve hızlı erişim için özel bir klasör olan [Son değiştirilen](#folder-last-modified) bulunur.  


### Ara {#search}

![Android Auto](@site/static/img/navigation/auto-car/android_auto_search.png)

Ara'ya gitmek, son [hedef geçmişi](#history) listesine hızlı erişim sağlar. [Navigasyon menüsü](../navigation/setup/route-navigation.md#navigation-menu) ile benzer şekilde, bir adres, POI'ler veya koordinatlar gibi tüm OsmAnd hedef yöntemleri toplanır. *Önceki rota* öğesi, son rotanızın başlangıç noktasını, ara noktalarını ve hedefini geri yükler. *Navigasyon geçmişi* açıkken gösterilir.

Rota planlaması için haritada gerekli yeri bulmak için mevcut herhangi bir arama kategorisinden Arama aracını kullanabilirsiniz.

- [Adres](../search/search-address.md) - arama alanına adresi yazmaya başlayın.
- [POI](../search/search-poi.md) ve [Özel POI](../search/search-poi.md) - yakındaki benzer adların listesi ayrıca POI'leri veya kategorilerini de gösterecektir.
- [Koordinat araması](../search/search-address#coordinates-search) - haritadaki noktayı bulmak için koordinatları girin.  


### Son Değiştirilen Klasör {#folder-last-modified}

![Android Auto](@site/static/img/navigation/auto-car/android_auto_last_modified.png)  


Favoriler ve İzler kategorilerinde özel bir *Son Değiştirilen* klasörü bulunur. Bu kategorilerdeki liste, mevcut tüm favorilerinizi veya izlerinizi içerdiğinden çok büyük olabileceğinden, bu klasör en son hedeflerinize kolay ve hızlı erişim için gereklidir.


## Navigasyon Özellikleri {#navigation-features}

*Android Auto*'daki OsmAnd uygulamasının aracınızda rahat navigasyon sağlayan temel özelliklerine ek olarak, deneyiminizi geliştiren ve navigasyonu daha kişiselleştirilmiş, konforlu ve verimli hale getiren bir dizi ek özellik bulunmaktadır.  


### Sonraki Dönüş {#next-turn}

![Android Auto](@site/static/img/navigation/auto-car/android_auto_alert_widget.png)

**Sonraki dönüş** widget'ı, [sonraki dönüş manevrasının](../widgets/nav-widgets.md#next-turn) mesafesini ve türünü ve [sokak adını](../widgets/nav-widgets.md#street-name) görüntüler.

### Rota Bilgisi {#route-info}

![Android Auto](@site/static/img/navigation/auto-car/x_button.png)

Rota bilgileri şunlardan oluşur:

- [Tahmini seyahat süresi](../widgets/nav-widgets.md#time-to-destination),
- [Tahmini varış zamanı](../widgets/nav-widgets.md#time-to-destination),
- [Seyahat mesafesi](../widgets/nav-widgets.md#distance-to-destination).

Etkinleştirildiğinde, **[widget ayarı](#eta-next-stop)** (Rota bilgileri) bir sonraki durak ([ara nokta](../navigation/setup/route-navigation.md#intermediate-destinations)) için rota ayrıntılarını gösterecektir.

Rota bilgileri widget'ının yanındaki **X** düğmesine dokunarak navigasyonu durdurun.


### Navigasyon Uyarıları {#navigation-alerts}

![Eksik Uyarı](@site/static/img/navigation/auto-car/missing_alert.png) ![Özel Uyarı](@site/static/img/navigation/auto-car/private_alert.png)

Yardımcı uyarılar, rota normal şekilde oluşturulamıyorsa navigasyonu başlatmadan önce otomatik olarak gösterilir. Bu, rotanın yüklemede takılı kalmasını önler ve devam etme yolunu hızlıca seçmenize olanak tanır.

**Eksik veya güncel olmayan haritalar**

Hedefiniz indirilen harita alanlarının dışında yer alıyorsa, bir mesaj görüntülenir ve aşağıdaki eylemlerden birini seçebilirsiniz:
- **İndirilen haritaları kullan**. Rota, yalnızca cihazınızda zaten depolanan haritalar kullanılarak oluşturulur. (Gerekli harita verisi kullanılamıyorsa rota eksik olabilir.)
- **Telefonda görüntüle**. Harita indirme ekranı akıllı telefonunuzda açılır, gerekli bölgeler indirilebilir. İndirdikten sonra rota hesaplaması otomatik olarak yeniden başlatılır.

Bu uyarı, mobil uygulamadaki gibi doğrudan araç ekranında gösterilir.

**Özel erişim uyarısı**

Hedefiniz özel veya kısıtlı erişimli bir alanda yer alıyorsa, bir uyarı görüntülenir ve şunları seçebilirsiniz:
- **İzin ver**. İzin verilmişse veya erişiminiz varsa özel yollar kullanılarak navigasyon devam eder.
- **İptal et**. Navigasyon isteği reddedilir ve önceki ekran geri yüklenir.


### Ekran Uyarı Widget'ı {#screen-alert-widget}

Bu bilgi widget'ı, **Yaya geçitleri** ve **Hız Sınırı** gibi uyarı türlerini birleştirir.

- Uyarı türleri, **<Translate android="true" ids="driving_region"/>**'a bağlı olarak farklı görünümlere sahiptir ve *<Translate android="true" ids="shared_string_menu,configure_profile,routing_settings_2,screen_alerts"/>* içinde yapılandırılabilir.
- *Android Auto*'da uyarıların görüntülenmesini ayarlamak mümkün değildir, navigasyonu başlatmadan ve cihazınızı araca bağlamadan önce uygulamada widget'ı yapılandırmanız gerekir.
- Uyarı türlerinin ayrıntılı açıklaması için [bu makaleye](../widgets/nav-widgets.md#alert-types) bakın.
- Mevcut profiller için ekran uyarılarını ayarlamak için [Navigasyon ayarları](../navigation/guidance/navigation-settings.md#screen-alerts) makalesine bakın.  


### Hız Göstergesi {#speedometer}

![Android Auto](@site/static/img/navigation/auto-car/speedometer_3_android.png)

**Hız göstergesi** widget'ı, GPS verilerini kullanarak *mevcut hızı* ve [OSM veritabanından](https://wiki.openstreetmap.org/wiki/Key:maxspeed) ve [OsmAnd ayarlarından](../navigation/guidance/voice-navigation.md#speed-limit) *hız sınırını* aracın multimedya sistemi ekranında görüntüleyen entegre bir arayüz öğesidir. Mevcut hızınız yapılandırılmış Hız sınırı toleransına yaklaştığında veya hız sınırını aştığında, widget görünümünü (renkleri) değiştirerek uyarı sağlar. Görünüm değişikliği animasyonlu olabilir.

- **Hız göstergesi widget'ı** [*profil bağımlıdır*](../personal/profiles.md), bu nedenle bir profil için ayarları değiştirirseniz, bunlar başka bir profile uygulanmaz.
- Doğrudan *Android Auto*'da **Hız göstergesi widget'ının** görüntülenmesini özelleştirme seçeneği yoktur, navigasyonu başlatmadan ve cihazınızı araca bağlamadan önce OsmAnd uygulamasında yapılandırmanız gerekir.
- *Hız göstergesi* widget'ını ekrana nasıl ekleyeceğiniz ve yapılandıracağınız hakkında daha fazla bilgi için lütfen [Bilgi widget'ları makalesini](../widgets/info-widgets.md#speedometer) okuyun.


### Harita Görünümü (3D) {#map-appearance-3d}

![Android Auto](@site/static/img/navigation/auto-car/android_auto_map_appearance_3d_2.png)

OsmAnd uygulaması, rotanızı ve navigasyonunuzu görüntülemek için *Android Auto* ekranında 3D harita görünümünü kullanmanıza olanak tanır.

- Bu özelliği etkinleştirmek için [Harita oluşturma Sürüm 2 (OpenGL)](../personal/global-settings.md#map-rendering-engine) öğesini seçmeniz gerekir.
- Ana *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_settings,map_rendering_engine"/>* öğesini doğrudan OsmAnd uygulamasında açın.
- Ayarları yapılandırdıktan sonra, hedefler için kategori listesi kapatıldığında **3D düğmesi** *Android Auto* ekranında görüntülenecektir.
- Bu düğmeye dokunarak 3D / 2D harita modları arasında geçiş yapabilirsiniz.

### Navigasyonu Bitir {#finish-navigation}

![Navigasyonu Bitir](@site/static/img/navigation/auto-car/finish_navigation.png)

Android Auto'da navigasyon tamamlandığında, araç ekranında özel bir Navigasyonu Bitir diyaloğu görünür. Mobil uygulamadaki gibi aynı varış algılama algoritmasını kullanır ve yolculuğunuzu hızlıca sonlandırmanıza veya yakındaki bir park yeri bulmanıza yardımcı olur.

Mevcut seçenekler:
- **Park yeri olarak işaretle**. Mevcut konumunuzu park yeri olarak kaydeder ve haritaya park işareti yerleştirir.
- **Park yeri bul**. Park kategorisi önceden seçilmiş olarak Arama ekranını açar, böylece yakındaki park alanlarını kolayca bulabilirsiniz.
- **Rota yeniden hesapla**. Daha önce durduysanız veya sürüşe devam etmek istiyorsanız orijinal hedefinize yeni bir rota oluşturur.
- **Navigasyonu bitir**. Navigasyonu tamamen sonlandırır ve OsmAnd'ı varsayılan harita görünümüne döndürür.

Android Auto'dan bağlantı kesildiğinde davranış:
- Telefonunuz hedefe 100 m mesafede araç durduğunda bağlantı kesilirse, OsmAnd navigasyonu otomatik olarak durdurur, varsayılan profile geri döner ve telefon ekranında varış bildirimi görünmez.
- Bağlantı kesilmesi hareketsiz dururken veya 1 m/s'den yavaş hareket ederken olursa (örneğin benzin istasyonunda), OsmAnd navigasyonu geçici olarak duraklatır. Cihaz Android Auto'ya yeniden bağlandığında otomatik olarak devam eder.

Bu güncelleme ayrıca Android Auto oturumlarının artık doğru şekilde kapandığından emin olur, gereksiz pil kullanımı önler ve navigasyon sona erdiğinde "devam eden gezi" bildirimlerini durdurur.

### Sesli Kontrol {#voice-control}

OsmAnd'ı *Android Auto* ekranında Google Assistant veya Gemini ile sesle kontrol edebilirsiniz. Sesli eylemler hem çevrimiçi hem de çevrimdışı çalışır.

Navigasyon eylemleri:

- *Navigasyonu bitir* — mevcut rotayı durdurur.
- *Sesli yönlendirmeyi sessize al veya sesini aç* — [sesli komutları](#voice-prompts) kapatır veya açar. *Android Auto* ayarlarındaki *Sesli komutlar* anahtarı buna göre değişir.
- *Paralı yollardan, otoyollardan veya feribotlardan kaçın ya da izin ver* — navigasyon için kullanılan profilin ilgili rota parametresini değiştirir ve rota yeniden hesaplanır.
- *Konumuma dön* — haritayı mevcut konumunuza ortalar.
- *Geri git* — önceki ekrana döner.

Rota bilgisi. Yanıt, *Android Auto* ekranında bir mesaj olarak görünür:

- *Varış zamanı* — tahmini varış zamanı.
- *Hedefe uzaklık* — kalan mesafe.
- *Sonraki dönüşe kalan süre veya mesafe* — sonraki dönüşün ne kadar yakın olduğu.
- *Sonraki dönüş* — bir sonraki manevranın açıklaması.
- *Hedef* — hedef noktasının adı veya koordinatları.
- *Mevcut yol* — bulunduğunuz yolun adı.

Rota hesaplanmamışsa OsmAnd, rotanın hesaplanmadığını belirten bir mesaj gösterir. Trafik, uydu görünümü veya yol olaylarını bildirme gibi OsmAnd'da bulunmayan özellikler için yapılan istekler, eylemin desteklenmediğini belirten bir mesaj gösterir.


## Ayarlar {#settings}

### Sesli Komutlar {#voice-prompts}

![Android Auto](@site/static/img/navigation/auto-car/android_auto_voice_prompt.png)

Sesli komutlar, *Android Auto* için navigasyon yaparken OsmAnd'ın en kullanışlı özelliklerinden biridir, size gerçek zamanlı rehberlik sağlar ve sürücünün yola odaklanmasını sağlar. Sesli komutlar, dönüşler, yönler ve diğer navigasyon talimatları hakkında net talimatlar sağlayarak navigasyon sisteminin daha güvenli ve daha rahat kullanılmasını sağlar.  

Seçilen profile göre [sesli komutları](../navigation/guidance/voice-navigation.md) yapılandırmak için, cihazınızdaki OsmAnd uygulamasında bir rota başlatmadan önce bunu yapmanız gerekir. *Android Auto*'da, tüm seçilen sesli komutları aynı anda kapatma veya açma ayarı mevcuttur (*Ayarlar düğmesi → Sesli komutlar (açık/kapalı)*).  


### ETA Sonraki Durak {#eta-next-stop}

![Android Auto](@site/static/img/navigation/auto-car/android_auto_voice_prompt.png)

OsmAnd uygulamasında, navigasyon rotası için bir veya daha fazla [ara nokta](../navigation/setup/route-navigation.md#intermediate-destinations) seçebilirsiniz.

Bir ara nokta (sonraki durak) için [**Rota bilgisi**](#next-turn) öğesini etkinleştirmek veya devre dışı bırakmak için *Android Auto (OsmAnd)→ Ayarlar düğmesi → Sonraki durak için rota ayrıntılarını göster → Açık/Kapalı* öğesine gidin. Bu seçenek, [*Rota bilgisi* widget'ında](#route-info) bir sonraki durağa olan süreyi ve mesafeyi görüntüler.


### Harita Modu {#map-mode}

<table class="image">
    <tr>
        <td><img src={require('@site/static/img/navigation/auto-car/android_auto_map_mode.webp').default} alt="AA"/></td>
        <td><img src={require('@site/static/img/navigation/auto-car/android_auto_map_mode_2.webp').default} alt="AA"/></td>
    </tr>
</table>

*Android Auto* ve OsmAnd, haritayı aydınlatma koşullarına uyacak şekilde ayarlama yeteneği sunar. *Gündüz harita modunda*, renk şeması parlak ve kontrastlı kalır, bu da parlak güneş ışığında bile okunmasını kolaylaştırır. *Gece modunda*, haritalar kararır, bu da sürücünün karanlıkta daha iyi gezinmesine yardımcı olur.  

*Android Auto*'daki OsmAnd'ın, cihazınızdaki OsmAnd uygulamasındaki [harita modu](../map/vector-maps.md#map-mode) seçeneklerinden ayrı, kendi harita modu ayarı vardır. Değiştirmek için *Android Auto (OsmAnd) → Ayarlar düğmesi → Harita modu* öğesine gidin ve bir seçenek belirleyin. Seçilen mod hemen uygulanır ve ekran Ayarlar listesine döner.

- Aracınızdan gelen sinyallerden bağımsız olarak harita görüntüsünü değiştirmeden tutmak için *Gündüz* veya *Gece* seçeneğini seçin.
- Harita görüntüleme modunun aracınızdan gelen sinyallere göre otomatik olarak değişmesini istiyorsanız, *Otomatik* (varsayılan) seçeneğini seçin.  
 

### Harita Büyüteci {#map-magnifier}

![Android Auto Harita Büyüteci](@site/static/img/navigation/auto-car/android_auto_map_magnifier.webp)

*Harita büyüteci*, *Android Auto* ekranındaki haritanın büyütme oranını değiştirir. Değiştirmek için *Android Auto (OsmAnd) → Ayarlar düğmesi → Harita büyüteci* öğesine gidin, bir değer seçin ve *Uygula*'ya dokunun. Navigasyon sırasında seçilen değer hemen uygulanır ve ayarlar listesi yeniden açılır. Geçerli değer, ayarlar listesinde *Harita büyüteci* altında gösterilir.  

Değeri *Android Auto*'da değiştirene kadar harita, cihazınızdaki OsmAnd uygulamasında ayarlanan *Harita büyüteci* değerini kullanır. Araç ekranında bir değer uyguladıktan sonra bu değer ayrı olarak kaydedilir ve cihazınızdaki değişiklikler onu etkilemez.

Büyütmenin harita görünümünü nasıl etkilediğini öğrenmek için [Harita büyüteci](../map/vector-maps.md#map-magnifier) bölümüne bakın.


### Bölünmüş Ekran {#split-screen}

![Android Auto ekranı](@site/static/img/navigation/auto-car/android_auto_map_split_screen.png)

OsmAnd uygulaması, araç multimedya sistemi ekranında müzik, mesaj veya diğer bildirim uygulamalarıyla eş zamanlı olarak *Android Auto*'da açılabilir ve navigasyon için kullanılabilir. Bölünmüş ekran görüntüsünü *Android Auto*'ya bağlı bir telefonda veya araç sisteminizdeki ekranda ayarlama.  

1. Ana ekrandan Uygulamalar'a dokunun.
2. Ayarlar'a dokunun.
3. Çoklu pencereyi bulun ve anahtarı seçin.
4. Ana ekrana geri dönün.  


Android Auto ayarlarında, görev çubuğunun konumunu ve ana ekranın düzenini değiştirebilirsiniz:

- **Görev çubuğu konumu:**  
  *Android Auto ayarları → Uygulamalar için hızlı kontrolleri göster* öğesine gidin ve anahtarı kapatın. Bu, görev çubuğunu alttan ekranın yanına taşıyacaktır.

- **Ana ekran düzeni:**  
  Düzeni sürücü koltuğu konumuna göre ayarlamak için *Android Auto ayarları → Düzeni değiştir → Sürücü koltuğu konumunu değiştir* öğesine gidin.


## Sık Karşılaşılan Sorunlar ve Çözümler {#common-issues-and-solutions}

1. [Harita yönlendirme sorunu.](../troubleshooting/android_auto.md#map-orientation-issue)
2. [Ses kontrol sorunu.](../troubleshooting/android_auto.md#volume-control-issue)
3. [Konum gecikmeleri (ANR çökmeleri).](../troubleshooting/android_auto.md#location-delays-anr-crashes)
4. Bağlantı ekranıyla ilgili sıkça sorulan sorular:
    - *Android Auto'ya bağlıyken uygulamayı telefonumdan neden kontrol edemiyorum?*  
        Güvenlik nedenleriyle, Android Auto'ya bağlıyken telefonunuzdaki OsmAnd uygulama ekranı kilitlenir. Uygulama ile yalnızca araç ekranı aracılığıyla etkileşim kurabilirsiniz.
    - *Kilitli ekranı devre dışı bırakıp uygulamayı telefonumda kullanabilir miyim?*  
        Hayır, Android Auto, sürüş sırasında dikkat dağıtıcı unsurları önlemek için bu kısıtlamayı uygular.
    - *Telefonum ve araç ekranım bağlantısı kesilmiş gibi görünüyorsa ne yapmalıyım?*  
        Cihazınızın USB veya Bluetooth aracılığıyla düzgün şekilde bağlandığından emin olun.  
        Bağlantı kararsızsa aracınızın bilgi-eğlence sistemini ve OsmAnd uygulamasını yeniden başlatın.