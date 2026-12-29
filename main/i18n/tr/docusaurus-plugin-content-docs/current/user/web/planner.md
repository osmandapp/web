---
source-hash: 262c9b3c37c9ae20469d501e59f631d954932ce86abb6ee05d9ff3fad6b73d1e
sidebar_position: 9
sidebar_label: Rota Planla
title: Web Sitesinde Rota Planla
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

<!--
<InfoIncompleteArticle/>
-->


## Genel Bakış {#overview}

OsmAnd Web Rota Planlayıcı, tarayıcınızdan doğrudan navigasyon rotaları oluşturmanıza, parkurları planlamanıza ve yerel dosyaları yönetmenize olanak tanır. Bu web aracı, uygulamanızla senkronize edebileceğiniz veya başkalarıyla paylaşabileceğiniz ayrıntılı seyahat rotaları oluşturmak için kullanışlıdır.


<!--
## Navigation Route {#navigation-route}

To create a navigation route, follow these steps:

- **Right-click** on the map to add waypoints:

  - *Navigate from*. Set the starting point.
  - *Navigate to*. Set the destination.
  - *Navigate via*. Add intermediate points if needed.

- After setting the start and end points, the route will be displayed on the map.

- In the **Route** block:

  - Move the start and end points if needed.
  - Edit the waypoints and choose the desired route type (e.g., car, bicycle, walking).

  ![OsmAnd Web Create Route](@site/static/img/web/navigation.png)

- Select the appropriate **Route Profile** for different navigation options.

  ![OsmAnd Web Create Route](@site/static/img/web/profile_type.png)

- Click on the orange circles along the route to view detailed navigation instructions.

  ![OsmAnd Web Create Route](@site/static/img/web/nav_instr.png)

- To share the route, copy the URL. Example: [https://osmand.net/map/?start=43.792163,11.215324&finish=43.852850,11.121941&via=43.812605,11.134644&type=osmand&profile=bicycle#13/43.8200/11.1352](https://osmand.net/map/?start=43.792163,11.215324&finish=43.852850,11.121941&via=43.812605,11.134644&type=osmand&profile=bicycle#13/43.8200/11.1352)

-->


## Yeni Rota Oluştur {#create-new-route}

Rota Planla'da yeni bir rota başlatmanın iki yolu vardır. İlk seçenek doğrudan haritadan: haritanın herhangi bir yerine sağ tıklayın ve **Yeni rota oluştur**'u seçin. İkinci seçenek sol panelden: **Parkur oluştur** düğmesine tıklayın.

Rota oluşturulduktan sonra, noktaları doğrudan haritaya ekleyin. Her tıklama bir sonraki noktayı yerleştirir ve planlayıcı noktalar arasında rotayı oluşturur.

![OsmAnd Web Yeni Rota Oluştur](@site/static/img/web/create_new_route_1.png)

### Parkur İçe Aktar {#import-track}

Zaten bir parkur dosyanız varsa, bunu Rota Planla'ya içe aktarabilir ve Web Planlayıcı'da onunla çalışmaya devam edebilirsiniz. **Parkur içe aktar** düğmesine tıklayın ve bilgisayarınızdan bir GPX dosyası seçin. Yükleme tamamlandıktan sonra, parkur yerel listenizde görünür ve planlayıcıda açılır, böylece haritada inceleyebilir ve parkur panellerinde düzenleme ve yönetme işlemlerine devam edebilirsiniz.

### Yerel Dosyalar {#local-files}

Rota Planla'da oluşturduğunuz veya içe aktardığınız tüm rotalar ve parkurlar, sol paneldeki Yerel listesine eklenir. Bu, birden fazla GPX dosyasını tek bir yerde tutmayı ve planlama sırasında aralarında geçiş yapmayı kolaylaştırır.

Listedeki her öğe, parkuru haritada hızlıca gösterip gizlemenize olanak tanıyan bir geçiş anahtarı içerir. Listeden bir parkur seçerek planlayıcıda açın ve onunla çalışmaya devam edin. 

![OsmAnd Web Yeni Rota Oluştur](@site/static/img/web/local_files.png)


## Parkuru Yönet {#manage-track}

Rota Planla'da bir rota oluşturduğunuzda veya içe aktardığınızda, dikey bir parkur paneli açılır. Bu panel, yönlendirme profilini değiştirmenize ve rotayı yönetmenize olanak tanır.

Profil denetimine tıklayarak **Profili değiştir** iletişim kutusunu açın. İhtiyacınız olan profili seçin (örneğin, Araba, Bisiklet veya Yaya), ardından nasıl uygulanacağını seçin: *Sonraki segmentler* profili yalnızca bu noktadan itibaren eklenen yeni kısımlara uygular, *Tüm segmentler* ise seçilen profille tüm rotayı yeniden hesaplar.

Parkur panelinden ayrıca parkuru yerel listenizden **Sil**'ebilirsiniz. Nokta ekleme, noktaları veya ara noktaları temizleme, kırpma ya da bölme gibi parkurdaki son değişikliği iptal etmek için **Geri al**'ı, yeniden uygulamak için **Yinele**'yi kullanın. Genel Bakış paneli önceki adımın değerlerini gösterir. *Geri al* veya *Yinele* işleminden sonra uydu yükseklik verilerini güncellemek için *Yükseklik (Uydu) → yeniden hesapla*'yı tekrar kullanın.

[Genel Bakış paneli](#overview-panel)'nde, rotayı daha sonra kullanmak için **Buluta kaydet**'i ve GPX dosyası olarak **İndir**'i kullanabilirsiniz.

![OsmAnd Web Parkuru Yönet](@site/static/img/web/manage_track_2_new.png) ![OsmAnd Web Parkuru Yönet](@site/static/img/web/change_profile.png)


### Parkur Noktalarını Düzenle {#edit-track-points}

Tek bir noktayı düzenlemek için haritada üzerine sağ tıklayın. Menüde yalnızca bu nokta için kullanılabilen eylemler gösterilir:

- **Noktayı sil** — noktayı parkurdan kaldırır.
- **Öncesini kırp / Sonrasını kırp** — seçilen noktadan önceki veya sonraki tüm noktaları kaldırır.
- **Öncesinde böl / Sonrasında böl** — parkuru seçilen noktada ayrı parçalara böler. Parçalar arasındaki bağlantı kaldırılır.
- **Öncesinde birleştir / Sonrasında birleştir** — bölünmüş parçaları yeniden birleştirir. Bölünmüş parçaların uçlarında kullanılabilir.
- **Öncesinde profil / Sonrasında profil** — noktadan önceki veya sonraki segmentler için *Profili değiştir* iletişim kutusunu açar. *Önceki segment* veya *Sonraki segment* yalnızca en yakın segmenti değiştirirken, *Önceki tüm segmentler* veya *Sonraki tüm segmentler* noktanın o tarafındaki her segmenti değiştirir.

İçe aktarılan, kaydedilmiş bir parkura yönlendirme profiliyle bir nokta eklediğinizde *Yönlendirmeli segment ekle* iletişim kutusu görünür. Onayladıktan sonra kaydedilen noktalar tek bir segment haline gelir ve geometrisi düzenlenemez. *Böl* ve *Öncesinde profil / Sonrasında profil* bu segment için kullanılamaz.

![OsmAnd Web Parkur Noktalarını Düzenle](@site/static/img/web/edit_track_points.webp)


## Parkur Ayrıntı Panelleri {#track-details-panels}

Yerel parkur menüsü, üç panel içerir: **Genel Bakış**, **Parkur** ve **Noktalar**. Parkur bilgilerini görüntülemek ve rota noktalarını ve ara noktaları yönetmek için bunları kullanın.

### Genel Bakış Paneli {#overview-panel}

Genel Bakış paneli, seçili parkuru özetler ve ana rota ile yükseklik verilerini gösterir. Rota istatistiklerinin hızlı bir genel bakışını içerir, ayrıca mevcut harita verilerine dayalı grafik ve ek parkur analizleri sunar.

Özet bölümünde şunlar gösterilir:

- Noktalar — rotayı oluşturmak için kullanılan rota noktalarının sayısı.
- Mesafe — toplam rota uzunluğu.
- Yokuş yukarı / yokuş aşağı — rota boyunca toplam yükselme ve toplam iniş.
- Yükseklik (min/ort/max) — rota için yükseklik istatistikleri.
- Yükseklik verisi eksikse veya güncellenmesi gerekiyorsa, Yükseklik (Uydu) → yeniden hesapla'yı kullanarak yükseklik verilerini uydu verileriyle (kullanılabilir olduğunda) yeniden oluşturun.

Özetin altında, panel grafikler sağlar:

- Yükseklik — rotanın yükseklik profili.
- Eğim — parkur boyunca eğim değişikliklerini gösteren eğim grafiği.
- Hız — parkur boyunca hız grafiği.

Aşağıdaki seçenekleri etkinleştirebilir veya devre dışı bırakabilirsiniz:

- Parkur noktalarını göster — parkur noktalarını haritada görüntüler.
- Ara noktaları göster — ara noktaları haritada görüntüler.

Ek parkur ayrıntıları için analiz bölümlerini açın:

- Yol tipi — parkuru yol sınıflandırmasına göre segmentlere ayırır.
- Yüzey — OSM verilerine dayalı rota boyunca yüzey tiplerini gösterir.
- Pürüzsüzlük — OSM etiketlerine dayalı segment pürüzsüzlüğünü gösterir.

![OsmAnd Web Bilgi Paneli](@site/static/img/web/overview_panel.png) 

### Parkur Paneli {#track-panel}

Parkur paneli, parkuru oluşturmak için kullanılan rota noktalarının listesini gösterir. Rota yapısını incelemek ve düzenlemek için kullanın: noktaları sürükleyerek yeniden sıralayın, silme simgesini kullanarak noktaları kaldırın veya tüm noktaları kaldırmak ve baştan başlamak için Noktaları Temizle'yi kullanın.

![OsmAnd Web Parkur Paneli](@site/static/img/web/track_panel_new.png)

### Noktalar Paneli {#points-panel}

Noktalar paneli, seçili parkur için ara noktaları görüntülemek ve yönetmek için kullanılır. Ara noktalar harita bağlam menüsünden eklenebilir — haritaya sağ tıklayın ve **Ara nokta ekle** seçeneğini seçin, ardından ara nokta ayrıntılarını (ad, simge ve renk gibi) doldurun ve kaydedin.

Ara nokta düzenleme, [Favorileri düzenleme](../web/web-favorites.md#edit-favorites) ile aynı arayüzü kullanır. Birleşik Düzenleme panelini kullanarak ara nokta özelliklerini (ad, adres, açıklama, simge, renk ve şekil gibi) değiştirebilirsiniz. Seçilen görünüm hem düzenleme panelinde hem de doğrudan haritada önizlenir.

Ara Noktalar listesinde, ara noktaların haritada gösterilip gösterilmeyeceğini kontrol edebilir ve gerektiğinde bireysel ara noktaları kaldırabilirsiniz. Parkurdan tüm ara noktaları bir kerede kaldırmak için *Tüm ara noktaları temizle*'yi kullanın.

![OsmAnd Web Noktalar Paneli](@site/static/img/web/points_panel_new.png)


## İlgili Makaleler {#related-articles}

- [Rota Planla](../plan-route/create-route.md)
- [Seyahat Rehberleri](../plan-route/travel-guides.md)
- [Navigasyon](../web/web-navigation.md)