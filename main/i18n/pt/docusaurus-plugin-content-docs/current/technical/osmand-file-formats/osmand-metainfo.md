---
source-hash: b804aacbf4f3979621d59a5075b1b052ea1aca80e8590fe442de0fbf23bbfbe3
sidebar_position: 9
---

# Formato do Diretório de Blocos - .metainfo {#tiles-directory-format---metainfo}

O formato Metainfo é usado no OsmAnd para armazenar as preferências das camadas de blocos. No OsmAnd, adicionamos várias tabelas que estendem o formato:


| Campo | Especificação e Finalidade | 
| :---- | :---------------| 
| `[url\_template]` | String. Modelo de URL para baixar os blocos com:<br /> zoom: `{0}` ou `{$z}`<br /> x: `{1}` ou `{$x}` , y: `{2}` ou `{$y}`.<br />  Atenção à ordem de x / y, ela pode ser diferente na url<br />nome do servidor - `{rnd}` obtido de [randoms]<br />alguns servidores esperam quadkey - `{q}`, que deve ser usado em vez de XYZ<br />`{bbox}` - caixa delimitadora, em graus, no formato minLongitude,minLatitude,maxLongitude,maxLatitude, como `-111.02783203,35.01200204,-111.00585938,35.02999637`<br />`{bbox_3857}` - caixa delimitadora em metros EPSG:3857 (Web Mercator), no formato minX,minY,maxX,maxY, como `939258.2036,6105178.3232,958826.0828,6124746.2024`. Ela é quadrada e corresponde exatamente ao bloco, portanto use-a para servidores WMS com `SRS=EPSG:3857` (ou `CRS=EPSG:3857` no WMS 1.3.0): com `{bbox}` e `EPSG:4326` alguns servidores retornam blocos vazios, porque a imagem precisa ser esticada<br />exemplos:<br />`http://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{$z}/{$y}/{$x}`<br />`http://a{rnd}.ortho.tiles.virtualearth.net/tiles/a{q}.jpeg?g=700`<br />`https://encdirect.noaa.gov/arcgis/services/encdirect/enc_harbour/MapServer/WmsServer?bbox={bbox}&format=image/png&service=WMS&version=1.1.1&request=GetMap&srs=EPSG:4326&width=256&height=256&layers=0,6,11&map=&styles=`<br />`https://sgx.geodatenzentrum.de/wms_dtk_bkg?FORMAT=image/png&LAYERS=DTK500&SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&STYLES=&SRS=EPSG:3857&BBOX={bbox_3857}&WIDTH=256&HEIGHT=256` | 
| `[randoms]` | String. Os nomes dos espelhos do servidor. Separados por vírgula. Um desses valores substituirá aleatoriamente o marcador `{rdn}` no campo "url".| 
| `[minzoom]` | Inteiro. Nível mínimo de zoom. No formato regular (OSM, Google Maps).| 
| `[maxzoom]` | Inteiro. Nível máximo de zoom. No formato regular (OSM, Google Maps).| 
| `[ellipsoid]` | Booleano "true" ou "false". True para Mercator elíptico (blocos do Yandex). False para o Web Mercator esférico regular (OSM, Google Maps)| 
| `[inverted\_y]` | Booleano "true" ou "false". True para número Y do bloco invertido (blocos do Nakarte.me).| 
| `[tile\_size]` | Inteiro 256 ou 512. Tamanho do lado do bloco baixado, em px.| 
| `[img\_density]` | Inteiro. Densidade da imagem do bloco.| 
| `[avg\_img\_size]` | Inteiro. Tamanho médio da imagem do bloco.| 
| `[expiration\_time\_minutes]` | Inteiro. Especifica se os blocos devem expirar após o número de minutos indicado. Eles ainda serão exibidos, mas também baixados novamente.| 

A classe que dá suporte a essa fonte de blocos está em ou próxima de [Ver](https://github.com/osmandapp/Osmand/blob/master/OsmAnd-java/src/main/java/net/osmand/map/TileSourceManager.java#L28).
