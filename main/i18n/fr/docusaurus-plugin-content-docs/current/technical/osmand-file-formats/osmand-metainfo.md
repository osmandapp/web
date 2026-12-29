---
source-hash: b804aacbf4f3979621d59a5075b1b052ea1aca80e8590fe442de0fbf23bbfbe3
sidebar_position: 9
---

# Format du répertoire de tuiles - .metainfo {#tiles-directory-format---metainfo}

Le format Metainfo utilisé dans OsmAnd pour stocker les préférences des couches de tuiles. Dans OsmAnd, nous ajoutons un certain nombre de tables étendant le format :

| Champ | Spécification et objectif| 
| :---- | :---------------| 
| `[url\_template]` | Chaîne de caractères. Modèle d'URL pour télécharger les tuiles avec :<br /> zoom : `{0}` ou `{$z}`<br /> x : `{1}` ou `{$x}` , y : `{2}` ou `{$y}`.<br />  Attention à l'ordre de x / y, il peut être différent dans l'url<br />nom du serveur - `{rnd}` pris dans [randoms]<br />certains serveurs attendent une quadkey - `{q}` qui doit être utilisée à la place de XYZ<br />`{bbox}` - boîte englobante, en degrés, au format minLongitude,minLatitude,maxLongitude,maxLatitude, tel que `-111.02783203,35.01200204,-111.00585938,35.02999637`<br />`{bbox_3857}` - boîte englobante en mètres EPSG:3857 (Web Mercator), au format minX,minY,maxX,maxY, tel que `939258.2036,6105178.3232,958826.0828,6124746.2024`. Elle est carrée et correspond exactement à la tuile ; utilisez-la donc pour les serveurs WMS avec `SRS=EPSG:3857` (ou `CRS=EPSG:3857` en WMS 1.3.0) : avec `{bbox}` et `EPSG:4326`, certains serveurs renvoient des tuiles vides, car l'image doit être étirée<br />exemples :<br />`http://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{$z}/{$y}/{$x}`<br />`http://a{rnd}.ortho.tiles.virtualearth.net/tiles/a{q}.jpeg?g=700`<br />`https://encdirect.noaa.gov/arcgis/services/encdirect/enc_harbour/MapServer/WmsServer?bbox={bbox}&format=image/png&service=WMS&version=1.1.1&request=GetMap&srs=EPSG:4326&width=256&height=256&layers=0,6,11&map=&styles=`<br />`https://sgx.geodatenzentrum.de/wms_dtk_bkg?FORMAT=image/png&LAYERS=DTK500&SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&STYLES=&SRS=EPSG:3857&BBOX={bbox_3857}&WIDTH=256&HEIGHT=256` | 
| `[randoms]` | Chaîne de caractères. Les noms des miroirs du serveur. Séparés par des virgules. Une de ces valeurs remplacera aléatoirement le placeholder `{rdn}` dans le champ "url".| 
| `[minzoom]` | Entier. Niveau de zoom minimum. Au format régulier (OSM, Google maps).| 
| `[maxzoom]` | Entier. Niveau de zoom maximum. Au format régulier (OSM, Google maps).| 
| `[ellipsoid]` | Booléen "true" ou "false". True pour Mercator elliptique (tuiles Yandex). False pour Mercator web sphérique régulier (OSM, Google maps)| 
| `[inverted\_y]` | Booléen "true" ou "false". True pour un numéro de tuile Y inversé (tuiles Nakarte.me).| 
| `[tile\_size]` | Entier 256 ou 512. Taille latérale de la tuile téléchargée en px.| 
| `[img\_density]` | Entier. Densité de l'image de la tuile.| 
| `[avg\_img\_size]` | Entier. Taille moyenne de l'image de la tuile.| 
| `[expiration\_time\_minutes]` | Entier. Spécifie si les tuiles doivent expirer après le nombre de minutes donné. Elles seraient toujours affichées, mais aussi re-téléchargées.| 

La classe prenant en charge cette source de tuiles se trouve à ou près de [View](https://github.com/osmandapp/Osmand/blob/master/OsmAnd-java/src/main/java/net/osmand/map/TileSourceManager.java#L28).