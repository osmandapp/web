---
source-hash: 5f49e7f4a7acdca8244f455851cf4e9787583b3fe4709b42885e86c6dbc08dc3
sidebar_position: 2
title: Harita Düğmeleri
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

*Yakınlaştır*, *Ara*, *Navigasyon*, *Pusula*, *Konumum*, *3D Modu* ve *Menü* dahil olmak üzere harita düğmeleri, harita ile etkileşim için birincil kontrollerdir. Her düğme, navigasyonunuzu ve harita kullanım deneyiminizi geliştirmek için belirli işlevler sunar.


## Konumum ve Yakınlaştır {#my-position-and-zoom}

![Ekran menüsünü yapılandır](@site/static/img/widgets/location_zoom_buttons.png)

Bu düğmeleri, haritanın cihazınızın ekranında nasıl görüntülendiğini kontrol etmek için kullanın:

- **Konumum**. Haritanın merkezinin cihazınızın mevcut coğrafi konumuyla senkronize olup olmadığını gösterir.
- **Yakınlaştır**. Haritanın yakınlaştırma düzeyini ayarlayarak daha fazla veya daha az ayrıntı sağlamanıza olanak tanır.
Bu düğmeleri kullanma hakkında daha fazla bilgi edinmek isterseniz, [Harita ile etkileşim kurma](../map/interact-with-map.md#my-position-and-zoom) makalesine bakabilirsiniz.


## Navigasyon {#navigation}

![Yol Tarifi düğmesi izin verir](@site/static/img/widgets/directions_button_allows.png)

**Navigasyon** düğmesi, rota planlama ve navigasyon için çok önemlidir:

- [Rota oluştur](../navigation/index.md). Rota oluşturmak için bu düğmeyi kullanın.
- [Navigasyonu başlat](../navigation/index.md). Adım adım navigasyonu başlatın.
- Navigasyon modunda, *Yol Tarifi* düğmesi varsayılan olarak görünmez ancak haritaya kısa bir dokunuşla görünür hale gelir.

*Yol Tarifi* düğmesinin gösterge durumları:

- *Gri varsayılan simge*, rotanın henüz oluşturulmadığını gösterir. Bu simgeye dokunmak [rota kurulumu](../navigation/setup/route-navigation.md) işlevini açar.
- *Mavi varsayılan simge*, rotanın oluşturulduğunu ancak navigasyonun henüz başlamadığını gösterir. Bu simgeye dokunmak [rota kurulumu](../navigation/setup/route-navigation.md#start--stop-navigation) işlevini açar.
- *Mavi ok simgesi*, navigasyonun etkin olduğunu gösterir. Bu simgeye dokunmak [mevcut rotanın ayrıntılarını](../navigation/setup/route-details.md) açar.


## Haritayı Yapılandır {#configure-map}

![Haritayı Yapılandır](@site/static/img/widgets/configure_map.png)

**Haritayı yapılandır** düğmesi, [Haritayı Yapılandır menüsüne](../map/configure-map-menu.md) erişim sağlar. Simge ayrıca [Mevcut uygulama profilini](../personal/profiles.md) yansıtır ve farklı profiller arasında geçiş yapmanızı sağlar.


## Ana Menü {#main-menu}

![Ana menü düğmesi](@site/static/img/widgets/main_menu_button.png)

[**Ana Menü**](../start-with/main-menu.md) düğmesi, [tüm uygulama özelliklerine](../start-with/main-menu.md) erişim sağlayan genel menüyü açar. Navigasyon modunda, bu düğme varsayılan olarak gizlidir ve haritaya kısa bir dokunuşla görünür hale gelir.


## Ara {#search}

![Ara düğmesi](@site/static/img/widgets/search_button.png)

Ara düğmesi, [arama özelliklerine](../search/index.md) hızlı erişim sunarak doğrudan haritadan konumları, ilgi çekici yerleri ve diğer bilgileri bulmanızı sağlar.


## Pusula {#compass}

Pusula düğmesi, haritanın cihaz ekranınızdaki yönünü gösterir. Ek bilgi için [Harita ile etkileşim kurma](../map/interact-with-map.md#map-orientation-modes) makalesine bakın.


### Harita Yönlendirme Modları {#map-orientation-modes}

- ![Pusula](@site/static/img/widgets/map_butt_manually_ios.png)  
**Manuel olarak döndürülmüş**. Bu modda, haritayı tercihinize göre [iki işaretçi hareketiyle (iki parmakla dokunma ve döndürme)](../map/interact-with-map.md#gestures) manuel olarak döndürebilirsiniz. Haritanın yönü, seyahat yönüne veya cihazın pusulasına bağlı değildir, sizin tarafınızdan belirlenir. Manuel döndürme modu varsayılan olarak ayarlanmıştır.

- ![Pusula](@site/static/img/widgets/map_butt_movem_dir_ios.png)  
**Hareket yönü**. Bu modda, harita GPS verilerinden bilinen hareket yönünüze göre yönlendirilir. Örneğin, sağa dönerseniz, harita da ekranın sağ tarafı hareket yönüne karşılık gelecek şekilde döner. Ayrıntılar için [Haritayı yönüne göre döndür](../map/interact-with-map.md#rotate-map-by-bearing) bölümüne gidin.

- ![Pusula](@site/static/img/widgets/map_butt_compas_dir_ios.png)  
**Pusula yönü**. Düğmedeki simge gerçek Kuzey'i gösterir ve harita cihazınızın pusula yönüne göre hareket eder. Bu şekilde, haritanın kuzeyi gerçek kuzeye karşılık gelir ve haritanın çevredeki araziye göre yönünü görebilirsiniz. Cihazınız mümkün olduğunca yatay konumda olmalıdır. Cihazınızda pusula sensörü yoksa, haritanın yönü değişmeden kalır.

- ![Pusula](@site/static/img/widgets/map_butt_north_up_ios.png)  
**Kuzey yukarıda**. Bu modda, harita cihazınızın üst kenarı olan Kuzey yönünde sabitlenir (sert bir kilitle). Cihazın hareket ettiği yönden bağımsız olarak, harita statik kalır ve çevrenizle ilgili konumunuzu görebilirsiniz. Haritanın otomatik veya manuel döndürmesi yoktur.

### Pusula Dokunma Davranışı {#compass-tapping-behavior}

Pusula düğmesi, harita yönünü kontrol etmek için birden fazla eylem sağlar:

- **Tek dokunuş**. [Pusula düğmesine](../widgets/map-buttons.md#compass) (ekranın sol üst köşesinde [görünür](../widgets/map-buttons.md#display-options) olduğunda) *tek dokunuş*, tüm harita yönlendirme modlarında harita yönünü anında *Kuzey'e* döndürür. Harita *Pusula yönü* modunda olsa bile, bir an için döner ve ardından o modun dinamik yönüne geri döner.

- **Çift dokunuş**. GPS yönünü takip etme veya cihazla döndürme gibi harita yönlendirme modları arasında hızlıca geçiş yapmak için [Pusula düğmesine](../widgets/map-buttons.md#compass) ( [görünür](../widgets/map-buttons.md#display-options) olduğunda) *çift dokunun*.

- **Uzun dokunuş**. [Pusula düğmesine](../widgets/map-buttons.md#compass) ( [görünür](../widgets/map-buttons.md#display-options) olduğunda) *uzun dokunuşla* tüm harita yönlendirme modlarının bir listesini açabilir ve gerekli olanı seçebilirsiniz. Bu liste [Profil ayarlarında](../personal/profiles.md#appearance) da açılabilir.


### Görüntüleme Seçenekleri {#display-options}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_buttons,default_buttons,map_widget_compass"/>*

![Pusula widget'ı](@site/static/img/widgets/map_butt_compass_widg_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons,map_widget_compass"/>*

![Pusula widget'ı](@site/static/img/widgets/map_butt_compass_widg_ios.png)

</TabItem>

</Tabs>

Düğmedeki pusula simgesi her zaman Kuzey'i gösterir. Pusula düğmesinin ekranda nasıl görüntüleneceğini seçebilirsiniz.

- **Her zaman görünür**. Düğme ekrandan kaybolmaz.
- **Her zaman gizli**. Bu durumda, harita yönünü hızlıca değiştiremezsiniz, ancak düğme ekranda yer kaplamaz.
- **Harita döndürülürse görünür**. Pusula cihazınızın üst kenarında Kuzey'i gösterirken düğme görünmez.  


## 3D Modu {#3d-mode}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_buttons,default_buttons,map_3d_mode_action"/>*  

![3D modu](@site/static/img/widgets/map_butt_3D_mode_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Şuraya gidin: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_buttons,default_buttons,map_3d_mode_action"/>*  

![3D modu](@site/static/img/widgets/map_butt_3D_mode_ios.png)

</TabItem>

</Tabs>  

- *<Translate android="true" ids="shared_string_hidden"/>*. Bir düğme için bu mod seçilirse, harita görünümünü değiştirmek için bir hareket kullanmanız gerekir. Haritanın eğimini ayarlamak için haritaya iki parmağınızla dokunun ve yukarı ve aşağı hareket ettirin.  
- *<Translate android="true" ids="shared_string_visible"/>*. Düğme her zaman harita ekranında görüntülenir.
- *<Translate android="true" ids="visible_in_3d_mode"/>*. Düğme, harita görünümünü [*iki parmakla hareket ettirme*](../map/interact-with-map.md#gestures) hareketiyle değiştirdiğinizde harita ekranında görüntülenir.  

### Ek Ayarlar {#additional-settings}

1. **Düğmeyi görüntüle**. (*Android için*) *3D Modu* düğmesinin ayarı, Yapılandırma ekranı listesinde yalnızca harita oluşturma motoru [Sürüm 2 (OpenGL)](../personal/global-settings.md#map-rendering-engine) seçiliyse görünür.

2. **Açıyı kaydeder**. 3D moda geçtikten ve açıyı bir hareketle manuel olarak değiştirdikten sonra, açı kaydedilir ve 3D modu bir sonraki etkinleştirildiğinde kullanılır. Bu seçenek yalnızca o anda seçili olan profil için kaydedilir.

3. **Taşıma**. Düğmeyi cihazınızın ekranında istediğiniz yere yerleştirebilirsiniz. Bunu yapmak için düğmeyi basılı tutun ve parmağınızı kaldırmadan istediğiniz yere sürükleyin.

4. **Düğme konumu**. Uygulama ekranındaki harita üzerindeki düğme konumu her profil için ayrı ayrı kaydedilir.

5. **Öneri**. Seçilen bölge için [Hillshade haritasını](../plugins/topography.md#hillshade-slope-and-altitude-layers) indirmeniz ve etkinleştirmeniz önerilir.


## Özel Düğmeler {#custom-buttons}

[Hızlı eylem widget'ı](./quick-action.md), çeşitli eylem türlerinin atanabileceği yapılandırılabilir bir düğmedir. Ayrıca birden fazla [Özel düğme](./quick-action.md#custom-buttons) olması da mümkündür.


## Harita Düğmesi Görünümü {#map-button-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

| Varsayılan düğmeler | Özel düğmeler |
| :--- | :--- |
| ![Harita Düğmesi Görünümü](@site/static/img/widgets/map_butt_appearance_default_andr.png) | ![Harita Düğmesi Görünümü](@site/static/img/widgets/map_butt_appearance_custom_andr.png) |

**Şuraya gidin** (Özel düğmeler için): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,quick_action_item"/>* → üç nokta menüsü → *<Translate android="true" ids="shared_string_appearance"/>*  
**Şuraya gidin** (tüm Varsayılan düğmeler için): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → üç nokta menüsü → *<Translate android="true" ids="shared_string_appearance"/>*  
**Şuraya gidin** (belirli bir Varsayılan düğme için): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → bir düğme seçin → *<Translate android="true" ids="shared_string_appearance"/>*  

</TabItem>

<TabItem value="ios" label="iOS">  

| Varsayılan düğmeler | Özel düğmeler |
| :--- | :--- |
| ![Harita Düğmesi Görünümü](@site/static/img/widgets/map_butt_appearance_default_ios.png) | ![Harita Düğmesi Görünümü](@site/static/img/widgets/map_butt_appearance_custom_ios.png) |

**Şuraya gidin** (Özel düğmeler için): *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,shared_string_quick_actions"/>* → üç nokta menüsü → *<Translate ios="true" ids="shared_string_appearance"/>*
**Şuraya gidin** (belirli bir Varsayılan düğme için): *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → bir düğme seçin → *<Translate ios="true" ids="shared_string_appearance"/>*

</TabItem>

</Tabs>

Düğmelerin görünümünü özelleştirmek, hem [Hızlı Eylem (Özel düğmeler)](../widgets/quick-action.md#button-appearance) hem de [Varsayılan düğmeler](../widgets/configure-screen.md#button-appearance) için boyutu, şekli, simgeyi ve arka plan opaklığını ayarlamanıza olanak tanır. Android'de, görünüm ayarları tüm Varsayılan düğmelere veya belirli bir Varsayılan düğmeye uygulanabilirken, iOS'ta yalnızca belirli Varsayılan düğmeler için kullanılabilir.

Düğme simgeleri şu şekilde ayarlanabilir:
- **Dinamik** – simge, mevcut eyleme veya duruma göre değişir.
- **Özel** – eklediğiniz eylemlerden bir simge seçin.
- **Belirli** – her zaman görüntülenecek sabit bir simge seçin.

Görünüm ekranı, ayarları terk etmeden önce değişikliklerinizin haritada nasıl görüneceğini görmenizi sağlayan bir önizleme içerir.


## İlgili Makaleler {#related-articles}

- [Ekranı Yapılandır](./configure-screen.md)
- [Bilgi widget'ları](./info-widgets.md)
- [Navigasyon widget'ları](./nav-widgets.md)
- [Yarıçap-cetvel ve Cetvel](./radius-ruler.md)
- [İşaretleyici widget'ları](./markers.md)
- [Hızlı Eylem](./quick-action.md)