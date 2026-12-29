---
source-hash: 49218729ce88664e35e76195c919dbc5fc8f3c67e025fbb2cf049843c2190bc8
sidebar_position: 10
sidebar_label:  Arama
title: Web Sitesinde Arama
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

**Arama menüsü** yan panelden veya haritadaki 🔍 Arama simgesinden erişilebilir. İçeriği:

- [Arama Çubuğu](#search-bar). Belirli konumları, ilgi çekici noktaları, favorileri veya rotaları aramak için anahtar kelimeler girin.  
- [Kategoriler Bölümü](#categories). POI aramalarını kolaylaştırmak için kategorize edilmiş seçeneklere göz atın.  
- [Keşfet Bölümü](#explore). Mevcut harita merkezi için popüler POI'leri görüntüleyin ve harita üzerinde fotoğraflarla yerleri keşfedin.

![Arama menüsü](@site/static/img/web/search.png)

## Arama Seçenekleri {#search-options}

### Arama Çubuğu {#search-bar}

**Arama Çubuğu**nu, belirli yerleri, ilgi çekici noktaları, [favorileri](../web/web-favorites.md) ve [rotaları](../web/web-tracks.md) adıyla bulmak için kullanın. Arama simgesine tıklayın, sorgunuzu girin ve listeden bir sonuç seçin. Bir POI seçmek [POI Bağlam Menüsünü](#poi-context-menu) açar; favori veya rota seçmek ise ayrıntıları açar, burada bilgileri görüntüleyebilir ve hızlı eylemleri kullanabilirsiniz.

Ayrıca tek bir sorguda birkaç parçayı birleştirebilirsiniz. O yerdeki eşleşen POI'leri bulmak için bir kategori veya markayı yer adıyla birlikte girin, örneğin `Hotel Berlin` veya `Billa Bratislava`. Her ikisine de uyan yerleri bulmak için iki kategori ya da bir kategori ve bir özellik girin, örneğin `Fuel Diesel` veya `Cafe Vegan`.

Bir kategori adına göre arama yaparsanız, ilk sonuç ilgili POI kategorisini gösterebilir. Kategori adları farklı dillerde girilebilir, örneğin `bank` veya `банк`. Kategoriye tıklayarak [Kategoriler araması](#categories) görünümünü açın.

![Arama seçenekleri](@site/static/img/web/search_bar.png)

### Kategoriler {#categories}

**Kategoriler**i, POI'leri türe göre taramak ve harita üzerinde görüntülemek için kullanın. Menü, hızlı erişim için altı popüler kategori gösterir. Daha fazla seçeneğe ihtiyacınız varsa, Tamamını göster'e tıklayarak 18 mevcut kategorinin tam listesini açın. Bir kategori seçmek, eşleşen POI'leri haritada görüntüler; bir POI seçmek [POI Bağlam Menüsünü](#poi-context-menu) açar.

![Arama seçenekleri](@site/static/img/web/search_categories.png)

### Keşfet {#explore}

**Keşfet** bölümü, fotoğraflarla [popüler yerleri](https://osmand.net/docs/user/map/popular_places) doğrudan harita üzerinde gösterir. Mevcut harita merkezi için (popülerliğe göre sıralanmış) bir POI listesi oluşturur ve aynı yerleri harita üzerinde fotoğraf işaretleyicileri olarak görüntüler. Önizleme görüntüleri ve POI bilgileri, mevcut olduğunda Wikidata/Wikimedia ve ilgili kaynaklara dayanır.

Keşfet'e erişmek için Arama sekmesini açın — Keşfet sonuçları haritada otomatik olarak görüntülenir. Tam Keşfet kategoriler listesini açmak için Tamamını göster'i kullanın. Listede ve haritada neyin görüneceğini daraltmak için Filtre'yi kullanın; bu, Keşfet kategoriler menüsünü açar. Listeden veya haritadan bir POI seçmek [POI Bağlam Menüsünü](#poi-context-menu) açar.

![Arama seçenekleri](@site/static/img/web/search_explore.png) ![Arama seçenekleri](@site/static/img/web/explore_filters.png)

## POI Bağlam Menüsü {#poi-context-menu}

Hangi arama seçeneğini kullanırsanız kullanın (Arama Çubuğu, Kategoriler veya Keşfet), haritada veya sonuç listesinde bir POI seçmek POI Bağlam Menüsünü açar. Bağlam menüsü, POI bilgilerini görüntülemek ve yaygın eylemleri gerçekleştirmek için ana yerdir. POI ayrıntılarını (konum ve ilgili veriler gibi) hızlı eylemlerle (örneğin, kaydetme, paylaşma veya navigasyon başlatma) birleştirir.

Sonuç listesine dönmek için *Geri*'ye tıklayın. Menüyü kapatmak için *Kapat*'a tıklayın veya Esc tuşuna basın. Menüyü kapatmak aramayı temizler, bu nedenle Arama bir sonraki açışınızda önceki sonuçlar olmadan açılır. Harita mevcut konumunda kalır.

### POI Ayrıntıları {#poi-details}

**POI Bağlam Menüsü**, seçilen yer hakkında temel bilgileri görüntüler ve mevcut OSM ile Wikimedia/Wikidata verilerine dayalı bağlantılar sağlar:
- **Ad ve simge** — POI adını ve simgesini gösterir.
- **Mesafe ve yön** — POI'ye olan mesafe ve yönü gösterir.
- **Konum** — POI koordinatlarını görüntüler.
- **Açılış saatleri** — [OSM verilerinden](https://wiki.openstreetmap.org/wiki/Key:opening_hours) ayrıştırılmış açılış saatlerini gösterir. Mevcut durum ve tüm saatler, tarayıcınızın saat diliminden bağımsız olarak yerin yerel saatine göre gösterilir. Durum, POI Bağlam Menüsü'nü her açtığınızda güncellenir (örneğin, `Open until 19:00`, `Opens at 14:00` veya `Opens tomorrow at 08:30`) ve tam program aşağıda gösterilir.
- **Noel: açılış saatleri** — Noel pazarı gibi bir Noel etkinliğinin açılış saatlerini, sonraki satırda etkinlik dönemiyle birlikte gösterir. Saatler tam olarak tanınamazsa, [OpenStreetMap](https://wiki.openstreetmap.org/wiki/Key:xmas:opening_hours) içinde saklandığı gibi gösterilir. Bu saatler yerin açık veya kapalı durumunu etkilemez.
- **Açıklama** — Mevcut olduğunda POI hakkında ek bilgi sağlar (örneğin, Wikipedia'dan).
- **Çevrimiçi fotoğraflar** — Mevcut olduğunda POI ile ilgili Wikimedia fotoğraflarını gösterir. Fotoğraf Galerisini açmak için Tamamını göster'i seçin. Bir fotoğrafı galeride açmak için seçin (Fotoğrafı Aç modu).
- **Nesne verileri** — Ek POI bilgileri, OSM etiketleri ve diğer ayrıntılar gibi bağlantılar, sosyal bağlantılar, Wikipedia ve Wikivoyage bağlantıları, açıklamalar ve yazıtlar (mevcut olduğunda) içerir.
- **OSM Kimliği** — POI'nin OpenStreetMap tanımlayıcısı.
- **Koordinatlar** — Koordinatları kopyalamak için seçin.

![POI Bağlam Menüsü](@site/static/img/web/poi_context_menu_new.png)

### POI Eylemleri {#poi-actions}

**POI Bağlam Menüsü**, yaygın görevler için eylem düğmeleri içerir. Bir yeri kaydetmek, paylaşmak veya rota planlama ve navigasyonu başlatmak için bu hızlı eylemleri kullanın:
- **Favorilere Ekle** — POI'yi [Favoriler](../web/web-favorites.md#favorites-actions)'inize kaydeder.
- **Paylaş** — POI'yi doğrudan OsmAnd Web'de açan paylaşılabilir bir bağlantı üretir. Bağlantı, POI adı, türü ve koordinatlarını (işaretçi) içerir.
- **Buradan yol tarifi** — Seçilen POI'yi başlangıç noktası olarak ayarlar ve hedef ile profil seçebilmeniz için rota panelini açar.
- **Navigasyon** — Seçilen POI'yi [navigasyon](../web/web-navigation.md#start-a-route) için hedef nokta olarak ayarlar.

### Fotoğraf Galerisi {#photo-gallery}

POI Bağlam Menüsü'nün **Çevrimiçi fotoğraflar** bölümünde ***Tamamını göster***'e tıklayarak seçilen POI için *Fotoğraf Galerisi*'ni açın. Galeri, tüm mevcut fotoğrafları taramanıza olanak tanır. Bir fotoğrafı daha büyük görünümde açmak için tıklayın (Fotoğrafı Aç modu). POI Bağlam Menüsü'ne dönmek için Geri'yi kullanın.

Fotoğraf ayrıntıları şunları içerir:
- **Tarih**. Fotoğrafın çekildiği veya yüklendiği tarih.  
- **Yazar**. Fotoğrafın yazarının adı.  
- **Lisans Bilgileri**. Fotoğrafın kullanım hakları hakkında ayrıntılar.  
- **Açıklama**. Fotoğraf hakkında ek bilgi.

![Fotoğraf galerisi](@site/static/img/web/poi_photo.png)


## İlgili Makaleler {#related-articles}

- [Tümünü Ara](../search/search-all.md)
- [POI Ara](../search/search-poi.md)
- [Harita](../web/web-map.md)