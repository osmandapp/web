---
sidebar_position: 11
sidebar_label: Travel
title: Travel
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


## Overview {#overview}

Travel in Web Planner shows a heatmap of public GPS traces uploaded to OpenStreetMap and lets you open every track behind it. The brighter the line, the more tracks pass through that place. You can filter the tracks by activity and upload date, find the tracks that pass through any point on the map, view their details and download them as GPX files.

Travel is free and works without an OsmAnd account. Signing in is needed only to save a track to OsmAnd Cloud or to report a mistake in a track.

![Travel heatmap](@site/static/img/web/travel_heatmap.webp)


## How to Open {#how-to-open}

Open *Menu → Travel* on [osmand.net/map](https://osmand.net/map/), or go to [osmand.net/map/travel](https://osmand.net/map/travel/) directly.

The page address keeps the selected activities, date range, filters, the opened track and the map position, so you can share a link to the same view.


## Activity and Date {#activity-and-date}

- **Activity** — the activities whose tracks are shown on the heatmap. *All activities*, *Foot + cycling* and *No motor* select typical sets in one click. Below them are the activity groups: *Driving*, *Motorcycling*, *Foot*, *Winter sports*, *Cycling*, *Air Sports*, *Water sports* and *Other*. Expand a group to select single activities, for example *Mountain biking* in *Cycling*. Groups and activities without tracks in the current map view are greyed out.
- **Date** — two sliders set the range of months in which the tracks were uploaded to OpenStreetMap. The heatmap is updated while you drag a slider.

When you open Travel, all activities for the whole period are shown. The **Reset to default** button at the top of the panel selects *Foot + cycling* for the last 10 years.

![Travel activity list](@site/static/img/web/travel_activity.webp)

### Tracks in This Map View {#tracks-in-this-map-view}

Under the filters, the panel shows how many tracks are in the current map view, for example **3 245 of 5 522 tracks here**. The first number counts the tracks of the selected activities in the selected date range. The second counts the tracks of the same activities for all dates. The line below lists the largest activity groups, for example *Driving 2 298 · Cycling 471*, and *+3 more* shows how many other groups have tracks in the view.

Click this block to open *Tracks in this map view*: every activity group in the view with a bar and the number of tracks. Select or clear a group here to change the activity filter, or expand it to see single activities.

![Tracks in this map view](@site/static/img/web/travel_tracks_in_view.webp)


## Appearance {#appearance}

The **Appearance** button (palette icon) at the top of the panel opens the heatmap settings. They are saved in your browser, and the reset button in the Appearance panel returns them to default.

- **Algorithm** — *Smooth* draws soft lines, *Sharp thin lines (low zoom)* keeps lines crisp when the map is zoomed out, *Raw cells* shows the grid of map cells the heatmap is built from.
- **Colors** — the color palette of the heatmap: *Turbo* (default), *Vivid (light map)*, *Hot (dark map)* and *Blue (dark map)*.
- **Scale** — *Equalized* spreads the colors evenly over the tracks in the view, so places with 1, 2 and 3 tracks get different colors. *Logarithmic* uses a logarithmic scale.
- **Grey map** — shows a grey base map under the heatmap.
- **Width** and **Glow** — the width and glow of the lines. Not available for *Raw cells*.
- **Opacity** — the opacity of the heatmap.
- **Min tracks per cell** — the minimum number of tracks needed to draw a place on the heatmap. With *1* every track is shown. Higher values leave only the routes used by many people.

![Travel appearance](@site/static/img/web/travel_appearance.webp)


## Find Tracks on the Map {#find-tracks-on-the-map}

Click anywhere on the map to see the tracks that pass there. A search circle appears at that point, and the panel lists the tracks crossing it, for example *16 tracks (radius 443 m)*. The found tracks are drawn on the map in the colors of their activities.

- **Move the circle** — drag it across the map.
- **Change the radius** — drag the handle on the edge of the circle. A tooltip shows the radius, from 10 m to 50 km. When you release the handle, the list is updated.
- **Remove the point** — click **✕** in the list header.

Each track in the list shows its name, distance, average speed, number of points, activity, the date it was uploaded to OpenStreetMap and a link to its OSM ID. The sort button in the list header orders the tracks by name, distance, date or duration. The newest tracks are shown first by default.

If too many tracks pass through the circle, the panel asks you to zoom in and click again, or to select fewer activities or months. With a wide radius, only the nearest tracks are listed.

![Travel search circle and track list](@site/static/img/web/travel_search.webp)

### Filters {#filters}

**Note:** The **Filters** button (gear icon) becomes available after you click a point on the map. A dot on the button means that some filters differ from default.

The filters apply to the tracks found around the point:

- **Radius** — *Auto (by zoom)* or a fixed radius from 100 m to 50 km.
- **Tag filters** — show only tracks with the tags you enter. *Matches any tag* keeps tracks with at least one of the tags, *Contains all tags* keeps tracks with all of them.
- **Advanced filters** — ranges for *Distance*, *Max distance between points*, *Speed*, *Max. speed*, *Time span* and *Waypoints*. The slider limits follow the tracks found around the point.
- **Show start and finish icons** — marks the start and finish of the found tracks on the map.

The reset button in the Filters panel returns the filters to default.

![Travel filters](@site/static/img/web/travel_filters.webp)


## Track Details {#track-details}

Select a track in the list to open it. The track is shown on the map, and the panel displays its information on the *Overview* and *Points* tabs:

- Points, distance, time, speed (min/avg/max), time moving, uphill/downhill and elevation (min/avg/max).
- A graph of elevation, speed and slope.
- Description, activity, OSM ID (a link to the track on OpenStreetMap) and the date it was added.

Buttons at the top of the track card:

- **Download** — downloads the original GPX file.
- **Save to Cloud** — saves the track to your [OsmAnd Cloud](../personal/osmand-cloud.md). Available after signing in.

![Travel track details](@site/static/img/web/travel_track_details.webp)


## Report a Mistake {#report-a-mistake}

**Note:** To send feedback, sign in to your OsmAnd account. Feedback from other users is visible without signing in.

At the bottom of the track card, the **Noticed a mistake?** section shows the feedback already sent for this track. To add yours:

1. In **What's wrong?**, choose *Track is correct*, *Wrong activity*, *Poor GPS recording*, *Line is off the real route*, *Drawn or planned, not recorded* or *Not a real track*.
2. Optionally choose the **Actual activity** and add a **Comment**.
3. Click **Add**.

After sending, you can change your feedback with **Update** or remove it with **Delete my feedback**. Feedback helps to improve how tracks are assigned to activities.

![Travel report a mistake](@site/static/img/web/travel_feedback.webp)


## Track Sources {#track-sources}

Travel shows only public GPS traces from OpenStreetMap. Tracks recorded in OsmAnd are not added automatically. To add your track, upload it to OpenStreetMap from the app ([Upload GPS track](../plugins/osm-editing.md#upload-gps-track)). The panel also links to the OpenStreetMap GPS traces page and to this instruction (*GPS traces from OpenStreetMap · How to upload*).


## Related Articles {#related-articles}

- [Introduction to Web Planner](./web-overview.md)
- [Tracks](./web-tracks.md)
- [OpenStreetMap Editing](../plugins/osm-editing.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)