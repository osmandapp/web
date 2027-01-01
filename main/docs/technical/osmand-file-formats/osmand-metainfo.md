---
sidebar_position: 9
---

# Tiles Directory Format - .metainfo {#tiles-directory-format---metainfo}

The Metainfo format used in OsmAnd to store the tile layers preferences. In OsmAnd we add a number of tables extending the format:


| Field | Spec and Purpose| 
| :---- | :---------------| 
| `[url\_template]` | String. URL template to download tiles with:<br /> zoom: `{0}` or `{$z}`<br /> x: `{1}` or `{$x}` , y: `{2}` or `{$y}`.<br />  Watch the order of x / y, it could be different in the url<br />server name - `{rnd}` taken from [randoms]<br />some servers expects quadkey - `{q}` that should be used instead of XYZ<br />`{zz}` - zoom with 2 digits (`04`, `12`), `{xhex}` / `{yhex}` - x / y as 8-digit lowercase hex numbers (`00000d3e`), used by ArcGIS exploded tile caches (OsmAnd 5.6+)<br />`{bbox}` - bounding box, in degrees, with format minLongitude,minLatitude,maxLongitude,maxLatitude, such as `-111.02783203,35.01200204,-111.00585938,35.02999637`<br />`{bbox_3857}` - bounding box in EPSG:3857 (Web Mercator) meters, with format minX,minY,maxX,maxY, such as `939258.2036,6105178.3232,958826.0828,6124746.2024`. It is square and matches the tile exactly, so use it for WMS servers with `SRS=EPSG:3857` (or `CRS=EPSG:3857` in WMS 1.3.0): with `{bbox}` and `EPSG:4326` some servers return empty tiles, because the image has to be stretched<br />examples:<br />`http://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{$z}/{$y}/{$x}`<br />`https://server/tiles/L{zz}/R{yhex}/C{xhex}.png`<br />`http://a{rnd}.ortho.tiles.virtualearth.net/tiles/a{q}.jpeg?g=700`<br />`https://encdirect.noaa.gov/arcgis/services/encdirect/enc_harbour/MapServer/WmsServer?bbox={bbox}&format=image/png&service=WMS&version=1.1.1&request=GetMap&srs=EPSG:4326&width=256&height=256&layers=0,6,11&map=&styles=`<br />`https://sgx.geodatenzentrum.de/wms_dtk_bkg?FORMAT=image/png&LAYERS=DTK500&SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&STYLES=&SRS=EPSG:3857&BBOX={bbox_3857}&WIDTH=256&HEIGHT=256` | 
| `[randoms]` | String. The names of the mirrors of server. Comma-separated. One of these values will randomly replace the placeholder `{rdn}` in "url" field.| 
| `[minzoom]` | Integer. Min zoom level. In regular format (OSM, Google maps).| 
| `[maxzoom]` | Integer. Max zoom level. In regular format (OSM, Google maps).| 
| `[ellipsoid]` | Bool "true" or "false". True for Elliptic Mercator (Yandex tiles). False for regular Spheric Web Mercator (OSM, Google maps)| 
| `[inverted\_y]` | Bool "true" or "false". True for inverted Y tile number (Nakarte.me tiles).| 
| `[tile\_size]` | Integer 256 or 512. Side size of downloading tile in px.| 
| `[img\_density]` | Integer. Tile image density.| 
| `[avg\_img\_size]` | Integer.Average tile image size.| 
| `[expiration\_time\_minutes]` | Integer. Specifies if tiles shall expire after the given number of minutes. They would still be displayed, but also re-downloaded.| 

The class supporting this tile source is at or near [View](https://github.com/osmandapp/Osmand/blob/master/OsmAnd-java/src/main/java/net/osmand/map/TileSourceManager.java#L28).
