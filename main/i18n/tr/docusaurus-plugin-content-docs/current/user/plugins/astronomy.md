---
source-hash: 0bc5d1b764cab40892d234cdb526a78904f75c7073c9a61d6b8a905043b2f4c1
sidebar_position: 3
title:  Astronomi
unlistead: true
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

:::tip Satın Alma
Astronomi eklentisi [ücretli bir özelliktir](../purchases/index.md).  
:::

Astronomi eklentisi, yıldızlar, takımyıldızlar, Güneş, Ay ve gezegenlerle doğrudan harita üzerinde bir gökyüzü katmanını görüntüler. Mevcut ve gelecekteki göksel nesnelerin konumlarını hesaplamak ve görüntülemek için çevrimdışı bir göksel katalog kullanır. Eklenti ayrıca kullanıcıların gece gökyüzünü keşfetmesine, nesneleri tanımlamasına ve gökyüzü boyunca yollarını görüntüleyerek gözlemleri planlamasına olanak tanır.

Eklenti, yerleşik yıldız kataloglarını kullanarak tamamen çevrimdışı çalışır ve internet bağlantısı olmadan bile gökyüzü keşfini mümkün kılar.


## Gerekli Kurulum Parametreleri {#required-setup-parameters}
  
Astronomi katmanını görüntülemek için aşağıdaki ayarlar gereklidir:

1. *Ana Menü*'nün *Eklentiler* bölümünden [**Astronomi** eklentisini](../plugins/index.md#enable--disable) etkinleştirin
2. **Menü → Yıldız haritası**'yı kullanarak yıldız gökyüzü, ayarlar ve zaman kontrolleri içeren özel ekranı açın.
3. Yıldız haritası ekranındaki kontrolleri kullanarak **zaman ve tarihi** seçin.
4. Yıldız haritasında gösterilenleri [**Görünümü Yapılandır**](#configure-view) kullanarak ayarlayın — örneğin, görünür nesneleri ve render yardımcısını açıp kapatın.
5. Yıldız haritası ekranının üst kısmındaki **Kapat (X)** düğmesine dokunarak Yıldız haritasından çıkın ve Dünya haritasına dönün.

Android'de eklenti her iki Harita render motoruyla da çalışır ancak OpenGL modunda en iyi performansı sağlar.

## Yıldız Haritası Ekranı {#star-map-screen}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

**Gidin:** *Etkinleştirilmiş eklenti → <Translate android="true" ids="shared_string_menu,star_map"/>* 

![Yıldız haritası ekranı](@site/static/img/plugins/starwatcher/view_new_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

**Gidin:** *Etkinleştirilmiş eklenti → <Translate ios="true" ids="shared_string_menu,star_map"/>* 

![Yıldız haritası ekranı](@site/static/img/plugins/starwatcher/view_ios.webp)

</TabItem>

</Tabs>  

Özel **Yıldız haritası ekranı**, yıldızlar, takımyıldızlar, gezegenler, Güneş ve Ay yollarıyla etkileşimli göksel kubbe gösterir. Ekranın alt kısmında şu kontroller bulunur: 
- [**Arama**](#search) — göksel nesneleri aramanıza ve gökyüzü kataloglarını ve kategorilerini taramanıza olanak tanıyan Arama ekranını açar. 
- **Zaman ve tarih** — gökyüzünü geçmişte veya gelecekte farklı anlarda gözlemlemek için tarihi ve zamanı değiştirmenize olanak tanır. Bu, gözlemleri planlamak, nesne hareketini izlemek veya gökyüzünün zamanla nasıl değiştiğini öğrenmek için faydalıdır. Özel bir tarih/zaman ayarlarsanız, çip tam tarihi ve zamanı gösterir ve yanında mevcut sistem zamanına dönmek için bir sıfırla düğmesi görünür.
- **<Translate android="true" ids="magnitude_filter"/>** — parlaklıklarına göre hangi yıldızların görüntüleneceğini sınırlamanıza olanak tanır. Kaydırıcıyı kullanarak maksimum büyüklük değerini ayarlayın. Düşük değerler yalnızca en parlak yıldızları gösterirken, yüksek değerler daha sönük yıldızları ve derin gökyüzü nesnelerini ortaya çıkarır. Bu, görsel karmaşayı azaltmaya veya çıplak gözle görüneni simüle etmeye yardımcı olur.
- **<Translate android="true" ids="zoomIn"/> / <Translate android="true" ids="zoomOut"/>** — Yıldız haritasının ölçeğini her dokunuşta bir adım olacak şekilde yumuşak biçimde değiştirir. Düğmeler Android tabletlerde ve Mac'te, <Translate android="true" ids="magnitude_filter"/> düğmesinin üzerinde tek sütun halinde gösterilir.
- [**<Translate android="true" ids="astro_configure_view"/>**](#configure-view) — nesnelerin, yolların ve referans çizgilerinin Yıldız haritasında nasıl gösterileceğini kontrol eden görüntüleme ayarlarını açar.

Ekran, konumunuzun üzerindeki tam gökyüzü yarım küresini pusula yönüyle hizalanmış olarak render eder. Yıldız haritası ekranı sürüklenerek manuel olarak döndürülebilir. Hızlı bir kaydırmadan sonra gökyüzü bir süre hareket etmeye devam eder, ardından yavaş yavaş yavaşlar. Yıldız haritasının manuel döndürülmesi, Dünya haritasının yönelimini etkilemez. Dünya haritası her zaman ayarlarınızda seçilen [harita yönelim modunu](../map/interact-with-map.md#map-orientation-modes) takip eder. Göksel nesnelere dokunarak büyüklük, doğuş/batış zamanları veya yollar gibi detayları görüntüleyin.

Yıldız haritası son görünümünü korur. Yeniden açtığınızda, uygulamayı yeniden başlattıktan sonra bile, kapattığınız andaki yön ve yakınlaştırma seviyesiyle aynı görünümü gösterir.

Yıldız haritası ayrıca pusula modu etkinleştirildiğinde cihaz yöneliminizle hizalanabilir. Bu modda, gökyüzü cihazın ivmeölçer ve pusula sensörlerine göre döner ve telefonunuzu fiziksel olarak hareket ettirerek gökyüzünü keşfetmenize olanak tanır.


## Bağlam Menüsü {#context-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Bağlam Menüsü](@site/static/img/plugins/starwatcher/context_menu_view.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Bağlam Menüsü](@site/static/img/plugins/starwatcher/context_menu_view_ios.webp)

</TabItem>

</Tabs> 

**Bağlam Menüsü**, göksel nesneler hakkında ayrıntılı bilgi ve onları gözlemlemek için araçlar sağlar. Yıldız haritasında bir göksel nesneye dokunduğunuzda açılır.

Bir nesne seçildiğinde, Yıldız haritasında kırmızı daire işaretleyiciyle vurgulanır. Günlük hareketi ayrıca bir saat halkasıyla (00–23) görselleştirilir; bu, nesnenin yerel günün her saati gökyüzünde nerede görüneceğini ve hareket yönünü gösterir.

Bağlam Menüsü ekranın alt kısmında görünür ve nesne bilgisi, hızlı eylemler ve nesnenin görünürlüğünü ve gözlem programını keşfetmek için sekmeler içerir.

### Nesne Bilgisi {#object-information}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Nesne Bilgisi](@site/static/img/plugins/starwatcher/object_view_new.png) ![Nesne Bilgisi](@site/static/img/plugins/starwatcher/object_view_2.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Nesne Bilgisi](@site/static/img/plugins/starwatcher/object_view_ios.webp) ![Nesne Bilgisi](@site/static/img/plugins/starwatcher/object_view_2_ios.webp)

</TabItem>

</Tabs>

Bağlam Menüsü'nün üst bölümü nesnenin adını ve sınıflandırmasını görüntüler. Adın altında, nesne tipi ve üst takımyıldızı veya grubu gösterilir. Örneğin:  
- **Beta Ursae Minoris** — Yıldız • Küçük Ayı
- **<Translate android="true" ids="astro_name_moon"/>** — Uydu • Dünya
- **<Translate android="true" ids="astro_name_jupiter"/>** — Gezegen • Güneş sistemi

Hızlı bilgi blokları ana gözlem parametrelerini görüntüler:  
- <Translate android="true" ids="astro_rise"/> – nesnenin ufuk üzerinde doğuş zamanı.
- <Translate android="true" ids="astro_set"/> – nesnenin ufuk altında batış zamanı.
- <Translate android="true" ids="shared_string_azimuth"/> – kuzeye göre nesnenin yönü (0°–360°).
- <Translate android="true" ids="altitude"/> – ufuk üzerindeki nesnenin yüksekliği.
- <Translate android="true" ids="shared_string_magnitude"/> – Dünya'dan görülen nesnenin parlaklığı. 
- Mesafe (*yalnızca iOS*) – Dünya'dan seçilen göksel nesneye olan uzaklık.

Bu değerler, seçilen zamana ve kullanıcının konumuna göre dinamik olarak güncellenir.

Hızlı bilgi bloklarının altında, menü nesne hakkında ek bilgi ve kaynaklar içerebilir:  
- <Translate android="true" ids="astro_offline_knowledge_base_title"/> – Wikipedia makaleleri ve derin gökyüzü katalogları içeren genişletilmiş bir veritabanını çevrimdışı kullanım için indirmenize olanak tanır. İndirdikten sonra, göksel nesneler hakkında ayrıntılı bilgi internet bağlantısı olmadan doğrudan uygulamada görüntülenebilir.
- <Translate android="true" ids="read_on_wiki"/> – Nesnenin Wikipedia makalesini tarayıcıda açar. Makale başka dillerde mevcutsa, makalede geçerli dil kodunu (örneğin `En`) içeren bir dil düğmesi görünür. Listeden başka bir dil seçmek için ona dokunun.
- <Translate android="true" ids="astro_designations"/> – Nesne için alternatif isimler ve katalog tanımlayıcılarını gösterir (örneğin, HD, HIP, NGC). Bu bölüm, yıldızlar ve derin gökyüzü nesneleri gibi katalog girdileri olan nesneler için kullanılabilir. Eğer nesnenin yaygın bir adı yoksa, bu tanımlamalardan biri birincil isim olarak kullanılır.
- <Translate android="true" ids="online_photos"/> – Seçilen göksel nesneyle ilgili mevcut fotoğrafları görüntüler.

### Eylemler {#actions}

Nesne bilgisinin altında, Bağlam Menüsü seçilen göksel nesneyle etkileşim için birkaç eylem sağlar:
- **<Translate android="true" ids="shared_string_save"/>** – Nesneyi hızlı erişim için Favoriler listenize ekler.
- **<Translate android="true" ids="astro_locate"/>** – Seçilen nesneyi Yıldız haritasının merkezine yerleştirir.
- **<Translate android="true" ids="astro_direction"/>** – Gökyüzünü gözlemlerken kendinizi yönlendirmenize yardımcı olmak için nesneye haritada yönü gösterir.
- **<Translate android="true" ids="astro_path"/>** – Nesnenin gökyüzü boyunca günlük yörüngesini görüntüler ve gün boyunca nasıl hareket ettiğini görmenize olanak tanır.

### Görünürlük Grafiği {#visibility-graph}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Görünürlük Grafiği](@site/static/img/plugins/starwatcher/visibility_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Görünürlük Grafiği](@site/static/img/plugins/starwatcher/visibility_ios_new.webp)

</TabItem>

</Tabs>

**Görünürlük** sekmesi, seçilen nesnenin 24 saatlik bir dönem boyunca gökyüzünde nasıl hareket ettiğini gösterir.

Grafik, nesnenin ufuk üzerindeki irtifasını zaman içinde görüntüler.

- Yatay eksen, 12:00'den ertesi gün 12:00'ye kadar zamanı temsil eder.
- Dikey eksen, −30° ile +90° arasında irtifayı temsil eder.

Renkli eğri, nesnenin gün boyunca irtifasını gösterir. Grafikteki yukarı ok nesnenin doğuşunu, aşağı ok ise batışını işaretler.

Grafiğin arka planı, Güneş'in konumuna göre gökyüzü durumunu temsil eder ve bu, gözlemlerin ne zaman mümkün olduğunu belirlemeye yardımcı olur.

Renkler farklı gökyüzü koşullarını temsil eder:  
- açık mavi — gündüz
- daha koyu mavi — alacakaranlık
- koyu mavi / siyah — gece

Nesnenin yörüngesinin rengi ayrıca irtifasını yansıtır:  
- sarı – gökyüzünde yüksek (en iyi görünürlük)
- turuncu – orta irtifa
- kırmızı – ufka yakın
- mor – ufuk altında (görünmez)

Hareket ettirilebilir bir gösterge, nesnenin farklı zamanlardaki konumunu keşfetmenize olanak tanır. Gösterge hareket ettirildiğinde, mevcut zaman, irtifa ve azimut değerleri güncellenir. Azimut değeri ayrıca karşılık gelen pusula yönünü içerir (örneğin, 354° Az (K)).

Grafiğin altında, önemli gözlem olayları görüntülenir: 
- **<Translate android="true" ids="astro_rise"/>** – nesnenin ufuk üzerinde doğuşu.
- **<Translate android="true" ids="astro_culmination"/>** – nesnenin en yüksek irtifaya ulaşması.
- **<Translate android="true" ids="astro_set"/>** – nesnenin ufuk altında batışı. Eğer nesne hiç doğmaz veya hiç batmazsa, karşılık gelen değerler gizlenir.

Grafik, gösterge mevcut sistem zamanında konumlandırılmış olarak açılır. Hesaplamalar için kullanılan konum, grafiğin altında gösterilir. Konum, bir şehir adı olarak görüntülenir. iOS'ta şehir adının ardından, görüntülenen zamanların saat dilimi gösterilir, örneğin `Canberra · Kyiv time (UTC+2)`. Görünürlük sekmesindeki tüm zamanlar cihazınızın saat diliminde gösterilir. Görüntülenen gün içinde saatler değişirse, her iki UTC farkı da gösterilir, örneğin `UTC+3 → UTC+2`.

### Gözlem Programı {#observation-schedule}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Gözlem Programı](@site/static/img/plugins/starwatcher/schedule_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Gözlem Programı](@site/static/img/plugins/starwatcher/schedule_ios_new.webp)

</TabItem>

</Tabs>

**Program** sekmesi, seçilen nesnenin mevcut hafta için görünürlüğünü görüntüler. Her satır bir günü temsil eder ve şunları içerir:  
- haftanın günü
- tarih
- doğuş zamanı
- batış zamanı. Eğer batış zamanı ertesi gün olursa, ⁺¹ ile işaretlenir
- o gün için küçük bir görünürlük grafiği

Mini grafik, nesnenin gün boyunca ne zaman görünür olduğunu ve irtifa değişikliklerini gösterir. Çubuğun renkli bölümü, nesnenin ufuk üzerinde olduğu dönemi temsil eder. Mini grafik, seçilen gün için 00:00 ile 23:59 arasındaki zaman aralığını temsil eder.

Program başlığındaki ok düğmelerini kullanarak haftalar arasında gezinebilirsiniz. Takvim düğmesi mevcut haftaya dönmenize olanak tanır.

iOS'ta programın altındaki not, görüntülenen zamanların saat dilimini gösterir, örneğin `Kyiv time (UTC+3)`. Program sekmesindeki tüm zamanlar cihazınızın saat diliminde gösterilir. Görüntülenen hafta içinde saatler değişirse, her iki UTC farkı da gösterilir.

<!--
## Celestial Object Info {#celestial-object-info}

![Object info popup](@site/static/img/plugins/starwatcher/object-info_new.png)

Tap any **star, planet, constellation, or Sun/Moon** on the **Star map screen** or **map overlay** to view detailed information. Selected object  is highlighted on the Star map by a red circle marker, and its daily motion is visualized by an hour ring (00–23) showing where the object will be at each hour local time and the direction of movement.

**Displayed data:**
- **Azimuth**: Direction from North (0°-360°) where the object appears in the sky
- **Altitude**: Height above horizon (0° at horizon, 90° at zenith)
- **Magnitude**: Brightness scale (-26 for Sun to +6 for faint stars; lower = brighter)
- **Rise/Set times**: When the object rises above/sets below horizon
- **Distance** (planets): Average distance from Earth in AU/km

**Wikipedia integration**: Tap **"Wikipedia"** in the info popup to open the object's page in your browser (e.g. Sirius, Orion, Venus). Works offline for cached data, online for full articles.

**Long-press** celestial objects to **pin** them as map markers with live position updates, or **share** coordinates for group stargazing.

This feature helps identify objects in real sky, plan observations, and learn astronomy facts directly from OsmAnd.
-->

## AR Yıldız Bulma (Kamera Modu) {#ar-star-finding}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![AR Görünümü](@site/static/img/plugins/starwatcher/ar_view_android.webp)

**Gidin:** *Etkinleştirilmiş eklenti → <Translate android="true" ids="shared_string_menu,star_map"/> → AR modu* 

</TabItem>

<TabItem value="ios" label="iOS">

![AR Görünümü](@site/static/img/plugins/starwatcher/ar_view_ios.webp)

**Gidin:** *Etkinleştirilmiş eklenti → <Translate ios="true" ids="shared_string_menu,star_map"/> → AR modu*

</TabItem>

</Tabs>

**Astronomi** katmanı, **cihaz kameranız** ile çalışarak **Artırılmış Gerçeklik (AR) yıldız gözlemi**'ni etkinleştirir. Telefon kameranızı gerçek gece gökyüzüne yönlendirin ve yıldızlar, gezegenler, takımyıldızlar, Güneş/Ay gerçek zamanlı olarak katmanlı olarak görüntüleyin.

**AR Yıldız Bulma nasıl çalışır:**
- **Canlı kamera görünümü**, ufuk/pusula ile hizalanmış şeffaf astronomik katmanlarla gerçek gökyüzünü gösterir
- **Kamerayı hareket ettirerek** gökyüzünü tarayın — nesneler görüş alanınıza girdiğinde vurgulanır
- **Vurgulanan nesnelere dokunarak** azimut, irtifa, büyüklük, doğuş/batış zamanları ve Wikipedia bağlantısını görüntüleyin
- **Doğru hizalama** için pusula kalibrasyonu gereklidir (gerekirse telefonu sekiz şeklinde sallayın)

AR modu, göksel nesneleri gerçek gökyüzüyle hizalamak için cihaz sensörlerini (jireskop, ivmeölçer ve pusula) kullanır.

**Mükemmel için:**
- Çıplak gözle görünmeyen sönük yıldız/gezegenleri tanımlamak
- Telefonu gökyüzünde hareket ettirerek takımyıldızları bulmak
- Yürüyüş veya kamp sırasında gerçek zamanlı gökyüzü navigasyonu


## Görünümü Yapılandır {#configure-view}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Görünümü Yapılandır](@site/static/img/plugins/starwatcher/half_state_new.png) ![Görünümü Yapılandır](@site/static/img/plugins/starwatcher/full_state.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Görünümü Yapılandır](@site/static/img/plugins/starwatcher/half_state_ios.webp) ![Görünümü Yapılandır](@site/static/img/plugins/starwatcher/full_state_ios.webp)

</TabItem>

</Tabs>

**<Translate android="true" ids="astro_configure_view"/>**, Yıldız haritasının nasıl görüntüleneceğini, görsel modları, nesneleri ve render yardımcılarını etkinleştirerek veya devre dışı bırakarak kontrol etmenize olanak tanır.

Görünümü Yapılandır'ı açmak için, Yıldız haritası ekranının sağ alt köşesindeki Görünümü Yapılandır düğmesine dokunun. Düğme, katman stili simgesi (yığılmış şekiller) ile temsil edilir ve görüntüleme ile katman ayarlarını belirtir. Görünümü Yapılandır, ana görüntüleme seçeneklerini gösteren *Yarım durumda* açılır. Paneli yukarı kaydırarak *Tam duruma* genişletin ve tüm mevcut ayarlara erişin. Görünümü Yapılandır'ı kapatmak için paneli bir kez aşağı kaydırarak Yarım duruma dönün, bir kez daha aşağı kaydırarak tamamen kapatın veya panel dışındaki harita üzerinde herhangi bir yere dokunun. Ayrıca panelin sağ üst köşesindeki Kapat (X) düğmesine dokunabilirsiniz.

### Modlar ve Eylemler {#modes-and-actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Görünümü Yapılandır](@site/static/img/plugins/starwatcher/view_with_map_new.png) ![Görünümü Yapılandır](@site/static/img/plugins/starwatcher/red_filter_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Görünümü Yapılandır](@site/static/img/plugins/starwatcher/view_with_map_ios.webp) ![Görünümü Yapılandır](@site/static/img/plugins/starwatcher/red_filter_ios.webp)

</TabItem>

</Tabs>

Bu bölüm, Yıldız haritasının ana görüntüleme modlarını kontrol eder.

- **<Translate android="true" ids="map_2d"/> / <Translate android="true" ids="map_3d"/>**. Nesne yollarıyla yansıtılmış kubbe olarak gökyüzünü gösteren göksel yol görünümü (2D) ile göksel küreyi temsil eden küre benzeri gökyüzü görünümü (3D) arasında geçiş yapar.
- **<Translate android="true" ids="shared_string_map"/>**. Yıldız haritasının altında ek Dünya haritası görünümünü etkinleştirir, göksel nesneleri gerçek coğrafi çevrenizle ilişkilendirmenize yardımcı olur.
- **<Translate android="true" ids="red_filter"/>**. Karanlık gökyüzü gözlemleri sırasında ışık kirliliğini azaltmak ve gece görüşünü korumak için tüm ekrana kırmızı renk filtresi uygular. Android'de filtre açıkken, Arama dışında durum çubuğu ve gezinme çubuğu gizlenir. Bunları kısa süreliğine göstermek için ekranın kenarından kaydırın.

### Görünür Nesneler {#visible-objects}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Görünümü Yapılandır](@site/static/img/plugins/starwatcher/solar_system.png) ![Görünümü Yapılandır](@site/static/img/plugins/starwatcher/constellations.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Görünümü Yapılandır](@site/static/img/plugins/starwatcher/solar_system_ios.webp) ![Görünümü Yapılandır](@site/static/img/plugins/starwatcher/constellations_ios.webp)

</TabItem>

</Tabs>

Bu bölüm, Yıldız haritasında hangi tür göksel nesnelerin gösterileceğini seçmenize olanak tanır.

| Nesne | Açıklama |
|-------|-------------|
| <Translate android="true" ids="astro_solar_system"/> | Güneş, Ay ve görünür gezegenleri görüntüler. |
| <Translate android="true" ids="astro_constellations"/> | Yıldızlar tarafından oluşturulan takımyıldız çizgilerini ve desenlerini gösterir. |
| <Translate android="true" ids="astro_stars"/> | Yıldız haritasında görünür bireysel yıldızları görüntüler. |
| <Translate android="true" ids="astro_nebulas"/> | Mevcut olduğunda bulutsu nesneleri gösterir. |
| <Translate android="true" ids="astro_star_clusters"/> | Yıldız kümelerini ayrı göksel nesneler olarak görüntüler. |
| <Translate android="true" ids="astro_deep_sky"/> | Galaksiler, galaksi kümeleri ve kara delikler gibi derin gökyüzü nesnelerini aç/kapatır. |

### Kişisel Görüntüleme Seçenekleri {#personal-display-options}

**Kişisel görüntüleme seçenekleri**, kullanıcı odağı ve gözlemle ilgili ek görsel yardımcıları kontrol eder.

| Seçenek | Açıklama |
|-------|-------------|
| <Translate android="true" ids="astro_direction"/> | Görünümünüzü yönlendirmenize yardımcı olan yön göstergesi gösterir. |
| <Translate android="true" ids="astro_daily_path"/> | Seçilen göksel nesnelerin gökyüzünde günlük yolunu görüntüler. |
| <Translate android="true" ids="shared_string_favorites"/> | Favori olarak işaretlenmiş nesneleri vurgular veya görüntüler. |

### Render Yardımcıları {#rendering-aids}

**Render yardımcıları**, Yıldız haritasını yönlendirmeye yardımcı olmak için referans çizgileri ve ızgaralar ekler.

| Yardımcı | Açıklama |
|-------|-------------|
| <Translate android="true" ids="azimuthal_grid"/> | Yatay gökyüzü yönlendirmesi için azimut tabanlı ızgara ekler. |
| <Translate android="true" ids="meridian_line"/> | Gökyüzünü kuzeyden güneye geçen meridyen çizgisini görüntüler. |
| <Translate android="true" ids="equatorial_grid"/> | Göksel ekvatoral koordinat ızgarasını gösterir. |
| <Translate android="true" ids="ecliptic_line"/> | Güneş'in görünür yolunu temsil eden ekliptik çizgiyi görüntüler. |
| <Translate android="true" ids="equator_line"/> | Göksel kürede Dünya'nın ekvatoral yansıtmasını görüntüler ve Dünya'nın gökyüzüne göre dönüşünü görselleştirmeye yardımcı olur. |
| <Translate android="true" ids="galactic_line"/> | Gökyüzü boyunca Samanyolu galaksisinin düzlemini gösterir ve galaktik diskin ana yönünü belirtir. |

<!-- 
## Astronomy Settings

*Main Menu → Plugins → Star map → ⚙️ button*

Choose visible layers and objects

### Star Layers

All astronomical data appears as map overlays, visible at zoom scales 5-15. Layers project the celestial sphere onto the flat map.

| Layer | Description |
|-------|-------------|
| Stars | Bright stars (up to magnitude 4-6) with labels and constellation lines |
| Constellations | Connects stars into familiar patterns like Orion or Big Dipper |
| Planets | Positions and daily paths for Mercury-Venus-Mars-Jupiter-Saturn (colored icons) |
| Sun & Moon | Arcs showing rise/set times and illumination phase |
| Horizon | Line separating visible sky from ground, with cardinal directions |

-->

## Arama {#search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Arama](@site/static/img/plugins/starwatcher/explore_screen.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Arama](@site/static/img/plugins/starwatcher/explore_screen_ios.webp)

</TabItem>

</Tabs>

Astronomi eklentisindeki **Arama** özelliği (**iOS'ta Gezin**), göksel nesneleri bulmanıza, gökyüzü kategorilerini keşfetmenize ve gözlem verilerine erişmenize olanak tanır. Arama'yı açmak için Yıldız haritasındaki Arama düğmesine dokunun. Bu, göksel nesneleri keşfetmek ve düzenlemek için birkaç bölüm sağlayan Arama ekranını açar. Arama ekranı şu bölümleri içerir:

**1. Şimdi İzle**

Şimdi İzle bölümü, şu anda veya bu gece görünür olan göksel nesneleri vurgular. Bu bölüm, mevcut konumunuza ve zamanınıza göre gözlem için en uygun nesneleri gösteren bir öneri aracı olarak çalışır.

**2. Güneş ve Ay tutulmaları** (*yalnızca Android*)

[Güneş tutulması](#solar-eclipse) ve [Ay tutulması](#lunar-eclipse) araçları, dünya çapındaki tutulma olaylarını keşfetmenize, zaman içindeki ilerlemelerini görüntülemenize ve harita üzerinde tutulma görünürlüğünü kontrol etmenize olanak tanır.

**3. Kategoriler**

Kategoriler bölümü, nesneleri tipe göre taramanıza olanak tanır: Güneş sistemi, Takımyıldızlar, Yıldızlar, Bulutsular, Yıldız kümeleri ve Derin gökyüzü. Her kategori, ana bilgiyle nesne listesini açar: nesne adı, tip veya takımyıldız, büyüklük (parlaklık) ve doğuş veya batış zamanı (uygulanırsa).

### Güneş Tutulması (yalnızca Android) {#solar-eclipse}

![Güneş Tutulması](@site/static/img/plugins/starwatcher/solar_eclipse_andr.webp) ![Güneş Tutulması](@site/static/img/plugins/starwatcher/solar_eclipse_path_andr.webp)

**Güneş Tutulması Gezgini**, dünya çapındaki geçmiş ve yaklaşan güneş tutulmalarını keşfetmenize olanak tanır. Yıldız Haritası'nı etkileşimli bir zaman çizelgesi ve harita görselleştirmesiyle birleştirerek tutulmanın farklı konumlarda nasıl geliştiğini gösterir.

Güneş Tutulması Gezgini aşağıdaki özellikleri içerir:

- **Tutulma navigasyonu**. Mevcut güneş tutulmaları arasında geçiş yapmak için Önceki ve Sonraki düğmelerini kullanın.
- **Zaman çizelgesi**. Zaman çizelgesi, tutulmanın başlangıcını, maksimumunu ve sonunu gösterir. Tutulmayı olay sırasında herhangi bir anda görüntülemek için kaydırıcıyı hareket ettirin. Tüm tutulma bilgileri seçilen zamana göre otomatik olarak güncellenir.
- **Tutulma bilgileri**. Bilgi paneli şunları görüntüler: tutulma türü, geçerli tarih ve saat, tutulma örtülmesi, Güneş irtifası ve harita merkezi koordinatları. Görüntülenen bilgiler harita merkezine göre hesaplanır.
- **Tutulma yolu**. Tutulma yolunu harita üzerinde ortalamak için Tutulma yoluna sığdır'a dokunun. Tutulma yolunu harita üzerinde göstermek veya gizlemek için *Haritayı göster* veya *Haritayı gizle* seçeneğine dokunun. Tutulma yolu, tutulmanın nerede göründüğünü ve Ay'ın gölgesinin Dünya yüzeyi boyunca nasıl hareket ettiğini gösterir.

:::warning

Uygun güneş görüntüleme koruması olmadan doğrudan Güneş'e bakmayın. Tutulma zamanları tahmindir.

:::

### Ay Tutulması (yalnızca Android) {#lunar-eclipse}

![Ay Tutulması](@site/static/img/plugins/starwatcher/lunar_eclipse_andr.webp) ![Ay Tutulması](@site/static/img/plugins/starwatcher/lunar_eclipse_path_andr.webp)

**Ay Tutulması Gezgini**, dünya çapındaki ay tutulmalarını keşfetmenize ve Ay'ın Dünya'nın gölgesinden nasıl geçtiğini gözlemlemenize olanak tanır.

Ay Tutulması Gezgini aşağıdaki özelliği içerir:

- **Tutulma navigasyonu**. Mevcut ay tutulmaları arasında geçiş yapmak için Önceki ve Sonraki düğmelerini kullanın.
- **Tutulma türleri**. Gezginde şunlar desteklenir: Yarı gölge tutulmaları, Kısmi tutulmalar ve Tam tutulmalar
- **Zaman çizelgesi**. Zaman çizelgesi, tutulmanın başlangıcını, maksimumunu ve sonunu gösterir. Zaman çizelgesindeki işaretçiler tutulmanın farklı aşamalarını belirtir. Tutulmayı olay sırasında herhangi bir noktada gözlemlemek için kaydırıcıyı hareket ettirin.
- **Tutulma bilgileri**. Bilgi paneli şunları görüntüler: tutulma evresi, tutulma örtülmesi, Ay irtifası ve harita merkezi koordinatları. Görüntülenen bilgiler harita merkezine göre hesaplanır.
- **Görünürlük haritası**. Tutulma görünürlük alanını harita üzerinde ortalamak için *Görünürlüğe sığdır* seçeneğine dokunun. Görünürlük katmanını göstermek veya gizlemek için *Haritayı göster* veya *Haritayı gizle* seçeneğine dokunun. Görünürlük katmanı, tutulma sırasında Ay'ın ufuk üzerinde olduğu bölgeleri vurgular.

:::warning

Gölge renkleri ve parlaklığı şematiktir ve yalnızca görselleştirme amaçlıdır.

:::

### Sıralama ve Filtreler {#sorting-and-filters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Sıralama](@site/static/img/plugins/starwatcher/sorting.png) ![Filtreler](@site/static/img/plugins/starwatcher/filters.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Sıralama](@site/static/img/plugins/starwatcher/sorting_ios.webp) ![Filtreler](@site/static/img/plugins/starwatcher/filters_ios.webp)

</TabItem>

</Tabs>

Tam arama arayüzünü açmak için arama çubuğuna dokunun. Sonuçları sıralama ve filtreleme seçenekleriyle daraltabilirsiniz.

Nesneleri şu şekilde sıralayabilirsiniz:  
- Ad (A–Z veya Z–A)
- <Translate android="true" ids="astro_sort_brightest_first"/>
- <Translate android="true" ids="astro_sort_faintest_first"/>
- <Translate android="true" ids="astro_sort_rises_soonest"/>
- <Translate android="true" ids="astro_sort_sets_soonest"/>

Filtreler görünür nesneleri daraltmaya yardımcı olur.

**Görünürlük**  
- <Translate android="true" ids="astro_filter_show_all"/> — tüm nesneleri görüntüler
- <Translate android="true" ids="astro_filter_visible_now"/> — şu anda ufuk üzerinde olan nesneler
- <Translate android="true" ids="astro_filter_visible_tonight"/> — gün batımı ve gün doğumu arasında görünür nesneler

**Ek filtreler**  
- <Translate android="true" ids="astro_filter_naked_eye"/> — yalnızca büyüklüğü ≤ 6 olan nesneleri gösterir

**Kategoriler**  
Sonuçları nesne tipine göre filtreleyebilirsiniz. Belirli kategorileri seçmek, Otomatik olarak Tüm seçeneğini devre dışı bırakır.

### Verilerim {#my-data}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Verilerim](@site/static/img/plugins/starwatcher/my_data_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Verilerim](@site/static/img/plugins/starwatcher/my_data_ios.webp)

</TabItem>

</Tabs>

Verilerim bölümü, kullanıcının etkileşimde bulunduğu nesneleri içerir. Bu bölüm üç liste içerir:

- <Translate android="true" ids="shared_string_favorites"/> — bağlam menüsünden kaydedilen nesneler.
- <Translate android="true" ids="astro_daily_path"/> — günlük hareket yolu etkinleştirilen nesneler.
- <Translate android="true" ids="astro_directions"/> — Yıldız haritasında etkin yön göstergesi olan nesneler.

Bir öğeyi seçmek, nesnenin bağlam menüsünü açar.

### Kataloglar {#catalogs}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Kataloglar](@site/static/img/plugins/starwatcher/catalogs_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Kataloglar](@site/static/img/plugins/starwatcher/catalogs_ios.webp)

</TabItem>

</Tabs>

Kataloglar bölümü, Astronomi eklentisinde mevcut astronomik kataloglara erişim sağlar.

Kataloglar, yıldızlar, galaksiler, bulutsular ve yıldız kümeleri gibi büyük göksel nesne koleksiyonları içerir. Bir katalogu açmak, o katalogda yer alan nesne listesini görüntüler.

## İlgili Makaleler {#related-articles}

- [Harita ile Etkileşim](../../user/map/interact-with-map.md)
- [Genel Ayarlar](../../user/personal/global-settings.md)
- [Vektör Haritalar](../../user/map/vector-maps.md)