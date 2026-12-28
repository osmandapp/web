---
source-hash: 5f0c40dafc071f723cf3e409a25e2160e91c3a7a655a401e44f1a51a32852653
sidebar_position: 7
title:  Favoriten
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


## Übersicht {#overview}

**Favoriten** OsmAnd-Funktion ermöglicht das Erstellen von Lesezeichen (Notizen) auf der Karte. Diese Favoritenpunkte werden standardmäßig als gelbe Sterne angezeigt, können jedoch vollständig mit verschiedenen Farben, Formen und Symbolen angepasst werden. Favoriten sind in einer eigenen Kartenebene gruppiert, die ab der *6. Zoomstufe* sichtbar wird.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Einführung in Favoriten Android](@site/static/img/personal/favorites_intro_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Einführung in Favoriten iOS](@site/static/img/personal/favorites_intro_ios.png)

</TabItem>

</Tabs>


## Favoritenpunkt {#favorite-point}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favoritenebene Android](@site/static/img/map/favorites_layer.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Favoritenebene iOS](@site/static/img/map/favorites_layer_ios.png)

</TabItem>

</Tabs>

Favoriten sind Teil einer speziellen Kartenebene, und Sie können sie zusammen mit ihren [Namen](../map/point-layers-on-map.md#favorite-and-poi-names) auf der Karte [ein- oder ausblenden](../map/point-layers-on-map.md#favorites). Durch Antippen eines Favoritenpunktes öffnet sich das [Kontextmenü](../map/map-context-menu.md#favorites--track-points-from-the-group), in dem Sie Details anzeigen und den Punkt [bearbeiten oder löschen](../map/map-context-menu.md#add--edit-favorite) können.


### Erstellen {#create}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Beschreibung zum Favoriten hinzufügen Android](@site/static/img/personal/favorite_add_descr_android.png)  ![Favoritengruppe Android](@site/static/img/personal/favorite_group_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Beschreibung zum Favoriten hinzufügen iOS](@site/static/img/personal/favorite_add_descr_ios.png)  ![Favoritengruppe iOS](@site/static/img/personal/favorite_group_ios.png)

</TabItem>

</Tabs>

So fügen Sie einen Favoritenpunkt hinzu:

1. Wählen Sie einen [POI](../map/point-layers-on-map.md#points-of-interest-pois) oder ein Gebäude auf der Karte aus.  
    Kurzes Antippen für einen POI oder langes Antippen für einen allgemeinen Kartenpunkt.
2. Wählen Sie [Hinzufügen (☆)](../map/map-context-menu.md#add--edit-favorite) aus dem Kartenkontextmenü.

Wenn ein Punkt aus OSM-Daten hinzugefügt wird, werden die relevanten POI-Informationen automatisch übernommen. Sie können auch einen Favoriten erstellen, indem Sie eine beliebige Stelle auf der Karte [lange antippen](../map/map-context-menu.md#select-any-point-long-tap).

***Felder für einen Favoritenpunkt:***

- **Name** — Ein eindeutiger Name innerhalb der Gruppe (*Erforderlich*).
- **Adresse** und **Beschreibung** (*Optional*).
- **Gruppe** — Wählen Sie aus einer bestehenden [Favoritengruppe](#manage-favorites) oder erstellen Sie eine neue. Auf Android können Sie auch einen Unterordner innerhalb einer Gruppe auswählen oder einen neuen erstellen. Verschachtelte Ordner werden mit ihrem vollständigen Pfad angezeigt (zum Beispiel *Reisen* / *Italien* / *Rom*).
- **Visuelle Anpassung** — Symbol, Farbe und Form können entweder dem standardmäßigen [Erscheinungsbild der Gruppe](#change-group-appearance) entsprechen oder individuell angepasst werden.
- **Medien** (*Nur Android*) — Anhängen von Fotos, Videos, Audioaufnahmen oder Bildern aus Ihrer Galerie oder Dateien.

**HINWEIS:** Wenn die Favoritenebene in [Karte konfigurieren](../map/configure-map-menu) deaktiviert ist, wird beim Hinzufügen eines neuen Favoritenpunkts die Ebene automatisch aktiviert, damit der neu hinzugefügte Favorit auf der Karte sichtbar ist.


### Bearbeiten / Ersetzen / Löschen {#edit--replace--delete}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favorit bearbeiten Android](@site/static/img/personal/favorite_edit_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Favorit bearbeiten iOS](@site/static/img/personal/favorite_edit_ios.png)

</TabItem>

</Tabs>

So ändern Sie einen Favoritenpunkt:

1. [Tippen Sie](../map/map-context-menu.md#select-an-object-single-tap) auf den Favoriten auf der Karte oder gehen Sie zu [Meine Favoriten](#manage-favorites).
2. Wählen Sie **Favorit bearbeiten** aus dem [*Kartenkontextmenü*](../map/map-context-menu.md#add--edit-favorite).

***Verfügbare Optionen:***

- **Details bearbeiten** — Name, Symbol, Gruppe, Adresse, Beschreibung und angehängte Medien.
- **Standort ersetzen** — Ersetzen Sie einen anderen Punkt durch diesen. Nützlich zum Aktualisieren eines bestimmten Punktes (z. B. *Mein geparktes Auto*) oder zum Erstellen eines neuen.
- **Löschen** — Entfernen Sie den Favoriten über die Löschoption, die über das Bearbeiten-Menü oder die Löschtaste auf Android zugänglich ist.


### Favoritensymbole {#favorite-icons}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>* → *Favorit auswählen* → *<Translate android="true" ids="favourites_context_menu_edit,select_icon_profile_dialog_title"/>*

![Meine Orte Favoriten Android](@site/static/img/personal/favorite_icon_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Gehen Sie zu: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>* → *Favorit auswählen* → *<Translate ios="true" ids="ctx_mnu_edit_fav,select_icon_profile_dialog_title"/>*

![Meine Orte iOS](@site/static/img/personal/favorite_icon_3_ios.png)

</TabItem>

</Tabs>

Der Bildschirm **Symbol auswählen** gruppiert Symbole nach [Kategorie](../search/search-poi.md#categories-and-their-filters). Mit einer Reihe von Kategorie-Chips am oberen Rand springen Sie direkt zum Abschnitt einer Kategorie in der darunterliegenden Liste. Tippen Sie auf das Lupensymbol, um ein Symbol nach Name oder Stichwort zu finden.

- *Zuletzt verwendet* — Kürzlich ausgewählte Symbole erscheinen in einem eigenen Abschnitt zur schnellen Wiederverwendung.
- *Spezial* — Eine Auswahl allgemeiner Symbole (Stern, Flagge, Markierung, Herz, Kamera und andere), die nicht an eine bestimmte Kategorie gebunden sind.


### Spezielle Favoriten (Persönlich) {#special-favorites-personal}

Der *Persönliche Ordner* enthält spezielle Punkte wie **<Translate android="true" ids="favorite_home_category"/>** und **<Translate android="true" ids="work_button"/>**, die oft in der [Navigation](../navigation/setup/route-navigation.md#select-start-point) verwendet werden. Dieser Ordner hat kein *Drei-Punkte-Menü*, und seine Parameter können nicht geändert werden.


### Medien (Nur Android) {#media}

![Medien](@site/static/img/personal/media_actions.webp) ![Medien](@site/static/img/personal/media_menu.webp)

Der Medienbereich ermöglicht das Anhängen von Fotos, Videos, Audioaufnahmen und Bildern an einen Favoritenpunkt. Medien können beim Erstellen eines Favoriten, später über den Bildschirm „Favorit bearbeiten“ oder direkt über das Kontextmenü des Favoriten hinzugefügt werden. Um Medien anzuhängen, tippen Sie auf dem Bildschirm „Favorit bearbeiten“ auf die Schaltfläche *+* oder im Kontextmenü auf *Hinzufügen* und wählen Sie eine der verfügbaren Optionen:
- **Foto aufnehmen** — Nehmen Sie ein neues Foto mit der Gerätekamera auf.
- **Videoaufnahme erstellen** — Nehmen Sie ein neues Video auf.
- **Audioaufnahme erstellen** — Nehmen Sie eine Audioaufnahme auf. Wenn OsmAnd keine Berechtigung zur Audioaufnahme hat, fordert Ihr Gerät Sie auf, diese zu erteilen.
- **Aus Galerie auswählen** — Wählen Sie ein vorhandenes Bild von Ihrem Gerät aus.
- **Aus Dateien auswählen** — Wählen Sie ein Bild aus dem Dateisystem aus.

Nach dem Anhängen von Medien erscheinen diese in der Medien-Karte im Kontextmenü des Favoriten. Wenn keine Medien angehängt sind, zeigt die Karte *Keine Medien* und eine Schaltfläche *Hinzufügen*. Die gleiche Medien-Karte ist auch für [Wegpunkte](../map/tracks/track-context-menu.md#points--waypoints) verfügbar.

Mit dem [Medien-Plugin](../plugins/audio-video-notes.md) erstellte Audio-, Video- und Fotonotizen werden ebenfalls als Favoriten mit angehängten Medien gespeichert. Alle an Favoriten angehängten Medien sind auch im [Tab *Medien*](../personal/myplaces.md#media) von Meine Orte verfügbar.

Die Medien-Karte zeigt Vorschauen der angehängten Elemente an. Die angezeigten Elemente folgen der ausgewählten Sortierreihenfolge. Tippen Sie auf *Alle anzeigen*, um die vollständige Galerie zu öffnen. Die Galerie zeigt alle Medien an, die an den ausgewählten Favoriten angehängt sind.

Tippen Sie auf ein beliebiges Element, um es in der Vollbildansicht zu öffnen. Fotos und Videos können direkt angezeigt werden, während Audioaufnahmen Wiedergabesteuerungen enthalten.

Die Galerie bietet folgende Optionen:
- **Sortierung** — Tippen Sie auf die Sortierleiste oben, um die Reihenfolge zu wählen: Nächste, Zuletzt geändert, Name A - Z, Name Z - A, Neueste zuerst, Älteste zuerst, Längste Dauer zuerst oder Kürzeste Dauer zuerst.
- **Zusammenfassung** — Unter den Elementen zeigt die Galerie die Anzahl der Fotos, Videos und Audionotizen sowie deren Gesamtgröße.
- **Schaltfläche +** — Neue Medien hinzufügen.
- **Bearbeiten** (Stiftsymbol) — Öffnet den Auswahlmodus. Sie können auch lange auf ein beliebiges Element tippen.

Tippen Sie im Auswahlmodus auf Elemente, um sie auszuwählen, oder verwenden Sie *Alle auswählen*. Das Drei-Punkte-Menü bietet:
- **Exportieren** — Exportiert die ausgewählten Mediendateien.
- **Löschen** — Entfernt die ausgewählten Medien aus dem Favoriten. Von OsmAnd gespeicherte Medien, die an kein anderes Element angehängt sind, werden auch vom Gerät gelöscht.

In OsmAnd aufgenommene Medien werden nach dem Muster `Type_YYYY-MM-DD_HH-mm-ss_location.ext` benannt, zum Beispiel `Photo_2026-10-01_09-36-45_0hZTCM5Q--.jpg`. Der Name enthält den Medientyp, Datum und Uhrzeit der Erstellung sowie den Aufnahmeort, kodiert als [OSM-Shortlink](https://wiki.openstreetmap.org/wiki/Shortlink).


## Favoriten verwalten {#manage-favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Meine Orte Favoriten Android](@site/static/img/personal/my_places_android_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

Gehen Sie zu: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>*

![Meine Orte iOS](@site/static/img/personal/my_places_ios_new.png)

</TabItem>

</Tabs>

Der Bereich **Favoriten** ermöglicht Ihnen:

- Nach bestimmten Favoriten oder Gruppen [suchen](#order--sorting--search). Auf iOS sind Favoritengruppen (Ordner) in drei Abschnitte unterteilt: **Angepinnt**, **Sichtbar** und **Ausgeblendet**. Leere Abschnitte werden nicht angezeigt.
- [Stapeloperationen](#bulk-edit--delete) — Teilen, Verschieben oder Löschen mehrerer Favoriten auf einmal.

### Reihenfolge / Sortierung / Suche {#order--sorting--search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favoriten Android](@site/static/img/personal/favorites_points_sorting.webp) ![Favoriten Android](@site/static/img/personal/favorites_folders_sorting.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Favoriten iOS](@site/static/img/personal/favorites_points_sorting_ios.webp) ![Favoriten iOS](@site/static/img/personal/favorites_folders_sorting.webp)
</TabItem>

</Tabs>

- **Sortierung** — Favoritenordner und -punkte können mit den verfügbaren Sortieroptionen im Listenmenü sortiert werden. Für Favoritenpunkte stehen folgende Optionen zur Verfügung: *Name A – Z*, *Name Z – A*, *Zuletzt geändert*, *Nächster zum aktuellen Standort*, *Nächster zum Kartenzentrum*, *Neuestes Datum zuerst* und *Ältestes Datum zuerst*. Für Favoritenordner stehen folgende Optionen zur Verfügung: *Name A – Z*, *Name Z – A*, *Zuletzt geändert*, *Neuestes Datum zuerst* und *Ältestes Datum zuerst*. Standardmäßig werden die Elemente nach Name A – Z sortiert. Angepinnte Ordner werden immer oben in der Liste angezeigt. Sie sind visuell durch einen Trennstrich von den restlichen Ordnern getrennt. 
- **Suche** — Sie können die [Globale Suche](../search/search-all.md) verwenden, um Favoriten nach Namen zu finden. Um nur innerhalb der Favoritenliste auf der Registerkarte „Meine Orte“ zu suchen, tippen Sie auf das Symbol *Suchen* (Lupe).


### Stapelbearbeitung / Löschen {#bulk-edit--delete}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Aktionen für Favoriten Android](@site/static/img/personal/favorites_group_actions.png) ![Aktion Favoriten löschen Android](@site/static/img/personal/favorites_actions.png)

Um mehrere Favoriten oder Ordner zu verwalten, aktivieren Sie den *Auswahlmodus*. Sie können den Auswahlmodus auf zwei Arten öffnen:
- Tippen Sie auf das *Drei-Punkte-Menü* in der oberen rechten Ecke und wählen Sie *Auswählen*.
- Tippen Sie lange auf einen Favoritenpunkt oder Ordner.

Wenn der Auswahlmodus aktiviert ist, erscheinen Kontrollkästchen neben den Elementen in der Liste. Wählen Sie die gewünschten Favoriten oder Ordner aus, indem Sie auf die Kontrollkästchen tippen. Um alle Elemente in der Liste auszuwählen, tippen Sie auf das Symbol *Alle auswählen* in der oberen rechten Ecke.

Die verfügbaren Aktionen hängen vom Typ des ausgewählten Elements ab. Wenn Ordner ausgewählt sind, sind die folgenden Aktionen verfügbar:
- **Teilen** — Exportieren Sie ausgewählte Ordner als Favorites-GPX-Datei.
- **Löschen** — Entfernen Sie die ausgewählten Ordner.

Wenn Favoritenpunkte ausgewählt sind, sind die folgenden Aktionen verfügbar:
- **Verschieben** — Verschieben Sie ausgewählte Favoriten in einen anderen Ordner.
- **Zu Kartenmarkierungen hinzufügen** — Fügen Sie ausgewählte Punkte zur Liste der Kartenmarkierungen hinzu.
- **Zu Track hinzufügen** — Fügen Sie ausgewählte Punkte zu einem Track hinzu.
- **Zur Navigation hinzufügen** — Starten Sie die Navigation zum ausgewählten Punkt.
- **Löschen** — Entfernen Sie die ausgewählten Favoriten.

</TabItem>

<TabItem value="ios" label="iOS">

![Aktionen für Favoriten iOS](@site/static/img/personal/favorites_actions_folders.webp) ![Aktionen für Favoriten iOS](@site/static/img/personal/favorites_actions_points.webp)

Um mehrere Favoritenpunkte oder Ordner zu verwalten, aktivieren Sie den *Auswahlmodus*, indem Sie auf das *Drei-Punkte-Menü* in der oberen rechten Ecke tippen und *Auswählen* wählen. Wenn der Auswahlmodus aktiviert ist, erscheinen Kontrollkästchen neben den Elementen in der Liste. Wählen Sie die gewünschten Favoritenpunkte oder Ordner aus, indem Sie auf die Kontrollkästchen tippen. Um alle Elemente in der Liste auszuwählen, tippen Sie auf das Symbol *Alle auswählen* in der oberen rechten Ecke.

Die verfügbaren Aktionen für ausgewählte Favoritenpunkte sind wie folgt:

- **Teilen** — Exportieren Sie ausgewählte Punkte als Favorites.gpx-Datei.
- **Verschieben** — Verschieben Sie ausgewählte Favoritenpunkte in einen anderen Ordner.
- **Erscheinungsbild ändern** — Ändern Sie Farbe, Symbol und Form ausgewählter Favoritenpunkte. Wählen Sie *<Translate ios="true" ids="shared_string_unchanged"/>*, um den individuellen Stil jedes Punktes beizubehalten.
- **Zu Kartenmarkierungen hinzufügen** — Fügen Sie ausgewählte Punkte zur Liste der Kartenmarkierungen hinzu.
- **Zu Track hinzufügen** — Fügen Sie ausgewählte Punkte zu einem Track hinzu.
- **Zur Navigation hinzufügen** — Fügen Sie ausgewählte Punkte zur Navigation hinzu.
- **Löschen** — Entfernen Sie die ausgewählten Favoritenpunkte.

Für ausgewählte Ordner stehen dieselben Aktionen zur Verfügung, mit folgenden zusätzlichen Optionen:

- **Auf Karte anzeigen** / **Auf Karte ausblenden** — Zeigen oder blenden Sie die Favoritenpunkte aus den ausgewählten Ordnern auf der Karte ein oder aus.
- **Ordner anpinnen** / **Ordner lösen** — Pinnen oder lösen Sie die ausgewählten Ordner.

</TabItem>

</Tabs>


### Aktionen für Favoritengruppen {#favorite-group-actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Funktionen für Favoritenordner Android](@site/static/img/personal/favorites_folder_functions.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Aktionen für Favoriten iOS](@site/static/img/personal/favorite_add_new_group_2_ios.webp)

</TabItem>

</Tabs>

Verwenden Sie auf Android das ***Drei-Punkte-Menü*** neben jedem Ordner, um Gruppen von Favoriten zu verwalten. Verwenden Sie auf iOS das ***lange Antippen*** des Ordners, um Gruppen von Favoriten zu verwalten: 

- **<Translate android="true" ids="shared_string_show_on_map"/>** / **Auf Karte ausblenden** — Schalten Sie diese Option um, um die Favoritenpunkte aus dem Ordner auf der Karte anzuzeigen oder auszublenden.
- **<Translate android="true" ids="pin_folder"/>** — Pinnen Sie den ausgewählten Ordner, um ihn oben in der Favoritenliste für einen schnelleren Zugriff zu halten.
- **<Translate android="true" ids="shared_string_rename"/>** — Verwenden Sie diese Option, um den Namen des ausgewählten Ordners zu ändern.
- [<Translate android="true" ids="change_default_appearance"/>](#change-group-appearance) — Passen Sie an, wie die Favoritenpunkte im Ordner auf der Karte erscheinen, indem Sie ihre Symbole, Farben oder Beschriftungen ändern.
- **<Translate android="true" ids="shared_string_share"/>** — Teilen Sie die Favoritenpunkte im Ordner, indem Sie sie als *Favorites.gpx*-Datei exportieren, was die Übertragung oder Sicherung Ihrer Daten erleichtert.
- **<Translate android="true" ids="shared_string_move"/>** — Verschieben Sie den ausgewählten Ordner einschließlich aller Favoritenpunkte und verschachtelter Unterordner in einen anderen Ordner. Der aktuelle Ordner und seine Unterordner können nicht als Ziel ausgewählt werden.
- **<Translate android="true" ids="shared_string_add_to_map_markers"/>** / **Von Kartenmarkierungen entfernen** — Fügen Sie alle Favoritenpunkte aus dem Ordner zur *Liste der Kartenmarkierungen* hinzu oder entfernen Sie sie bei Bedarf zur einfachen Referenz.
- **<Translate android="true" ids="add_to_a_track"/>** — Fügen Sie alle Favoritenpunkte aus dem ausgewählten Ordner zu einem Track hinzu. Dies öffnet den Track-Auswahlbildschirm, in dem Sie einen Track auswählen oder erstellen können.
- **<Translate android="true" ids="add_to_navigation"/>** — Fügen Sie alle Favoritenpunkte aus dem ausgewählten Ordner, einschließlich der Unterordner, zur Navigation hinzu.
- **<Translate android="true" ids="shared_string_delete"/>** — Löschen Sie den ausgewählten Favoritenordner und alle darin enthaltenen Punkte dauerhaft.

### Erscheinungsbild der Gruppe ändern {#change-group-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Gehen Sie zu: *Drei-Punkte-Menü → Standard-Erscheinungsbild ändern*

![Funktionen für Favoritenordner Android](@site/static/img/personal/favorite_change_appearance_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

Gehen Sie zu: *Langes Antippen Ordner → Standard-Erscheinungsbild*

![Aktionen für Favoriten iOS](@site/static/img/personal/favorite_add_new_group_3_ios.webp)

</TabItem>

</Tabs>

Die Option **Erscheinungsbild der Gruppe ändern** ermöglicht es Ihnen, einen Standardstil für alle Favoriten in einem Ordner festzulegen. Sie können die folgenden Parameter anpassen:

- **Symbol** — Wählen Sie ein Symbol aus den verfügbaren Kategorien.
- **Farbe** — Wählen Sie eine einheitliche Farbe, um Favoriten hervorzuheben.
- **Form** — Wählen Sie eine Markierungsform (Kreis, Quadrat, Achteck).

Wenn die Favoriten in einem Ordner bereits unterschiedliche Symbole, Farben oder Formen haben, wird der *Originalzustand* angezeigt. Das bedeutet, dass jeder Favorit seinen aktuellen Stil beibehält, es sei denn, Sie wählen einen neuen aus. Beim Speichern werden Sie auch aufgefordert, auszuwählen, wie die Änderungen angewendet werden sollen:

- **Nur auf neue Punkte anwenden** — Bestehende Favoriten bleiben unverändert; neue Favoriten übernehmen das Standard-Erscheinungsbild.
- **<Translate android="true" ids="apply_to_existing"/>** (*Nur Android*) — Aktualisieren Sie nur die Favoriten, die bereits im Ordner sind.
- **Auf alle Punkte anwenden** — Wenden Sie den neuen Stil auf bestehende und zukünftige Favoriten an.

Um unter iOS nur die bereits im Ordner befindlichen Favoriten zu aktualisieren, tippen Sie auf *<Translate ios="true" ids="apply_to_existing"/>* unten auf dem Bildschirm *<Translate ios="true" ids="default_appearance"/>*. Die Änderungen werden sofort angewendet.

Diese Flexibilität ermöglicht es Ihnen, das Erscheinungsbild eines Ordners zu standardisieren oder einzigartige Anpassungen beizubehalten, während Sie Standardwerte für neue Punkte festlegen.


## Exportieren / Importieren {#export--import}

OsmAnd bietet mehrere Methoden zum [Sichern](./import-export.md) und [Wiederherstellen](./import-export.md#import) von Favoriten:

- **Sicherungsorte** — Lokaler Speicher, [OsmAnd Cloud](../personal/osmand-cloud.md) (nur mit [OsmAnd Pro- oder OsmAnd Start-Abonnement](../purchases/index.md)), oder Instant-Messaging-Apps.

- **Dateiformat** — Favoriten werden als `.gpx`-Dateien (favorites.gpx) gespeichert. Verwenden Sie das `.osf`-Format, um Favoriten mit ihren angehängten Medien zu sichern. Beim Importieren der Sicherung werden sowohl Favoritenpunkte als auch die zugehörigen Medien wiederhergestellt.


### Kostenloses Cloud-Backup {#free-cloud-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Funktionen für Favoritenordner Android](@site/static/img/personal/favorites_free_backup_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Gehen Sie zu: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>*

![Aktionen für Favoriten iOS](@site/static/img/personal/favorites_free_backup_2_ios.webp)

</TabItem>

</Tabs>

Das [kostenlose Favoriten-Backup](../personal/osmand-cloud.md#osmand-start) ist ein spezieller Kaufplan, mit dem Sie Ihre Favoritenpunkte (Standorte) für die **Android-, iOS**- oder **Web**-Versionen in der OsmAnd-Anwendung sichern und aus der OsmAnd Cloud wiederherstellen können. Dieser Plan ist für Benutzer von [OsmAnd Free oder Maps+](../purchases/index.md) verfügbar.  

*Kostenloses Favoriten-Backup* bietet diese Vorteile:

- **Keine Zahlung erforderlich**. Nutzen Sie die Backup-Funktion, ohne kostenpflichtige Abonnements zu erwerben.
- **Favoritenpunkte speichern**. Speichern Sie Ihre Favoritenpunkte regelmäßig in OsmAnd, um sie bei einem Geräteabsturz oder dem Löschen der App nicht zu verlieren.
- **Favoritenpunkte übertragen**. Importieren Sie Ihre Favoritenpunkte auf ein neues Gerät mit der Funktion *Kostenloses Favoriten-Backup*, wenn Sie OsmAnd auf mehreren Geräten verwenden.  


### Wie man ein Backup erstellt {#how-to-create-a-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Funktionen für Favoritenordner Android](@site/static/img/personal/favorites_free_backup_purch_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Gehen Sie zu: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>*

![Aktionen für Favoriten iOS](@site/static/img/personal/favorites_free_backup_purch_ios.png)

</TabItem>

</Tabs>

Sie benötigen ein OsmAnd Cloud-Konto, um die Funktion *Kostenloses Favoriten-Backup* zu nutzen. Wenn Sie ein Konto in *OsmAnd Pro* oder ein aktives Konto in *OsmAnd Cloud account* haben, wird Ihnen das Werbebanner nicht angezeigt.  

- *Banner für kostenloses Favoriten-Backup*. Tippen Sie auf dieses Banner, um den Sicherungsvorgang zu starten.
- *Schließen Sie den Registrierungsschritt ab*, wenn Sie kein OsmAnd Cloud-Konto haben, indem Sie den Anweisungen in der [Registrierungsanleitung](../personal/osmand-cloud.md#login) folgen.
- *Navigieren Sie zum Menü "OsmAnd-Käufe"* (*Menü → Einstellungen → Käufe*).
- *[OsmAnd Start-Paket](../personal/osmand-cloud.md#osmand-start)*. Wählen Sie diese Option, um auf die Funktion "Kostenloses Favoriten-Backup" zuzugreifen.
- *Erstellen Sie ein Backup* Ihrer Favoriten.


### Favoritengruppe {#favorite-group}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Funktionen für Favoritenordner Android](@site/static/img/personal/favorites_folder_functions_2_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Aktionen für Favoriten iOS](@site/static/img/personal/favorites_actions_1_ios.webp) 
</TabItem>

</Tabs>

- Um mehrere Favoritenordner zu teilen, siehe den Abschnitt [Stapelbearbeitung / Löschen](#bulk-edit--delete).
- Um einen einzelnen Favoritenordner zu teilen, siehe den Abschnitt [Aktionen für Favoritengruppen](#favorite-group-actions). Auf Android erscheint bei Ordnern mit angehängten Medien ein Teilen-Blatt. Sie können wählen:
    - *Nur Punkte* — Teilen Sie die Favoritenpunkte aus dem Ordner als GPX-Datei.
    - *Punkte und Medien* — Teilen Sie die Favoritenpunkte und angehängte Medien als OSF-Archiv.


### Automatische Favoritensicherung {#automatic-favorites-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Gehen Sie zu: *Android → data → net.osmand → files → backup*

![Export der Favoritensicherung Android](@site/static/img/personal/favorites_backup_export_andr.png)  ![Automatische Favoritensicherung Android](@site/static/img/personal/favorites_autobackup_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Gehen Sie zu: *Dateien → Auf meinem iPhone → OsmAnd Maps → favourites_backup*

![Automatische Favoritensicherung iOS](@site/static/img/personal/favorites_autobackup.png)  

</TabItem>

</Tabs>

OsmAnd erstellt automatisch bei jeder Bearbeitung von Favoriten eine **Sicherungsdatei** und behält insgesamt bis zu 10 Sicherungsdateien, mit höchstens 2 neuen Sicherungen pro Tag.

- **Android**: Sicherungen werden in *Android → data → net.osmand → files → backup* gespeichert. Verwenden Sie einen Dateimanager eines Drittanbieters, um darauf zuzugreifen.

- **iOS**: Dateien befinden sich in *Dateien → Auf meinem iPhone → OsmAnd Maps → favourites_backup*.

**Manueller Backup-Export**  

- Gehen Sie zu *<Translate android="true" ids="shared_string_menu,shared_string_settings,export_to_file,shared_string_resources,favorites_backup"/>*.
- Exportieren Sie die `.osf`-Datei in den lokalen Speicher, in Cloud-Dienste oder teilen Sie sie direkt.

:::caution
In den neuesten Versionen von ***Android*** ist der Zugriff auf Systemverzeichnisse eingeschränkt. Nach dem Extrahieren der Favoritendatei aus dem Archiv ist es jedoch weiterhin möglich, sie an Messenger, Cloud-Dienste usw. weiterzuleiten.  
:::


### Favoriten in GPX-Datei {#favorites-in-gpx-file}

Alle Informationen über einen Favoriten werden mit Tags gespeichert und beschrieben. Beim Erstellen eines Favoritenpunktes können Sie Ihre eigene [Beschreibung](#favorite-point) verfassen oder Informationen aus den OSM-[Sonderzieldaten (POI)](../map/point-layers-on-map.md#points-of-interest-pois) verwenden, aus denen Ihr Punkt erstellt wurde. Favoritenpunkte, POIs und Wegpunkte verwenden dieselben **Tags** zur Speicherung von Informationen und werden im **GPX-Dateiformat** gespeichert.

Wenn das [OSM-Editing-Plugin](../plugins/osm-editing.md) aktiviert ist, speichert ein aus einem OpenStreetMap-Objekt erstellter Favorit auch einen Link zu diesem Objekt im Tag `osm_url`, zum Beispiel `https://www.openstreetmap.org/node/7235345886`. Der Link bleibt in exportierten und geteilten Favoritendateien sowie in Backups erhalten.

Favoriten können auch Verweise auf angehängte Medien mithilfe standardmäßiger GPX-`<link>`-Elemente enthalten. 


```xml
<gpx version="1.1" creator="OsmAnd" xmlns="http://www.topografix.com/GPX/1/1" xmlns:osmand="https://osmand.net" xmlns:test="https://test.net" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">
    <wpt lat="37.5460870" lon="-77.4532843">
        <time>2023-06-07T12:31:35Z</time>
        <name>Test</name>
        <type>SOTM</type>
        <extensions>
            <osmand:address>Floyd Avenue (The Fan) 907, Richmond</osmand:address>
            <osmand:icon>place_town</osmand:icon>
            <osmand:background>circle</osmand:background>
            <osmand:color>#ff4e4eff</osmand:color>
            <osmand:osm_url>https://www.openstreetmap.org/node/7235345886</osmand:osm_url>
            <test:country>United States</test:country>
            <test:state>Virginia</test:state>
            <test:telephone>(804) 828-0100</test:telephone>
            <test:postcode>23284</test:postcode>
            <test:start_date>Thursday, June 8, 2023</test:start_date>
        </extensions>
    </wpt>
</gpx>
```  


## Verwandte Artikel {#related-articles}

- [Tracks verwalten](../personal/tracks/manage-tracks.md#import--export-track)
- [Suchverlauf](../search/search-history.md#export-and-share)
- [Farbpaletten-Schemata](../personal/color-palette-schemes.md)