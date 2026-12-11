---
sidebar_position: 8
title: Popular Places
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


## Overview {#overview}

:::tip Purchase
Popular Places is a [paid feature](../purchases/index.md).  
:::

The **Popular Places** feature in OsmAnd highlights notable landmarks and attractions using open structured data from [Wikidata](https://www.wikidata.org) and [Wikipedia](https://www.wikipedia.org/). It helps users explore well-known destinations with multilingual descriptions and photos.

Each place included in this feature is linked to a **Wikidata ID**, which enables OsmAnd to display verified names, preview images, and links to Wikipedia articles. This tool does **not** show all OpenStreetMap (OSM) points. It is limited to POIs with Wikidata references.

Currently, the curated database includes approximately **50,000 to 150,000 top-rated places** globally, selected from over **1 million** Wikidata + OSM objects.

:::note
*This is the first version of the Popular Places feature. Feedback is welcome on [GitHub](https://github.com/osmandapp/OsmAnd)*.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Popular places](@site/static/img/map/popular_places/popular_places.png) ![Popular places](@site/static/img/map/popular_places/popular_places_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Popular places](@site/static/img/map/popular_places/popular_places.webp) ![Popular places](@site/static/img/map/popular_places/popular_places_1.webp)

</TabItem>

</Tabs>


## Data Sources {#data-sources}

**Popular Places** are based on structured content from [Wikidata](https://www.wikidata.org) and [Wikipedia](https://www.wikipedia.org/).

Only POIs with a linked **Wikidata ID** are displayed. These IDs connect map objects to verified names, descriptions, and images.

You can view the Wikidata link directly in the [Map Context Menu](../map/map-context-menu.md). Tapping the Wikidata tag opens the full object page on the Wikidata website.

Images and other Wikidata-based content in Popular Places are refreshed on a schedule and may not appear immediately after changes in Wikidata or Wikimedia Commons. Current refresh frequency: twice a month — on the **10th** and **20th**.

Learn how to find a Wikidata ID: [Wikipedia: Finding a Wikidata ID](https://en.wikipedia.org/wiki/Wikipedia:Finding_a_Wikidata_ID)


## How to Use {#how-to-use}

The **Popular Places** feature includes both a curated list of nearby landmarks and a layer of Wikipedia-based POIs on the map.

There are two main ways to access this feature:

- **Free version**  
  Access via [Search](#explore-in-search) to explore nearby places in list view.  
  *<Translate android="true" ids="android_button_seq"/> & IOS*. Go to: *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>*
  
  This Explore list shows popularity-ranked Wikipedia/Wikidata places near you and works online. On Android, it displays up to 50 places. Because Explore/Wikipedia results are rating-ranked, the ordering in these results may differ from regular POI search.

- **Paid versions** *(Maps+ and OsmAnd Pro)*  
  Enable the visual overlay in the [Configure Map](#enable-layer).  
  *<Translate android="true" ids="android_button_seq"/> & IOS*. Go to: *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*  

  In this mode, popular POIs appear directly on the map with thumbnail previews and Wikipedia content.

  You can switch between **online** and **offline** Wikipedia sources in the overlay settings. Learn more in [Enable Layer](#enable-layer).


## Explore in Search {#explore-in-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Go to: *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>*

![Explore Mode](@site/static/img/map/popular_places/popular_places_search.webp) ![Explore Mode](@site/static/img/map/popular_places/popular_places_search_2.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Go to: *<Translate ios="true" ids="shared_string_search,shared_string_explore,popular_places_nearby"/>*

![Explore Mode iOS](@site/static/img/search/history_search_new_ios.webp) ![Explore Mode iOS](@site/static/img/search/popular_places_ios.webp)

</TabItem>

</Tabs>

The **<Translate android="true" ids="popular_places_nearby"/>** section displays top-rated landmarks near your current location. Each item includes:

- Name of the place.
- Short description.
- POI category tag.
- Distance and direction.
- Thumbnail image (if available).

On Android, the section displays a scrollable list. Tap **Show All** to view the full list, or **Show on Map** to display all listed POIs on the map.

On iOS, the section displays 3 places. Tap *Show all* to open the *Popular places* screen. There you can search the list by name, sort places by *Relevance* or *Nearest*, and tap *Show on map* to display the places on the map. Cards on this screen also show the address, opening hours, and a description.

Tapping any place opens the [POI context menu](./map-context-menu.md), where you can preview photos and access related [Wikipedia content](../plugins/wikipedia.md).

:::tip
The search-based Explore Mode works **online only** in the free version.  
To use it **offline**, you need a [Maps+ or OsmAnd Pro](../purchases/index.md) subscription and downloaded [Wikipedia maps](../plugins/wikipedia.md).
:::


## Enable Layer {#enable-layer}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Go to: *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*

![Popular places menu](@site/static/img/map/popular_places/popular_places_menu.png)

</TabItem>

<TabItem value="ios" label="iOS">

Go to: *<Translate ios="true" ids="shared_string_menu,configure_map"/> → Popular places (Wikipedia)*

![Popular places menu](@site/static/img/map/popular_places/popular_places_menu_ios.png)

</TabItem>

</Tabs>

The **Popular Places (Wikipedia)** feature is available in the [Configure Map menu](./configure-map-menu.md). To display popular places directly on the map, enable the POI layer with data from Wikipedia using Wikidata images.

Before using this feature:

- Make sure the [Wikipedia Plugin](../plugins/wikipedia.md) is enabled.
- Download Wikipedia data for your region if you want to use it offline.

### Layer Options {#layer-options}

Once enabled, the following options become available:

- **<Translate android="true" ids="poi_osmwiki"/>** – Toggle Wikipedia POIs on the map.

- **POI Source** – Switch between:
  - *Offline Only* mode — uses downloaded Wikipedia map data for your region. 
  - *Online Only* mode — loads places and image previews online. Online results may depend on your selected language settings.

- **<Translate android="true" ids="shared_string_language"/>** – Select the language for Wikipedia descriptions.

- **<Translate android="true" ids="show_image_previews"/>** – Show image thumbnails from Wikidata next to POIs. If image previews are disabled, Popular Places are shown with icons instead of thumbnails on the map. Image previews use Wikidata/Wikipedia-linked images: in *Offline Only* mode previews depend on the downloaded Wikipedia data, while in *Online Only* mode previews are fetched online.

Tapping a POI on the map opens the [POI context menu](./map-context-menu.md), where you can view [online photos](#online-photos) and access linked [Wikipedia articles](../plugins/wikipedia.md).


## Online Photos {#online-photos}

*<Translate android="true" ids="help_article_map_map_context_menu_name,online_photos"/>*

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Online Photos context menu Android](@site/static/img/map/popular_places/online_photos_android.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Online Photos context menu iOS](@site/static/img/map/popular_places/online_photos_ios.png)

</TabItem>

</Tabs>

This is a section within the [POI context menu](./map-context-menu.md) that displays a photo preview of the selected Popular Place (Wikipedia) and photos linked to the POI in OpenStreetMap. A photo from the POI's [`mapillary`](https://wiki.openstreetmap.org/wiki/Key:mapillary) tag is shown first, even when the [Mapillary plugin](../plugins/mapillary.md) is disabled. On Android, photos from the [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax) tag come next, so the order is Mapillary, Panoramax, Wikimedia. If the `panoramax` tag lists several photos, each of them is shown. You can scroll horizontally to browse through the available photos, or tap any image to open it in [full screen mode](#gallery).

Images viewed online are automatically cached for offline access. Cached photos display a small offline badge in the corner. The preview grid adapts to the screen size on iPadOS and macOS, ensuring comfortable image layout on larger displays. OsmAnd also avoids triggering repeated network requests when the Online Photos section is closed, and cancels previous requests when switching quickly between different POIs.

### Gallery {#gallery}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Gallery Menu – Android](@site/static/img/map/gallery_menu_android.png)
![Gallery Menu – Android](@site/static/img/map/gallery_menu_android_1_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Gallery Menu – iOS](@site/static/img/map/gallery_menu_ios.png)
![Gallery Menu – iOS](@site/static/img/map/gallery_menu_ios_1.png)

</TabItem>

</Tabs>

The **Gallery Menu** can display up to **100 images** related to the selected point of interest. To view these images, tap **Show All** (Android) / **View All** (iOS). You can swipe through all available photos. Tapping a photo briefly opens a detailed view showing: *Description (up to two lines on Android)*, *Name*, *Date added*, *Author*, *License*.

On iOS, iPadOS, and macOS, you can navigate photos using keyboard keys (←/→ to move between images, Enter/Space to open).

You can also perform the following actions on each photo:

- **Share**  
  Share the selected image using any compatible app installed on your device (e.g., messaging, email, or social media). The shared content includes the image and its source link (if available).

- **Details**  
  Open a detailed view showing metadata about the image, including: *Description (full text)*, *Name*, *Date added*, *Author*, *License*, *Source*, and *Direct link*. On Android, Mapillary and Panoramax photos show *Author*, *Added* (the capture date), *Source*, *License*, and a *Link* to the photo page on [Mapillary](https://www.mapillary.com/) or [Panoramax](https://panoramax.xyz/). Panoramax 360° photos are shown flat in OsmAnd. To rotate them, open the photo page with the *Link*.

  **Note:** The description language depends on the display language of the application. If the description in the selected language is not available, OsmAnd shows the English version or the first available translation.

- **Open in browser**  
  Launch the image’s source page (usually on [Wikimedia Commons](https://commons.wikimedia.org/), or the photo viewer page for Mapillary and Panoramax photos) in your default browser. This allows you to view the full image, licensing information, and related content.

- **Download**  
  Save the image to your device’s storage. The downloaded image can be found in your device’s default Downloads folder and accessed offline.

**Note:** Download saves the image to the device’s storage for permanent offline use, while cached photos are stored automatically and available offline only within the app.


## Related Articles {#related-articles}

- [Map Context menu](./map-context-menu.md)
- [Configure Map](./configure-map-menu.md)
- [Search POI](../search/search-poi.md)
- [Wikipedia plugin](../plugins/wikipedia.md)





