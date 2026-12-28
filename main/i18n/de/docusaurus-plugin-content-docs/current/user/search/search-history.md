---
source-hash: f736fa6f9a132ad30c83656b385f838fd6b8a151376ed7d03b7db6b93f111c79
sidebar_position: 3
title:  Suchen Erkunden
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

Der Tab **Erkunden** im Suchwerkzeug hilft Ihnen, beliebte Orte in Ihrer Nähe zu entdecken und schnell zu Orten zurückzukehren, die Sie zuvor gesucht oder zu denen Sie navigiert haben. Er enthält zwei Abschnitte: [Beliebte Orte in der Nähe](#popular-places-nearby) und [Verlauf](#history-items).

*Verlauf* ist eine Aufzeichnung aller Suchen und Navigationsziele, die Sie während der Nutzungsdauer in der App eingegeben oder gesucht haben. Dieses Werkzeug ermöglicht es Ihnen, zuvor gesuchte Orte einfach zu finden und darauf zuzugreifen, was die Navigation erleichtert und Ihre Zeit spart.

OsmAnd bietet mehrere Möglichkeiten, Ihren Verlauf anzuzeigen.

- Die [Suchschaltfläche](../widgets/map-buttons.md#search) wird immer auf der Karte angezeigt. Ein Tippen darauf führt Sie zum [allgemeinen Bildschirm](#how-to-use) des Werkzeugs.
- Gehen Sie auf Android zum Hauptmenü *Menü → Suchen → Tab Erkunden*.
- Wenn Sie eine Route starten möchten, tippen Sie auf *Navigation → Ziel festlegen → Suchfeld*.
- Der Informationsblock im Navigationsmenü der [Routenvorbereitung](../navigation/setup/route-navigation.md#navigation-menu) zeigt eine Liste der letzten Zielpunkte an, die ebenfalls Teil des Suchverlaufs sind.
- Der Suchverlauf ist in [Android Auto](../navigation/auto-car.md#search) und [CarPlay](../navigation/car-play.md#search) verfügbar.


## Anwendung {#how-to-use}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Erkunden suchen](@site/static/img/search/explore_search_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Suchverlauf](@site/static/img/search/history_search_ios.webp)

</TabItem>

</Tabs>

Der Tab **Erkunden** wird geöffnet, wenn Sie das Suchwerkzeug öffnen. Der Tab Erkunden dient dazu, relevante Informationen über Orte in Ihrer Nähe und Ihre vorherigen Aktionen bereitzustellen.

- *Orte in der Nähe entdecken*. Der Abschnitt [Beliebte Orte in der Nähe](#popular-places-nearby) zeigt bekannte Sehenswürdigkeiten und Attraktionen in Ihrer Umgebung an, sodass Sie interessante Orte finden können, ohne eine Suchanfrage einzugeben.
- *Erneute Suche*. Sie können den Suchverlauf verwenden, um erneut nach zuvor gesuchten Orten oder Adressen zu suchen, ohne die Anfrage erneut eingeben zu müssen.
- *Schneller Zugriff auf häufig besuchte Orte*. Wenn Sie bestimmte Orte häufig besuchen, wie Ihr Zuhause, Ihre Arbeit oder Ihre Lieblingsorte, speichert der Suchverlauf diese Orte und bietet schnellen Zugriff darauf.
- *Verfolgen früherer Fahrten*. Der Suchverlauf kann nützlich sein, um frühere Fahrten und Routen zu verfolgen. Sie können Routen nachverfolgen, die Sie zuvor gefahren sind, oder [Ihre nächste Route planen](../plan-route/create-route.md), basierend auf früheren.
- *Suche nach Orten über einen bestimmten Zeitraum*. Auf dem Verlaufsbildschirm werden nach *Neueste* sortierte Einträge nach Zeitraum gruppiert: *Heute*, *Gestern*, *Letzte Woche* und dann nach Monat. Um einen bestimmten Eintrag zu finden, tippen Sie auf Android oben auf dem Bildschirm auf den Titel *Verlauf* und geben Sie dessen Namen ein. Auf iOS geben Sie den Namen, den Typ oder die Kategorie des Eintrags in das Suchfeld oben auf dem Bildschirm ein.
- *Einträge löschen*. Der Suchverlauf bietet die Möglichkeit, frühere Einträge zu [löschen](#delete), was aus Datenschutzgründen oder zur Organisation Ihres Verlaufs nützlich sein kann.


## Beliebte Orte in der Nähe {#popular-places-nearby}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Beliebte Orte in der Nähe](@site/static/img/search/popular_places_nearby.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Suchverlauf](@site/static/img/search/popular_places_ios.webp)

</TabItem>

</Tabs>

Der Abschnitt **Beliebte Orte in der Nähe** zeigt bekannte Sehenswürdigkeiten und Attraktionen in Ihrer Nähe an. Jedes Element kann den Namen des Ortes, seine Kategorie, Entfernung und Richtung sowie bei Verfügbarkeit ein Vorschaubild enthalten.

- Auf Android zeigt der Abschnitt eine scrollbare Liste an. Tippen Sie auf *Alle anzeigen*, um die vollständige Liste zu öffnen, oder auf *Auf Karte anzeigen*, um diese Orte auf der Karte anzuzeigen.
- Auf iOS zeigt der Abschnitt 3 Orte an. Der Abschnitt ist standardmäßig erweitert. Tippen Sie auf den Abschnittstitel, um ihn ein- oder auszuklappen; OsmAnd merkt sich Ihre Auswahl. Tippen Sie auf *Alle anzeigen*, um den Bildschirm *Beliebte Orte* zu öffnen, auf dem Sie die Liste nach Namen durchsuchen, Orte nach *Relevanz* oder *Nächste* sortieren und auf *Auf Karte anzeigen* tippen können, um diese Orte auf der Karte anzuzeigen.

Wenn keine Internetverbindung besteht, zeigt der Abschnitt die Infokarte *Keine Internetverbindung* an. Tippen Sie auf *Erneut versuchen*, um die Liste neu zu laden. Wenn es keine Orte zum Anzeigen gibt, zeigt der Abschnitt die Liste der zum Download verfügbaren [Wikipedia-Karten](../plugins/wikipedia.md) oder die Meldung *Keine Orte verfügbar* an.

Weitere Details finden Sie im Artikel [Beliebte Orte](../map/popular_places.md#explore-in-search).


## Verlaufseinträge {#history-items}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Verlaufsabschnitt](@site/static/img/search/history_section_list.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Suchverlauf](@site/static/img/search/history_search.webp)

</TabItem>

</Tabs>

Der Abschnitt **Verlauf** des Tabs Erkunden zeigt bis zu 25 der neuesten Einträge an. Der Abschnitt ist standardmäßig erweitert. Tippen Sie auf den Abschnittstitel, um ihn ein- oder auszuklappen; OsmAnd merkt sich Ihre Auswahl. Tippen Sie auf *Alle anzeigen*, um den vollständigen Bildschirm *Verlauf* zu öffnen.

Wenn sowohl *Suchverlauf* als auch *Navigationsverlauf* deaktiviert sind, zeigt der Abschnitt die Infokarte *Verlauf ist deaktiviert* an. Tippen Sie auf *Verlaufseinstellungen öffnen*, um sie zu aktivieren.

Jedes Feld in der Verlaufsliste enthält einige der für die Anwendung verfügbaren **Informationen**.

- Ein Symbol, das den Typ oder die Kategorie des gefundenen Objekts identifiziert.
- Der Objektname, der Ort, die Adresse oder die Typanfrage. Bei Tracks werden Informationen über die Entfernung, die Anzahl der Wegpunkte und die Zeit angezeigt.
- Entfernung von Ihrem aktuellen Standort zum Punkt und Richtung per Kompass.


### Sortieren und Filtern {#sort-and-filter}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Verlaufsabschnitt](@site/static/img/search/history_section_android.webp) ![Verlaufsabschnitt](@site/static/img/search/history_section_2_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Verlaufsabschnitt](@site/static/img/search/history_section_ios.webp) ![Verlaufsabschnitt](@site/static/img/search/history_section_2_ios.webp)

</TabItem>

</Tabs>

Auf dem vollständigen *Verlaufs*bildschirm können Sie Ihre Verlaufseinträge mit den folgenden Optionen sortieren und filtern:

1. **Sortieren nach**:
    - *Neueste* — zeigt zuerst die zuletzt hinzugefügten Einträge an. Bei Auswahl dieser Option werden die Einträge nach Zeit gruppiert, z. B. Heute, Gestern, Letzte Woche und frühere Zeiträume.
    - *Nächste* — sortiert Einträge nach ihrer Entfernung von Ihrem aktuellen Standort.
    - *Nächste zum Kartenmittelpunkt* — sortiert Einträge nach ihrer Entfernung vom aktuellen Mittelpunkt der Karte. Bei Auswahl einer der entfernungsbasierten Sortieroptionen werden die zeitbasierten Gruppen nicht angezeigt.

2. **Typ** — filtert Verlaufseinträge nach:
    - *Alle* — zeigt alle verfügbaren Verlaufseinträge an.
    - *Suchen* — zeigt Einträge aus Ihrem Suchverlauf an.
    - *Navigation* — zeigt Einträge aus Ihrem Navigationsverlauf an.

    Wenn *Suchverlauf* oder *Navigationsverlauf* in den Verlaufseinstellungen deaktiviert ist, ist der Filter *Typ* nicht verfügbar.

3. **Kategoriefilter** — filtert Verlaufseinträge nach Kategorie. Die verfügbaren Kategoriefilter hängen von den Typen der in Ihrem Verlauf verfügbaren Einträge ab. Sie können beispielsweise Kategorien wie POI, Track, Standort, Favorit oder Adresse sehen. Sie können mehrere Kategorien gleichzeitig auswählen.

4. **Einstellungen** — tippen Sie auf das Zahnradsymbol in der oberen rechten Ecke, um die Verlaufseinstellungen zu öffnen, in denen Sie *Suchverlauf*, *Navigationsverlauf* und *Kartenmarkierungsverlauf* aktivieren oder deaktivieren, den Verlauf als Datei sichern (*Android*) oder exportieren (*iOS*) und den gesamten Verlauf löschen können.

### Objekttypen {#type-of-objects}

Die folgenden **Objekttypen** gelangen in die Suchverlaufsliste:

- **Orte**. Dies kann eine Adresse, ein Firmenname, eine Routennummer, Koordinaten, Markierungen, Sonderziele, OSM-Notizen oder Orte sein, auf die Sie auf der Karte getippt haben.
- **Tracks und Wegpunkte**. Die Liste enthält Tracks, die Sie erstellt, aufgezeichnet oder heruntergeladen und in früheren Routen verwendet haben, Tracks, die Sie über die Suche geöffnet haben, sowie Wegpunkte, wenn Sie separat zu ihnen navigiert sind.
- **Favoriten und Fotos**. Favoritenpunkte und Fotonotizen (*Android*), die Sie geöffnet haben.
- **Ziele**. Punkte, zu denen Sie navigiert haben.
- **POI-Kategorien und Filter**. Kategorien und [benutzerdefinierte Filter](./search-poi.md#custom-poi-filter), die Sie über die Suche geöffnet haben.


## Aktionen {#actions}

Im Suchverlauf-Werkzeug können Sie unnötige Anfragen [löschen](#delete), alle auf einmal oder einzelne Einträge. Sie können den Verlauf [exportieren](#export-and-share). Die Android-App bietet eine zusätzliche Aktion zum [Teilen](#share-android) von Sucheinträgen als [GPX](../../technical/osmand-file-formats/osmand-gpx.md)-Datei.

Sie können die Anzeige des gesamten Suchverlaufs **deaktivieren oder aktivieren**. In diesem Fall werden die Anfragen nicht vom Gerät gelöscht. Der Schalter befindet sich in den Verlaufseinstellungen, die Sie über das Zahnradsymbol auf dem [Verlaufsbildschirm](#sort-and-filter) oder unter *Menü → Einstellungen → OsmAnd-Einstellungen → Verlauf* öffnen können. Auf Android befindet sich der Schalter auch oben auf dem [Löschbildschirm](#delete).


### Löschen {#delete}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Suchverlauf](@site/static/img/search/history_search_delete_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Suchverlauf](@site/static/img/search/history_search_delete_ios.png)

</TabItem>

</Tabs>

Nach längerer Nutzung von OsmAnd kann die Liste des *Suchverlaufs* zu lang werden. Das Löschen von Suchanfragen hilft, die Liste zu bereinigen. Sie können Anfragen löschen, die nicht mehr relevant sind oder die Sie in Zukunft nicht mehr verwenden möchten, was die Suche in der Liste erleichtert, insbesondere wenn Sie schnell bestimmte Suchanfragen finden müssen.

Sie müssen **lange auf einen der Anfrageeinträge in der Liste tippen**, um den Löschbildschirm zu öffnen.

- *Zufällige Einträge auswählen oder abwählen* - tippen Sie auf den gewünschten Eintrag in der Liste.
- *Den zum Löschen verfügbaren Zeitraum auswählen*, z. B. Tag, letzte 7 Tage oder Monat - aktivieren Sie das Kontrollkästchen mit der Unterüberschrift in der Liste.
- *Sie können den gesamten Verlauf auf einmal löschen*, indem Sie auf die Schaltfläche *Alle auswählen* am unteren Bildschirmrand tippen.
- *Menü → Einstellungen → OsmAnd-Einstellungen → Verlauf → Aktionen*. Dieser Abschnitt enthält die Schaltfläche **Gesamten Verlauf löschen** (*Android*)/**Gesamten Verlauf löschen** (*iOS*).


### Exportieren und Teilen {#export-and-share}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_settings,shared_string_history"/>*

![Allgemeine Einstellungen Verlauf Android](@site/static/img/personal/profiles/general_settings_history_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_settings,shared_string_history"/>*

![Allgemeine Einstellungen Verlauf iOS](@site/static/img/personal/profiles/history_settings_ios.png)

</TabItem>

</Tabs>

Es gibt mehrere verfügbare Optionen, um den Suchverlauf zu exportieren. Alle Dateien werden im Format `.osf` (OsmAnd-Einstellungsdatei) exportiert.

1. *Menü → Einstellungen → OsmAnd-Einstellungen → Verlauf → Suchverlauf*.
    Der Export ist über das OsmAnd-Einstellungsmenü verfügbar. Bei Android führt dieser Pfad zum Löschbildschirm, wo [Verlauf teilen](#share-android) verfügbar ist. Im Fall von iOS können Sie auf dem Bildschirm einzelne Einträge oder den gesamten Verlauf auswählen und nach dem Tippen auf die Schaltfläche *Exportieren* zum Menü *Lokales Backup* gelangen.

2. *Menü → Einstellungen → OsmAnd-Einstellungen → Verlauf → Aktionen → Als Datei sichern* (Android).
    *Menü → Einstellungen → OsmAnd-Einstellungen → Verlauf → Aktionen → Exportieren* (iOS).
    Durch Tippen auf diese Einträge gelangen Sie zum Menü *Import/Export* (Android) oder *Lokales Backup* (iOS). Erweitern Sie die Liste *Meine Orte* und finden Sie *Suchverlauf*. Alle Anfragen werden auf einmal in einer Datei exportiert.

3. *Menü → Einstellungen → Import/Export → In Datei exportieren* (Android).
    *Menü → Einstellungen → Lokales Backup → Als Datei sichern* (iOS).
    Weitere Details können Sie im Artikel [Import/Export](../personal/import-export.md#export) nachlesen.

4. [OsmAnd Cloud](../personal/osmand-cloud.md#select-data-to-back-up)
    Sie können die Cloud verwenden, um Ihren Suchverlauf zu sichern. Im Menü *Lokale Änderungen* oder *Einstellungen → Daten sichern → Meine Orte → Suchverlauf*.

![Einstellungen Verlauf](@site/static/img/search/history_search_share_andr.png)

Das Exportieren von Einträgen oder des gesamten Suchverlaufs kann in den folgenden Fällen nützlich sein:

- *Backup*. Sie können Ihren Suchverlauf sichern, um die Informationen vor dem Löschen zu speichern und bei Bedarf wiederherzustellen.
- *Übertragung auf ein anderes Gerät*. Wenn Sie das Gerät wechseln, können Sie die Exportfunktion oder die Cloud verwenden, um Ihren Suchverlauf auf ein neues Gerät zu übertragen, ohne Daten erneut suchen und eingeben zu müssen.
- *Daten analysieren und verarbeiten*. Sie können Ihren Suchverlauf zur Datenanalyse exportieren oder in anderen Anwendungen verwenden.
- Suchverlauf mit anderen OsmAnd-Benutzern [teilen](#share-android).


### Teilen (Android) {#share-android}

![Einstellungen Verlauf](@site/static/img/search/history_search_share_andr.png)

Die Schritte zum Teilen von Suchverlaufseinträgen ähneln dem [Export](#export-and-share), mit dem Unterschied, dass Sie den gesamten Verlauf auf einmal als [osf](../../technical/osmand-file-formats/osmand-osf.md)-Datei exportieren, während Sie einzelne ausgewählte Dateien im GPX-Format teilen können.

Wählen Sie auf dem [Löschbildschirm](#delete) die gewünschten Einträge aus der Suchverlaufsliste aus. In der oberen rechten Ecke des Bildschirms befindet sich ein Symbol zum Teilen. Wählen Sie eine verfügbare Anwendung oder Aktion in der Liste zum Teilen aus.


## Verwandte Artikel {#related-articles}

- [Alles durchsuchen](./search-all.md)
- [Adresse suchen](./search-address.md)
- [POI suchen](./search-poi.md)
- [Koordinaten suchen](./search-coordinates.md)