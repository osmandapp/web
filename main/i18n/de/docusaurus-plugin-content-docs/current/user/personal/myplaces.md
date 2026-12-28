---
source-hash: d133c22a33fd4d63a08daa811ecf1bf62fb966db490fca41322c51c064862c8f
sidebar_position: 6
title:  Meine Orte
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

**Meine Orte** ist die zentrale Anlaufstelle in der OsmAnd-App zur Verwaltung und Anpassung aller persönlichen Daten. In diesem Bereich können Sie [Favoritenpunkte](#favorites) organisieren, die als wichtig oder häufig besucht markiert sind. Der Tab [Tracks](#tracks) ermöglicht es Ihnen, GPX-Dateien anzuzeigen, zu importieren, aufzuzeichnen und zu erstellen, um eine detaillierte Historie Ihrer Routen und Reisen zu führen. Sie können auch Ihre [OpenStreetMap-Bearbeitungen](#openstreetmap-edits) verwalten, was es einfach macht, zu Kartenverbesserungen und -aktualisierungen beizutragen. Unter Android sammelt der Tab [Medien](#media) alle Ihre Fotos, Videos und Audionotizen an einem Ort, einschließlich auf der Karte aufgezeichneter Medien und an Favoriten angehängter Dateien. Auf iOS bietet Meine Orte außerdem Zugriff auf gespeicherte [Reiseführer](#travel-guides), mit denen Sie gespeicherte Reiseinhalte organisieren und schnell öffnen können.

## Meine Orte Menü {#my-places-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,shared_string_my_places"/>*  

![Meine Orte Android](@site/static/img/personal/my_places_android_new.png) ![Menü Meine Orte Android](@site/static/img/personal/my_places_menu_android_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Gehen Sie zu: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places"/>*  

![Meine Orte iOS](@site/static/img/personal/my_places_ios_2.png)  ![Menü Meine Orte iOS](@site/static/img/personal/my_places_menu_ios.webp)

</TabItem>

</Tabs>

Meine Orte ist nach Kategorien organisiert. Wählen Sie einen Tab aus, um die entsprechenden Daten zu verwalten.

**Hinweis:** Alle im Menü *Meine Orte* gespeicherten Daten können über Anwendungen auf Ihrem Gerät in einem speziellen `.osf`-Format verschoben werden. Dieser Prozess vereinfacht das Speichern und Übertragen von Daten zwischen Geräten und ermöglicht es Ihnen, sie mit anderen OsmAnd-Nutzern zu teilen. 

### Favoriten {#favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Favoritenmenü Android](@site/static/img/personal/favorites_menu_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Gehen Sie zu: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Favoritenmenü iOS](@site/static/img/personal/favorites_menu_tab_ios.webp)

</TabItem>

</Tabs>

**Favoriten** ermöglichen es Ihnen, wichtige oder häufig besuchte Orte mit einem Lesezeichen zu versehen. Diese Favoritenpunkte sind in Ordnern organisiert und können mit verschiedenen Farben, Formen und Symbolen angepasst werden. Sie können schnell zu jedem Favoritenort über das Menü **Meine Orte** navigieren, ohne wiederholt danach suchen zu müssen.

Detailliertere Anweisungen finden Sie im Artikel [Favoriten](../personal/favorites.md).

### Tracks {#tracks}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_files"/>*

![Meine Orte mit Tracks in Android](@site/static/img/personal/tracks/view_all_tracks_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Gehen Sie zu: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_tracks"/>*

![Meine Orte mit Tracks in iOS](@site/static/img/personal/tracks/my_places_tracks_menu_ios.webp)

</TabItem>

</Tabs>

**Tracks** bieten leistungsstarke Werkzeuge zum Aufzeichnen, Erstellen und Verwalten von Routen in OsmAnd. Sie können für die [Navigation](../navigation/setup/gpx-navigation.md), die [Aufzeichnung von Fahrten](../plugins/trip-recording.md) oder die [Integration](../personal/tracks/manage-tracks.md#import) externer GPX-Dateien verwendet werden.

Eine umfassende Anleitung finden Sie im Artikel [Tracks verwalten](../personal/tracks/manage-tracks.md).

### OpenStreetMap-Bearbeitungen {#openstreetmap-edits}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Teilen](@site/static/img/plugins/osm-editing/my_places_osm.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Teilen](@site/static/img/plugins/osm-editing/my_places_osm_ios.webp)

</TabItem>

</Tabs>

Die Funktion **OpenStreetMap-Bearbeitungen** von OsmAnd ermöglicht es Ihnen, zur globalen Kartierungs-Community beizutragen, indem Sie Kartendaten hinzufügen, ändern oder kommentieren.

Schritt-für-Schritt-Anleitungen finden Sie im Artikel zum [OSM-Bearbeitungs-Plugin](../plugins/osm-editing.md).

### Medien {#media}

<InfoAndroidOnly />

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_media"/>*

![Meine Orte Tab Medien](@site/static/img/personal/my_places_media_android.webp)

Der Tab **Medien** zeigt alle Fotos, Videos und Audionotizen in OsmAnd an: mit dem [Medien-Plugin](../plugins/audio-video-notes.md) auf der Karte aufgezeichnete Notizen, an [Favoriten](../personal/favorites.md#media) angehängte Dateien und Medien, die an Wegpunkte der auf der Karte angezeigten Tracks angehängt sind.

**Sortierung und Ansicht.** Mit den Chips über der Liste ändern Sie die Darstellung der Medien:

- **Sortierung** — <Translate android="true" ids="gallery_sort_nearest"/>, <Translate android="true" ids="gallery_sort_last_modified"/>, <Translate android="true" ids="gallery_sort_name_a_z"/>, <Translate android="true" ids="gallery_sort_name_z_a"/>, <Translate android="true" ids="gallery_sort_newest_first"/>, <Translate android="true" ids="gallery_sort_oldest_first"/>, <Translate android="true" ids="gallery_sort_size_large_small"/>, <Translate android="true" ids="gallery_sort_size_small_large"/>, <Translate android="true" ids="gallery_sort_duration_long_short"/>, <Translate android="true" ids="gallery_sort_duration_short_long"/>.
- **<Translate android="true" ids="shared_string_grid"/>** — Wechselt zwischen Listen- und Rasteransicht.
- **<Translate android="true" ids="shared_string_group"/>** — Gruppiert die Medien nach Typ: <Translate android="true" ids="shared_string_photo"/>, <Translate android="true" ids="shared_string_video"/> und <Translate android="true" ids="shared_string_audio"/>.

Jedes Listenelement zeigt eine Vorschau, den Dateinamen sowie Datum, Größe und Dauer. Die Reihenfolge dieser Angaben folgt der ausgewählten Sortierung. Die Dauer wird nur für Audio und Video angezeigt. Wenn das Medium an einen Favoriten oder einen Track angehängt ist, wird dessen Name in der dritten Zeile angezeigt. Unter der Liste zeigt eine Zusammenfassung die Anzahl der Fotos, Videos und Audionotizen sowie deren Gesamtgröße.

**Menü eines Elements.** Tippen Sie neben einem Medienelement auf **⋮**, um sein Menü zu öffnen:

- **<Translate android="true" ids="shared_string_view"/>** — Öffnet das Medium in einer Vollbildansicht. Audio wird abgespielt.
- **<Translate android="true" ids="shared_string_show_on_map"/>** — Zentriert die Karte auf den Standort des Mediums. Nur für Medien mit Koordinaten verfügbar.
- **<Translate android="true" ids="shared_string_details"/>** — Öffnet die [Details](#media) des Mediums.
- **<Translate android="true" ids="shared_string_rename"/>** — Ändert den Dateinamen. Bei in OsmAnd aufgenommenen Medien wird der neue Name vor dem generierten Teil eingefügt, sodass die Datei ihr Datum, ihre Uhrzeit und ihren Standort behält, zum Beispiel `Beach Photo_2026-10-06_13-19-50_0jfaIJpQ--.jpg`. Siehe das [Muster der Dateibenennung](../personal/favorites.md#media).
- **<Translate android="true" ids="attach_to_favorite"/>** — Öffnet die Liste der Favoriten, an die das Medium angehängt werden kann.
- **<Translate android="true" ids="shared_string_share"/>** — Öffnet das Teilen-Menü des Systems mit der Datei.
- **<Translate android="true" ids="shared_string_delete"/>** — Löscht die Datei dauerhaft vom Gerät und entfernt sie aus allen Favoriten, an die sie angehängt ist.

**Details.** Der Bildschirm <Translate android="true" ids="shared_string_details"/> zeigt eine Vorschau des Mediums und die folgenden Abschnitte:

- **<Translate android="true" ids="shared_string_file"/>** — Name, Format, Erstellungsdatum und -uhrzeit, Größe, Auflösung (Fotos und Videos), Dauer (Audio und Video) und Standort im ausgewählten Koordinatenformat. Tippen Sie auf das Standortsymbol, um den Standort auf der Karte zu öffnen.
- **<Translate android="true" ids="shared_string_attached_to"/>** — Favoriten, an die das Medium angehängt ist. Tippen Sie neben einem Favoriten auf **⋮** und wählen Sie *<Translate android="true" ids="shared_string_detach"/>*, um das Medium von diesem Favoriten zu entfernen, oder *<Translate android="true" ids="shared_string_show"/>*, um das Kontextmenü des Favoriten zu öffnen.

Weitere Informationen finden Sie auf der Seite des [Medien-Plugins](../plugins/audio-video-notes.md).

### Reiseführer (iOS) {#travel-guides}

Gehen Sie zu: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_travel_guides"/>*

![Reiseführer iOS](@site/static/img/plan-route/travel_guides_ios.webp)

Der Abschnitt **Reisen** enthält gespeicherte Reiseführer und Artikel, die für den Offline-Zugriff gespeichert wurden. Sie können Ihre gespeicherten Reiseinhalte über Meine Orte schnell öffnen, organisieren und verwalten. Der Abschnitt Reisen wird nur angezeigt, wenn mehr als ein Reiseführer gespeichert wurde.

Detaillierte Informationen finden Sie im Artikel [Reiseführer](../plan-route/travel-guides.md).

## Verwandte Artikel {#related-articles}

- [Tracks verwalten](../personal/tracks/manage-tracks.md#import--export-track)
- [Favoriten](../personal/favorites.md)
- [OpenStreetMap-Bearbeitung](../plugins/osm-editing.md)
- [Medien](../plugins/audio-video-notes.md)
- [Reiseführer](../plan-route/travel-guides.md)
- [Suchverlauf](../search/search-history.md#export-and-share)
- [Farbpaletten-Schemata](../personal/color-palette-schemes.md)