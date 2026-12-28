---
source-hash: d43da7ec67660145b04965d60d0c3de99861b40e2580df01e41f994efe7f173f
sidebar_position: 9
title: Ressourcen und Anpassungen
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AllStores from '@site/src/components/buttons/AllStores.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';


## OsmAnd erkunden {#explore-osmand}

OsmAnd ist eine leistungsstarke App mit einer breiten Nutzerbasis, und über die offizielle Dokumentation hinaus gibt es zahlreiche von der Community erstellte Ressourcen.  

Dieser Artikel sammelt Links zu benutzerdefinierten Handbüchern, Social-Media-Gruppen, Plugins, Kartenstilen und mehr. Erkunden Sie diese Ressourcen, um Ihr Wissen zu erweitern, Ihr OsmAnd-Erlebnis anzupassen und sich mit anderen Nutzern zu vernetzen.


## Social-Media-Gruppen {#social-media-groups}

Um sich mit anderen OsmAnd-Nutzern zu vernetzen, Fragen zu stellen und Ihre Erfahrungen zu teilen, treten Sie einer der vielen Social-Media-Gruppen bei, die der App gewidmet sind. Diese Gruppen sind lebendige Gemeinschaften, in denen Nutzer Tipps austauschen, Funktionen diskutieren und Rat suchen können.

| Plattform | Gruppenname | Beschreibung | Link |
| :-- | :-- | :-- | :-- |
| Facebook | OsmAnd users community (*English*)  |  Dies ist eine Gruppe, in der OsmAnd-Nutzer anderen Nutzern helfen können.  |  [Facebook](https://www.facebook.com/groups/osmandusers/) |
|  Facebook | Osmand-gebruikers (*Dutch*)  |  Wil je op de hoogte blijven van updates en/of wijzigingen in de app "Osmand", dan lees je deze hier. Ook tips, vragen, opmerkingen zijn welkom.  |  [Facebook](https://www.facebook.com/groups/1734792863427411) |
|  Facebook | OSMAND+ Aide Partage et Astuces (*French*)  |  Aide Partage et Astuces |  [Facebook](https://www.facebook.com/groups/584042065963135) |
|  Facebook | LC8 Rally OsmAnd user group (*English*)  |  Zum Austausch von Erfahrungen mit der Nutzung von OsmAnd. |  [Facebook](https://www.facebook.com/groups/1848734328597008) |
|  Facebook | Osmand Italian's friends (*Italian*)  |  Zum Austausch von Erfahrungen mit der Nutzung von OsmAnd. |  [Facebook](https://www.facebook.com/groups/231397842534959/) |
|  Google Groups | Osmand (*English*)  | Eine Gruppe, in der Nutzer Tipps teilen, Fragen beantworten und die Funktionalitäten von OsmAnd diskutieren. | [Google Groups](https://groups.google.com/g/osmand)  |
|  Reddit | OsmAnd - discussion and support  | Die Reddit-Community für OsmAnd-Nutzer. Stellen Sie Fragen, teilen Sie Erfahrungen oder präsentieren Sie Ihre benutzerdefinierten Kartenstile. |  [Reddit OsmAnd](https://www.reddit.com/r/osmand/) |
|  Telegram | OsmAnd News channel (*English*)  | Die offizielle OsmAnd-Gruppe für Ankündigungen und Updates direkt von den Entwicklern. |  [Telegram OsmAnd](https://t.me/OsmAnd_News) |
|  X (Twitter) | OsmAnd news channel  | Offizielle OsmAnd-Gruppe für Live-Diskussionen, Ankündigungen und Updates. | [X (Twitter) OsmAnd](https://x.com/osmandapp/) |
|  Instagram | OsmAnd news channel | Eine Community, in der Sie chatten, Tipps austauschen und Hilfe zu OsmAnd-Funktionen erhalten können. | [Instagram OsmAnd](https://www.instagram.com/osmand.map/) |


## Konverter {#converters}

Die folgende Liste enthält Konverter für verschiedene von OsmAnd unterstützte Datentypen, die es den Nutzern ermöglichen, unterschiedliche Datenformate zu übertragen, zu ändern und zu integrieren.

| Typ | Beschreibung | Link |
|-- | -- | --|
| GoogleMap To OSMAnd GPX | Erstellt einen Ordner mit GPX-Dateien im OSMAnd-Stil aus einer Google My Maps-Karte (GMap) | [GitHub](https://github.com/tmusolf/GoogleMapToOSMAndGPX) |
| KML to OsmAnd GPX | Python-Skript zum Konvertieren von *KML*-Dateien in das *GPX*-Format mit Symbolen. Weitere Werkzeuge verfügbar. |[GitHub](https://github.com/tmusolf/KMLtoOSMAndGPX) |
| KMZ to GPX | Python-Skript zum Konvertieren von *KMZ*-Dateien in das *GPX*-Format, einschließlich Symbolen. | [GitHub](https://github.com/mariush444/gmapIcons2osmand) |
| Garmin | Werkzeug zum Konvertieren von Garmin Basecamp-Dateien für OsmAnd. | [GitHub](https://github.com/maurizioandreotti/GPX-Basecamp-2-OsmAnd)|
| GeoPDF/Tiff, ozi to OsmAnd | Konvertierung der Kartenformate geoPDF, geoTiff und ozi für OsmAnd. | [GitHub](https://github.com/mariush444/raster2osmand) |
| GPX to KML | Werkzeug zum Konvertieren von OsmAnd-*GPX*-Dateien in das *KML*-Format unter Beibehaltung der Symbole. | [GitHub](https://github.com/mariush444/osmand2kml) |
| iOverlander GPX to OsmAnd | Python-Skript zum Konvertieren von iOverlander-*GPX*-Dateien für den Export nach OsmAnd mit Symbolen. | [GitHub](https://github.com/mariush444/Osmand-tools/blob/main/iOver.zip) |
| Topokarte zum Ausdrucken| Dies ist [ein Werkzeug](https://github.com/acui/osmand_topo_map_generator), um eine druckbare topografische Karte aus Screenshots von OsmAnd (https://osmand.net) zu erstellen. Die Karte verwendet das UTM-Gitter und enthält Deklinationsangaben. Sie ist für die Verwendung mit einem Kompass oder einem GPS-Gerät mit UTM-Koordinaten gedacht.| [GitHub](https://github.com/acui/osmand_topo_map_generator)|
| GPX Solar | GPXsolar wirft von jedem Punkt eines GPX-Tracks einen Strahl in Richtung Sonne und prüft ihn für ein bestimmtes Datum und eine bestimmte Uhrzeit gegen das Gelände und die Vegetation (0,5 m HD-LiDAR / IGN). Es zeigt Ihnen Meter für Meter, ob Sonne oder Schatten herrscht. | [GPX Solar](https://github.com/nico579/gpxsolar)|
| lidar2map | Ein eigenständiges Werkzeug, das öffentliche LiDAR-Daten von nationalen Portalen in 22 Ländern herunterlädt| [lidar2map](https://github.com/nico579/lidar2map)|
| GPX-Steigungsfarben | Färbt einen GPX-Track nach Steigung: Anstiege, Abstiege und flache Abschnitte werden zu separaten Tracks mit jeweils eigener Farbe, die in die Datei geschrieben werden, sodass OsmAnd sie anzeigt. Das Gefälle ist vorzeichenbehaftet, folgt also der Fahrtrichtung. | [GitHub](https://github.com/xdanielex/gpx-slope-colors) |

## Benutzerdefinierte Ressourcen {#custom-resources}

### Handbücher {#manuals}

Die offizielle Dokumentation von OsmAnd ist umfassend, aber die Community hat auch eine Reihe von benutzerdefinierten Handbüchern erstellt, um Nutzern bei spezifischen Funktionen und Anwendungsfällen zu helfen.  

Diese Handbücher, die in mehreren Sprachen verfügbar sind, bieten oft einzigartige Einblicke, Tipps und Tricks, die in den offiziellen Anleitungen möglicherweise nicht behandelt werden. Diese Ressourcen sind praktische Ergänzungen zum offiziellen [OsmAnd-Benutzerhandbuch](https://osmand.net/docs/user/), und bieten weitere Informationen zu den Funktionen der App.

| Sprache | Beschreibung | Link |
| :-- | :-- | :-- |
| Spanisch  |  ¿Qué es OsmAnd y para qué sirve?  |  [Goiena](https://www.goiena.org/osmand) |
| Spanisch  |  Este manual tiene el fin de explicar detalladamente todas las funciones que tiene esta app, entre ellas explicar de qué manera funciona el waypoint, los tracks y el Go to. Todo ello con la intención de obtener más herramientas para la navegación virtual y que sirva como herramienta para los trabajos geodésicos. |  [Geodesia](https://www.studocu.com/pe/document/universidad-nacional-de-ingenieria/geodesia/manual-de-uso-aplicativo-osmand-gps-trabajo-de-campo/18722995) |
| Spanisch  |  OSMAnd, alternativa libre a Google Maps con muchas functions.  |  [Mapcolabora](https://mapcolabora.org/post/2024/2024-05-21-intro_osmand/) |
| Tschechisch   | OsmAnd CZ je český web podporující navigaci OsmAnd. Najdete zde návody, testy, tipy, aktuality a recenze.   | [OsmAnd CZ](https://osmand.cz/) |
| Französisch  | Ces tutoriels sont désormais disponible sur cette chaîne YouTube.  | [RandoVélo](https://randovelo.touteslatitudes.fr/osmand/)  |
| Italienisch | Guida non ufficiale a OsmAnd, l'app di cartografia e navigazione per Android e iOS -- In Italiano!  | [GuidaOsmAnd](https://github.com/Max1234-Ita/GuidaOsmand)   |
| Niederländisch | OsmAnd Handleiding 2021. | [OsmAnd Handleiding 2021](https://compostelagenootschap.be/wp-content/uploads/2021/09/OsmAnd_handleiding_v2.pdf)   |
| Niederländisch | OsmAnd Nederlandse instructie. | [Nederlandse instructie](https://docs.google.com/document/d/1JdyVswTcfrpVmflLZ_WBKEhmndlJBl57qPuAWFv5Pqg/edit?usp=drivesdk)   |
| Niederländisch | Filmpjes zijn door mij gemaakt met korte en duidelijke uitleg over de werking van Osmand. | [Janiek.de](https://www.janiek.be/?fbclid=IwZXh0bgNhZW0CMTAAAR2zi1q2NqTAc14Y_7W129qapWYQLVxW1e8CuY19_KtplyV6z613q3W6nWo_aem_xWMmPwTXqmVA43tIxhB-VA)   |
| Deutsch | Osmand Anleitung: Kostenlose Karten- und Navigations App  |  [Rudis Smartphone Tipps](https://www.smartphone-tipp.de/apps/anleitung-osmand/) |
| Русский  | Навигация для бездорожья, экспедиций, воды (и не только)! OsmAnd! – пора сменить олдскульный Ozi-к, не теряя генштаба, спутника, openstreetmap, и прочих прелестей! Инструкция, Руководство и Фишки!  |  [Drive2](https://www.drive2.ru/l/533880791202005393/) |


### Plugins {#plugins}

Das Folgende ist eine Liste von [benutzerdefinierten Plugins](../plugins/custom.md), die vom OsmAnd-Team und seiner Nutzer-Community entwickelt wurden und erweiterte Funktionalität für spezifische Anwendungsfälle bieten.

| Name | Beschreibung | Plugin's Link |
|--|--|--|
| Advanced Profiles & Maps  | Daten von [OsmAnd Rendering Github](https://github.com/OsmAnd-Rendering). Das Plugin fügt die Kartenstile Enduro, CycloRoute und Wandern hinzu (weitere Informationen [hier](../map/map-styles.md#default-map-styles)) sowie 5 neue [Profile](https://osmand.net/docs/user/personal/profiles) (Fußgänger, Fahrrad und drei Motorradprofile). Es bietet auch Online-Karten für Spanien, Frankreich, Norwegen, die Schweiz, Österreich, Belgien und Argentinien über das Menü [Karten & Ressourcen](../personal/maps-resources.md#extra-maps) im Ordner *Advanced Online Maps*. | [Advanced Profiles & Maps](https://osmand.net/uploads/plugins/osmand.rendering.plugin/1/osmand.rendering.plugin-1.osf)  |
| Saudi Arabia Desert Maps by Rahal Team  | Eine professionelle Offline-Karte des Königreichs Saudi-Arabien, die topografische Merkmale, Straßen, Städte, Dörfer und Wasserquellen enthält. Perfekt für Wüstentouren. Besuchen Sie [Rahal Maps](https://rahalteam.com) für weitere Informationen. | [🇸🇦 Saudi Arabia Desert Maps by Rahal Team](https://osmand.net/uploads/plugins/desert.saudi.plugin/1/desert.saudi.plugin-1.osf)  |
| 3D Position Icons  | Dieses Paket fügt eine 3D-Modelloption für Profile hinzu (Es ist ein Beispiel, wie man eigene 3D-Icons zu OsmAnd hinzufügen kann). Passen Sie das Aussehen über das Menü an: [*OsmAnd-Menü → Einstellungen → Profil → Profil-Aussehen → wählen Sie das 4.-5. Symbol des Positionssymbols*](../personal/profiles.md#profile-appearance). | [3D Position Icons](https://osmand.net/uploads/plugins/model.plugin/1/model.plugin-1.osf)  |
| AnyGIS Online Maps Collection | Daten von [AnyGIS web page](https://anygis.ru/index_en). Eine Sammlung verschiedener Online-Kartenquellen, darunter Satelliten-, Touristen- und historische Karten.  | [AnyGIS Online Maps Collection](https://osmand.net/uploads/plugins/ru.anygis.plugin/2/ru.anygis.plugin-2.osf)  |
| Offline Map Legend | Dieses Paket fügt eine Offline-Kartenlegende hinzu (Version 1.01; 03-04-2024), zugänglich über *Menü → Meine Orte → Favoriten → Kartenlegende*. Die Kartenlegende ist also an [diesem Ort](https://osmand.net/map/?pin=45.738777,36.493324#12/45.7340/36.5059) verfügbar.  | [Offline Map Legend](https://osmand.net/uploads/plugins/legend.plugin/1/legend.plugin-1.osf)  |
| 🇺🇸US Lands & Trails | Eine Sammlung spezialisierter US-Karten, konvertiert in das OsmAnd-OBF-Format, mit<ul><li>[USGS Public lands and protected areas (PAD-US 3.0), by state](https://www.usgs.gov/programs/gap-analysis-project/science/pad-us-data-overview),</li><li>[USFS Trails and Roads, nationwide](https://www.fs.usda.gov/visit/maps),</li><li>[BLM Roads and Trails, nationwide](https://www.blm.gov/maps),</li><li>[BLM Receation Activity POIs, nationwide](https://www.blm.gov/maps),</li><li>[Private lands (parcel data), for some states](https://www.usgs.gov/core-science-systems/ngp/tnm-corps/authoritative-source-parcel-viewer)</li></ul>Weitere Informationen auf [Reddit](https://www.reddit.com/r/OsmAnd/comments/19erp5z/padus_usgs_topo_usgs_national_map_arcgis_world/). | [🇺🇸US Lands & Trails](https://osmand.net/uploads/plugins/us.maps/2/us.maps-2.osf)  |
| 🇵🇱Poland UMP Map | [UMP](https://ump.waw.pl/) deckt den größten Teil Polens ab und wird kontinuierlich weiterentwickelt. Lange Zeit wurde der Name UMP-pcPL (mapą prawie całej Polski) verwendet. | [🇵🇱Poland UMP Map](https://osmand.net/uploads/plugins/UMP_map.plugin/1/UMP_map.plugin-1.osf)  |
| Outdoor Explorer  |  Dieses Plugin enthält einen leichtgewichtigen Kartenstil, der die Sichtbarkeit von unbefestigten Straßen und Wegen in OsmAnd verbessert.  | [Outdoor Explorer](https://osmand.net/uploads/plugins/outdoor-explorer.plugin/1/outdoor-explorer.plugin-1.osf)  |
| 🇺🇸GeOsm Colorado Geology | Eine Offline-Geologiekarte von Colorado: antippbare Gesteinseinheiten mit Beschreibungen, Verwerfungen, Fossilienübersichten, Bergwerken und Streich- und Fallzeichen, mit dem Kartenstil "GeOsm geology" und optionalen Referenzpunkten mit Bildern. Daten von [Macrostrat](https://macrostrat.org), USGS, dem National Park Service und der Paleobiology Database. [Installationshinweise und Quellcode](https://github.com/Ogrueb/GeOsmAnd). | [🇺🇸GeOsm Colorado Geology](https://github.com/Ogrueb/GeOsmAnd/releases/latest/download/GeOsm_Colorado.osf) |


### Kartenstile {#map-styles}

Die Standarddatei [render.xml](https://github.com/osmandapp/OsmAnd-resources/blob/master/rendering_styles/default.render.xml) (Kartenstil) [kann modifiziert werden](../../technical/osmand-file-formats/osmand-rendering-style.md), um individuellen Vorlieben gerecht zu werden. Die folgende Tabelle zeigt von Nutzern vorgeschlagene Kartenstile.

| Quellenname | Beschreibung | Link |
| -- | -- | --|
| Gravel Roads Seeker | Kartenstil, der eine bessere Visualisierung der Straßenoberfläche bietet und zwischen befestigten und unbefestigten Straßen unterscheidet (*Französisch* Webseite). | [Gravel Roads Seeker](https://sites.google.com/view/gravel-roads-seeker/planification-navigation/osmand) |
| OsmAnd Rendering GitHUB | Eine Sammlung von Zugriffen auf Online-Karten, topografische Karten, Orthofotos und andere geografische Ressourcen, die von einigen der wichtigsten geografischen Institutionen in verschiedenen Ländern verfügbar sind. Updates werden laufend durchgeführt, aber wenn Dateien veraltet sind, werden die Nutzer gebeten, dies zu melden. | [Online Maps: ARG, AT, BE, CH, ES, FR, NO](https://github.com/OsmAnd-Rendering/Online-Maps) |
| TopoHAWater | Eine topografische Karte mit der Option *Alles Wasser ausblenden*, beigesteuert von [mariush444](https://github.com/mariush444/Osmand-tools). |[TopoHAWater.osf](https://github.com/mariush444/Osmand-tools/raw/main/TopoHAWater.osf)|
| UniMap | Das Repository dient dazu, von Nutzern erstellte benutzerdefinierte Kartenstile für andere Nutzer bereitzustellen. |[UniMap from GitHub](https://github.com/basings/OsmAnd-custom-map-styles)|
| OsmAndRailwayStyles | Offline-Kartenstile mit Fokus auf Eisenbahnen, die ein Farbschema ähnlich wie [OpenRailwayMap](https://www.openrailwaymap.org/) verwenden. |[OsmAndRailwayStyles GitHub](https://github.com/fuzzysolutions/OsmAndRailwayStyles)|
| Highlighted Admin Boundaries | Der Karten-Rendering-Stil basiert auf dem OsmAnd-Standard, mit stärker hervorgehobenen Verwaltungsgrenzen für eine bessere Sichtbarkeit. |[Highlighted Admin Boundaries](https://github.com/Max1234-Ita/GuidaOsmand/blob/main/risorse/rendering/en_highlighted_boundaries.md)|
| Open Fiets map | [Die Openfietsmap](https://sites.google.com/site/openfietsmap/home?authuser=0) ist ein auf Radfahren ausgerichteter Kartenstil, der Radwege (in rot), Radrouten (blau gestrichelt), Radpfade (rot gestrichelt) und Straßen mit begrenztem Fahrzeugverkehr, wie z. B. Fahrradstraßen (durchgezogene rote Ränder), hervorhebt.  |[OpenFietsMap-style GitHub](https://github.com/ligfietser/OFM_Osmand)|
| Selection Map Style | ["Selection" Map Style](https://groups.google.com/g/osmand/c/DS7WywdgsDA) ist ein Kartenstil von Holder Tamm, der es Ihnen ermöglicht, auszuwählen, ob bestimmte Objekte ausgeblendet werden sollen oder nicht.  |["Selection" Map Style](https://groups.google.com/g/osmand/c/DS7WywdgsDA)|
| Slate coast | Ein neu eingefärbter Standardstil im Geiste von Open-World-Spielkarten: tagsüber graue Häuserblöcke und blaugrünes Wasser, nachts eine Neonpalette. Erstellt vom OsmAnd-Team, beschrieben im [Blogartikel](https://osmand.net/blog/slate-coast-style). |[slate-coast.osf](https://osmand.net/uploads/osf/slate-coast.osf?utm_source=docs&utm_medium=website&utm_campaign=slate_coast_style)|
| ExplorerRS | [Der ExplorerRS-Rendering-Stil](https://github.com/sykoram/OsmAnd-ExplorerRS) basiert hauptsächlich auf UniMap und routes.addon.render.xml  |["ExplorerRS" Map Style](https://github.com/sykoram/OsmAnd-ExplorerRS/blob/main/README.md)|
| Storm Chasing | [Dies ist ein OsmAnd-Rendering-Stil, der für Storm Chasing optimiert ist](https://github.com/pqo/stormchasing-rendering-style)  |[Stormchasing rendering style](https://github.com/pqo/stormchasing-rendering-style/blob/main/stormchasing.render.xml)|
| Forest and Wildlife Sanctuaries | Hebt die Wald- und Wildschutzgebiete in den Bayerischen Alpen entweder durch farbige Grenzen oder schattierte Polygone hervor. | [ProtectedAreasRendering](https://github.com/Chefche/OsmandProtectedAreasRendering) |


### Routing

Die Standarddatei `routing.xml` kann angepasst werden, um Routing-Algorithmen und -Parameter für bestimmte Bedingungen zu ändern.

| Quellenname | Beschreibung | Link |
| -- | -- | --|
| Weather-aware Routing (Gh0stz0x) | Benutzerdefinierte `routing.xml`-Anpassung, die die Routenberechnung für regnerische Bedingungen anpasst, indem Oberflächentyp (z. B. blanker Fels), Steigung und offizielle Schwierigkeitsgrade von Wegen (CAI/SAC-Skalen) berücksichtigt werden, sowie verbesserte „Tunnel vermeiden“-Logik. | [Gh0stz0x/OsmAnd-resources](https://github.com/Gh0stz0x/OsmAnd-resources) |


### Offline-Karten {#offline-maps}

Benutzerdefinierte Vektorkarten (OBF-Dateien), die von Nutzern erstellt wurden.

| Quellenname | Beschreibung | Link|
| -- | -- | --|
| OpenSuperMaps | Karten, die von [pnoll1](https://github.com/pnoll1) erstellt wurden und detaillierte Vektorkarten bieten. |[OpenSuperMap](https://opensupermaps.com/)|
| UMP PL | [UMP-pcPL](https://ump.waw.pl/) - eine alternative Karte von Polen. |[UMP-PL plugin](https://github.com/mariush444/Osmand-tools/blob/main/UMP-PL-OsmAnd_v4_plugin.osf)|


### Online-Karten-Sammlung {#online-maps-collection}

Die folgende Tabelle listet verschiedene von Nutzern erstellte Online-Kartenquellen auf, die den Zugriff auf spezialisierte Kartendaten aus verschiedenen geografischen Regionen und Diensten ermöglichen.

| Name | Beschreibung | Link|
| -- | -- | --|
| Gravel Roads Seeker | Schotterstraßenkarte (Webseite auf *Französisch*). Eine Online-Karte, die in Echtzeit von Kachelservern wie WMTS (Web Map Tile Service) oder WMS (Web Map Service) generiert wird. | [Gravel Roads Seeker](https://sites.google.com/view/gravel-roads-seeker/cartes-hors-route/cartes-online?authuser=0) |
| OsmAnd Rendering GitHUB | Eine Sammlung von Online-Karten, einschließlich Topo, Orthofotos und anderen, die von einigen der wichtigsten geografischen Institute verschiedener Länder verfügbar sind. | [OsmAnd Rendering GitHub](https://osmand-rendering.github.io/Online-Maps/index_EN.html) |
| RainViewer | [RainViewer](https://www.rainviewer.com/api/weather-maps-api.html) Karte mit verschiedenen [Farbschemata](https://www.rainviewer.com/api/color-schemes.html) |[RainViewer-osf data](https://github.com/mariush444/Osmand-tools/raw/main/RainViewer.osf) |
| Basemap AT WMTS | Der Satz von Karten von Österreich basierend auf [basemap.at WMTS](https://basemap.at/en/), erstellt von mariush444 |[Austria-basemap.osf](https://github.com/mariush444/Osmand-tools/raw/main/%F0%9F%87%A6%F0%9F%87%B9%20Austria-basemap.osf)|
| OsmAnd maps IGN (FR) | Der Satz von Karten, die vom französischen geografischen Institut IGN bereitgestellt werden. | [OsmAnd maps IGN (FR) - GitHub](https://github.com/OSM-Plein-Air/OsmAnd-maps-IGN/releases)|
| AnyGis maps collection | Die Seite bietet eine Sammlung von Karten für ländliche Urlaube, einschließlich Touristen-, Berg-, Seekarten und vielen anderen. | [AnyGis](http://anygis.ru/Web/Html/Osmand_en)|
| PREVIFOC Wildfire Risk (ES) | Unabhängiges OsmAnd-Overlay, das die heutigen und morgigen Waldbrandrisikostufen für die Comunitat Valenciana, Spanien, anhand offizieller öffentlicher Daten anzeigt. | [Projekt und Installation](https://previfoc.davidramosweb.com) · [GitHub](https://github.com/davidramosweb/OsmAnd-incendios) · [Direktes `.osf`-Paket](https://previfoc.davidramosweb.com/previfoc.osf) |





<!-- Hardware

| hardware|	!!! there are commercial companies but the links are NOT affiliated !!!	|
|--|--|
| barbuttons|	[JaxeADV](https://jaxeadv.com/barbuttons) </br> [ARN Rally](https://www.arnrally.com/arn-rally/en/products/remotes)</br>[SilverFox](https://www.silverfoxcontrollers.com/)</br>[Remotek](https://www.remotek.no/)</br>[7SOLID](https://7solid.myshopify.com/en)</br>[THORK RACING](https://www.thorkracing.com/produto/dmd-remote1/)</br>[summiot](https://summiot.com/en/)</br>[URSAE system](https://ursaesystem.com/)</br>[Carpe Iter](https://carpe-iter.eu/)</br>[HEASA PARTS](https://hesaparts.com/en/categoria-producto/remote-12v-en-en/) |

-->

## Engagieren Sie sich bei OsmAnd: Teilen, Vorschlagen und Verbinden {#engage-with-osmand-share-suggest-and-connect}

Wenn Sie Vorschläge für neue Kartenstile, Plugins haben oder vielleicht mit Ihren eigenen Kreationen zur Erweiterung der OsmAnd-Community-Ressourcen beitragen möchten, kontaktieren Sie uns bitte. Wir schätzen und begrüßen Ihre Beiträge zur Weiterentwicklung der OsmAnd-Datenbank.

- **Folgen**: <LinksSocial/>  

- **Beitreten**: <LinksTelegram/>  

- **Beziehen**: <AllStores/>