---
source-hash: 826b12381bc895622c88f7a76f874d0b5b9e02a1050b38fab5ed095a14ceb753
sidebar_position: 5
title:  İz Görünümü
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

**İz Görünümü** özelliği, kullanıcıların izlerin haritada nasıl görüntülendiğini özelleştirmesine olanak tanır. Buna renk, genişlik, çizgi stili (yalnızca Android), yön göstergeleri ve diğer görsel öğelerin ayarlanması dahildir. İz görünümünü özelleştirmek, birden fazla izi ayırt etmeye, belirli rotaları vurgulamaya ve harita okunabilirliğini iyileştirmeye yardımcı olur.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![İz Görünümü genel bakış Android](@site/static/img/map/track-appear-and-1.png)  ![İz menüsü Görünüm Android](@site/static/img/map/track_appearence_1_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">

![İz menüsü Görünüm iOS](@site/static/img/map/track_appearence_1_ios.png) ![İz menüsü Görünüm iOS](@site/static/img/map/track_appearence_2_ios.png)  

</TabItem>

</Tabs>


## Menüye Erişim {#access-to-the-menu}

İz görünümünü aşağıdaki yöntemlerden birini kullanarak değiştirebilirsiniz:

- **Yerlerim'den**. *Menü → Yerlerim → İzler*'i açın, bir iz seçin, [iz bağlam menüsündeki](../../map/tracks/track-context-menu.md#overview) *Görünüm simgesine* dokunun.
- **Haritadan**. Doğrudan haritadaki bir ize dokunun, ardından *Genel Bakış bölümündeki* *Görünüm simgesine* dokunun.
- **İz kaydından**. Şu anda kaydedilen izin görünümünü [iz kaydı bağlam menüsü](../../plugins/trip-recording.md#current-track-recording) aracılığıyla değiştirin.  
- **Haritayı Yapılandır menüsünden**. *<Translate android="true" ids="shared_string_menu,configure_map,show_gpx"/> →* **&#8942;** *→ <Translate android="true" ids="change_appearance"/>* öğesine gidin ve görüntülenen izler için ayarlamalar yapın.


## İz Görünümü Ayarları {#track-appearance-settings}

### Renk {#color}

:::tip satın almalar
Bazı ayarları yalnızca *OsmAnd Pro* ile kullanabilirsiniz. <a href="https://osmand.net/docs/user/purchases/android#free-and-paid-features">Android</a> ve <a href="https://osmand.net/docs/user/purchases/ios#free-and-paid-features">iOS</a> Ücretsiz ve Ücretli özellikler.
:::

![Görünüm](@site/static/img/map/appearance_color_andr.png) ![Renklandırma Bağlam Menüsü iOS](@site/static/img/map/colorisation_ios.png)

İz rengini manuel olarak ayarlayabilir veya **renk tabanlı veri görselleştirmesi** (örn. hız, rakım, eğim) kullanabilirsiniz. Bir izde belirli veriler eksikse, OsmAnd eksik bölümleri gri renkte görüntüler.

**Mevcut Renk Seçenekleri:**

- Ücretsiz ayarlar: *<Translate android="true" ids="track_coloring_solid"/> renk*, *<Translate android="true" ids="shared_string_speed"/>* (kaydedilmişse) ve *<Translate android="true" ids="altitude"/>* (kaydedilmişse).   
- [Pro özelliği](../../purchases/index.md): *<Translate android="true" ids="shared_string_slope"/>*, *<Translate android="true" ids="routeInfo_roadClass_name"/>*, *<Translate android="true" ids="routeInfo_surface_name"/>*, *<Translate android="true" ids="routeInfo_smoothness_name"/>*, *<Translate android="true" ids="routeInfo_winter_ice_road_name"/>*, *<Translate android="true" ids="routeInfo_surface_name"/>*, *<Translate android="true" ids="routeInfo_horse_scale_name"/>*.  

iOS'ta **Renklandırma listesi** bir bağlam menüsü olarak açılır. Öğeler üç durumda görünebilir: 
1. <Translate ios="true" ids="shared_string_enabled"/>. Mevcut ize uygulanabilir.
2. <Translate ios="true" ids="weather_update_disabled"/>. İz gerekli veriyi içermiyor.
3. PRO. Mevcut iz için kullanılabilir ancak abonelik gerektirir; dokunulduğunda [<Translate ios="true" ids="purchase_dialog_title"/> ekranı](https://osmand.net/docs/user/purchases/ios) açılır.

Rota çizgisi görünümünü özelleştirme hakkında daha fazla bilgi için [Navigasyon sırasında harita ekranı](../../navigation/guidance/map-during-navigation.md#color) ve özel bir renk seçme ve oluşturma hakkında bilgi için [Renk şemaları](../../personal/color-palette-schemes.md#tracks-routes) bölümüne bakın.

### Renk Paleti Düzenleyici {#color-palette-editor}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android"> 

![Renk Paletleri Düzenleyici](@site/static/img/map/gradient_palettes_1.png) ![Renk Paletleri Düzenleyici ](@site/static/img/map/gradient_palettes_2.png) 

</TabItem>

<TabItem value="ios" label="iOS">

![Renk Paletleri Düzenleyici](@site/static/img/map/gradient_palettes_1_ios.png) ![Renk Paletleri Düzenleyici ](@site/static/img/map/gradient_palettes_2_ios.png)  

</TabItem>

</Tabs>

Hız, Rakım veya Eğim'e göre bir iz renklendirirken, renklerin iz boyunca nasıl uygulandığını tanımlamak için kendi paletlerinizi kullanabilirsiniz.

*Tüm renkler ekranı* mevcut paletleri görüntüler. Bir paletin yanındaki üç nokta menüsüne dokunarak:
- Yeniden adlandırın.
- Düzenleyin.
- Kopyalayın.
- Kaldırın. Bir paleti kaldırmak onay gerektirir.

Tüm renkler ekranındaki + düğmesine dokunun. İki tür palet mevcuttur:
- **<Translate android="true" ids="gradient_range_type_relative"/>** — renkler izin minimum, ortalama ve maksimum değerlerine göre otomatik olarak ölçeklenir.
- **<Translate android="true" ids="gradient_range_type_fixed"/>** — renkler belirli mutlak sayılara atanır (örneğin, 50 km/s). Değerler manuel olarak düzenlenebilir. Birimler [sistem ayarlarını](../../personal/profiles.md#units--formats) takip eder. Renk ölçeği farklı izlere uygulandığında otomatik olarak yeniden ölçeklenmez.

:::info Pro özelliği
Özel paletler oluşturmak bir [**OsmAnd Pro**](../../purchases/index.md) ücretli özelliktir <ProFeature />.
:::

Renk paleti şemaları hakkında veri formatı ve izlerde ve rotalarda kullanımı hakkında daha fazla bilgi için [Renk paleti şemaları makalesine](../../personal/color-palette-schemes.md#tracks-routes) bakın.

Bir palet oluştururken veya düzenlerken, düzenleyici ekranı şunları içerir:
- Ekranın üst kısmında bir renk ölçeği önizlemesi.
- Renk ölçeğinin altında seçilebilir değer düğmeleri (örneğin, 50, 100, 150, Veri yok).
- Yeni bir adım eklemek için bir + düğmesi.
- Bir Değer alanı.
- Renk seçim seçenekleri. Palet dosyaları hakkında daha fazla bilgi için.
- Seçilen değer için bir Adımı Kaldır seçeneği.
- Bir Kaydet düğmesi.

Uygulama çubuğundaki geri alma simgesini kullanarak son eylemi geri alabilirsiniz. Düzenleyiciyi kapatmak için Kapat'a dokunun. Değişiklikler yapılmışsa, kapatmadan önce bir onay diyaloğu görünür.


### Genişlik {#width}

![İz menüsü Görünüm İz Kalınlığı Android](@site/static/img/map/track_appearance_menu_track_thickness_android.png)   ![İz Görünümü](@site/static/img/map/track_appearance_width_andr.png)  

Uygulamanın çeşitli menülerinde izin görünümünü özelleştirebilirsiniz:

- [*İz → Görünüm*](../../personal/tracks/manage-tracks.md#track-folder).
- [*Navigasyon ayarları → Rota çizgisini özelleştir*](../../navigation/guidance/navigation-settings.md#customize-route-line).
- [*Yerlerim → İzler sekmesi → herhangi bir klasör → Varsayılan görünüm*](../../personal/tracks/manage-tracks.md#track-folder).

Haritada görünürlüğü artırmak için iz genişliğini ayarlayın.

- **Ön ayarlı seçenekler**: **İnce, Orta** ve **Kalın**.

- **Özel genişlik**: Bir kaydırıcı kullanarak 1 ila 24 piksel arasında ayarlanabilir.

- **Profile dayalı genişlik**: *Navigasyon ayarları → [Rota Çizgisini Özelleştir](../../navigation/guidance/navigation-settings.md#customize-route-line)* aracılığıyla ayarlanabilir.


### Çizgi Stili {#line-style}

<InfoAndroidOnly />

![İz Görünümü Çizgi stili Android](@site/static/img/map/line_style_map.webp) ![İz Görünümü Çizgi stili Android](@site/static/img/map/line_style_andr.webp)  

Çizgi stili, iz çizgisinin haritada nasıl çizileceğini belirler.

- **<Translate android="true" ids="gpx_line_style_solid"/>** — kesintisiz bir çizgi. Varsayılan olarak kullanılır.
- **<Translate android="true" ids="gpx_line_style_dashed"/>** — kısa çizgilerden oluşan bir çizgi.
- **<Translate android="true" ids="gpx_line_style_dotted"/>** — noktalardan oluşan bir çizgi.

Kısa çizgilerin ve noktaların uzunluğu seçilen iz genişliğine göre ayarlanır. Seçilen çizgi stili GPX dosyasına kaydedilir, böylece iz paylaşıldıktan veya içe aktarıldıktan sonra bu stili korur.

*<Translate android="true" ids="gpx_line_style"/>*, [birden fazla izin görünümünü değiştirirken](#change-appearance-for-multiple-tracks) ve klasörün *<Translate android="true" ids="default_appearance"/>* bölümünde de kullanılabilir.

**Not:** *<Translate android="true" ids="gpx_line_style_dashed"/>* ve *<Translate android="true" ids="gpx_line_style_dotted"/>* yalnızca düz renkli ve [3B İz](#3d-track) görselleştirmesi olmayan bir iz için kullanılabilir. İz verilere göre renklendirildiğinde (örneğin, Hız, Rakım veya Yamaç) veya 3B İz etkinleştirildiğinde, iz kesintisiz bir çizgi olarak çizilir. Düz renge geri döndüğünüzde veya 3B İz'i kapattığınızda, seçilen çizgi stili yeniden uygulanır. *<Translate android="true" ids="gpx_line_style_dashed"/>* veya *<Translate android="true" ids="gpx_line_style_dotted"/>* uygulanırken *Renk* listesinde yalnızca düz renkler kullanılabilir.


### Bölme Aralığı {#split-interval}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![İz menüsü Görünüm Bölme aralığı Android](@site/static/img/map/split_interval_android.png)  ![Bölme aralığı Android](@site/static/img/map/split_interval_2_android.png)
</TabItem>

<TabItem value="ios" label="iOS">

![İz menüsü Görünüm Bölme aralığı](@site/static/img/map/track_appearance_menu_split_interval_android.png)  ![Bölme aralığı](@site/static/img/map/track_appearance_menu_split_interval_ios.png)

</TabItem>

</Tabs>

İzi aralıklara **mesafeye**, **zamana** veya **yokuş yukarı/yokuş aşağı** (Android) göre böleceğinizi seçin, ya da **mesafeye** veya **zamana** göre (iOS). Aralık başına ayrıntılı istatistikleri görüntülemek için [Aralıklara Göre Analiz Et](../../map/tracks/track-context-menu.md#analyze-by-intervals) bölümüne bakın (yalnızca Android).


### Yön Okları {#direction-arrows}

![İz menüsü Görünüm yön okları Android](@site/static/img/map/track_appearance_menu_direction_arrows_android.png)  

Hareket yönünü belirtmek için iz boyunca **ok işaretleri** ekler.

### Başlangıç ve Bitiş Simgeleri {#start-and-finish-icons}

![İz menüsü Görünüm başlangıç ve bitiş simgeleri Android](@site/static/img/map/track_appearance_menu_sf_icons_android.png)  

İz segmentleri için **başlangıç ve bitiş simgelerinin** gösterilip gösterilmeyeceğini seçmenizi sağlar. Çok sayıda segment içeren izler için bu simgeler harita oluşturma performansını iyileştirmek amacıyla otomatik olarak devre dışı bırakılabilir. Bu durumda gerekirse manuel olarak etkinleştirebilirsiniz.

### Boşlukları Birleştir {#join-gaps}

GPS kaybı veya kaydın duraklatılması nedeniyle kesintiye uğrayan **iz segmentlerini** birleştirir. **<Translate android="true" ids="join_segments"/>** (*Android*) veya **<Translate ios="true" ids="gpx_join_gaps"/>** (*iOS*) özelliği, seçilen GPX izindeki bu boşlukları düz çizgiler kullanarak birleştirmenize olanak tanır.

### Orijinale Sıfırla {#reset-to-original}

Tüm **iz görünümü ayarlarını** varsayılan değerlerine geri yükler.


## 3B İz {#3d-track}

:::tip Satın alma
3B İz Görselleştirmesi bir [ücretli özelliktir](../../purchases/index.md).  
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![İz menüsü Görünüm 3B görselleştirme](@site/static/img/map/3d_track_appearance_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![İz menüsü Görünüm 3B görselleştirme](@site/static/img/map/3d_track_appearance_ios.png)

</TabItem>

</Tabs>

**3B İz** özelliği, yükseklik verilerini standart 2B izlere entegre ederek üç boyutlu bir görselleştirme oluşturur. Bu işlevsellik, araziye göre izin hassas analizini sağlayan derinlik artırılmış bir temsil oluşturur. Yükseklik detaylarını dahil ederek, 3B iz, rotanın topografyası ve coğrafi bağlamı hakkında daha kapsamlı bir görünüm sunar.

### 3B İz Ayarları {#3d-track-settings}

**Duvar yüksekliği**  
Bir 3B izi, iz içindeki rakım ve diğer mevcut verilere göre veya sabit rakıma göre görselleştirebilirsiniz.

- **<Translate android="true" ids="visualized_by"/>**: &nbsp;*Rakım*, &nbsp;*Hız*, &nbsp;*Sabit Yükseklik*. 3B Sensör verileri: &nbsp;*Kalp Atış Hızı*, &nbsp;*Bisiklet Kadansı*, &nbsp;*Bisiklet Gücü*, &nbsp;*Sıcaklık*, &nbsp;*Bisiklet Hızı*.

- **<Translate android="true" ids="vertical_exaggeration"/>**. *Rakım* veya *Hız* ile görselleştirilirse, 3B iz için daha belirgin bir görselleştirme elde etmek için 3B verileri *Yok* ile *x3.0* aralığında ölçeklendirebilirsiniz.

- **<Translate android="true" ids="wall_height"/>**. *Sabit Yükseklik* ile görselleştirilirse, 3B iz için sabit yüksekliği, haritadaki yüksekliğini *Yok* ile *2000 m* aralığında tanımlayarak ayarlayın.

- [3B Rölyef](../../plugins/topography.md#3d-relief) ile birleştirebilirsiniz. 3B verilerin kaynağı rakım değilse, 3B temsil, rölyef rakımı ve hız veya kalp atış hızı gibi seçilen verilerin bir kombinasyonu olacaktır.

**<Translate android="true" ids="wall_color"/>**  
Gradyanlar veya veri tabanlı görselleştirme kullanarak **3B iz rengini** özelleştirir.  
Seçenekler şunları içerir: *Yok*, &nbsp;*Düz*, &nbsp;*Aşağı Gradyan*, &nbsp;*Yukarı Gradyan*, &nbsp;*Rakım*, &nbsp;*Eğim*, &nbsp;*Hız*.

**<Translate android="true" ids="track_line"/>**  
3B izin üstüne veya altına [vurgulanmış bir çizgi](#color) ekler.  
Seçenekler şunları içerir: *Üst*, &nbsp;*Alt*, &nbsp;*Üst ve alt*.

> **NOT**: *Uygulamanın **Android sürümü**, 3B iz görselleştirmesini kullanmak için harita oluşturma motoru [Sürüm 2 (OpenGL)](../../personal/global-settings.md#map-rendering-engine)'nin etkinleştirilmesini gerektirir.*


### Kullanım Durumları {#use-cases}

3B iz özelliği, uçuş yolunuzu görselleştirmenin daha derin bilgiler sunabileceği yamaç paraşütü gibi aktiviteler için oldukça faydalıdır. İzi 3B olarak işleyerek, analiz için değerli görsel bilgiler elde etmek üzere **Duvar Yüksekliği** ve **Duvar Rengi** gibi özelliklerden yararlanabilirsiniz.

1. **Hız ile 3B Görselleştirme**.  
    Yaygın bir kullanım durumu, hız varyasyonlarını görselleştirmek için 3B izleri kullanmaktır. Bu, yavaşladığınız veya hızlandığınız izin belirli bölümlerini belirlemenizi sağlar.  

    Eğime dayalı Duvar Rengi ile, arazinin, özellikle tepilerin ve eğimlerin hızınızı nasıl etkilediğini gözlemleyebilirsiniz. Hız ve eğim görselleştirmesinin bu kombinasyonu, aktivite boyunca performansın ayrıntılı bir şekilde anlaşılmasını sağlar.

2. **Kalp sensörü ile 3B Rölyef ile Görselleştirme**.  
    Başka bir bilgilendirici uygulama, kalp atış hızı sensör verilerini 3B rölyef haritalarıyla birleştirmektir. Bu, kalp atış hızı dalgalanmalarını doğrudan araziye eşlemenizi sağlayarak, rakım değişikliklerinin fiziksel çabanızı nasıl etkilemiş olabileceğine dair kapsamlı bir görünüm sunar.  

    Rakımı abartan 3B rölyef özelliği, 3B iz görünümünden bağımsız olarak çalışır. Kalp atış hızı ve arazi yüksekliği arasındaki korelasyonu daha iyi anlamak için iki dikey abartma parametresi ayarlanabilir.

3. **Düz dünya görünümünde İz yüksekliğini ve Eğim renk çizgisini görselleştirin.**  
    Rakım verilerini görselleştirirken, GPS hataları gibi sorunlardan kaçınmak için düz bir dünya görünümü kullanılması önerilir, bu da izin bazı bölümlerinin yer altında görünmesine neden olabilir.  

    Bu senaryoda, eğim değişiklikleri iz çizgisi boyunca ayrı ayrı görselleştirilebilirken, Duvar Rengi rakımı temsil etmek için kullanılır. Bu yöntem, potansiyel veri yanlışlıkları olsa bile, eğim ve yüksekliğin net ve doğru bir görselleştirmesini almanızı sağlar.

## Birden Fazla İz İçin Görünümü Değiştirme {#change-appearance-for-multiple-tracks}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Görünüm Android](@site/static/img/personal/tracks/my_places_tracks_change_appear_1_andr.webp)  ![Görünüm Android](@site/static/img/personal/tracks/my_places_tracks_change_appear_2_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Görünümü Değiştir](@site/static/img/map/tracks_change_appear_3_ios_new.png)  ![Görünümü Değiştir](@site/static/img/map/tracks_change_appear_default.png)

</TabItem>

</Tabs>  

[İzler](../../personal/tracks/manage-tracks.md) sekmesi, şimdiye kadar kaydedilen, oluşturulan veya içe aktarılan tüm izleri otomatik olarak görüntüler. Bunlar klasöre göre düzenlenir veya altlarında bir liste olarak görüntülenir.  

*Yerlerim → İzler*'de birden fazla izin görünümünü değiştirin:

- **Varsayılan görünümü değiştir** - Bir [klasöre](../../personal/tracks/manage-tracks.md#track-folder) iz eklendiğinde uygulanacak varsayılan ayarları yapılandırmanıza olanak tanır.
- **Orijinale sıfırla** - Bireysel iz ayarlarını geri yükler.

- [Seçim modu](../../personal/tracks/manage-tracks.md#selection-mode) - Seçilen klasördeki veya İzler sekmesindeki tüm listedeki belirli izlerin görünümünü değiştirir.
    - İzler sekmesinin sağ üst köşesindeki *üç nokta menüsüne* dokunun ve *Seç*'e dokunun.
    - Ardından ekranın üst kısmındaki *üç nokta menüsüne* dokunun ve *Görünümü Değiştir*'i seçin.  

Toplu görünüm özelleştirme seçenekleri:

- **Yön okları** - [Hareket göstergeleri](#direction-arrows) ekler.  
    Durumlar: *Değişmemiş*, &nbsp;*Orijinal*, &nbsp;*Açık*, &nbsp;*Kapalı*.

- **Başlangıç ve bitiş simgelerini göster** - İz başlangıç ve bitiş noktaları için [işaretçileri görüntüler](#start-and-finish-icons).  
    Durumlar: *Değişmemiş*, &nbsp;*Orijinal*, &nbsp;*Açık*, &nbsp;*Kapalı*.

- **Renk** – Manuel veya veri tabanlı [renklendirme](#color) uygulayın.

- **Genişlik** – Ön ayarları kullanarak veya manuel olarak [iz çizgisi genişliğini](#width) ayarlayın.

- **<Translate android="true" ids="gpx_line_style"/>** – İzin [çizgi stilini](#line-style) ayarlayın (yalnızca Android).  
    Durumlar: *<Translate android="true" ids="shared_string_unchanged"/>*, &nbsp;*<Translate android="true" ids="shared_string_original"/>*, &nbsp;*<Translate android="true" ids="gpx_line_style_solid"/>*, &nbsp;*<Translate android="true" ids="gpx_line_style_dashed"/>*, &nbsp;*<Translate android="true" ids="gpx_line_style_dotted"/>*.

- **Bölme aralığı** – Mesafe / zaman işaretleyicileri için [aralığı ayarlayın](#split-interval).  
    Durumlar: *Değişmemiş*, &nbsp;*Orijinal*, &nbsp;*Seç*: *Zaman* veya *Mesafe*.

Orijinal ve değişmemiş:

- **Orijinal** - İz dosyasındaki orijinal parametreleri geri yükler.

- **Değişmemiş** - Düzenleme oturumu sırasında mevcut ayarları korur.


## GPX Dosyalarındaki İz Renkleri {#track-colors-in-gpx-files}

OsmAnd, bir `<trk>` öğesinin `<extensions>` bölümündeki `<osmand:color>` etiketini kullanarak GPX dosyalarında **özel iz renklerini** destekler. Bu, kullanıcıların bireysel izler için renkleri tanımlamasına olanak tanır ve haritada birden fazla iz görüntülendiğinde görsel farklılaşmayı artırır.

Bir iz için renk belirtmek için aşağıdaki formatı kullanın:  

```xml
<trk>
  <name>Example Track</name>
  <extensions>
    <osmand:color>#FF0000</osmand:color>
  </extensions>
</trk>
```

- `<osmand:color>` etiketi **onaltılık renk kodlarını** kabul eder (örn. kırmızı için `#FF0000`).
- Bir GPX dosyasında birden fazla iz varsa, her iz kendi `<osmand:color>` etiketine sahip olabilir.


**OsmAnd'deki Davranış:**

1. **Varsayılan renk ataması**:  

    - Bir **GPX izi tek bir iz olarak içe aktarıldığında** (***Tek iz olarak içe aktar*** seçeneği), tüm ize **varsayılan GPX rengi** (kırmızı) atanır.  
    - OsmAnd **4.9.10 ve sonraki sürümlerinde**, bu sorun çözülmüştür; bireysel iz renkleri artık içe aktarıldığında korunur.

2. **Birleştirilmiş izler için tek renkli gösterim:**  

    - İzler ***Segmentleri Birleştir*** kullanılarak **birleştirilirse**, ortaya çıkan iz **tek bir segmentli tek bir sürekli iz** olarak kabul edilir.
    - Birleştirilmiş izler için çok renkli gösterim **desteklenmez**.
    - Birleştirilmiş iz, bireysel iz segmentleri başlangıçta farklı renklere sahip olsa bile **ana GPX rengi** (varsayılan: kırmızı) kullanılarak görüntülenecektir.

3. **Görünüm ayarlarının önceliği:**  

    - OsmAnd şu anda **yalnızca tüm iz için renk ve genişlik ayarlarını** desteklemektedir.
    - Bu görünüm ayarları **üst düzey GPX uzantılarında** saklanır.
    - Bir renk veya genişlik **üst düzeyde ayarlanırsa** (GPX dosyasında veya OsmAnd'de manuel olarak), bu ayar bireysel iz segmentlerine atanan renklerden öncelikli olacaktır.

**Çok Renkli İzler İçin Geçici Çözüm:**

- **Birden fazla iz için bireysel renkleri** korumak için, izleri birleştirmek yerine **ayrı ayrı içe aktarın**.

- **İz Görünümü Ayarları**'nda iz renklerini manuel olarak ayarlayın:

  - İzi OsmAnd'de açın.
  - **Bağlam Menüsü**'nü açmak için ize dokunun.
  - **Görünüm**'ü seçin.
  - Tercih edilen rengi seçin.

- Bu, her izin **amaçlanan renk temsilini** korumasını sağlar, GPX dosyası başlangıçta farklı renklere sahip birden fazla segment içerse bile.


## İlgili Makaleler {#related-articles}

- [Harita Bağlam menüsü](../map-context-menu.md)
- [Haritayı Yapılandır](../configure-map-menu.md)
- [Haritadaki noktalar](../point-layers-on-map.md)
- [İzler](../tracks/index.md)
- [İzler Bağlam menüsü](../tracks/track-context-menu.md)
- [Gezi Kaydı](../../plugins/trip-recording.md)