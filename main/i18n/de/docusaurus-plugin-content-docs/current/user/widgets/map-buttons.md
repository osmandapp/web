---
source-hash: 5f49e7f4a7acdca8244f455851cf4e9787583b3fe4709b42885e86c6dbc08dc3
sidebar_position: 2
title:  Kartenschaltflächen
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

Kartenschaltflächen, einschließlich *Zoom*, *Suche*, *Navigation*, *Kompass*, *Meine Position*, *3D-Modus* und *Menü*, sind die Hauptsteuerelemente für die Interaktion mit der Karte. Jede Schaltfläche bietet spezifische Funktionen, um Ihr Navigations- und Kartennutzungserlebnis zu verbessern.


## Meine Position und Zoom {#my-position-and-zoom}

![Bildschirmkonfigurationsmenü](@site/static/img/widgets/location_zoom_buttons.png)

Verwenden Sie diese Schaltflächen, um zu steuern, wie die Karte auf dem Bildschirm Ihres Geräts angezeigt wird:

- **Meine Position**. Zeigt an, ob die Kartenmitte mit der aktuellen Geolokalisierung Ihres Geräts synchronisiert ist.
- **Zoom**. Ermöglicht es Ihnen, die Zoomstufe der Karte anzupassen, um mehr oder weniger Details anzuzeigen.
Wenn Sie weitere Informationen zur Verwendung dieser Schaltflächen wünschen, lesen Sie den Artikel [Mit der Karte interagieren](../map/interact-with-map.md#my-position-and-zoom).


## Navigation {#navigation}

![Richtungsschaltfläche ermöglicht](@site/static/img/widgets/directions_button_allows.png)

Die **Navigationsschaltfläche** ist für die Routenplanung und Navigation unerlässlich:

- [Eine Route erstellen](../navigation/index.md). Verwenden Sie diese Schaltfläche, um eine Route zu erstellen.
- [Navigation starten](../navigation/index.md). Starten Sie die Turn-by-Turn-Navigation.
- Im Navigationsmodus ist die *Richtungen*-Schaltfläche standardmäßig nicht sichtbar, erscheint aber nach einem kurzen Tippen auf die Karte.

Anzeigestatus der *Richtungen*-Schaltfläche:

- Das *graue Standardsymbol* zeigt an, dass die Route noch nicht erstellt wurde. Durch Tippen auf dieses Symbol wird die Funktion [Routeneinrichtung](../navigation/setup/route-navigation.md) geöffnet.
- Das *blaue Standardsymbol* zeigt an, dass die Route erstellt, die Navigation aber noch nicht gestartet wurde. Durch Tippen auf dieses Symbol wird die Funktion [Routeneinrichtung](../navigation/setup/route-navigation.md#start--stop-navigation) geöffnet.
- Das *blaue Pfeilsymbol* zeigt an, dass die Navigation aktiv ist. Durch Tippen auf dieses Symbol werden die [Details der aktuellen Route](../navigation/setup/route-details.md) geöffnet.


## Karte konfigurieren {#configure-map}

![Karte konfigurieren](@site/static/img/widgets/configure_map.png)

Die Schaltfläche **Karte konfigurieren** bietet Zugriff auf das Menü [Karte konfigurieren](../map/configure-map-menu.md). Das Symbol spiegelt auch das [aktuelle App-Profil](../personal/profiles.md) wider, sodass Sie verschiedene Profile erkennen und zwischen ihnen wechseln können.


## Hauptmenü {#main-menu}

![Hauptmenü-Schaltfläche](@site/static/img/widgets/main_menu_button.png)

Die Schaltfläche [**Hauptmenü**](../start-with/main-menu.md) öffnet das allgemeine Menü und gewährt Zugriff auf [alle Anwendungsfunktionen](../start-with/main-menu.md). Im Navigationsmodus ist diese Schaltfläche standardmäßig ausgeblendet und wird nach einem kurzen Tippen auf die Karte sichtbar.


## Suche {#search}

![Suchschaltfläche](@site/static/img/widgets/search_button.png)

Die Suchschaltfläche bietet schnellen Zugriff auf die [Suchfunktionen](../search/index.md), mit denen Sie Orte, Sehenswürdigkeiten und andere Informationen direkt auf der Karte finden können.


## Kompass {#compass}

Die Kompass-Schaltfläche zeigt die Ausrichtung der Karte auf dem Bildschirm Ihres Geräts an. Weitere Informationen finden Sie im Artikel [Mit der Karte interagieren](../map/interact-with-map.md#map-orientation-modes).


### Kartenausrichtungsmodi {#map-orientation-modes}

- ![Kompass](@site/static/img/widgets/map_butt_manually_ios.png)  
**Manuell gedreht**. In diesem Modus können Sie die Karte manuell mit einer [Zwei-Zeiger-Geste (Zwei-Finger-Berührung und Drehung)](../map/interact-with-map.md#gestures) nach Ihren Wünschen drehen. Die Ausrichtung der Karte hängt nicht von der Fahrtrichtung oder dem Kompass des Geräts ab, sondern wird von Ihnen bestimmt. Der manuelle Rotationsmodus ist standardmäßig eingestellt.

- ![Kompass](@site/static/img/widgets/map_butt_movem_dir_ios.png)  
**Bewegungsrichtung**. In diesem Modus wird die Karte entsprechend Ihrer aus GPS-Daten bekannten Bewegungsrichtung ausgerichtet. Wenn Sie beispielsweise nach rechts abbiegen, dreht sich die Karte ebenfalls, sodass die rechte Seite des Bildschirms der Bewegungsrichtung entspricht. Für Details gehen Sie zu [Karte nach Peilung drehen](../map/interact-with-map.md#rotate-map-by-bearing).

- ![Kompass](@site/static/img/widgets/map_butt_compas_dir_ios.png)  
**Kompassrichtung**. Das Symbol auf der Schaltfläche zeigt auf den tatsächlichen Norden, und die Karte bewegt sich entsprechend der Kompassausrichtung Ihres Geräts. Auf diese Weise entspricht der Norden der Karte dem realen Norden, und Sie können die Ausrichtung der Karte relativ zum umgebenden Gelände sehen. Ihr Gerät sollte sich in einer möglichst horizontalen Position befinden. Wenn Ihr Gerät keinen Kompasssensor hat, bleibt die Ausrichtung der Karte unverändert.

- ![Kompass](@site/static/img/widgets/map_butt_north_up_ios.png)  
**Norden ist oben**. In diesem Modus ist die Karte fest (mit einer harten Sperre) in Nordrichtung ausgerichtet, was dem oberen Rand Ihres Geräts entspricht. Unabhängig von der Richtung, in die sich das Gerät bewegt, bleibt die Karte statisch, und Sie können Ihre Position in Bezug auf Ihre Umgebung sehen. Die Karte hat keine automatische oder manuelle Drehung.

### Tippverhalten des Kompasses {#compass-tapping-behavior}

Die Kompass-Schaltfläche bietet mehrere Aktionen zur Steuerung der Kartenausrichtung:

- **Einmaliges Tippen**. Ein *einmaliges Tippen* auf die [Kompass-Schaltfläche](../widgets/map-buttons.md#compass) (befindet sich in der oberen linken Ecke des Bildschirms, wenn [sichtbar](../widgets/map-buttons.md#display-options)) richtet die Karte in allen Kartenausrichtungsmodi sofort *nach Norden* aus. Selbst wenn sich die Karte im Modus *Kompassrichtung* befindet, dreht sie sich für einen Moment und kehrt dann zur dynamischen Ausrichtung dieses Modus zurück.

- **Doppeltes Tippen**. Um schnell zwischen den Kartenausrichtungsmodi zu wechseln, z. B. der GPS-Richtung zu folgen oder mit dem Gerät zu drehen, *tippen Sie doppelt* auf die [Kompass-Schaltfläche](../widgets/map-buttons.md#compass) (wenn [sichtbar](../widgets/map-buttons.md#display-options)).

- **Langes Tippen**. Mit einem *langen Tippen* auf die [Kompass-Schaltfläche](../widgets/map-buttons.md#compass) (wenn [sichtbar](../widgets/map-buttons.md#display-options)) können Sie eine Liste aller Kartenausrichtungsmodi öffnen und den gewünschten auswählen. Diese Liste kann auch in den [Profileinstellungen](../personal/profiles.md#appearance) geöffnet werden.


### Anzeigeoptionen {#display-options}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_buttons,default_buttons,map_widget_compass"/>*

![Kompass-Widget](@site/static/img/widgets/map_butt_compass_widg_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Gehen Sie zu: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons,map_widget_compass"/>*

![Kompass-Widget](@site/static/img/widgets/map_butt_compass_widg_ios.png)

</TabItem>

</Tabs>

Das Kompasssymbol auf der Schaltfläche zeigt immer nach Norden. Sie können auswählen, wie die Kompass-Schaltfläche auf dem Bildschirm angezeigt wird.

- **Immer sichtbar**. Die Schaltfläche verschwindet nicht vom Bildschirm.
- **Immer ausgeblendet**. In diesem Fall können Sie die Kartenausrichtung nicht schnell ändern, aber die Schaltfläche nimmt keinen Platz auf dem Bildschirm ein.
- **Sichtbar, wenn die Karte gedreht wird**. Die Schaltfläche ist nicht sichtbar, während der Kompass nach Norden am oberen Rand Ihres Geräts zeigt.  


## 3D-Modus {#3d-mode}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_buttons,default_buttons,map_3d_mode_action"/>*  

![3D-Modus](@site/static/img/widgets/map_butt_3D_mode_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Gehen Sie zu: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_buttons,default_buttons,map_3d_mode_action"/>*  

![3D-Modus](@site/static/img/widgets/map_butt_3D_mode_ios.png)

</TabItem>

</Tabs>  

- *<Translate android="true" ids="shared_string_hidden"/>*. Wenn dieser Modus für eine Schaltfläche ausgewählt ist, müssen Sie eine Geste verwenden, um die Kartenansicht zu ändern. Tippen Sie mit zwei Fingern auf die Karte und bewegen Sie sie nach oben und unten, um die Neigung der Karte anzupassen.  
- *<Translate android="true" ids="shared_string_visible"/>*. Die Schaltfläche wird immer auf dem Kartenbildschirm angezeigt.
- *<Translate android="true" ids="visible_in_3d_mode"/>*. Die Schaltfläche wird auf dem Kartenbildschirm angezeigt, wenn Sie die Kartenansicht mit einer [*Zwei-Finger-und-Bewegen*](../map/interact-with-map.md#gestures)-Geste ändern.  

### Zusätzliche Einstellungen {#additional-settings}

1. **Schaltfläche anzeigen**. (*Für Android*) Die Einstellung für die Schaltfläche *3D-Modus* erscheint in der Liste "Bildschirm konfigurieren" nur, wenn die Karten-Rendering-Engine [Version 2 (OpenGL)](../personal/global-settings.md#map-rendering-engine) ausgewählt ist.

2. **Speichert den Winkel**. Nach dem Umschalten in den 3D-Modus und dem manuellen Ändern des Winkels mit einer Geste wird der Winkel gespeichert und beim nächsten Aktivieren des 3D-Modus verwendet. Diese Option wird nur für das zum Zeitpunkt der Auswahl aktive Profil gespeichert.

3. **Verschieben**. Sie können die Schaltfläche an einer beliebigen Stelle auf dem Bildschirm Ihres Geräts platzieren. Halten Sie dazu die Schaltfläche gedrückt und ziehen Sie sie, ohne den Finger loszulassen, an die gewünschte Stelle.

4. **Position der Schaltfläche**. Die Position der Schaltfläche auf der Karte auf dem Anwendungsbildschirm wird für jedes Profil separat gespeichert.

5. **Empfehlung**. Es wird empfohlen, die [Schummerungskarte](../plugins/topography.md#hillshade-slope-and-altitude-layers) für die ausgewählte Region herunterzuladen und zu aktivieren.


## Benutzerdefinierte Schaltflächen {#custom-buttons}

Das [Schnellaktions-Widget](./quick-action.md) ist eine konfigurierbare Schaltfläche mit verschiedenen Aktionstypen, die zugewiesen werden können. Es ist auch möglich, mehrere [benutzerdefinierte Schaltflächen](./quick-action.md#custom-buttons) zu haben.


## Erscheinungsbild der Kartenschaltfläche {#map-button-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

| Standardschaltflächen | Benutzerdefinierte Schaltflächen |
| :--- | :--- |
| ![Erscheinungsbild der Kartenschaltfläche](@site/static/img/widgets/map_butt_appearance_default_andr.png) | ![Erscheinungsbild der Kartenschaltfläche](@site/static/img/widgets/map_butt_appearance_custom_andr.png) |

**Gehen Sie zu** (für benutzerdefinierte Schaltflächen): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,quick_action_item"/>* → Drei-Punkte-Menü → *<Translate android="true" ids="shared_string_appearance"/>*  
**Gehen Sie zu** (für alle Standardschaltflächen): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → Drei-Punkte-Menü → *<Translate android="true" ids="shared_string_appearance"/>*  
**Gehen Sie zu** (für eine spezifische Standardschaltfläche): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → Schaltfläche auswählen → *<Translate android="true" ids="shared_string_appearance"/>*  

</TabItem>

<TabItem value="ios" label="iOS">  

| Standardschaltflächen | Benutzerdefinierte Schaltflächen |
| :--- | :--- |
| ![Erscheinungsbild der Kartenschaltfläche](@site/static/img/widgets/map_butt_appearance_default_ios.png) | ![Erscheinungsbild der Kartenschaltfläche](@site/static/img/widgets/map_butt_appearance_custom_ios.png) |

**Gehen Sie zu** (für benutzerdefinierte Schaltflächen): *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,shared_string_quick_actions"/>* → Drei-Punkte-Menü → *<Translate ios="true" ids="shared_string_appearance"/>*
**Gehen Sie zu** (für eine spezifische Standardschaltfläche): *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → Schaltfläche auswählen → *<Translate ios="true" ids="shared_string_appearance"/>*

</TabItem>

</Tabs>

Die Anpassung des Erscheinungsbilds von Schaltflächen ermöglicht es Ihnen, die Größe, Form, das Symbol und die Hintergrunddeckkraft sowohl für [Schnellaktion (Benutzerdefinierte Schaltflächen)](../widgets/quick-action.md#button-appearance) als auch für [Standardschaltflächen](../widgets/configure-screen.md#button-appearance) anzupassen. Auf Android können Erscheinungseinstellungen auf alle Standardschaltflächen oder auf eine spezifische Standardschaltfläche angewendet werden, während sie auf iOS nur für spezifische Standardschaltflächen verfügbar sind.

Schaltflächensymbole können auf folgendes eingestellt werden:
- **Dynamisch** – das Symbol ändert sich basierend auf der aktuellen Aktion oder dem Zustand.
- **Benutzerdefiniert** – wählen Sie ein Symbol aus Ihren hinzugefügten Aktionen aus.
- **Spezifisch** – wählen Sie ein festes Symbol aus, das immer angezeigt wird.

Der Erscheinungsbildschirm enthält eine Vorschau, mit der Sie sehen können, wie Ihre Änderungen auf der Karte aussehen, bevor Sie die Einstellungen verlassen.


## Verwandte Artikel {#related-articles}

- [Bildschirm konfigurieren](./configure-screen.md)
- [Informations-Widgets](./info-widgets.md)
- [Navigations-Widgets](./nav-widgets.md)
- [Radiuslineal und Lineal](./radius-ruler.md)
- [Marker-Widgets](./markers.md)
- [Schnellaktion](./quick-action.md)