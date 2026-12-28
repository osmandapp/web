---
source-hash: 26e431e3610f66aa4ec61a74e1ce1e920f6146542cfa39555d64c8a1855707c1
sidebar_position: 11
sidebar_label: Reisen
title: Reisen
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


## Überblick {#overview}

Reisen im Web-Planer zeigt eine Heatmap der öffentlichen GPS-Spuren, die auf OpenStreetMap hochgeladen wurden, und ermöglicht es Ihnen, jeden dahinterliegenden Track zu öffnen. Je heller die Linie, desto mehr Tracks verlaufen durch diese Stelle. Sie können die Tracks nach Aktivität und Hochladedatum filtern, die Tracks finden, die durch einen beliebigen Punkt auf der Karte verlaufen, ihre Details ansehen und sie als GPX-Dateien herunterladen.

Reisen ist kostenlos und funktioniert ohne OsmAnd-Konto. Eine Anmeldung ist nur erforderlich, um einen Track in OsmAnd Cloud zu speichern oder einen Fehler in einem Track zu melden.

![Heatmap in Reisen](@site/static/img/web/travel_heatmap.webp)


## So öffnen Sie es {#how-to-open}

Öffnen Sie *Menü → Reisen* auf [osmand.net/map](https://osmand.net/map/) oder gehen Sie direkt zu [osmand.net/map/travel](https://osmand.net/map/travel/).

Die Seitenadresse speichert die ausgewählten Aktivitäten, den Datumsbereich, die Filter, den geöffneten Track und die Kartenposition, sodass Sie einen Link zur selben Ansicht teilen können.


## Aktivität und Datum {#activity-and-date}

- **Aktivität** — die Aktivitäten, deren Tracks in der Heatmap angezeigt werden. *Alle Aktivitäten*, *Zu Fuß + Radfahren* und *Ohne Motor* wählen mit einem Klick typische Zusammenstellungen aus. Darunter befinden sich die Aktivitätsgruppen: *Fahren*, *Motorradfahren*, *Zu Fuß*, *Wintersport*, *Radfahren*, *Luftsport*, *Wassersport* und *Sonstiges*. Klappen Sie eine Gruppe auf, um einzelne Aktivitäten auszuwählen, zum Beispiel *Mountainbiken* in *Radfahren*. Gruppen und Aktivitäten ohne Tracks im aktuellen Kartenausschnitt sind ausgegraut.
- **Datum** — zwei Schieberegler legen den Zeitraum in Monaten fest, in dem die Tracks auf OpenStreetMap hochgeladen wurden. Die Heatmap wird aktualisiert, während Sie einen Schieberegler ziehen.

Wenn Sie Reisen öffnen, werden alle Aktivitäten für den gesamten Zeitraum angezeigt. Die Schaltfläche **Auf Standard zurücksetzen** oben im Panel wählt *Zu Fuß + Radfahren* für die letzten 10 Jahre aus.

![Aktivitätenliste in Reisen](@site/static/img/web/travel_activity.webp)

### Tracks in diesem Kartenausschnitt {#tracks-in-this-map-view}

Unter den Filtern zeigt das Panel, wie viele Tracks sich im aktuellen Kartenausschnitt befinden, zum Beispiel **3 245 von 5 522 Tracks hier**. Die erste Zahl zählt die Tracks der ausgewählten Aktivitäten im ausgewählten Datumsbereich. Die zweite zählt die Tracks derselben Aktivitäten für alle Daten. Die Zeile darunter listet die größten Aktivitätsgruppen auf, zum Beispiel *Fahren 2 298 · Radfahren 471*, und *+3 weitere* zeigt, wie viele andere Gruppen Tracks im Ausschnitt haben.

Klicken Sie auf diesen Block, um *Tracks in diesem Kartenausschnitt* zu öffnen: jede Aktivitätsgruppe im Ausschnitt mit einem Balken und der Anzahl der Tracks. Wählen Sie hier eine Gruppe aus oder ab, um den Aktivitätsfilter zu ändern, oder klappen Sie sie auf, um einzelne Aktivitäten zu sehen.

![Tracks in diesem Kartenausschnitt](@site/static/img/web/travel_tracks_in_view.webp)


## Erscheinungsbild {#appearance}

Die Schaltfläche **Erscheinungsbild** (Palettensymbol) oben im Panel öffnet die Einstellungen der Heatmap. Sie werden in Ihrem Browser gespeichert, und die Zurücksetzen-Schaltfläche im Panel Erscheinungsbild setzt sie auf die Standardwerte zurück.

- **Algorithmus** — *Weich* zeichnet weiche Linien, *Scharfe dünne Linien (niedriger Zoom)* hält die Linien scharf, wenn die Karte herausgezoomt ist, *Rohzellen* zeigt das Raster der Kartenzellen, aus denen die Heatmap aufgebaut ist.
- **Farben** — die Farbpalette der Heatmap: *Turbo* (Standard), *Kräftig (helle Karte)*, *Heiß (dunkle Karte)* und *Blau (dunkle Karte)*.
- **Skala** — *Ausgeglichen* verteilt die Farben gleichmäßig über die Tracks im Ausschnitt, sodass Stellen mit 1, 2 und 3 Tracks unterschiedliche Farben erhalten. *Logarithmisch* verwendet eine logarithmische Skala.
- **Graue Karte** — zeigt eine graue Basiskarte unter der Heatmap.
- **Breite** und **Leuchten** — die Breite und das Leuchten der Linien. Nicht verfügbar für *Rohzellen*.
- **Deckkraft** — die Deckkraft der Heatmap.
- **Min. Tracks pro Zelle** — die Mindestanzahl an Tracks, die erforderlich ist, um eine Stelle in der Heatmap zu zeichnen. Mit *1* wird jeder Track angezeigt. Höhere Werte lassen nur die Routen übrig, die von vielen Menschen genutzt werden.

![Erscheinungsbild in Reisen](@site/static/img/web/travel_appearance.webp)


## Tracks auf der Karte finden {#find-tracks-on-the-map}

Klicken Sie an eine beliebige Stelle der Karte, um die Tracks zu sehen, die dort verlaufen. An diesem Punkt erscheint ein Suchkreis, und das Panel listet die Tracks auf, die ihn kreuzen, zum Beispiel *16 Tracks (Radius 443 m)*. Die gefundenen Tracks werden in den Farben ihrer Aktivitäten auf der Karte gezeichnet.

- **Den Kreis verschieben** — ziehen Sie ihn über die Karte.
- **Den Radius ändern** — ziehen Sie den Griff am Rand des Kreises. Ein Tooltip zeigt den Radius an, von 10 m bis 50 km. Wenn Sie den Griff loslassen, wird die Liste aktualisiert.
- **Den Punkt entfernen** — klicken Sie auf **✕** in der Kopfzeile der Liste.

Jeder Track in der Liste zeigt seinen Namen, die Distanz, die Durchschnittsgeschwindigkeit, die Anzahl der Punkte, die Aktivität, das Datum des Hochladens auf OpenStreetMap und einen Link zu seiner OSM-ID. Die Sortierschaltfläche in der Kopfzeile der Liste ordnet die Tracks nach Name, Distanz, Datum oder Dauer. Standardmäßig werden die neuesten Tracks zuerst angezeigt.

Wenn zu viele Tracks durch den Kreis verlaufen, fordert das Panel Sie auf, hineinzuzoomen und erneut zu klicken oder weniger Aktivitäten oder Monate auszuwählen. Bei einem großen Radius werden nur die nächstgelegenen Tracks aufgelistet.

![Suchkreis und Track-Liste in Reisen](@site/static/img/web/travel_search.webp)

### Filter {#filters}

**Hinweis:** Die Schaltfläche **Filter** (Zahnradsymbol) wird verfügbar, nachdem Sie auf einen Punkt auf der Karte geklickt haben. Ein Punkt auf der Schaltfläche bedeutet, dass einige Filter vom Standard abweichen.

Die Filter gelten für die Tracks, die rund um den Punkt gefunden wurden:

- **Radius** — *Automatisch (nach Zoom)* oder ein fester Radius von 100 m bis 50 km.
- **Tag-Filter** — nur Tracks mit den von Ihnen eingegebenen Tags anzeigen. *Entspricht einem beliebigen Tag* behält Tracks mit mindestens einem der Tags, *Enthält alle Tags* behält Tracks mit allen Tags.
- **Erweiterte Filter** — Bereiche für *Distanz*, *Max. Abstand zwischen Punkten*, *Geschwindigkeit*, *Max. Geschwindigkeit*, *Zeitspanne* und *Wegpunkte*. Die Grenzen der Schieberegler richten sich nach den Tracks, die rund um den Punkt gefunden wurden.
- **Start- und Zielsymbole anzeigen** — markiert Start und Ziel der gefundenen Tracks auf der Karte.

Die Zurücksetzen-Schaltfläche im Filter-Panel setzt die Filter auf die Standardwerte zurück.

![Filter in Reisen](@site/static/img/web/travel_filters.webp)


## Track-Details {#track-details}

Wählen Sie einen Track in der Liste aus, um ihn zu öffnen. Der Track wird auf der Karte angezeigt, und das Panel zeigt seine Informationen in den Tabs *Übersicht* und *Punkte* an:

- Punkte, Distanz, Zeit, Geschwindigkeit (min/durchschn./max), Zeit in Bewegung, Bergauf/bergab und Höhe (min/durchschn./max).
- Ein Diagramm für Höhe, Geschwindigkeit und Steigung.
- Beschreibung, Aktivität, OSM-ID (ein Link zum Track auf OpenStreetMap) und das Datum, an dem er hinzugefügt wurde.

Schaltflächen oben in der Track-Karte:

- **Herunterladen** — lädt die originale GPX-Datei herunter.
- **In Cloud speichern** — speichert den Track in Ihrer [OsmAnd Cloud](../personal/osmand-cloud.md). Verfügbar nach der Anmeldung.

![Track-Details in Reisen](@site/static/img/web/travel_track_details.webp)


## Einen Fehler melden {#report-a-mistake}

**Hinweis:** Um Feedback zu senden, melden Sie sich bei Ihrem OsmAnd-Konto an. Feedback anderer Benutzer ist ohne Anmeldung sichtbar.

Unten in der Track-Karte zeigt der Abschnitt **Fehler bemerkt?** das bereits für diesen Track gesendete Feedback. So fügen Sie Ihres hinzu:

1. Wählen Sie unter **Was stimmt nicht?** die Option *Track ist korrekt*, *Falsche Aktivität*, *Schlechte GPS-Aufzeichnung*, *Linie weicht von der echten Route ab*, *Gezeichnet oder geplant, nicht aufgezeichnet* oder *Kein echter Track*.
2. Wählen Sie optional die **Tatsächliche Aktivität** und fügen Sie einen **Kommentar** hinzu.
3. Klicken Sie auf **Hinzufügen**.

Nach dem Senden können Sie Ihr Feedback mit **Aktualisieren** ändern oder mit **Mein Feedback löschen** entfernen. Feedback hilft dabei, die Zuordnung der Tracks zu Aktivitäten zu verbessern.

![Einen Fehler in Reisen melden](@site/static/img/web/travel_feedback.webp)


## Track-Quellen {#track-sources}

Reisen zeigt nur öffentliche GPS-Spuren von OpenStreetMap. In OsmAnd aufgezeichnete Tracks werden nicht automatisch hinzugefügt. Um Ihren Track hinzuzufügen, laden Sie ihn aus der App auf OpenStreetMap hoch ([GPS-Track hochladen](../plugins/osm-editing.md#upload-gps-track)). Das Panel verlinkt außerdem auf die GPS-Spuren-Seite von OpenStreetMap und auf diese Anleitung (*GPS-Spuren von OpenStreetMap · So laden Sie Spuren hoch*).


## Verwandte Artikel {#related-articles}

- [Einführung in den Web-Planer](./web-overview.md)
- [Tracks](./web-tracks.md)
- [OpenStreetMap-Bearbeitung](../plugins/osm-editing.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)