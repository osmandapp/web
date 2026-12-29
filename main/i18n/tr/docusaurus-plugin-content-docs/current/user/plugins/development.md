---
source-hash: 5acc7ffd79cb3364603ff9f8ce25067b6d406eb2b290e4de032c76fe8c9fb856
sidebar_position: 11
title:  OsmAnd Geliştirme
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



## Genel Bakış {#overview}

Uygulamanın test işlevleri OsmAnd geliştirme eklentisinde toplanmıştır. Kullanımları sizin sorumluluğunuzdadır.

OsmAnd geliştirme eklentisi, uygulamanın yeni özelliklerini denemenize veya OsmAnd'ı test için yapılandırmanıza olanak tanır: navigasyon rotalarını simüle etme, ekran oluşturma performansını kontrol etme vb. Eklenti *geliştiriciler ve deneyimli kullanıcılar* için tasarlanmıştır ve uygulamanın günlük kullanımı için gerekli değildir.  


## Gerekli Kurulum Parametreleri {#required-setup-parameters}

Geliştiriciler ve test edenler için özel özellikleri etkinleştirmek için:

1. *Ana Menü*'nün Eklentiler bölümünde OsmAnd geliştirme eklentisini [etkinleştirin](../plugins/index.md#enable--disable).
2. Eklentinin [Ayarlar menüsünde](#plugin-settings) gerekli ayarları yapın.  
3. Gerekirse **geliştirici widget'larını** etkinleştirin.  


## Eklenti Ayarları {#plugin-settings}

:::info bilgi  
OsmAnd geliştirme eklentisi ayarları geneldir ve tüm profillere uygulanır.  
:::  

Eklenti ayarlarını açmak için aşağıdaki yollardan birini kullanın:  

- *Ana Menü → Eklentiler → OsmAnd geliştirme → Ayarlar*.
- *Ana Menü → [Genel Ayarlar](../personal/global-settings.md) → Profil → OsmAnd geliştirme eklentisi ayarları*.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Geliştirme Ayarları Android](@site/static/img/plugins/development/development_settings_1_andr.webp) ![Geliştirme Ayarları 2 Android](@site/static/img/plugins/development/development_settings_2_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

![Geliştirme Ayarları iOS](@site/static/img/plugins/development/development_ios_3_new.png)

</TabItem>

</Tabs>  


### Arazi {#terrain}

- **Gölgelendirme ve eğim için raster [SQLite biçimini](../../technical/osmand-file-formats/osmand-sqlite) kullan** (*Android*). V2 oluşturma motoru kullanılırken, gölgelendirme veya eğimleri 3D Arazi haritasından hesaplamak yerine bu amaçla eski biçimdeki raster haritalar kullanılır. Oluşturmayı önemli ölçüde hızlandırabilir.


### Sorun Giderme {#troubleshooting}

- **Konumunuzu simüle edin** (*Android* / *iOS*). Konumu ve hareketi bir GPX parkuru kullanarak [simüle edin](#gpx-track-simulation).
- **<Translate ios="true" ids="battery_saving_mode"/>** (*iOS*). Bu ayar, pil tüketimini ve cihazın ısınmasını azaltmak için [harita yenileme hızını](#map-rendering-fps-widget) saniyede 20 kare ile sınırlar. Harita hareketi daha az akıcı hale gelir. Ayrıca harita simgelerinin ve etiketlerinin yumuşak belirme ve kaybolma efektini de kapatır. Android'de bu ayar [Küresel Ayarlar](../personal/global-settings.md#battery-saving-mode) bölümünde bulunur.
- **3D konum simgelerini kullan** (*iOS*). [Konumum simgesi](../personal/profiles.md#my-location-appearance) için 3D simge seçmenize olanak tanır.
- **OBD verilerini simüle et** (*Android* / *iOS*). [OBD tarayıcı](./vehicle-metrics.md) kullanımının simüle edilmesine olanak tanır.
- **<Translate android="true" ids="trace_rendering"/>** (*Android* / *iOS*). Oluşturma ve navigasyon performansını görüntüler.
- **<Translate android="true" ids="show_debug_tile"/>** (*Android* / *iOS*). Döşeme rasterleştirme hata ayıklama bilgilerini görüntüler.
- **Harita katmanlarını devre dışı bırak** (*Android*). Vektör haritasının üzerindeki tüm harita katmanlarını devre dışı bırakır (yeniden başlatma gerekir).
- **Logcat arabelleği** (*Android*). Uygulamanın ayrıntılı günlüklerini kontrol edin ve paylaşın.  
- **Basılan tuş hakkında bildirim göster** (*Android*). Tuş hakkında bir mesaj görüntüler.
- **<Translate android="true" ids="write_bearing"/>** (*Android*). <Translate android="true" ids="write_bearing_description"/>. Yön açısı (bearing), mevcut konumunuzdan hedeflediğiniz varış noktasına olan pusula yönüdür. *[Parkur kaydını](../plugins/trip-recording.md)* etkiler.  
- **<Translate android="true" ids="write_heading"/>** (*Android*). <Translate android="true" ids="write_heading_description"/>. Baş yönü (heading), mevcut konumunuzdan gerçek kuzeye doğru olan pusula yönüdür. Bu seçenek varsayılan olarak etkindir. *[Parkur kaydını](../plugins/trip-recording.md)* etkiler.
- **<Translate android="true" ids="enable_msaa"/>** (*Android*) / **<Translate ios="true" ids="enable_msaa_carplay"/>** (*iOS*). Harita oluşturmayı yumuşatmak için çoklu örnekleme kenar yumuşatmayı (MSAA) etkinleştirir. Pikselli kenarları azaltarak [Konumum simgesinin](../personal/profiles.md#my-location-appearance) ve rota çizgisinin görsel kalitesini artırır. Android'de bu seçenek hem cihazdaki harita oluşturmayı hem de [Android Auto](../navigation/auto-car.md) kullanımını etkiler. iOS'ta yalnızca [CarPlay](../navigation/car-play.md) için geçerlidir.


### Uygulama Testi {#application-testing}

- **İlk uygulama başlangıcını simüle et** (*Android*). İlk uygulama başlangıcını gösteren bayrağı ayarlar, diğer tüm ayarları değiştirmeden bırakır.  
- **Sesli yönlendirmeleri test et** (*Android*). Bir ses seçin ve anonsları oynatarak test edin.
- **<Translate ios="true" ids="show_touches"/>** (*iOS*). Ekran dokunuşlarını görsel göstergelerle vurgular.
- **Şeffaf durum çubuğu** (*Android*). Harita durum çubuğunun altında görünür hale gelir.  
- **Ücretsiz sürüm bannerını göster** (*Android*). Ücretli sürümde bile ücretsiz sürüm bannerını görüntüler.  
- **Hata ayıklama bilgilerini göster** (*Android*). Haritadaki her metnin yerleşimi hakkında grafiksel bilgi görüntüler.
- **Üst üste görüntülemeye izin ver** (*Android*). Harita metinlerinin birbirinin üzerinde görüntülenmesine izin verir.


### Dahili Algoritmalar {#internal-algorithms}

- **Güvenli mod** (*Android*). OsmAnd'ı yerel C++ kütüphanesi olmadan çalıştırır; bunun yerine harita oluşturma ve rota hesaplama için Java uygulamalarını kullanır. Yerel kütüphane başlangıç sırasında başarısız olursa uygulama otomatik olarak bu moda geçer; böylece uygulama başlayabilir ve kullanılabilir kalır. Güvenli mod etkinken harita oluşturma ve rota hesaplama belirgin şekilde daha yavaştır.
- **<Translate android="true" ids="use_spatial_search"/>** (*Android* / *iOS*). POI ve adres sorguları için [Uzamsal Arama](../search/search-all.md#spatial-search) kullanır. Bu seçenek varsayılan olarak etkindir. Standart arama motorunu kullanmak için kapatın. iOS'ta bu seçenek *<Translate ios="true" ids="shared_string_search"/>* bölümündedir.


### Bellek Ayarları {#memory-settings}

:::caution Yalnızca Android
:::  

- **Rota hesaplama için ayrılan bellek** seçeneği, uzun rotaların hesaplanması için ayrılan bellek miktarını belirlemenize olanak tanır. *Navigasyon ayarlarında* [Standart A* rota hesaplama](../navigation/guidance/navigation-settings.md#development-settings) seçiliyse bu seçeneği kullanabilirsiniz.

***Çok uzun rotaların hesaplanması:***

- Daha yüksek bellek tahsisi diğer uygulamaların performansını etkileyebilir.
- [Yayalar için 50 km'lik rotaların hesaplanması](../troubleshooting/navigation.md#calculation-of-50-km-routes-for-pedestrians)

- **Java belleği**, uygulamanın ne kadar Java belleği kullandığını gösterir ve yığın histogramı araçlarını açar: *Şimdi topla ve analiz et*, *Raporu paylaş* ve *Yüksek kullanımda topla* (varsayılan olarak kapalı). Ne zaman kullanılacaklarını öğrenmek için [Bellek Sorunları için Yığın Histogramı](../troubleshooting/crash-logs.md#heap-histogram-for-memory-problems-android) bölümüne bakın.


### Bilgi ve İstatistikler {#info-and-statistics}

:::caution Yalnızca Android
:::  

- **Ayrılan bellek**. OsmAnd uygulaması için ayrılan sistem belleğini görüntüler.  
- **Toplam yerel bellek**. Orantılı bellek dahil, uygulamaya ayrılan toplam yerel bellek miktarını görüntüler.  
- **A-GPS bilgisi**. A-GPS verilerinin en son ne zaman indirildiğini gösterir.  
- **Gündüz/gece bilgisi**.  Bugünün gün doğumu ve gün batımı saatlerini gösterir.  
- **Enerji istatistikleri (ortalama 1 / 5 / 15 dakika)**. Dakika başına pil seviyesini (%) ve 1, 5 ve 15 dakikalık aralıklardaki ortalama enerji tüketimini (mAh) görüntüler.  
- **Oluşturma istatistikleri (ortalama 1 / 5 / 15 dakika)**. Son 1k karedeki FPS, CPU (döşemeler), CPU (boşta kalma süresi) ve CPU (bekleme) ortalamaları dahil, 1, 5 ve 15 dakikalık aralıklardaki oluşturma istatistiklerini gösterir.  

**Düğme:**

- **Eklenti ayarlarını varsayılana sıfırla**. Tüm eklenti ayarlarını varsayılan değerlerine sıfırlar.

    ![Geliştirme Ayarları Android](@site/static/img/plugins/development/devplugin_stat_and.png)


## Harita Oluşturma FPS Widget'ı {#map-rendering-fps-widget}

:::info  Önemli
OsmAnd geliştirici widget'ları yalnızca OsmAnd geliştirme eklentisi etkinken ekrana eklenebilir.  
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate android="true" ids="map_widget_left,developer_widgets,map_widget_rendering_fps"/>*

![Geliştirme FPS widget'ı 1](@site/static/img/plugins/development/dev_widgets_fps_1.png) ![Geliştirme FPS widget'ı 2](@site/static/img/plugins/development/dev_widgets_fps_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate ios="true" ids="map_widget_left,developer_widgets,map_widget_rendering_fps"/>*  

![Geliştirme widget'ı iOS 2](@site/static/img/plugins/development/dev_widgets_ios_fps_2.png)

</TabItem>

</Tabs>  

[FPS Widget'ı](../widgets/info-widgets.md#map-rendering-fps), haritanın ve harita öğelerinin ne kadar hızlı görüntülendiğini ve yenilendiğini gösterir. Sayısal değer saniyedeki kare sayısı (FPS) olarak belirtilir.


## Kamera Konumu Widget'ları {#camera-position-widgets}

:::info  Önemli
OsmAnd geliştirici widget'ları yalnızca OsmAnd geliştirme eklentisi etkinken ekrana eklenebilir.  
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate android="true" ids="map_widget_left,developer_widgets"/>*  

![Kamera konumu widget'ları 1](@site/static/img/plugins/development/dev_widgets_camera.png) ![Kamera konumu widget'ları 2](@site/static/img/plugins/development/dev_widgets_camera_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate ios="true" ids="map_widget_left,developer_widgets"/>*

![Kamera konumu widget'ları 1](@site/static/img/plugins/development/dev_widgets_camera_ios.png) ![Kamera konumu widget'ları 2](@site/static/img/plugins/development/dev_widgets_camera_2_ios.png)

</TabItem>

</Tabs>  

OsmAnd haritasına gerçekçi bir görünüm kazandırmak ve Dünya'nın hem yukarıdan hem de uzaydan çekilmiş fotoğraflarıyla eşleştirmek için [Kamera konumu widget'larını](../widgets/info-widgets.md#camera-widgets) kullanabilirsiniz.  


### Kamera Eğimi {#camera-tilt}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Kamera eğimi widget'ı Android 1](@site/static/img/plugins/development/developer_widg_cam_tilt_1.png) ![Kamera eğimi widget'ı Android 2](@site/static/img/plugins/development/developer_widg_cam_tilt_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Kamera eğimi widget'ı ios 1](@site/static/img/plugins/development/developer_widg_cam_tilt_ios_1.png) ![Kamera eğimi widget'ı ios 2](@site/static/img/plugins/development/developer_widg_cam_tilt_ios_2.png)  

</TabItem>

</Tabs>  

Kamera eğimi widget'ı, kameranın (izleyicinin) merkezi görüş vektörü ile Dünya'nın hayali düz zemini arasındaki eğimi görüntüler. Varsayılan değer 90 derecedir (eğim yok).  

:::note  
Kamera eğimi, haritadaki merkez nokta (baktığımız nokta) aynı kalırken kameranın (izleyicinin) hareket ettirilmesiyle değişir. Ona olan mesafe (aslında yakınlaştırma) değişmez.
Aynı zamanda, izleyicinin hayali hareketi nedeniyle kameradan yüzeye olan mesafe değişir.
:::


### Kamera Yüksekliği {#camera-elevation}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Kamera yüksekliği widget'ı Android 1](@site/static/img/plugins/development/developer_widg_cam_elevation_1.png) ![Kamera yüksekliği widget'ı Android 2](@site/static/img/plugins/development/developer_widg_cam_elevation_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Kamera yüksekliği widget'ı ios 1](@site/static/img/plugins/development/developer_widg_cam_elevation_ios_1.png) ![Kamera yüksekliği widget'ı ios 2](@site/static/img/plugins/development/developer_widg_cam_elevation_ios_2.png)  

</TabItem>

</Tabs>  

Kamera yüksekliği widget'ı, kameranın yüzey seviyesinden yüksekliğini gösterir. Kamera yüksekliği metre / kilometre olarak belirtilir.  


### Yakınlaştırma Seviyesi {#zoom-level}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Yakınlaştırma seviyesi widget'ı Android 1](@site/static/img/plugins/development/developer_widget_zoom_2_andr.png) ![Yakınlaştırma seviyesi widget'ı Android 2](@site/static/img/plugins/development/developer_widg_zoom_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Yakınlaştırma seviyesi widget'ı ios 1](@site/static/img/plugins/development/developer_widget_zoom_ios_1_ios.png) ![Yakınlaştırma seviyesi widget'ı ios 2](@site/static/img/plugins/development/developer_widget_zoom_ios_2_ios.png)  

</TabItem>

</Tabs>  

Widget, üzerine dokunarak geçiş yapılan iki görünüme sahiptir:  

- **<Translate android="true" ids="map_widget_zoom_level"/>**. Geçerli harita yakınlaştırma seviyesini gösterir.
- **<Translate android="true" ids="map_widget_map_scale"/>**. Haritadaki bir mesafe ile yeryüzündeki karşılık gelen mesafe arasındaki geçerli oranı gösterir. Örnekler: "1 : 3 000", "1 : 3,3 M" "1: 340 K".  

:::note

- Başlangıç yakınlaştırma seviyesi (0), Dünya'nın tüm yüzeyinin (tam haritanın) ekranda görüntülendiği seviyedir ve boyutu 256 x 256 pikseldir.  
- Sonraki her yakınlaştırma seviyesi, zemine olan hayali mesafeyi yaklaşık 2 kat azaltır.

:::

### Hedefe Uzaklık {#distance-to-target}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Hedefe uzaklık widget'ı 1 Android](@site/static/img/plugins/development/developer_widg_distance_to_target_1.png) ![Hedefe uzaklık widget'ı 2 Android](@site/static/img/plugins/development/developer_widg_distance_to_target_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Hedefe uzaklık widget'ı 1 iOS](@site/static/img/plugins/development/developer_widg_distance_to_target_ios_1.png) ![Hedefe uzaklık widget'ı 2 iOS](@site/static/img/plugins/development/developer_widg_distance_to_target_ios_2.png)  
</TabItem>

</Tabs>  

Kameradan hedefe uzaklık widget'ı, kamera (izleyici) ile haritanın merkezi arasındaki mesafeyi gösterir. Bu mesafe metre / kilometre olarak görüntülenir.  


### Uydu Görüntüleri ile Karşılaştırma {#comparison-with-a-satellite-imagery}

![Karşılaştırma](@site/static/img/plugins/development/comparison.png)

OsmAnd haritasının ve Dünya yüzeyinin karşılaştırılması aşağıdaki örüntüleri ortaya koyar:  

- Maksimum bozulma büyük yakınlaştırmalarda gözlemlenir (90 derece kamera eğimi için 6-7 yakınlaştırma).  
- Kamera eğimi azaldıkça (90 dereceden 10 dereceye), haritanın bozulması artar.  
- Bozulmalar yüksek enlemlerde daha erken gözlemlenmeye başlar.

Aşağıdaki tablo, kameranın eğimi ile OsmAnd haritası bozulmalarının görünür hale geldiği hedefe uzaklık ve yakınlaştırma seviyesi hakkında bilgi içerir. Kamera hedeften uzaklaşmaya devam ederse OsmAnd haritasında gözlemlenen bozulma artacaktır.  

|Eğim (90) |Enlem |Maks. Yakınlaştırma |Yükseklik, km |Bozulma|  
|-----|-----|-----|-----|-----|
|90|26|6|5500|5%|
|90|50|6|2500|5%|
|90|66|7|1300|5%|
|**Eğim (60)** |**Enlem** |**Maks. Yakınlaştırma** |**Yükseklik, km** |**Bozulma**|
|65|26|8|1100|6.5%|
|65|50|8|800|6.5%|
|65|66|9|630|6.5%|
|**Eğim (45)** |**Enlem** |**Maks. Yakınlaştırma** |**Yükseklik, km** |**Bozulma**|
|45|26|9|350|7.5%|
|45|50|9|320|7.5%|
|45|66|8|210|7.5%|
|**Eğim (20)** |**Enlem** |**Maks. Yakınlaştırma** |**Yükseklik, km** |**Bozulma**|
|20| 26|12|30|10%|
|20| 50|11|30|10%|
|20| 66|11|30|10%|


## Bellek Bilgisi Widget'ı {#memory-info-widget}

Bu widget, OsmAnd kullanırken cihaz belleği kullanımıyla daha kullanışlı ve bilgilendirici bir etkileşim sağlamak için özel olarak tasarlanmıştır. Uygulama tarafından kullanılan farklı bellek türlerini kolay ve hızlı bir şekilde izlemenize olanak tanır; bu, OsmAnd'ı navigasyon için kullanırken özellikle faydalıdır. Widget hakkında daha fazla bilgiyi [Bilgi widget'ları](../widgets/info-widgets.md#memory-info) makalesinde okuyun.


## GPX-Parkur Simülasyonu {#gpx-track-simulation}

OsmAnd, cihazınızın konumunu ve hareketini bir GPX parkuru kullanarak simüle etme olanağı sunar. Bu amaçla, OsmAnd geliştirme eklentisi [ayarlarındaki](#plugin-settings) *<Translate android="true" ids="simulate_location_by_gpx"/>* seçeneğini kullanın:  

- *<Translate android="true" ids="simulate_location_by_gpx"/>* seçeneğine dokunun.  
- Cihazın konumunu ve hareketini simüle etmek için bir parkur seçin.
- Hareket simülasyon hızını seçin.
- Başlat düğmesine dokunun.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Geliştirme Ayarları Android](@site/static/img/plugins/development/simulate_position_andr_1.png) ![Geliştirme Ayarları Android](@site/static/img/plugins/development/simulate_position_andr_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Geliştirme Ayarları iOS](@site/static/img/plugins/development/development_plugin_choose_track_1_ios.png) ![Geliştirme Ayarları iOS](@site/static/img/plugins/development/development_plugin_choose_track_ios.png)  

</TabItem>

</Tabs>  

Simülasyonu çalıştırdıktan sonra, uygulamanın ana ekranında navigasyon işaretinin GPX parkuruna göre hareket ettiğini göreceksiniz. *Konumum* (cihazın simüle edilmiş coğrafi konumu) ile haritanın merkezini eşitlemek için [konumum düğmesine](../map/interact-with-map.md#my-position-and-zoom) dokunun.  
Cihazınızın hareket simülasyonunu durdurmak için OsmAnd geliştirme [ayarlarına](#plugin-settings) geri dönün ve **konumunuzu simüle edin** seçeneğinde **durdur**'a dokunun.

- *<Translate android="true" ids="simulate_location_by_gpx"/>* ayrıca **[Hızlı eylem menüsü](../widgets/quick-action.md#navigation)** üzerinden de erişilebilir.
- Simülasyon sırasında konum hareket hızı kaydedilen hıza (1) eşit veya daha hızlı (x2, x3, x4) ayarlanabilir.
- OsmAnd geliştirme eklentisini etkinleştirmeden de [navigasyon menüsünden](../navigation/setup/route-navigation.md#simulated-navigation) bir GPX parkuru boyunca hareketi simüle edebilirsiniz. Bu durumda konumunuz parkurla eşitlenmez.


## İlgili Makaleler {#related-articles}

- [Harita ile Etkileşim](../../user/map/interact-with-map.md)
- [Genel Ayarlar](../../user/personal/global-settings.md)
- [Vektör Haritalar (Harita Stilleri)](../../user/map/vector-maps.md)