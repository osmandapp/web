---
source-hash: 9222bd050783de887a3c54574c65c18c918bea05967439b94cda061fbe46e658
sidebar_position: 10
title:  CarPlay
android: false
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

Araç kullanırken telefonunuzu veya tabletinizi aynı anda kullanmak, güvenlik nedenleriyle genellikle yasa dışıdır. [***CarPlay***](https://www.apple.com/ios/carplay/), sürüş sırasında güvenli kullanım için OsmAnd uygulamasının uyarlanmış ve optimize edilmiş bir sürümünü sağlayan, uygulamanın navigasyon işlevlerine erişimi daha kolay ve güvenli hâle getiren bir yazılımdır.

Araç ekranınızda *CarPlay* kullanmak için şu adımları izleyin:

1. *CarPlay* tüm ülkelerde mevcut değildir. [Ülkenizde veya bölgenizde](https://www.apple.com/uk/ios/feature-availability/#applecarplay-applecarplay) desteklendiğinden ve *CarPlay*'in [araç modelinizde](https://www.apple.com/ios/carplay/available-models/) desteklendiğinden emin olun.
2. Cihazınızı bir USB bağlantı noktası kullanarak veya Wi-Fi ya da Bluetooth ile kablosuz olarak araç multimedya sisteminize [bağlayın](https://support.apple.com/en-gb/HT203412). İlk kez bağlanırken, cihazınızda *CarPlay* kullanmak için izin vermeniz gerekebilir.
3. Bağlandıktan sonra, *CarPlay arayüzü* tüm mevcut uygulamalarla birlikte araç ekranınızda otomatik olarak görünecektir. *CarPlay ana ekranı* görünmezse, araç ekranındaki *CarPlay logosunu* seçin.  

### CarPlay Arayüzü {#carplay-interface}

*CarPlay*, OsmAnd mobil uygulamasının **doğrudan bir kopyası değildir**. Güvenli sürüşü sağlamak için temel navigasyon işlevlerine odaklanan basitleştirilmiş bir arayüze sahiptir. Bazı gelişmiş özellikler platform sınırlamaları nedeniyle desteklenmemektedir.

*CarPlay*'deki düğme ve navigasyon widget'ının konumu, CarPlay durum çubuğunun tarafıyla eşleşir. Bu, arabanızın ana ünitesindeki **Sürücü Konumu** (sol el veya sağ el) ayarına bağlıdır, CarPlay veya OsmAnd uygulamasındaki herhangi bir ayara değil.

### Bağlantı Ekranı {#connection-screen}

![CarPlay](@site/static/img/navigation/auto-car/car_play_connect_screen.png)

Cihazınız *CarPlay*'e bağlıyken, uygulama ekranındaki harita kilitlenir. Bu, navigasyonun yalnızca araç ekranından kontrol edilmesini sağlayarak sürüş sırasında dikkat dağıtıcı unsurları en aza indiren kasıtlı bir güvenlik özelliğidir. Bağlantı ekranıyla ilgili [sıkça sorulan soruları](#common-issues-and-solutions) kontrol edin.


### Harita ile Etkileşim {#interaction-with-the-map}

![CarPlay ekranı](@site/static/img/navigation/auto-car/car-play-Interaction(1).png)

*CarPlay*, OsmAnd arayüzünü araç multimedya sistemi ekranına uyarlanmış şekilde görüntüler. Harita ile etkileşim şunlarla sınırlıdır:  

- [Konumum](../widgets/map-buttons.md#my-position-and-zoom). Haritanın görünür kısmını, mevcut konumunuzun ekranın ortasında olacak şekilde hareket ettirir.
- [Yakınlaştır](../widgets/map-buttons.md#my-position-and-zoom). Haritanın görünür kısmını yakınlaştırmanıza ve uzaklaştırmanıza olanak tanır.

Uzun sürüşlerde haritanın akıcı ve duyarlı kalması için OsmAnd, *CarPlay*'de harita kare hızını otomatik olarak 20 FPS ile (30 Hz yenileme hızına sahip araç ekranlarında 15 FPS ile) sınırlar. Bu, [Çok İşlevli Gösterge Paneli](#multifunction-dashboard) için de geçerlidir.


## Gerekli Kurulum Parametreleri {#required-setup-parameters}

![CarPlay ekranı](@site/static/img/navigation/auto-car/car-play-select-point-1.png)

- Öncelikle, *CarPlay*'e bağlanırken kullanılacak profili seçmeniz ve yapılandırmanız gerekir. Bir profili nasıl yapılandıracağınızı [Profiller (Ayarlar)](../personal/profiles) makalesinde okuyabilirsiniz.  
    - *CarPlay* kullanmak için uygun bir profil *Sürüş* olabilir ve rota türü [Araç rotası](../navigation/routing/car-based-routing.md) olabilir.
    - OsmAnd, *CarPlay*'e bağlanmak için mevcut profiller listesine hızlı erişim için ayrı bir [CarPlay Profili](#carplay-profile) öğesine sahiptir.
- OsmAnd'ın çalışması için [iOS cihazınızı](#overview) araç multimedya sistemine bağlamanız gerekir. Cihazınızı nasıl bağlayacağınız ve kuracağınız hakkında daha fazla bilgi edinmek için [**CarPlay**](https://support.apple.com/en-us/HT205634) web sitesini ziyaret edebilirsiniz.
- Bağlandıktan sonra, bir hedef belirleyebilir ve *CarPlay*'de OsmAnd navigasyonunu başlatabilirsiniz.  

:::note
*CarPlay*'de OsmAnd kullanmak için İnternet bağlantısına ihtiyacınız olabilir. Cihazınızın İnternet erişimi sınırlıysa, [*rotaları önceden yükleyebilir veya oluşturabilir*](../personal/tracks/manage-tracks.md) ve bunları İnternet olmadan kullanabilirsiniz.
:::


### Navigasyonu Başlat {#start-navigation}

![CarPlay ekranı](@site/static/img/navigation/auto-car/car-play-start(1).png)  

1. Bir rota oluşturmak için, *CarPlay ekranında* veya [OsmAnd uygulamasında](../navigation/setup/route-navigation.md) [rota bitiş noktasını](#select-a-route-endpoint) seçmeniz gerekir.
2. Yol üzerindeki sorunlar hakkında yol tariflerini veya mesajları dinlemek için [sesli komutları](#voice-prompts) kullanabilirsiniz.  
3. Bir konum seçtikten sonra, rotayı takip etmek için **Başlat**'a basın.
4. Siz sürerken, araç ekranı mevcut konumunuzla ilgili OsmAnd bilgilerini haritada, sürüş talimatlarını, bir sonraki dönüşe olan mesafeyi, çizgileri, varış süresini ve hedefinize olan mesafeyi gösterecektir.
    ![CarPlay ekranı](@site/static/img/navigation/auto-car/car_play_navmode.png)  
5. Rotanızı değiştirmek veya farklı bir konum seçmek isterseniz, ekrandaki uygun düğmeye basabilirsiniz.
6. Rotanızı tamamladıktan sonra, cihazı araç multimedya sisteminizden ayırarak *CarPlay*'i devre dışı bırakabilirsiniz.

:::note
**Rota bitiş noktası** seçimi için tüm kategoriler, *[Geçmiş](#history), [İÇN'ler](#poi-categories), [İşaretleyiciler](#map-markers), [Ara](#search), [Favoriler](#favorites) ve [İzler](#tracks)*, araç multimedya sisteminizin sağladığından daha fazla liste öğesi içeremez. Genellikle, çoğu araçta listeler dinamik olarak 12 veya 24 öğeyle sınırlıdır. Bu, *CarPlay*'deki listenin tam olmayabileceği anlamına gelir. Toplam öğe sayısı ve görüntülenen gerçek öğe sayısı klasör adının altında belirtilir.
:::  


### CarPlay Profili {#carplay-profile}

*<Translate ios="true" ids="shared_string_menu,shared_string_settings,carplay_profile"/>*  
![Genel Ayarlar Varsayılan profil Android](@site/static/img/personal/profiles/CarPlay_ios.png)

**CarPlay profili**, OsmAnd uygulamasında aracınızın ses ve video sistemini, bu verilerin telefonunuzda daha fazla görüntülenmesi için rahatça kullanmak üzere özel bir profildir.  

Bu profil, cihazınız *CarPlay*'e bağlı olduğu sürece kullanılır. *OsmAnd ayarları* menüsünde *CarPlay profili* alanına dokunun ve [kullanım için etkinleştirilmiş profiller](../personal/profiles.md) listesinden *CarPlay*'in etkinleştirileceği profili seçin.  

*CarPlay*'de doğrudan araç ekranından bir profil seçemezsiniz. Öncelikle cihazınızda gerekli profili seçmeli ve *CarPlay profilini* ona eklemelisiniz. *Sürüş*, *Kamyon*, *Araba*, *Motosiklet* veya *Moped* gibi araç tipine uygun bir profil seçmelisiniz. **Uygulama, bir araca bağlandığında** *CarPlay profilini* otomatik olarak etkinleştirecektir.

**Araç tipinize uygun profili seçmek neden önemlidir?**

- **Sürüş güvenliği.** Farklı ulaşım türleri, sürüş sırasında farklı bilgiler ve ayarlar gerektirir. Örneğin, kamyon şoförleri araçlarının yüksekliği, ağırlığı ve genişliği konusunda sınırlı olabilir, bu nedenle *Kamyon* profili onlara uygun kısıtlamalar ve yönergeler sağlar. Bisikletçiler ve motosikletçiler ise kamyonlar için veri olmadan bisiklet yolları ve rotaları hakkında bilgiye ihtiyaç duyarlar.
- **Kullanışlılık ve Verimlilik.** Navigasyon, belirli bir ulaşım modunun ihtiyaçlarını karşılamak üzere özelleştirilmelidir. Bu, kullanıcıların optimum rotaları bulmak için harcadıkları süreyi azaltmalarına ve gereksiz trafik kısıtlamalarından kaçınmalarına olanak tanır.


## Rota Bitiş Noktası Seçin {#select-a-route-endpoint}

Önceden ayarlanmış ve eklenmiş [İÇN'leri](../map/point-layers-on-map.md#points-of-interest-pois), veya [Favorileri](../personal/favorites.md), veya [İşaretleyicileri](../personal/markers.md) hedef noktası olarak seçebilirsiniz. Ayrıca rota için kaydedilmiş veya indirilmiş bir [İz](../personal/tracks/index.md) seçmek, [Ara](../search/index.md) özelliğini kullanmak veya rota [Geçmişi'nden](../search/search-history.md) bir hedef seçmek de mümkündür.

1. Haritada belirli bir konumu bitiş noktası olarak istiyorsanız, listeden uygun nokta kategorisini, [İÇN'ler](#poi-categories), [Favoriler](#favorites), veya [Harita İşaretleyicileri](#map-markers) seçin.  
  
    - Tüm kategoriler, araç multimedya sisteminizin sağladığından daha fazla liste öğesi içeremez. Bu, *CarPlay*'deki listenin eksik olabileceği ve diğer tüm klasörlerin yalnızca cihazınızdaki OsmAnd uygulamasında mevcut olduğu anlamına gelir.
    - [Son Değiştirilen](#folder-last-modified) klasörü, eklenme veya değiştirilme tarihine göre sıralanmış son hedeflerin bir listesini içerir.
    - Diğer tüm klasörlerin listesi en son güncellemeye göre sıralanır, yeni klasörler listenin en üstündedir. Sıralamalarını manuel olarak değiştirmek mümkün değildir.
    - Klasörlerdeki noktaların listesi, en yakın olandan başlayarak onlara olan mesafeye göre sıralanır. Her noktanın bir adı veya koordinatları, şekilli bir simgesi (varsayılan olarak veya OsmAnd uygulamasında sizin tarafınızdan seçilen renk ve simge) ve mevcut konum noktasından ona olan mesafesi vardır.
2. Cihazın hafızasında depolanan son hedeflerden birini bulmak için [Geçmiş](#history) kategorisini seçin.
3. Mevcut arama kategorilerinden bir hedef girmek için [Ara](#search) seçeneğini seçin.

:::note
Sürüş sırasında, seçilen noktalar yaklaştığınızda veya geçtiğinizde [duyurulabilir](#voice-prompts). Sesli bildirimleri ayarlamak için uygun makaledeki [Sesli komutlar](../navigation/guidance/voice-navigation.md) ayarlarına bakın.
:::


### Geçmiş {#history}

![CarPlay ekranı](@site/static/img/navigation/auto-car/car_play_history.png)  

**Geçmiş kategorisinde**, bitiş noktaları listesinden bir hedef seçebilirsiniz.

- En yeni olanlardan başlayarak en son kullanıma göre sıralanırlar.
- Bu, sık kullanılan rotalara hızlı erişim için uygun olabilir.
- Bir hedefi nasıl kullanacağınızı veya sileceğinizi öğrenmek için [Arama Geçmişi](../search/search-history.md) makalesini okuyun.


### İÇN Kategorileri {#poi-categories}

<table class="image">
    <tr>
        <td><img src={require('@site/static/img/navigation/auto-car/car_play_poi_1.png').default} alt="CP"/></td>
        <td><img src={require('@site/static/img/navigation/auto-car/car_play_poi.png').default} alt="CP"/></td>
    </tr>
</table>

*İÇN'ler (İlgi Çekici Noktalar)*, harita üzerinde kullanıcılar için önemli veya ilgi çekici yerleri veya nesneleri tanımlayan bir nokta türüdür. [OsmAnd ayarlarında](../map/point-layers-on-map.md#poi-types) sağlanan özel simgelerle vurgulanır ve gruplara ayrılır.  

*CarPlay*'de bir *İÇN*'ye rota oluşturmak için şu adımları izleyin:

1. Mevcut kategoriler listesinden gerekli *İÇN*'yi seçin veya [Ara](#search) özelliğini kullanarak İÇN'nin adını girin.
2. OsmAnd rotayı hesaplar ve *CarPlay ekranında* görüntüler. O konuma gitmeye başlamak için **Başlat** düğmesine dokunun.
3. OsmAnd uygulama ayarlarınıza ve aracınıza bağlı olarak, hedefinize yönlendirmek için [sesli komutlar](#voice-prompts) alabilirsiniz.
4. Konuma vardığınızda, uygulama *İÇN*'ye ulaştığınızı bildirecektir.


### Favoriler {#favorites}

![CarPlay ekranı](@site/static/img/navigation/auto-car/car-play-favorites.webp)  

**Favoriler**, OsmAnd'ın harita üzerinde bir tür not almanızı sağlayan özelliklerinden biridir.

- **CarPlay** kullanırken, *Favorileri* ekleyemez veya değiştiremezsiniz, yalnızca mevcut olanları kullanabilirsiniz.
- [Favoriler](../personal/favorites.md#manage-favorites) listesi OsmAnd uygulamasında *Menü → Yerlerim → Favoriler* bölümünde bulunabilir.
- Bunları navigasyon için kullanmak istiyorsanız, cihazı araç multimedya sisteminize bağlamadan önce ihtiyacınız olan her şeyi yapılandırın.  

*CarPlay*'deki *Favoriler* listesi, ayarlanmışsa [<Translate ios="true" ids="favorite_home_category"/>](../personal/favorites.md#special-favorites-personal) noktasıyla başlar. Tek adımda eve bir rota oluşturmak için ona dokunun. Altında [<Translate ios="true" ids="sort_last_modified"/>](#folder-last-modified) klasörü, *<Translate ios="true" ids="personal_category_name"/>* klasörü ve ardından alfabetik sırayla diğer tüm klasörler bulunur.


### Harita İşaretleyicileri {#map-markers}

![CarPlay ekranı](@site/static/img/navigation/auto-car/car-play-markers(1).png)  

- Son hedefinizi bir *Harita işaretleyicisi* olarak tanımlamak için, cihazı araç multimedya sistemine bağlamadan önce OsmAnd uygulamasında gerekli sayıda işaretleyici oluşturmanız gerekir.
- *İşaretleyicilerin* *Menü → Harita işaretleyicisi* listesinde mevcut olması gerekir.
- Bu, [İşaretleyiciler](../personal/markers.md) makalesinde daha ayrıntılı olarak açıklanmıştır.  


### İzler {#tracks}

![CarPlay ekranı](@site/static/img/navigation/auto-car/car-play-tracks(1).png)  

Bir hedefe rota oluşturmak için, OsmAnd uygulamasında mevcut bir izi seçebilirsiniz. İz önceden [indirilebilir](../personal/tracks/manage-tracks.md#import), [kaydedilmiş](../plugins/trip-recording.md) olarak kullanılabilir veya [Rota planla](../plan-route/create-route.md) bölümünde oluşturulabilir.  

*Menü → Yerlerim → [İzler](../personal/tracks/manage-tracks.md)* bölümündeki izler listesinden, araç multimedya sistemine bağlanmadan önce gerekli olanı seçin ve rota ya iz başlangıcına kadar oluşturulacak ya da iz boyunca mevcut yönü gösterecektir.  

İzler doğrudan *CarPlay*'deki araç ekranında da seçilebilir. Oluşturduğunuz klasörlerde düzenlenirler ve yakın zamanda açılan izlere kolay ve hızlı erişim için özel bir klasör olan [Son Değiştirilen](#folder-last-modified) bulunur.


### Ara {#search}

![CarPlay ekranı](@site/static/img/navigation/auto-car/car-play-search(1).png)  

**Ara**'ya gitmek, son [hedef geçmişi](#history) listesine hızlı erişim sağlar. Benzer şekilde, adres, İÇN'ler veya koordinatlar gibi tüm OsmAnd hedef yöntemlerinin toplandığı [Navigasyon menüsü](../navigation/setup/route-navigation.md#navigation-menu) ile de aynıdır.  

Rota planlaması için harita üzerinde gerekli yeri bulmak için *Arama aracını* mevcut herhangi bir arama kategorisinden kullanabilirsiniz.

- [Adres](../search/search-address.md). Arama alanına adresi yazmaya başlayın.
- [İÇN](../search/search-poi.md) ve [Özel İÇN](../search/search-poi.md). Yakındaki benzer adların listesi İÇN'leri veya kategorilerini de gösterecektir.
- [Koordinat araması](../search/search-address#coordinates-search). Harita üzerindeki noktayı bulmak için koordinatları girin.

:::note
*CarPlay*'de bir sokak adı arayarak ve arama kutusunda seçerek belirli bir binayı seçebilirsiniz. Sonuç listesinin 25 öğeyle sınırlı olduğunu unutmayın. Bu nedenle beklediğiniz bina eksikse, bina numarasını yazmanız gerekir.
:::


### Adres Arama Öncelikleri {#address-search-priorities}

CarPlay arama özelliği, **adres ararken** sokaklara ve bina numaralarına öncelik verir.

- Bir adres aradığınızda sokaklar ve bina numaraları ilk olarak görüntülenir. Bu, ilgili adres bilgilerinin yollar veya istasyonlar gibi diğer konumlardan önce görüntülenmesini sağlar.
- Bir şehir aradığınızda, şehirdeki sokaklar ilk olarak görüntülenir, ardından bu sokaklardaki bina numaraları gelir.


### Son Değiştirilen Klasör {#folder-last-modified}

![CarPlay ekranı](@site/static/img/navigation/auto-car/car_play_last_modified.png)

*Favoriler* ve *İzler* kategorilerinde özel bir **Son Değiştirilen** klasörü bulunur. Bu kategorilerdeki liste, mevcut tüm favorilerinizi veya izlerinizi içerdiğinden çok büyük olabileceğinden, bu klasör en son hedeflerinize kolay ve hızlı erişim için gereklidir.


## Ek Özellikler {#additional-features}

*CarPlay*'deki OsmAnd uygulamasının aracınızda rahat navigasyon sağlayan temel özelliklerine ek olarak, deneyiminizi geliştiren ve navigasyonu daha kişiselleştirilmiş, konforlu ve verimli hale getiren bir dizi ek özellik bulunmaktadır.  


### Sesli Komutlar {#voice-prompts}

*CarPlay* için sesli rehberlik, OsmAnd'ın en kullanışlı navigasyon özelliklerinden biridir, gerçek zamanlı rehberlik sağlar ve sürücünün yola odaklanmasını sağlar. Sesli komutlar, dönüşleri, yönleri ve diğer navigasyon talimatlarını açıkça belirtir, navigasyon sisteminin daha güvenli ve konforlu kullanılmasını sağlar.  

Sesli komutlar çalındığında OsmAnd, arka plan sesini türüne göre ayarlar. *<Translate ios="true" ids="pause_spoken_audio"/>* etkinleştirildiğinde podcast'ler ve sesli kitaplar gibi konuşma içeren ses içerikleri, navigasyon talimatları sırasında otomatik olarak duraklatılırken müzik çalma sesi kısık olarak devam eder. *<Translate ios="true" ids="pause_spoken_audio"/>* devre dışı bırakıldığında hem konuşma sesi hem de müzik azaltılmış ses seviyesinde çalmaya devam eder.  

Sesli komutları seçilen profile göre yapılandırmak için, cihazınızdaki OsmAnd uygulamasında bir rota başlatmadan önce bunu yapmanız gerekir. *CarPlay* için önerilen ayarları görmek için [Sesli komutlar / Bildirimler](../navigation/guidance/voice-navigation.md#voice-settings) makalesine gidin. Örneğin, Konuşma sesini duraklat seçeneğini etkinleştirmek için şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,routing_settings_2,voice_announces,pause_spoken_audio"/>*


### Navigasyon Uyarıları {#navigation-alerts}

![Eksik Uyarı](@site/static/img/navigation/auto-car/missing_alert_carplay.webp) ![Özel Uyarı](@site/static/img/navigation/auto-car/private_alert_carplay.webp)

Navigasyona başlamadan önce ek işlem gerektiğinde yardımcı uyarılar otomatik olarak gösterilir. Bu uyarılar, navigasyon başlamadan önce yönlendirme sorunlarını çözmenize yardımcı olur.

**Eksik veya güncel olmayan haritalar**

Rotayı hesaplamak için gereken çevrimdışı haritalardan bazıları eksik veya güncel değilse bir uyarı görüntülenir. Aşağıdaki seçeneklerden birini seçebilirsiniz:
- **İndirilen haritaları kullan**. Cihazınızda şu anda bulunan haritaları kullanarak rotayı hesaplayın.
- **Telefonda görüntüle**. Gerekli haritaları indirmek veya güncellemek için iPhone'unuzda harita indirme ekranını açın. Haritalar indirildikten sonra navigasyona yeniden başlayabilirsiniz.
- **İptal**. Navigasyonu başlatmadan uyarıyı kapatın.

**Özel erişim uyarısı**

Hedefinize ulaşmak için rotanın özel bir yol kullanmasını gerektiriyorsa bir uyarı görüntülenir: *Hedefinize ulaşmak için özel bir yol kullanılmasına izin verilsin mi?* Seçenekleriniz:
- **İzin ver**. Özel yolu kullanarak rotaya devam edin.
- **İptal**. Uyarıyı kapatın ve önceki ekrana dönün; burada hedefi değiştirebilir veya başka bir işlem yapabilirsiniz.


### Ekran Uyarısı Widget'ı {#screen-alert-widget}

![CarPlay ekranı](@site/static/img/navigation/auto-car/car-play-screen-alert(1).png)  

Bu bilgi widget'ı **Yaya Geçitleri** ve **Hız Sınırı** gibi uyarı türlerini birleştirir.

- Uyarı türlerinin farklı görünümleri vardır, bu görünüm **<Translate android="true" ids="driving_region"/>**'a bağlıdır ve *<Translate android="true" ids="shared_string_menu,configure_profile,routing_settings_2,screen_alerts"/>* bölümünde yapılandırılabilir.
- *CarPlay*'de uyarıların görüntülenmesini ayarlamak mümkün değildir, navigasyonu başlatmadan ve cihazınızı araca bağlamadan önce uygulamada widget'ı yapılandırmanız gerekir.
- Uyarı türlerinin ayrıntılı açıklaması için [bu makaleye](../widgets/nav-widgets.md#alert-types) bakın.
- Mevcut profiller için ekran uyarılarını ayarlamak için [Navigasyon ayarları](../navigation/guidance/navigation-settings.md#screen-alerts) makalesine bakın.


### Hız Göstergesi {#speedometer}

![CarPlay ekranı](@site/static/img/navigation/auto-car/speedometer_carplay_2_ios.png)

**Hız Göstergesi** widget'ı, aracın multimedya sistemi ekranında GPS verilerini kullanarak *mevcut hızı* ve [OSM veritabanından](https://wiki.openstreetmap.org/wiki/Key:maxspeed) ve [OsmAnd ayarlarından](../navigation/guidance/voice-navigation.md#speed-limit) *hız sınırını* gösteren entegre bir arayüz öğesidir. Mevcut hızınız yapılandırılmış Hız sınırı toleransına yaklaştığında veya hız sınırını aştığında, widget görünümünü (renkleri) değiştirerek uyarı sağlar. Görünüm değişikliği animasyonlu olabilir.

- **Hız Göstergesi widget'ı** [*profile bağımlıdır*](../personal/profiles.md), bu nedenle bir profil için ayarları değiştirirseniz, bunlar başka bir profile uygulanmaz.
- *Hız Göstergesi*'nin doğrudan *CarPlay*'de görüntülenmesini ayarlama seçeneği yoktur. Navigasyonu başlatmadan ve cihazınızı araca bağlamadan önce seçilen [navigasyon profili](#carplay-profile) için OsmAnd uygulamasında yapılandırmanız gerekir.
- *Hız Göstergesi* widget'ını ekrana nasıl ekleyeceğiniz ve yapılandıracağınız hakkında daha fazla bilgi için lütfen [Bilgi widget'ları makalesini](../widgets/info-widgets.md#speedometer) okuyun.


### Harita Görünümü (3D) {#map-appearance-3d}

![Car Play](@site/static/img/navigation/auto-car/car_play_3.png)

OsmAnd uygulaması, rotanızı ve navigasyonunuzu görüntülemek için *CarPlay ekranında* 3D harita görünümünü kullanmanıza olanak tanır.

- **3D / 2D düğmesi** *CarPlay ekranında* görüntülenir.
- Bu düğmeye dokunarak 3D / 2D harita modları arasında geçiş yapabilirsiniz.


### Çok Fonksiyonlu Gösterge Paneli {#multifunction-dashboard}

![Car Play](@site/static/img/navigation/auto-car/car_play_4.png)

OsmAnd uygulaması, müzik, mesaj veya diğer bildirim uygulamalarıyla eş zamanlı olarak araç multimedya sistemi ekranında *CarPlay*'de açılabilir ve gezinti için kullanılabilir.

- *CarPlay*'e bağlı bir telefonda veya araç sisteminizdeki ekranda çok fonksiyonlu gösterge panelini ayarlama.
- Çoklu pencere düğmesini bulun ve değiştirin.


### Navigasyonu Bitir {#finish-navigation}

![Navigasyonu Bitir](@site/static/img/navigation/auto-car/finish_navigation_carplay_new.png)

CarPlay'de navigasyon tamamlandığında, OsmAnd araç ekranında bir **“Varış yaptınız”** diyaloğu görüntüler. Bu diyalog, mobil uygulamanın kullandığı aynı varış algılama mantığını kullanır ve varış noktanıza ulaştıktan sonra yaygın eylemlere hızlı erişim sağlar.

Mevcut eylemler:
- **<Translate ios="true" ids="context_menu_item_add_parking_point"/>**. Mevcut konumunuzu park yeri olarak kaydeder ve harita üzerinde bir park işaretleyicisi yerleştirir.
- **<Translate ios="true" ids="find_parking"/>**. Yakındaki park seçeneklerini bulmanıza yardımcı olmak için Park kategorisi önceden seçilmiş olarak Arama ekranını açar.
- **<Translate ios="true" ids="recalculate_route"/>**. Navigasyona devam etmek istiyorsanız orijinal hedefe yeni bir rota oluşturur.
- **<Translate ios="true" ids="finish_navigation"/>**. Mevcut rotayı sonlandırır ve OsmAnd'ı varsayılan harita durumuna döndürür.

Navigasyon aktifken CarPlay bağlantısı kesilirse, OsmAnd iPhone'da ek mantık uygular:
- Hedefe olan mesafe 100 m'den azsa, navigasyon otomatik olarak biter ve varsayılan profil geri yüklenir. Bu durumda, “Varış yaptınız” bildirimi telefon ekranında gösterilmez.
- Mevcut hız 1 m/s'nin altındaysa (örneğin, benzin istasyonunda durduğunuzda), navigasyon duraklatılır. CarPlay yeniden bağlandığında navigasyon otomatik olarak devam eder.

## Ayarlar {#settings}

### Gelen Metin Mesajlarını Duyur {#announce-incoming-text-messages}

OsmAnd uygulaması için bildirim ayarlarını cihazınızın sistem ayarlarında değiştirebilirsiniz. *CarPlay*'e dokunun, ardından aşağıdaki öğelerden birini seçin:

- *Yeni Mesajları Duyur*
- *Yeni Mesajları Sessize Al*
- *Önceki Ayarı Hatırla*

Ayrıca *CarPlay*'de doğrudan Mesajları Duyur özelliğini etkinleştirebilir veya devre dışı bırakabilirsiniz. Bildirim yönetiminin [iOS](https://support.apple.com/en-us/HT201925#:~:text=Go%20to%20Settings%20and%20tap,in%20the%20scheduled%20notification%20summary.) ve [CarPlay](https://support.apple.com/en-gb/guide/iphone/iph9c8438165/ios) üzerinde nasıl uygulandığını okuyun.

### Harita Modu {#map-mode}

![Harita Modu](@site/static/img/navigation/auto-car/map_mode_carplay.webp) ![Harita Modu](@site/static/img/navigation/auto-car/map_mode_carplay_2.webp)

OsmAnd, CarPlay için harita görünümünü telefonunuzdaki harita modundan bağımsız olarak yapılandırmanıza olanak tanır. Bu ayarı açmak için, CarPlay navigasyon çubuğundaki *Ayarlar* düğmesine (kaydırma düğmesinin yanındaki dişli simgesi) dokunun, ardından *Harita modu*'nu seçin. Düğme, haritaya göz atarken, gezi önizlemesinde ve navigasyon sırasında kullanılabilir. Seçilen mod, *Harita modu* öğesinin yanında gösterilir.

Aşağıdaki görünüm modlarından birini seçebilirsiniz:
- **Araç görünümü** — Harita görünümü, iPhone'unuzdaki CarPlay Görünüm ayarına (*Otomatik* veya *Her Zaman Koyu*) ve günün saatine göre aracınızın kendi ekran stiline uyar. *Her Zaman Koyu Haritaları Göster* bu ayarda etkinleştirildiğinde, harita araç far durumu veya günün saatinden bağımsız olarak her zaman Koyu Modda kalır. Bu mod varsayılan olarak kullanılır.
- **Gündüz** — Harita, araç görünüm ayarlarından bağımsız olarak CarPlay'de her zaman açık temayı kullanır.
- **Gece** — Harita, araç görünüm ayarlarından bağımsız olarak CarPlay'de her zaman koyu temayı kullanır.
- **Gün doğumu/gün batımı** — Harita, mevcut konumunuz için hesaplanan gün doğumu ve gün batımı saatlerine göre otomatik olarak açık ve koyu temalar arasında geçiş yapar.

**Not:** CarPlay'deki Harita modu ayarı yalnızca CarPlay'deki harita görünümünü etkiler. Telefon ekranındaki Harita modunu değiştirmez. Telefonunuzdaki Harita modu da CarPlay haritasını değiştirmez. CarPlay ekranındaki POI simgeleri, rota çizgisi ve konum işaretçisi dahil tüm harita öğeleri CarPlay Harita modunu izler. Ayar tüm profiller için ortaktır ve CarPlay'i yeniden bağladıktan veya uygulamayı yeniden başlattıktan sonra da korunur.

### Harita Yönlendirmesi {#map-orientation}

![Harita Yönlendirmesi](@site/static/img/navigation/auto-car/map_orientation_carplay.webp)

*Harita yönlendirmesi* ayarı, haritanın CarPlay ekranında nasıl döneceğini belirler. Bu ayarı açmak için CarPlay navigasyon çubuğundaki *Ayarlar* düğmesine dokunun, ardından *Harita yönlendirmesi*'ni seçin. Geçerli yönlendirme, satırın ayrıntı metni olarak gösterilir.

Aşağıdaki yönlendirme modlarından birini seçebilirsiniz:
- **Elle döndürülen** — Harita otomatik olarak dönmez.
- **Hareket yönü** — Harita, seyahat yönünüzü takip edecek şekilde döner.
- **Pusula yönü** — Harita iPhone pusulasını takip edecek şekilde döner, böylece haritanın kuzeyi gerçek kuzeyle eşleşir.
- **Kuzey yukarıda** — Kuzey her zaman ekranın üst kısmında kalır.

**Not:** Harita yönlendirmesi, CarPlay ile iPhone'unuzdaki OsmAnd uygulaması arasında paylaşılan bir profil ayarıdır. Bir ekranda yapılan değişiklik diğerine de uygulanır. Daha fazla ayrıntı için [Harita Yönlendirme Modları](../widgets/map-buttons.md#map-orientation-modes) makalesine bakın.

### CarPlay'de Konum Pozisyonu {#location-position-in-carplay}

*CarPlay* için OsmAnd uygulaması, rotanın ve diğer önemli harita ayrıntılarının üst üste binmesini önlemek için ekran üzerindeki mevcut konum göstergesinin konumunu ayarlamanıza olanak tanır.

**Gösterge konumunu nasıl değiştirebilirsiniz:**

- *Menü → Ekranı Yapılandır → Diğer → [Ekrandaki Konum pozisyonu](../widgets/configure-screen.md#display-position-location-position-on-screen)* bölümüne gidin.
- Tercih ettiğiniz yerleşimi seçin:
    - **Otomatik (varsayılan)**. Uygulama, navigasyon modu veya serbest hareket için göstergenin konumunu otomatik olarak kaydırır.
    - **Merkez**. Gösterge ekranın ortasına yerleştirilir, standart navigasyon için uygundur.
    - **Alt**. Gösterge ekranın altına daha yakın konumlandırılır, çevredeki nesneleri ve karmaşık kavşakları gözlemlemeyi kolaylaştırır.


### Ses Kontrol Sorunu {#volume-control-issue}

Bazen *CarPlay* bağlanmaz veya bağlı olmasına rağmen hiçbir şey duyamazsınız. Diğer zamanlarda, OsmAnd uygulaması *CarPlay*'de düzgün açılmaz. Olası çözümler:  

1. Çoğu durumda, tüm **sinyaller** aynı anda ses çalma ayarlarından ayrı olarak sabit tam ses seviyesinde kalır. *CarPlay* kullanırken OsmAnd navigasyon komutlarının ses seviyesini değiştirmek için, araç multimedya sistemi ekranında *Kurulum → Ses → Ses seviyesi* bölümüne gidin.  
2. Cihazı yeniden başlatın.
3. *CarPlay*'in iPhone'unuzda etkinleştirildiğinden emin olun. Bunu yapmak için:
   - Telefonunuzun ayarlarına ve ardından *Genel*'e gidin.
   - Genel Ayarlar'da *CarPlay*'e gidin ve *Arabalarım*'ı seçin. Burada arabanızı unutarak veya yeniden bağlanarak özelleştirebilirsiniz.
4. Bluetooth'unuzun bağlı olduğundan emin olun.
5. USB kablosunu kontrol edin.
6. İşletim sisteminizi düzenli olarak güncelleyin.
7. *CarPlay*'in [bölgenizde](https://www.apple.com/uk/ios/feature-availability/#applecarplay-applecarplay) desteklendiğinden emin olun.
8. iPhone'unuzda bir VPN kullanıyorsanız, bu *CarPlay*'in çalışmasını engelleyebilir. VPN'i devre dışı bırakmayı deneyin ve bunun *CarPlay*'in çalışmasına yardımcı olup olmayacağını görün.


## İlgili Makaleler {#related-articles}

- [Profiller (Ayarlar)](../personal/profiles.md)
- [İçe / Dışa Aktar](../personal/import-export.md)

### Sık Karşılaşılan Sorunlar ve Çözümleri {#common-issues-and-solutions}

1. Bağlantı ekranıyla ilgili sıkça sorulan sorular:
    - *CarPlay'e bağlıyken uygulamayı telefonumdan neden kontrol edemiyorum?*  
        Güvenlik nedenleriyle, CarPlay'e bağlıyken telefonunuzdaki OsmAnd uygulama ekranı kilitlenir. Uygulamayla yalnızca araç ekranı aracılığıyla etkileşim kurabilirsiniz.
    - *Kilitli ekranı devre dışı bırakıp uygulamayı telefonumda kullanabilir miyim?*  
        Hayır, CarPlay sürüş sırasında dikkat dağıtıcı unsurları önlemek için bu kısıtlamayı uygular.
    - *Telefonum ve araç ekranım bağlantısı kesilmiş gibi görünüyorsa ne yapmalıyım?*  
        Cihazınızın USB veya Bluetooth aracılığıyla düzgün şekilde bağlandığından emin olun.  
        Bağlantı kararsızsa aracınızın bilgi-eğlence sistemini ve OsmAnd uygulamasını yeniden başlatın.