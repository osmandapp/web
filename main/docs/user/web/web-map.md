---
sidebar_position: 3
sidebar_label: Map
title: Global Map on the Website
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

<!--
<InfoIncompleteArticle/>


:::info
The *[osmand.net/map](https://osmand.net/map/)* site is currently being developed and tested.  
**Therefore, the layout and operation of some functions on the site may be different from those described in this article.**

We created the [Discussion theme](https://github.com/osmandapp/OsmAnd/discussions/16567) on our GitHub so you can leave feedback there.
:::
-->


## Overview {#overview}

The OsmAnd web map is a global map based on [OpenStreetMap (OSM)](https://www.openstreetmap.org/) data. It allows users to view their own data, such as tracks and favorites, create navigation routes for any profile, and access additional features like weather, public GPX tracks, POIs, and Wikimedia images. Explore and customize your data experience directly in your browser.

![OsmAnd Web all](@site/static/img/web/web_map_all.png)


## Map Context Menu {#map-context-menu}

For opening it right click anywhere on the map. This menu includes the following actions:

<!--
- **Where am I** – Quickly find your current location on the map. This feature displays the nearest addresses to the selected point on the map.
-->

- **Open weather** – Access the [Weather menu](../web/web-weather.md) to view weather details.
- **Create new route** – Opens the [*Plan a route* tool](../web/web-navigation.md) with the selected location as the starting or destination point.
- **Add Favorite** –  Allows you to create and save a [favorite](../web/web-favorites.md#favorites-actions) at any point on the map for easy access.
- **Directions from** –  Sets the selected point as the [starting location](../web/web-navigation.md#start-a-route) for navigation.
- **Directions to** – Sets the selected point as the [destination for navigation](../web/web-navigation.md#start-a-route).
- **Copy coordinates** – Copies the coordinates of the selected point for external use.
- **Show regions** – Displays the regions associated with the selected location.

<!--
- **Add pin** – Places a pin to mark a location on the map. ([Example](https://osmand.net/map/?pin=37.546483,-77.446446#15/37.5458/-77.4470))

![Map Context menu](@site/static/img/web/map_context_menu.png)

Add pin option will be added back once it becomes available again.
-->

![Map Context menu](@site/static/img/web/map_context_menu_2_new.png)


## Selected Object {#selected-object}

When an object on the map (such as a POI, favorite, or navigation point) is selected, it is highlighted with a larger pin. Only one object can be selected at a time.

If the selected object is already visible on the screen, the map does not move. If it is outside the current view, the map centers on it without changing the zoom level.

The selected marker remains visible when zooming the map.

Nearby markers may be hidden to make the selected object easier to see.

When the [OsmAnd vector (interactive)](#map-type) map type is enabled, you can select objects directly on the map, including POIs, buildings, house numbers, and public transport stops. When you hover over a selectable object, the pointer changes to a pointing hand. Objects without a name or an icon, such as unnamed roads and footpaths, cannot be selected.

Selecting an object opens its details panel:

- **POI** — the panel shows the same information and quick actions as in [Search](web-search.md) results and the [POI overlay](#poi-overlay).
- **Object without POI data** — for example, a building or a house number. The panel shows the object type, address, and coordinates.
- **Public transport stop** — the panel can also include the Routes section with the transport type filter, as described in [Transport stops](#transport-stops).

If several objects are located at the selected point, the panel shows them one at a time. Use the arrows next to the close button to switch between them. The back arrow appears starting from the second object, and the forward arrow is inactive on the last one.

![Selected Object](@site/static/img/web/selected_object_favorite.png) ![Selected Object](@site/static/img/web/several_objects.webp)



## Configure Map Menu {#configure-map-menu}

The Configure Map menu allows you to manage the display settings for map data, such as POI layers, favorites, tracks, contour lines, terrain, and map type. This menu is available after you sign in to your OsmAnd account. To open it, click the button in the **top left corner** or access it through the **Menu**.

- [POI overlay...](#poi-overlay). Allows you to choose and show needed POI categories on the map.
- [Favorites](#favorites). Toggle the display of favorites on the map.
- [Tracks](#tracks). Contains GPX tracks visible on the map.
- [Transport stops](#transport-stops). Toggle the display of public transport stops on the map. 
- [Contour lines](#contour-lines). Toggle the display of contour lines on the map.
- [Terrain](#terrain). Enable or disable the terrain color scheme on the map.
- [OsmAnd vector (interactive) / OsmAnd raster (tiles)](#map-type). Shows the map type currently in use and lets you switch between the vector and raster map.

![Configure map menu](@site/static/img/web/configure_map_web_new_2.webp)


### POI overlay {#poi-overlay}

The POI overlay feature lets you display Points of Interest (POIs) on the map by selected categories. This is useful when you want to browse places directly on the map.

To open the overlay: *Configure map menu → POI overlay*...The overlay list contains 18 categories. You can enable one category or enable multiple categories in any combination. When at least one category is enabled, the overlay provides a **Deselect all** action to clear the selection at once.

**Note:** If you are looking for a specific place, you can also use the [**Search section**](web-search.md) on the map.

Once POIs are displayed, selecting a POI marker on the map opens its details panel that shows information available for that object. Depending on the POI, it can include: place name and type, address, contact fields, OSM-related identifiers and coordinates, reference links (Wikipedia, Wikidata), when present. 

For POIs that have online photos, the details panel shows an Online photos block with thumbnails. Show all opens a gallery view with the full photo list. In the photo viewer, OsmAnd Web displays photo metadata when available, including: date, author, license, and description.

In the POI details panel, quick actions are available from the action buttons:
- *Add to Favorites* — saves the POI to your Favorites.
- *Share* — generates a shareable link that opens the POI directly in OsmAnd Web. The link includes the POI name, type, and coordinates (pin).
- *Directions from* — sets the selected POI as the start point and opens the Route panel so you can choose a destination and profile.
- *Navigation* — sets the selected POI as the destination point for navigation.

![POIs menu](@site/static/img/web/poi_categories.png) ![POIs menu](@site/static/img/web/poi_photo_new.png)


### Favorites {#favorites}

With one click, you can toggle favorites on or off on the map. However, only favorites with [**Show on map enabled**](../web/web-favorites.md#manage-favorites) will be displayed.


### Tracks {#tracks}

This section contains a list of your [**GPX tracks visible on the map**](../web/web-tracks.md#visible-on-the-map) and **Recently Visible** tracks.

- You can toggle tracks on or off directly.  
- Switch tracks on or off from the **Recently Visible** list.  

Each track has a menu (⋮) with the following commands:

- **Hide track**: Hides the currently visible track from the map.  
- **Make track visible**: Displays a track from the Recently Visible list on the map.  
- **Appearance**: Opens the Appearance panel for a track from OsmAnd Cloud. Below this item, the menu shows recently used colors. Click a color to apply it to the track.
- **Rename**: Allows you to rename the track for easier identification.  
- **Duplicate**: Creates a copy of the track.
- **Share**: Opens the sharing screen (same as for [Favorites](../web/web-favorites.md#share)).
- **Download**: Saves the track to your local device.  
- **Delete**: Removes the track permanently from the list.

When you open a track, a panel with a top action bar is displayed. The bar shows the track name and provides quick access to actions. In addition to the three-dot menu commands, the top bar includes **Edit** and **Appearance**. For tracks from OsmAnd Cloud, Appearance opens a panel where you can change the track color and width (*Thin*, *Medium*, *Bold*, or *Custom* from 1 to 24) and turn *Direction arrows* and *Start/finish icons* on or off. The map shows a preview of the changes. Click **Apply** to save them. **Reset to default** returns the values from the GPX file; click **Apply** to save them.

The track panel includes the following tabs:

- Overview — shows general track information.
- Track — currently not implemented.
- Points — shows waypoints and route points grouped by type.

![Configure map menu Tracks](@site/static/img/web/configure_map_track_new.webp) ![Configure map menu Tracks](@site/static/img/web/configure_map_track_2_new.webp)

### Transport stops {#transport-stops}

The **Transport stops** option allows you to display public transport stops directly on the map. When enabled, stop markers appear across the map, representing locations where public transport routes stop. Selecting a transport stop opens a context panel with information about that stop and the transport routes that pass through it. The stop panel contains several sections.

**1. Stop information**

The top section shows basic information about the selected stop, including its name and location. Quick action buttons allow you to: *Add the stop to Favorites, Share a link to the stop, Start navigation from the stop, Set the stop as a destination*.

**2. Routes**

The Routes section lists all public transport routes that pass through the selected stop. Each item displays: the transport type, the route number, and the route name.

Selecting a route opens a route details panel showing additional information about that route, including the number of stops and the average interval between vehicles (when available).

The route details panel also displays the full list of stops along the route. The currently selected stop is highlighted, and you can select another stop to view its location on the map. Stops before the selected stop may be collapsed into a single item (for example “15 stops before”).

Navigation buttons allow you to move between stops along the route using the *Previous* and *Next* controls. When a stop is selected, its location is highlighted on the map. The selected route and its stops are also displayed on the map to help visualize the route direction.

**3. Transport type filter**

A transport type filter allows you to filter the routes shown in the list. By default, the filter is set to *All* and displays all available routes. You can select a specific transport type (for example Bus, Tram, or Subway) to show only routes of that type. The filter resets to *All* each time the stop panel is opened.

**4. Nearby routes**

The Nearby routes section may display additional routes located close to the selected stop. This helps you quickly discover alternative transport options in the surrounding area.

![Transport Stops](@site/static/img/web/configure_map_transport_stops.png)

### Contour lines {#contour-lines}

**Contour lines** show the shape of the terrain and its elevation. This is a paid feature, available with [Maps+ or OsmAnd Pro](https://osmand.net/docs/user/purchases/).

To display them, turn on the **Contour lines** switch in the Configure Map menu. The switch is off by default.

Contour lines are available on the [OsmAnd vector (interactive)](#map-type) map. If the raster map is selected, the item shows the *Available with vector maps* hint. Click it to change the map type to vector, then turn on the switch.

The level of detail depends on the map zoom, which is shown in the page URL after `#`:

- **Zoom 13** — contour lines appear on the map.
- **Zoom 14** — elevation labels appear, starting at 20 m or 200 ft intervals.
- **Zoom 15 and higher** — more detailed labels appear, starting at 10 m or 40 ft intervals.

Elevation is shown in feet if the selected [Units of length](#units) option uses feet, and in meters for all other options.

![Configure map menu Contour lines](@site/static/img/web/configure_map_contour_lines.webp)

### Terrain {#terrain}

The **Terrain** section is a paid feature, available with [Maps+ or OsmAnd Pro](https://osmand.net/docs/user/purchases/). To use this feature, you must first log in to your OsmAnd account.

In this section, you can:

- Choose a **color scheme** for terrain:
  - **Hillshade**
  - **Slope**
  - **Height**
- Adjust the visibility of the selected terrain layer from **0% to 100%**.

![Configure map menu Terrain](@site/static/img/web/configure_map_terrain.png)

### Map type {#map-type}

Select the map type item in the Configure Map menu to choose one of the following:

- **OsmAnd vector (interactive)** — the default map type. It shows detailed map data in a style similar to the OsmAnd app. On this map type, you can [select objects directly on the map](#selected-object).
- **OsmAnd raster (tiles)** — the map displayed as ready-made images. On this map type, you can select only markers displayed over the map, such as [Search](web-search.md) results, [POI overlay](#poi-overlay) markers, [favorites](#favorites), and [transport stops](#transport-stops).

The selected map type is saved and applied the next time you open the map. **Reset to default** in the Configure Map header switches the map back to **OsmAnd vector (interactive)**.

While the vector map is loading, a progress ring is displayed on the Configure Map button.

The vector map requires a browser with WebGL support. If WebGL is not available, the map automatically switches to **OsmAnd raster (tiles)**.


## Settings {#settings}

In the Web Planner, the *General settings* (Display language, Units of length, Unit of speed) are available for all users, whether you are signed in or not. Once you log in with your OsmAnd account, an additional OsmAnd Cloud section appears in the Settings panel. You can read about OsmAnd Cloud [here](./web-cloud.md).

### Language {#language}

To switch the interface language:

*Go to: Menu → ⚙ Settings → Display language*

![Web Language](@site/static/img/web/web_language.png)

### Units {#units}

*Go to: Menu → ⚙ Settings → Units of length*  
*Go to: Menu → ⚙ Settings → Unit of speed*

You can choose which units are used to display distance, elevation and speed on the map, in route details and in measurement tools. This helps you keep OsmAnd consistent with your usual habits or regional standards.

The **Units of length** option defines how horizontal distance and elevation are shown:
- Kilometers/meters.
- Miles/feet.
- Miles/meters.
- Miles/yards.
- Nautical miles/meters.
- Nautical miles/feet. 

For example, a distance of 10 km will be shown as about 6.21 mi if you choose one of the Miles/... options, or as about 5.40 nmi when Nautical miles/... is selected.

The **Unit of speed** option controls how current speed and speed limits are displayed:
- Kilometers per hour.
- Miles per hour.
- Meters per second.
- Minutes per mile.
- Minutes per kilometer.
- Nautical miles per hour (knots). 

For example, a speed of 90 km/h corresponds to 25 m/s or about 55.92 mph.

![Web Units](@site/static/img/web/web_units_len.png) ![Web Units](@site/static/img/web/web_units_spe.png)


<!--
## Map style {#map-style}

In this section of the menu, you can change the map style. You can read more about how to do this in the article [Vector Maps (Map Styles)](../map/vector-maps.md) for the OsmAnd app. The settings in the web version are no different.  
**Some examples:**

- Nautical map style

![OsmAnd Web Map Style](@site/static/img/web/web_map_style_nautical.png)

- Topo map style

![OsmAnd Web Favorites add](@site/static/img/web/web_map_style_topo.png)
-->


## URL Schemes {#url-schemes}

For easy use of the OsmAnd web service (and application), you can take advantage of direct links. These are special URLs that allow you to transfer location data and include details about pins, tracks, weather, and more.

These URLs can be copied and shared using any medium supported by your device and are compatible with both the Android and iOS versions of OsmAnd.

1. **URL with a pin on the map:**

  https://osmand.net/map/?pin=52.491143,7.116394#9/52.3924/6.3116

  ![OsmAnd Web Create Track](@site/static/img/plan-route/web_url_pin.png)

  The map opens centered on the pin. The zoom level is taken from the part of the URL after `#`. If the URL has no such part, the map opens at zoom level 9. This also applies to links created with the *Share* button in the [POI Context Menu](../web/web-search.md#poi-actions).

2. **URL without a pin on the map:**

  https://osmand.net/map/#9/52.3924/6.3116

  ![OsmAnd Web Create Track](@site/static/img/plan-route/web_url_without.png)

3. **URL with navigation:** `osmand.net/map/navigate`

  https://osmand.net/map/navigate/?start=52.236210,5.119629&finish=52.412472,4.855957&type=osmand&profile=car&pin=52.491143,7.116394#9/52.3873/5.2570

  ![OsmAnd Web Create Track](@site/static/img/plan-route/web_url_track.png)

Depending on the specified parameters, URL strings can contain:

- **latitude**: latitude value as a number.  
- **longitude**: longitude value as a number.  
- **start-finish**: coordinates for navigation.  
- **profile**: navigation profile (e.g., car, bike).  
- **zoom**: zoom level.

4. **Weather**&nbsp; – &nbsp;`osmand.net/map/weather`

***For example***, you can directly access the weather page with specified coordinates:  
    [`https://osmand.net/map/weather/#9/52.2394/21.0362`](https://osmand.net/map/weather/#9/52.2394/21.0362)

5. **Account**&nbsp; – &nbsp;`osmand.net/map/account`

6. **Configure Map**&nbsp; – &nbsp;`osmand.net/map/configure/`

7. **Tracks**&nbsp; – &nbsp;`osmand.net/map/mydata/tracks`

8. **Favorites**&nbsp; – &nbsp;`osmand.net/map/mydata/favorites`

9. **Settings**&nbsp; – &nbsp;`osmand.net/map/settings`

10. **Plan a Route**&nbsp; - &nbsp;`osmand.net/map/plan`

11. Direct link to the current [**Explore page**](https://osmand.net/docs/user/web/web-search#explore)&nbsp; - &nbsp;`osmand.net/map/search`

12. **POI details**&nbsp; – &nbsp;`osmand.net/map/poi/`

13. **Map object without POI data** (for example, a building)&nbsp; – &nbsp;`osmand.net/map/obj/`


## Related Articles {#related-articles}

- [Map Context Menu](../map/map-context-menu.md)
- [OsmAnd Account](./web-cloud.md)
- [Tracks](./web-tracks.md)
- [Favorites](./web-favorites.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)

