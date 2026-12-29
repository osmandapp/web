---
source-hash: b804aacbf4f3979621d59a5075b1b052ea1aca80e8590fe442de0fbf23bbfbe3
sidebar_position: 9
---

# Format katalogu kafelków - .metainfo {#tiles-directory-format---metainfo}

Format Metainfo używany w OsmAnd do przechowywania preferencji warstw kafelków. W OsmAnd dodajemy szereg tabel rozszerzających format:

| Pole | Specyfikacja i przeznaczenie |
| :---- | :--------------- |
| `[url\_template]` | Ciąg znaków. Szablon URL do pobierania kafelków z:<br /> zoom: `{0}` lub `{$z}`<br /> x: `{1}` lub `{$x}`, y: `{2}` lub `{$y}`.<br /> Zwróć uwagę na kolejność x / y, może być inna w adresie URL<br /> nazwa serwera - `{rnd}` pobrane z [randoms]<br /> niektóre serwery oczekują quadkey - `{q}`, który powinien być użyty zamiast XYZ<br /> `{bbox}` - ramka ograniczająca, w stopniach, w formacie minDługość,minSzerokość,maxDługość,maxSzerokość, np. `-111.02783203,35.01200204,-111.00585938,35.02999637`<br /> `{bbox_3857}` - ramka ograniczająca w metrach w układzie EPSG:3857 (Web Mercator), w formacie minX,minY,maxX,maxY, np. `939258.2036,6105178.3232,958826.0828,6124746.2024`. Jest kwadratowa i dokładnie odpowiada kafelkowi, dlatego używaj jej dla serwerów WMS z `SRS=EPSG:3857` (lub `CRS=EPSG:3857` w WMS 1.3.0): przy `{bbox}` i `EPSG:4326` niektóre serwery zwracają puste kafelki, ponieważ obraz trzeba rozciągnąć<br /> przykłady:<br /> `http://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{$z}/{$y}/{$x}`<br /> `http://a{rnd}.ortho.tiles.virtualearth.net/tiles/a{q}.jpeg?g=700`<br /> `https://encdirect.noaa.gov/arcgis/services/encdirect/enc_harbour/MapServer/WmsServer?bbox={bbox}&format=image/png&service=WMS&version=1.1.1&request=GetMap&srs=EPSG:4326&width=256&height=256&layers=0,6,11&map=&styles=`<br /> `https://sgx.geodatenzentrum.de/wms_dtk_bkg?FORMAT=image/png&LAYERS=DTK500&SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&STYLES=&SRS=EPSG:3857&BBOX={bbox_3857}&WIDTH=256&HEIGHT=256` |
| `[randoms]` | Ciąg znaków. Nazwy lustrzanych serwerów. Oddzielone przecinkami. Jedna z tych wartości losowo zastąpi symbol zastępczy `{rdn}` w polu "url". |
| `[minzoom]` | Liczba całkowita. Minimalny poziom powiększenia. W regularnym formacie (OSM, Google Maps). |
| `[maxzoom]` | Liczba całkowita. Maksymalny poziom powiększenia. W regularnym formacie (OSM, Google Maps). |
| `[ellipsoid]` | Wartość logiczna "true" lub "false". True dla Mercatora eliptycznego (kafelki Yandex). False dla regularnego sferycznego Mercatora sieciowego (OSM, Google Maps). |
| `[inverted\_y]` | Wartość logiczna "true" lub "false". True dla odwróconego numeru kafelka Y (kafelki Nakarte.me). |
| `[tile\_size]` | Liczba całkowita 256 lub 512. Rozmiar boku pobieranego kafelka w pikselach. |
| `[img\_density]` | Liczba całkowita. Gęstość obrazu kafelka. |
| `[avg\_img\_size]` | Liczba całkowita. Średni rozmiar obrazu kafelka. |
| `[expiration\_time\_minutes]` | Liczba całkowita. Określa, czy kafelki mają wygasnąć po podanej liczbie minut. Nadal będą wyświetlane, ale także ponownie pobierane. |

Klasa obsługująca to źródło kafelków znajduje się w lub w pobliżu [View](https://github.com/osmandapp/Osmand/blob/master/OsmAnd-java/src/main/java/net/osmand/map/TileSourceManager.java#L28).