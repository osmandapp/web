---
source-hash: f068bb5dc323d7b7970101a3c90698cfceebd7d73937c5a17768ba1d34afd5bf
sidebar_position: 8
title: Beliebte Orte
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


## Übersicht {#overview}

:::tip Kauf
Beliebte Orte ist eine [bezahlte Funktion](../purchases/index.md).  
:::

Die Funktion **Beliebte Orte** in OsmAnd hebt bemerkenswerte Sehenswürdigkeiten und Attraktionen hervor, indem sie offene strukturierte Daten von [Wikidata](https://www.wikidata.org) und [Wikipedia](https://www.wikipedia.org/) verwendet. Sie hilft Benutzern, bekannte Ziele mit mehrsprachigen Beschreibungen und Fotos zu erkunden.

Jeder Ort, der in dieser Funktion enthalten ist, ist mit einer **Wikidata-ID** verknüpft, die es OsmAnd ermöglicht, verifizierte Namen, Vorschaubilder und Links zu Wikipedia-Artikeln anzuzeigen. Dieses Werkzeug zeigt **nicht** alle OpenStreetMap (OSM)-Punkte an. Es ist auf POIs mit Wikidata-Referenzen beschränkt.

Derzeit umfasst die kuratierte Datenbank weltweit etwa **50.000 bis 150.000 am besten bewertete Orte**, die aus über **1 Million** Wikidata + OSM-Objekten ausgewählt wurden.

:::note
*Dies ist die erste Version der Funktion „Beliebte Orte“. Rückmeldungen sind auf [GitHub](https://github.com/osmandapp/OsmAnd) willkommen*.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Beliebte Orte](@site/static/img/map/popular_places/popular_places.png) ![Beliebte Orte](@site/static/img/map/popular_places/popular_places_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Beliebte Orte](@site/static/img/map/popular_places/popular_places.webp) ![Beliebte Orte](@site/static/img/map/popular_places/popular_places_1.webp)

</TabItem>

</Tabs>


## Datenquellen {#data-sources}

**Beliebte Orte** basieren auf strukturierten Inhalten von [Wikidata](https://www.wikidata.org) und [Wikipedia](https://www.wikipedia.org/).

Es werden nur POIs mit einer verknüpften **Wikidata-ID** angezeigt. Diese IDs verbinden Kartenobjekte mit verifizierten Namen, Beschreibungen und Bildern.

Sie können den Wikidata-Link direkt im [Kartenkontextmenü](../map/map-context-menu.md) einsehen. Durch Tippen auf das Wikidata-Tag wird die vollständige Objektseite auf der Wikidata-Website geöffnet.

Bilder und andere wikidatabasierten Inhalte in Beliebten Orten werden nach einem Zeitplan aktualisiert und erscheinen möglicherweise nicht sofort nach Änderungen in Wikidata oder Wikimedia Commons. Aktuelle Aktualisierungshäufigkeit: zweimal im Monat — am **10.** und **20.**.

Erfahren Sie, wie Sie eine Wikidata-ID finden: [Wikipedia: Finding a Wikidata ID](https://en.wikipedia.org/wiki/Wikipedia:Finding_a_Wikidata_ID)


## Anwendung {#how-to-use}

Die Funktion **Beliebte Orte** umfasst sowohl eine kuratierte Liste von Sehenswürdigkeiten in der Nähe als auch eine Ebene von Wikipedia-basierten POIs auf der Karte.

Es gibt zwei Hauptwege, um auf diese Funktion zuzugreifen:

- **Kostenlose Version**  
  Zugriff über die [Suche](#explore-in-search), um Orte in der Nähe in einer Listenansicht zu erkunden.  
  Gehen Sie zu: *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>* 
  
  Diese Erkundungsliste zeigt popularitätsbasierte Wikipedia/Wikidata-Orte in Ihrer Nähe an und funktioniert online. Unter Android zeigt sie bis zu 50 Orte an. Da Erkundungs-/Wikipedia-Ergebnisse nach Bewertungen sortiert sind, kann die Reihenfolge in diesen Ergebnissen von der regulären POI-Suche abweichen.

- **Bezahlversionen** *(Maps+ und OsmAnd Pro)*  
  Aktivieren Sie die visuelle Überlagerung unter [Karte konfigurieren](#enable-layer).  
  Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*

  In diesem Modus erscheinen beliebte POIs direkt auf der Karte mit Miniaturvorschauen und Wikipedia-Inhalten.

  Sie können in den Überlagerungseinstellungen zwischen **online** und **offline** Wikipedia-Quellen wechseln. Erfahren Sie mehr unter [Ebene aktivieren](#enable-layer).


## In der Suche erkunden {#explore-in-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Gehen Sie zu: *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>*

![Erkundungsmodus](@site/static/img/map/popular_places/popular_places_search.webp) ![Erkundungsmodus](@site/static/img/map/popular_places/popular_places_search_2.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Gehen Sie zu: *<Translate ios="true" ids="shared_string_search,shared_string_explore,popular_places_nearby"/>*

![Erkundungsmodus iOS](@site/static/img/search/history_search_new_ios.webp) ![Erkundungsmodus iOS](@site/static/img/search/popular_places_ios.webp)

</TabItem>

</Tabs>

Der Abschnitt **<Translate android="true" ids="popular_places_nearby"/>** zeigt die am besten bewerteten Sehenswürdigkeiten in der Nähe Ihres aktuellen Standorts an. Jeder Eintrag enthält:

- Name des Ortes.
- Kurzbeschreibung.
- POI-Kategorie-Tag.
- Entfernung und Richtung.
- Vorschaubild (falls verfügbar).

Unter Android zeigt der Abschnitt eine scrollbare Liste an. Tippen Sie auf **Alle anzeigen**, um die vollständige Liste anzuzeigen, oder auf **Auf Karte anzeigen**, um alle aufgelisteten POIs auf der Karte darzustellen.

Auf iOS zeigt der Abschnitt 3 Orte an. Tippen Sie auf *Alle anzeigen*, um den Bildschirm *Beliebte Orte* zu öffnen. Dort können Sie die Liste nach Namen durchsuchen, die Orte nach *Relevanz* oder *Nächste* sortieren und auf *Auf Karte anzeigen* tippen, um die Orte auf der Karte darzustellen. Die Infokarten auf diesem Bildschirm zeigen außerdem die Adresse, die Öffnungszeiten und eine Beschreibung an.

Durch Tippen auf einen beliebigen Ort wird das [POI-Kontextmenü](./map-context-menu.md) geöffnet, in dem Sie Fotos in der Vorschau ansehen und auf zugehörige [Wikipedia-Inhalte](../plugins/wikipedia.md) zugreifen können.

:::tip
Der suchbasierte Erkundungsmodus funktioniert in der kostenlosen Version **nur online**.  
Um ihn **offline** zu nutzen, benötigen Sie ein [Maps+ oder OsmAnd Pro](../purchases/index.md)-Abonnement und heruntergeladene [Wikipedia-Karten](../plugins/wikipedia.md).
:::


## Ebene aktivieren {#enable-layer}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*

![Menü Beliebte Orte](@site/static/img/map/popular_places/popular_places_menu.png)

</TabItem>

<TabItem value="ios" label="iOS">

Gehen Sie zu: *<Translate ios="true" ids="shared_string_menu,configure_map"/> → Beliebte Orte (Wikipedia)*

![Menü Beliebte Orte](@site/static/img/map/popular_places/popular_places_menu_ios.png)

</TabItem>

</Tabs>

Die Funktion **Beliebte Orte (Wikipedia)** ist im Menü [Karte konfigurieren](./configure-map-menu.md) verfügbar. Um beliebte Orte direkt auf der Karte anzuzeigen, aktivieren Sie die POI-Ebene mit Daten von Wikipedia unter Verwendung von Wikidata-Bildern.

Bevor Sie diese Funktion verwenden:

- Stellen Sie sicher, dass das [Wikipedia-Plugin](../plugins/wikipedia.md) aktiviert ist.
- Laden Sie Wikipedia-Daten für Ihre Region herunter, wenn Sie sie offline verwenden möchten.

### Ebenenoptionen {#layer-options}

Nach der Aktivierung werden die folgenden Optionen verfügbar:

- **<Translate android="true" ids="poi_osmwiki"/>** – Schaltet Wikipedia-POIs auf der Karte ein/aus.

- **POI-Quelle** – Wechseln zwischen:
  - *Nur offline*-Modus — verwendet heruntergeladene Wikipedia-Kartendaten für Ihre Region. 
  - *Nur online*-Modus — lädt Orte und Bildvorschauen online. Online-Ergebnisse können von Ihren ausgewählten Spracheneinstellungen abhängen.

- **<Translate android="true" ids="shared_string_language"/>** – Wählen Sie die Sprache für Wikipedia-Beschreibungen.

- **<Translate android="true" ids="show_image_previews"/>** – Zeigt Miniaturansichten von Bildern aus Wikidata neben POIs an. Wenn Bildvorschauen deaktiviert sind, werden Beliebte Orte auf der Karte mit Symbolen anstelle von Vorschaubildern angezeigt. Bildvorschauen verwenden Wikidata/Wikipedia-verknüpfte Bilder: Im *Nur offline*-Modus hängen Vorschauen von den heruntergeladenen Wikipedia-Daten ab, während im *Nur online*-Modus Vorschauen online abgerufen werden.

Durch Tippen auf einen POI auf der Karte wird das [POI-Kontextmenü](./map-context-menu.md) geöffnet, in dem Sie [Online-Fotos](#online-photos) ansehen und auf verknüpfte [Wikipedia-Artikel](../plugins/wikipedia.md) zugreifen können.


## Online-Fotos {#online-photos}

*<Translate android="true" ids="help_article_map_map_context_menu_name,online_photos"/>*

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Kontextmenü Online-Fotos Android](@site/static/img/map/popular_places/online_photos_android.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Kontextmenü Online-Fotos iOS](@site/static/img/map/popular_places/online_photos_ios.png)

</TabItem>

</Tabs>

Dies ist ein Abschnitt im [POI-Kontextmenü](./map-context-menu.md), der eine Fotovorschau des ausgewählten beliebten Ortes (Wikipedia) und mit dem POI in OpenStreetMap verknüpfte Fotos anzeigt. Ein Foto aus dem Tag [`mapillary`](https://wiki.openstreetmap.org/wiki/Key:mapillary) des POI wird zuerst angezeigt, auch wenn das [Mapillary-Plugin](../plugins/mapillary.md) deaktiviert ist. Unter Android folgen Fotos aus dem Tag [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax), die Reihenfolge lautet also Mapillary, Panoramax, Wikimedia. Wenn das Tag `panoramax` mehrere Fotos aufführt, wird jedes davon angezeigt. Sie können horizontal scrollen, um die verfügbaren Fotos zu durchsuchen, oder auf ein beliebiges Bild tippen, um es im [Vollbildmodus](#gallery) zu öffnen.

Online angesehene Bilder werden automatisch für den Offline-Zugriff zwischengespeichert. Zwischengespeicherte Fotos zeigen ein kleines Offline-Abzeichen in der Ecke an. Das Vorschauraster passt sich der Bildschirmgröße auf iPadOS und macOS an und gewährleistet eine bequeme Bildanordnung auf größeren Displays. OsmAnd vermeidet auch wiederholte Netzwerkanfragen, wenn der Abschnitt Online-Fotos geschlossen wird, und bricht vorherige Anfragen ab, wenn schnell zwischen verschiedenen POIs gewechselt wird.

### Galerie {#gallery}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Galerie-Menü – Android](@site/static/img/map/gallery_menu_android.png)
![Galerie-Menü – Android](@site/static/img/map/gallery_menu_android_1_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Galerie-Menü – iOS](@site/static/img/map/gallery_menu_ios.png)
![Galerie-Menü – iOS](@site/static/img/map/gallery_menu_ios_1.png)

</TabItem>

</Tabs>

Das **Galerie-Menü** kann bis zu **100 Bilder** zum ausgewählten Point of Interest anzeigen. Um diese Bilder anzusehen, tippen Sie auf **Alle anzeigen** (Android) / **Alle anzeigen** (iOS). Sie können durch alle verfügbaren Fotos wischen. Ein kurzes Tippen auf ein Foto öffnet eine Detailansicht mit: *Beschreibung (bis zu zwei Zeilen unter Android)*, *Name*, *Hinzugefügt am*, *Autor*, *Lizenz*.

Auf iOS, iPadOS und macOS können Sie Fotos mit Tastaturtasten navigieren (←/→ zum Bewegen zwischen Bildern, Enter/Leertaste zum Öffnen).

Sie können auch die folgenden Aktionen für jedes Foto durchführen:

- **Teilen**  
  Teilen Sie das ausgewählte Bild über eine beliebige kompatible App, die auf Ihrem Gerät installiert ist (z. B. Messaging, E-Mail oder soziale Medien). Der geteilte Inhalt enthält das Bild und seinen Quelllink (falls verfügbar).

- **Details**  
  Öffnet eine detaillierte Ansicht mit Metadaten zum Bild, einschließlich: *Beschreibung (vollständiger Text)*, *Name*, *Hinzugefügt am*, *Autor*, *Lizenz*, *Quelle* und *Direkter Link*. Unter Android zeigen Mapillary- und Panoramax-Fotos *Autor*, *Hinzugefügt* (das Aufnahmedatum), *Quelle*, *Lizenz* und einen *Link* zur Fotoseite auf [Mapillary](https://www.mapillary.com/) oder [Panoramax](https://panoramax.xyz/) an. Panoramax-360°-Fotos werden in OsmAnd flach dargestellt. Um sie zu drehen, öffnen Sie die Fotoseite über den *Link*.

  **Hinweis:** Die Sprache der Beschreibung hängt von der Anzeigesprache der Anwendung ab. Wenn die Beschreibung in der ausgewählten Sprache nicht verfügbar ist, zeigt OsmAnd die englische Version oder die erste verfügbare Übersetzung an.

- **Im Browser öffnen**  
  Startet die Quellseite des Bildes (normalerweise auf [Wikimedia Commons](https://commons.wikimedia.org/) oder die Foto-Viewer-Seite bei Mapillary- und Panoramax-Fotos) in Ihrem Standardbrowser. Dies ermöglicht es Ihnen, das vollständige Bild, Lizenzinformationen und verwandte Inhalte anzuzeigen.

- **Herunterladen**  
  Speichert das Bild im Speicher Ihres Geräts. Das heruntergeladene Bild befindet sich im Standard-Download-Ordner Ihres Geräts und kann offline aufgerufen werden.

**Hinweis:** Der Download speichert das Bild im Speicher des Geräts für dauerhaften Offline-Gebrauch, während zwischengespeicherte Fotos automatisch gespeichert werden und offline nur innerhalb der App verfügbar sind.


## Verwandte Artikel {#related-articles}

- [Kartenkontextmenü](./map-context-menu.md)
- [Karte konfigurieren](./configure-map-menu.md)
- [POI suchen](../search/search-poi.md)
- [Wikipedia-Plugin](../plugins/wikipedia.md)