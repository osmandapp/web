---
source-hash: 0777f7978057e45db06348c7727c8588a1deffed11152e596787dc4b192770c9
sidebar_position: 13.5
title:  Panoramax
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

<InfoAndroidOnly />

## Übersicht {#overview}

Das Panoramax-Plugin zeigt Bilder auf Straßenebene von [Panoramax](https://panoramax.xyz/) als Ebene auf der OsmAnd-Karte an. Panoramax ist eine föderierte Plattform, auf der Mitwirkende offen lizenzierte Fotos auf Straßenebene teilen. Die Ebene zeigt, wo bereits Fotos aufgenommen wurden, sodass Sie einen Ort vorab ansehen können, bevor Sie dorthin fahren, oder planen können, wo noch neue Bilder aufgenommen werden müssen.

Zum Anzeigen der Ebene und der Fotos ist eine Internetverbindung erforderlich.

Fotos, die in OpenStreetMap über das Tag [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax) mit einem POI verknüpft sind, werden im Abschnitt [Online-Fotos](../map/popular_places.md#online-photos) des POI-Kontextmenüs angezeigt, auch wenn das Panoramax-Plugin deaktiviert ist.


## Erforderliche Einrichtungsparameter {#required-setup-parameters}

Um Panoramax-Bilder auf Straßenebene auf der OsmAnd-Karte anzuzeigen:

1. Aktivieren Sie das [Panoramax-Plugin](../plugins/index.md#enable--disable) im Abschnitt *Plugins* des *Hauptmenüs*.
2. Schalten Sie im Menü *Karte konfigurieren* die [Panoramax-Ebene](#enable-layer) für das gewünschte Profil ein.


## Kartenebene {#map-layer}

![Panoramax-Ebene auf der Karte Android](@site/static/img/plugins/panoramax/panoramax_map_layer_andr.webp)

Die Panoramax-Ebene erscheint auf der Karte, wenn Sie bis auf Straßenebene heranzoomen:

- **Violette Linien** — Sequenzen, also die Strecken, entlang derer eine Serie von Fotos aufgenommen wurde.
- **Punkte** — einzelne Fotos. Sie erscheinen auf den Linien, wenn Sie weiter heranzoomen.

Tippen Sie auf einen Punkt, um das Foto im [Panoramax-Fotobetrachter](#photo-viewer) zu öffnen. Wenn ein Fotopunkt ein anderes Objekt auf der Karte überlappt, wählen Sie *<Translate android="true" ids="panoramax_image"/>* aus der Liste der Objekte an dieser Stelle aus.


### Ebene aktivieren {#enable-layer}

![Panoramax-Ebene in Karte konfigurieren Android](@site/static/img/plugins/panoramax/panoramax_configure_map_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/>*

Um die Ebene anzuzeigen, aktivieren Sie die Zeile **<Translate android="true" ids="panoramax"/>** im Abschnitt *Anzeigen* des Menüs [Karte konfigurieren](../map/configure-map-menu.md). Die Ebene wird für jedes Profil separat ein- oder ausgeschaltet.

Tippen Sie auf die Drei-Punkte-Schaltfläche (&#8285;) neben der Zeile, um die [Ebeneneinstellungen](#data-filtering) zu öffnen.


### Datenfilterung {#data-filtering}

![Panoramax-Filter Android](@site/static/img/plugins/panoramax/panoramax_filters_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/> → &#8285;*

Sie können die Ebene filtern, um nur die benötigten Fotos anzuzeigen:

- **<Translate android="true" ids="street_level_imagery"/>** — blendet die Panoramax-Ebene auf der Karte ein oder aus.
- **<Translate android="true" ids="mapillary_menu_title_username"/>** — zeigt nur Fotos des ausgewählten Mitwirkenden an. Beginnen Sie, einen Benutzernamen einzugeben, und wählen Sie ihn aus den Vorschlägen aus. Wenn kein Mitwirkender mit diesem Namen gefunden wird, erscheint die Meldung *<Translate android="true" ids="wrong_user_name"/>*.
- **<Translate android="true" ids="shared_string_date"/>** — zeigt nur Fotos an, die im ausgewählten Zeitraum aufgenommen wurden. Legen Sie die Daten *<Translate android="true" ids="mapillary_menu_date_from"/>* und *<Translate android="true" ids="shared_string_to"/>* fest.
- **<Translate android="true" ids="mapillary_menu_title_pano"/>** — zeigt nur 360°-Fotos an.
- **<Translate android="true" ids="mapillary_menu_title_tile_cache"/>** — tippen Sie auf **<Translate android="true" ids="shared_string_reload"/>**, um aktuelle Daten für die Ebene zu laden. Die ausgewählten Filter bleiben erhalten.

Tippen Sie auf **<Translate android="true" ids="shared_string_apply"/>**, um die gefilterten Fotos auf der Karte anzuzeigen, oder auf **<Translate android="true" ids="shared_string_reset"/>**, um alle Filter zu löschen. Die Filter gelten für alle Profile gleichermaßen und bleiben nach einem Neustart der App erhalten.


## Fotobetrachter {#photo-viewer}

![Panoramax-Fotobetrachter Android](@site/static/img/plugins/panoramax/panoramax_photo_viewer_andr.webp)

Wenn Sie auf der Karte auf einen Fotopunkt tippen, wird das Foto über der Karte geöffnet. Im Fotobetrachter können Sie:

- Zum vorherigen oder nächsten Foto der Sequenz wechseln oder die Sequenz abspielen.
- Den Autor, das Aufnahmedatum und die Lizenz des Fotos sehen.
- Ein 360°-Foto ziehen, um sich umzusehen.

Das ausgewählte Foto ist auf der Karte markiert. Der Marker zeigt, wo das Foto aufgenommen wurde, und sein Kegel zeigt die Blickrichtung an. Wenn Sie von Foto zu Foto wechseln oder ein 360°-Foto drehen, folgt der Marker der Ansicht.

Um das Foto auf der Panoramax-Website zu öffnen, tippen Sie auf die Drei-Punkte-Schaltfläche (&#8285;) und wählen Sie **<Translate android="true" ids="open_panoramax"/>**.

**Hinweis:** Ohne Internetverbindung zeigt der Betrachter die Meldung *<Translate android="true" ids="panoramax_no_internet_desc"/>* an. Tippen Sie auf **<Translate android="true" ids="retry"/>**, nachdem die Verbindung wiederhergestellt wurde.


## Schnellaktion {#quick-action}

Die [Schnellaktion](../widgets/quick-action.md) **Ein-/Ausblenden Panoramax** schaltet die Panoramax-Ebene mit einem Tippen ein oder aus. Sie finden sie in der Kategorie *Karte konfigurieren* der Schnellaktionen.


## Verwandte Artikel {#related-articles}

- [Online-Fotos](../map/popular_places.md#online-photos)
- [Mapillary](./mapillary.md)
- [Karte konfigurieren](../map/configure-map-menu.md)
- [Schnellaktion](../widgets/quick-action.md)