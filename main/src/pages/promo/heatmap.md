---
title: OsmAnd Heatmap — where people really ride, hike and drive
---

import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';

![Logo](@site/static/img/promo/logo_osmand_black.png)

# OsmAnd Heatmap: explore millions of real GPS tracks

**OsmAnd Heatmap** shows where people actually move — on foot, by bike, by car and more. It is built from the **[public GPS traces of OpenStreetMap](https://www.openstreetmap.org/traces)**: every track that OSM contributors have uploaded is counted per map cell, by activity and by upload month, and drawn as a heatmap. The brighter the line, the more tracks pass through that spot.

It is built entirely on open data — and it lets you look at every single track behind the picture.

The heatmap is part of **[OsmAnd Web](https://osmand.net/docs/user/web/)**: open [osmand.net/map/travel](https://osmand.net/map/travel/) or choose **Menu → [Travel](https://osmand.net/docs/user/web/)** on [osmand.net/map](https://osmand.net/map/). It is free and works without an account.

At the end of this article you'll find a short survey. Your feedback shapes what comes next.

![OsmAnd Heatmap around Kraków](@site/static/img/promo/heatmap/overview.webp)

:::note What is inside
More than **8.3 million** OSM GPX traces are indexed. About **6.7 million** of them are shown on the map; the rest are very short, sparse or unreadable tracks. Tracks are grouped by activity: driving, cycling (road, MTB, gravel, e-bike…), foot (hiking, running, walking…), motorcycling, winter sports, water sports, air sports and others.
:::

_________________

## The interface

The **Travel** panel on the left holds the main filters, the map fills the rest of the screen. Every change is applied at once, and the map position and filters are kept in the page URL.

### Activity and date

- **Activity** — the quick choices **All activities**, **Foot + cycling** and **No motor** switch typical sets in one click. Below them, every activity group has a checkbox; expand a group to pick single activities — for example only *Mountain biking* inside *Cycling*. Groups without tracks in the current map view are greyed out.
- **Date** — two sliders limit the OSM upload month: only tracks uploaded to OpenStreetMap in that period are drawn.

By default the heatmap shows **Foot + cycling** for the **last 10 years**.

![Activities](@site/static/img/promo/heatmap/activities.webp)

### Tracks in this map view

Under the filters, a line like **781 of 1,507 tracks here** tells you how many tracks of the current map view match your activities in the selected period, out of all tracks of these activities. The second line shows the biggest groups, for example *Cycling 439 · Foot 342*. Tap it to see every activity of the map view with a bar and a count, and to change the activity filter right there.

### Appearance

The palette button at the top of the panel opens the heatmap appearance.

![Appearance](@site/static/img/promo/heatmap/appearance.webp)

- **Algorithm** — *Smooth* draws soft ribbons, *Sharp thin lines* keeps lines crisp at low zoom, *Raw cells* shows the underlying grid.
- **Colors** — four palettes: *Turbo* (default), *Vivid* for the light map, *Hot* and *Blue* for the dark map.
- **Scale** — *Equalized* spreads colours evenly over the tracks in view (so 1, 2 and 3 tracks get distinct colours), *Logarithmic* is a classic logarithmic scale.
- **Grey map** — a calm grey base map under the heat layer.
- **Width**, **Glow** and **Opacity** of the lines.
- **Min tracks per cell** — the minimum number of tracks needed to draw a line. With **1** every single track is visible; set **5** and only places where at least five tracks overlap are shown — the popular routes stand out, the noise disappears.

Appearance settings are remembered in your browser.

<a id="color-palettes"></a>**Color palettes.** The same streets of Kraków in all four palettes: *Turbo* and *Vivid* on the usual map (top), *Hot* and *Blue* with **Grey map** turned on (bottom).

<table class="blogimage">
  <tr>
    <td><img src={require('@site/static/img/promo/heatmap/palette-turbo.webp').default} alt="Turbo palette"/></td>
    <td><img src={require('@site/static/img/promo/heatmap/palette-vivid.webp').default} alt="Vivid palette"/></td>
  </tr>
  <tr>
    <td><img src={require('@site/static/img/promo/heatmap/palette-hot.webp').default} alt="Hot palette on the grey map"/></td>
    <td><img src={require('@site/static/img/promo/heatmap/palette-blue.webp').default} alt="Blue palette on the grey map"/></td>
  </tr>
</table>

### Tracks under a click

The heatmap is not only a picture — you can get to the tracks behind it. **Click anywhere on the map**: a search circle appears, and the panel lists the tracks that pass through it, with their name, length, average speed, activity and upload date. The radius follows the zoom level; drag the circle to move it, or remove the point with **✕**. The sort button orders the list, for example by date.

**Resize the circle right on the map.** Drag the small handle on its edge: a tooltip shows the new radius, from 10 m up to 50 km. When you let go, the list is updated with every track that crosses the circle — whether it lies inside completely or only partly. This way you choose exactly the area whose tracks you want to see.

![Resizing the search circle](@site/static/img/promo/heatmap/search-radius.gif)

Once a point is chosen, the gear button opens **Filters**:

![Filters](@site/static/img/promo/heatmap/filters.webp)

- **Radius** — *Auto (by zoom)* or a fixed radius from 100 m up to 50 km.
- **Tag filters** — keep only tracks with the tags you type (any of them or all of them).
- **Advanced filters** — distance, maximum distance between points, average and maximum speed.

### Track details and feedback

Pick a track in the list to open its card: the track is drawn on the map, and the panel shows its distance, time, speed, elevation profile, description, activity, OSM ID (a link to the original OSM trace), tags and upload date. **Download** gives you the original GPX file from OpenStreetMap with time and elevation; **Save to OsmAnd Cloud** keeps it in your account.

At the bottom of the card, **Noticed a mistake?** shows what others have said about the track. Signed-in users can send their own feedback — this is how you help clean the data (see the example below).

_________________

## Example: mountain-bike trails in Upper Austria

Let's find the MTB routes around Kallham, Austria (48.34° N, 13.66° E) that people rode in the last five years.

**1. Choose the activity.** Open the **Activity** list and tick only **Mountain biking** inside **Cycling**.

**2. Set the period.** Move the left date slider to Dec 2021 — older tracks are not needed.

**3. Set the density.** In **Appearance**, put **Min tracks per cell** to **3**: only trails ridden by at least three people remain.

Or simply open [this link](https://osmand.net/map/travel/?activity=mountain_biking&dateFrom=2021-12&dateTo=2026-12#13/48.3388/13.6612) — it already has the activity, the period and the map position (the density setting stays in your browser, so set it once in Appearance).

The map now shows the network of trails that mountain bikers really use:

![MTB heatmap near Kallham](@site/static/img/promo/heatmap/example-filter-map.webp)

**4. Click a trail.** Click one of the bright lines. The circle appears on the map, the tracks passing through it are drawn, and the panel lists them:

![Tracks under the click](@site/static/img/promo/heatmap/example-tracks-list.webp)

**5. Select a track.** Click an item in the list: the track is shown on the map and its card opens. **Download** gives you the original GPX file.

![Selected track](@site/static/img/promo/heatmap/example-track-selected.webp)

**6. Leave feedback.** Scroll the card down to **Noticed a mistake?**.

<table class="blogimage">
  <tr>
    <td><img src={require('@site/static/img/promo/heatmap/review.webp').default} alt="Noticed a mistake?"/></td>
    <td><img src={require('@site/static/img/promo/heatmap/review-verdicts.webp').default} alt="What's wrong?"/></td>
  </tr>
</table>

Sign in with your **OsmAnd account** (the one you use for OsmAnd Cloud) on [osmand.net/map/account](https://osmand.net/map/account/), then choose in **What's wrong?** — *Track is correct*, *Wrong activity*, *Poor GPS recording*, *Line is off the real route*, *Drawn or planned, not recorded* or *Not a real track* — optionally pick the **Actual activity** and add a comment, and press **Add**.

Your feedback is saved and shown under the track for everyone. It helps us improve the activity classification and clean the data.

_________________

## Tips

- The URL keeps the map position, the activities and the period, so you can share a link to any place with your filters.
- Use the *Grey map* with the *Hot* or *Blue* palette for the classic heatmap look.
- On a busy street hundreds of tracks may pass through the circle — zoom in, choose a smaller radius or narrow the activities and dates.
- The **Reset to default** button at the top of the panel brings back Foot + cycling and the last 10 years.

## Add your own tracks

The heatmap is built only from the public GPS traces of [OpenStreetMap](https://www.openstreetmap.org/traces). Tracks recorded in OsmAnd are not added to it automatically: if you want your rides and hikes on the heatmap, upload them to OpenStreetMap. For this you need a free [OpenStreetMap account](https://www.openstreetmap.org/user/new).

**From OsmAnd** (Android and iOS):

1. Turn on the **OpenStreetMap editing** plugin: *Menu → Plugins*. See [how to enable a plugin](https://osmand.net/docs/user/plugins/#enable--disable).
2. In the plugin settings, tap **Login to OpenStreetMap** and sign in with your OSM account. See [Authorization](https://osmand.net/docs/user/plugins/osm-editing#authorization).
3. Open a recorded track in *Menu → My Places → Tracks* and choose **Upload to OpenStreetMap**: on Android it is in the *Options* tab of the track menu, on iOS in the *Actions* tab. To upload several tracks at once, select them in the track list and use the same command.
4. Add a description and tags if you like, and set the visibility to **Identifiable**, so the trace is public.

All settings are explained in [Upload GPS track](https://osmand.net/docs/user/plugins/osm-editing#upload-gps-track).

:::tip Why upload from OsmAnd
You don't have to tag the activity by hand. OsmAnd sets it automatically from the profile you recorded with — cycling, hiking, driving and so on — and sends it to OpenStreetMap as a tag. The heatmap uses the same activity list as OsmAnd, so your track lands in the right group. If the activity is wrong, it is easy to change before uploading: in the track menu ([Track activity type](https://osmand.net/docs/user/map/tracks/track-context-menu#track-activity-type)) or for many tracks at once in *My Places → Tracks* ([selection mode](https://osmand.net/docs/user/personal/tracks/manage-tracks#selection-mode)). On the website you type the activity tags yourself.
:::

**From the OpenStreetMap website:** sign in on [openstreetmap.org](https://www.openstreetmap.org/), open [Upload a trace](https://www.openstreetmap.org/traces/new), choose your GPX file, add a description and tags that name the activity (for example *hiking* or *mtb*), set the visibility to **Identifiable** and press **Upload**.

A new trace appears in the [OSM GPS traces](https://www.openstreetmap.org/traces) within about an hour, and on the heatmap after its next data update.

## Tell us what you think

Your feedback decides where the heatmap goes next.

- **2-minute survey** — how you use it and what is missing: [Heatmap feedback form](https://docs.google.com/forms/d/e/1FAIpQLSdqh4qpBRe1vem3FbyufV950ahLA_B_odTdhUd55SwOMbZBXA/viewform)
- **Rate the tracks** — click a trail you know, open a track and tell us if something is wrong. It takes a few seconds and directly improves the data (sign in with your OsmAnd account first).

_________________

<LinksSocial/>
<LinksTelegram/>
