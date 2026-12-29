---
source-hash: b804aacbf4f3979621d59a5075b1b052ea1aca80e8590fe442de0fbf23bbfbe3
sidebar_position: 9
---

# Formato della directory delle tessere - .metainfo {#tiles-directory-format---metainfo}

Il formato Metainfo utilizzato in OsmAnd per memorizzare le preferenze dei livelli di tessere. In OsmAnd aggiungiamo una serie di tabelle che estendono il formato:


| Campo | Specifica e scopo| 
| :---- | :---------------| 
| `[url\_template]` | Stringa. Modello URL per scaricare le tessere con:<br /> zoom: `{0}` o `{$z}`<br /> x: `{1}` o `{$x}` , y: `{2}` o `{$y}`.<br />  Osserva l'ordine di x / y, potrebbe essere diverso nell'url<br />nome del server - `{rnd}` preso da [randoms]<br />alcuni server si aspettano quadkey - `{q}` che dovrebbe essere usato al posto di XYZ<br />`{bbox}` - riquadro di delimitazione, in gradi, con formato longitudine minima,latitudine minima,longitudine massima,latitudine massima, come `-111.02783203,35.01200204,-111.00585938,35.02999637`<br />`{bbox_3857}` - riquadro di delimitazione in metri EPSG:3857 (Web Mercator), con formato minX,minY,maxX,maxY, come `939258.2036,6105178.3232,958826.0828,6124746.2024`. È quadrato e corrisponde esattamente alla tessera, quindi va usato per i server WMS con `SRS=EPSG:3857` (o `CRS=EPSG:3857` in WMS 1.3.0): con `{bbox}` e `EPSG:4326` alcuni server restituiscono tessere vuote, perché l'immagine deve essere stirata<br />esempi:<br />`http://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{$z}/{$y}/{$x}`<br />`http://a{rnd}.ortho.tiles.virtualearth.net/tiles/a{q}.jpeg?g=700`<br />`https://encdirect.noaa.gov/arcgis/services/encdirect/enc_harbour/MapServer/WmsServer?bbox={bbox}&format=image/png&service=WMS&version=1.1.1&request=GetMap&srs=EPSG:4326&width=256&height=256&layers=0,6,11&map=&styles=`<br />`https://sgx.geodatenzentrum.de/wms_dtk_bkg?FORMAT=image/png&LAYERS=DTK500&SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&STYLES=&SRS=EPSG:3857&BBOX={bbox_3857}&WIDTH=256&HEIGHT=256` | 
| `[randoms]` | Stringa. I nomi dei mirror del server. Separati da virgola. Uno di questi valori sostituirà casualmente il segnaposto `{rdn}` nel campo "url".| 
| `[minzoom]` | Intero. Livello di zoom minimo. Nel formato regolare (OSM, Google maps).| 
| `[maxzoom]` | Intero. Livello di zoom massimo. Nel formato regolare (OSM, Google maps).| 
| `[ellipsoid]` | Booleano "true" o "false". True per Mercatore ellittico (tessere Yandex). False per il regolare Mercatore sferico web (OSM, Google maps)| 
| `[inverted\_y]` | Booleano "true" o "false". True per numero di tessere Y invertito (tessere Nakarte.me).| 
| `[tile\_size]` | Intero 256 o 512. Dimensione del lato della tessera scaricata in px.| 
| `[img\_density]` | Intero. Densità dell'immagine della tessera.| 
| `[avg\_img\_size]` | Intero. Dimensione media dell'immagine della tessera.| 
| `[expiration\_time\_minutes]` | Intero. Specifica se le tessere devono scadere dopo il numero di minuti indicato. Verranno comunque visualizzate, ma anche scaricate nuovamente.| 

La classe che supporta questa sorgente di tessere si trova in o vicino a [View](https://github.com/osmandapp/Osmand/blob/master/OsmAnd-java/src/main/java/net/osmand/map/TileSourceManager.java#L28).