---
source-hash: 0bc5d1b764cab40892d234cdb526a78904f75c7073c9a61d6b8a905043b2f4c1
sidebar_position: 3
title:  Astronomie
unlistead: true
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

:::tip Kauf
Das Astronomy-Plugin ist eine [bezahlte Funktion](../purchases/index.md).  
:::

Das Astronomy-Plugin zeigt eine Himmelsüberlagerung mit Sternen, Sternbildern, der Sonne, dem Mond und Planeten direkt auf der Karte an. Es verwendet einen Offline-Himmelskatalog, um die aktuellen und zukünftigen Positionen von Himmelskörpern zu berechnen und anzuzeigen. Das Plugin ermöglicht es den Nutzern auch, den Nachthimmel zu erkunden, Objekte zu identifizieren und Beobachtungen zu planen, indem sie die Bahnen der Objekte am Himmel betrachten.

Das Plugin funktioniert vollständig offline mit integrierten Sternkatalogen und ermöglicht die Himmelserkundung sogar ohne Internetverbindung.


## Erforderliche Einrichtungsparameter {#required-setup-parameters}
  
Die folgenden Einstellungen sind erforderlich, um die Astronomy-Überlagerung anzuzeigen:

1. Aktivieren Sie das [**Astronomy**-Plugin](../plugins/index.md#enable--disable) im Abschnitt *Plugins* des *Hauptmenüs*
2. Verwenden Sie **Menü → Sternenkarte**, um den dedizierten Bildschirm mit Sternenhimmel, Einstellungen und Zeitsteuerungen zu öffnen.
3. Wählen Sie **Zeit und Datum** mit den Steuerelementen auf dem Sternenkarten-Bildschirm aus.
4. Passen Sie an, was auf der Sternenkarte angezeigt wird, mit [**Ansicht konfigurieren**](#configure-view) — zum Beispiel, schalten Sie sichtbare Objekte und Rendering-Hilfen um.
5. Tippen Sie auf die Schaltfläche **Schließen (X)** oben auf dem Sternenkarten-Bildschirm, um die Sternenkarte zu verlassen und zur Erdkarte zurückzukehren.

Auf Android funktioniert das Plugin mit beiden Kartenrendering-Engines, performt aber am besten im OpenGL-Modus.

## Sternenkarten-Bildschirm {#star-map-screen}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

**Zum Gehen:** *Aktiviertes Plugin → <Translate android="true" ids="shared_string_menu,star_map"/>* 

![Sternenkarten-Bildschirm](@site/static/img/plugins/starwatcher/view_new_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

**Zum Gehen:** *Aktiviertes Plugin → <Translate ios="true" ids="shared_string_menu,star_map"/>* 

![Sternenkarten-Bildschirm](@site/static/img/plugins/starwatcher/view_ios.webp)

</TabItem>

</Tabs>  

Der dedizierte **Sternenkarten-Bildschirm** zeigt eine interaktive Himmelskuppel mit Sternen, Sternbildern, Planeten, Sonnen- und Mondbahnen. Am unteren Rand des Bildschirms haben Sie Zugriff auf die folgenden Steuerelemente: 
- [**Suche**](#search) — öffnet den Suchbildschirm, auf dem Sie nach Himmelskörpern suchen und Himmelskataloge und Kategorien durchsuchen können. 
- **Zeit und Datum** — ermöglicht es Ihnen, das Datum und die Zeit zu ändern, um den Himmel zu verschiedenen Momenten in der Vergangenheit oder Zukunft zu beobachten. Dies ist nützlich für die Planung von Beobachtungen, das Verfolgen der Objektbewegung oder das Lernen, wie sich der Himmel im Laufe der Zeit verändert. Wenn Sie ein benutzerdefiniertes Datum/Zeit festlegen, zeigt der Chip das vollständige Datum und die Zeit an, und neben ihm erscheint eine Zurücksetzen-Schaltfläche, um zur aktuellen Systemzeit zurückzukehren.
- **<Translate android="true" ids="magnitude_filter"/>** — ermöglicht es Ihnen, zu begrenzen, welche Sterne basierend auf ihrer Helligkeit angezeigt werden. Verwenden Sie den Schieberegler, um den maximalen Magnitude-Wert einzustellen. Niedrigere Werte zeigen nur die hellsten Sterne, während höhere Werte schwächere Sterne und Deep-Sky-Objekte enthüllen. Dies hilft, visuelle Unordnung zu reduzieren oder zu simulieren, was mit dem bloßen Auge sichtbar ist.
- **<Translate android="true" ids="zoomIn"/> / <Translate android="true" ids="zoomOut"/>** — ändern den Maßstab der Sternenkarte stufenlos, ein Schritt pro Tippen. Die Schaltflächen werden auf Android-Tablets und auf dem Mac in einer Spalte über der Schaltfläche <Translate android="true" ids="magnitude_filter"/> angezeigt.
- [**<Translate android="true" ids="astro_configure_view"/>**](#configure-view) — öffnet Anzeigeeinstellungen, die steuern, wie Objekte, Bahnen und Referenzlinien auf der Sternenkarte angezeigt werden.

Der Bildschirm rendert die volle Himmelshemisphäre über Ihrem Standort, ausgerichtet auf die Kompassrichtung. Die Sternenkarte kann manuell durch Ziehen am Bildschirm rotiert werden. Nach einem schnellen Wischen bewegt sich der Himmel noch einen Moment weiter und wird dann allmählich langsamer. Die manuelle Rotation der Sternenkarte beeinflusst nicht die Ausrichtung der Erdkarte. Die Erdkarte folgt immer dem [Kartenorientierungsmodus](../map/interact-with-map.md#map-orientation-modes), der in Ihren Einstellungen ausgewählt ist. Tippen Sie auf Himmelskörper für Details wie Magnitude, Auf- und Untergangszeiten oder Bahnen.

Die Sternenkarte behält ihre letzte Ansicht. Wenn Sie sie erneut öffnen, auch nach einem Neustart der App, zeigt sie dieselbe Richtung und Zoomstufe wie beim Schließen.

Die Sternenkarte kann auch mit der Geräteausrichtung ausgerichtet werden, wenn der Kompassmodus aktiviert ist. In diesem Modus rotiert der Himmel entsprechend den Beschleunigungssensor- und Kompasssensoren des Geräts, was es Ihnen ermöglicht, den Himmel zu erkunden, indem Sie Ihr Telefon physisch bewegen.


## Kontextmenü {#context-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Kontextmenü](@site/static/img/plugins/starwatcher/context_menu_view.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Kontextmenü](@site/static/img/plugins/starwatcher/context_menu_view_ios.webp)

</TabItem>

</Tabs> 

Das **Kontextmenü** bietet detaillierte Informationen über Himmelskörper und Tools zur Beobachtung. Es öffnet sich, wenn Sie auf einen Himmelskörper auf der Sternenkarte tippen.

Wenn ein Objekt ausgewählt ist, wird es auf der Sternenkarte mit einem roten Kreis-Markierer hervorgehoben. Seine tägliche Bewegung wird auch durch einen Stundenkreis (00–23) visualisiert, der zeigt, wo das Objekt zu jeder Stunde des lokalen Tages am Himmel erscheinen wird und die Richtung seiner Bewegung.

Das Kontextmenü erscheint am unteren Rand des Bildschirms und enthält Objektinformationen, Schnellaktionen und Registerkarten zur Erkundung der Sichtbarkeit und des Beobachtungsplans des Objekts.

### Objektinformationen {#object-information}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Objektinformationen](@site/static/img/plugins/starwatcher/object_view_new.png) ![Objektinformationen](@site/static/img/plugins/starwatcher/object_view_2.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Objektinformationen](@site/static/img/plugins/starwatcher/object_view_ios.webp) ![Objektinformationen](@site/static/img/plugins/starwatcher/object_view_2_ios.webp)

</TabItem>

</Tabs>

Der obere Abschnitt des Kontextmenüs zeigt den Namen und die Klassifikation des Objekts. Unter dem Namen werden der Objekttyp und sein übergeordnetes Sternbild oder Gruppe angezeigt. Zum Beispiel:  
- **Beta Ursae Minoris** — Stern • Kleiner Bär
- **<Translate android="true" ids="astro_name_moon"/>** — Satellit • Erde
- **<Translate android="true" ids="astro_name_jupiter"/>** — Planet • Sonnensystem

Schnellinformationsblöcke zeigen wichtige Beobachtungsparameter an:  
- <Translate android="true" ids="astro_rise"/> – die Zeit, zu der das Objekt über dem Horizont aufgeht.
- <Translate android="true" ids="astro_set"/> – die Zeit, zu der das Objekt unter dem Horizont untergeht.
- <Translate android="true" ids="shared_string_azimuth"/> – die Richtung des Objekts relativ zum Norden (0°–360°).
- <Translate android="true" ids="altitude"/> – die Höhe des Objekts über dem Horizont.
- <Translate android="true" ids="shared_string_magnitude"/> – die Helligkeit des Objekts, wie sie von der Erde aus gesehen wird. 
- Entfernung (*nur iOS*) – die Entfernung von der Erde zum ausgewählten Himmelskörper.

Diese Werte werden dynamisch basierend auf der ausgewählten Zeit und dem Standort des Benutzers aktualisiert.

Unter den Schnellinformationsblöcken kann das Menü auch zusätzliche Informationen und Ressourcen über das Objekt enthalten:  
- <Translate android="true" ids="astro_offline_knowledge_base_title"/> – Ermöglicht es Ihnen, eine erweiterte Datenbank mit Wikipedia-Artikeln und Deep-Sky-Katalogen für die Offline-Nutzung herunterzuladen. Nach dem Herunterladen können detaillierte Informationen über Himmelskörper direkt in der App ohne Internetverbindung angezeigt werden.
- <Translate android="true" ids="read_on_wiki"/> – Öffnet den Wikipedia-Artikel des Objekts im Browser. Wenn der Artikel in weiteren Sprachen verfügbar ist, erscheint im Artikel eine Sprachschaltfläche mit dem aktuellen Sprachcode (zum Beispiel `En`). Tippen Sie darauf, um in der Liste eine andere Sprache auszuwählen.
- <Translate android="true" ids="astro_designations"/> – Zeigt alternative Namen und Katalog-Identifikatoren für das Objekt (z. B. HD, HIP, NGC). Dieser Abschnitt ist für Objekte mit Katalogeinträgen verfügbar, wie Sterne und Deep-Sky-Objekte. Wenn das Objekt keinen gängigen Namen hat, wird einer dieser Bezeichnungen als primärer Name verwendet.
- <Translate android="true" ids="online_photos"/> – Zeigt verfügbare Fotos im Zusammenhang mit dem ausgewählten Himmelskörper.

### Aktionen {#actions}

Unter den Objektinformationen bietet das Kontextmenü mehrere Aktionen zur Interaktion mit dem ausgewählten Himmelskörper:
- **<Translate android="true" ids="shared_string_save"/>** – Fügt das Objekt zu Ihrer Favoritenliste für schnellen Zugriff hinzu.
- **<Translate android="true" ids="astro_locate"/>** – Zentriert das ausgewählte Objekt auf der Sternenkarte.
- **<Translate android="true" ids="astro_direction"/>** – Zeigt die Richtung zum Objekt auf der Karte, um Ihnen bei der Orientierung während der Himmelsbeobachtung zu helfen.
- **<Translate android="true" ids="astro_path"/>** – Zeigt die tägliche Trajektorie des Objekts am Himmel, sodass Sie sehen können, wie es sich während des Tages bewegt.

### Sichtbarkeitsdiagramm {#visibility-graph}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Sichtbarkeitsdiagramm](@site/static/img/plugins/starwatcher/visibility_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Sichtbarkeitsdiagramm](@site/static/img/plugins/starwatcher/visibility_ios_new.webp)

</TabItem>

</Tabs>

Die Registerkarte **Sichtbarkeit** zeigt, wie das ausgewählte Objekt während eines 24-Stunden-Zeitraums am Himmel bewegt.

Das Diagramm zeigt die Höhe des Objekts über dem Horizont im Laufe der Zeit.

- Die horizontale Achse stellt die Zeit von 12:00 bis 12:00 am nächsten Tag dar.
- Die vertikale Achse stellt die Höhe von −30° bis +90° dar.

Die farbige Kurve zeigt die Höhe des Objekts den ganzen Tag über. Ein Pfeil nach oben im Diagramm markiert den Aufgang des Objekts, ein Pfeil nach unten seinen Untergang.

Der Hintergrund des Diagramms stellt den Zustand des Himmels dar und ändert sich je nach Position der Sonne. Dies hilft zu identifizieren, wann Beobachtungen möglich sind.

Die Farben stellen unterschiedliche Himmelbedingungen dar:  
- hellblau — Tag
- dunkleres Blau — Dämmerung
- dunkelblau / schwarz — Nacht

Die Farbe der Trajektorie des Objekts spiegelt auch seine Höhe wider:  
- gelb – hoch am Himmel (beste Sichtbarkeit)
- orange – mittlere Höhe
- rot – nahe am Horizont
- lila – unter dem Horizont (nicht sichtbar)

Ein beweglicher Indikator ermöglicht es Ihnen, die Position des Objekts zu verschiedenen Zeiten zu erkunden. Wenn der Indikator bewegt wird, werden die aktuelle Zeit, Höhe und Azimut-Werte aktualisiert. Der Azimut-Wert enthält auch die entsprechende Kompassrichtung (z. B. 354° Az (N)).

Unter dem Diagramm werden wichtige Beobachtungsereignisse angezeigt: 
- **<Translate android="true" ids="astro_rise"/>** – wenn das Objekt über dem Horizont aufgeht.
- **<Translate android="true" ids="astro_culmination"/>** – wenn das Objekt seine höchste Höhe erreicht.
- **<Translate android="true" ids="astro_set"/>** – wenn das Objekt unter dem Horizont untergeht. Wenn das Objekt nie aufgeht oder nie untergeht, werden die entsprechenden Werte ausgeblendet.

Das Diagramm öffnet sich mit dem Indikator an der aktuellen Systemzeit positioniert. Der für die Berechnungen verwendete Standort wird unter dem Diagramm angezeigt. Der Standort wird als Stadtname angezeigt. Unter iOS folgt auf den Stadtnamen die Zeitzone der angezeigten Zeiten, zum Beispiel `Canberra · Kyiv time (UTC+2)`. Alle Zeiten auf dem Reiter „Sichtbarkeit“ werden in der Zeitzone Ihres Geräts angezeigt. Wenn sich während des angezeigten Tages die Uhrzeit umstellt, werden beide UTC-Offsets angezeigt, zum Beispiel `UTC+3 → UTC+2`.

### Beobachtungsplan {#observation-schedule}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Beobachtungsplan](@site/static/img/plugins/starwatcher/schedule_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Beobachtungsplan](@site/static/img/plugins/starwatcher/schedule_ios_new.webp)

</TabItem>

</Tabs>

Die Registerkarte **Plan** zeigt die Sichtbarkeit des ausgewählten Objekts für die aktuelle Woche. Jede Zeile stellt einen Tag dar und enthält:  
- den Tag der Woche
- das Datum
- Aufgangszeit
- Untergangszeit. Wenn die Untergangszeit am nächsten Tag erfolgt, ist sie mit ⁺¹ markiert
- ein kleines Sichtbarkeitsdiagramm für diesen Tag

Das Mini-Diagramm zeigt, wann das Objekt während des Tages sichtbar ist und wie sich seine Höhe ändert. Der farbige Abschnitt der Leiste stellt den Zeitraum dar, in dem das Objekt über dem Horizont ist. Das Mini-Diagramm stellt den Zeitraum von 00:00 bis 23:59 für den ausgewählten Tag dar.

Sie können zwischen Wochen mit den Pfeilschaltflächen im Plan-Header navigieren. Die Kalender-Schaltfläche ermöglicht es Ihnen, zur aktuellen Woche zurückzukehren.

Unter iOS zeigt der Hinweis unter dem Plan die Zeitzone der angezeigten Zeiten an, zum Beispiel `Kyiv time (UTC+3)`. Alle Zeiten auf dem Reiter „Plan“ werden in der Zeitzone Ihres Geräts angezeigt. Wenn sich während der angezeigten Woche die Uhrzeit umstellt, werden beide UTC-Offsets angezeigt.

<!--
## Celestial Object Info {#celestial-object-info}

![Object info popup](@site/static/img/plugins/starwatcher/object-info_new.png)

Tap any **star, planet, constellation, or Sun/Moon** on the **Star map screen** or **map overlay** to view detailed information. Selected object  is highlighted on the Star map by a red circle marker, and its daily motion is visualized by an hour ring (00–23) showing where the object will be at each hour local time and the direction of movement.

**Displayed data:**
- **Azimuth**: Direction from North (0°-360°) where the object appears in the sky
- **Altitude**: Height above horizon (0° at horizon, 90° at zenith)
- **Magnitude**: Brightness scale (-26 for Sun to +6 for faint stars; lower = brighter)
- **Rise/Set times**: When the object rises above/sets below horizon
- **Distance** (planets): Average distance from Earth in AU/km

**Wikipedia integration**: Tap **"Wikipedia"** in the info popup to open the object's page in your browser (e.g. Sirius, Orion, Venus). Works offline for cached data, online for full articles.

**Long-press** celestial objects to **pin** them as map markers with live position updates, or **share** coordinates for group stargazing.

This feature helps identify objects in real sky, plan observations, and learn astronomy facts directly from OsmAnd.
-->

## AR-Sternensuche (Kamera-Modus) {#ar-star-finding}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![AR-Ansicht](@site/static/img/plugins/starwatcher/ar_view_android.webp)

**Zum Gehen:** *Aktiviertes Plugin → <Translate android="true" ids="shared_string_menu,star_map"/> → AR-Modus* 

</TabItem>

<TabItem value="ios" label="iOS">

![AR-Ansicht](@site/static/img/plugins/starwatcher/ar_view_ios.webp)

**Zum Gehen:** *Aktiviertes Plugin → <Translate ios="true" ids="shared_string_menu,star_map"/> → AR-Modus*

</TabItem>

</Tabs>

Die **Astronomy**-Schicht arbeitet mit der **Gerätekamera**, um **Augmented Reality (AR) Sternenbeobachtung** zu ermöglichen. Richten Sie die Kamera Ihres Handys auf den realen Nachthimmel und sehen Sie Sterne, Planeten, Sternbilder, Sonne/Mond in Echtzeit überlagert.

**So funktioniert die AR-Sternensuche:**
- **Live-Kamerablick** zeigt den realen Himmel mit transparenten astronomischen Überlagerungen, ausgerichtet auf Horizont/Kompass.
- **Kamera bewegen**, um den Himmel zu scannen — Objekte werden hervorgehoben, wenn sie in Ihrem Sichtfeld erscheinen.
- **Auf hervorgehobene Objekte tippen**, um Azimut, Höhe, Magnitude, Auf-/Untergangszeiten und Wikipedia-Link zu sehen.
- **Kompasskalibrierung** erforderlich für genaue Ausrichtung (Handy in Achterform schwenken, falls nötig).

Der AR-Modus verwendet Gerätesensoren (Gyroskop, Beschleunigungssensor und Kompass), um Himmelskörper mit dem realen Himmel auszurichten.

**Perfekt für:**
- Das Identifizieren schwacher Sterne/Planeten, die mit dem bloßen Auge unsichtbar sind.
- Das Lokalisieren von Sternbildern durch Bewegen des Handys über den Himmel.
- Echtzeit-Himmelsnavigation während Wanderungen oder Camping.


## Ansicht konfigurieren {#configure-view}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ansicht konfigurieren](@site/static/img/plugins/starwatcher/half_state_new.png) ![Ansicht konfigurieren](@site/static/img/plugins/starwatcher/full_state.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Ansicht konfigurieren](@site/static/img/plugins/starwatcher/half_state_ios.webp) ![Ansicht konfigurieren](@site/static/img/plugins/starwatcher/full_state_ios.webp)

</TabItem>

</Tabs>

**<Translate android="true" ids="astro_configure_view"/>** ermöglicht es Ihnen, zu steuern, wie die Sternenkarte angezeigt wird, indem Sie visuelle Modi, Objekte und Rendering-Hilfen aktivieren oder deaktivieren.

Um Ansicht konfigurieren zu öffnen, tippen Sie auf die Schaltfläche Ansicht konfigurieren in der unteren rechten Ecke des Sternenkarten-Bildschirms. Die Schaltfläche wird durch ein Layer-ähnliches Symbol (gestapelte Formen) dargestellt, das Anzeige- und Layer-Einstellungen anzeigt. Ansicht konfigurieren öffnet sich im *Halbzustand* und zeigt die Hauptanzeigeoptionen. Wischen Sie das Panel nach oben, um es in den *Vollzustand* zu erweitern und auf alle verfügbaren Einstellungen zuzugreifen. Um Ansicht konfigurieren zu schließen, wischen Sie das Panel einmal nach unten, um zum Halbzustand zurückzukehren, wischen Sie erneut nach unten, um es vollständig zu schließen, oder tippen Sie irgendwo auf die Karte außerhalb des Panels. Sie können auch auf die Schaltfläche Schließen (X) in der oberen rechten Ecke des Panels tippen.

### Modi und Aktionen {#modes-and-actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ansicht konfigurieren](@site/static/img/plugins/starwatcher/view_with_map_new.png) ![Ansicht konfigurieren](@site/static/img/plugins/starwatcher/red_filter_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Ansicht konfigurieren](@site/static/img/plugins/starwatcher/view_with_map_ios.webp) ![Ansicht konfigurieren](@site/static/img/plugins/starwatcher/red_filter_ios.webp)

</TabItem>

</Tabs>

Dieser Abschnitt steuert die Hauptanzeigemodi der Sternenkarte.

- **<Translate android="true" ids="map_2d"/> / <Translate android="true" ids="map_3d"/>**. Schaltet zwischen einer Himmelsbahn-Ansicht (2D), die den Himmel als projizierte Kuppel mit Objektbahnen zeigt, und einer kugelförmigen Himmelsansicht (3D), die die Himmelskugel darstellt.
- **<Translate android="true" ids="shared_string_map"/>**. Aktiviert eine zusätzliche Erdkartenansicht unter der Sternenkarte, die es Ihnen ermöglicht, Himmelskörper mit Ihrer realen geografischen Umgebung in Beziehung zu setzen.
- **<Translate android="true" ids="red_filter"/>**. Wendet einen roten Farbfilter auf den gesamten Bildschirm an, um Lichtverschmutzung zu reduzieren und die Nachtsicht während Dark-Sky-Beobachtungen zu erhalten. Unter Android werden die Statusleiste und die Navigationsleiste ausgeblendet, solange der Filter eingeschaltet ist, außer in der Suche. Wischen Sie vom Bildschirmrand, um sie kurz anzuzeigen.

### Sichtbare Objekte {#visible-objects}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ansicht konfigurieren](@site/static/img/plugins/starwatcher/solar_system.png) ![Ansicht konfigurieren](@site/static/img/plugins/starwatcher/constellations.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Ansicht konfigurieren](@site/static/img/plugins/starwatcher/solar_system_ios.webp) ![Ansicht konfigurieren](@site/static/img/plugins/starwatcher/constellations_ios.webp)

</TabItem>

</Tabs>

Dieser Abschnitt ermöglicht es Ihnen, zu wählen, welche Typen von Himmelskörpern auf der Sternenkarte angezeigt werden.

| Objekt | Beschreibung |
|--------|-------------|
| <Translate android="true" ids="astro_solar_system"/> | Zeigt die Sonne, den Mond und sichtbare Planeten. |
| <Translate android="true" ids="astro_constellations"/> | Zeigt Sternbildlinien und Muster, die von Sternen gebildet werden. |
| <Translate android="true" ids="astro_stars"/> | Zeigt einzelne Sterne, die auf der Sternenkarte sichtbar sind. |
| <Translate android="true" ids="astro_nebulas"/> | Zeigt Nebel-Objekte, wo verfügbar. |
| <Translate android="true" ids="astro_star_clusters"/> | Zeigt Sternhaufen als separate Himmelskörper. |
| <Translate android="true" ids="astro_deep_sky"/> | Schaltet Deep-Sky-Objekte wie Galaxien, Galaxienhaufen und Schwarze Löcher um. |

### Persönliche Anzeigeoptionen {#personal-display-options}

**Persönliche Anzeigeoptionen** steuern zusätzliche visuelle Hilfsmittel im Zusammenhang mit dem Benutzerfokus und der Beobachtung.

| Option | Beschreibung |
|--------|-------------|
| <Translate android="true" ids="astro_direction"/> | Zeigt einen Richtungsindikator, um Ihre Ansicht zu orientieren. |
| <Translate android="true" ids="astro_daily_path"/> | Zeigt die tägliche Bahn ausgewählter Himmelskörper am Himmel. |
| <Translate android="true" ids="shared_string_favorites"/> | Hebt Objekte hervor oder zeigt Objekte an, die als Favoriten markiert sind. |

### Rendering-Hilfen {#rendering-aids}

**Rendering-Hilfen** fügen Referenzlinien und Gitter hinzu, um die Orientierung der Sternenkarte zu erleichtern.

| Hilfsmittel | Beschreibung |
|-------------|-------------|
| <Translate android="true" ids="azimuthal_grid"/> | Fügt ein azimutbasiertes Gitter für die horizontale Himmelsorientierung hinzu. |
| <Translate android="true" ids="meridian_line"/> | Zeigt die Meridianlinie, die den Himmel von Nord nach Süd kreuzt. |
| <Translate android="true" ids="equatorial_grid"/> | Zeigt das himmlische äquatoriale Koordinatengitter. |
| <Translate android="true" ids="ecliptic_line"/> | Zeigt die Ekliptiklinie, die den scheinbaren Pfad der Sonne darstellt. |
| <Translate android="true" ids="equator_line"/> | Zeigt die Projektion des Erdaquators auf die Himmelskugel, um die Erdrotation relativ zum Himmel zu visualisieren. |
| <Translate android="true" ids="galactic_line"/> | Zeigt die Ebene der Milchstraßengalaxie am Himmel, die die Haupt Richtung der galaktischen Scheibe anzeigt. |

<!-- 
## Astronomy Settings

*Main Menu → Plugins → Star map → ⚙️ button*

Choose visible layers and objects

### Star Layers

All astronomical data appears as map overlays, visible at zoom scales 5-15. Layers project the celestial sphere onto the flat map.

| Layer | Description |
|-------|-------------|
| Stars | Bright stars (up to magnitude 4-6) with labels and constellation lines |
| Constellations | Connects stars into familiar patterns like Orion or Big Dipper |
| Planets | Positions and daily paths for Mercury-Venus-Mars-Jupiter-Saturn (colored icons) |
| Sun & Moon | Arcs showing rise/set times and illumination phase |
| Horizon | Line separating visible sky from ground, with cardinal directions |

-->

## Suche {#search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Suche](@site/static/img/plugins/starwatcher/explore_screen.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Suche](@site/static/img/plugins/starwatcher/explore_screen_ios.webp)

</TabItem>

</Tabs>

Die **Suchfunktion** (**Erkunden** auf iOS) im Astronomy-Plugin ermöglicht es Ihnen, Himmelskörper zu finden, Himmelskategorien zu erkunden und Beobachtungsdaten zuzugreifen. Um die Suche zu öffnen, tippen Sie auf die Suchschaltfläche auf der Sternenkarte. Dies öffnet den Suchbildschirm, der mehrere Abschnitte zur Entdeckung und Organisation von Himmelskörpern bietet. Der Suchbildschirm enthält die folgenden Abschnitte:

**1. Jetzt beobachten**

Der Abschnitt Jetzt beobachten hebt Himmelskörper hervor, die jetzt oder heute Nacht sichtbar sind. Dieser Abschnitt dient als Empfehlungstool und zeigt Objekte, die am besten für die Beobachtung geeignet sind, basierend auf Ihrem aktuellen Standort und der Zeit.

**2. Sonnen- und Mondfinsternisse** (*nur Android*)

Die Tools [Sonnenfinsternis](#solar-eclipse) und [Mondfinsternis](#lunar-eclipse) ermöglichen es Ihnen, weltweite Finsternisereignisse zu erkunden, ihren Verlauf über die Zeit anzuzeigen und die Sichtbarkeit der Finsternis auf der Karte zu prüfen.

**3. Kategorien**

Der Kategorien-Abschnitt ermöglicht es Ihnen, Objekte nach Typ zu durchsuchen: Sonnensystem, Sternbilder, Sterne, Nebel, Sternhaufen und Deep Sky. Jede Kategorie öffnet eine Liste von Objekten mit wichtigen Informationen: Objektname, Typ oder Sternbild, Magnitude (Helligkeit) und Auf- oder Untergangszeit (falls zutreffend).

### Sonnenfinsternis (nur Android) {#solar-eclipse}

![Sonnenfinsternis](@site/static/img/plugins/starwatcher/solar_eclipse_andr.webp) ![Sonnenfinsternis](@site/static/img/plugins/starwatcher/solar_eclipse_path_andr.webp)

Der **Sonnenfinsternis-Explorer** ermöglicht es Ihnen, vergangene und bevorstehende Sonnenfinsternisse weltweit zu erkunden. Er kombiniert die Sternenkarte mit einer interaktiven Zeitleiste und Kartenvisualisierung, um zu zeigen, wie sich eine Finsternis an verschiedenen Orten entwickelt.

Der Sonnenfinsternis-Explorer umfasst die folgenden Funktionen:

- **Finsternis-Navigation**. Verwenden Sie die Schaltflächen „Vorherige“ und „Nächste“, um zwischen verfügbaren Sonnenfinsternissen zu wechseln.
- **Zeitleiste**. Die Zeitleiste zeigt Beginn, Maximum und Ende der Finsternis an. Bewegen Sie den Schieberegler, um die Finsternis zu jedem beliebigen Zeitpunkt während des Ereignisses anzuzeigen. Alle Finsternisinformationen werden automatisch für die ausgewählte Zeit aktualisiert.
- **Finsternisinformationen**. Das Informationspanel zeigt an: Finsternistyp, aktuelles Datum und Uhrzeit, Finsternisverdeckung, Sonnenhöhe und Koordinaten der Kartenmitte. Die angezeigten Informationen werden für die aktuelle Kartenmitte berechnet.
- **Finsternispfad**. Tippen Sie auf „Finsternispfad anpassen“, um die Karte auf den Finsternispfad zu zentrieren. Tippen Sie auf *Karte anzeigen* oder *Karte ausblenden*, um den Finsternispfad auf der Karte anzuzeigen oder auszublenden. Der Finsternispfad zeigt, wo die Finsternis sichtbar ist und wie sich der Schatten des Mondes über die Erdoberfläche bewegt.

:::warning

Schauen Sie niemals direkt in die Sonne, ohne geeigneten Sonnenschutz. Finsterniszeiten sind Schätzungen.

:::

### Mondfinsternis (nur Android) {#lunar-eclipse}

![Mondfinsternis](@site/static/img/plugins/starwatcher/lunar_eclipse_andr.webp) ![Mondfinsternis](@site/static/img/plugins/starwatcher/lunar_eclipse_path_andr.webp)

Der **Mondfinsternis-Explorer** ermöglicht es Ihnen, weltweite Mondfinsternisse zu erkunden und zu beobachten, wie der Mond durch den Schatten der Erde wandert.

Der Mondfinsternis-Explorer umfasst die folgende Funktion:

- **Finsternis-Navigation**. Verwenden Sie die Schaltflächen „Vorherige“ und „Nächste“, um zwischen verfügbaren Mondfinsternissen zu wechseln.
- **Finsternistypen**. Der Explorer unterstützt: Halbschattenfinsternisse, partielle Finsternisse und totale Finsternisse
- **Zeitleiste**. Die Zeitleiste zeigt Beginn, Maximum und Ende der Finsternis an. Markierungen auf der Zeitleiste zeigen die verschiedenen Phasen der Finsternis an. Bewegen Sie den Schieberegler, um die Finsternis zu jedem beliebigen Zeitpunkt während des Ereignisses zu beobachten.
- **Finsternisinformationen**. Das Informationspanel zeigt an: Finsternisphase, Finsternisverdeckung, Mondhöhe und Koordinaten der Kartenmitte. Die angezeigten Informationen werden für die aktuelle Kartenmitte berechnet.
- **Sichtbarkeitskarte**. Tippen Sie auf *Sichtbarkeit anpassen*, um die Karte auf den Sichtbarkeitsbereich der Finsternis zu zentrieren. Tippen Sie auf *Karte anzeigen* oder *Karte ausblenden*, um die Sichtbarkeitsschicht anzuzeigen oder auszublenden. Die Sichtbarkeitsschicht hebt Regionen hervor, in denen der Mond während der Finsternis über dem Horizont steht.

:::warning

Schattenfarben und -helligkeit sind schematisch und dienen nur der Visualisierung.

:::

### Sortierung und Filter {#sorting-and-filters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Sortierung](@site/static/img/plugins/starwatcher/sorting.png) ![Filter](@site/static/img/plugins/starwatcher/filters.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Sortierung](@site/static/img/plugins/starwatcher/sorting_ios.webp) ![Filter](@site/static/img/plugins/starwatcher/filters_ios.webp)

</TabItem>

</Tabs>

Tippen Sie auf die Suchleiste, um die vollständige Suchoberfläche zu öffnen. Sie können Ergebnisse mit Sortier- und Filteroptionen verfeinern.

Sie können Objekte sortieren nach:  
- Name (A–Z oder Z–A)
- <Translate android="true" ids="astro_sort_brightest_first"/>
- <Translate android="true" ids="astro_sort_faintest_first"/>
- <Translate android="true" ids="astro_sort_rises_soonest"/>
- <Translate android="true" ids="astro_sort_sets_soonest"/>

Filter helfen, sichtbare Objekte einzugrenzen.

**Sichtbarkeit**  
- <Translate android="true" ids="astro_filter_show_all"/> — zeigt alle Objekte
- <Translate android="true" ids="astro_filter_visible_now"/> — Objekte derzeit über dem Horizont
- <Translate android="true" ids="astro_filter_visible_tonight"/> — Objekte sichtbar zwischen Sonnenuntergang und Sonnenaufgang

**Zusätzliche Filter**  
- <Translate android="true" ids="astro_filter_naked_eye"/> — zeigt nur Objekte mit Magnitude ≤ 6

**Kategorien**  
Sie können Ergebnisse nach Objekttyp filtern. Das Auswählen spezifischer Kategorien deaktiviert automatisch die Alle-Option.

### Meine Daten {#my-data}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Meine Daten](@site/static/img/plugins/starwatcher/my_data_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Meine Daten](@site/static/img/plugins/starwatcher/my_data_ios.webp)

</TabItem>

</Tabs>

Der Abschnitt Meine Daten enthält Objekte, mit denen der Benutzer interagiert hat. Dieser Abschnitt umfasst drei Listen:

- <Translate android="true" ids="shared_string_favorites"/> — Objekte, die aus dem Kontextmenü gespeichert wurden.
- <Translate android="true" ids="astro_daily_path"/> — Objekte, für die die tägliche Bewegungsbahn aktiviert ist.
- <Translate android="true" ids="astro_directions"/> — Objekte mit einem aktiven Richtungsindikator auf der Sternenkarte.

Das Auswählen eines Elements öffnet das Kontextmenü des Objekts.

### Kataloge {#catalogs}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Kataloge](@site/static/img/plugins/starwatcher/catalogs_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Kataloge](@site/static/img/plugins/starwatcher/catalogs_ios.webp)

</TabItem>

</Tabs>

Der Kataloge-Abschnitt bietet Zugriff auf astronomische Kataloge, die im Astronomy-Plugin verfügbar sind.

Kataloge enthalten große Sammlungen von Himmelskörpern wie Sternen, Galaxien, Nebeln und Sternhaufen. Das Öffnen eines Katalogs zeigt eine Liste der in diesem Katalog enthaltenen Objekte an.

## Verwandte Artikel {#related-articles}

- [Mit der Karte interagieren](../../user/map/interact-with-map.md)
- [Globale Einstellungen](../../user/personal/global-settings.md)
- [Vektorkarten](../../user/map/vector-maps.md)