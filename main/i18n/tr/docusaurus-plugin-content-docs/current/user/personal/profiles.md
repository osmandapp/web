---
source-hash: e731aa673b163fa8f8b94c9222e3ef3825584263789a0825611b71ac9d83ff92
sidebar_position: 4
title:  Profiller (Ayarlar)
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

OsmAnd, sürüş, bisiklet, yürüyüş ve kayak ile tekne gezintisi gibi daha özel aktiviteler dahil olmak üzere farklı aktivitelere göre uyarlanmış çeşitli varsayılan profiller sunar. Bu profiller, yaptığınız aktiviteye göre navigasyon deneyiminizi geliştirmek için tasarlanmıştır. Her profil, ayarları yapmanıza ve tercihlerinize uygun ek eklentileri dahil etmenize olanak tanıyan yapılandırılabilir seçenekler içerir.

- *Kayak* ve *Tekne* gibi belirli profiller, ilgili eklentiler etkinleştirildiğinde kullanılabilen **ek özelliklere** sahiptir.

     - Eklentiler *Menü → Eklentiler → Kayak haritası görünümü* veya *Deniz haritası görünümü* yolunu izleyerek etkinleştirilebilir.
     - Eklentilerin etkinleştirilmesi, profillere bu aktivitelerin özel gereksinimlerini karşılamak için temel özellikleri sağlar.

- **Kamyon**, **Motosiklet**, **Moped**, **Tren**, **Uçak**, **Tekne** ve **At binme** gibi bazı profillerin varsayılan olarak etkinleştirilmediğini belirtmek önemlidir.

     - Bu profillere erişmek ve bunları kullanmak için, bunları *<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles"/>* bölümünde manuel olarak etkinleştirmeniz gerekir.
     - Bu yöntem, yalnızca belirli aktiviteler için gerekli olanları etkinleştirerek düzenli ve ilgili bir profil listesi tutmaya yardımcı olur.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

- *<Translate android="true" ids="shared_string_menu,configure_profile"/>* (Haritaya göz at veya başka bir profil)
- *<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles"/>*  

![Profil ayarları Android](@site/static/img/personal/profiles/profile_settings_overview_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles"/>*

![Profil ayarları iOS](@site/static/img/personal/profiles/profile_settings_ios.png)

</TabItem>

</Tabs>


## Profil Yapılandırması {#profile-configuration}

:::caution Ayarları yalnızca belirli bir profile uygulama
Tüm ayarlar yalnızca o anda seçili olan uygulama profiline uygulanır.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Profil ayarları Android](@site/static/img/personal/profiles/profile_settings_menu_1_andr.png)  ![Profil ayarları Android](@site/static/img/personal/profiles/profile_settings_menu_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Profil ayarları iOS](@site/static/img/personal/profiles/profile_settings_menu_2_ios.png)

</TabItem>

</Tabs>

Bu bölüm, görünüm, navigasyon seçenekleri, harita gösterimi, ayarlar menüsü ve profil ekranı ile ilgili tüm ayarları içerir.


### Ücretsiz Bulut Yedekleme {#free-cloud-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_profile"/>*

![Favori klasörü işlevleri Android](@site/static/img/personal/profile_settings_free_backup_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles"/>*

![Favori işlemleri iOS](@site/static/img/personal/profile_settings_free_backup_ios.png)

</TabItem>

</Tabs>

OsmAnd, uygulama profil ayarlarınızı OsmAnd Cloud'a [yedeklemenize](../personal/osmand-cloud.md#osmand-start) olanak tanır, böylece yapılandırmalarınız güvenli bir şekilde saklanır ve Android, iOS ve Web sürümleri arasında kolayca geri yüklenebilir. Bu yedekleme özelliği, cihaz arızası veya uygulama yeniden yüklemesi durumunda ayarlarınızı korur. [OsmAnd Start](../personal/osmand-cloud.md#osmand-start) kullanarak bu özel plandan yararlanabilirsiniz.  

*Ücretsiz Ayarlar Yedeklemesi*'ni kullanmak için bir [OsmAnd Cloud](../personal/osmand-cloud.md#login) hesabınızın olması gerekir. Bir *OsmAnd Pro* aboneliğiniz veya aktif bir *OsmAnd Cloud* hesabınız varsa, promosyon afişi görüntülenmez.


## Genel Ayarlar {#general-settings}

Bu bölüm, uygulama teması ve pusula düğmesi, harita ve profil veri birimleri ve formatları, harici giriş cihazları ve seçtiğiniz profil için en uygun yapılandırmayı oluşturmak için diğer birçok ayarı içerir.

### Görünüm {#appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_profile,general_settings_2,shared_string_appearance"/>*

![Profil genel ayarları Görünüm Android](@site/static/img/personal/profiles/profiles_appearance_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,general_settings_2,shared_string_appearance"/>*

![Profil genel ayarları Görünüm iOS](@site/static/img/personal/profiles/profiles_appearance_3_ios.webp)

</TabItem>

</Tabs>

- **<Translate android="true" ids="choose_osmand_theme"/>**. Uygulama için bir gündüz ve gece teması ayarlamanıza olanak tanır, bu bir profile veya hepsine aynı anda uygulanabilir. Bu seçenek [harita modu](../map/vector-maps.md#map-mode) ayarlarını değiştirmez.
  - *<Translate android="true" ids="dark_theme"/> teması*
  - *<Translate android="true" ids="light_theme"/> teması*
  - *<Translate android="true" ids="system_default_theme"/>*  
      Sistem temasını uygular. Varsayılan olarak ve tüm yeni kullanıcılar için, harita stili cihazınızın sistem ayarlarında seçilen açık veya koyu temaya karşılık gelir.
- **<Translate android="true" ids="rotate_map_to"/>**. Seçilen profil için [harita yönlendirme modunu](../map/interact-with-map.md#map-orientation-modes) seçmenize olanak tanır.
  - *<Translate android="true" ids="rotate_map_manual_opt"/>*
  - *<Translate android="true" ids="rotate_map_bearing_opt"/>*
  - *<Translate android="true" ids="rotate_map_compass_opt"/>*
  - *<Translate android="true" ids="rotate_map_north_opt"/>*

- **<Translate android="true" ids="map_screen_orientation"/>**. OsmAnd uygulamasında ekran konumunu ayarlar ve kilitler. Bu özellik iPad'de desteklenmez.
  - *<Translate android="true" ids="map_orientation_portrait"/>*
  - *<Translate android="true" ids="map_orientation_portrait_inverted"/>*
  - *<Translate android="true" ids="map_orientation_landscape"/>*
  - *<Translate android="true" ids="map_orientation_landscape_inverted"/>*
  - *<Translate android="true" ids="map_orientation_default"/>*  

- **[<Translate android="true" ids="screen_control"/>](../navigation/guidance/voice-navigation.md#screen-control)** (*Yalnızca Android*). Cihaz pil tüketimini azaltmak için navigasyon sırasında cihaz ekranı için seçenekleri seçebileceğiniz ekran kontrol menüsünü açar.  

- **Ekranı açık tut** (*Yalnızca iOS*). OsmAnd açıkken cihaz ekranının ne zaman açık kalacağını belirler.
  - *<Translate ios="true" ids="shared_string_system_default"/>*. Ekran, cihaz ayarlarınızda belirlenen Otomatik Kilit süresine göre kapanır.
  - *Navigasyon sırasında*. Navigasyon etkinken ekran açık kalır; navigasyon duraklatıldığında veya durdurulduğunda Otomatik Kilit süresine göre kapanır. Bu seçenek *<Translate ios="true" ids="rendering_value_browse_map_name"/>* profili için kullanılamaz.
  - *<Translate ios="true" ids="shared_string_always"/>*. OsmAnd açıkken ekran her zaman açık kalır.
  - Varsayılan olarak *<Translate ios="true" ids="rendering_value_browse_map_name"/>* profili *<Translate ios="true" ids="shared_string_system_default"/>* seçeneğini, diğer profiller ise *Navigasyon sırasında* seçeneğini kullanır.


### Birimler ve Formatlar {#units--formats}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Profil genel ayarları Birimler ve biçimler Android](@site/static/img/personal/profiles/units_formats_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Profil genel ayarları Birimler ve biçimler iOS](@site/static/img/personal/profiles/units_formats_ios.png)

</TabItem>

</Tabs>

**Birimler ve Formatlar** bölümünde, ölçü birimlerini ve formatlarını kişisel tercihlerinize ve bölgesel standartlara göre ayarlayabilir, tüm verilerin rahat ve tanıdık bir şekilde görüntülenmesini sağlayabilirsiniz.


<!--

<table>
    <thead>
        <tr>
            <th>Parameter</th>
            <th>Format</th>
            <th>Note</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td rowspan=4 align="left">**<Translate android="true" ids="driving_region"/>**</td>
            <td rowspan=2 align="left"><Translate android="true" ids="shared_string_automatic"/></td>
            <td align="left">According to the device location.</td>
        </tr>
        <tr>
            <td rowspan=2 align="left"><Translate android="true" ids="driving_region_europe_asia"/></td>
            <td align="left"><Translate android="true" ids="right_side_navigation"/>, <Translate android="true" ids="si_km_m"/></td>
        </tr>
        <tr>
            <td align="left"><Translate android="true" ids="driving_region_us"/></td>
            <td align="left"><Translate android="true" ids="right_side_navigation"/>, <Translate android="true" ids="si_mi_feet"/></td>
        </tr>
    </tbody>
</table>

-->

|  |  |  |
|:------------|:---------------|:---------------|
| **<Translate android="true" ids="driving_region"/>** | <Translate android="true" ids="shared_string_automatic"/> | <ul><li>Cihaz konumuna göre</li></ul> |
|            | <Translate android="true" ids="driving_region_europe_asia"/>   | <ul><li><Translate android="true" ids="right_side_navigation"/></li><li><Translate android="true" ids="si_km_m"/></li></ul>  |
|            | <Translate android="true" ids="driving_region_us"/>   |  <ul><li><Translate android="true" ids="right_side_navigation"/></li><li><Translate android="true" ids="si_mi_feet"/></li></ul>  |
|            | <Translate android="true" ids="driving_region_canada"/>   | <ul><li><Translate android="true" ids="right_side_navigation"/></li><li><Translate android="true" ids="si_km_m"/></li></ul>   |
|            | <Translate android="true" ids="driving_region_uk"/>  |  <ul><li><Translate android="true" ids="left_side_navigation"/></li><li><Translate android="true" ids="si_mi_meters"/></li></ul>   |
|            | <Translate android="true" ids="driving_region_japan"/>   | <ul><li><Translate android="true" ids="left_side_navigation"/></li><li><Translate android="true" ids="si_km_m"/></li></ul>   |
|            | <Translate android="true" ids="driving_region_india"/>   | <ul><li><Translate android="true" ids="left_side_navigation"/></li><li><Translate android="true" ids="si_km_m"/></li></ul>   |
|            | <Translate android="true" ids="driving_region_australia"/>   |  <ul><li><Translate android="true" ids="left_side_navigation"/></li><li><Translate android="true" ids="si_km_m"/></li></ul>  |
|  |  |  |
| **<Translate android="true" ids="routing_attr_length_name"/>** | <Translate android="true" ids="si_km_m"/> | 1 km / 1000 m |
|          | <Translate android="true" ids="si_mi_feet"/> | 0.62 mil / 3281 ft (1000 m) |
|          | <Translate android="true" ids="si_mi_meters"/> | 0.62 mil / 1000 m |
|          | <Translate android="true" ids="si_mi_yard"/> | 1094 yd / 0.62 mil (1000 m) |
|          | <Translate android="true" ids="si_nm_ft"/>, <Translate android="true" ids="si_nm_mt"/> | 0.54 nmi / 3280.84 ft / 1000 m<br/>Uzunluk birimleri, yatay mesafe değerlerine (örneğin, sürüş/rota mesafeleri ve navigasyondaki manevra mesafeleri) uygulanır. |
|  |  |  |
| **Yükseklik** | <ul><li><Translate android="true" ids="shared_string_meters"/></li><li><Translate android="true" ids="shared_string_feet"/></li></ul> | 1 m / 3.28 ft<br/>Yükseklik birimleri, Yükseklik widget'larında, Navigasyon rota bilgisinde, Parkur istatistiklerinde ve haritadaki dağ zirvesi yükseklik etiketlerinde yükseklik/yükselti değerlerine ve ilgili ölçütlere (yokuş yukarı/aşağı, yükseklik aralığı) uygulanır.<br/>Varsayılan olarak, Yükseklik Uzunluk ile senkronize edilir ve yalnızca kullanıcı manuel olarak değiştirdikten sonra bağımsız hale gelir. |
|  |  |  |
| **<Translate android="true" ids="coordinates_format"/>** | <Translate android="true" ids="dd_mm_mmmm_format"/> | Örnek: 50.12333° 19.93233° (Enlem Boylam) |
|          | <Translate android="true" ids="dd_mm_mmm_format"/> | Örnek: 50°7.393′ 19°55.941′ (Enlem Boylam)  |
|          | <Translate android="true" ids="dd_mm_ss_format"/> | Örnek: 50°7′23.6″ 19°55′56.4″ (Enlem Boylam) 23°27′30″ |
|          | <Translate android="true" ids="navigate_point_format_utm"/> | 34N 5552876 423678 (Bölge Kuzey Doğu) . [<Translate android="true" ids="utm_format_descr"/>](https://en.wikipedia.org/wiki/Universal_Transverse_Mercator_coordinate_system) |
|          | <Translate android="true" ids="navigate_point_format_mgrs"/> | Örnek: 34U DA 23678 52873 . [<Translate android="true" ids="mgrs_format_descr"/>](https://en.wikipedia.org/wiki/Military_Grid_Reference_System)  |
|          | <Translate android="true" ids="navigate_point_format_olc"/> | Örnek:  9F2X4WFJ+7W ([Açık Konum Kodu](https://en.wikipedia.org/wiki/Open_Location_Code) 9m x 14m alanı temsil eder)  |
|          | <Translate android="true" ids="navigate_point_format_swiss_grid"/> | Örnek: 2 215 227.87, 830 915.9 ([İsviçre koordinat sistemi](https://en.wikipedia.org/wiki/Swiss_coordinate_system#:~:text=The%20Swiss%20coordinate%20system%20(or,Office%20of%20Topography%20(Swisstopo).)))  |
|          | <Translate android="true" ids="navigate_point_format_swiss_grid_plus"/> | Örnek: 4 215 227.87, 1 830 915.9 ([İsviçre koordinat sistemi](https://en.wikipedia.org/wiki/Swiss_coordinate_system#:~:text=The%20Swiss%20coordinate%20system%20(or,Office%20of%20Topography%20(Swisstopo).))) |
|          | <Translate android="true" ids="navigate_point_format_maidenhead"/> | Örnek: KN29AS 19CX. [<Translate android="true" ids="maidenhead_format_descr"/>](https://en.wikipedia.org/wiki/Maidenhead_Locator_System) |
|  |  |  |
| **<Translate android="true" ids="angular_measeurement"/>** (*Android*) / **<Translate ios="true" ids="angular_units"/>** (iOS)| Derece 180° | Tüm açısal değerler 0° ila 180° ve 0° ila -180° arasında okumalara sahiptir.  |
|          | Derece 360° | Tüm açısal değerler 0° ila 360° arasında okumalara sahiptir.  |
|          | <Translate android="true" ids="shared_string_milliradians"/> | Tüm açısal değerler [miliradyan değerine](https://en.wikipedia.org/wiki/Milliradian) sahiptir.  |
|  |  |  |
| **<Translate android="true" ids="external_device_characteristic_speed"/>** | <Translate android="true" ids="si_kmh"/> | 90 km/sa  |
|          | <Translate android="true" ids="si_mph"/> | 55.92 mil/sa  |
|          | <Translate android="true" ids="si_m_s"/> | 25 m/s |
|          | <Translate android="true" ids="si_min_m"/> | 1.073 dak/m |
|          | <Translate android="true" ids="si_min_km"/> | 0.667 dak/km |
|          | <Translate android="true" ids="si_nm_h"/> | 48.59 kn |
|  |  |  |
| **<Translate android="true" ids="shared_string_volume"/>** | <Translate android="true" ids="litres"/> | Avrupa, Asya, Latin Amerika, Kanada, Japonya, Hindistan, Avustralya |
|  | <Translate android="true" ids="imperial_gallons"/> | Birleşik Krallık ve benzeri |
|  | <Translate android="true" ids="us_gallons"/> | Amerika Birleşik Devletleri |
|  |  |  |
| **<Translate android="true" ids="shared_string_temperature"/>**| <Translate android="true" ids="system_default_theme"/> |  |
|  | <Translate android="true" ids="weather_temperature_celsius"/> |  |
|  | <Translate android="true" ids="weather_temperature_fahrenheit"/> |  |
|  |  |  |
| **<Translate android="true" ids="distance_during_navigation"/>** | <Translate android="true" ids="precise"/> | *Hassas ölçümler için*, bir noktaya, bir sonraki dönüşe veya belirli bir şeride olan mesafe gibi navigasyon widget'larında mesafe bilgilerinin nasıl görüntüleneceğini seçin. |
|          | <Translate android="true" ids="round_up"/> | *Daha iyi okunabilirlik için*, navigasyon widget'larında (bir noktaya, bir sonraki dönüşe veya şeride olan mesafe) görüntülenen sayılar daha az basamağa sahip olacak şekilde aşağı yuvarlanacaktır. <br/> Örneğin: 3672 m *→* 3.6 km,&nbsp; 462 m *→* 400 m,&nbsp; 184 m *→* 150 m,&nbsp; 47 m *→* 40 m,&nbsp; 18 m *→* 15 m. |


### Diğer {#other}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_profile,general_settings_2,shared_string_other"/>*

![Profil genel ayarları Diğer Android](@site/static/img/personal/profiles/other_settings_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,general_settings_2,shared_string_others"/>*

![Profil genel ayarları Diğer iOS](@site/static/img/personal/profiles/profile_general_settings_other_ios.png)  

</TabItem>

</Tabs>

**Diğer** bölümü, OsmAnd'ın arayüzünü ve giriş kontrollerini özelleştirmek için ek profil ayarları sağlar. Bu ayarlar, harici cihazları yapılandırmanıza, animasyon tercihlerini ayarlamanıza ve tam ekran modunu açıp kapatmanıza olanak tanır.

- [<Translate android="true" ids="external_input_device"/>](../map/interact-with-map.md#external-input-devices) – OsmAnd'ı fiziksel düğmelerle çalıştırmak için *<Translate ios="true" ids="sett_wunderlinq_ext_input"/>*, *<Translate ios="true" ids="sett_generic_ext_input"/>* veya *<Translate android="true" ids="sett_parrot_ext_input"/>* gibi harici kontrol cihazlarını bağlayın.

- **<Translate android="true" ids="position_animation"/>** / **Kendi konumunu canlandır** – [Konum](../map/interact-with-map.md#my-position-and-zoom) simgesi, alınan her GPS noktasıyla (saniyede bir kez) canlanır. Özellikle hızlı hareket veya GPS sinyal dalgalanmaları sırasında hareketinde hafif bir gecikme fark edilebilir. Bu efekti *Tahmin süresi* ayarını (yalnızca Android) kullanarak ayarlayabilirsiniz: daha yüksek değerler akıcılığı artırır ancak gecikme ekler, daha düşük değerler gecikmeyi azaltır ancak hareketi daha az akıcı hale getirebilir.

- **<Translate android="true" ids="use_volume_buttons_as_zoom"/>** (*Yalnızca Android*) – Cihazınızın ses düğmelerini haritada [yakınlaştırmak](../map/interact-with-map.md#my-position-and-zoom) ve uzaklaştırmak için kullanma özelliğini etkinleştirin veya devre dışı bırakın.

- [<Translate android="true" ids="use_kalman_filter_compass"/>](../map/interact-with-map.md#rotate-by-compass) (*Yalnızca Android*) – Harita dönüşünü [kademeli hareketle](https://en.wikipedia.org/wiki/Kalman_filter) yumuşatır, ani konum değişikliklerini azaltır. Bu, küçük bir gecikme (*1 saniyeden az*) yaratır.

<!-- - [<Translate android="true" ids="use_magnetic_sensor"/>](../map/interact-with-map.md#rotate-by-compass) (*Android only*) – Uses your device’s [magnetic sensor](https://en.wikipedia.org/wiki/Kalman_filter) to stabilize map rotation, reducing abrupt changes. This also introduces a slight delay.-->

- **<Translate android="true" ids="tap_on_map_to_hide_interface"/>** (*Yalnızca Android*) – Kontrol düğmelerini ve widget'ları gizlemek için haritada boş bir alana dokunun, harita görünürlüğünü en üst düzeye çıkarın. Ayrıca hangi sistem çubuklarının gizleneceğini seçmek için ayar satırına dokunun: *<Translate android="true" ids="fullscreen_mode_status_bar"/>* (<Translate android="true" ids="fullscreen_mode_status_bar_descr"/>; varsayılan olarak kapalı) ve *<Translate android="true" ids="fullscreen_mode_navigation_bar"/>* (<Translate android="true" ids="fullscreen_mode_navigation_bar_descr"/>; varsayılan olarak açık). Gizlenen çubukları kısa süreliğine göstermek için ekranın kenarından kaydırın ve her şeyi geri getirmek için haritaya tekrar dokunun. Kamera kesiği olan bir cihazda durum çubuğu gizlendiğinde harita, kesik alanını doldurur. Ayarlar geçerli profile uygulanır ve ayarları kapattıktan sonra *<Translate android="true" ids="apply_to_all_profiles"/>* seçeneğini seçebilirsiniz.

- [<Translate android="true" ids="do_not_use_animations"/>](../map/interact-with-map.md#remove-animations) (*Yalnızca Android*) – Daha hızlı ekran geçişleri için navigasyon modunda animasyonları devre dışı bırakın.



## Navigasyon Ayarları {#navigation-settings}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_profile,routing_settings_2"/>*

![Navigasyon ayarları Android](@site/static/img/navigation/navigation_settings_overview_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,routing_settings_2"/>*  

![Navigasyon ayarları iOS](@site/static/img/navigation/navigation_settings_overview_2_ios.png)

</TabItem>

</Tabs>

Navigasyon seçeneklerine ilişkin ayrıntılı bir genel bakış için, OsmAnd'ı en uygun navigasyon deneyimi için nasıl yapılandıracağınızı açıklayan [Navigasyon Ayarları](../navigation/guidance/navigation-settings.md) makalesine bakın.

- [Navigasyon türü](../navigation/guidance/navigation-settings.md#navigation-type) - Seyahat yönteminize ve internet erişilebilirliğinize göre uygun navigasyon modunu seçin.

- [Rota parametreleri](../navigation/guidance/navigation-settings.md#route-parameters) - OsmAnd'ın rotaları nasıl hesapladığını tanımlayın, belirli yollardan kaçınma veya rota türlerini seçme tercihleri dahil.

- [Ekran uyarıları](../navigation/guidance/navigation-settings.md#screen-alerts) - Hız sınırları, dönüşler ve diğer önemli yol koşulları için gerçek zamanlı bildirimleri görüntülemek üzere *Uyarılar Widget'ı*'nı etkinleştirin.

- [Sesli komutlar](../navigation/guidance/navigation-settings.md#voice-prompts) - Seçilen bir rota boyunca sürüş veya yürüyüş sırasında sesli navigasyon talimatları almak için sesli rehberliği etkinleştirin.

- [Araç parametreleri](../navigation/guidance/navigation-settings.md#vehicle-parameters) – Doğru rota oluşturmayı sağlamak ve kısıtlı yollardan kaçınmak için maksimum hız ve araç yüksekliği gibi araca özel ayarları yapılandırın.

- [Rota çizgisini özelleştir](../navigation/guidance/navigation-settings.md#customize-route-line) – Navigasyon sırasında daha iyi görünürlük için haritada görüntülenen rota çizgisinin rengini, genişliğini ve stilini ayarlayın.

- [Navigasyon sırasında harita](../navigation/guidance/navigation-settings.md#map-during-navigation) – Haritada gerçek zamanlı konumlandırmayı görüntüleyin, rota boyunca ilerlemeyi takip edin ve önemli noktaları kullanarak yönlendirmeyi iyileştirin.

- [Ayrıntılı parkur rehberliği](../navigation/guidance/navigation-settings.md) – Rotanızı haritalanmış yollarla hizalayarak adım adım navigasyonu iyileştirin. Mevcut ayarlar: *Her Zaman Sor* veya *Her Zaman*.

:::info
*Haritaya göz at* profilinde navigasyon ayarları yoktur.  
:::


## Haritayı Yapılandır {#configure-map}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

- *<Translate android="true" ids="shared_string_menu,configure_profile,configure_map"/>*  
- *<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles"/>* *→ Haritayı yapılandır*

![Profil Haritayı yapılandır ayarları Android](@site/static/img/personal/profiles/profile_configure_map_1_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,configure_map"/>*  

![Profil Haritayı yapılandır ayarları iOS](@site/static/img/personal/profiles/profile_configure_map_ios.png)

</TabItem>

</Tabs>

[<Translate android="true" ids="configure_map"/>](../map/configure-map-menu.md) menüsü, seçilen profil için harita görüntüleme ayarlarını özelleştirmenize olanak tanır, böylece ana harita öğelerinin daha iyi görselleştirilmesini sağlar.  

Bu menü ile şunları yapabilirsiniz:

- [Favori noktalar](../personal/favorites.md), [Navigasyon işaretleri](../personal/markers.md) veya haritadaki özel [İlgi Çekici Noktalar (POI'ler)](../map/point-layers-on-map.md#points-of-interest-pois) dahil olmak üzere **önemli harita öğelerini vurgulayın**.

- Navigasyon veya analiz için üçüncü taraf parkurlar dahil olmak üzere **belirli rotaları ve GPX dosyalarını görüntüleyin**.

- [Arazi bilgileri](../plugins/topography.md), **uydu görüntüleri** veya diğer mevcut [raster haritalar](../map/raster-maps.md) gibi **ek harita katmanlarını üst üste bindirin**.

- Daha iyi seyahat planlaması için [rotaları ve durakları](../map/public-transport.md) gösteren **toplu taşıma görselleştirmesini etkinleştirin**.

- İhtiyaçlarınıza uygun farklı bir [harita stili](../map/map-styles.md) seçerek **harita görünümünü ayarlayın**.


## Ekranı Yapılandır {#configure-screen}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

- Şuraya gidin: *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*  
- Şuraya gidin: *Menü → Ayarlar → Uygulama Profili → Ekranı yapılandır*

![Ekranı yapılandır menüsü](@site/static/img/widgets/configure_screen_overview_1-1_andr.png)  ![Ekranı yapılandır menüsü](@site/static/img/widgets/configure_screen_overview_3_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*  

![Ekranı yapılandır menüsü](@site/static/img/widgets/configure_screen_overview_ios_1.png)  ![Ekranı yapılandır menüsü](@site/static/img/widgets/configure_screen_overview_ios_2.png)

</TabItem>

</Tabs>

[<Translate android="true" ids="map_widget_config"/>](../widgets/configure-screen.md), seçilen profil için haritada görüntülenecek widget'ları yapılandırmanıza olanak tanıyan bir menüdür. Bu ekranda [Bilgilendirici](../widgets/info-widgets.md) ve [Navigasyonel](../widgets/nav-widgets.md) widget'ları ve diğer öğeleri etkinleştirebilir ve yapılandırabilirsiniz.


## Profil Görünümü {#profile-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_profile,profile_appearance"/>*

![Profil görünümü](@site/static/img/personal/profiles/profile_appearance_1_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,profile_appearance"/>*  

![Profil görünümü](@site/static/img/personal/profiles/profile_appearance_1_ios_new.png)

</TabItem>

</Tabs>

**Profil görünümü** ayarları, profilinizin adını ve görsel temsilini özelleştirmenize olanak tanır. Ayrıca [Konumum](#my-location-appearance) görünümünü de buradan değiştirebilirsiniz. *Profil adı* benzersiz olmalı, *simgeler* ve *renkler* farklı profillerde aynı olabilir. Bu değişiklikler, [Rota hazırlığı](../navigation/setup/route-navigation.md) menüsü gibi uygulamanın çeşitli yerlerinde uygulanacaktır.


## Konumum Görünümü {#my-location-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,configure_profile,profile_appearance"/>*

![Konumum görünümü](@site/static/img/personal/profiles/location_appearance_andr.png)

**Konumum görünümü** ayarları, konumunuzun haritada hem sabitken (Dinlenme) hem de hareket halindeyken (Navigasyon) nasıl görüntülendiğini özelleştirmenize olanak tanır. Cihaz hızı **sıfırdan büyük** olduğunda hareket işletim sistemi tarafından algılanır.

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,profile_appearance"/>*  

![Konumum görünümü](@site/static/img/personal/profiles/location_appearance_2_ios_new.png)

**Konumum görünümü** ayarları, konumunuzun haritada hem sabitken (Dinlenme) hem de hareket halindeyken (Navigasyon) nasıl görüntülendiğini özelleştirmenize olanak tanır. Cihaz hızı **sıfırdan büyük** olduğunda hareket işletim sistemi tarafından algılanır.

**<Translate ios="true" ids="icon_size"/>**'u kullanarak, Konumum konum simgesinin boyutunu uygulamanın metin boyutundan bağımsız olarak ayarlayın. Dinlenme ve Navigasyon modları için farklı boyutlar ayarlayabilirsiniz. Boyut %50'den %300'e kadar ayarlanabilir (%50, %75, %100, %125, %150, %200, %250, %300). Varsayılan değer %100'dür. Simges boyutuna dokunarak boyut ayarlarını açın, ardından kaydırıcıyı veya + / – adım düğmelerini kullanarak değeri değiştirin. **<Translate ios="true" ids="reset_to_default"/>**'u kullanarak %100'e dönün.

</TabItem>

</Tabs>


### Görüş Açısı ve Konum Yarıçapı {#view-angle-and-location-radius}

Konumunuzla ilgili görsel öğeleri özelleştirebilir ve bunları **Dinlenme** ve **Navigasyon** konumları için ayrı ayrı veya birlikte uygulayabilirsiniz. Hem 2B hem de 3B modları için, *Görüş Açısı* ve *Konum Yarıçapı*, [navigasyon profili](#profile-appearance) için seçilen aynı renkte görüntülenir, [Konumum](../map/interact-with-map.md#my-position-and-zoom) simgesinin hemen altında.

- **<Translate android="true" ids="view_angle"/>** – Şu anda baktığınız yönü gösteren **koni şeklinde** bir alan görüntüler.  
- **<Translate android="true" ids="location_radius"/>** – Simgenizin etrafında, mevcut konumunuzun doğruluğunu temsil eden **dairesel bir alan** gösterir.


### Özel 3B Simgeler {#custom-3d-icons}

Daha kişiselleştirilmiş bir deneyim için, OsmAnd'a **özel 3B simgeler** oluşturabilir ve ekleyebilirsiniz.  

***Özel bir 3B konum simgesi nasıl eklenir:***

1. **Bir 3B model oluşturun**. Simgenizi [MTL ve OBJ formatlarında](https://en.wikipedia.org/wiki/Wavefront_.obj_file) tasarlayın.

2. **Modeli OsmAnd'a entegre edin:**  
   - Sağlanan [eklenti örneğini](https://osmand.net/uploads/plugins/model.plugin/1/model.plugin-1.osf) kullanarak [özel bir eklenti](../plugins/custom.md) geliştirin.  
   - 3B simge dosyalarınızı aşağıdaki yollara yerleştirin:  

     `..osmand/models/icon_folder_name/custom_3d_file.mtl`  
     `..osmand/models/icon_folder_name/custom_3d_file.obj`

   - Alternatif olarak, **MTL ve OBJ dosyalarını** aynı dizin yapısını kullanarak doğrudan OsmAnd klasörüne kopyalayın.  

### Harita Yönlendirme Modları {#map-orientation-modes-my-location}

**Konumum** simgesinin farklı [harita yönlendirme modlarını](../widgets/map-buttons.md#compass) kullanarak nasıl davrandığını kontrol edebilirsiniz.  

- Konum simgesi sabitken **titriyorsa veya dönüyorsa**, **Hareket Yönü Modu**'ndan ([Haritayı Yönelimle Döndür](../map/interact-with-map.md#rotate-map-by-bearing)) başka bir moda geçin.  
- *Menü → Ayarlar → Uygulama Profilleri → Profil Görünümü → Seçenekler* bölümündeki ek ayarları yapın.
- Yönelim ve yön takibi hakkında daha fazla bilgi için [Yönelim Widget'ı](../widgets/nav-widgets#bearing-widget) bölümüne bakın.  


## Kullanıcı Arayüzü Özelleştirme {#ui-customization}

<InfoAndroidOnly />

:::note Kullanılmayan eklentiler için
Kullanılmayan [eklentilerin](../plugins/index.md#configure-plugin) tüm kontrol parametrelerini gizlemek için bunları devre dışı bırakın.
:::

*<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles,ui_customization"/>*

![Profil arayüz özelleştirme Android](@site/static/img/personal/profiles/profile_ui_customization_android.png)  

Kullanıcı arayüzü özelleştirme özelliği ile [<Translate android="true" ids="shared_string_drawer"/>](../start-with/main-menu.md#customize-advanced-use-of-android), [<Translate android="true" ids="configure_map"/>](../map/configure-map-menu.md) ve [<Translate android="true" ids="context_menu_actions"/>](../map/map-context-menu.md) gibi eylemlerdeki öğe sayısını ayarlayabilirsiniz. Tüm olası öğelerden eklenen öğe sayısı hakkında bilgi, her özelliğin başlığının altında bulunabilir.


### Çekmece {#drawer}

![Profil çekmece menüsü Android](@site/static/img/personal/profiles/profile_drawer_moving_android.png)  ![Profil sıfırlama Android](@site/static/img/personal/profiles/profile_drawer_reset_item_android.png)  

- **Ana görünür öğeler** - *Kullanıcı Arayüzünü Özelleştir* bölümünde, [Çekmece'deki](../start-with/main-menu.md#customize-advanced-use-of-android) öğeleri tercihlerinize göre *yeniden sıralayabilir, gizleyebilir ve geri yükleyebilirsiniz*.

- **<Translate android="true" ids="reset_to_default"/>** - Çekmecedeki *orijinal öğe listesini* geri yükler, herhangi bir özelleştirmeyi anında geri alır.

- **<Translate android="true" ids="copy_from_other_profile"/>** - Profiller arasında tutarlı bir kurulum sağlamak için *çekmece düzenini* başka bir OsmAnd profilinden kopyalamanıza olanak tanır.

### Haritayı Yapılandırma {#configuring-the-map}

![Profil Haritayı yapılandır menüsü Android](@site/static/img/personal/profiles/profile_configure_map_visible_andr.png) ![Profil Haritayı yapılandır menüsü Android](@site/static/img/personal/profiles/profile_configure_map_show_andr.png)

- **Harita menüsünü yapılandır** - *Kullanıcı Arayüzünü Özelleştir* bölümünde, [Haritayı yapılandır](../map/configure-map-menu.md) bölümündeki öğeleri *yeniden sıralayabilir veya gizleyebilirsiniz*, bu da sık kullanılan ayarlara hızlı erişim sağlar.

- **<Translate android="true" ids="reset_to_default"/>** - Haritayı yapılandır menüsündeki *orijinal öğe listesini* geri yükler, herhangi bir değişikliği kaldırır.

- **<Translate android="true" ids="copy_from_other_profile"/>** - *Haritayı yapılandır menü düzenini* başka bir OsmAnd profilinden kopyalar.


### Bağlam Menüsü Eylemleri {#context-menu-actions}

![Profil bağlam menüsü Android](@site/static/img/personal/profiles/profile_context_menu_visible_andr.png)  ![Profil Haritayı yapılandır menüsü sıfırlama Android](@site/static/img/personal/profiles/profile_context_menu_hidden_2_andr.png)

- **Harita bağlam menüsü** - Kullanıcı Arayüzünü Özelleştir bölümünde, sık kullanılan özelliklere erişimi optimize etmek için [harita bağlam menüsündeki](../map/map-context-menu.md) öğeleri yeniden sıralayabilir veya gizleyebilirsiniz.

- **<Translate android="true" ids="reset_to_default"/>** – Harita bağlam menüsündeki *varsayılan öğe listesini* geri yükler, herhangi bir değişikliği anında geri alır.

- **<Translate android="true" ids="copy_from_other_profile"/>** – Farklı profiller arasında tutarlılığı sağlamak için *bağlam menüsü düzenini* başka bir OsmAnd profilinden kopyalar.


## Eklenti Ayarları {#plugin-settings}

:::caution Eklenti ayarlarına erişim
Eklentinin ayarlarına erişmek için önce ana menünün *Eklenti bölümünde* [**eklentiyi etkinleştirmeniz**](../plugins/index.md#enable--disable) gerekir.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles,plugin_settings"/>*  

![Profil ayarları Eklentiler Android](@site/static/img/personal/profiles/profile_plugins_1_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,plugins_menu_group"/>*

![Profil ayarları Eklentiler iOS](@site/static/img/personal/profiles/profile_plugins_1_ios.png)

</TabItem>

</Tabs>

Eklentiler uygulamanın ek özelliklerini açar ve [ücretli veya ücretsiz](../plugins/index.md#purchase) olabilir. Bazı eklentilerin kendi [ayarları](../plugins/index.md#plugin-settings) varken, diğerlerinin yoktur. OsmAnd, her profil için eklentileri ayrı ayrı yapılandırma imkanı sunar.


- **Yolculuk Kaydı**. Bu öğe, seçilen profil için [yolculuk kaydı ayarlarını](../plugins/trip-recording.md#recording-settings) açar, burada yolculuklarınızı kaydetmek için herhangi bir parametre seçebilirsiniz.

- **Hava Durumu**. Etkileşimli [Hava Durumu](../plugins/weather.md#weather-settings) harita katmanları, şehrinizdeki veya küresel haritadaki herhangi bir konumdaki sıcaklığı, hava basıncını, bulutluluğu, rüzgar hızını ve yağışı izlemenizi sağlar.

- **Sesli / Görüntülü Notlar** (*Yalnızca Android*). Bu öğe, seçilen profil için [sesli-görüntülü eklenti ayarlarını](../plugins/audio-video-notes.md#plugin-settings) açar. *Sesli/Görüntülü Notlar* eklentisi, OsmAnd'ın işlevselliğini genişleterek fotoğraf, video veya ses gibi çeşitli formatlarda notlar oluşturmanıza ve bunları coğrafi konum veya mevcut konumla ilişkilendirmenize olanak tanır.  

- **OpenStreetMap Düzenleme**. Bu öğe, seçilen profil için [OpenStreetMap düzenleme eklentisi ayarlarını](../plugins/osm-editing.md#settings) açar. OsmAnd ve OSM düzenleme eklentisi ile POI'ler oluşturarak veya değiştirerek, notlar ekleyerek veya yorumlayarak ve kaydedilen GPX parkurlarını yükleyerek OpenStreetMap.org'a katkıda bulunabilirsiniz.

- **Harici Sensörler**. *Eklenti Ayarları* bölümündeki bir öğeye dokunduğunuzda, seçilen profil için [harici sensörlerin ayarları](../plugins/external-sensors.md#sensor-settings) açılır. Harici Sensörler eklentisi, kablosuz harici sensörlerden veri okumanıza ve kaydetmenize ve bunları OsmAnd uygulamasındaki widget'ları kullanarak görüntülemenize olanak tanır.

- **Erişilebilirlik** (*Yalnızca Android*). Bu öğe, seçilen profil için [Erişilebilirlik eklentisi ayarlarını](../plugins/accessibility.md#plugin-settings) açar. Erişilebilirlik eklentisi ayarları, uygulamayı ihtiyaçlarınıza göre özelleştirmenize olanak tanır. Tüm ayarlar navigasyon süreciyle ilgilidir ve her profil için ayrı ayrı ayarlanır.

- **OsmAnd Geliştirme**. Bu menü, OsmAnd uygulamasını test amaçlı yapılandırabileceğiniz veya gelecek özellikleri keşfedebileceğiniz [OsmAnd geliştirme eklentisi ayarlarını](../plugins/development.md#plugin-settings) açar. Bu ayarlar geliştiriciler için tasarlanmıştır ve uygulamanın normal kullanımı için gerekli değildir.  

  > ***OsmAnd geliştirme eklentisinin ayarlarını değiştirmek tüm profilleri etkiler.***

- **Wikipedia**. Bu menü seçili profil için *[Wikipedia eklentisi ayarlarını](../plugins/wikipedia.md#wikipedia-settings)* açar. Makalelerin görüntüleneceği dili seçebilir, Wikipedia'dan resim indirip indirmeyeceğinizi seçebilir ve resim önbelleğini temizleyebilirsiniz. Seyahatinizde Wikipedia'ya sahip olmak, ziyaret ettiğiniz yerler hakkında bilgi sağlayarak deneyiminizi geliştirir. Çevrimdışı çalışır ve ilgi çekici noktalarla ilgili Wikipedia makalelerini doğrudan haritada görüntüler.

- **Araç Metrikleri**. Bu menü *[Araç metrikleri eklentisi ayarlarını](../plugins/vehicle-metrics.md#scanner-settings)* açar. OBD-II tarayıcısını OsmAnd'a bağlamanıza olanak tanır.

- **AIS gemi takipçisi** (Yalnızca Android). Bu menü *[AIS gemi takipçisi eklentisi ayarlarını](../plugins/ais-tracker.md#plugin-settings)* açar. Bu eklenti, AIS takipçisini OsmAnd'a bağlamanıza olanak tanır.



## Eylemler {#actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Profil eylem ayarları Android](@site/static/img/personal/profiles/profile_actions_settings_android.png)  

</TabItem>

<TabItem value="ios" label="iOS">

![Profil eylem ayarları iOS](@site/static/img/personal/profiles/profile_actions_settings_ios.png)  

</TabItem>

</Tabs>

Seçilen profille ilgili eylemler:  

- [Profili dışa aktar](https://osmand.net/docs/user/personal/import-export#export) - Seçilen profilin tüm ayarlarını OSF formatında dışa aktarır.

- **Başka bir profilden kopyala** - OsmAnd uygulamanızdaki başka bir mevcut profilden tüm ayarları kopyalar.

- **Varsayılana sıfırla** - Tüm ayarları başlangıç durumuna döndürür.

- **Profili sil**:
    - Bu eylem yalnızca *Android* için ve yalnızca *Özel bir profil* için kullanılabilir.
    - Varsayılan profiller silinemez.
    - Bir profil eklemek için *Menü → Ayarlar → Uygulama profilleri → + Yeni profil* yolunu izleyin.


## İlgili Makaleler {#related-articles}

- [Parkurları Yönet](../personal/tracks/manage-tracks.md#import--export-track)
- [Arama Geçmişi](../search/search-history.md#export-and-share)
- [Renk Paleti Şemaları](../personal/color-palette-schemes.md)