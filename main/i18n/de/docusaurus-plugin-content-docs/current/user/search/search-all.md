---
source-hash: d87b1741585c35fa39f8bc1e8d1cc99637b5755bd9068e0f5c28a2f2409f8270
sidebar_position: 1
title:  Alles durchsuchen
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';
import InfoAndroidOnly from '@site/src/components/_infoAndroidOnly.mdx';

<!--
<InfoIncompleteArticle/>
-->

## Übersicht {#overview}

Die **Suche** ist ein nützliches Werkzeug, um Orte schnell zu finden. Sie können die Suche verwenden, um einen Ort nach Adresse, Koordinaten, Points of Interest (POI) oder früheren Suchen zu finden. Die [Adresssuche](#search-address) ermöglicht es Ihnen, die gewünschte Adresse einzugeben, um einen genauen Standort zu erhalten. Die [Koordinatensuche](#search-coordinates) funktioniert mit geografischen Koordinaten wie Breiten- und Längengrad. Mit der [POI-Suche](#search-poi) können Sie nach Orten in der Nähe in bestimmten Kategorien suchen, wie z. B. Cafés, Hotels oder Tankstellen. Der Reiter [Erkunden](#search-explore) hebt beliebte Orte in der Nähe hervor und bietet schnellen Zugriff auf kürzlich besuchte Standorte. Die Suchfunktion erleichtert die Planung von Reisen, die Navigation in unbekanntem Gelände und das Finden von POIs in der Nähe.


## Wie zu verwenden {#how-to-use}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![POI-Suchliste Android](@site/static/img/search/search_online_2_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![POI-Suchliste iOS](@site/static/img/search/poi_list_1_ios.webp)  

</TabItem>

</Tabs>

Sie müssen einen der folgenden Schritte ausführen, um Ihre Suche zu starten:

- Tippen Sie auf die [Suchen-Schaltfläche](../widgets/map-buttons.md#search) auf dem Bildschirm der Kartenanwendung und geben Sie Ihre Anfrage ein.

- Gehen Sie zum Hauptmenü *Menü → Suchen → geben Sie Ihre Suchanfrage ein*.

- Wenn Sie eine Route vorbereiten, tippen Sie auf [*Navigation → Ziel festlegen → Suchfeld*](../navigation/setup/route-navigation.md#set-target-point) *→ Suchanfrage*.  


Wichtige Informationen:

- ***Heruntergeladene Offline-Vektorkarten sind für die Suche mit OsmAnd erforderlich***.

- Zunächst **basiert die Suche auf den Daten, die sich auf der Karte im sichtbaren Bereich des Gerätebildschirms befinden**, aber wenn dort nichts gefunden wird, bietet OsmAnd an, den Suchradius zu vergrößern.  

### Grundlegende Abfragen {#basic-queries}

***Liste der Abfragen***:

- Koordinaten in allen verfügbaren Formaten.
- Adresse:
    - Straße, Hausnummer;
    - Stadt, Straße;
    - Straßenkreuzungen;
    - Stadt;
    - TIGER-Daten;
    - Postleitzahl, Hausnummer;
    - Postleitzahl, Straße, Hausnummer.
- Suche nach POI nach Name und Kategorie mit zusätzlichen Filtern.
- Suche nach OSM-Routen nach Name und Kategorie mit zusätzlichen Filtern.
- Suche nach den markantesten Gipfeln und Vulkanen.
- Suche nach Artikeln im Reiseführer (erfordert das Herunterladen der entsprechenden Reiseführer-Datei).
- Suche nach Favoriten und Wegpunkten.
- Suche nach Symbolen anhand von POI-Unterkategorienamen.
- Suche nach Tracks.
- Suche nach Geschäftsstandorten und Markennamen.
- Online-Suche (Nominatim).
- URL-Suche (Google und OsmAnd). OsmAnd kann viele geteilte Google Maps-Links erkennen, einschließlich kurzer Links von `maps.app.goo.gl`.
- Suchverlauf.

<!--
***Supported formats*:**  

***Tags*** can be used as a search query. They consist of ***a key and a value***, for example:
*addr:street=StreetName*.  
To avoid confusion, sometimes the key or value is surrounded by quotation marks: **key="value" or "key"="value"**. The quotation marks and equal sign are not part of the tag content.
-->

### Sortieren der Suchergebnisse {#sorting-search-results}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![POI-Suchliste Android](@site/static/img/search/search_sort_by.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![POI-Suchliste iOS](@site/static/img/search/search_sort_by_ios.webp)

</TabItem>

</Tabs>

OsmAnd sortiert die Suchergebnisse automatisch nach mehreren Kriterien:

1. **Übereinstimmende Abfragen** — Ergebnisse, die exakte oder teilweise Übereinstimmungen mit den von Ihnen eingegebenen Wörtern enthalten, werden höher angezeigt.

2. **Relevanz** — Objekte, deren Namen eng mit der Suchanfrage übereinstimmen, werden in der Regel höher in den Ergebnissen angezeigt.

3. **Objekttyp** — Je nach Abfrage können die Ergebnisse verschiedene Objekttypen wie Städte, Straßen, Adressen oder POIs umfassen.

4. **Entfernung** — Wenn Ergebnisse ähnliche Übereinstimmungskriterien und Objekttypen aufweisen, werden die Ergebnisse, die dem aktuellen Standort des Benutzers am nächsten liegen, zuerst angezeigt.

5. **Wichtigkeit** — Bekannte Wahrzeichen oder häufig referenzierte Orte können in den Ergebnissen höher erscheinen, wenn sie eng mit der Suchanfrage übereinstimmen.

Sie können die Sortierreihenfolge der Suchergebnisse auch manuell über den Chip *Sortieren nach* oben in der Liste der Suchergebnisse ändern. Tippen Sie auf *Sortieren nach* und wählen Sie eine der folgenden Optionen:
- **Relevanz** — Sortiert die Suchergebnisse nach Relevanz für die Suchanfrage.
- **Nächste** — Sortiert die Suchergebnisse nach Entfernung, wobei die nächstgelegenen Ergebnisse zuerst angezeigt werden.


### Volltextsuche {#full-text-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favoritensuche Android](@site/static/img/search/favorite_search_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Favoritensuche iOS](@site/static/img/search/favorite_search_ios.webp)  

</TabItem>

</Tabs>

Sie können den gewünschten Ort auf der Karte aus der Liste der Punkte finden, die während der Eingabe einer Anfrage erscheinen.

1. Beginnen Sie, den Namen oder die Adresse in die Suchleiste einzugeben.

2. Während Sie tippen, zeigt die Liste die Ergebnisse an, die mit Ihrer Anfrage übereinstimmen. Die Ergebnisse werden wie im Abschnitt [Sortieren der Suchergebnisse](#sorting-search-results) beschrieben sortiert.

3. Bei der Suche nach Namen zeigt OsmAnd Chips für POI-Typen basierend auf den in den Suchergebnissen vertretenen Typen an. Tippen Sie auf einen Chip, um die Ergebnisse nach dem ausgewählten POI-Typ zu filtern. Sie können mehrere POI-Typen auswählen. Sobald ein Chip ausgewählt ist, wird er an die erste Position in der Liste verschoben. Tippen Sie erneut auf einen ausgewählten Chip, um die Auswahl aufzuheben und zu den vollständigen Suchergebnissen zurückzukehren.

4. Wenn Sie einen [Markennamen](../search/search-poi.md#how-to-use) eingeben, beginnt die Liste mit Ergebnissen unter diesem Namen, sortiert nach der geringsten Entfernung.

5. Die Suchergebnisse können auch einen [Reiseführer-Artikel](../plan-route/travel-guides.md#travel-article) enthalten. Durch Tippen darauf wird der Artikel direkt geöffnet, anstatt einen Standort auf der Karte anzuzeigen.

Wenn nichts gefunden wird, zeigen die Suchergebnisse die Meldung *Keine Ergebnisse für* mit Ihrer Anfrage und dem Suchradius an. Tippen Sie auf *Radius vergrößern*, um in einem größeren Gebiet zu suchen. Wenn Filter auf eine POI-Kategorie angewendet sind, tippen Sie auf *Filter löschen*, um sie zurückzusetzen.

:::note Einschränkungen der TIGER-Daten bei der Adresssuche
OsmAnd hat [**TIGER-Daten**](../../technical/algorithms/trace-address-search-issues.md#us-address-search-and-tiger-data) in die US-Karten integriert, um Informationen über US-Adressen bereitzustellen. Der TIGER-Datensatz ist **bereichsbasiert** und enthält keine genauen Hausnummern, sodass einige Adressen fehlen oder ungenau sein können.
:::

### Räumliche Suche {#spatial-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Räumliche Suche Android](@site/static/img/search/spatial_search.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Räumliche Suche iOS](@site/static/img/search/spatial_search_ios.webp)

</TabItem>

</Tabs>

Die räumliche Suche ist eine Suchmaschine, die berücksichtigt, wo sich Objekte relativ zueinander befinden, und nicht nur, wie ihre Namen mit Ihrer Anfrage übereinstimmen. Sie hilft OsmAnd, Abfragen, die aus mehreren Teilen bestehen, wie z. B. einem Ortsnamen und einer POI-Kategorie, korrekt zu interpretieren.

Die räumliche Suche ist standardmäßig aktiviert und wird für POI- und Adressabfragen verwendet. Um stattdessen die Standardsuchmaschine zu verwenden, gehen Sie zu den Einstellungen des [OsmAnd-Entwicklungs-Plugins](../plugins/development.md#internal-algorithms) und deaktivieren Sie *<Translate android="true" ids="use_spatial_search"/>*. Auf iOS befindet sich diese Option im Abschnitt *<Translate ios="true" ids="shared_string_search"/>*.

**Hinweis:** Die räumliche Suche funktioniert mit Karten der Ausgabe vom Juli 2026 oder neuer. Wenn Sie nach der Aktualisierung von OsmAnd von einer Version vor 5.5 noch ältere Karten haben, wird die Meldung *<Translate android="true" ids="outdated_maps_warning_title"/>* einmal angezeigt. Tippen Sie auf *<Translate android="true" ids="shared_string_update"/>*, um die Liste der Kartenaktualisierungen zu öffnen. Wenn eine Karte einer älteren Ausgabe im Umkreis von 100 km um den Suchstandort heruntergeladen ist, wird die Standardsuchmaschine verwendet, und eine Zeile oben in den Suchergebnissen bietet an, Ihre Karten zu aktualisieren. Tippen Sie darauf, um *<Translate android="true" ids="maps_and_resources,download_tab_updates"/>* zu öffnen. Nach der Aktualisierung wird die räumliche Suche ab Ihrer nächsten Anfrage verwendet.

Mit der räumlichen Suche können Sie:
- Nach einem POI an einem bestimmten Ort suchen. Geben Sie eine Kategorie und einen Ortsnamen in einer Abfrage ein, z. B. Hotel Berlin. Der Ortsname wird als Suchbereich verwendet, und die Kategorie wird darin gesucht.
- Nach Orten suchen, die zwei Bedingungen erfüllen. Geben Sie zwei Kategorien oder eine Kategorie und eine Eigenschaft ein, z. B. Kraftstoff Diesel oder Café Vegan, um Orte zu finden, die beide Bedingungen erfüllen. Eine Abfrage wie Kraftstoff McDonald's findet Tankstellen in der Nähe eines McDonald's. Die Reihenfolge der Wörter ist wichtig. Das erste Wort legt fest, was Sie suchen, und das zweite, was in der Nähe sein soll. Zum Beispiel findet McDonald’s Kraftstoff McDonald’s-Restaurants in der Nähe von Tankstellen.
- Um einen gefundenen Ort herum suchen. Geben Sie eine Kategorie und einen Ortsnamen ein, z. B. *Hotel Berlin*, und tippen Sie dann oben in den Suchergebnissen auf *Hotel in der Nähe von Berlin*. Der Name dieses Ortes wird zum Chip [Umgebungssuche](#search-around) hinzugefügt.
- Verwenden Sie verschiedene Formate von Straßennamen und übersetzte Kategorienamen in Ihren Abfragen. Kategorien werden anhand ihrer Namen in der App-Sprache, auf Englisch, in der [Kartensprache](../map/vector-maps.md#map-language) und in der Hauptsprache der Region gefunden, in der Sie suchen. Wenn die App zum Beispiel auf Ukrainisch eingestellt ist, findet `schule` in Leipzig die Kategorie Schule.
- Finden Sie eine Kategorie anhand anderer Wörter, die Menschen häufig dafür verwenden. Zum Beispiel findet `RV park` die Kategorie Wohnmobilstellplatz.
- Erhalten Sie schnellere Ergebnisse bei der Suche nach beliebten POI-Kategorien wie Apotheke, Parkplatz oder Restaurant.
- Sehen Sie Adressergebnisse in zwei Zeilen. Die erste Zeile zeigt Hausnummer und Straße, die zweite Zeile die Stadt. Tippen Sie in den Ergebnissen auf eine Straße, um eine Liste ihrer Gebäude zu sehen.
- Finden Sie Gebiete, wie z. B. Verwaltungsgrenzen. Sie erscheinen in den Ergebnissen mit dem Typ *<Translate android="true" ids="city_type_boundary"/>*.
- Sehen Sie Wikipedia-Artikel und Adressen mit demselben Namen als separate Ergebnisse.
- Finden Sie Orte anhand einer Eigenschaft, die mehrere POI-Typen gemeinsam haben, wie z. B. eine medizinische Fachrichtung. Zum Beispiel listet die Zeile `Paediatrics` die Typen auf, die diese Fachrichtung haben (*Krankenhaus, Ärzte…*). Tippen Sie darauf, um alle Orte mit dieser Fachrichtung zu sehen, einschließlich Ärzte, Kliniken und Krankenhäuser.
- Finden Sie Geschäfte, die Postdienste anbieten. Geben Sie `Post partner` ein, um sie in den Ergebnissen zu sehen. Die Kategorie `Post office` zeigt nur Postämter.
- Erhalten Sie eine korrigierte Anfrage, wenn ein Wort einen Tippfehler enthält. Wenn in einem Wort mit vier oder mehr Buchstaben ein Buchstabe fehlt, zu viel, falsch oder vertauscht ist, erscheint in den Ergebnissen eine Zeile mit der korrigierten Anfrage und einem orangefarbenen Suchsymbol. Tippen Sie darauf, um nach der korrigierten Anfrage zu suchen. Zum Beispiel schlägt `dersden` `dresden` vor.

Während Sie ein Wort eingeben, zeigen die Suchergebnisse passende POI-Kategorien als Zeilen sowie Orte mit passenden Namen an. Orte einer Kategorie erscheinen in den Ergebnissen, nachdem Sie ein Wort des Kategorienamens vollständig eingegeben haben. Zum Beispiel zeigt `ca` Kategoriezeilen und passende Namen an, und `cafe` listet Cafés auf.

Wenn der gesuchte Ort weit vom Suchstandort entfernt ist, tippen Sie auf *<Translate android="true" ids="show_more"/>*, bis alle Ergebnisse angezeigt werden, und tippen Sie dann unter der Liste auf *<Translate android="true" ids="increase_search_radius"/>*. Sie können den Radius zweimal vergrößern, bis auf 700 km. Danach wird die Schaltfläche nicht mehr angezeigt.

**Hinweis:** Wenn ein kurzes Wort auf sehr viele Objekte in Ihren heruntergeladenen Karten passt, wird es nur als ganzes Wort abgeglichen. Geben Sie mehr Buchstaben ein, um Ergebnisse zu sehen, die damit beginnen.

### Umgebungssuche {#search-around}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Umgebungssuche](@site/static/img/search/search_around_berlin.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Favoritensuche iOS](@site/static/img/search/search_around_ios.webp)  

</TabItem>

</Tabs>

Wenn die Kartenmitte mehr als 50 m von Ihrem Standort entfernt ist und die Karte Ihrer Position nicht folgt, wird die Suche um die Kartenmitte durchgeführt, und das Suchfeld zeigt *Suche N km entfernt*. Neben dem Sortier-Chip erscheint ein Chip mit dem Suchbereich. Auf Android erscheint er, wenn die Kartenmitte mehr als 70 km von Ihrem Standort entfernt ist. Auf iOS erscheint er immer dann, wenn die Suche um die Kartenmitte durchgeführt wird. Der Chip zeigt die ausgewählte Option an. Tippen Sie darauf und wählen Sie eine der folgenden Optionen:
- **Kartenmitte** — Sucht um die aktuelle Mitte der Karte. Diese Option ist standardmäßig ausgewählt. Auf iOS zeigt die Option die Entfernung von der Kartenmitte zu Ihrem Standort an.
- **Mein Standort** (*Android*) / **In meiner Nähe** (*iOS*) — Sucht um Ihren aktuellen Standort.
- **Ortsname** — Sucht um einen Ort, den Sie mit der [räumlichen Suche](#spatial-search) gefunden haben. Geben Sie z. B. *Hotel Berlin* ein und tippen Sie dann oben in den Suchergebnissen auf *Hotel in der Nähe von Berlin*. *Berlin* erscheint auf dem Chip, und Hotels um Berlin werden angezeigt. Diese Option ist nicht verfügbar, wenn die Standardsuchmaschine verwendet wird.

### Auf der Karte suchen {#search-on-the-map}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![POI-Suche Android](@site/static/img/search/poi_overlay_android_new.png) ![POI-Suche Android](@site/static/img/search/poi_overlay_android_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

![POI-Suche iOS](@site/static/img/search/poi_overlay_ios_new.png) ![POI-Suche iOS](@site/static/img/search/poi_overlay_ios_new.webp)

</TabItem>

</Tabs>

OsmAnd ermöglicht es Ihnen, nach Punkten zu suchen, die auf einer Karte auf dem Bildschirm Ihres Geräts angezeigt werden. Um dies zu tun:

- Nutzen Sie [einen der Wege](#how-to-use), um zum Suchwerkzeug zu gelangen. Auf iOS öffnet sich die Suche als Seitenpanel, und Sie können die Karte verschieben und zoomen, während es geöffnet ist.
- Beginnen Sie, den Namen oder die Adresse in das Suchfeld einzugeben.
- Die Schaltfläche *Auf Karte anzeigen* erscheint, wenn die Ergebnisse mindestens eine Straße, einen POI oder ein anderes Kartenobjekt enthalten. Sie ist eine schwebende Aktionsschaltfläche (FAB) unten auf dem Bildschirm mit den Suchergebnissen. Wenn die Ergebnisse nur Kategorien, Koordinaten, Favoriten oder Suchvorschläge enthalten, ist die Schaltfläche ausgeblendet.
- Tippen Sie auf diese Schaltfläche, um zur Karte zu gelangen. Die gefundenen Orte werden auf der Karte angezeigt. Tippen Sie auf einen Ort, um sein [Kontextmenü](../map/map-context-menu.md) zu öffnen.
- Sie können Ihre Anfrage weiterhin oben auf dem Bildschirm eingeben.
- Um die gefundenen Orte als Liste zu sehen, tippen Sie in der Such-Symbolleiste auf die Schaltfläche *Liste*. Die Liste öffnet sich in einem Panel über der Karte.
- Auf iOS tippen Sie in der Such-Symbolleiste auf das Symbol *<Translate ios="true" ids="poi_filter_keep_on_map"/>*, um die gefundene Kategorie nach dem Schließen der Suche als [POI-Overlay](../map/point-layers-on-map.md#points-of-interest-pois) auf der Karte zu behalten. Das Symbol erscheint bei POI-Kategorien und gespeicherten benutzerdefinierten Filtern, die noch nicht im Overlay sind.

Wenn Sie von der Karte zurückkehren, öffnet sich wieder der vorherige Suchbildschirm.


### In der Nähe suchen {#search-nearby}

![Suche Android](@site/static/img/search/search_all_near_location_andr_new.png)

Sie können die Suche in der Nähe eines bestimmten Ortes verwenden. Wählen Sie dazu den gewünschten Punkt [aus der Liste im Suchmenü](#full-text-search) oder wählen Sie ihn direkt auf der Karte aus. Wählen Sie im [Kartenkontextmenü](../map/map-context-menu.md#actions) *Aktionen → In der Nähe suchen*.


## Adresssuche {#search-address}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Suche Android](@site/static/img/search/search_address_2_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Suche iOS](@site/static/img/search/street_search_ios_2.webp)  

</TabItem>

</Tabs>

Die **Adresssuche** verwendet OpenStreetMap-Daten. Diese Art der Suche ermöglicht es Ihnen, den Standort und die Richtung zu einer bestimmten Adresse aus einer bereits sortierten Liste zu finden. Lesen Sie mehr im Artikel [Adresssuche](./search-address.md).


## Erkunden-Suche {#search-explore}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Erkunden-Suche](@site/static/img/search/explore_search_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Verlaufssuche](@site/static/img/search/history_search_ios.webp)

</TabItem>

</Tabs>

Der Reiter **Erkunden** im Suchwerkzeug hilft Ihnen, Orte in der Nähe Ihres aktuellen Standorts schnell zu entdecken und auf Ihren Verlauf zuzugreifen. Weitere Informationen finden Sie im Artikel [Erkunden-Suche](./search-history.md).


## POI-Suche {#search-poi}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![POI-Suche Android](@site/static/img/search/search_poi_categoties_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![POI-Suche iOS](@site/static/img/search/poi_list_1_ios.webp)

</TabItem>

</Tabs>

Die **POI-Suche** ist eine nach Kategorien sortierte Liste, mit der Sie leicht Orte und Dienstleistungen in der Nähe Ihres aktuellen Standorts oder eines ausgewählten Bereichs auf der Karte finden können.

- Die [Benutzerdefinierte POI-Suche](./search-poi.md#customize-poi-search) ermöglicht es Ihnen, verschiedene POI-Kategorien zu kombinieren, um Ihre Suche zu vereinfachen und zu personalisieren.  
Zum Beispiel, wenn Sie mehrere Arten von Dienstleistungen in einem bestimmten Gebiet oder auf einem bestimmten Abschnitt einer Route finden müssen.

- OsmAnd bietet eine [Online-Suche](./search-poi.md#online-search), die in Echtzeit funktioniert und Ihnen schnellen Zugriff auf Suchergebnisse ermöglicht.  
Sie ist praktisch, wenn keine Karten der Region verfügbar sind, aber eine konstante und stabile Internetverbindung erforderlich ist.

- Lesen Sie den Artikel [POI-Suche](./search-poi.md) für weitere Informationen.


## Koordinatensuche {#search-coordinates}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Koordinatensuche Android](@site/static/img/search/coordinates_search_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Koordinatensuche iOS](@site/static/img/search/coordinates_search_ios.png)

</TabItem>

</Tabs>

Die Koordinatensuche liefert einen genauen Standort. Sie können präzise Koordinaten eingeben, die beispielsweise aus anderen Quellen wie einer Karte, einem GPS-Gerät oder Online-Diensten stammen, was besonders nützlich ist, wenn es um Orte geht, die keine genaue Adresse haben. Weitere Informationen finden Sie im Artikel [Koordinatensuche](./search-coordinates.md).


## Verwandte Artikel {#related-articles}

- [Adresssuche](./search-address.md)
- [Erkunden-Suche](./search-history.md)
- [POI-Suche](./search-poi.md)
- [Koordinatensuche](./search-coordinates.md)
- [Beliebte Orte](../map/popular_places.md)