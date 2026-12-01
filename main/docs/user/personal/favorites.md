---
sidebar_position: 7
title:  Favorites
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

**Favorites** OsmAnd's feature allows you to create bookmarks (notes) on the map. These favorite points are displayed as yellow stars by default, but you can fully customize them with different colors, shapes, and icons. Favorites are grouped into a dedicated map layer, which becomes visible from the *6th zoom level*.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favorites introduction android](@site/static/img/personal/favorites_intro_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Favorites introduction ios](@site/static/img/personal/favorites_intro_ios.png)

</TabItem>

</Tabs>


## Favorite Point {#favorite-point}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favotires layer Android](@site/static/img/map/favorites_layer.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Favotires layer iOS](@site/static/img/map/favorites_layer_ios.png)

</TabItem>

</Tabs>

Favorites are part of a special map layer, and you can [show or hide](../map/point-layers-on-map.md#favorites) them along with their [names](../map/point-layers-on-map.md#favorite-and-poi-names) on the map. Tapping a favorite point opens the [Context menu](../map/map-context-menu.md#favorites--track-points-from-the-group), allowing you to view details and [edit or delete](../map/map-context-menu.md#add--edit-favorite) the point.


### Create {#create}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favorite add description Android](@site/static/img/personal/favorite_add_descr_android.png)  ![Favorite group Android](@site/static/img/personal/favorite_group_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Favorite add description iOS](@site/static/img/personal/favorite_add_descr_ios.png)  ![Favorite group iOS](@site/static/img/personal/favorite_group_ios.png)

</TabItem>

</Tabs>

To add a favorite point:

1. Select a [POI](../map/point-layers-on-map.md#points-of-interest-pois) or a structure on the map.  
    Short tap for a POI or long tap for a general map point.
2. Select [Add (☆)](../map/map-context-menu.md#add--edit-favorite) from the map context menu.

When adding a point from OSM data, the relevant POI information is automatically included. You can also create a favorite by [long-tapping](../map/map-context-menu.md#select-any-point-long-tap) any map location.

***Fields for a Favorite point:***

- **Name** — A unique name within the group (*Required*).
- **Address** and **Description** (*Optional*).
- **Group** — Select from an existing [Favorite group](#manage-favorites) or create a new one. On Android, you can also select a subfolder within a group or create a new one. Nested folders are displayed using their full path (for example, *Travel* / *Italy* / *Rome*).
- **Visual customization** — Icon, color, shape can either match the default [group appearance](#change-group-appearance) or be customized individually.
- **Media** (*Android only*) — Attach photos, videos, audio recordings, or images from your Gallery or Files.

**NOTE:** If the Favorites layer is disabled in [Configure map](../map/configure-map-menu), adding a new favorite point automatically enables the layer to make the newly added favorite visible on the map.


### Edit / Replace / Delete {#edit--replace--delete}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favorite edit Android](@site/static/img/personal/favorite_edit_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Favorite edit iOS](@site/static/img/personal/favorite_edit_ios.png)

</TabItem>

</Tabs>

To modify a favorite point:

1. [Tap](../map/map-context-menu.md#select-an-object-single-tap) the favorite on the map or go to [My Favorites](#manage-favorites).
2. Choose **Edit favorite** from the [*map context menu*](../map/map-context-menu.md#add--edit-favorite).

***Options available:***

- **Edit details** — Name, icon, group, address, description, and attached media.
- **Replace location** — Replace another point with this one. Useful for updating a specific point (e.g. *My parked car*) or creating a new one.
- **Delete** — Remove the favorite using the delete option, accessible through the Edit menu or via the delete button on Android.


### Favorite Icons {#favorite-icons}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Go to: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>* → *Choose favorite* → *<Translate android="true" ids="favourites_context_menu_edit,select_icon_profile_dialog_title"/>*

![My places favorites android](@site/static/img/personal/favorite_icon_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Go to: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>* → *Choose favorite* → *<Translate ios="true" ids="ctx_mnu_edit_fav,select_icon_profile_dialog_title"/>*

![my_places_ios](@site/static/img/personal/favorite_icon_3_ios.png)

</TabItem>

</Tabs>

The **Select icon** screen groups icons by [category](../search/search-poi.md#categories-and-their-filters). A row of category chips at the top lets you jump straight to a category's section in the list below. Tap the magnifying glass icon to find an icon by name or keyword.

- *Last used* — Recently selected icons appear in their own section for quick reuse.
- *Special* — A set of general-purpose icons (star, flag, marker, heart, camera, and others) not tied to a specific category.


### Special Favorites (Personal) {#special-favorites-personal}

The *Personal folder* contains special points like **<Translate android="true" ids="favorite_home_category"/>** and **<Translate android="true" ids="work_button"/>**, often used in [navigation](../navigation/setup/route-navigation.md#select-start-point). This folder does not have a *three-dot menu*, and its parameters cannot be changed.


### Media (Android only) {#media}

![Media](@site/static/img/personal/media_actions.webp) ![Media](@site/static/img/personal/media_menu.webp)

The Media section allows you to attach photos, videos, audio recordings, and images to a favorite point. Media can be added while creating a favorite, later from the Edit favorite screen, or directly from the favorite's context menu. To attach media tap the *+* button on the Edit favorite screen or *Add* in the context menu and choose one of the available options:
- **Take a photo** — Capture a new photo with the device camera.
- **Take a video note** — Record a new video.
- **Take an audio note** — Record an audio note. If OsmAnd does not have permission to record audio, your device asks you to allow it.
- **Choose from Gallery** — Select an existing image from your device.
- **Choose from Files** — Select an image from the file system.

After media is attached, it appears in the Media card in the favorite context menu. If no media is attached, the card shows *No media* and an *Add* button. The same Media card is also available for [Waypoints](../map/tracks/track-context-menu.md#points--waypoints).

Audio, video, and photo notes created with the [Media plugin](../plugins/audio-video-notes.md) are also saved as favorites with attached media. All media attached to favorites is also available in the [Media tab](../personal/myplaces.md#media) of My Places.

The Media card displays previews of attached items. The displayed items follow the selected sorting order. Tap *Show all* to open the complete gallery. The gallery displays all media attached to the selected favorite.

Tap any item to open it in full-screen view. Photos and videos can be viewed directly, while audio recordings include playback controls.

The gallery includes the following options:
- **Sorting** — Tap the sorting bar at the top to choose the order: Nearest, Last modified, Name A - Z, Name Z - A, Newest date first, Oldest date first, Longest duration first, or Shortest duration first.
- **Summary** — Below the items, the gallery shows the number of photos, videos, and audio notes and their total size.
- **+ button** — Add new media.
- **Edit** (pencil icon) — Enter selection mode. You can also long tap any item.

In selection mode, tap items to select them or use Select all. The three-dot menu offers:
- **Export** — Export the selected media files.
- **Delete** — Remove the selected media from the favorite. Media stored by OsmAnd and not attached to any other item is also deleted from the device.

Media captured in OsmAnd is named using the pattern `Type_YYYY-MM-DD_HH-mm-ss_location.ext`, for example `Photo_2026-10-01_09-36-45_0hZTCM5Q--.jpg`. The name contains the media type, the date and time of creation, and the location where the media was captured, encoded as an [OSM Shortlink](https://wiki.openstreetmap.org/wiki/Shortlink).

## Manage Favorites {#manage-favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Go to: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![My places favorites android](@site/static/img/personal/my_places_android_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

Go to: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>*

![my_places_ios](@site/static/img/personal/my_places_ios_new.png)

</TabItem>

</Tabs>

The **Favorites** section lets you:

- [Search](#order--sorting--search) for specific favorites or groups. On iOS, favorite groups (folders) are organized into three sections: **Pinned**, **Visible**, and **Hidden**. Empty sections are not displayed.
- [Bulk operations](#bulk-edit--delete) — Share, move, or delete multiple favorites at once.

### Order / Sorting / Search {#order--sorting--search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favorites android](@site/static/img/personal/favorites_points_sorting.webp) ![Favorites android](@site/static/img/personal/favorites_folders_sorting.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Favorites iOS](@site/static/img/personal/favorites_points_sorting_ios.webp) ![Favorites iOS](@site/static/img/personal/favorites_folders_sorting.webp)
</TabItem>

</Tabs>

- **Sorting** — Favorite folders and points can be sorted using the available sorting options in the list menu. For favorite points, the following options are available: *Name A – Z*, *Name Z – A*, *Last modified*, *Nearest to current location*, *Nearest to map center*, *Newest date first*, and *Oldest date first*. For favorite folders, the following options are available: *Name A – Z*, *Name Z – A*, *Last modified*, *Newest date first*, and *Oldest date first*. By default, items are sorted by Name A – Z. Pinned folders are always displayed at the top of the list. They are visually separated from the rest of the folders by a divider. 
- **Searching** — You can use [Global search](../search/search-all.md) to find favorites by name. To search only within the Favorites list in the My Places tab, tap the *Search* (magnifying glass) icon.


### Bulk Edit / Delete {#bulk-edit--delete}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favorites actions android](@site/static/img/personal/favorites_group_actions.png) ![Favorites action delete android](@site/static/img/personal/favorites_actions.png)

To manage multiple favorites or folders, enter *Selection mode*. You can open Selection mode in two ways:
- Tap the *three-dot menu* in the top-right corner and choose *Select*.
- Long tap a favorite point or folder.

When Selection mode is enabled, checkboxes appear next to items in the list. Select the required favorites or folders by tapping the checkboxes. To select all items in the list, tap the Select all icon in the top-right corner.

The available actions depend on the selected item type. When folders are selected, the following actions are available:
- **Share** — Export selected folders as a Favorites GPX file.
- **Delete** — Remove the selected folders.

When favorite points are selected, the following actions are available:
- **Move** — Move selected favorites to another folder.
- **Add to map markers** — Add selected points to the Map markers list.
- **Add to track** — Add selected points to a track.
- **Add to navigation** — Start navigation to the selected point.
- **Delete** — Remove the selected favorites.

</TabItem>

<TabItem value="ios" label="iOS">

![Favorites actions ios](@site/static/img/personal/favorites_actions_folders.webp) ![Favorites actions ios](@site/static/img/personal/favorites_actions_points.webp)

To manage multiple favorite points or folders, enter *Selection mode* by tapping the *three-dot menu* in the top-right corner and choosing *Select*. When Selection mode is enabled, checkboxes appear next to items in the list. Select the required favorite points or folders by tapping the checkboxes. To select all items in the list, tap the Select all icon in the top-right corner.

The available actions for selected favorite points are as follows:

- **Share** — Export selected points as a Favorites.gpx file.
- **Move** — Move selected favorite points to another folder.
- **Change appearance** — Change the color, icon, and shape of selected favorite points. Select *<Translate ios="true" ids="shared_string_unchanged"/>* to keep the individual style of each point.
- **Add to map markers** — Add selected points to the Map markers list.
- **Add to track** — Add selected points to a track.
- **Add to navigation** — Add selected points to navigation.
- **Delete** — Remove the selected favorite points.

For selected folders, the same actions are available, with the following additional options:

- **Show on map** / **Hide on map** — Show or hide the favorite points from the selected folders on the map.
- **Pin** / **Unpin folder** — Pin or unpin the selected folders.

</TabItem>

</Tabs>


### Favorite Group Actions {#favorite-group-actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favorites folder functions android](@site/static/img/personal/favorites_folder_functions.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Favorites actions ios](@site/static/img/personal/favorite_add_new_group_2_ios.webp)

</TabItem>

</Tabs>

On Android, use the ***Three-dot menu*** next to each folder to manage groups of favorites. On iOS, Use the ***long tap*** the folder to manage groups of favorites: 

- **<Translate android="true" ids="shared_string_show_on_map"/>** / **Hide on map** — Toggle this option to display or hide the favorite points from the folder on the map.
- **<Translate android="true" ids="pin_folder"/>** — Pin the selected folder to keep it at the top of the favorites list for quicker access.
- **<Translate android="true" ids="shared_string_rename"/>** — Use this option to change the name of the selected folder.
- [<Translate android="true" ids="change_default_appearance"/>](#change-group-appearance) — Customize how the favorite points in the folder appear on the map by changing their icons, colors, or labels.
- **<Translate android="true" ids="shared_string_share"/>** — Share the favorite points in the folder by exporting them as a *Favorites.gpx* file, making it easy to transfer or back up your data.
- **<Translate android="true" ids="shared_string_move"/>** — Move the selected folder, including all favorite points and nested subfolders, to another folder. The current folder and its subfolders cannot be selected as the destination.
- **<Translate android="true" ids="shared_string_add_to_map_markers"/>** / **Remove from map markers** — Add all favorite points from the folder to the *Map markers list* or remove them as needed for easy reference.
- **<Translate android="true" ids="add_to_a_track"/>** — Add all favorite points from the selected folder to a track. This opens the track selection screen where you can choose or create a track.
- **<Translate android="true" ids="add_to_navigation"/>** — Add all favorite points from the selected folder, including subfolders, to navigation.
- **<Translate android="true" ids="shared_string_delete"/>** — Permanently delete the selected favorites folder and all the points within it.

### Change Group Appearance {#change-group-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Go to: *Three-dot menu → Change default appearance*

![Favorites folder functions android](@site/static/img/personal/favorite_change_appearance_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

Go to: *Long tap folder → Default appearance*

![Favorites actions ios](@site/static/img/personal/favorite_add_new_group_3_ios.webp)

</TabItem>

</Tabs>

The **Change Group Appearance** option allows you to set a default style for all favorites in a folder. You can adjust the following parameters:

- **Icon** — Choose an icon from the available categories.
- **Color** — Select a solid color to highlight favorites.
- **Shape** — Pick a marker shape (circle, square, octagon).

If the favorites in a folder already have different icons, colors, or shapes, the *Original state* is displayed. This means each favorite keeps its current style unless you select a new one. When saving, you will also be prompted to choose how the changes should be applied:

- **Apply only to new points** — Existing favorites remain unchanged; new favorites will inherit the default appearance.
- **<Translate android="true" ids="apply_to_existing"/>** (*Android only*) — Update only the favorites already in the folder.
- **Apply to all points** — Apply the new style to both existing and future favorites.

On iOS, to update only the favorites already in the folder, tap *<Translate ios="true" ids="apply_to_existing"/>* at the bottom of the *<Translate ios="true" ids="default_appearance"/>* screen. The changes are applied immediately.

This flexibility allows you to standardize the appearance of a folder or keep unique customizations while still setting defaults for new points.


## Export / Import {#export--import}

OsmAnd provides several methods to [back up](./import-export.md) and [restore](./import-export.md#import) favorites:

- **Backup locations** — Local storage, [OsmAnd Cloud](../personal/osmand-cloud.md) (only with [OsmAnd Pro or OsmAnd Start subscription](../purchases/index.md)), or instant messaging apps.

- **File format** — Favorites are saved as `.gpx` files (favorites.gpx). Use the `.osf` format to back up favorites with their attached media. Importing the backup restores both favorite points and their associated media.


### Free Cloud Backup {#free-cloud-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Go to: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Favorites folder functions android](@site/static/img/personal/favorites_free_backup_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Go to: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>*

![Favorites actions ios](@site/static/img/personal/favorites_free_backup_2_ios.webp)

</TabItem>

</Tabs>

The [Free Favorites Backup](../personal/osmand-cloud.md#osmand-start) is a special purchase plan that allows you to back up your favorite points (locations) for **Android, iOS**, or **Web** versions in the OsmAnd application and restore them from OsmAnd Cloud. This plan is available for users of [OsmAnd Free or Maps+](../purchases/index.md).  

*Free Favorites Backup* offers these benefits:

- **No payment is required**. Use the backup feature without purchasing paid subscriptions.
- **Save favorite points**. Regularly save your favorite points in OsmAnd to avoid losing them if your device crashes or the app is deleted.
- **Transfer favorite points**. Import your favorite points to a new device with *Free Favorites Backup* feature if you use OsmAnd across multiple devices.  


### How to Create a Backup {#how-to-create-a-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Go to: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Favorites folder functions android](@site/static/img/personal/favorites_free_backup_purch_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Go to: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>*

![Favorites actions ios](@site/static/img/personal/favorites_free_backup_purch_ios.png)

</TabItem>

</Tabs>

You need an OsmAnd Cloud account to use the *Free Favorites Backup* feature. If you have an account in *OsmAnd Pro* or an active account in *OsmAnd Cloud account*, you will not see the promotion banner.  

- *Free Favorites Backup banner*. Tap this banner to start the backup process.
- *Complete the registration step* if you do not have an OsmAnd Cloud account by following the instructions in the [registration guide](../personal/osmand-cloud.md#login).
- *Navigate to the OsmAnd Purchases* menu (*Menu → Settings → Purchases*).
- *[OsmAnd Start package](../personal/osmand-cloud.md#osmand-start)*. Select this option to access the Free Favorites Backup feature.
- *Create a backup* of your favorites.


### Favorite Group {#favorite-group}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favorites folder functions android](@site/static/img/personal/favorites_folder_functions_2_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Favorites actions ios](@site/static/img/personal/favorites_actions_1_ios.webp) 
</TabItem>

</Tabs>

- To share multiple favorite folders, see [Bulk Edit / Delete](#bulk-edit--delete) section.
- To share a single favorite folder, see [Favorite Group Actions](#favorite-group-actions) section. On Android, if the folder contains attached media, a Share bottom sheet appears. You can choose:
    - *Points only* — Share the favorite points from the folder as a GPX file.
    - *Points and media* — Share the favorite points and attached media as an archive.


### Automatic Favorites Backup {#automatic-favorites-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Go to: *Android → data → net.osmand → files → backup*

![Favorites backup export Android](@site/static/img/personal/favorites_backup_export_andr.png)  ![Favorites autobackup android](@site/static/img/personal/favorites_autobackup_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Go to: *Files → On my iPhone → OsmAnd Maps → favourites_backup*

![Favorites autobackup ios](@site/static/img/personal/favorites_autobackup.png)  

</TabItem>

</Tabs>

OsmAnd automatically creates a **backup file** each time favorites are edited, keeping up to 10 backup files in total, with no more than 2 new backups per day.

- **Android**: Backups are stored in *Android → data → net.osmand → files → backup*. Use a third-party file manager to access them.

- **iOS**: Files are located in *Files → On my iPhone → OsmAnd Maps → favourites_backup*.

**Manual backup export**  

- Go to *<Translate android="true" ids="shared_string_menu,shared_string_settings,export_to_file,shared_string_resources,favorites_backup"/>*.
- Export the `.osf` file to local storage, cloud services, or share it directly.

:::caution
In the latest versions of ***Android***, access to system directories is limited. However, after extracting the favorites file from the archive, it remains possible to forward it to messengers or cloud services, etc.  
:::


### Favorites in GPX File {#favorites-in-gpx-file}

All information about a Favourite is stored and described using tags. When creating a Favourite point, you can write your own [description](#favorite-point) or use information from the OSM [point of interest (POI)](../map/point-layers-on-map.md#points-of-interest-pois) data from which your point was created. Favorite points, POIs, and Waypoints use the same **tags** to store information and are saved in **GPX file format**.

If the [OSM Editing plugin](../plugins/osm-editing.md) is enabled, a Favorite created from an OpenStreetMap object also stores a link to that object in the `osm_url` tag, for example `https://www.openstreetmap.org/node/7235345886`. The link is kept in exported and shared Favorites files and in backups.

Favorites can also contain references to attached media using standard GPX `<link>` elements. 


```xml
<gpx version="1.1" creator="OsmAnd" xmlns="http://www.topografix.com/GPX/1/1" xmlns:osmand="https://osmand.net" xmlns:test="https://test.net" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">
    <wpt lat="37.5460870" lon="-77.4532843">
        <time>2023-06-07T12:31:35Z</time>
        <name>Test</name>
        <type>SOTM</type>
        <extensions>
            <osmand:address>Floyd Avenue (The Fan) 907, Richmond</osmand:address>
            <osmand:icon>place_town</osmand:icon>
            <osmand:background>circle</osmand:background>
            <osmand:color>#ff4e4eff</osmand:color>
            <osmand:osm_url>https://www.openstreetmap.org/node/7235345886</osmand:osm_url>
            <test:country>United States</test:country>
            <test:state>Virginia</test:state>
            <test:telephone>(804) 828-0100</test:telephone>
            <test:postcode>23284</test:postcode>
            <test:start_date>Thursday, June 8, 2023</test:start_date>
        </extensions>
    </wpt>
</gpx>
```  


## Related Articles {#related-articles}

- [Manage Tracks](../personal/tracks/manage-tracks.md#import--export-track)
- [Search History](../search/search-history.md#export-and-share)
- [Color Palette Schemes](../personal/color-palette-schemes.md)


