---
source-hash: 08b7dc41984ceb8233706355b4691209c15d17a0430de1562a11cb1adcc40045
sidebar_position: 3
sidebar_label: Karte
title: Globale Karte auf der Webseite
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';
import ProFeature from '@site/src/components/buttons/ProFeature.mdx';
import InfoAndroidOnly from '@site/src/components/_infoAndroidOnly.mdx';

<!--
<InfoIncompleteArticle/>


:::info
The *[osmand.net/map](https://osmand.net/map/)* site is currently being developed and tested.  
**Therefore, the layout and operation of some functions on the site may be different from those described in this article.**

We created the [Discussion theme](https://github.com/osmandapp/OsmAnd/discussions/16567) on our GitHub so you can leave feedback there.
:::
-->


## Übersicht {#overview}

Die OsmAnd-Webkarte ist eine globale Karte, die auf Daten von [OpenStreetMap (OSM)](https://www.openstreetmap.org/) basiert. Sie ermöglicht es Benutzern, ihre eigenen Daten wie Tracks und Favoriten anzuzeigen, Navigationsrouten für jedes Profil zu erstellen und auf zusätzliche Funktionen wie Wetter, öffentliche GPX-Tracks, POIs und Wikimedia-Bilder zuzugreifen. Erkunden und passen Sie Ihr Datenerlebnis direkt in Ihrem Browser an.

![OsmAnd Web Gesamtansicht](@site/static/img/web/web_map_all.png)


## Kartenkontextmenü {#map-context-menu}

Um es zu öffnen, klicken Sie mit der rechten Maustaste irgendwo auf die Karte. Dieses Menü enthält die folgenden Aktionen:

<!--
- **Where am I** – Quickly find your current location on the map. This feature displays the nearest addresses to the selected point on the map.
-->

- **Wetter öffnen** – Greifen Sie auf das [Wettermenü](../web/web-weather.md) zu, um Wetterdetails anzuzeigen.
- **Neue Route erstellen** – Öffnet das Werkzeug [*Route planen*](../web/web-navigation.md) mit dem ausgewählten Ort als Start- oder Zielpunkt.
- **Favorit hinzufügen** – Ermöglicht es Ihnen, einen [Favoriten](../web/web-favorites.md#favorites-actions) an einem beliebigen Punkt auf der Karte zu erstellen und zu speichern, um einen einfachen Zugriff zu ermöglichen.
- **Route von hier** – Legt den ausgewählten Punkt als [Startort](../web/web-navigation.md#start-a-route) für die Navigation fest.
- **Route hierher** – Legt den ausgewählten Punkt als [Zielort für die Navigation](../web/web-navigation.md#start-a-route) fest.
- **Koordinaten kopieren** – Kopiert die Koordinaten des ausgewählten Punktes zur externen Verwendung.
- **Regionen anzeigen** – Zeigt die mit dem ausgewählten Ort verbundenen Regionen an.

<!--
- **Add pin** – Places a pin to mark a location on the map. ([Example](https://osmand.net/map/?pin=37.546483,-77.446446#15/37.5458/-77.4470))

![Map Context menu](@site/static/img/web/map_context_menu.png)

Add pin option will be added back once it becomes available again.
-->

![Kartenkontextmenü](@site/static/img/web/map_context_menu_2_new.png)


## Ausgewähltes Objekt {#selected-object}

Wenn ein Objekt auf der Karte (wie ein POI, Favorit oder Navigationspunkt) ausgewählt wird, wird es mit einem größeren Pin hervorgehoben. Nur ein Objekt kann zur Zeit ausgewählt werden.

Wenn das ausgewählte Objekt bereits auf dem Bildschirm sichtbar ist, bewegt sich die Karte nicht. Wenn es außerhalb des aktuellen Views liegt, zentriert die Karte sich darauf, ohne die Zoomstufe zu ändern.

Der ausgewählte Marker bleibt beim Zoomen der Karte sichtbar.

Nahegelegene Marker können ausgeblendet werden, um das ausgewählte Objekt leichter sichtbar zu machen.

Wenn der Kartentyp [OsmAnd Vektor (interaktiv)](#map-type) aktiviert ist, können Sie Objekte direkt auf der Karte auswählen, einschließlich POIs, Gebäuden, Hausnummern und Haltestellen des öffentlichen Verkehrs. Wenn Sie den Mauszeiger über ein auswählbares Objekt bewegen, ändert sich der Zeiger in eine Hand. Objekte ohne Namen oder Symbol, wie unbenannte Straßen und Fußwege, können nicht ausgewählt werden.

Durch die Auswahl eines Objekts wird sein Detailfenster geöffnet:

- **POI** — das Fenster zeigt dieselben Informationen und Schnellaktionen wie in den Ergebnissen der [Suche](web-search.md) und im [POI-Overlay](#poi-overlay).
- **Objekt ohne POI-Daten** — zum Beispiel ein Gebäude oder eine Hausnummer. Das Fenster zeigt den Objekttyp, die Adresse und die Koordinaten.
- **Haltestelle des öffentlichen Verkehrs** — das Fenster kann auch den Abschnitt Routen mit dem Filter für den Verkehrstyp enthalten, wie unter [Verkehrshaltstellen](#transport-stops) beschrieben.

Befinden sich mehrere Objekte an der ausgewählten Stelle, werden sie im Fenster nacheinander angezeigt. Verwenden Sie die Pfeile neben der Schaltfläche zum Schließen, um zwischen ihnen zu wechseln. Der Pfeil „Zurück“ erscheint ab dem zweiten Objekt, und der Pfeil „Vorwärts“ ist beim letzten Objekt inaktiv.

![Ausgewähltes Objekt](@site/static/img/web/selected_object_favorite.png) ![Ausgewähltes Objekt](@site/static/img/web/several_objects.webp)



## Menü "Karte konfigurieren" {#configure-map-menu}

Das Menü "Karte konfigurieren" ermöglicht es Ihnen, die Anzeigeeinstellungen für Kartendaten wie POI-Ebenen, Favoriten, Tracks, Höhenlinien, Gelände und Kartentyp zu verwalten. Dieses Menü ist verfügbar, nachdem Sie sich bei Ihrem OsmAnd-Konto angemeldet haben. Um es zu öffnen, klicken Sie auf die Schaltfläche in der **oberen linken Ecke** oder greifen Sie über das **Menü** darauf zu.

- [POI-Overlay...](#poi-overlay). Ermöglicht es Ihnen, die benötigten POI-Kategorien auszuwählen und auf der Karte anzuzeigen.
- [Favoriten](#favorites). Schaltet die Anzeige von Favoriten auf der Karte um.
- [Tracks](#tracks). Enthält GPX-Tracks, die auf der Karte sichtbar sind.
- [Verkehrshaltstellen](#transport-stops). Schaltet die Anzeige von öffentlichen Verkehrshaltestellen auf der Karte um. 
- [Höhenlinien](#contour-lines). Schaltet die Anzeige von Höhenlinien auf der Karte um.
- [Gelände](#terrain). Aktiviert oder deaktiviert das Geländefarbschema auf der Karte.
- [OsmAnd Vektor (interaktiv) / OsmAnd Raster (Kacheln)](#map-type). Zeigt den aktuell verwendeten Kartentyp an und ermöglicht den Wechsel zwischen Vektor- und Rasterkarte.

![Menü "Karte konfigurieren"](@site/static/img/web/configure_map_web_new_2.webp)


### POI-Overlay {#poi-overlay}

Die POI-Overlay-Funktion ermöglicht es Ihnen, Points of Interest (POIs) auf der Karte nach ausgewählten Kategorien anzuzeigen. Dies ist nützlich, wenn Sie Orte direkt auf der Karte durchsuchen möchten.

Um das Overlay zu öffnen: *Menü "Karte konfigurieren" → POI-Overlay*...Die Overlay-Liste enthält 18 Kategorien. Sie können eine Kategorie aktivieren oder mehrere Kategorien in beliebiger Kombination aktivieren. Wenn mindestens eine Kategorie aktiviert ist, bietet das Overlay eine Aktion **Alle abwählen**, um die Auswahl auf einmal zu löschen.

**Hinweis:** Wenn Sie nach einem bestimmten Ort suchen, können Sie auch den [**Suchbereich**](web-search.md) auf der Karte verwenden.

Sobald POIs angezeigt werden, öffnet die Auswahl eines POI-Markers auf der Karte das Detailfenster, das die für dieses Objekt verfügbaren Informationen anzeigt. Je nach POI kann es den Ortsnamen und Typ, Adresse, Kontaktfelder, OSM-bezogene Bezeichner und Koordinaten, Referenzlinks (Wikipedia, Wikidata) enthalten, wenn vorhanden. 

Für POIs mit Online-Fotos zeigt das Detailfenster einen Block **Online-Fotos** mit Vorschaubildern. *Alle anzeigen* öffnet eine Galerieansicht mit der vollständigen Fotoliste. Im Foto-Viewer zeigt OsmAnd Web Foto-Metadaten an, wenn verfügbar, einschließlich: Datum, Autor, Lizenz und Beschreibung.

Im POI-Detailfenster sind Schnellaktionen über die Aktionsschaltflächen verfügbar:
- *Zu Favoriten hinzufügen* — speichert den POI in Ihren Favoriten.
- *Teilen* — erzeugt einen teilbaren Link, der den POI direkt in OsmAnd Web öffnet. Der Link enthält den POI-Namen, Typ und Koordinaten (Pin).
- *Route von hier* — setzt den ausgewählten POI als Startpunkt und öffnet das Routenfenster, damit Sie ein Ziel und Profil wählen können.
- *Navigation* — setzt den ausgewählten POI als Zielpunkt für die Navigation.

![POIs-Menü](@site/static/img/web/poi_categories.png) ![POIs-Menü](@site/static/img/web/poi_photo_new.png)


### Favoriten {#favorites}

Mit einem Klick können Favoriten auf der Karte ein- oder ausblenden. Es werden jedoch nur Favoriten angezeigt, bei denen [**Auf Karte anzeigen aktiviert**](../web/web-favorites.md#manage-favorites) ist.


### Tracks {#tracks}

Dieser Abschnitt enthält eine Liste Ihrer [**auf der Karte sichtbaren GPX-Tracks**](../web/web-tracks.md#visible-on-the-map) und **zuletzt sichtbaren** Tracks.

- Sie können Tracks direkt ein- oder ausschalten.  
- Schalten Sie Tracks aus der Liste **Zuletzt sichtbar** ein oder aus.  

Jeder Track hat ein **Kontextmenü** (zugänglich über die Schaltfläche ⋮) mit den folgenden Befehlen:

- **Track ausblenden**: Blendet den aktuell sichtbaren Track von der Karte aus.  
- **Track sichtbar machen**: Zeigt einen Track aus der Liste "Zuletzt sichtbar" auf der Karte an.  
- **Erscheinungsbild**: Öffnet das Panel Erscheinungsbild für einen Track aus OsmAnd Cloud. Unter diesem Eintrag zeigt das Menü zuletzt verwendete Farben. Klicken Sie auf eine Farbe, um sie auf den Track anzuwenden.
- **Umbenennen**: Ermöglicht es Ihnen, den Track zur leichteren Identifizierung umzubenennen.  
- **Duplizieren**: Erstellt eine Kopie des Tracks.
- **Teilen**: Öffnet den Teilen-Bildschirm (gleich wie für [Favoriten](../web/web-favorites.md#share)).
- **Herunterladen**: Speichert den Track auf Ihrem lokalen Gerät.  
- **Löschen**: Entfernt den Track dauerhaft aus der Liste.

Wenn Sie einen Track öffnen, wird ein Panel mit einer oberen Aktionsleiste angezeigt. Die Leiste zeigt den Track-Namen und bietet schnellen Zugriff auf Aktionen. Zusätzlich zu den Befehlen des Drei-Punkte-Menüs enthält die obere Leiste **Bearbeiten** und **Erscheinungsbild**. Bei Tracks aus OsmAnd Cloud öffnet Erscheinungsbild ein Panel, in dem Sie Farbe und Breite des Tracks (*Dünn*, *Mittel*, *Dick* oder *Benutzerdefiniert* von 1 bis 24) ändern und *Richtungspfeile* und *Start-/Zielsymbole* ein- oder ausschalten können. Die Karte zeigt eine Vorschau der Änderungen. Klicken Sie auf **Anwenden**, um sie zu speichern. **Auf Standard zurücksetzen** stellt die Werte aus der GPX-Datei wieder her; klicken Sie auf **Anwenden**, um sie zu speichern.

Das Track-Panel enthält die folgenden Registerkarten:

- Übersicht — zeigt allgemeine Track-Informationen.
- Track — derzeit nicht implementiert.
- Punkte — zeigt Wegpunkte und Routenpunkte, gruppiert nach Typ.

![Menü "Karte konfigurieren" Tracks](@site/static/img/web/configure_map_track_new.webp) ![Menü "Karte konfigurieren" Tracks](@site/static/img/web/configure_map_track_2_new.webp)

### Verkehrshaltstellen {#transport-stops}

Die Option **Verkehrshaltstellen** ermöglicht es Ihnen, öffentliche Verkehrshaltestellen direkt auf der Karte anzuzeigen. Wenn aktiviert, erscheinen Haltestellenmarker auf der gesamten Karte, die Orte darstellen, an denen öffentliche Verkehrswege halten. Die Auswahl einer Verkehrshaltestelle öffnet ein Kontextpanel mit Informationen zu dieser Haltestelle und den Verkehrswegen, die hindurchführen. Das Haltestellenpanel enthält mehrere Abschnitte.

**1. Haltestelleninformationen**

Der obere Abschnitt zeigt grundlegende Informationen zur ausgewählten Haltestelle, einschließlich Name und Lage. Schnellaktionsschaltflächen ermöglichen es Ihnen: *Die Haltestelle zu Favoriten hinzufügen, Einen Link zur Haltestelle zu teilen, Navigation von der Haltestelle zu starten, Die Haltestelle als Ziel festzulegen*.

**2. Routen**

Der Abschnitt Routen listet alle öffentlichen Verkehrswege auf, die durch die ausgewählte Haltestelle führen. Jeder Eintrag zeigt: den Verkehrstyp, die Routennummer und den Routennamen.

Die Auswahl einer Route öffnet ein Routendetailpanel, das zusätzliche Informationen zu dieser Route anzeigt, einschließlich der Anzahl der Haltestellen und des durchschnittlichen Intervalls zwischen Fahrzeugen (falls verfügbar).

Das Routendetailpanel zeigt auch die vollständige Liste der Haltestellen entlang der Route. Die aktuell ausgewählte Haltestelle ist hervorgehoben, und Sie können eine andere Haltestelle auswählen, um ihren Standort auf der Karte anzuzeigen. Haltestellen vor der ausgewählten Haltestelle können zu einem einzigen Eintrag zusammengefasst werden (z. B. „15 Haltestellen davor“).

Navigationsschaltflächen ermöglichen es Ihnen, zwischen den Haltestellen entlang der Route mit den Steuerelementen *Vorherige* und *Nächste* zu navigieren. Wenn eine Haltestelle ausgewählt ist, wird ihr Standort auf der Karte hervorgehoben. Die ausgewählte Route und ihre Haltestellen werden ebenfalls auf der Karte angezeigt, um die Routenrichtung zu visualisieren.

**3. Filter nach Verkehrstyp**

Ein Filter nach Verkehrstyp ermöglicht es Ihnen, die in der Liste angezeigten Routen zu filtern. Standardmäßig ist der Filter auf *Alle* eingestellt und zeigt alle verfügbaren Routen an. Sie können einen spezifischen Verkehrstyp (z. B. Bus, Straßenbahn oder U-Bahn) auswählen, um nur Routen dieses Typs anzuzeigen. Der Filter wird bei jedem Öffnen des Haltestellenpanels auf *Alle* zurückgesetzt.

**4. Nahegelegene Routen**

Der Abschnitt Nahegelegene Routen kann zusätzliche Routen anzeigen, die in der Nähe der ausgewählten Haltestelle liegen. Dies hilft Ihnen, alternative Verkehrsoptionen in der Umgebung schnell zu entdecken.

![Verkehrshaltstellen](@site/static/img/web/configure_map_transport_stops.png)

### Höhenlinien {#contour-lines}

**Höhenlinien** zeigen die Form des Geländes und seine Höhe. Dies ist eine kostenpflichtige Funktion, verfügbar mit [Maps+ oder OsmAnd Pro](https://osmand.net/docs/user/purchases/).

Um sie anzuzeigen, aktivieren Sie den Schalter **Höhenlinien** im Menü „Karte konfigurieren“. Der Schalter ist standardmäßig ausgeschaltet.

Höhenlinien sind auf der Karte [OsmAnd Vektor (interaktiv)](#map-type) verfügbar. Wenn die Rasterkarte ausgewählt ist, zeigt der Eintrag den Hinweis *Verfügbar mit Vektorkarten*. Klicken Sie darauf, um den Kartentyp auf Vektor zu ändern, und aktivieren Sie dann den Schalter.

Der Detailgrad hängt vom Kartenzoom ab, der in der Seiten-URL nach `#` angezeigt wird:

- **Zoom 13** — Höhenlinien erscheinen auf der Karte.
- **Zoom 14** — Höhenbeschriftungen erscheinen, beginnend bei Intervallen von 20 m oder 200 ft.
- **Zoom 15 und höher** — detailliertere Beschriftungen erscheinen, beginnend bei Intervallen von 10 m oder 40 ft.

Die Höhe wird in Fuß angezeigt, wenn die ausgewählte Option [Längeneinheiten](#units) Fuß verwendet, und bei allen anderen Optionen in Metern.

![Menü "Karte konfigurieren" Höhenlinien](@site/static/img/web/configure_map_contour_lines.webp)

### Gelände {#terrain}

Der Abschnitt **Gelände** ist eine kostenpflichtige Funktion, verfügbar mit [Maps+ oder OsmAnd Pro](https://osmand.net/docs/user/purchases/). Um diese Funktion zu nutzen, müssen Sie sich zuerst bei Ihrem OsmAnd-Konto anmelden.

In diesem Abschnitt können Sie:

- Ein **Farbschema** für das Gelände wählen:
  - **Schummerung**
  - **Neigung**
  - **Höhe**
- Die Sichtbarkeit der ausgewählten Geländeschicht von **0% bis 100%** anpassen.

![Menü "Karte konfigurieren" Gelände](@site/static/img/web/configure_map_terrain.png)

### Kartentyp {#map-type}

Wählen Sie den Eintrag Kartentyp im Menü „Karte konfigurieren“, um einen der folgenden Typen auszuwählen:

- **OsmAnd Vektor (interaktiv)** — der Standard-Kartentyp. Er zeigt detaillierte Kartendaten in einem Stil ähnlich der OsmAnd-App. Bei diesem Kartentyp können Sie [Objekte direkt auf der Karte auswählen](#selected-object).
- **OsmAnd Raster (Kacheln)** — die Karte, die als fertige Bilder angezeigt wird. Bei diesem Kartentyp können Sie nur Marker auswählen, die über der Karte angezeigt werden, z. B. Ergebnisse der [Suche](web-search.md), Marker des [POI-Overlays](#poi-overlay), [Favoriten](#favorites) und [Verkehrshaltstellen](#transport-stops).

Der ausgewählte Kartentyp wird gespeichert und beim nächsten Öffnen der Karte angewendet. **Auf Standard zurücksetzen** in der Kopfzeile von „Karte konfigurieren“ schaltet die Karte wieder auf **OsmAnd Vektor (interaktiv)** zurück.

Während die Vektorkarte geladen wird, wird auf der Schaltfläche „Karte konfigurieren“ ein Fortschrittsring angezeigt.

Die Vektorkarte erfordert einen Browser mit WebGL-Unterstützung. Wenn WebGL nicht verfügbar ist, wechselt die Karte automatisch zu **OsmAnd Raster (Kacheln)**.


## Einstellungen {#settings}

Im Web-Planer sind die *Allgemeinen Einstellungen* (Anzeigesprache, Längeneinheiten, Geschwindigkeitseinheit) für alle Benutzer verfügbar, unabhängig davon, ob Sie angemeldet sind oder nicht. Sobald Sie sich mit Ihrem OsmAnd-Konto anmelden, erscheint ein zusätzlicher Abschnitt OsmAnd Cloud im Einstellungsfeld. Sie können mehr über OsmAnd Cloud [hier](./web-cloud.md) lesen.

### Sprache {#language}

Um die Interface-Sprache zu wechseln:

*Gehen Sie zu: Menü → ⚙ Einstellungen → Anzeigesprache*

![Web Sprache](@site/static/img/web/web_language.png)

### Einheiten {#units}

*Gehen Sie zu: Menü → ⚙ Einstellungen → Längeneinheiten*  
*Gehen Sie zu: Menü → ⚙ Einstellungen → Geschwindigkeitseinheit*

Sie können auswählen, welche Einheiten für die Anzeige von Entfernung, Höhenunterschied und Geschwindigkeit auf der Karte, in Routendetails und in Messwerkzeugen verwendet werden. Dies hilft Ihnen, OsmAnd mit Ihren üblichen Gewohnheiten oder regionalen Standards konsistent zu halten.

Die Option **Längeneinheiten** definiert, wie horizontale Entfernung und Höhenunterschied angezeigt werden:
- Kilometer/Meter.
- Meilen/Fuß.
- Meilen/Meter.
- Meilen/Yard.
- Seemeilen/Meter.
- Seemeilen/Fuß. 

Zum Beispiel wird eine Entfernung von 10 km als etwa 6,21 mi angezeigt, wenn Sie eine der Meilen/...-Optionen wählen, oder als etwa 5,40 nmi, wenn Seemeilen/... ausgewählt ist.

Die Option **Geschwindigkeitseinheit** steuert, wie aktuelle Geschwindigkeit und Geschwindigkeitsbegrenzungen angezeigt werden:
- Kilometer pro Stunde.
- Meilen pro Stunde.
- Meter pro Sekunde.
- Minuten pro Meile.
- Minuten pro Kilometer.
- Seemeilen pro Stunde (Knoten). 

Zum Beispiel entspricht eine Geschwindigkeit von 90 km/h 25 m/s oder etwa 55,92 mph.

![Web Einheiten](@site/static/img/web/web_units_len.png) ![Web Einheiten](@site/static/img/web/web_units_spe.png)


<!--
## Map style {#map-style}

In this section of the menu, you can change the map style. You can read more about how to do this in the article [Vector Maps (Map Styles)](../map/vector-maps.md) for the OsmAnd app. The settings in the web version are no different.  
**Some examples:**

- Nautical map style

![OsmAnd Web Map Style](@site/static/img/web/web_map_style_nautical.png)

- Topo map style

![OsmAnd Web Favorites add](@site/static/img/web/web_map_style_topo.png)
-->


## URL-Schemata {#url-schemes}

Für eine einfache Nutzung des OsmAnd-Webdienstes (und der Anwendung) können Sie direkte Links nutzen. Dies sind spezielle URLs, die es Ihnen ermöglichen, Standortdaten zu übertragen und Details zu Pins, Tracks, Wetter und mehr zu enthalten.

Diese URLs können kopiert und über jedes von Ihrem Gerät unterstützte Medium geteilt werden und sind sowohl mit der Android- als auch mit der iOS-Version von OsmAnd kompatibel.

1. **URL mit einem Pin auf der Karte:**

  https://osmand.net/map/?pin=52.491143,7.116394#9/52.3924/6.3116

  ![OsmAnd Web Track erstellen](@site/static/img/plan-route/web_url_pin.png)

  Die Karte öffnet sich zentriert auf den Pin. Die Zoomstufe wird dem Teil der URL nach `#` entnommen. Wenn die URL keinen solchen Teil enthält, öffnet sich die Karte mit Zoomstufe 9. Das gilt auch für Links, die mit der Schaltfläche *Teilen* im [POI-Kontextmenü](../web/web-search.md#poi-actions) erstellt wurden.

2. **URL ohne Pin auf der Karte:**

  https://osmand.net/map/#9/52.3924/6.3116

  ![OsmAnd Web Track erstellen](@site/static/img/plan-route/web_url_without.png)

3. **URL mit Navigation:** `osmand.net/map/navigate`

  https://osmand.net/map/navigate/?start=52.236210,5.119629&finish=52.412472,4.855957&type=osmand&profile=car&pin=52.491143,7.116394#9/52.3873/5.2570

  ![OsmAnd Web Track erstellen](@site/static/img/plan-route/web_url_track.png)

Abhängig von den angegebenen Parametern können URL-Zeichenfolgen enthalten:

- **Breitengrad**: Breitengradwert als Zahl.  
- **Längengrad**: Längengradwert als Zahl.  
- **start-finish**: Koordinaten für die Navigation.  
- **Profil**: Navigationsprofil (z.B. Auto, Fahrrad).  
- **Zoom**: Zoomstufe.

4. **Wetter**&nbsp; – &nbsp;`osmand.net/map/weather`

***Zum Beispiel*** können Sie direkt auf die Wetterseite mit angegebenen Koordinaten zugreifen:  
    [`https://osmand.net/map/weather/#9/52.2394/21.0362`](https://osmand.net/map/weather/#9/52.2394/21.0362)

5. **Konto**&nbsp; – &nbsp;`osmand.net/map/account`

6. **Karte konfigurieren**&nbsp; – &nbsp;`osmand.net/map/configure/`

7. **Tracks**&nbsp; – &nbsp;`osmand.net/map/mydata/tracks`

8. **Favoriten**&nbsp; – &nbsp;`osmand.net/map/mydata/favorites`

9. **Einstellungen**&nbsp; – &nbsp;`osmand.net/map/settings`

10. **Route planen**&nbsp; - &nbsp;`osmand.net/map/plan`

11. Direkter Link zur aktuellen [**Erkunden-Seite**](https://osmand.net/docs/user/web/web-search#explore)&nbsp; - &nbsp;`osmand.net/map/search`

12. **POI-Details**&nbsp; – &nbsp;`osmand.net/map/poi/`

13. **Kartenobjekt ohne POI-Daten** (zum Beispiel ein Gebäude)&nbsp; – &nbsp;`osmand.net/map/obj/`


## Verwandte Artikel {#related-articles}

- [Kartenkontextmenü](../map/map-context-menu.md)
- [OsmAnd-Konto](./web-cloud.md)
- [Tracks](./web-tracks.md)
- [Favoriten](./web-favorites.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)
