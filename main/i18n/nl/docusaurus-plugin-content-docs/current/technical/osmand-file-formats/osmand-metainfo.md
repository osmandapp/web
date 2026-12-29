---
source-hash: b804aacbf4f3979621d59a5075b1b052ea1aca80e8590fe442de0fbf23bbfbe3
sidebar_position: 9
---

# Tegelmapindeling - .metainfo {#tiles-directory-format---metainfo}

Het Metainfo-formaat dat in OsmAnd wordt gebruikt om de voorkeuren voor tegellagen op te slaan. In OsmAnd voegen we een aantal tabellen toe die het formaat uitbreiden:

| Veld | Specificatie en Doel |
| :---- | :--------------- |
| `[url\_template]` | String. URL-sjabloon om tegels te downloaden met:<br /> zoom: `{0}` of `{$z}`<br /> x: `{1}` of `{$x}`, y: `{2}` of `{$y}`.<br /> Let op de volgorde van x / y, deze kan verschillen in de URL<br /> servernaam - `{rnd}` genomen van [randoms]<br /> sommige servers verwachten quadkey - `{q}` die moet worden gebruikt in plaats van XYZ<br /> `{bbox}` - bounding box, in graden, met formaat minLongitude,minLatitude,maxLongitude,maxLatitude, zoals `-111.02783203,35.01200204,-111.00585938,35.02999637`<br /> `{bbox_3857}` - bounding box in meters in EPSG:3857 (Web Mercator), met formaat minX,minY,maxX,maxY, zoals `939258.2036,6105178.3232,958826.0828,6124746.2024`. Deze is vierkant en komt exact overeen met de tegel, dus gebruik deze voor WMS-servers met `SRS=EPSG:3857` (of `CRS=EPSG:3857` in WMS 1.3.0): met `{bbox}` en `EPSG:4326` geven sommige servers lege tegels terug, omdat de afbeelding moet worden uitgerekt<br /> voorbeelden:<br /> `http://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{$z}/{$y}/{$x}`<br /> `http://a{rnd}.ortho.tiles.virtualearth.net/tiles/a{q}.jpeg?g=700`<br /> `https://encdirect.noaa.gov/arcgis/services/encdirect/enc_harbour/MapServer/WmsServer?bbox={bbox}&format=image/png&service=WMS&version=1.1.1&request=GetMap&srs=EPSG:4326&width=256&height=256&layers=0,6,11&map=&styles=`<br /> `https://sgx.geodatenzentrum.de/wms_dtk_bkg?FORMAT=image/png&LAYERS=DTK500&SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&STYLES=&SRS=EPSG:3857&BBOX={bbox_3857}&WIDTH=256&HEIGHT=256` |
| `[randoms]` | String. De namen van de mirrors van de server. Komma-gescheiden. Een van deze waarden zal willekeurig de placeholder `{rdn}` in het veld "url" vervangen. |
| `[minzoom]` | Integer. Min zoomniveau. In regulier formaat (OSM, Google maps). |
| `[maxzoom]` | Integer. Max zoomniveau. In regulier formaat (OSM, Google maps). |
| `[ellipsoid]` | Booleaans "true" of "false". True voor Elliptic Mercator (Yandex-tegels). False voor reguliere Spheric Web Mercator (OSM, Google maps) |
| `[inverted\_y]` | Booleaans "true" of "false". True voor omgekeerd Y-tegelnummer (Nakarte.me-tegels). |
| `[tile\_size]` | Integer 256 of 512. Zijgrootte van de te downloaden tegel in px. |
| `[img\_density]` | Integer. Tegelbeeld dichtheid. |
| `[avg\_img\_size]` | Integer. Gemiddelde tegelbeeldgrootte. |
| `[expiration\_time\_minutes]` | Integer. Specificeert of tegels moeten verlopen na het opgegeven aantal minuten. Ze worden dan nog steeds weergegeven, maar ook opnieuw gedownload. |

De klasse die deze tegelbron ondersteunt, bevindt zich op of nabij [View](https://github.com/osmandapp/Osmand/blob/master/OsmAnd-java/src/main/java/net/osmand/map/TileSourceManager.java#L28).