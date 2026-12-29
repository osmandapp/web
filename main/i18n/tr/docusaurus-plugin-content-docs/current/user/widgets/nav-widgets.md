---
source-hash: dcc408166901d6767055a854ed1439657840a5f42648508a4f8eabf9e4f977f7
sidebar_position: 4
title: Navigasyon Widget'ları
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import ProFeature from '@site/src/components/buttons/ProFeature.mdx';
import InfoAndroidOnly from '@site/src/components/_infoAndroidOnly.mdx';


## Genel Bakış {#overview}

Navigasyon widget'ları, navigasyon sırasında mesafe, varış veya kalan süre, sonraki dönüşler, yön, mevcut sokak adı, şerit bilgileri, maksimum hız, yaklaşan uyarılar, İÇN'ler ve ara noktalar gibi bilgileri görüntülemek için etkinleştirilir.

![Navigasyon widget'larının tümü](@site/static/img/widgets/navigational_widgets_all.png)


## Aktif ve Pasif Navigasyon {#active-and-passive-navigation}

OsmAnd'daki navigasyon widget'ları hem **aktif** hem de **pasif** navigasyon modlarını geliştirmek için tasarlanmıştır. Bu widget'lar, seçilen **navigasyon profiline** bağlı olarak rota yönleri, yol detayları ve hız limitleri gibi değerli bilgiler sağlar.  

#### Aktif Navigasyon {#active-navigation}

- **Gereksinimler:**  
  - Bir **hedef** belirleyin.  
  - *Yol Tarifleri* özelliğini kullanarak **rotayı** hesaplayın.  
  - **Navigasyonu** **başlatın** (sesli rehberlik isteğe bağlıdır).
  - Yalnızca rota boyunca hareket ederken kullanılabilir.

- **Desteklenen widget'lar:**  
  - Tüm **navigasyon widget'ları** mevcuttur.  

- **Temel Faydaları:**  
  - **Adım adım talimatlar**, **şerit rehberliği** ve **ETA** sağlar.  
  - Yolculuk sırasında doğru ve dinamik güncellemeler sağlar.  

#### Pasif Navigasyon {#passive-navigation}

- **Nasıl çalışır:**  
  - Hedefe gerek yoktur.  
  - Bir **navigasyon profili** (örn. *Sürüş*, *Bisiklet*) seçtiğinizde otomatik olarak çalışır.  

- **İşlevsellik:**  
  - GPS verilerini kullanarak takip ettiğiniz yolu belirlemeye çalışır.  
  - [Sokak adı](#street-name), [şerit bilgileri](#lanes), [maksimum hız](#speed-limit) gibi **temel yol bilgilerini** görünteler.

- **Sınırlamalar:**  
  - Belirlenmiş bir hedef olmadan bazı gelişmiş özellikler doğru çalışmayabilir.  
  - Sağlanan bilgiler, özellikle karmaşık yol ağlarında her zaman **kesin** olmayabilir.

> **NOT.** *Haritaya Göz At profilinin her iki modda da navigasyon widget'larını desteklemediğini unutmayın. Bu özellikleri etkinleştirmek için ilgili bir **navigasyon profiline** geçin.*


<!--
Navigational widgets are mostly used with **active** or **passive** navigation with navigational profiles, so they are unavailable in the **Browse Map** profile.

**Active** navigation requires setting a destination, calculating the route (Directions), and starting navigation (Go), not necessarily with voice guidance. All navigational widgets support that type of navigation.

**Passive** navigation doesn't require a destination point set and works automatically once you switch to any navigational profile, for example, 'Driving'. In that case, the application will try to determine which road you are following and display extra information about it i.e. name, lane info, max speed available. Please note that this approach is unreliable and doesn't support all features.
-->

## Yükseklik Widget'ı {#elevation-widget}

<InfoAndroidOnly/>  

:::info Pro özelliği
Yükseklik Widget'ı, [**OsmAnd Pro**](../purchases/index.md) ücretli bir özelliktir <ProFeature />.
:::

Yükseklik widget'ı, navigasyon rotanızın yüksekliğini ve eğimini gösteren bir grafik ile bu grafik üzerindeki mevcut konumunuzu, mevcut irtifa ve eğimle birlikte gösterir. Grafik iki eksen üzerinde çizilir. X ekseni rotanızın mesafesidir. Y ekseni irtifadır, değeri rölyefe bağlıdır ve eğim yüzde olarak gösterilir.  

*<Translate android="true" ids="shared_string_menu,layer_map_appearance,bottom_widgets_panel,available_widgets,elevation_profile"/>*

![Yükseklik widget'ı](@site/blog/2021-12-10-android-4-1/elevation_widget.png)


#### Grafikle Etkileşimler {#interactions-with-the-graph}

- *Yakınlaştır/Uzaklaştır*. Varsayılan olarak, grafik mevcut konumdan 10 km ilerisine kadar olan rotayı gösterir. Rotanızdaki irtifa değişikliklerinin daha ayrıntılı bir görünümü için [iki parmak hareketini](../map/interact-with-map.md#gestures) kullanabilirsiniz. Ayrıca grafiği sağa, rotada ileri ve mevcut konuma geri hareket ettirebilirsiniz.  
- *Grafiğe bir nokta yerleştirin*. Rotanızda ileride belirli bir noktadaki irtifa ve derece değerini görmek isterseniz, grafiğin herhangi bir yerine dokunabilir ve değerleri gösteren bir işaretçi belirecektir.  


#### İçindekiler {#whats-in}

Bir rota seçip **Başlat** düğmesine bastığınızda, harita mevcut konumunuz, rota ve ekranın altındaki widget ile açılır. Widget'ta grafik ve *Yokuş Yukarı*, *Yokuş Aşağı*, *Eğim*, mesafe, irtifa ve eğim açısı hakkında bilgiler bulunur. *Optimal ölçeği* seçebilir ve rotanızdaki tüm olası engelleri görebilirsiniz.  

- Tüm değerler, ya tüm rota için ya da yalnızca grafiği ölçeklendirerek seçilen aralık için belirtilir.
- OsmAnd tarafından arazi tespiti için kullanılan DEM verilerinin [lisansı](../plugins/topography.md#license-for-dem-data-used-by-osmand-for-terrain-detection) hakkında bilgi edinin.

|  |
|:------------|
| ***Konum Pimi*** |
| Grafikteki ***Mevcut Konumunuz***, bir konum simgesi, yükseklik ve eğim yüzdesi değeri içerir. Widget'ın sağ tarafında, grafikte görünen rotanın seçilen bölümündeki en yüksek yükseklik ve eğim, bunların ortalama değeri ve en düşük değer bulunur. |
| ![nokta](@site/static/img/widgets/sch_1-1.png)|
| ***Ek bilgi*** |
| Widget'ın sağ tarafında, grafikte görünen seçilen rota bölümündeki en yüksek irtifa ve eğim, her ikisinin ortalama değeri ve en düşük irtifa ve eğim hakkında veriler bulunur. |
|  ![veri](@site/static/img/widgets/sch_1-2.png)|
|***Yokuş Yukarı*** ve ***Yokuş Aşağı*** değerleri, konum noktanızdan görünür grafiğin sonuna kadar olan mesafelerin toplamıdır. Grafikte konum noktası yoksa, ekranınızda görünen tüm grafiğin toplamıdır (bu, ölçeği değiştirdiğinizde ve konum grafiğin dışına çıktığında olabilir).|
| **Yokuş Yukarı** – konum noktanızdan görünür grafiğin sonuna kadar veya ekranda görünen konum noktası olmayan rotanın seçilen bölümü için artan irtifaya sahip tüm mesafelerin toplamını gösterir. |
| ![yokuş yukarı şeması](@site/static/img/widgets/sch_uphill_1.png) ![yokuş yukarı şeması](@site/static/img/widgets/sch_uphill_2.png)|  
| **Yokuş Aşağı** – konum noktanızdan görünür grafiğin sonuna kadar veya ekranda görünen konum noktası olmayan rotanın seçilen bölümü için azalan irtifaya sahip tüm mesafelerin toplamını gösterir.|
| ![yokuş aşağı şeması](@site/static/img/widgets/sch_downhill_1.png) ![yokuş aşağı şeması](@site/static/img/widgets/sch_downhill_2.png)|  
|***Eğim***, yolun yataya oranıdır; sıfır yataylığı, derece sayısı ise daha yüksek veya daha dik bir eğim derecesini gösterir.|
| **Eğim** – konum noktanızdan görünür grafiğin sonuna kadar veya ekranda görünen konum noktası olmayan rotanın seçilen bölümü için maksimum yol eğimini yüzde olarak gösterir. |
|![eğim şeması](@site/static/img/widgets/sch_grade_1.png) ![eğim şeması](@site/static/img/widgets/sch_grade_2.png)|


## Yön Widget'ı   {#bearing-widget}
  
Yön, aracınızın dışındaki bir hedefe, örneğin bir varış noktasına veya başlangıç noktasına olan yöndür. Bir yön *Göreceli* (rotanıza göre) veya *Manyetik* (pusulaya göre) olabilir. Örneğin, 180°'lik manyetik bir yön güneye doğru, 180°'lik göreceli bir yön ise doğrudan arkanızdadır. Ana yönler, pusulanın dört ana yönüdür. Bunlar Kuzey (*K* - 0° veya 360°), Doğu (*D* - 90°), Güney (*G* - 180°) ve batı (*B* - 270°)'dir.  

![Yolculuk kaydı widget'ı](@site/static/img/widgets/bearing.png)

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Yolculuk kaydı widget'ı](@site/static/img/widgets/bearing_widget.png) ![Yolculuk kaydı widget'ı](@site/static/img/widgets/bearing_widget_1.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Yolculuk kaydı widget'ı](@site/static/img/widgets/bearing_widget_ios_3.png)

</TabItem>

</Tabs>  

| | |
|:------------|:------------|
| Etkinleştir | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Bir panel seçin → Widget ekle → <Translate android="true" ids="shared_string_bearing"/>* |
|  | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/>  → Bir panel seçin → Widget ekle →  <Translate ios="true" ids="shared_string_bearing"/>* |
| Uzun dokunuş | [Widget'ın bağlam menüsünü](../widgets/configure-screen.md#widget-context-menu) açar |
| Biçim | **Android:** Açısal birimler için veri görüntüleme biçimini değiştirebilirsiniz: *<Translate android="true" ids="shared_string_menu,configure_profile,general_settings_2,units_and_formats,angular_measeurement"/>* |
|  | **iOS:** Açısal birimler için veri görüntüleme biçimini değiştirebilirsiniz: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,general_settings_2,units_and_formats,angular_units"/>* |  


#### Nasıl Çalışır {#how-it-works}

Yönü görüntülemek için bir **hedef nokta** seçilmelidir. Navigasyon için bir **varış noktası** (veya varsa **ilk ara nokta**) seçilirse, bu hedef nokta olarak kullanılacaktır. Aksi takdirde, **en üstteki seçili işaretleyici** kullanılacaktır.  

- [Göreceli yön](https://en.wikipedia.org/wiki/Bearing_(angle)#Relative), ileri hareket yönünüz ile hedef nokta arasındaki açıdır. **İleri hareket yönü**, GPS sensörlerinden elde edilen **hareket yönünüz** veya durduğunuzda **cihazınızı işaret ettiğiniz yön** (yani cihazınızın manyetik pusulasına göre yönü) olabilir. Örnek: Göreceli yönü 0° olan bir nesne doğrudan önünüzde, göreceli yönü 180° olan bir nesne ise doğrudan arkanızdadır. **Göreceli yön**, ileri yönünüz ile hedef nokta arasındaki açıdır.

- [Manyetik yön](https://en.wikipedia.org/wiki/Bearing_(angle)#Absolute), manyetik kuzey ile konumunuzdan gözlemlenen hedef nokta arasındaki saat yönündeki (yatay) açıdır. Hedefinize ulaşmak için bu manyetik pusula değerini takip etmeniz gerekir. Örnek: **Manyetik yön** 0° M olarak gösteriliyorsa, hedef noktaya ulaşmak için kesinlikle manyetik kuzeye doğru hareket etmeniz gerekir.

- [Gerçek yön](https://en.wikipedia.org/wiki/Bearing_(angle)#Usages), coğrafi meridyen ile Dünya üzerindeki bir çizgi arasındaki yatay açı olarak ifade edilir. Özellikle, **gerçek nokta yönü**, Gerçek Kuzey çizgisinden saat yönünde derecelerle ölçülen açıdır. OsmAnd yazılımı, doğru kararı erken vermenizi kolaylaştıran kullanıcı dostu arayüzümüzde size gerçek yönü ve başlığı gösterecektir.

### Kerte Hattı Boyunca Navigasyon {#navigation-along-the-rhumb-line}

- **Göreceli yön**. 0 derecelik göreceli bir yöne bağlı kalır ve ileri doğru hareket ederseniz, varış noktasına ulaşırsınız, ancak en kısa yoldan değil ( [Kerte hattı](https://en.wikipedia.org/wiki/Rhumb_line) ).
- **Manyetik yön**. Teknenizdeki/aracınızdaki pusulayı widget değeriyle hizalar ve ileri doğru giderseniz, varış noktanıza ulaşırsınız, ancak en kısa yoldan değil ( [Kerte hattı](https://en.wikipedia.org/wiki/Rhumb_line) ).

<!--![Relative Magnetic bearing widget](@site/static/img/widgets/relative_magnetic_bearing_widget.png)-->

<!-- By tapping: Changes between  Relative bearing or Magnetic bearing (with "M") -->


## Navigasyon Noktaları {#navigation-points}

<!--
*Navigation point* widgets group is enabled during navigation to display information such as distance, arrival or left time, next turns, bearing, current street name, lanes information, max speed, approaching alerts, POIs, waypoints.
-->

*Navigasyon noktası* widget grubu, varış noktanıza, ara noktaya kalan mesafeyi, ara noktaya varış süresini veya hesaplanan rota için seyahat süresini ve tahmini varış süresini gösterir.

### Rota Bilgileri {#route-information}


![Hedef widget'ı](@site/static/img/widgets/route_information_widget.png)  

*Rota Bilgileri* widget'ı, devam eden navigasyon rotası hakkında gerçek zamanlı veriler ve [aktif bir rotayı yönetmek için](../navigation/setup/route-navigation.md#start--stop-navigation) hızlı bir yol sağlar. Temel rota ayrıntılarını takip etmeye yardımcı olur ve minimum etkileşimle mevcut navigasyon oturumunu durdurmanıza veya devam ettirmenize olanak tanır.

**Görüntülenen bilgiler:**

- **Tahmini varış süresi (ETA)**. Son varış noktasına tahmini varış süresini gösterir.
- **Kalan seyahat süresi**. Varış noktasına ulaşmak için kalan tahmini süreyi gösterir.
- **Varış noktasına mesafe**. Son varış noktasına ve ara noktalara kalan toplam mesafeyi gösterir.

**Ayarlar menüsü**:

- Bir **Varsayılan Görünüm** seçin: *Tahmini varış süresi*, *Gitme süresi*, *Mesafe*.
- **Görüntüleme Önceliği**'nde, *Önce hedef (varsayılan)* veya *Önce ara nokta* arasında seçim yapın.
- **Genişlet düğmesini göster** seçeneğini etkinleştirerek veya devre dışı bırakarak Navigasyon kullanıcı arayüzü genişletme düğmesini gösterebilir veya gizleyebilirsiniz. Bu seçenek varsayılan olarak etkindir.

> NOT: Widget yalnızca navigasyon sırasında görünür.

Yatay yönlendirmedeki Android telefonlarda *<Translate android="true" ids="map_widget_route_information"/>* widget'ı varsayılan olarak gizlidir. Bunun yerine *<Translate android="true" ids="map_widget_right"/>*, [<Translate android="true" ids="map_widget_distance_to_destination"/>](#distance-to-destination), [<Translate android="true" ids="map_widget_time_to_destination"/>](#time-to-destination), [<Translate android="true" ids="map_widget_distance_to_intermediate"/>](#distance-to-intermediate) ve [<Translate android="true" ids="map_widget_time_to_intermediate"/>](#time-to-intermediate) widget'larını gösterir. Bu widget'ların herhangi birini [<Translate android="true" ids="map_widget_config"/>](../widgets/configure-screen.md) bölümünden gösterebilir veya gizleyebilirsiniz.

| | |
|:------------|:------------|
| Etkinleştir | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → <Translate android="true" ids="top_widgets_panel"/>/<Translate android="true" ids="bottom_widgets_panel"/> → Widget ekle →<Translate android="true" ids="map_widget_route_information"/>* |
| | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → <Translate ios="true" ids="top_widgets_panel"/>/<Translate ios="true" ids="bottom_widgets_panel"/> → Widget ekle  →Rota bilgileri* |
| Dokunarak | Ok düğmesine dokunarak [Navigasyonu Başlat/Durdur panelini](../navigation/setup/route-navigation.md#start--stop-navigation) açın |
| Uzun dokunuş | [Widget'ın bağlam menüsünü](../widgets/configure-screen.md#widget-context-menu) açar |
| Biçim | *<Translate android="true" ids="shared_string_menu,configure_profile,general_settings_2,units_and_formats"/>* |

### Hedefe Kalan Mesafe {#distance-to-destination}

![Hedef widget'ı](@site/static/img/widgets/destination_widget.png)  

Widget, hesaplanan bir rotayı takip ederken son varış noktasına kalan mesafeyi gösterir.  

| | |
|:------------|:------------|
| Etkinleştir | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Bir panel seçin → Widget ekle → <Translate android="true" ids="map_widget_distance_to_destination"/>* |
|  | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Bir panel seçin → Widget ekle → <Translate ios="true" ids="map_widget_distance_to_destination"/>* |
| Dokunarak | Haritayı varış noktasına taşır. |
| Uzun dokunuş | [Widget'ın bağlam menüsünü](../widgets/configure-screen.md#widget-context-menu) açar |

### Ara Noktaya Kalan Mesafe {#distance-to-intermediate}

![Ara hedef widget'ı](@site/static/img/widgets/intermediate_destination_widget.png)

Widget, hesaplanan rota üzerindeki ilk ara noktaya olan mesafeyi gösterir. Ara noktalar geçildikten sonra, boşluk bir sonraki ara noktaya güncellenecektir. Ara nokta yoksa, widget görüntülenmez.

| | |
|:------------|:------------|
| Etkinleştir | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Bir panel seçin → Widget ekle → <Translate android="true" ids="map_widget_distance_to_intermediate"/>* |
|  | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Bir panel seçin → Widget ekle → <Translate ios="true" ids="map_widget_distance_to_intermediate"/>*|
| Dokunarak | **Bir ara nokta** - haritayı ara noktaya taşır. <br /> **İki veya daha fazla ara nokta** - Hedefler listesi menüsünü açar. |
| Uzun dokunuş | [Widget'ın bağlam menüsünü](../widgets/configure-screen.md#widget-context-menu) açar |

### Ara Noktaya Kalan Süre {#time-to-intermediate}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Varış zamanı Gitme süresi widget'ı](@site/static/img/widgets/arrival_time_widget_android.png)  ![Varış zamanı Gitme süresi widget'ı](@site/static/img/widgets/time_to_go_widget_android.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Varış zamanı Gitme süresi widget'ı](@site/static/img/widgets/arrival_time_widget_ios.png)  ![Varış zamanı Gitme süresi widget'ı](@site/static/img/widgets/time_to_go_widget_ios.png)  

</TabItem>

</Tabs>  

Widget, ilk ara noktaya *Varış zamanını* veya *Gitme süresini* gösterir. Navigasyon sırasında süre sürekli güncellenir ve bir ara nokta geçilir geçilmez süre bir sonraki ara noktaya güncellenir. Örneğin, navigasyonu durdurursanız, *Gitme süresi* değişmeden kalır ve *Varış zamanı*, *Gitme süresi* artı *Mevcut zaman*a eşit olur.

| | |
|:------------|:------------|
| Etkinleştir | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Bir panel seçin → Widget ekle → <Translate android="true" ids="map_widget_time_to_intermediate"/>* |
|   | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Bir panel seçin → Widget ekle →  <Translate android="true" ids="map_widget_time_to_intermediate"/>* |
| Dokunarak | *Varış zamanı* ile *Gitme süresi* arasında ve tersi yönde geçiş yapır. |
| Uzun dokunuş | [Widget'ın bağlam menüsünü](../widgets/configure-screen.md#widget-context-menu) açar |


### Hedefe Kalan Süre {#time-to-destination}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Ara Varış zamanı Süre widget'ı](@site/static/img/widgets/intermediate_arrival_time_and_time_widget.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Ara Varış zamanı Süre widget'ı](@site/static/img/widgets/intermediate_arrival_time_and_time_widget.png)

</TabItem>

</Tabs>

Widget, son varış noktasına *Varış zamanını* veya *Gitme süresini* gösterir. Süre navigasyon sırasında sürekli güncellenir ve mevcut konumunuzdan rota süresine eşittir.  

| | |
|:------------|:------------|
| Etkinleştir |  **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Bir panel seçin → Widget ekle → <Translate android="true" ids="map_widget_time_to_destination"/>* |
|   | **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Bir panel seçin → Widget ekle → <Translate android="true" ids="map_widget_time_to_destination"/>* |
| Dokunarak | *Varış zamanı* ile *Gitme süresi* arasında ve tersi yönde geçiş yapır. |
| Uzun dokunuş | [Widget'ın bağlam menüsünü](../widgets/configure-screen.md#widget-context-menu) açar |  


## Hız Limiti {#speed-limit}

![Hız limiti widget'ı](@site/static/img/widgets/speed_limit_widget_2.png)

*Hız Limiti* widget'ı, rotanız için harita verilerine dayalı olarak mevcut hız limitini gösterir.

- Veriler [OpenStreetMap projesinden](https://wiki.openstreetmap.org/wiki/Key:maxspeed) alınmıştır.
- Widget pasif ve aktif navigasyon modlarında çalışır.
- Belirtilen bir yol veya alan için hız limiti verileri mevcut değilse, *widget görünmez*.

> NOT: En son hız limiti bilgilerine erişmek için [haritalarınızın güncel olduğundan](../personal/maps-resources.md#updates-menu) ve gerekli tüm bölgesel verileri indirdiğinizden emin olun.

| |  |
|:------------|:------------|
| Etkinleştir | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → Bir panel seçin → Widget ekle → <Translate android="true" ids="map_widget_max_speed"/>* |
|  |  **iOS:** *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Bir panel seçin → Widget ekle → <Translate ios="true" ids="map_widget_max_speed"/>* |
| Dokunarak | Değişiklik yok |
| Uzun dokunuş | [Widget'ın bağlam menüsünü](../widgets/configure-screen.md#widget-context-menu) açar |


## Rota Rehberliği {#route-guidance}


![Sonraki dönüşler widget'ı](@site/static/img/widgets/next_turns_widget.png)

Sonraki dönüşe kalan mesafe, yol adı, mevcut sokak adı ve şerit bilgileri dahil olmak üzere gerçek zamanlı rota rehberliği sağlar. Widget'lar navigasyon sırasında aktiftir.

*Rota Rehberliği* widget'ları aşağıdaki bilgileri içerir:

- [Şeritler](#lanes) - yol şeritlerinin mevcut konumunu gösterir ve sürmeniz gerekenleri vurgular. (yalnızca _Üst / Alt paneller_ için)
- [Sonraki dönüş](#next-turn) - manevrayı temsil eden büyük bir ok ve ona olan mesafe verileriyle bir sonraki dönüş.
- [Sonraki dönüş (küçük)](#next-turn) - manevrayı temsil eden küçük bir ok ve okun yanında mesafe verileriyle bir sonraki dönüş. (yalnızca _Sol / Sağ paneller_ için)
- [İkinci sonraki dönüş](#next-turn), ilk dönüşten sonraki bir sonraki dönüş olup, yaklaşma mesafesi içindeyse etkinleştirilir.

| | |
|:------------|:------------|
| Etkinleştir      | **Android:** *Menü → Ekranı yapılandır →  Sol / Sağ / Üst / Alt panel → Rota Rehberliği → Widget ekle → Şerit, Sonraki dönüş, İkinci sonraki dönüş*  |
|      | **iOS:** *Menü → Ekranı yapılandır →  Sol / Sağ / Üst / Alt panel → Rota Rehberliği → Widget ekle → Şerit, Sonraki dönüş, İkinci sonraki dönüş*   |
| Dokunarak  | **Sonraki dönüş**: [Sesli komutlar](../navigation/guidance/voice-navigation.md) etkinse, bir sonraki manevra ve ona olan mesafe söylenir. <br/> **Şeritler**: Değişiklik yok. |
| Uzun dokunuş    | **Sonraki dönüş**: [Widget'ın bağlam menüsünü](../widgets/configure-screen.md#widget-context-menu) açar <br/> **Şeritler**: Değişiklik yok. |


### Şeritler {#lanes}

![Şeritler widget'ları](@site/static/img/widgets/lanes_widget.png)

**Şeritler** widget'ı, navigasyon aktifken mevcut şeridi vurgular ve navigasyon pasifken mevcut yol için şerit düzenini gösterir. Şerit diyagramının altında, şerit rehberliğinin uygulanacağı manevraya kadar ne kadar kaldığını gösteren bir mesafe göstergesi de bulunur. Bu widget yalnızca Üst ve Alt paneller için kullanılabilir. Veriler [OpenStreetMap projesinden](https://wiki.openstreetmap.org/wiki/Key:turn) alınmıştır. Harita verisi her şerit için bir yön belirtmiyorsa, OsmAnd eksik yönleri kavşağın düzenine göre tamamlar.

Widget ayarları, varsayılan olarak etkin olan *Düz giderken küçük kavşaklarda göster* seçeneğini içerir. Bu seçenekle widget, o kavşak için sesli komut olmasa bile düz giderken geçtiğiniz her kavşakta şeritleri gösterir.


### Sonraki Dönüş {#next-turn}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Rota rehberliği widget'ı](@site/static/img/widgets/route_guidence_widgets_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Yaklaşan İÇN'ler/Favoriler ios](@site/static/img/widgets/route_guidence_widgets_ios.png)

</TabItem>

</Tabs>

Navigasyon widget'ları **Sonraki dönüş**, **Sonraki dönüş (küçük)**, **İkinci sonraki dönüş**, kullanıcı kolaylığı için herhangi bir panele yerleştirilebilir. Ancak, görüntülenen bilgiler widget türüne ve yerleşimine göre farklılık gösterir. 

Üst / Alt panellerde, Sonraki dönüş ve İkinci sonraki dönüş widget'ları Tam genişlik (satır başına bir widget) veya Yarım genişlik (satır başına iki widget) olarak görüntülenebilir. İçerik, düzene ve seçilen widget boyutuna (K / O / B) bağlıdır.

Tam genişlik gösterir:
- Birinci satır — Dönüşe mesafe + Çıkış N (varsa)
- İkinci satır — Kalkan ile yol numarası + yol/sokak adı

Yarım genişlik gösterir:
- Birinci satır — Dönüşe mesafe
- İkinci satır — Çıkış N (varsa) + kalkan ile yol numarası + yol/sokak adı

**Sonraki dönüş** büyük bir ok kullanır ve Üst / Alt panellerde Tam genişlik / Yarım genişlik düzenlerini destekler. **Sonraki dönüş (küçük)** okun yanına yerleştirilmiş mesafeyle küçük bir ok kullanır ve Sol / Sağ paneller için tasarlanmıştır. **İkinci sonraki dönüş** bir sonraki dönüşten sonraki manevrayı gösterir ve ikinci manevra yaklaşma mesafesi içindeyse etkinleşir.

### Renkli Uyarılar {#color-prompts}

Bu tablo, uyarıların etkinleştirileceği yaklaşık süreyi ve manevrayı gerçekleştirmek için okların karşılık gelen renk göstergesini göstermektedir. Daha fazla bilgi için [teknik belgelere](../../technical/algorithms/voice-prompt-triggering.md#trigger-table) veya [Sesli komutlar](../navigation/guidance/voice-navigation.md) makalesine bakın.

| Renk     | ~ Tetikleme Süresi | Mesafe   | Uyarı türü     |
| :-------- | :------------- | :--------- | :-------------- |
| 🟢 Yeşil  | 5 saniye      | Yakın | Şimdi dön        |
| 🟡 Sarı | 20 saniye     | Yaklaşıyor| `x` m sonra dön   |
| ⚪ Gri   | > 100 saniye  | Uzak    | Dönmeye hazırlan |

Aynı renk anlamı Şeritler widget'ı için de geçerlidir. Şeritler widget'ı yaklaşma süresi ayarlarına göre gösterilir ve şerit renkleri sesli komut aşamasına uyar.

<!--
### Şeritler İçin Renkli Uyarılar {#color-prompts-for-lanes}

Yaklaşma süresi ayarlarına göre bir widget görüntüler. Şeridin rengi [sesli komutlarla](../navigation/guidance/voice-navigation.md) ve manevrayı gerçekleştirmek için kalan süreyle ilişkilidir.

| Renk     | ~ Tetikleme Süresi | Mesafe    | Uyarı türü |
| :-------- | :------------- | :---------- | :---------- |
| 🟢 Yeşil  | 5 saniye      | Yakın    | [Şimdi dön](../../technical/algorithms/voice-prompt-triggering.md#trigger-table) |
| 🟡 Sarı | 20 saniye     | Yaklaşıyor | [X m sonra dön](../../technical/algorithms/voice-prompt-triggering.md#trigger-table) |
-->


## Uyarı Widget'ı {#alert-widget}

![Uyarı bilgileri widget'ları](@site/static/img/widgets/alert_information_widget.png)

**Uyarı widget'ı**, navigasyon yaparken sol alt köşede görüntülenen çeşitli uyarı türlerini birleştirir.  

- *<Translate android="true" ids="traffic_warning_speed_limit"/>, <Translate android="true" ids="show_traffic_warnings"/>, <Translate android="true" ids="show_pedestrian_warnings"/>, <Translate android="true" ids="show_cameras"/>,* ve *<Translate android="true" ids="show_tunnels"/>* gibi uyarıları açıp kapatabilirsiniz. Diğer uyarılar, widget etkinleştirilirse varsayılan olarak aktiftir.  

- *Hız Limiti* uyarı türü için, araç hızı ve GPS hızıyla daha iyi eşleşmesi için sesli komut ayarlarında <Translate android="true" ids="speed_limit_exceed"/>](../navigation/guidance/voice-navigation.md#speed-limit) değerini ayarlayabilirsiniz.  

- Çoğu uyarı ekranda görüntülenir ve 15 saniye boyunca sesli komutla duyurulur, ayrıca bir Ara Nokta, Favori Nokta veya İÇN'yi geçmek için tetikleme süresi de duyurulur. Daha fazla bilgiyi [burada](../../technical/algorithms/voice-prompt-triggering.md#trigger-table) okuyun.

| | |
|:------------|:------------|
| Etkinleştir | **<Translate android="true" ids="android_button_seq"/>** *<Translate android="true" ids="shared_string_menu,configure_profile,routing_settings_2,screen_alerts"/>* |
|  | **<Translate ios="true" ids="ios_button_seq"/>** *<Translate ios="true" ids="shared_string_menu,shared_string_settings,configure_profile,routing_settings_2,screen_alerts"/>* |


### Uyarı Türleri {#alert-types}

Uyarı türleri, **<Translate android="true" ids="driving_region"/>**'a bağlı olarak farklı bir görsel tasarıma sahiptir ve *<Translate android="true" ids="shared_string_settings"/> → <Translate android="true" ids="general_settings_2"/>* aracılığıyla yapılandırılabilir. OsmAnd, %100 aynı yol işaretlerini temsil etmeyi amaçlamaz, ancak bazı benzerliklere dikkat çeker.

| | | |
|:------------|:------------|:------------|
| Ad | Açıklama | Simge |
| *<Translate android="true" ids="show_traffic_warnings"/>* | [Trafik sakinleştirme](https://en.wikipedia.org/wiki/Traffic_calming), sürücüler, yayalar ve bisikletliler için güvenliği artırmak amacıyla fiziksel tasarım ve diğer önlemleri kullanır. | ![Uyarı trafik sakinleştirme widget'ları](@site/static/img/widgets/warnings_traffic_calming.png)  ![Uyarı trafik sakinleştirme ABD widget'ları](@site/static/img/widgets/warnings_traffic_calming_us.png)|
| *<Translate android="true" ids="show_pedestrian_warnings"/>* | [Yaya geçidi](https://en.wikipedia.org/wiki/Pedestrian_crossing) (öncelikli olarak İngiliz İngilizcesi), yayaların bir yolu, sokağı veya caddeyi geçmeleri için belirlenmiş bir yerdir. OsmAnd, kontrolsüz yaya geçidi uyarısını gösterir.  | ![Uyarı trafik sakinleştirme widget'ları](@site/static/img/widgets/warnings_pedestrian.png)  ![Uyarı trafik sakinleştirme ABD widget'ları](@site/static/img/widgets/warnings_pedestrian_us.png) |
| *<Translate android="true" ids="traffic_warning_speed_limit"/>* | Çoğu ülkede, [Yol hız limitleri](https://en.wikipedia.org/wiki/Speed_limit), yol araçlarının belirli bir yol kesiminde seyahat edebileceği yasal maksimum, orta veya minimum hızı belirler. OsmAnd'da, hızı aştığınızda uyarı gösterilir. Hız aşımı parametrelerini (0, 5, 10.. km/s) ayarlayabilirsiniz. ![Uyarı ex_speed widget'ları](@site/static/img/widgets/ex_warning_speed.png)  | ![Uyarı hız limiti widget'ları](@site/static/img/widgets/warnings_limit.png) ![Uyarı hız limiti CA widget'ları](@site/static/img/widgets/warnings_speed_limit_ca.png) ![Uyarı hız limiti ABD widget'ları](@site/static/img/widgets/warnings_speed_limit_us.png)|
| *<Translate android="true" ids="show_tunnels"/>* | Tünel, bir dağın, nehrin veya yoğun bir kentsel alanın altından geçen bir yeraltı geçididir. OsmAnd'da, *Tüneller* uyarısı tünel uzunluğu hakkında bilgiye sahiptir. Bir tüneldeyseniz, tünelin sonuna olan mesafeyi gösterir.   ![Uyarı ex_tünel widget'ları](@site/static/img/widgets/ex_warning_tunnel.png)  | ![Uyarı tünel widget'ları](@site/static/img/widgets/warnings_tunnel.png)  ![Uyarı tünel ABD widget'ları](@site/static/img/widgets/warnings_tunnel_us.png) |
| *<Translate android="true" ids="show_cameras"/>* | [Trafik denetleme kameraları](https://en.wikipedia.org/wiki/Traffic_enforcement_camera) ve [hız kameraları](https://wiki.openstreetmap.org/wiki/Tag:highway%3Dspeed_camera), hız aşımı, kırmızı ışık ihlali ve diğer yasa dışı davranışlar dahil olmak üzere trafik ihlallerini kaydeder. <br />**NOT:** Hız kamerası uyarıları bazı ülkelerde yasaktır veya yasa dışıdır. Hız kameralarını OsmAnd'dan tamamen [kaldırmak](../personal/global-settings.md#legal) için ana *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_settings,shared_string_legal,uninstall_speed_cameras"/>* bölümüne gidin.  | ![Uyarı trafik sakinleştirme widget'ları](@site/static/img/widgets/warnings_speed_camera.png)   |
| *<Translate android="true" ids="traffic_warning_stop"/>* | [Dur işareti](https://en.wikipedia.org/wiki/Stop_sign), sürücüleri tamamen durmaları ve işaretten geçmeden önce kavşağın araçlardan ve yayalardan güvenli bir şekilde boş olduğundan emin olmaları gerektiğini bildirmek için tasarlanmış bir trafik işaretidir.  | ![Uyarı dur widget'ları](@site/static/img/widgets/warnings_stop.png) |
| *<Translate android="true" ids="show_railway_warnings"/>* |Bu uyarı, ileride bir [demiryolu geçidi](https://en.wikipedia.org/wiki/Crossbuck) olduğunu gösterir. | ![Uyarı demiryolları widget'ları](@site/static/img/widgets/warnings_railways.png) ![Uyarı demiryolları CA widget'ları](@site/static/img/widgets/warnings_railways_ca.png)  ![Uyarı demiryolları ABD widget'ları](@site/static/img/widgets/warnings_railways_us.png)  |
| *<Translate android="true" ids="traffic_warning_tram"/>* | Bu uyarı, ileride bir yolun tramvay raylarını kestiği bir [tramvay geçidi](https://wiki.openstreetmap.org/wiki/Tag:railway%3Dtram_level_crossing) olduğunu gösterir. | ![Uyarı tramvay widget'ları](@site/static/img/widgets/warnings_tram.webp) |
| *<Translate android="true" ids="traffic_warning_border_control"/>* |Bu uyarı, ileride sınır kontrolü olduğunu gösterir.| ![Uyarı sınır kontrol widget'ları](@site/static/img/widgets/warnings_border_control.png)  |
| *<Translate android="true" ids="traffic_warning_hazard"/>* | [Tehlike sembolleri veya uyarı sembolleri](https://en.wikipedia.org/wiki/Hazard_symbol), elektrik akımları, zehirler ve radyoaktivite dahil olmak üzere tehlikeli maddeler, konumlar veya nesneler hakkında uyarıda bulunmak için tasarlanmış tanınabilir sembollerdir. | ![Uyarı tehlike widget'ları](@site/static/img/widgets/warnings_hazard.png)  ![Uyarı tehlike ABD widget'ları](@site/static/img/widgets/warnings_hazard_us.png) |
| *<Translate android="true" ids="traffic_warning_payment"/>* | Bu uyarı, ileride ücretli bir yol için gişe olduğunu gösterir.   ![Uyarı gişe widget'ları](@site/static/img/widgets/ex_toll_booth.png) | ![Uyarı hız limiti widget'ları](@site/static/img/widgets/warnings_limit.png) |


## Sokak Adı {#street-name}

Sokak adı widget'ı, düz bir okla **mevcut sokak adını** veya yapılacak manevrayla **bir sonraki sokak adını** gösterir. Sokak adı genellikle bir otoyol kalkanı, bir [ad](https://wiki.openstreetmap.org/wiki/Key:name), bir [ref](https://wiki.openstreetmap.org/wiki/Key:ref), bir [uluslararası ref](https://wiki.openstreetmap.org/wiki/Key:int_ref) ve bir [hedef](https://wiki.openstreetmap.org/wiki/Key:destination) içerir. 

Widget **Ayarları**'nda her zaman **mevcut sokak adını** görüntülemeyi seçebilir ve bunu [**Sonraki dönüş**](#next-turn) widget'ı ile kullanabilirsiniz. **Sonraki dönüş bilgilerini** etkinleştirirseniz, mevcut sokak adı ile bir sonraki sokak adı arasında geçiş, manevrayı gerçekleştirmek istediğiniz yere yaklaştığınızda (~20 saniye) gerçekleşir, tıpkı sesli komut [X m sonra dön](../../technical/algorithms/voice-prompt-triggering.md#trigger-table) gibi.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

 ![Sokak adı sonraki dönüş olmadan](@site/static/img/widgets/without_next_turn_and.png) ![Sokak adı sonraki dönüş ile](@site/static/img/widgets/with_next_turn_and.png) 

</TabItem>

<TabItem value="ios" label="iOS">  

 ![Sokak adı sonraki dönüş olmadan ios](@site/static/img/widgets/without_next_turn_ios.png) ![Sokak adı sonraki dönüş ile ios](@site/static/img/widgets/with_next_turn_ios.png) 

</TabItem>

</Tabs>


| | |
|:------------|:------------|
| Etkinleştir | **Android:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → <Translate android="true" ids="top_widgets_panel"/>/<Translate android="true" ids="bottom_widgets_panel"/> → Widget ekle → <Translate android="true" ids="map_widget_top_text"/>* |
|   | **iOS:** *<Translate android="true" ids="shared_string_menu,map_widget_config"/> → <Translate android="true" ids="top_widgets_panel"/>/<Translate android="true" ids="bottom_widgets_panel"/> → Widget ekle → <Translate android="true" ids="map_widget_top_text"/>* |
| Ayarlar | Her zaman **mevcut sokak adını** görüntülemeyi veya manevraya yaklaşırken **bir sonraki sokak adını** görüntülemeyi seçin |
| Dokunarak | Ayarlar (Sonraki dönüş bilgisini AÇIK/KAPALI yap) ve Sil ile bağlam menüsünü açar |


## Yaklaşan İÇN'ler / Favoriler {#approach-pois--favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Yaklaşan İÇN'ler/Favoriler android](@site/static/img/widgets/street_name_poi_widget_android.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Yaklaşan İÇN'ler/Favoriler ios](@site/static/img/widgets/street_name_poi_widget_ios.png)

</TabItem>

</Tabs>

**Yaklaşan İÇN'ler/Favoriler/Ara Noktalar** widget'ı [Sokak adı](#street-name) ile birleştirilmiştir ve rota boyunca yaklaşan ve geçen İlgi Çekici Noktaları, takip edilen parkurun Ara Noktalarını ve Favorileri görünteler.  

Adı, **noktanın simgesini** ve 2 **mesafeyi** gösterir:

- **Rota mesafesi** (üstte), takip eden rotada ne kadar mesafe kat edilmesi gerektiğini gösterir.
- **Sapma mesafesi**, en yakın rota noktasından noktanın kendisine olan düz mesafedir.

**iOS** - En yakın ara noktaya olan mesafeye ek olarak, ara noktanın bulunduğu rotanın tarafı (sol veya sağ) da görüntülenir.

| | |
|:------------|:------------|
| Etkinleştir | **Android:** *<Translate android="true" ids="shared_string_menu,get_directions,shared_string_settings,show_along_the_route,points_of_interests"/>, <Translate android="true" ids="shared_string_my_favorites"/>, <Translate android="true" ids="way_alarms"/>* |
|   | **iOS:** *<Translate ios="true" ids="shared_string_menu"/> → Navigasyonu başlat → kalem düğmesi* |
| Dokunarak | Değişiklik yok |


## İlgili Makaleler {#related-articles}

- [Ekranı Yapılandır](./configure-screen.md)
- [Harita düğmeleri](./map-buttons.md)
- [Bilgi widget'ları](./info-widgets.md)
- [Navigasyon widget'ları](./nav-widgets.md)
- [Yarıçap-cetvel ve Cetvel](./radius-ruler.md)
- [İşaretleyici widget'ları](./markers.md)
- [Hızlı Eylem](./quick-action.md)