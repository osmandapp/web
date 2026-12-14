---
title: OsmAnd Heatmap — wo Menschen wirklich fahren, wandern und unterwegs sind
---

import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';

![Logo](@site/static/img/promo/logo_osmand_black.png)

# OsmAnd Heatmap: Millionen echter GPS-Tracks entdecken

**OsmAnd Heatmap** zeigt, wo sich Menschen tatsächlich bewegen — zu Fuß, mit dem Rad, mit dem Auto und mehr. Sie basiert auf den **[öffentlichen GPS-Tracks von OpenStreetMap](https://www.openstreetmap.org/traces)**: Jeder Track, den OSM-Mitwirkende hochgeladen haben, wird pro Kartenzelle nach Aktivität und Upload-Monat gezählt und als Heatmap gezeichnet. Je heller die Linie, desto mehr Tracks führen durch diese Stelle.

Sie basiert vollständig auf offenen Daten — und zeigt Ihnen jeden einzelnen Track hinter dem Bild.

Die Heatmap ist Teil von **[OsmAnd Web](https://osmand.net/docs/user/web/)**: Öffnen Sie [osmand.net/map/travel](https://osmand.net/map/travel/) oder wählen Sie **Menu → [Travel](https://osmand.net/docs/user/web/)** auf [osmand.net/map](https://osmand.net/map/). Sie ist kostenlos und funktioniert ohne Konto.

Am Ende dieses Artikels finden Sie eine kurze Umfrage. Ihr Feedback bestimmt, wie es weitergeht.

![OsmAnd Heatmap rund um Krakau](@site/static/img/promo/heatmap/overview.webp)

:::note Was steckt drin
Mehr als **8,3 Millionen** OSM-GPX-Tracks sind indexiert. Rund **6,7 Millionen** davon werden auf der Karte angezeigt; der Rest sind sehr kurze, lückenhafte oder unlesbare Tracks. Die Tracks sind nach Aktivität gruppiert: Auto, Radfahren (Rennrad, MTB, Gravel, E-Bike …), zu Fuß (Wandern, Laufen, Spazieren …), Motorrad, Wintersport, Wassersport, Luftsport und weitere.
:::

_________________

## Die Oberfläche

Das Panel **Travel** links enthält die wichtigsten Filter, die Karte füllt den Rest des Bildschirms. Jede Änderung greift sofort, und Kartenposition sowie Filter werden in der URL der Seite gespeichert.

### Aktivität und Datum

- **Activity** — die Schnellauswahlen **All activities**, **Foot + cycling** und **No motor** schalten typische Kombinationen mit einem Klick um. Darunter hat jede Aktivitätsgruppe ein Kontrollkästchen; klappen Sie eine Gruppe auf, um einzelne Aktivitäten zu wählen — zum Beispiel nur *Mountain biking* innerhalb von *Cycling*. Gruppen ohne Tracks im aktuellen Kartenausschnitt sind ausgegraut.
- **Date** — zwei Schieberegler begrenzen den OSM-Upload-Monat: Nur Tracks, die in diesem Zeitraum zu OpenStreetMap hochgeladen wurden, werden gezeichnet.

Standardmäßig zeigt die Heatmap **Foot + cycling** für die **letzten 10 Jahre**.

![Aktivitäten](@site/static/img/promo/heatmap/activities.webp)

### Tracks in diesem Kartenausschnitt

Unter den Filtern zeigt eine Zeile wie **781 of 1,507 tracks here**, wie viele Tracks im aktuellen Kartenausschnitt im gewählten Zeitraum zu Ihren Aktivitäten passen — von allen Tracks dieser Aktivitäten. Die zweite Zeile zeigt die größten Gruppen, zum Beispiel *Cycling 439 · Foot 342*. Tippen Sie darauf, um jede Aktivität des Kartenausschnitts mit Balken und Anzahl zu sehen und den Aktivitätsfilter direkt dort zu ändern.

### Appearance

Die Paletten-Schaltfläche oben im Panel öffnet das Aussehen der Heatmap.

![Appearance](@site/static/img/promo/heatmap/appearance.webp)

- **Algorithm** — *Smooth* zeichnet weiche Bänder, *Sharp thin lines* hält die Linien bei kleinem Zoom scharf, *Raw cells* zeigt das zugrunde liegende Raster.
- **Colors** — vier Paletten: *Turbo* (Standard), *Vivid* für die helle Karte, *Hot* und *Blue* für die dunkle Karte.
- **Scale** — *Equalized* verteilt die Farben gleichmäßig über die sichtbaren Tracks (1, 2 und 3 Tracks bekommen so unterschiedliche Farben), *Logarithmic* ist die klassische logarithmische Skala.
- **Grey map** — eine ruhige graue Grundkarte unter der Heat-Ebene.
- **Width**, **Glow** und **Opacity** der Linien.
- **Min tracks per cell** — die Mindestzahl an Tracks, damit eine Linie gezeichnet wird. Bei **1** ist jeder einzelne Track sichtbar; bei **5** erscheinen nur Stellen, an denen sich mindestens fünf Tracks überlagern — die beliebten Routen treten hervor, das Rauschen verschwindet.

Die Einstellungen für das Aussehen bleiben in Ihrem Browser gespeichert.

<a id="color-palettes"></a>**Farbpaletten.** Dieselben Straßen von Krakau in allen vier Paletten: *Turbo* und *Vivid* auf der normalen Karte (oben), *Hot* und *Blue* mit eingeschalteter **Grey map** (unten).

<table class="blogimage">
  <tr>
    <td><img src={require('@site/static/img/promo/heatmap/palette-turbo.webp').default} alt="Palette Turbo"/></td>
    <td><img src={require('@site/static/img/promo/heatmap/palette-vivid.webp').default} alt="Palette Vivid"/></td>
  </tr>
  <tr>
    <td><img src={require('@site/static/img/promo/heatmap/palette-hot.webp').default} alt="Palette Hot auf der grauen Karte"/></td>
    <td><img src={require('@site/static/img/promo/heatmap/palette-blue.webp').default} alt="Palette Blue auf der grauen Karte"/></td>
  </tr>
</table>

### Tracks unter dem Klick

Die Heatmap ist nicht nur ein Bild — Sie kommen an die Tracks dahinter. **Klicken Sie irgendwo auf die Karte**: Ein Suchkreis erscheint, und das Panel listet die Tracks, die durch ihn verlaufen, mit Name, Länge, Durchschnittsgeschwindigkeit, Aktivität und Upload-Datum. Der Radius richtet sich nach der Zoomstufe; ziehen Sie den Kreis, um ihn zu verschieben, oder entfernen Sie den Punkt mit **✕**. Die Sortier-Schaltfläche ordnet die Liste, zum Beispiel nach Datum.

**Den Kreis direkt auf der Karte vergrößern.** Ziehen Sie den kleinen Griff an seinem Rand: Ein Tooltip zeigt den neuen Radius, von 10 m bis 50 km. Sobald Sie loslassen, wird die Liste mit allen Tracks aktualisiert, die den Kreis berühren — egal ob sie ganz oder nur teilweise darin liegen. So wählen Sie genau den Bereich, dessen Tracks Sie sehen möchten.

![Suchkreis vergrößern](@site/static/img/promo/heatmap/search-radius.gif)

Sobald ein Punkt gewählt ist, öffnet die Zahnrad-Schaltfläche die **Filters**:

![Filter](@site/static/img/promo/heatmap/filters.webp)

- **Radius** — *Auto (by zoom)* oder ein fester Radius von 100 m bis 50 km.
- **Tag filters** — nur Tracks mit den eingegebenen Tags behalten (einem davon oder allen).
- **Advanced filters** — Distanz, maximaler Abstand zwischen Punkten, Durchschnitts- und Höchstgeschwindigkeit.

### Track-Details und Feedback

Wählen Sie einen Track in der Liste, um seine Karte zu öffnen: Der Track wird auf der Karte gezeichnet, und das Panel zeigt Distanz, Zeit, Geschwindigkeit, Höhenprofil, Beschreibung, Aktivität, OSM-ID (ein Link zum Original-OSM-Trace), Tags und Upload-Datum. **Download** liefert die Original-GPX-Datei von OpenStreetMap mit Zeit und Höhe; **Save to OsmAnd Cloud** speichert sie in Ihrem Konto.

Unten auf der Karte zeigt **Noticed a mistake?**, was andere über den Track gesagt haben. Angemeldete Nutzer können eigenes Feedback senden — so helfen Sie, die Daten zu bereinigen (siehe das Beispiel unten).

_________________

## Beispiel: Mountainbike-Trails in Oberösterreich

Suchen wir die MTB-Routen rund um Kallham, Österreich (48,34° N, 13,66° O), die in den letzten fünf Jahren gefahren wurden.

**1. Aktivität wählen.** Öffnen Sie die Liste **Activity** und haken Sie nur **Mountain biking** innerhalb von **Cycling** an.

**2. Zeitraum setzen.** Schieben Sie den linken Datumsregler auf Dez. 2021 — ältere Tracks brauchen wir nicht.

**3. Dichte setzen.** Stellen Sie in **Appearance** den Wert **Min tracks per cell** auf **3**: Es bleiben nur Trails, die mindestens drei Personen gefahren sind.

Oder öffnen Sie einfach [diesen Link](https://osmand.net/map/travel/?activity=mountain_biking&dateFrom=2021-12&dateTo=2026-12#13/48.3388/13.6612) — er enthält bereits Aktivität, Zeitraum und Kartenposition (die Dichte-Einstellung bleibt in Ihrem Browser gespeichert, setzen Sie sie also einmal in Appearance).

Die Karte zeigt jetzt das Netz der Trails, die Mountainbiker wirklich nutzen:

![MTB-Heatmap bei Kallham](@site/static/img/promo/heatmap/example-filter-map.webp)

**4. Einen Trail anklicken.** Klicken Sie auf eine der hellen Linien. Der Kreis erscheint auf der Karte, die durch ihn verlaufenden Tracks werden gezeichnet, und das Panel listet sie auf:

![Tracks unter dem Klick](@site/static/img/promo/heatmap/example-tracks-list.webp)

**5. Einen Track auswählen.** Klicken Sie auf einen Eintrag in der Liste: Der Track wird auf der Karte angezeigt und seine Karte öffnet sich. **Download** liefert die Original-GPX-Datei.

![Ausgewählter Track](@site/static/img/promo/heatmap/example-track-selected.webp)

**6. Feedback geben.** Scrollen Sie in der Karte nach unten zu **Noticed a mistake?**.

<table class="blogimage">
  <tr>
    <td><img src={require('@site/static/img/promo/heatmap/review.webp').default} alt="Noticed a mistake?"/></td>
    <td><img src={require('@site/static/img/promo/heatmap/review-verdicts.webp').default} alt="What's wrong?"/></td>
  </tr>
</table>

Melden Sie sich mit Ihrem **OsmAnd-Konto** (dem, das Sie für OsmAnd Cloud verwenden) unter [osmand.net/map/account](https://osmand.net/map/account/) an und wählen Sie dann unter **What's wrong?** aus — *Track is correct*, *Wrong activity*, *Poor GPS recording*, *Line is off the real route*, *Drawn or planned, not recorded* oder *Not a real track* —, wählen Sie optional die **Actual activity**, fügen Sie einen Kommentar hinzu und klicken Sie auf **Add**.

Ihr Feedback wird gespeichert und für alle unter dem Track angezeigt. Es hilft uns, die Aktivitätserkennung zu verbessern und die Daten zu bereinigen.

_________________

## Tipps

- Die URL merkt sich Kartenposition, Aktivitäten und Zeitraum — so können Sie einen Link zu jedem Ort mit Ihren Filtern teilen.
- Für den klassischen Heatmap-Look nutzen Sie die *Grey map* mit der Palette *Hot* oder *Blue*.
- Auf einer stark befahrenen Straße können Hunderte Tracks durch den Kreis verlaufen — zoomen Sie hinein, wählen Sie einen kleineren Radius oder schränken Sie Aktivitäten und Zeitraum ein.
- Die Schaltfläche **Reset to default** oben im Panel stellt Foot + cycling und die letzten 10 Jahre wieder her.

## Eigene Tracks hinzufügen

Die Heatmap basiert ausschließlich auf den öffentlichen GPS-Tracks von [OpenStreetMap](https://www.openstreetmap.org/traces). In OsmAnd aufgezeichnete Tracks landen nicht automatisch darin: Wenn Sie Ihre Touren und Wanderungen auf der Heatmap sehen möchten, laden Sie sie zu OpenStreetMap hoch. Dafür brauchen Sie ein kostenloses [OpenStreetMap-Konto](https://www.openstreetmap.org/user/new).

**Aus OsmAnd** (Android und iOS):

1. Aktivieren Sie das Plugin **OpenStreetMap editing**: *Menu → Plugins*. Siehe [wie man ein Plugin aktiviert](https://osmand.net/docs/user/plugins/#enable--disable).
2. Tippen Sie in den Plugin-Einstellungen auf **Login to OpenStreetMap** und melden Sie sich mit Ihrem OSM-Konto an. Siehe [Authorization](https://osmand.net/docs/user/plugins/osm-editing#authorization).
3. Öffnen Sie einen aufgezeichneten Track unter *Menu → My Places → Tracks* und wählen Sie **Upload to OpenStreetMap**: Unter Android finden Sie den Befehl im Tab *Options* des Track-Menüs, unter iOS im Tab *Actions*. Um mehrere Tracks auf einmal hochzuladen, markieren Sie sie in der Trackliste und verwenden Sie denselben Befehl.
4. Fügen Sie bei Bedarf eine Beschreibung und Tags hinzu und stellen Sie die Sichtbarkeit auf **Identifiable**, damit der Track öffentlich ist.

Alle Einstellungen werden unter [Upload GPS track](https://osmand.net/docs/user/plugins/osm-editing#upload-gps-track) erklärt.

:::tip Warum über OsmAnd hochladen
Sie müssen die Aktivität nicht von Hand eintragen. OsmAnd setzt sie automatisch nach dem Profil, mit dem Sie aufgezeichnet haben — Radfahren, Wandern, Autofahren usw. — und sendet sie als Tag an OpenStreetMap. Die Heatmap verwendet dieselbe Aktivitätsliste wie OsmAnd, sodass Ihr Track in der richtigen Gruppe landet. Stimmt die Aktivität nicht, lässt sie sich vor dem Hochladen leicht ändern: im Track-Menü ([Track activity type](https://osmand.net/docs/user/map/tracks/track-context-menu#track-activity-type)) oder für viele Tracks auf einmal unter *My Places → Tracks* ([Auswahlmodus](https://osmand.net/docs/user/personal/tracks/manage-tracks#selection-mode)). Auf der Website tragen Sie die Aktivitäts-Tags selbst ein.
:::

**Über die OpenStreetMap-Website:** Melden Sie sich auf [openstreetmap.org](https://www.openstreetmap.org/) an, öffnen Sie [Upload a trace](https://www.openstreetmap.org/traces/new), wählen Sie Ihre GPX-Datei, fügen Sie eine Beschreibung und Tags mit der Aktivität hinzu (zum Beispiel *hiking* oder *mtb*), stellen Sie die Sichtbarkeit auf **Identifiable** und klicken Sie auf **Upload**.

Ein neuer Track erscheint innerhalb von etwa einer Stunde in den [OSM-GPS-Tracks](https://www.openstreetmap.org/traces) und nach der nächsten Datenaktualisierung auf der Heatmap.

## Sagen Sie uns Ihre Meinung

Ihr Feedback entscheidet, wie es mit der Heatmap weitergeht.

- **2-Minuten-Umfrage** — wie Sie sie nutzen und was fehlt: [Heatmap-Feedback-Formular](https://docs.google.com/forms/d/e/1FAIpQLSc7SG6TiDbg5QYWRDCLht1Ydbw19sZ89Ajx3nOpWD2Cc7tEJA/viewform)
- **Tracks bewerten** — klicken Sie auf einen Ihnen bekannten Trail, öffnen Sie einen Track und sagen Sie uns, wenn etwas nicht stimmt. Das dauert nur Sekunden und verbessert die Daten direkt (melden Sie sich zuerst mit Ihrem OsmAnd-Konto an).

_________________

<LinksSocial/>
<LinksTelegram/>
