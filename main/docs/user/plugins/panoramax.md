---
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

## Overview {#overview}

The Panoramax plugin shows street-level imagery from [Panoramax](https://panoramax.xyz/) as a layer on the OsmAnd map. Panoramax is a federated platform where contributors share openly licensed street-level photos. The layer shows where photos have already been taken, so you can preview a place before you go there or plan where new imagery still needs to be recorded.

An internet connection is required to view the layer and the photos.

Photos linked to a POI in OpenStreetMap with the [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax) tag are shown in the [Online photos](../map/popular_places.md#online-photos) section of the POI context menu, even when the Panoramax plugin is disabled.


## Required Setup Parameters {#required-setup-parameters}

To display Panoramax street-level imagery on the OsmAnd map:

1. Enable the [Panoramax plugin](../plugins/index.md#enable--disable) in the *Plugins* section of the *Main Menu*.
2. Turn on the [Panoramax layer](#enable-layer) for the required profile in the *Configure map* menu.


## Map Layer {#map-layer}

![Panoramax layer on the map Android](@site/static/img/plugins/panoramax/panoramax_map_layer_andr.webp)

The Panoramax layer appears on the map when you zoom in to street level:

- **Purple lines** — sequences, the routes along which a series of photos was taken.
- **Points** — individual photos. They appear on the lines as you zoom in further.

Tap a point to open the photo in the [Panoramax photo viewer](#photo-viewer). If a photo point overlaps another object on the map, select *<Translate android="true" ids="panoramax_image"/>* from the list of objects at this location.


### Enable Layer {#enable-layer}

![Panoramax layer in Configure map Android](@site/static/img/plugins/panoramax/panoramax_configure_map_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/>*

To display the layer, turn on the **<Translate android="true" ids="panoramax"/>** row in the *Show* section of the [Configure map](../map/configure-map-menu.md) menu. The layer is turned on or off separately for each profile.

Tap the three-dot button (&#8285;) next to the row to open the [layer settings](#data-filtering).


### Data Filtering {#data-filtering}

![Panoramax filters Android](@site/static/img/plugins/panoramax/panoramax_filters_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/> → &#8285;*

You can filter the layer to show only the photos you need:

- **<Translate android="true" ids="street_level_imagery"/>** — shows or hides the Panoramax layer on the map.
- **<Translate android="true" ids="mapillary_menu_title_username"/>** — shows only photos taken by the selected contributor. Start typing a username and pick it from the suggestions. If no contributor with this name is found, the *<Translate android="true" ids="wrong_user_name"/>* message appears.
- **<Translate android="true" ids="shared_string_date"/>** — shows only photos taken within the selected period. Set the *<Translate android="true" ids="mapillary_menu_date_from"/>* and *<Translate android="true" ids="shared_string_to"/>* dates.
- **<Translate android="true" ids="mapillary_menu_title_pano"/>** — shows only 360° photos.
- **<Translate android="true" ids="mapillary_menu_title_tile_cache"/>** — tap **<Translate android="true" ids="shared_string_reload"/>** to load up-to-date data for the layer. The selected filters are kept.

Tap **<Translate android="true" ids="shared_string_apply"/>** to show the filtered photos on the map, or **<Translate android="true" ids="shared_string_reset"/>** to clear all filters. The filters are the same for all profiles and are kept after the app restarts.


## Photo Viewer {#photo-viewer}

![Panoramax photo viewer Android](@site/static/img/plugins/panoramax/panoramax_photo_viewer_andr.webp)

When you tap a photo point on the map, the photo opens above the map. In the photo viewer, you can:

- Move to the previous or next photo of the sequence, or play the sequence.
- See the author, the date the photo was taken, and its license.
- Drag a 360° photo to look around.

The selected photo is marked on the map. The marker shows where the photo was taken, and its cone shows the viewing direction. When you move from photo to photo or turn a 360° photo, the marker follows the view.

To open the photo on the Panoramax website, tap the three-dot button (&#8285;) and select **<Translate android="true" ids="open_panoramax"/>**.

**Note:** Without an internet connection, the viewer shows the message *<Translate android="true" ids="panoramax_no_internet_desc"/>* Tap **<Translate android="true" ids="retry"/>** after the connection is restored.


## Quick Action {#quick-action}

The [Quick action](../widgets/quick-action.md) **Show / Hide Panoramax** turns the Panoramax layer on or off with one tap. You can find it in the *Configure map* category of quick actions.


## Related Articles {#related-articles}

- [Online Photos](../map/popular_places.md#online-photos)
- [Mapillary](./mapillary.md)
- [Configure Map](../map/configure-map-menu.md)
- [Quick Action](../widgets/quick-action.md)