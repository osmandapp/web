---
source-hash: b804aacbf4f3979621d59a5075b1b052ea1aca80e8590fe442de0fbf23bbfbe3
sidebar_position: 9
---

# تنسيق دليل التجانبات - .metainfo {#tiles-directory-format---metainfo}

تنسيق Metainfo المستخدم في OsmAnd لتخزين تفضيلات طبقات التجانبات. في OsmAnd، نضيف عددًا من الجداول التي توسع التنسيق:

| الحقل | المواصفات والغرض |
| :---- | :---------------|
| `[url\_template]` | سلسلة نصية. قالب URL لتنزيل التجانبات باستخدام:<br /> التكبير: `{0}` أو `{$z}`<br /> س: `{1}` أو `{$x}`، ص: `{2}` أو `{$y}`.<br /> راقب ترتيب س / ص، قد يكون مختلفًا في URL<br /> اسم الخادم - `{rnd}` مأخوذ من [randoms]<br /> تتوقع بعض الخوادم مفتاحًا رباعيًا - `{q}` يجب استخدامه بدلاً من XYZ<br />`{bbox}` - مربع الإحاطة، بالدرجات، بتنسيق minLongitude,minLatitude,maxLongitude,maxLatitude، مثل `-111.02783203,35.01200204,-111.00585938,35.02999637`<br />`{bbox_3857}` - مربع الإحاطة بأمتار EPSG:3857 (Web Mercator)، بتنسيق minX,minY,maxX,maxY، مثل `939258.2036,6105178.3232,958826.0828,6124746.2024`. وهو مربع الشكل ويطابق التجانب تمامًا، لذا استخدمه مع خوادم WMS ذات `SRS=EPSG:3857` (أو `CRS=EPSG:3857` في WMS 1.3.0): فمع `{bbox}` و`EPSG:4326` تُرجع بعض الخوادم تجانبات فارغة، لأنه يجب تمديد الصورة<br /> أمثلة:<br />`http://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{$z}/{$y}/{$x}`<br />`http://a{rnd}.ortho.tiles.virtualearth.net/tiles/a{q}.jpeg?g=700`<br />`https://encdirect.noaa.gov/arcgis/services/encdirect/enc_harbour/MapServer/WmsServer?bbox={bbox}&format=image/png&service=WMS&version=1.1.1&request=GetMap&srs=EPSG:4326&width=256&height=256&layers=0,6,11&map=&styles=`<br />`https://sgx.geodatenzentrum.de/wms_dtk_bkg?FORMAT=image/png&LAYERS=DTK500&SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&STYLES=&SRS=EPSG:3857&BBOX={bbox_3857}&WIDTH=256&HEIGHT=256` |
| `[randoms]` | سلسلة نصية. أسماء نسخ الخادم. مفصولة بفاصلة. سيحل أحد هذه القيم عشوائيًا محل العنصر النائب `{rdn}` في حقل "url".|
| `[minzoom]` | عدد صحيح. الحد الأدنى لمستوى التكبير. في التنسيق العادي (خرائط OSM، Google).|
| `[maxzoom]` | عدد صحيح. الحد الأقصى لمستوى التكبير. في التنسيق العادي (خرائط OSM، Google).|
| `[ellipsoid]` | منطقي "true" أو "false". صحيح لـ Elliptic Mercator (تجانبات Yandex). خطأ لـ Spheric Web Mercator العادي (خرائط OSM، Google).|
| `[inverted\_y]` | منطقي "true" أو "false". صحيح لرقم التجانب Y المقلوب (تجانبات Nakarte.me).|
| `[tile\_size]` | عدد صحيح 256 أو 512. حجم جانب التجانب الذي يتم تنزيله بالبكسل.|
| `[img\_density]` | عدد صحيح. كثافة صورة التجانب.|
| `[avg\_img\_size]` | عدد صحيح. متوسط حجم صورة التجانب.|
| `[expiration\_time\_minutes]` | عدد صحيح. يحدد ما إذا كانت التجانبات ستنتهي صلاحيتها بعد عدد الدقائق المحدد. ستظل معروضة، ولكن سيتم إعادة تنزيلها أيضًا.|

الفئة التي تدعم مصدر التجانبات هذا موجودة في أو بالقرب من [عرض](https://github.com/osmandapp/Osmand/blob/master/OsmAnd-java/src/main/java/net/osmand/map/TileSourceManager.java#L28).