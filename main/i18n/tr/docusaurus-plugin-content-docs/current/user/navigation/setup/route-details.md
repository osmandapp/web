---
source-hash: b076e363549de89788d39e28c794e1ab1884f389ec642e5833a3ff1b49f7e267
sidebar_position: 4
title: Rota Detayları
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

OsmAnd, en iyi rotayı bulmanızı ve detaylarını keşfetmenizi sağlar. Uygulama, mesafe, [seyahat süresi](#distance--time--co2), [yüzey tipi](#road-attributes), [yükseklik farkları](#elevation-info), [CO2 ayak izi verileri](#distance--time--co2) ve [dönüş bilgileri](#turn-by-turn-information) gibi rota hakkında detaylı bilgi sağlar. Ayrıca rotayı harita üzerinde [analiz edebilir](#analyze-on-map), parkur segmentleri hakkında bilgi edinebilir, rota planını [yazdırabilir](#print), rotayı [kaydedebilir](#share--save-actions) ve başkalarıyla paylaşabilirsiniz. Bu işlevsellik sayesinde rota detaylarını her zaman bilecek ve seyahatinizi daha verimli planlayabileceksiniz.  


<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Rota detayları Android](@site/static/img/navigation/route/route_detail_overview_4_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">

![Rota detayları iOS](@site/static/img/navigation/route/route_detail_overview_4_ios.png)

</TabItem>

</Tabs>


### Nasıl Erişilir {#how-to-access}

[Navigasyon menüsünde](./route-navigation.md#start--stop-navigation) bir rota hesapladıktan sonra, o rotanın "Detayları"na erişebilirsiniz. Bu bilgiler, rota planlamasını iyileştirmek için bir yolculuğa başlamadan önce veya sürüş sırasında ilerideki yol hakkında bilgi kontrol etmek için kullanışlıdır.  
*Rota Detayları menüsüne* erişmenin üç yolu vardır.  

1. Ana *Menü → Navigasyon*'a gidin, rotayı ayarlayın ve *Detaylar* düğmesine dokunun.
2. Harita ekranındaki *Navigasyon* simgesine dokunun, rotayı ayarlayın ve *Detaylar* düğmesine dokunun.
3. *Yerlerim* menüsüne gidin, listedeki herhangi bir parkura dokunun *Menü → Yerlerim → Parkurlar*, *Genel Bakış*'taki parkur bağlam menüsünde *Navigasyon* simgesini seçin ve *Detaylar*'a dokunun.  

Seçilen [profil ayarlarına](../../personal/profiles.md) ve seçilen [rota türüne](../../navigation/routing/osmand-routing.md#routing-types) bağlı olarak, bazı rota detayları görüntülenmeyebilir. Ayrıca, rota detayları büyük ölçüde *OpenStreetMap veri kapsamına* bağlıdır.


## Mesafe / Süre / CO2 {#distance--time--co2}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Rota detayları](@site/static/img/navigation/route/route_details_distance-time-CO2_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Navigasyon rotası iOS](@site/static/img/navigation/route/route_details_distance-time-CO2_2_ios.png)

</TabItem>

</Tabs>

- ***Toplam mesafe***, seçilen [birimlerde](../../personal/profiles.md#units--formats) ara noktalar dahil olmak üzere tüm rota segmentleri arasında hesaplanır.

- ***Tahmini seyahat süresi***, her segmentteki sürelerin ve belirli noktalardaki zaman cezalarının toplamı olarak hesaplanır. Her navigasyon profili, bir segmentteki hızı ve hangi cezaların dahil edilmesi gerektiğini hesaplamak için farklı kurallara sahiptir (configured in [routing.xml](../../../technical/osmand-file-formats/osmand-routing-xml.md)). Örneğin, araba ve bisiklet profilleri OpenStreetMap verilerinden segment başına ortalama hızı alır, ancak yaya, tekne ve uçak profilleri [Navigasyon Ayarları'ndan](../guidance/vehicle-parameters.md#default-speed) *varsayılan* hızı kullanır.

- ***Tahmini varış zamanı***, *Tahmini seyahat süresi* kullanılarak başlangıç noktasının yerel saatine göre şu andan itibaren bir zaman olarak hesaplanır.

- ***CO2 ayak izi verileri***, rotayı takip ederken ne kadar CO2 üretileceğini kabaca tahmin eder. Daha doğru bir yaklaşım elde etmek için Araç parametrelerinde [Yakıt motor tipini](../guidance/vehicle-parameters.md#fuel-used-by-motor) yapılandırmanız gerekir.


## Yükseklik Bilgisi {#elevation-info}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Rota detayları](@site/static/img/navigation/route/route_details_info-block_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Navigasyon rotası iOS](@site/static/img/navigation/route/route_details_info-block_ios.png)

</TabItem>

</Tabs>

**Yükseklik bilgisi**, [Düz çizgi navigasyonu](../routing/straight-line-routing.md) kullayan profiller hariç, tüm OsmAnd çevrimdışı rota profillerinde sağlanır. Yükseklik verileri OsmAnd Çevrimdışı Haritalarının bir parçasıdır ve [Genel SRTM kaynaklarına](https://en.wikipedia.org/wiki/Shuttle_Radar_Topography_Mission) göre hesaplanır.

- *Rakım aralığı*. Rotadaki minimum / maksimum yüksekliği gösterir.
- *Ortalama rakım*. Rotadaki ağırlıklı ortalama yüksekliği gösterir.
- *Yokuş yukarı / yokuş aşağı*. Yolun yataya oranını gösterir; sıfır yataylığı, derece sayısı ise daha yüksek veya daha dik bir eğimi gösterir. Eğim, konum noktanızdan görünür grafiğin sonuna kadar veya ekranda görünür konum noktası olmayan seçilen rota bölümü için maksimum yol eğimini yüzde olarak gösterir.


***OsmAnd tarafından arazi tespiti için kullanılan DEM verileri için bir lisans***  
Haritadaki yükseklik verileri (70 derece kuzey enlemi ile 70 derece güney enlemi arasında), *Uzay Mekiği Radar Topografya Misyonu (SRTM)* kapsamında yapılan ölçümlerden elde edilmiştir. *NASA'nın Dünya Gözlem Sistemi*'ndeki birincil görüntüleme aracı olan *Gelişmiş Uzay Tabanlı Termal Emisyon ve Yansıma Radyometresi (ASTER)* kullanılmıştır. Tam bilgi için [Lisans](https://github.com/osmandapp/OsmAnd/blob/master/LICENSE#L146) bölümüne bakın.


<details>
<summary>DEM (DSM) verileri</summary>
 - <a href="https://www.eorc.jaxa.jp/ALOS/en/index_e.htm">ALOS DEM</a>. Bu ürün için kullanılan orijinal veriler JAXA'nın AW3D'si tarafından sağlanmıştır.<br/>
 - <a href="http://hydro.iis.u-tokyo.ac.jp/~yamadai/MERIT_DEM">MERIT DEM.</a><br/>
 - <a href="https://doi.org/10.7910/DVN/OHHUKH">ArcticDEM</a>: Porter, Claire; Morin, Paul; Howat, Ian; Noh, Myoung-Jon; Bates, Brian; Peterman, Kenneth; Keesey, Scott; Schlenk, Matthew; Gardiner, Judith; Tomko, Karen; Willis, Michael; Kelleher, Cole; Cloutier, Michael; Husby, Eric; Foga, Steven; Nakamura, Hitomi; Platson, Melisa; Wethington, Michael, Jr.; Williamson, Cathleen; Bauer, Gregory; Enos, Jeremy; Arnold, Galen; Kramer, William; Becker, Peter; Doshi, Abhijit; D’Souza, Cristelle; Cummens, Pat; Laurier, Fabien; Bojesen, Mikkel, 2018, “ArcticDEM”, Harvard Dataverse, V1.<br/>
 - <a href="https://sonny.4lima.de">Sonny's LiDAR Avrupa Dijital Arazi Modelleri</a> (DTM).

</details>


### Yükseklik Grafiği {#elevation-graph}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Rota detayları](@site/static/img/navigation/route/route_details_el_graph_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Navigasyon rotası iOS](@site/static/img/navigation/route/route_details_el_graph_ios.png)

</TabItem>

</Tabs>

[Grafikler](../../map/tracks/track-context-menu.md#altitude--speed-graphs), navigasyon rotanızın yüksekliği ve eğimi ile ilgili bilgileri ve bu grafikteki mevcut konumunuzu mevcut yükseklik ve eğimle görsel olarak gösterir. Grafik iki eksen üzerinde çizilir. X ekseni rotanızdaki mesafedir. Birinci Y ekseni deniz seviyesinden yüksekliktir, değeri araziye bağlıdır ve ikinci Y ekseni yaklaşık [eğimdir](https://en.wikipedia.org/wiki/Grade_(slope)). Tüm rota için veya sadece seçilen bir aralık için grafiği ölçeklendirerek yükseklik grafiğini görüntüleyebilirsiniz.  

- ***Yakınlaştır/Uzaklaştır***. Varsayılan olarak, grafik mevcut konumdan hedef noktanıza kadar olan rotayı gösterir. Daha detaylı bir görünüm için [iki parmak hareketlerini](../../map/interact-with-map.md#gestures) kullanarak yakınlaştırıp uzaklaştırabilirsiniz. Ayrıca grafiği sağa, rotada ileriye ve mevcut konuma geriye doğru hareket ettirebilirsiniz. *Bu tür manipülasyonlar, [Yol Özellikleri](#road-attributes) bloğundaki görsel bilgi bloğunu da ifade eder.*  

- ***Konum Pimi***. Rotanızda ileride belirli bir noktadaki bilgiyi görmek isterseniz, grafiğin herhangi bir yerine dokunabilirsiniz ve yükseklik ve eğim yüzdesi ile bir işaretçi belirecektir.  


## Haritada Analiz Et {#analyze-on-map}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Rota detayları Android](@site/static/img/navigation/route/navigation_route_analiz_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">

![Rota detayları iOS](@site/static/img/navigation/route/navigation_route_analiz_ios.png)

</TabItem>

</Tabs>  

**Haritada analiz et** aracı, harita üzerindeki [parkur detaylarını](../../map/tracks/index.md#analyze-track-on-map) görüntüleme aracına benzer. Çeşitli grafikleri görüntülemenizi ve görsel olarak etkileşim kurmanızı ve seçilen noktayı harita üzerinde görmenizi sağlar.

Veri mevcutsa, aşağıdaki türlerden birini seçebilirsiniz:

- *Y ekseni*:
   - [*Rakım*](../../map/tracks/track-context-menu.md#altitude). Bu, sabit bir seviyenin üzerindeki yüksekliği elde etme [sürecidir](https://wiki.openstreetmap.org/wiki/Altitude).
   - [*Eğim*](https://wiki.openstreetmap.org/wiki/Key:incline). [Arazi şeklinin eğimi](https://en.wikipedia.org/wiki/Grade_(slope)), yüzeyin yataya eğim açısının tanjantı anlamına gelir.
   - [*Hız*](../../map/tracks/track-context-menu.md#speed). Bir parkurda sürüş sırasında hız değerleri.
   - İki tür veri içeren grafikler: &nbsp;*Rakım/Eğim*, &nbsp;*Rakım/Hız*, &nbsp;*Eğim/Hız*, &nbsp;*Animasyonlu yakınlaştırma/Hız*.
- *X ekseni*:
   - *Mesafe*. Rotanın uzunluğuyla ilgili rota verilerini görüntüleyebilirsiniz.
   - *Süre*. O rota için hesaplanan süreyle ilgili rota verilerini görüntüleyebilirsiniz.
   - *Günün saati*. Günün belirli saatlerindeki rota verilerini görüntüleyebilirsiniz.


### Etkileşim Türü {#type-of-interactions}

- *Dokun ve Kaydır*. Parkur noktası ve üzerindeki hareket hakkında bilgi görüntülemek için grafiğe dokunun. Grafik, noktanın haritadaki konumunu vurgular ve cetvel üzerinde hakkında bilgi görüntüler.
- *Ölçek*. [İki parmak hareketiyle](../../map/interact-with-map.md#gestures) grafiği ölçeklendirin.
- *Konumumu Takip Et* (*Yalnızca Android*). Harita görünümünü ve grafiği konumunuzla senkronize etmek için [Konumum'a](../../map/interact-with-map.md#my-position-and-zoom) dokunabilirsiniz. Hareket ettikçe, grafik soldan sağa kayacak ve yolunuzun ilerisindeki bilgileri gösterecektir.  


## Yol Özellikleri {#road-attributes}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,shared_string_navigation,shared_string_details"/>*

![Navigasyon rotası Android](@site/static/img/navigation/route/route_details_attributes_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_navigation,shared_string_details,shared_string_analysis"/> sekmesi*

![Navigasyon rotası iOS](@site/static/img/navigation/route/route_details_attributes_ios.png)

</TabItem>

</Tabs>

Yol özellikleri, [Rota Detayları](#how-to-access) bölümünde erişilebilir ve OpenStreetMap ve Yükseklik verilerinden segmentle ilgili bilgileri görüntüler. Renk göstergesi, belirli özelliklerin haritada nasıl işlendiğiyle ilgilidir ([Harita lejantı](../../map-legend/osmand.md#surface-smoothness) bölümüne bakın). Çubuk grafikler de etkileşimlidir ve grafiğe dokunarak belirli bir konumdaki bilgileri görmek mümkündür.

- [**Yol tipi**](https://wiki.openstreetmap.org/wiki/Key:highway#Roads). Yolun tipi, şerit sayısı, hız limitleri, taşıma kapasitesi, yaya ve bisiklet yollarının varlığı, yol kenarları ve diğer parametreler gibi işlevsel amacı ve özelliklerine göre belirlenir. Farklı yol tipleri farklı kısıtlamalara ve trafik kurallarına sahip olabilir.  

   Örneğin, ana [otoyollar](https://wiki.openstreetmap.org/wiki/Tag:highway%3Dmotorway) genellikle yüksek hız limitine sahiptir ve şeritlere ayrılabilirken, [yerel yollar](https://wiki.openstreetmap.org/wiki/Tag:highway%3Dresidential) düşük hız limitine ve her yönde tek şeride sahip olabilir.  

- [**Yüzey**](https://wiki.openstreetmap.org/wiki/Key:surface). Yol yüzeyleri, araç tekerlekleriyle temas eden kaplamanın üst katmanıdır. Özelliklerine ve işlevsel amacına bağlı olarak farklı tiplerde olabilirler.  

   Örneğin, [asfalt](https://wiki.openstreetmap.org/wiki/Tag:surface%3Dasphalt) kaplama iyi çekiş ve gürültü yalıtımı sağlarken, [beton](https://wiki.openstreetmap.org/wiki/Tag:surface%3Dconcrete) kaplama daha dayanıklıdır ve daha yüksek taşıma kapasitesine sahiptir. Çakıl, kırma taş, ahşap levhalar ve diğer malzemeler de yol yüzeyi oluşturmak için kullanılabilir.  

- [**Diklik**](https://wiki.openstreetmap.org/wiki/Key:incline#Common_&_extreme_inclines). Bu, yolun eğim açısının yüzde olarak ifadesidir. Yolun yataya göre ne kadar dik yukarı veya aşağı eğimli olduğunu gösterir ve yolun yükseklik değişiminin yatay mesafeye bölünmesi ve elde edilen değerin %100 ile çarpılmasıyla hesaplanır.  

   Örneğin, yolun dikliği %10 ise, bu, yol boyunca her 100 metrelik yatay mesafe için 10 metre yukarı veya aşağı gittiğiniz anlamına gelir. Yolun dikliği, özellikle kışın kaygan yollarda aracınızın hızını, frenlemesini, yakıt tüketimini ve sürüş güvenliğini etkileyebilir.  

- [**Yüzey sağlamlığı**](https://wiki.openstreetmap.org/wiki/Key:tracktype). Yol yüzeyi deformasyondan veya yükten kurtulabilir. Yüzey sağlamlığı ne kadar yüksek olursa, araca zarar verme olasılığı o kadar az ve yol o kadar rahat olacaktır. Yüzey sağlamlığı araç hızını ve yakıt tüketimini de etkileyebilir.  

- [**Eğim**](https://wiki.openstreetmap.org/wiki/Key:incline).  Rotanızda yüzde kaç eğim olduğunu gösterir.

- [**Pürüzsüzlük**](https://wiki.openstreetmap.org/wiki/Key:smoothness). Otoyollar, otoparklar, plajlar ve patikalar gibi her türlü yol ve alan için geçerlidir ve rotanın kullanılabilirliğini gösterir. Araç alt takımına zarar verme veya düşme gibi önemli bir risk olmadan sürüş yapabileceğiniz bilgiyi verir.  

- [**Kış ve buz yolları**](https://wiki.openstreetmap.org/wiki/Proposed_features/Winter_roads). [Kış yolları](../../map/map-styles.md#winter-and-ski) sınıflandırmasına göre rotanın renk şemasını gösterir.  

- [**At yollarının zorluğu**](https://wiki.openstreetmap.org/wiki/Riding). Bu yol özelliği, at sürerken rotanın zorluğunu gösterir. [Atlı rota oluşturma](../../navigation/routing/horse-routing.md) için uygundur.  


## Adım Adım Bilgiler {#turn-by-turn-information}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Navigasyon rotası Android](@site/static/img/navigation/route/navigation_route_android_turn.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Navigasyon rotası Android](@site/static/img/navigation/route/navigation_route_turn_2_ios.png)

</TabItem>

</Tabs>

Adım adım bilgiler, bir rotada nasıl gezineceğinize dair ayrıntılı [talimatlar](#instructions) sağlar. *Detaylar* menüsüne ek olarak, [*Rota manevraları*](../../widgets/nav-widgets.md#route-guidance) ve [*Şeritler*](../../widgets/nav-widgets.md#lanes) widget'larında da görüntülenir. Bu bilgiler, rotanızda daha iyi gezinmenize yardımcı olur ve önceden plan yapmanızı sağlar.

Ayrıntılı bilgileri görüntülemek veya gerektiği gibi değişiklik yapmak için listedeki rotanın belirli bir bölümüne dokunun. Harita büyür ve bir [Bağlam menüsü](../../map/map-context-menu.md) açılır. Listedeki bir ara hedefe dokunarak haritayı o hedefte açın (*Yalnızca Android*).


### Talimatlar {#instructions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Navigasyon rotası Android](@site/static/img/navigation/route/navigation_turn_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Navigasyon rotası Android](@site/static/img/navigation/route/navigation_turn_ios.webp)

</TabItem>

</Tabs>

Talimatlar, rota boyunca hareket etme hakkında aşağıdaki bilgileri içerir:

- [*Bir sonraki dönüş oku*](../../widgets/nav-widgets.md#next-turn) ve *yönü*.
- *Manevraya olan mesafe*.
- *Ne yapılacağına dair bir açıklama*, bu açıklama *sokağın veya patikanın adını* içerir.
- *Toplam mesafe* ve *rotanın süresi*.
- Mevcut yol için [*Şeritler*](../../widgets/nav-widgets.md#lanes) düzeni.
- *Ara hedefler*, rota boyunca sıralarına göre; her biri numarası, adı veya koordinatları ile başlangıçtan itibaren mesafe ve süre bilgisiyle gösterilir.
- *Son hedef*, hedef simgesiyle işaretlenir (*Yalnızca Android*).
- [*Yol kenarı göstergesi*](#roadside-indicator) (*Yalnızca iOS*).


### Yol Kenarı Göstergesi {#roadside-indicator}

:::caution Yalnızca iOS
Bu tür talimat şu anda OsmAnd uygulamasının *Android sürümünde mevcut değildir*.
:::

![Yan gösterge](@site/static/img/navigation/route/side_indication.png)

Talimat listesinde, **yol kenarı göstergesi**, mevcut konumunuzdan ve son noktanıza doğru hareket yönünüzden hedefinize hangi yönde olduğunu gösterir; bu sol, sağ ve düz olabilir.  

Hedefiniz (*son noktadan [Kerteriz](https://en.wikipedia.org/w/index.php?title=Bearing_(navigation)&oldformat=true)*) ile son segment (*rotanın son 2 noktasına olan Kerteriz*) arasındaki açı ölçülür, 120 derecelik 3 sektöre bölünür ve sonuç olarak hedefinizin hangi yönde olduğunu görebilirsiniz.

- `-60 °`&nbsp; &nbsp; &nbsp; ila &nbsp; &nbsp;`60 °`&nbsp; &nbsp; &nbsp; - **düz ileri** olarak işaretlenmiştir.
- `-180 °`&nbsp; &nbsp; ila &nbsp; &nbsp;`-60 °`&nbsp; &nbsp; - **sol** taraf olarak işaretlenmiştir.
- `60 °`&nbsp; &nbsp; &nbsp; &nbsp; ila &nbsp; &nbsp;`180 °`&nbsp; &nbsp; - **sağ** taraf olarak işaretlenmiştir.


### Yazdır {#print}

<InfoAndroidOnly/>

![rota detayları](@site/static/img/navigation/route/route_details_print-2.png)  

Adım adım rota açıklamasının **Yazdırma** özelliği, elektronik cihazlar yerine rota açıklamanızın fiziksel bir kopyasına sahip olmayı tercih ediyorsanız veya navigasyon uygulamalarına veya GPS navigatörlerine erişiminiz yoksa, İnternet erişiminiz yoksa veya sizinle seyahat eden diğer kişiler için bilgiye ihtiyacınız varsa faydalı olabilir.

Yazdırılan bir rota açıklaması, bir sonraki dönüşe olan mesafe, sürüş yönü ve sokak veya patika adları ile mesafe ve seyahat süresi bilgileri dahil olmak üzere rotanızda nasıl gezineceğinize dair ayrıntılı *adım adım talimatlar* sağlar.  

Bu bilgiler, bir gezi planlarken ve rotadaki farklı noktalar arasındaki süreyi ve mesafeyi tahmin etmek ve tahmini varış zamanını belirlemek istediğinizde faydalı olabilir.

Adım adım bilgileri **PDF formatında yazdırma** veya **kaydetme** yeteneği, özellikle uzun mesafeler kat ederken veya bilmediğiniz yerlerde, rota ve oraya ulaşmak için gereken süre hakkında daha ayrıntılı bir fikre sahip olmanız gerektiğinde kullanışlıdır.


## Paylaş / Kaydet (Eylemler) {#share--save-actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Navigasyon rotası Android](@site/static/img/navigation/route/navigation_route_share_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Navigasyon rotası iOS](@site/static/img/navigation/route/navigation_route_share_ios.webp)

</TabItem>

</Tabs>  

Rota Detayları navigasyon bölümünde, rota bilgileriyle belirli eylemleri gerçekleştirmenizi sağlayan seçenekler bulunur.  

- [**Yazdır**](#print). Adım adım rota bilgilerini yazdırmanıza veya kaydetmenize olanak tanır.
- **Kaydet**. Rota bilgilerini daha sonra çevrimdışı kullanım için **yeni bir parkur olarak** kaydetmenize olanak tanır. Kaydedilen parkur, yol özellikleri ve dönüş talimatları hakkında tüm bilgileri içerir. Bu nedenle, [bu parkurla navigasyon](./gpx-navigation.md), rotayla navigasyon gibi tüm özellikleri sağlamalıdır.
- **Paylaş**. Dışa aktarılan bir parkuru veya OsmAnd ile başka bir cihazda açılabilecek rota bağlantısını paylaşır.


## İlgili Makaleler {#related-articles}

- [Rota parametreleri](../routing/osmand-routing.md#routing-types)
- [Rota hazırlığı](./route-navigation.md)
- [Parkurla navigasyon](./gpx-navigation.md)
- [İşaretçilerle navigasyon](./markers-navigation.md)
- [Navigasyon ayarları](../guidance/navigation-settings.md)
- [Navigasyon sırasında harita ekranı](../guidance/map-during-navigation.md)
- [Sesli komutlar / Bildirimler](../guidance/voice-navigation.md)
- [Android Auto](../auto-car.md)
- [CarPlay](../car-play.md)