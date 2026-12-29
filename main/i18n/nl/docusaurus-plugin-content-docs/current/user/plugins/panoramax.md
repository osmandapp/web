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

## Overzicht {#overview}

De Panoramax-plugin toont straatbeelden van [Panoramax](https://panoramax.xyz/) als een laag op de OsmAnd-kaart. Panoramax is een gefedereerd platform waar bijdragers straatfoto's met een open licentie delen. De laag laat zien waar al foto's zijn gemaakt, zodat u een plek vooraf kunt bekijken voordat u erheen gaat, of kunt plannen waar nog nieuwe beelden moeten worden opgenomen.

Er is een internetverbinding vereist om de laag en de foto's te bekijken.

Foto's die in OpenStreetMap met de tag [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax) aan een POI zijn gekoppeld, worden getoond in de sectie [Online foto's](../map/popular_places.md#online-photos) van het POI-contextmenu, zelfs wanneer de Panoramax-plugin is uitgeschakeld.


## Vereiste configuratieparameters {#required-setup-parameters}

Om straatbeelden van Panoramax op de OsmAnd-kaart weer te geven:

1. Schakel de [Panoramax-plugin](../plugins/index.md#enable--disable) in in de sectie *Plugins* van het *Hoofdmenu*.
2. Zet de [Panoramax-laag](#enable-layer) aan voor het gewenste profiel in het menu *Kaart configureren*.


## Kaartlaag {#map-layer}

![Panoramax-laag op de kaart Android](@site/static/img/plugins/panoramax/panoramax_map_layer_andr.webp)

De Panoramax-laag verschijnt op de kaart wanneer u inzoomt tot op straatniveau:

- **Paarse lijnen** — sequenties: de routes waarlangs een reeks foto's is gemaakt.
- **Punten** — afzonderlijke foto's. Ze verschijnen op de lijnen wanneer u verder inzoomt.

Tik op een punt om de foto in de [Panoramax-fotoviewer](#photo-viewer) te openen. Als een fotopunt een ander object op de kaart overlapt, selecteert u *<Translate android="true" ids="panoramax_image"/>* in de lijst met objecten op deze locatie.


### Laag inschakelen {#enable-layer}

![Panoramax-laag in Kaart configureren Android](@site/static/img/plugins/panoramax/panoramax_configure_map_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/>*

Om de laag weer te geven, zet u de rij **<Translate android="true" ids="panoramax"/>** aan in de sectie *Toon* van het menu [Kaart configureren](../map/configure-map-menu.md). De laag wordt voor elk profiel afzonderlijk aan- of uitgezet.

Tik op de knop met drie puntjes (&#8285;) naast de rij om de [laaginstellingen](#data-filtering) te openen.


### Gegevens filteren {#data-filtering}

![Panoramax-filters Android](@site/static/img/plugins/panoramax/panoramax_filters_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/> → &#8285;*

U kunt de laag filteren om alleen de foto's te tonen die u nodig hebt:

- **<Translate android="true" ids="street_level_imagery"/>** — toont of verbergt de Panoramax-laag op de kaart.
- **<Translate android="true" ids="mapillary_menu_title_username"/>** — toont alleen foto's die door de geselecteerde bijdrager zijn gemaakt. Begin met het typen van een gebruikersnaam en kies deze uit de suggesties. Als er geen bijdrager met deze naam wordt gevonden, verschijnt de melding *<Translate android="true" ids="wrong_user_name"/>*.
- **<Translate android="true" ids="shared_string_date"/>** — toont alleen foto's die binnen de geselecteerde periode zijn gemaakt. Stel de datums *<Translate android="true" ids="mapillary_menu_date_from"/>* en *<Translate android="true" ids="shared_string_to"/>* in.
- **<Translate android="true" ids="mapillary_menu_title_pano"/>** — toont alleen 360°-foto's.
- **<Translate android="true" ids="mapillary_menu_title_tile_cache"/>** — tik op **<Translate android="true" ids="shared_string_reload"/>** om actuele gegevens voor de laag te laden. De geselecteerde filters blijven behouden.

Tik op **<Translate android="true" ids="shared_string_apply"/>** om de gefilterde foto's op de kaart te tonen, of op **<Translate android="true" ids="shared_string_reset"/>** om alle filters te wissen. De filters zijn voor alle profielen hetzelfde en blijven behouden nadat de app opnieuw is gestart.


## Fotoviewer {#photo-viewer}

![Panoramax-fotoviewer Android](@site/static/img/plugins/panoramax/panoramax_photo_viewer_andr.webp)

Wanneer u op een fotopunt op de kaart tikt, wordt de foto boven de kaart geopend. In de fotoviewer kunt u:

- Naar de vorige of volgende foto van de sequentie gaan, of de sequentie afspelen.
- De auteur, de datum waarop de foto is gemaakt en de licentie ervan bekijken.
- Een 360°-foto slepen om rond te kijken.

De geselecteerde foto wordt op de kaart gemarkeerd. De markering geeft aan waar de foto is gemaakt, en de kegel ervan toont de kijkrichting. Wanneer u van foto naar foto gaat of een 360°-foto draait, volgt de markering het beeld.

Om de foto op de website van Panoramax te openen, tikt u op de knop met drie puntjes (&#8285;) en selecteert u **<Translate android="true" ids="open_panoramax"/>**.

**Opmerking:** Zonder internetverbinding toont de viewer de melding *<Translate android="true" ids="panoramax_no_internet_desc"/>* Tik op **<Translate android="true" ids="retry"/>** nadat de verbinding is hersteld.


## Snelle actie {#quick-action}

De [Snelle actie](../widgets/quick-action.md) **Tonen / verbergen Panoramax** zet de Panoramax-laag met één tik aan of uit. U vindt deze in de categorie *Kaart configureren* van de snelle acties.


## Gerelateerde artikelen {#related-articles}

- [Online foto's](../map/popular_places.md#online-photos)
- [Mapillary](./mapillary.md)
- [Kaart configureren](../map/configure-map-menu.md)
- [Snelle actie](../widgets/quick-action.md)