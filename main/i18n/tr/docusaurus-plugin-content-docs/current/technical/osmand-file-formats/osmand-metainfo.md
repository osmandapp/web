---
source-hash: b804aacbf4f3979621d59a5075b1b052ea1aca80e8590fe442de0fbf23bbfbe3
sidebar_position: 9
---

# Döşeme Dizini Biçimi - .metainfo {#tiles-directory-format---metainfo}

Metainfo biçimi, OsmAnd'da döşeme katmanı tercihlerini depolamak için kullanılır. OsmAnd'da biçimi genişleten bir dizi tablo ekliyoruz:

| Alan | Özellik ve Amaç |
| :---- | :---------------|
| `[url\_template]` | Dize. Döşemeleri indirmek için URL şablonu:<br /> yakınlaştırma: `{0}` veya `{$z}`<br /> x: `{1}` veya `{$x}` , y: `{2}` veya `{$y}`.<br /> x / y sırasına dikkat edin, URL'de farklı olabilir<br /> sunucu adı - [randoms]'tan alınan `{rnd}`<br /> bazı sunucular quadkey bekler - XYZ yerine kullanılması gereken `{q}`<br /> `{bbox}` - sınırlayıcı kutu, dereceler cinsinden, minBoylam,minEnlem,maxBoylam,maxEnlem biçiminde, örneğin `-111.02783203,35.01200204,-111.00585938,35.02999637`<br /> `{bbox_3857}` - EPSG:3857 (Web Mercator) metre cinsinden sınırlayıcı kutu, minX,minY,maxX,maxY biçiminde, örneğin `939258.2036,6105178.3232,958826.0828,6124746.2024`. Karedir ve döşemeyle tam olarak eşleşir; bu nedenle `SRS=EPSG:3857` (veya WMS 1.3.0'da `CRS=EPSG:3857`) kullanan WMS sunucuları için bunu kullanın: `{bbox}` ve `EPSG:4326` ile bazı sunucular, görüntünün esnetilmesi gerektiği için boş döşemeler döndürür<br /> örnekler:<br /> `http://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{$z}/{$y}/{$x}`<br /> `http://a{rnd}.ortho.tiles.virtualearth.net/tiles/a{q}.jpeg?g=700`<br /> `https://encdirect.noaa.gov/arcgis/services/encdirect/enc_harbour/MapServer/WmsServer?bbox={bbox}&format=image/png&service=WMS&version=1.1.1&request=GetMap&srs=EPSG:4326&width=256&height=256&layers=0,6,11&map=&styles=`<br /> `https://sgx.geodatenzentrum.de/wms_dtk_bkg?FORMAT=image/png&LAYERS=DTK500&SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&STYLES=&SRS=EPSG:3857&BBOX={bbox_3857}&WIDTH=256&HEIGHT=256` |
| `[randoms]` | Dize. Sunucu yansımalarının adları. Virgülle ayrılmış. Bu değerlerden biri, "url" alanındaki `{rdn}` yer tutucusunun yerini rastgele alacaktır. |
| `[minzoom]` | Tam sayı. Minimum yakınlaştırma düzeyi. Normal biçimde (OSM, Google haritalar). |
| `[maxzoom]` | Tam sayı. Maksimum yakınlaştırma düzeyi. Normal biçimde (OSM, Google haritalar). |
| `[ellipsoid]` | Bool "true" veya "false". Eliptik Mercator için true (Yandex döşemeleri). Normal Küresel Web Mercator için false (OSM, Google haritalar). |
| `[inverted\_y]` | Bool "true" veya "false". Ters Y döşeme numarası için true (Nakarte.me döşemeleri). |
| `[tile\_size]` | Tam sayı 256 veya 512. İndirilen döşemenin piksel cinsinden yan boyutu. |
| `[img\_density]` | Tam sayı. Döşeme görüntü yoğunluğu. |
| `[avg\_img\_size]` | Tam sayı. Ortalama döşeme görüntü boyutu. |
| `[expiration\_time\_minutes]` | Tam sayı. Döşemelerin belirli bir dakika sayısından sonra süresinin dolup dolmayacağını belirtir. Yine de görüntülenecekler, ancak yeniden indirilecekler. |

Bu döşeme kaynağını destekleyen sınıf [View](https://github.com/osmandapp/Osmand/blob/master/OsmAnd-java/src/main/java/net/osmand/map/TileSourceManager.java#L28) adresinde veya yakınındadır.
