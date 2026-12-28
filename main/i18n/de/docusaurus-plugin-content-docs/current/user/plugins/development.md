---
source-hash: 5acc7ffd79cb3364603ff9f8ce25067b6d406eb2b290e4de032c76fe8c9fb856
sidebar_position: 11
title:  OsmAnd-Entwicklung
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

Testfunktionen der App sind im OsmAnd-Entwicklungs-Plugin zusammengefasst. Die Nutzung erfolgt auf eigene Gefahr.

Das OsmAnd-Entwicklungs-Plugin ermöglicht es Ihnen, neue Funktionen der App auszuprobieren oder OsmAnd für Testzwecke zu konfigurieren: Navigationsrouten simulieren, die Leistung des Bildschirm-Renderings überprüfen usw. Das Plugin ist für *Entwickler und erfahrene Benutzer* konzipiert und für den täglichen Gebrauch der Anwendung nicht erforderlich.  


## Erforderliche Einrichtungsparameter {#required-setup-parameters}

So aktivieren Sie spezielle Funktionen für Entwickler und Tester:

1. [Aktivieren](../plugins/index.md#enable--disable) Sie das OsmAnd-Entwicklungs-Plugin im Abschnitt Plugins des *Hauptmenüs*.
2. Nehmen Sie die erforderlichen Einstellungen im [Einstellungsmenü](#plugin-settings) des Plugins vor.  
3. Aktivieren Sie bei Bedarf die **Entwickler-Widgets**.  


## Plugin-Einstellungen {#plugin-settings}

:::info Info  
Die Einstellungen des OsmAnd-Entwicklungs-Plugins sind global und gelten für alle Profile.  
:::  

Verwenden Sie einen der folgenden Pfade, um die Plugin-Einstellungen zu öffnen:  

- *Hauptmenü → Plugins → OsmAnd-Entwicklung → Einstellungen*.
- *Hauptmenü → [Allgemeine Einstellungen](../personal/global-settings.md) → Profil → Einstellungen des OsmAnd-Entwicklungs-Plugins*.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Entwicklungseinstellungen Android](@site/static/img/plugins/development/development_settings_1_andr.webp) ![Entwicklungseinstellungen 2 Android](@site/static/img/plugins/development/development_settings_2_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

![Entwicklungseinstellungen iOS](@site/static/img/plugins/development/development_ios_3_new.png)

</TabItem>

</Tabs>  


### Gelände {#terrain}

- **Raster-[SQLIte-Format](../../technical/osmand-file-formats/osmand-sqlite) für Schummerung und Neigung verwenden** (*Android*). Beim Verwenden des V2-Rendering-Engines anstelle der Berechnung von Schummerung oder Neigungen aus der 3D-Geländekarte alte Rasterkarten in diesem Format verwenden. Kann das Rendering erheblich beschleunigen.


### Fehlerbehebung {#troubleshooting}

- **Ihre Position simulieren** (*Android* / *iOS*). [Simulieren](#gpx-track-simulation) Sie den Standort und die Bewegung mithilfe eines GPX-Tracks.
- **<Translate ios="true" ids="battery_saving_mode"/>** (*iOS*). Diese Einstellung begrenzt [die Aktualisierungsrate der Karte](#map-rendering-fps-widget) auf 20 Bilder pro Sekunde, um den Akkuverbrauch und die Erwärmung des Geräts zu verringern. Die Kartenbewegung wird dadurch weniger flüssig. Außerdem wird das sanfte Ein- und Ausblenden von Kartensymbolen und Beschriftungen deaktiviert. Unter Android befindet sich diese Einstellung in den [Globalen Einstellungen](../personal/global-settings.md#battery-saving-mode).
- **3D-Standortsymbole verwenden** (*iOS*). Ermöglicht die Auswahl eines 3D-Symbols für das [Symbol "Mein Standort"](../personal/profiles.md#my-location-appearance).
- **OBD-Daten simulieren** (*Android* / *iOS*). Ermöglicht die Simulation der Verwendung eines [OBD-Scanners](./vehicle-metrics.md).
- **<Translate android="true" ids="trace_rendering"/>** (*Android* / *iOS*). Zeigt die Rendering- und Navigationsleistung an.
- **<Translate android="true" ids="show_debug_tile"/>** (*Android* / *iOS*). Zeigt Debug-Informationen zur Kacheln-Rasterisierung an.
- **Kartenebenen deaktivieren** (*Android*). Deaktiviert alle Kartenebenen über der Vektorkarte (Neustart erforderlich).
- **Logcat-Puffer** (*Android*). Überprüfen und teilen Sie detaillierte Protokolle der App.  
- **Toast über gedrückte Taste anzeigen** (*Android*). Zeigt eine Meldung über die Taste an.
- **<Translate android="true" ids="write_bearing"/>** (*Android*). <Translate android="true" ids="write_bearing_description"/>. Die Peilung ist die Kompassrichtung von Ihrer aktuellen Position zu Ihrem beabsichtigten Ziel. Beeinflusst die *[Aufzeichnung von Tracks](../plugins/trip-recording.md)*.  
- **<Translate android="true" ids="write_heading"/>** (*Android*). <Translate android="true" ids="write_heading_description"/>. Die Kursrichtung ist die Kompassrichtung von Ihrer aktuellen Position in Richtung geografisch Nord. Diese Option ist standardmäßig aktiviert. Beeinflusst die *[Aufzeichnung von Tracks](../plugins/trip-recording.md)*.
- **<Translate android="true" ids="enable_msaa"/>** (*Android*) / **<Translate ios="true" ids="enable_msaa_carplay"/>** (*iOS*). Aktiviert Multisample-Anti-Aliasing, um das Karten-Rendering zu glätten. Verbessert die visuelle Qualität des [„Mein Standort“-Symbols](../personal/profiles.md#my-location-appearance) und der Routenlinie, indem pixelige Kanten reduziert werden. Auf Android wirkt sich diese Option auf das Karten-Rendering auf dem Gerät und bei der Verwendung von [Android Auto](../navigation/auto-car.md) aus. Auf iOS gilt sie nur für [CarPlay](../navigation/car-play.md).


### Anwendungstests {#application-testing}

- **Ersten App-Start simulieren** (*Android*). Setzt das Flag, das den ersten App-Start anzeigt, und behält alle anderen Einstellungen bei.  
- **Sprachansagen testen** (*Android*). Wählen Sie eine Stimme und testen Sie sie durch Abspielen von Ansagen.
- **<Translate ios="true" ids="show_touches"/>** (*iOS*). Hebt Bildschirmberührungen mit visuellen Indikatoren hervor.
- **Transparente Statusleiste** (*Android*). Die Karte wird unter der Statusleiste sichtbar.  
- **Banner der kostenlosen Version anzeigen** (*Android*). Zeigt das Banner der kostenlosen Version auch in der kostenpflichtigen Version an.  
- **Debug-Informationen anzeigen** (*Android*). Zeigt grafische Informationen über die Platzierung jedes Textes auf der Karte an.
- **Anzeige im Vordergrund erlauben** (*Android*). Ermöglicht die Anzeige von Kartentexten übereinander.


### Interne Algorithmen {#internal-algorithms}

- **Sicherer Modus** (*Android*). Führt OsmAnd ohne die native C++-Bibliothek aus und verwendet stattdessen Java-Implementierungen für das Karten-Rendering und die Routenberechnung. Die App wechselt automatisch in diesen Modus, wenn die native Bibliothek beim Start fehlschlägt, sodass sie gestartet werden und nutzbar bleiben kann. Das Karten-Rendering und die Routenberechnung sind im sicheren Modus deutlich langsamer.
- **<Translate android="true" ids="use_spatial_search"/>** (*Android* / *iOS*). Verwendet die [Räumliche Suche](../search/search-all.md#spatial-search) für POI- und Adressanfragen. Diese Option ist standardmäßig aktiviert. Deaktivieren Sie sie, um die Standardsuchmaschine zu verwenden. Unter iOS befindet sich diese Option im Abschnitt *<Translate ios="true" ids="shared_string_search"/>*.


### Speichereinstellungen {#memory-settings}

:::caution Nur Android
:::  

- Die Option **Für das Routing zugewiesener Speicher** ermöglicht es Ihnen, die Speichermenge zu bestimmen, die für die Berechnung langer Routen zugewiesen wird. Sie können diese Option verwenden, wenn das [Standard-Routing A*](../navigation/guidance/navigation-settings.md#development-settings) in den *Navigationseinstellungen* ausgewählt ist.

***Berechnung von extralangen Routen:***

- Eine höhere Speicherzuweisung kann die Leistung anderer Apps beeinträchtigen.
- [Berechnung von 50-km-Routen für Fußgänger](../troubleshooting/navigation.md#calculation-of-50-km-routes-for-pedestrians)

- **Java-Speicher** zeigt an, wie viel Java-Speicher die App verwendet, und öffnet die Heap-Histogramm-Werkzeuge: *Jetzt erfassen und analysieren*, *Bericht teilen* und *Bei hoher Auslastung erfassen* (standardmäßig aus). Siehe [Heap-Histogramm bei Speicherproblemen](../troubleshooting/crash-logs.md#heap-histogram-for-memory-problems-android), wann Sie diese verwenden sollten.


### Informationen und Statistiken {#info-and-statistics}

:::caution Nur Android
:::  

- **Zugewiesener Speicher**. Zeigt den zugewiesenen Systemspeicher für die OsmAnd-Anwendung an.  
- **Gesamter nativer Speicher**. Zeigt die Gesamtmenge des der Anwendung zugewiesenen nativen Speichers an, einschließlich des proportionalen Speichers.  
- **A-GPS-Info**. Gibt an, wann A-GPS-Daten zuletzt heruntergeladen wurden.  
- **Tag/Nacht-Info**.  Gibt die heutigen Sonnenauf- und -untergangszeiten an.  
- **Energiestatistiken (Durchschnitt 1 / 5 / 15 Minuten)**. Zeigt den Akkustand pro Minute (%) und den durchschnittlichen Energieverbrauch (mAh) über 1-, 5- und 15-Minuten-Intervalle an.  
- **Rendering-Statistiken (Durchschnitt 1 / 5 / 15 Minuten)**. Zeigt Rendering-Statistiken an, einschließlich FPS über die letzten 1.000 Frames, CPU (Kacheln), CPU (Leerlaufzeit) und CPU (Standby) im Durchschnitt über 1-, 5- und 15-Minuten-Intervallen.  

**Schaltfläche:**

- **Plugin-Einstellungen auf Standard zurücksetzen**. Setzt alle Plugin-Einstellungen auf ihre Standardwerte zurück.

    ![Entwicklungseinstellungen Android](@site/static/img/plugins/development/devplugin_stat_and.png)


## Widget für Karten-Rendering-FPS {#map-rendering-fps-widget}

:::info  Wichtig
OsmAnd-Entwickler-Widgets können nur zum Bildschirm hinzugefügt werden, wenn das OsmAnd-Entwicklungs-Plugin aktiviert ist.  
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate android="true" ids="map_widget_left,developer_widgets,map_widget_rendering_fps"/>*

![Entwickler-Widget FPS 1](@site/static/img/plugins/development/dev_widgets_fps_1.png) ![Entwickler-Widget FPS 2](@site/static/img/plugins/development/dev_widgets_fps_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Gehen Sie zu: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate ios="true" ids="map_widget_left,developer_widgets,map_widget_rendering_fps"/>*  

![Entwickler-Widget iOS 2](@site/static/img/plugins/development/dev_widgets_ios_fps_2.png)

</TabItem>

</Tabs>  

Das [FPS-Widget](../widgets/info-widgets.md#map-rendering-fps) zeigt an, wie schnell die Karte und die Kartenelemente angezeigt und aktualisiert werden. Der numerische Wert wird in Bildern pro Sekunde (FPS) angegeben.


## Widgets für Kameraposition {#camera-position-widgets}

:::info  Wichtig
OsmAnd-Entwickler-Widgets können nur zum Bildschirm hinzugefügt werden, wenn das OsmAnd-Entwicklungs-Plugin aktiviert ist.  
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate android="true" ids="map_widget_left,developer_widgets"/>*  

![Kamerapositions-Widgets 1](@site/static/img/plugins/development/dev_widgets_camera.png) ![Kamerapositions-Widgets 2](@site/static/img/plugins/development/dev_widgets_camera_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Gehen Sie zu: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate ios="true" ids="map_widget_left,developer_widgets"/>*

![Kamerapositions-Widgets 1](@site/static/img/plugins/development/dev_widgets_camera_ios.png) ![Kamerapositions-Widgets 2](@site/static/img/plugins/development/dev_widgets_camera_2_ios.png)

</TabItem>

</Tabs>  

Sie können [Kamerapositions-Widgets](../widgets/info-widgets.md#camera-widgets) verwenden, um der OsmAnd-Karte ein realistisches Aussehen zu verleihen und sie mit Fotos der Erde abzugleichen, die sowohl von oben als auch aus dem Weltraum aufgenommen wurden.  


### Kameraneigung {#camera-tilt}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Kameraneigungs-Widget Android 1](@site/static/img/plugins/development/developer_widg_cam_tilt_1.png) ![Kameraneigungs-Widget Android 2](@site/static/img/plugins/development/developer_widg_cam_tilt_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Kameraneigungs-Widget iOS 1](@site/static/img/plugins/development/developer_widg_cam_tilt_ios_1.png) ![Kameraneigungs-Widget iOS 2](@site/static/img/plugins/development/developer_widg_cam_tilt_ios_2.png)  

</TabItem>

</Tabs>  

Das Kameraneigungs-Widget zeigt die Neigung zwischen dem zentralen Sichtvektor der Kamera (Betrachter) und einer imaginären flachen Erdoberfläche an. Der Standardwert beträgt 90 Grad (keine Neigung).  

:::note  
Die Kameraneigung wird durch Bewegen der Kamera (Betrachter) geändert, während der Mittelpunkt auf der Karte (den wir betrachten) derselbe bleibt. Die Entfernung dorthin (also der Zoom) ändert sich nicht.
Gleichzeitig ändert sich aufgrund der imaginären Bewegung des Betrachters die Entfernung von der Kamera zur Oberfläche.
:::


### Kamerahöhe {#camera-elevation}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Kamerahöhen-Widget Android 1](@site/static/img/plugins/development/developer_widg_cam_elevation_1.png) ![Kamerahöhen-Widget Android 2](@site/static/img/plugins/development/developer_widg_cam_elevation_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Kamerahöhen-Widget iOS 1](@site/static/img/plugins/development/developer_widg_cam_elevation_ios_1.png) ![Kamerahöhen-Widget iOS 2](@site/static/img/plugins/development/developer_widg_cam_elevation_ios_2.png)  

</TabItem>

</Tabs>  

Das Kamerahöhen-Widget zeigt die Höhe der Kamera über dem Bodenniveau an. Die Kamerahöhe wird in Metern / Kilometern angegeben.  


### Zoomstufe {#zoom-level}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Zoomstufen-Widget Android 1](@site/static/img/plugins/development/developer_widget_zoom_2_andr.png) ![Zoomstufen-Widget Android 2](@site/static/img/plugins/development/developer_widg_zoom_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Zoomstufen-Widget iOS 1](@site/static/img/plugins/development/developer_widget_zoom_ios_1_ios.png) ![Zoomstufen-Widget iOS 2](@site/static/img/plugins/development/developer_widget_zoom_ios_2_ios.png)  

</TabItem>

</Tabs>  

Das Widget hat zwei Ansichten, die durch Antippen umgeschaltet werden:  

- **<Translate android="true" ids="map_widget_zoom_level"/>**. Zeigt die aktuelle Zoomstufe der Karte an.
- **<Translate android="true" ids="map_widget_map_scale"/>**. Zeigt das aktuelle Verhältnis zwischen einer Entfernung auf der Karte und der entsprechenden Entfernung auf der Erde an. Beispiele: "1 : 3 000", "1 : 3,3 M" "1: 340 K".  

:::note

- Die anfängliche Zoomstufe (0) ist die Stufe, auf der die gesamte Erdoberfläche (die vollständige Karte) auf dem Bildschirm angezeigt wird und ihre Größe 256 mal 256 Pixel beträgt.  
- Jede nächste Zoomstufe reduziert die imaginäre Entfernung zum Boden um etwa das Zweifache.

:::

### Entfernung zum Ziel {#distance-to-target}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Entfernung-zum-Ziel-Widget 1 Android](@site/static/img/plugins/development/developer_widg_distance_to_target_1.png) ![Entfernung-zum-Ziel-Widget 2 Android](@site/static/img/plugins/development/developer_widg_distance_to_target_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Entfernung-zum-Ziel-Widget 1 iOS](@site/static/img/plugins/development/developer_widg_distance_to_target_ios_1.png) ![Entfernung-zum-Ziel-Widget 2 iOS](@site/static/img/plugins/development/developer_widg_distance_to_target_ios_2.png)  
</TabItem>

</Tabs>  

Das Widget "Entfernung von der Kamera zum Ziel" zeigt die Entfernung zwischen der Kamera (Betrachter) und dem Mittelpunkt der Karte an. Diese Entfernung wird in Metern / Kilometern angezeigt.  


### Vergleich mit Satellitenbildern {#comparison-with-a-satellite-imagery}

![Vergleich](@site/static/img/plugins/development/comparison.png)

Ein Vergleich der OsmAnd-Karte mit der Erdoberfläche zeigt folgende Muster:  

- Maximale Verzerrungen werden bei großen Zoomstufen beobachtet (Zoom 6-7 bei einer Kameraneigung von 90 Grad).  
- Mit abnehmender Kameraneigung (von 90 auf 10 Grad) nimmt die Verzerrung der Karte zu.  
- Verzerrungen treten in hohen Breitengraden früher auf.

Die folgende Tabelle enthält Informationen über die Neigung der Kamera sowie die Entfernung zum Ziel und die Zoomstufe, bei der die Verzerrungen der OsmAnd-Karte sichtbar werden. Wenn sich die Kamera weiter vom Ziel entfernt, nimmt die beobachtete Verzerrung der OsmAnd-Karte zu.  

|Neigung (90) |Breitengrad |Max. Zoom |Höhe, km |Verzerrung|  
|-----|-----|-----|-----|-----|
|90|26|6|5500|5%|
|90|50|6|2500|5%|
|90|66|7|1300|5%|
|**Neigung (60)** |**Breitengrad** |**Max. Zoom** |**Höhe, km** |**Verzerrung**|
|65|26|8|1100|6.5%|
|65|50|8|800|6.5%|
|65|66|9|630|6.5%|
|**Neigung (45)** |**Breitengrad** |**Max. Zoom** |**Höhe, km** |**Verzerrung**|
|45|26|9|350|7.5%|
|45|50|9|320|7.5%|
|45|66|8|210|7.5%|
|**Neigung (20)** |**Breitengrad** |**Max. Zoom** |**Höhe, km** |**Verzerrung**|
|20| 26|12|30|10%|
|20| 50|11|30|10%|
|20| 66|11|30|10%|


## Speicher-Info-Widget {#memory-info-widget}

Dieses Widget wurde speziell für Sie entwickelt, wenn Sie OsmAnd verwenden, um eine bequemere und informativere Interaktion mit der Speichernutzung Ihres Geräts zu ermöglichen. Es ermöglicht Ihnen, verschiedene Arten von Speicher, die von der Anwendung verwendet werden, einfach und schnell zu überwachen, was besonders nützlich ist, wenn Sie OsmAnd zur Navigation verwenden. Lesen Sie mehr über das Widget im Artikel [Informations-Widgets](../widgets/info-widgets.md#memory-info).


## GPX-Track-Simulation {#gpx-track-simulation}

OsmAnd bietet die Möglichkeit, den Standort und die Bewegung Ihres Geräts mithilfe eines GPX-Tracks zu simulieren. Verwenden Sie dazu die Option *<Translate android="true" ids="simulate_location_by_gpx"/>* in den [Einstellungen](#plugin-settings) des OsmAnd-Entwicklungs-Plugins:  

- Tippen Sie auf *<Translate android="true" ids="simulate_location_by_gpx"/>*.  
- Wählen Sie einen Track aus, um den Standort und die Bewegung des Geräts zu simulieren.
- Wählen Sie die Geschwindigkeit der Bewegungssimulation.
- Tippen Sie auf die Schaltfläche Start.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Entwicklungseinstellungen Android](@site/static/img/plugins/development/simulate_position_andr_1.png) ![Entwicklungseinstellungen Android](@site/static/img/plugins/development/simulate_position_andr_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Entwicklungseinstellungen iOS](@site/static/img/plugins/development/development_plugin_choose_track_1_ios.png) ![Entwicklungseinstellungen iOS](@site/static/img/plugins/development/development_plugin_choose_track_ios.png)  

</TabItem>

</Tabs>  

Nach dem Start der Simulation sehen Sie auf dem Hauptbildschirm der App, dass sich die Navigationsmarkierung entsprechend dem GPX-Track bewegt. Tippen Sie auf die Schaltfläche [Meine Position](../map/interact-with-map.md#my-position-and-zoom), um *Mein Standort* (simulierte Geolokalisierung des Geräts) mit dem Mittelpunkt der Karte zu synchronisieren.  
Um die Simulation der Bewegung Ihres Geräts zu beenden, gehen Sie zurück zu den OsmAnd-Entwicklungs-[Einstellungen](#plugin-settings) und tippen Sie auf **Stopp** in der Option **Ihre Position simulieren**.

- *<Translate android="true" ids="simulate_location_by_gpx"/>* kann auch über das **[Schnellaktionsmenü](../widgets/quick-action.md#navigation)** aufgerufen werden.
- Die Bewegungsgeschwindigkeit während der Simulation kann gleich der aufgezeichneten Geschwindigkeit (1) oder schneller (x2, x3, x4) eingestellt werden.
- Sie können die Bewegung entlang eines GPX-Tracks auch über das [Navigationsmenü](../navigation/setup/route-navigation.md#simulated-navigation) simulieren, ohne das OsmAnd-Entwicklungs-Plugin zu aktivieren. In diesem Fall wird Ihr Standort nicht mit dem Track synchronisiert.


## Verwandte Artikel {#related-articles}

- [Interaktion mit der Karte](../../user/map/interact-with-map.md)
- [Allgemeine Einstellungen](../../user/personal/global-settings.md)
- [Vektorkarten (Kartenstile)](../../user/map/vector-maps.md)