---
sidebar_position: 3
title:  Astronomy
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


## Overview {#overview}

:::tip Purchase
Astronomy plugin is a [paid feature](../purchases/index.md).  
:::

The Astronomy plugin displays a sky overlay with stars, constellations, the Sun, the Moon, and planets directly on the map. It uses an offline celestial catalog to calculate and display the current and future positions of celestial objects. The plugin also allows users to explore the night sky, identify objects, and plan observations by viewing their paths across the sky.

The plugin works fully offline using built-in star catalogs, allowing sky exploration even without an internet connection.


## Required Setup Parameters {#required-setup-parameters}
  
The following settings are required to display Astronomy overlay:

1. Enable [**Astronomy** plugin](../plugins/index.md#enable--disable) from the *Plugins* section of the *Main Menu*
2. Use **Menu → Star map** to open dedicated screen with star sky, settings and time controls.
3. Select **time and date** using the controls on the Star map screen.
4. Adjust what is shown on the Star map using [**Configure View**](#configure-view) — for example, toggle visible objects and rendering aids.
5. Tap the **Close (X)** button at the top of the Star map screen to exit Star map and return to the Earth map.

On Android, the plugin works with both Map rendering engines but performs best in OpenGL mode.

## Star Map Screen {#star-map-screen}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

**Go to:** *Enabled plugin → <Translate android="true" ids="shared_string_menu,star_map"/>* 

![Star map screen](@site/static/img/plugins/starwatcher/view_new_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

**Go to:** *Enabled plugin → <Translate ios="true" ids="shared_string_menu,star_map"/>* 

![Star map screen](@site/static/img/plugins/starwatcher/view_ios.webp)

</TabItem>

</Tabs>  

The dedicated **Star map screen** shows interactive celestial dome with stars, constellations, planets, Sun and Moon paths. At the bottom of the screen, you can access the following controls: 
- [**Search**](#search) — opens the Search screen where you can search for celestial objects and browse sky catalogs and categories. 
- **Time and date** — lets you change the date and time to observe the sky at different moments in the past or future. This is useful for planning observations, tracking object movement, or learning how the sky changes over time. If you set a custom date/time, the chip shows the full date and time, and a reset button appears next to it to return to the current system time.
- **<Translate android="true" ids="magnitude_filter"/>** — allows you to limit which stars are displayed based on their brightness. Use the slider to set the maximum magnitude value. Lower values show only the brightest stars, while higher values reveal dimmer stars and deep-sky objects. This helps reduce visual clutter or simulate what is visible to the naked eye.
- **<Translate android="true" ids="zoomIn"/> / <Translate android="true" ids="zoomOut"/>** — change the Star map scale smoothly, one step per tap. The buttons are shown on Android tablets and on Mac, in one column above the <Translate android="true" ids="magnitude_filter"/> button.
- [**<Translate android="true" ids="astro_configure_view"/>**](#configure-view) — opens display settings that control how objects, paths, and reference lines are shown on the Star map.

The screen renders the full sky hemisphere above your location, aligned with the compass direction. The Star map can be rotated manually by dragging the screen. After a quick swipe, the sky keeps moving for a moment and then gradually slows down. Manual rotation of the Star map does not affect the orientation of the Earth map. The Earth map always follows the [map orientation mode](../map/interact-with-map.md#map-orientation-modes) selected in your settings. Tap celestial objects for details like magnitude, rising/setting times or paths.

The Star map keeps its last view. When you open it again, including after restarting the app, it shows the same direction and zoom level as when you closed it.

The Star map can also align with your device orientation when compass mode is enabled. In this mode, the sky rotates according to the device's accelerometer and compass sensors, allowing you to explore the sky by physically moving your phone.


## Context Menu {#context-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Context Menu](@site/static/img/plugins/starwatcher/context_menu_view.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Context Menu](@site/static/img/plugins/starwatcher/context_menu_view_ios.webp)

</TabItem>

</Tabs> 

The **Context Menu** provides detailed information about celestial objects and tools for observing them. It opens when you tap a celestial object on the Star map.

When an object is selected, it is highlighted on the Star map with a red circle marker. Its daily motion is also visualized by an hour ring (00–23), showing where the object will appear in the sky at each hour of the local day and the direction of its movement.

The Context Menu appears at the bottom of the screen and contains object information, quick actions, and tabs for exploring the object's visibility and observation schedule.

### Object Information {#object-information}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Object Information](@site/static/img/plugins/starwatcher/object_view_new.png) ![Object Information](@site/static/img/plugins/starwatcher/object_view_2.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Object Information](@site/static/img/plugins/starwatcher/object_view_ios.webp) ![Object Information](@site/static/img/plugins/starwatcher/object_view_2_ios.webp)

</TabItem>

</Tabs>

The top section of the Context Menu displays the object's name and classification. Below the name, the object type and its parent constellation or group are shown. For example:
- **Beta Ursae Minoris** — Star • Ursa Minor
- **<Translate android="true" ids="astro_name_moon"/>** — Satellite • Earth
- **<Translate android="true" ids="astro_name_jupiter"/>** — Planet • Solar system

Quick information blocks display key observational parameters:  
- <Translate android="true" ids="astro_rise"/> – the time when the object rises above the horizon.
- <Translate android="true" ids="astro_set"/> – the time when the object sets below the horizon.
- <Translate android="true" ids="shared_string_azimuth"/> – the object's direction relative to north (0°–360°).
- <Translate android="true" ids="altitude"/> – the object's height above the horizon.
- <Translate android="true" ids="shared_string_magnitude"/> – the brightness of the object as seen from Earth. 
- Distance (*iOS only*) – the distance from Earth to the selected celestial object.

These values update dynamically based on the selected time and the user's location.

Below the quick information blocks, the menu may also include additional information and resources about the object:
- <Translate android="true" ids="astro_offline_knowledge_base_title"/> – Allows you to download an extended database with Wikipedia articles and deep sky catalogues for offline use. After downloading, detailed information about celestial objects can be viewed directly in the app without an internet connection.
- <Translate android="true" ids="read_on_wiki"/> – Opens the object's Wikipedia article. If the article is available in other languages, a language button with the current language code (for example, `En`) appears in the article. Tap it to choose another language from the list.
- <Translate android="true" ids="astro_designations"/> – Shows alternative names and catalogue identifiers for the object (for example, HD, HIP, NGC). This section is available for objects that have catalog entries, such as stars and deep sky objects. If the object does not have a common name, one of these designations is used as the primary name.
- <Translate android="true" ids="online_photos"/> – Displays available photos related to the selected celestial object.

### Actions {#actions}

Below the object information, the Context Menu provides several actions for interacting with the selected celestial object:
- **<Translate android="true" ids="shared_string_save"/>** – Adds the object to your Favorites list for quick access.
- **<Translate android="true" ids="astro_locate"/>** – Centers the selected object on the Star map.
- **<Translate android="true" ids="astro_direction"/>** – Shows the direction to the object on the map, helping you orient yourself while observing the sky.
- **<Translate android="true" ids="astro_path"/>** – Displays the object's daily trajectory across the sky, allowing you to see how it moves during the day.

### Visibility Graph {#visibility-graph}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Visibility Graph](@site/static/img/plugins/starwatcher/visibility_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Visibility Graph](@site/static/img/plugins/starwatcher/visibility_ios_new.webp)

</TabItem>

</Tabs>

The **Visibility** tab shows how the selected object moves across the sky during a 24-hour period.

The graph displays the object's altitude above the horizon over time.

- The horizontal axis represents time from 12:00 to 12:00 the next day.
- The vertical axis represents altitude from −30° to +90°.

The colored curve shows the object's altitude throughout the day. An up arrow on the graph marks the object's rise, and a down arrow marks its set.

The background of the graph represents the state of the sky and changes depending on the Sun's position. This helps identify when observations are possible.

The colors represent different sky conditions:  
- light blue — daytime
- darker blue — twilight
- dark blue / black — night

The color of the object's trajectory also reflects its altitude:  
- yellow – high in the sky (best visibility)
- orange – medium altitude
- red – close to the horizon
- purple – below the horizon (not visible)

A movable indicator allows you to explore the object's position at different times. When the indicator is moved, the current time, altitude, and azimuth values are updated. The azimuth value also includes the corresponding compass direction (for example, 354° Az (N)).

Below the graph, important observation events are displayed: 
- **<Translate android="true" ids="astro_rise"/>** – when the object rises above the horizon.
- **<Translate android="true" ids="astro_culmination"/>** – when the object reaches its highest altitude.
- **<Translate android="true" ids="astro_set"/>** – when the object sets below the horizon. If the object never rises or never sets, the corresponding values are hidden.

The graph opens with the indicator positioned at the current system time. The location used for calculations is shown below the graph. The location is displayed as a city name. On iOS, the city name is followed by the time zone of the displayed times, for example, `Canberra · Kyiv time (UTC+2)`. All times on the Visibility tab are shown in your device's time zone. If the clocks change during the displayed day, both UTC offsets are shown, for example, `UTC+3 → UTC+2`.

### Observation Schedule {#observation-schedule}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Observation Schedule](@site/static/img/plugins/starwatcher/schedule_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Observation Schedule](@site/static/img/plugins/starwatcher/schedule_ios_new.webp)

</TabItem>

</Tabs>

The **Schedule** tab displays the visibility of the selected object for the current week. Each row represents one day and includes:  
- the day of the week
- the date
- rise time
- set time. If the set time occurs on the next day, it is marked with ⁺¹
- a small visibility graph for that day

The mini graph shows when the object is visible during the day and how its altitude changes. The colored section of the bar represents the period when the object is above the horizon. The mini graph represents the time range from 00:00 to 23:59 for the selected day.

You can navigate between weeks using the arrow buttons in the Schedule header. The calendar button allows you to return to the current week.

On iOS, the note below the schedule shows the time zone of the displayed times, for example, `Kyiv time (UTC+3)`. All times on the Schedule tab are shown in your device's time zone. If the clocks change during the displayed week, both UTC offsets are shown.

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

## AR Star Finding (Camera Mode) {#ar-star-finding}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![AR View](@site/static/img/plugins/starwatcher/ar_view_android.webp)

**Go to:** *Enabled plugin → <Translate android="true" ids="shared_string_menu,star_map"/> → AR mode* 

</TabItem>

<TabItem value="ios" label="iOS">

![AR View](@site/static/img/plugins/starwatcher/ar_view_ios.webp)

**Go to:** *Enabled plugin → <Translate ios="true" ids="shared_string_menu,star_map"/> → AR mode*

</TabItem>

</Tabs>

The **Astronomy** layer works with your **device camera** to enable **Augmented Reality (AR) stargazing**. Point your phone camera at the real night sky and see stars, planets, constellations, Sun/Moon overlaid in real-time.

**How AR Star Finding works:**
- **Live camera view** shows real sky with transparent astronomical overlays aligned to horizon/compass.
- **Move camera** to scan sky — objects highlight when they appear in your field of view.
- **Tap highlighted objects** to see azimuth, altitude, magnitude, rise/set times, and open the corresponding Wikipedia article.
- **Compass calibration** required for accurate alignment (wave phone in figure-8 if needed).

The AR mode uses device sensors (gyroscope, accelerometer, and compass) to align celestial objects with the real sky.

**Perfect for:**
- Identifying faint stars/planets invisible to naked eye.
- Locating constellations by moving phone across sky.
- Real-time sky navigation during hikes or camping.


## Configure View {#configure-view}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Configure View](@site/static/img/plugins/starwatcher/half_state_new.png) ![Configure View](@site/static/img/plugins/starwatcher/full_state.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Configure View](@site/static/img/plugins/starwatcher/half_state_ios.webp) ![Configure View](@site/static/img/plugins/starwatcher/full_state_ios.webp)

</TabItem>

</Tabs>

**<Translate android="true" ids="astro_configure_view"/>** allows you to control how the Star map is displayed by enabling or disabling visual modes, objects, and rendering aids.

To open Configure View, tap the Configure View button in the bottom-right corner of the Star map screen. The button is represented by a layer-style icon (stacked shapes), indicating display and layer settings. Configure View opens in a *Half state*, showing the main display options. Swipe the panel upwards to expand it into *Full state* and access all available settings. To close Configure View, swipe the panel downwards once to return to the Half state, swipe downwards again to close it completely, or tap anywhere on the map outside the panel. You also can tap the Close (X) button in the top-right corner of the panel.

### Modes and Actions {#modes-and-actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Configure View](@site/static/img/plugins/starwatcher/view_with_map_new.png) ![Configure View](@site/static/img/plugins/starwatcher/red_filter_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Configure View](@site/static/img/plugins/starwatcher/view_with_map_ios.webp) ![Configure View](@site/static/img/plugins/starwatcher/red_filter_ios.webp)

</TabItem>

</Tabs>

This section controls the main display modes of the Star map.

- **<Translate android="true" ids="map_2d"/> / <Translate android="true" ids="map_3d"/>**. Switches between a celestial path view (2D), which shows the sky as a projected dome with object paths, and a globe-style sky view (3D) representing the celestial sphere.
- **<Translate android="true" ids="shared_string_map"/>**. Enables an additional Earth map view displayed below the Star map, allowing you to relate celestial objects to your real geographic surroundings.
- **<Translate android="true" ids="red_filter"/>**. Applies a red color filter to the entire screen to reduce light pollution and preserve night vision during dark-sky observations. On Android, the status bar and navigation bar are hidden while the filter is on, except in Search. Swipe from the edge of the screen to show them for a moment.

### Visible Objects {#visible-objects}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Configure View](@site/static/img/plugins/starwatcher/solar_system.png) ![Configure View](@site/static/img/plugins/starwatcher/constellations.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Configure View](@site/static/img/plugins/starwatcher/solar_system_ios.webp) ![Configure View](@site/static/img/plugins/starwatcher/constellations_ios.webp)

</TabItem>

</Tabs>

This section lets you choose which types of celestial objects are shown on the Star map.

| Object | Description |
|-------|-------------|
| <Translate android="true" ids="astro_solar_system"/> | Displays the Sun, Moon, and visible planets. |
| <Translate android="true" ids="astro_constellations"/> | Shows constellation lines and patterns formed by stars. |
| <Translate android="true" ids="astro_stars"/> | Displays individual stars visible on the Star map. |
| <Translate android="true" ids="astro_nebulas"/> | Shows nebula objects where available. |
| <Translate android="true" ids="astro_star_clusters"/> | Displays star clusters as separate celestial objects. |
| <Translate android="true" ids="astro_deep_sky"/> | Toggles deep-sky objects such as galaxies, galaxy clusters, and black holes. |

### Personal Display Options {#personal-display-options}

**Personal display options** control additional visual aids related to user focus and observation.

| Option | Description |
|-------|-------------|
| <Translate android="true" ids="astro_direction"/> | Shows a directional indicator to help orient your view. |
| <Translate android="true" ids="astro_daily_path"/> | Displays the daily path of selected celestial objects across the sky. |
| <Translate android="true" ids="shared_string_favorites"/> | Highlights or displays objects marked as favorites. |

### Rendering Aids {#rendering-aids}

**Rendering aids** add reference lines and grids to help orient the Star map.

| Aid | Description |
|-------|-------------|
| <Translate android="true" ids="azimuthal_grid"/> | Adds an azimuth-based grid for horizontal sky orientation. |
| <Translate android="true" ids="meridian_line"/> | Displays the meridian line crossing the sky from north to south. |
| <Translate android="true" ids="equatorial_grid"/> | Shows the celestial equatorial coordinate grid. |
| <Translate android="true" ids="ecliptic_line"/> | Displays the ecliptic line representing the apparent path of the Sun. |
| <Translate android="true" ids="equator_line"/> | Displays the Earth's equatorial projection on the celestial sphere, helping visualize the Earth's rotation relative to the sky. |
| <Translate android="true" ids="galactic_line"/> | Shows the plane of the Milky Way galaxy across the sky, indicating the main direction of the galactic disk. |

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

## Search {#search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Search](@site/static/img/plugins/starwatcher/explore_screen.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Search](@site/static/img/plugins/starwatcher/explore_screen_ios.webp)

</TabItem>

</Tabs>

The **Search** feature (**Explore** on iOS) in the Astronomy plugin allows you to find celestial objects, explore sky categories, and access observation data. To open Search, tap the Search button on the Star map. This opens the Search screen, which provides several sections for discovering and organizing celestial objects. The Search screen includes the following sections:

**1. Watch now**

The Watch now section highlights celestial objects that are visible right now or tonight. This section acts as a recommendation tool, showing objects that are best suited for observation based on your current location and time.

**2. Solar and Lunar eclipses** (*Android only*)

The [Solar eclipse](#solar-eclipse) and [Lunar eclipse](#lunar-eclipse) tools allow you to explore worldwide eclipse events, view their progression over time, and check eclipse visibility on the map.

**3. Categories**

The Categories section allows you to browse objects by type: Solar system, Constellations, Stars, Nebulas, Star clusters, and Deep sky. Each category opens a list of objects with key information: object name, type or constellation, magnitude (brightness), and rise or set time (if applicable).

### Solar Eclipse (Android only) {#solar-eclipse}

![Solar Eclipse](@site/static/img/plugins/starwatcher/solar_eclipse_andr.webp) ![Solar Eclipse](@site/static/img/plugins/starwatcher/solar_eclipse_path_andr.webp)

The **Solar Eclipse Explorer** allows you to explore past and upcoming solar eclipses around the world. It combines the Star Map with an interactive timeline and map visualization to show how an eclipse develops at different locations.

The Solar Eclipse Explorer includes the following features:

- **Eclipse navigation**. Use the Previous and Next buttons to switch between available solar eclipses.
- **Timeline**. The timeline displays the start, maximum, and end of the eclipse. Move the slider to view the eclipse at any moment during the event. All eclipse information is updated automatically for the selected time.
- **Eclipse information**. The information panel displays: eclipse type, current date and time, eclipse obscuration, Sun altitude, and map center coordinates. The displayed information is calculated for the current map center.
- **Eclipse path**. Tap Fit eclipse path to center the map on the eclipse path. Tap *Show map* or *Hide map* to display or hide the eclipse path on the map. The eclipse path shows where the eclipse is visible and how the Moon's shadow moves across the Earth's surface.

:::warning

Never look directly at the Sun without appropriate solar-viewing protection. Eclipse times are estimates.

:::

### Lunar Eclipse (Android only) {#lunar-eclipse}

![Lunar Eclipse](@site/static/img/plugins/starwatcher/lunar_eclipse_andr.webp) ![Lunar Eclipse](@site/static/img/plugins/starwatcher/lunar_eclipse_path_andr.webp)

The **Lunar Eclipse Explorer** allows you to explore worldwide lunar eclipses and observe how the Moon passes through the Earth's shadow.

The Lunar Eclipse Explorer includes the following feature:

- **Eclipse navigation**. Use the Previous and Next buttons to switch between available lunar eclipses.
- **Eclipse types**. The explorer supports: Penumbral eclipses, Partial eclipses, and Total eclipses
- **Timeline**. The timeline displays the start, maximum, and end of the eclipse. Markers on the timeline indicate the different stages of the eclipse. Move the slider to observe the eclipse at any point during the event.
- **Eclipse information**. The information panel displays: eclipse phase, eclipse obscuration, Moon altitude, and map center coordinates. The displayed information is calculated for the current map center.
- **Visibility map**. Tap *Fit visibility* to center the map on the eclipse visibility area. Tap *Show map* or *Hide map* to display or hide the visibility layer. The visibility layer highlights regions where the Moon is above the horizon during the eclipse.

:::warning

Shadow colors and brightness are schematic and intended for visualization only.

:::

### Sorting and Filters {#sorting-and-filters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Sorting](@site/static/img/plugins/starwatcher/sorting.png) ![Filters](@site/static/img/plugins/starwatcher/filters.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Sorting](@site/static/img/plugins/starwatcher/sorting_ios.webp) ![Filters](@site/static/img/plugins/starwatcher/filters_ios.webp)

</TabItem>

</Tabs>

Tap the search bar to open the full search interface. You can refine results using sorting and filtering options.

You can sort objects by:  
- Name (A–Z or Z–A)
- <Translate android="true" ids="astro_sort_brightest_first"/>
- <Translate android="true" ids="astro_sort_faintest_first"/>
- <Translate android="true" ids="astro_sort_rises_soonest"/>
- <Translate android="true" ids="astro_sort_sets_soonest"/>

Filters help narrow down visible objects.

**Visibility**  
- <Translate android="true" ids="astro_filter_show_all"/> — displays all objects
- <Translate android="true" ids="astro_filter_visible_now"/> — objects currently above the horizon
- <Translate android="true" ids="astro_filter_visible_tonight"/> — objects visible between sunset and sunrise

**Additional filters**  
- <Translate android="true" ids="astro_filter_naked_eye"/> — shows only objects with magnitude ≤ 6

**Categories**  
You can filter results by object type. Selecting specific categories automatically disables the All option.

### My Data {#my-data}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![My Data](@site/static/img/plugins/starwatcher/my_data_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![My Data](@site/static/img/plugins/starwatcher/my_data_ios.webp)

</TabItem>

</Tabs>

The My Data section contains objects that the user has interacted with. This section includes three lists:

- <Translate android="true" ids="shared_string_favorites"/> — objects saved from the context menu.
- <Translate android="true" ids="astro_daily_path"/> — objects for which the daily motion path is enabled.
- <Translate android="true" ids="astro_directions"/> — objects with an active direction indicator on the Star map.

Selecting an item opens the object's context menu.

### Catalogs {#catalogs}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Catalogs](@site/static/img/plugins/starwatcher/catalogs_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Catalogs](@site/static/img/plugins/starwatcher/catalogs_ios.webp)

</TabItem>

</Tabs>

The Catalogs section provides access to astronomical catalogs available in the Astronomy plugin.

Catalogs contain large collections of celestial objects such as stars, galaxies, nebulae, and star clusters. Opening a catalog displays a list of objects included in that catalog.

## Related Articles {#related-articles}

- [Interact with Map](../../user/map/interact-with-map.md)
- [Global Settings](../../user/personal/global-settings.md)
- [Vector Maps](../../user/map/vector-maps.md)


