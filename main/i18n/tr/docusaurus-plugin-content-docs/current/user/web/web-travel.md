---
source-hash: 26e431e3610f66aa4ec61a74e1ce1e920f6146542cfa39555d64c8a1855707c1
sidebar_position: 11
sidebar_label: Seyahat
title: Seyahat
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

Web Planlayıcı'daki Seyahat, OpenStreetMap'e yüklenen herkese açık GPS izlerinin ısı haritasını gösterir ve arkasındaki her parkuru açmanıza olanak tanır. Çizgi ne kadar parlaksa, o yerden o kadar çok parkur geçer. Parkurları etkinliğe ve yükleme tarihine göre filtreleyebilir, haritadaki herhangi bir noktadan geçen parkurları bulabilir, ayrıntılarını görüntüleyebilir ve GPX dosyası olarak indirebilirsiniz.

Seyahat ücretsizdir ve OsmAnd hesabı olmadan çalışır. Yalnızca bir parkuru OsmAnd Cloud'a kaydetmek veya bir parkurdaki hatayı bildirmek için oturum açmanız gerekir.

![Seyahat ısı haritası](@site/static/img/web/travel_heatmap.webp)


## Nasıl Açılır {#how-to-open}

[osmand.net/map](https://osmand.net/map/) adresinde *Menü → Seyahat* öğesini açın veya doğrudan [osmand.net/map/travel](https://osmand.net/map/travel/) adresine gidin.

Sayfa adresi seçilen etkinlikleri, tarih aralığını, filtreleri, açılan parkuru ve harita konumunu korur; böylece aynı görünümün bağlantısını paylaşabilirsiniz.


## Etkinlik ve Tarih {#activity-and-date}

- **Etkinlik** — parkurları ısı haritasında gösterilen etkinlikler. *Tüm etkinlikler*, *Yaya + bisiklet* ve *Motorsuz* tipik kümeleri tek tıklamayla seçer. Bunların altında etkinlik grupları bulunur: *Sürüş*, *Motosiklet*, *Yaya*, *Kış sporları*, *Bisiklet*, *Hava sporları*, *Su sporları* ve *Diğer*. Tek tek etkinlikleri seçmek için bir grubu genişletin, örneğin *Bisiklet* içindeki *Dağ bisikleti*. Mevcut harita görünümünde parkuru olmayan gruplar ve etkinlikler gri renkte gösterilir.
- **Tarih** — iki kaydırıcı, parkurların OpenStreetMap'e yüklendiği ay aralığını belirler. Kaydırıcıyı sürüklerken ısı haritası güncellenir.

Seyahat'i açtığınızda, tüm dönemdeki tüm etkinlikler gösterilir. Panelin üst kısmındaki **Varsayılana sıfırla** düğmesi, son 10 yıl için *Yaya + bisiklet* seçimini yapar.

![Seyahat etkinlik listesi](@site/static/img/web/travel_activity.webp)

### Bu Harita Görünümündeki Parkurlar {#tracks-in-this-map-view}

Panel, filtrelerin altında mevcut harita görünümünde kaç parkur olduğunu gösterir, örneğin **Buradaki 5 522 parkurdan 3 245 tanesi**. İlk sayı (3 245), seçilen tarih aralığında seçili etkinliklere ait parkurları sayar. İkinci sayı (5 522), aynı etkinliklerin tüm tarihlerdeki parkurlarını sayar. Alttaki satır en büyük etkinlik gruplarını listeler, örneğin *Sürüş 2 298 · Bisiklet 471*; *+3 tane daha* ise görünümde parkuru olan kaç grup daha olduğunu gösterir.

*Bu harita görünümündeki parkurlar* bölümünü açmak için bu bloğa tıklayın: görünümdeki her etkinlik grubu, bir çubuk ve parkur sayısıyla birlikte listelenir. Etkinlik filtresini değiştirmek için buradan bir grubu seçin veya seçimini kaldırın ya da tek tek etkinlikleri görmek için grubu genişletin.

![Bu harita görünümündeki parkurlar](@site/static/img/web/travel_tracks_in_view.webp)


## Görünüm {#appearance}

Panelin üst kısmındaki **Görünüm** düğmesi (palet simgesi) ısı haritası ayarlarını açar. Ayarlar tarayıcınızda kaydedilir ve Görünüm panelindeki sıfırlama düğmesi bunları varsayılana döndürür.

- **Algoritma** — *Yumuşak* yumuşak çizgiler çizer, *Keskin ince çizgiler (düşük yakınlaştırma)* harita uzaklaştırıldığında çizgileri net tutar, *Ham hücreler* ise ısı haritasının oluşturulduğu harita hücreleri ızgarasını gösterir.
- **Renkler** — ısı haritasının renk paleti: *Turbo* (varsayılan), *Canlı (açık harita)*, *Sıcak (koyu harita)* ve *Mavi (koyu harita)*.
- **Ölçek** — *Dengelenmiş*, renkleri görünümdeki parkurlara eşit olarak yayar; böylece 1, 2 ve 3 parkurlu yerler farklı renkler alır. *Logaritmik*, logaritmik bir ölçek kullanır.
- **Gri harita** — ısı haritasının altında gri bir temel harita gösterir.
- **Genişlik** ve **Parlama** — çizgilerin genişliği ve parlaması. *Ham hücreler* için kullanılamaz.
- **Opaklık** — ısı haritasının opaklığı.
- **Hücre başına min. parkur** — bir yerin ısı haritasında çizilmesi için gereken en az parkur sayısı. *1* ile her parkur gösterilir. Daha yüksek değerler yalnızca birçok kişinin kullandığı rotaları bırakır.

![Seyahat görünümü](@site/static/img/web/travel_appearance.webp)


## Haritada Parkur Bulma {#find-tracks-on-the-map}

Oradan geçen parkurları görmek için haritada herhangi bir yere tıklayın. O noktada bir arama dairesi belirir ve panel daireyi kesen parkurları listeler, örneğin *16 parkur (yarıçap 443 m)*. Bulunan parkurlar haritada etkinliklerinin renkleriyle çizilir.

- **Daireyi taşıma** — daireyi harita üzerinde sürükleyin.
- **Yarıçapı değiştirme** — dairenin kenarındaki tutamacı sürükleyin. Bir ipucu balonu yarıçapı 10 m'den 50 km'ye kadar gösterir. Tutamacı bıraktığınızda liste güncellenir.
- **Noktayı kaldırma** — liste başlığındaki **✕** simgesine tıklayın.

Listedeki her parkur adını, mesafesini, ortalama hızını, nokta sayısını, etkinliğini, OpenStreetMap'e yüklendiği tarihi ve OSM kimliğine giden bir bağlantıyı gösterir. Liste başlığındaki sıralama düğmesi parkurları ada, mesafeye, tarihe veya süreye göre sıralar. Varsayılan olarak en yeni parkurlar önce gösterilir.

Daireden çok fazla parkur geçiyorsa, panel yakınlaştırıp tekrar tıklamanızı veya daha az etkinlik ya da ay seçmenizi ister. Geniş bir yarıçapta yalnızca en yakın parkurlar listelenir.

![Seyahat arama dairesi ve parkur listesi](@site/static/img/web/travel_search.webp)

### Filtreler {#filters}

**Not:** **Filtreler** düğmesi (dişli simgesi), haritada bir noktaya tıkladıktan sonra kullanılabilir hale gelir. Düğmedeki bir nokta, bazı filtrelerin varsayılandan farklı olduğu anlamına gelir.

Filtreler, noktanın çevresinde bulunan parkurlara uygulanır:

- **Yarıçap** — *Otomatik (yakınlaştırmaya göre)* veya 100 m ile 50 km arasında sabit bir yarıçap.
- **Etiket filtreleri** — yalnızca girdiğiniz etiketlere sahip parkurları gösterir. *Herhangi bir etiketle eşleşir*, etiketlerden en az birine sahip parkurları tutar; *Tüm etiketleri içerir*, hepsine sahip olanları tutar.
- **Gelişmiş filtreler** — *Mesafe*, *Noktalar arası maks. mesafe*, *Hız*, *En yüksek hız*, *Zaman aralığı* ve *Ara noktalar* için aralıklar. Kaydırıcı sınırları, noktanın çevresinde bulunan parkurlara göre belirlenir.
- **Başlangıç ve bitiş simgelerini göster** — bulunan parkurların başlangıcını ve bitişini haritada işaretler.

Filtreler panelindeki sıfırlama düğmesi filtreleri varsayılana döndürür.

![Seyahat filtreleri](@site/static/img/web/travel_filters.webp)


## Parkur Ayrıntıları {#track-details}

Açmak için listeden bir parkur seçin. Parkur haritada gösterilir ve panel, bilgilerini *Genel bakış* ve *Noktalar* sekmelerinde görüntüler:

- Noktalar, mesafe, süre, hız (min/ort/maks), hareket süresi, yokuş yukarı/yokuş aşağı ve yükseklik (min/ort/maks).
- Yükseklik, hız ve eğim grafiği.
- Açıklama, etkinlik, OSM kimliği (OpenStreetMap'teki parkura bağlantı) ve eklendiği tarih.

Parkur kartının üst kısmındaki düğmeler:

- **İndir** — özgün GPX dosyasını indirir.
- **Buluta kaydet** — parkuru [OsmAnd Cloud](../personal/osmand-cloud.md) hesabınıza kaydeder. Oturum açtıktan sonra kullanılabilir.

![Seyahat parkur ayrıntıları](@site/static/img/web/travel_track_details.webp)


## Hata Bildirme {#report-a-mistake}

**Not:** Geri bildirim göndermek için OsmAnd hesabınızda oturum açın. Diğer kullanıcıların geri bildirimleri oturum açmadan görülebilir.

Parkur kartının alt kısmındaki **Hata mı fark ettiniz?** bölümü, bu parkur için daha önce gönderilen geri bildirimleri gösterir. Kendi geri bildiriminizi eklemek için:

1. **Sorun ne?** alanında *Parkur doğru*, *Yanlış etkinlik*, *Kötü GPS kaydı*, *Çizgi gerçek güzergahtan sapıyor*, *Çizilmiş veya planlanmış, kaydedilmemiş* veya *Gerçek bir parkur değil* seçeneğini seçin.
2. İsterseniz **Gerçek etkinlik** seçin ve bir **Yorum** ekleyin.
3. **Ekle** düğmesine tıklayın.

Gönderdikten sonra geri bildiriminizi **Güncelle** ile değiştirebilir veya **Geri bildirimimi sil** ile kaldırabilirsiniz. Geri bildirimler, parkurların etkinliklere atanma biçimini iyileştirmeye yardımcı olur.

![Seyahat hata bildirme](@site/static/img/web/travel_feedback.webp)


## Parkur Kaynakları {#track-sources}

Seyahat yalnızca OpenStreetMap'teki herkese açık GPS izlerini gösterir. OsmAnd'da kaydedilen parkurlar otomatik olarak eklenmez. Parkurunuzu eklemek için uygulamadan OpenStreetMap'e yükleyin ([GPS izi yükle](../plugins/osm-editing.md#upload-gps-track)). Panelde ayrıca OpenStreetMap GPS izleri sayfasına ve bu talimata bağlantılar bulunur (*OpenStreetMap GPS izleri · Nasıl yüklenir*).


## İlgili Makaleler {#related-articles}

- [Web Planlayıcıya Giriş](./web-overview.md)
- [Parkurlar](./web-tracks.md)
- [OpenStreetMap Düzenleme](../plugins/osm-editing.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)