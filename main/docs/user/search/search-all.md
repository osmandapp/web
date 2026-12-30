---
sidebar_position: 1
title:  Search All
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

<!--
<InfoIncompleteArticle/>
-->

## Overview {#overview}

**Search** is a useful tool for quickly finding locations. You can use Search to find a location by address, coordinates, points of interest (POI), or previous searches. Search [Address](#search-address) allows you to enter the address you want to get an exact location. [Coordinates](#search-coordinates) search works with geographic coordinates such as latitude and longitude. With [POI](#search-poi) search you can search for nearby places in specific categories, such as cafés, hotels, or filling stations. The [Explore](#search-explore) tab highlights popular places nearby and provides quick access to recently visited locations. The search feature makes it easy to plan trips, navigate unknown terrain, and find POIs nearby.


## How to Use {#how-to-use}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Search POI list Android](@site/static/img/search/search_online_2_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Search POI list iOS](@site/static/img/search/poi_list_1_ios.webp)  

</TabItem>

</Tabs>

You need to follow one of the steps to start your search:

- Tap the [Search button](../widgets/map-buttons.md#search) on the map application screen and enter your query.

- Go to the main *Menu → Search → enter your search query*.

- When preparing to start a route, tap [*Navigation → Set destination → Search field*](../navigation/setup/route-navigation.md#set-target-point) *→ search query*.  


Important information:

- ***Downloaded offline vector maps are required to search with OsmAnd***.

- Initially, **the search is based on the data located on the map in the visible area of the device screen**, but if nothing is found there, OsmAnd offers to increase the search radius.  

### Basic Queries {#basic-queries}

***Query list*:**

- Coordinates all available formats.
- Address:
    - Street, House Number;
    - City, Street;
    - Street Intersections;
    - City;
    - Tiger data;
    - Postal Code, House Number;
    - Postal Code, Street, House Number.
- Search POI by name and by category with additional filters.
- Search OSM routes by name and by category with additional filters.
- Search by most prominent peaks and volcanoes.
- Search by Travel guide articles (requires the corresponding Travel guides file to be downloaded).
- Search by Favorites and Waypoints.
- Search icons by POI subcategory names.
- Search by tracks.
- Search by business venues and brand names.
- Online search (Nominatim).
- URL search (Google and OsmAnd). OsmAnd can recognize many shared Google Maps links, including short links from `maps.app.goo.gl`.
- Search History.

<!--
***Supported formats*:**  

***Tags*** can be used as a search query. They consist of ***a key and a value***, for example:
*addr:street=StreetName*.  
To avoid confusion, sometimes the key or value is surrounded by quotation marks: **key="value" or "key"="value"**. The quotation marks and equal sign are not part of the tag content.
-->

### Sorting Search Results {#sorting-search-results}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Search POI list Android](@site/static/img/search/search_sort_by.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Search POI list iOS](@site/static/img/search/search_sort_by_ios.webp)

</TabItem>

</Tabs>

OsmAnd automatically sorts search results by several criteria:

1. **Matching queries** — Results containing exact or partial matches to the words you entered are displayed higher.

2. **Relevance** — Objects whose names closely match the search query are usually shown higher in the results.

3. **Object type** — Depending on the query, results may include different types of objects such as cities, streets, addresses, or POIs.

4. **Distance** — When results have similar matching criteria and object types, the results closest to the user's current location are shown first.

5. **Importance** — Well-known landmarks or frequently referenced places may appear higher in the results when they closely match the search query.

You can also manually change the sorting order of search results using the sorting chip at the top of the search results list. The chip shows the selected option. Tap it and choose one of the following in the *Sort by* menu:
- **Relevance** — Sorts the search results by relevance to the search query.
- **Nearest** — Sorts the search results by distance, with the closest results shown first.


### Full Text Search {#full-text-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favorite search Android](@site/static/img/search/favorite_search_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Favorite search iOS](@site/static/img/search/favorite_search_ios.webp)  

</TabItem>

</Tabs>

You can find the required location on the map from the list of points that appear as you enter a query.

1. Start typing the name or address in the search bar.

2. As you type, the list displays the results that match your query. The results are sorted as described in the [Sorting Search Results](#sorting-search-results) section.

3. When searching by name, OsmAnd displays POI type chips based on the types represented in the search results. Tap a chip to filter the results by the selected POI type. You can select multiple POI types. Once selected, a chip moves to the first position in the list. Tap a selected chip again to deselect it and return to the full search results.

4. If you enter a [brand name](../search/search-poi.md#how-to-use), the list will start with results by this name, sorted by closest distance.

5. The search results may also include a [Travel guide article](../plan-route/travel-guides.md#travel-article). Tapping it opens the article directly, rather than showing a location on the map.

If nothing is found, the search results show the *No results for* message with your query and the search radius. Tap *Increase radius* to search in a wider area. If filters are applied to a POI category, tap *Clear filters* to reset them.

:::note TIGER data limitations in address searches
OsmAnd has integrated [**TIGER data**](../../technical/algorithms/trace-address-search-issues.md#us-address-search-and-tiger-data) into the US maps to provide information about US addresses. TIGER dataset is **range-based** and does not contain precise house numbers, so some addresses may be missing or inaccurate.
:::

### Spatial Search {#spatial-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Spatial Search Android](@site/static/img/search/spatial_search.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Spatial Search iOS](@site/static/img/search/spatial_search_ios.webp)

</TabItem>

</Tabs>

Spatial Search is a search engine that takes into account where objects are located relative to each other, not only how their names match your query. It helps OsmAnd correctly interpret queries that combine several parts, such as a place name and a POI category.

Spatial Search is enabled by default and is used for POI and address queries. To use the standard search engine instead, go to the [OsmAnd Development plugin](../plugins/development.md#internal-algorithms) settings and turn off *<Translate android="true" ids="use_spatial_search"/>*. On iOS, this option is in the *<Translate ios="true" ids="shared_string_search"/>* section.

**Note:** Spatial Search works with maps of the July 2026 edition or newer. If you have older maps after updating OsmAnd from a version earlier than 5.5, the *<Translate android="true" ids="outdated_maps_warning_title"/>* message is shown once. Tap *<Translate android="true" ids="shared_string_update"/>* to open the list of map updates. If a map of an older edition is downloaded within 100 km of the search location, the standard search engine is used, and a row at the top of the search results offers to update your maps. Tap it to open *<Translate android="true" ids="maps_and_resources,download_tab_updates"/>*. After the update, Spatial Search is used from your next query.

With Spatial Search, you can:
- Search for a POI in a specific place. Enter a category and a place name in one query, for example, Hotel Berlin. The place name is used as the search area, and the category is searched within it.
- Search for places that match two conditions. Enter two categories or a category and a property, for example, Fuel Diesel or Cafe Vegan, to find places that match both. A query such as Fuel McDonald's finds fuel stations located near a McDonald's. The order of words matters. The first word sets what you are looking for, and the second sets what it should be near. For example, McDonald’s Fuel finds McDonald’s restaurants located near fuel stations.
- Search around a found place. Enter a category and a place name, for example, *Hotel Berlin*, then tap *Hotel near Berlin* at the top of the search results. The name of this place is added to the [Search around](#search-around) chip.
- Use different formats of street names and translated category names in your queries. Categories are found by their names in the app language, in English, in the [map language](../map/vector-maps.md#map-language), and in the main language of the region where you search. For example, with the app in Ukrainian, `schule` in Leipzig finds the School category.
- Find a category by other words people commonly use for it. For example, `RV park` finds Caravan site.
- Get faster results when searching by popular POI categories, such as pharmacy, parking, or restaurant.
- See address results in two lines. The first line shows the house number and street, and the second line shows the city. Tap a street in the results to see a list of its buildings.
- Find areas, such as administrative boundaries. They appear in the results with the *<Translate android="true" ids="city_type_boundary"/>* type.
- See Wikipedia articles and addresses with the same name as separate results.
- Find places by a property that several POI types share, such as a medical speciality. For example, the `Paediatrics` row lists the types that have this speciality (*Hospital, Doctors…*). Tap it to see all places with this speciality, including doctors, clinics, and hospitals.
- Find shops that provide postal services. Enter `Post partner` to see them in the results. The `Post office` category shows post offices only.
- Get a corrected query when a word has a typo. If a word of four or more letters has one missing, extra, wrong, or swapped letter, a row with the corrected query and an orange search icon appears in the results. Tap it to search for the corrected query. For example, `dersden` suggests `dresden`.

While you are typing a word, the search results show matching POI categories as rows and places with matching names. Places of a category appear in the results after you type a word of the category name in full. For example, `ca` shows category rows and matching names, and `cafe` lists cafés.

If the place you are looking for is far from the search location, tap *<Translate android="true" ids="show_more"/>* until all results are shown, then tap *<Translate android="true" ids="increase_search_radius"/>* below the list. You can increase the radius twice, up to 700 km. After that, the button is no longer shown.

**Note:** If a short word matches a very large number of objects in your downloaded maps, it is matched only as a whole word. Type more letters to see results that start with it.

### Search Around {#search-around}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Search Around](@site/static/img/search/search_around_berlin.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Favorite search iOS](@site/static/img/search/search_around_ios.webp)  

</TabItem>

</Tabs>

When the map center is more than 50 m from your location and the map does not follow your position, the search runs around the map center, and the search field shows *Search N km away*. A chip with the search area appears next to the sorting chip. On Android, it appears when the map center is more than 70 km from your location. On iOS, it appears whenever the search runs around the map center. The chip shows the selected option. Tap it and choose one of the following:
- **Map center** — Searches around the current center of the map. This option is selected by default. On iOS, the option shows the distance from the map center to your location.
- **My location** (*Android*) / **Near me** (*iOS*) — Searches around your current location.
- **Place name** — Searches around a place you found with [Spatial Search](#spatial-search). For example, enter *Hotel Berlin*, then tap *Hotel near Berlin* at the top of the search results. *Berlin* appears on the chip, and hotels around Berlin are shown. This option is not available when the standard search engine is used. 

### Search on the Map {#search-on-the-map}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Search POI Android](@site/static/img/search/poi_overlay_android_new.png) ![Search POI Android](@site/static/img/search/poi_overlay_android_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

![Search POI iOS](@site/static/img/search/poi_overlay_ios_new.png) ![Search POI iOS](@site/static/img/search/poi_overlay_ios_new.webp)

</TabItem>

</Tabs>

OsmAnd allows you to search for points displayed on a map on your device's screen. To do this:

- Use [one of the ways](#how-to-use) to get to the Search tool. On iOS, Search opens as a side panel, and you can move and zoom the map while it is open.
- Start typing the name or address into the search box.
- The *Show on map* button appears when the results include at least one street, POI, or other map object. It is a Floating Action Button (FAB) at the bottom of the search results screen. If the results contain only categories, coordinates, Favorites, or search suggestions, the button is hidden.
- Tap this button to go to the map. The found places are shown on the map. Tap a place to open its [context menu](../map/map-context-menu.md).
- You can continue typing your query at the top of the screen.
- To see the found places as a list, tap the *List* button in the search toolbar. The list opens in a panel over the map.
- On iOS, tap the *<Translate ios="true" ids="poi_filter_keep_on_map"/>* icon in the search toolbar to keep the found category on the map as a [POI overlay](../map/point-layers-on-map.md#points-of-interest-pois). The toolbar closes, and the POIs stay on the map. To hide them, go to *<Translate ios="true" ids="configure_map,poi_overlay"/>* and tap the category. The icon appears for POI categories and saved custom filters that are not yet in the overlay. It is not available for text queries, unsaved filters, and *Popular places (Wikipedia)*.

When you return from the map, the previous search screen opens again.


### Search Nearby {#search-nearby}

![Search Android](@site/static/img/search/search_all_near_location_andr_new.png)

You can use the search in the vicinity of a specific location. To do this, select the required point [from the list in the search menu](#full-text-search) or select it directly on the map. In the [map context menu](../map/map-context-menu.md#actions), select *Actions → Search nearby*.


## Search Address {#search-address}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Search Android](@site/static/img/search/search_address_2_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Search iOS](@site/static/img/search/street_search_ios_2.webp)  

</TabItem>

</Tabs>

**Search Address** uses OpenStreetMap data. This type of search allows you to find the location and direction to a specific address from a ready-sorted list. Read more in the [Search Address](./search-address.md) article.


## Search Explore {#search-explore}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Explore search](@site/static/img/search/explore_search_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![History search](@site/static/img/search/history_search_ios.webp)

</TabItem>

</Tabs>

The **Explore** tab in the Search tool helps you quickly discover places near your current location and access your history. For more information, see the [Search Explore](./search-history.md) article.


## Search POI {#search-poi}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Search POI Android](@site/static/img/search/search_poi_categoties_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Search POI iOS](@site/static/img/search/poi_list_1_ios.webp)

</TabItem>

</Tabs>

The **Search POI** is a list, sorted by category, with which you can easily find places and services near your current location or a selected area on the map.

- [Custom POI search](./search-poi.md#customize-poi-search) allows you to combine different POI categories to simplify and personalize your search.  
For example, if you need to find several types of services in a certain area or on a certain section of a route.

- OsmAnd provides an [Online search](./search-poi.md#online-search) that works in real-time, giving you quick access to search results.  
It is convenient to use when maps of the region are unavailable, but a constant and stable Internet connection is required.

- Read the [Search POI](./search-poi.md) article for more information.


## Search Coordinates {#search-coordinates}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Search Coordinates Android](@site/static/img/search/coordinates_search_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Search Coordinates iOS](@site/static/img/search/coordinates_search_ios.png)

</TabItem>

</Tabs>

Coordinate search provides an accurate location. You can enter precise coordinates obtained, for example, from other sources such as a map, GPS device, or online services, which is particularly useful when it comes to places that do not have an exact address. For more information, see the [Search Coordinates](./search-coordinates.md) article.


## Related Articles {#related-articles}

- [Search Address](./search-address.md)
- [Search Explore](./search-history.md)
- [Search POI](./search-poi.md)
- [Search Coordinates](./search-coordinates.md)
- [Popular Places](../map/popular_places.md)


