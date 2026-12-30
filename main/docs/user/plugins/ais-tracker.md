---
sidebar_position: 2
title:  AIS Vessel Tracker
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

The **AIS Vessel Tracker** plugin displays [Automatic Identification System (AIS)](https://en.wikipedia.org/wiki/Automatic_identification_system) positions and detailed information about nearby vessels. The AIS data is received via a network connection from an external AIS receiver.

The plugin can receive NMEA data through a network connection using TCP or UDP. GPS positions received from RMC/GGA NMEA messages can also be used as My location in OsmAnd.

:::caution DISCLAIMER
**This plugin is a hobby project and is not designed for reliability or accuracy. DO NOT rely on this software for navigation or safety of life.**
:::


## Required Setup Parameters {#required-setup-parameters}

To use the AIS Vessel Tracker plugin, you need to enable the plugin and configure a network connection to an external AIS/NMEA data source:

1. [Enable](../plugins/index.md#enable--disable) the plugin in the *Main Menu → Plugins → <Translate android="true" ids="plugin_ais_tracker_name"/>* (*Android*) / *<Translate ios="true" ids="plugin_ais_tracker_name"/>* (*iOS*).
2. Configure the [AIS settings](#plugin-settings).
3. Configure the connection to your **AIS/NMEA data source** using **TCP** or **UDP**.
4. Check that vessels are displayed on the OsmAnd map.

You can additionally enable *<Translate android="true" ids="ais_use_nmea_location"/>* (*Android*) / *<Translate ios="true" ids="ais_use_nmea_location"/>* (*iOS*) to use GPS positions from NMEA messages as your current location in OsmAnd.

## Vessels on the Map {#vessels-on-the-map}

AIS operates on *VHF frequencies* (161.975 MHz and 162.025 MHz) and has a limited signal range due to line-of-sight propagation.

***Typical AIS reception range:***

- 15–20 nautical miles (28–37 km)
- Depends on antenna height, environmental conditions, and obstacles

***AIS display on the map:***

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![AIS vessel tracker](@site/static/img/plugins/ais/ais.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![AIS vessel tracker](@site/static/img/plugins/ais/ais.webp)

</TabItem>

</Tabs>

When correctly set up, vessel positions will appear on the map. Key features:

- Vessels move based on real-time speed and course.
- New ships enter and exit the visible area dynamically.
- Tapping a vessel opens detailed information.


### AIS Vessel Information {#ais-vessel-information}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![AIS vessel tracker](@site/static/img/plugins/ais/ais_menu.png) ![AIS vessel tracker](@site/static/img/plugins/ais/ais_menu_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![AIS vessel tracker](@site/static/img/plugins/ais/ais_menu.webp)

</TabItem>

</Tabs>

AIS vessels transmit three types of data:

1. Static Information (unchanging data).  
    *Sent every **6 minutes** or upon request.*

    - **Ship Name** (*if set*)  
    - **MMSI (Maritime Mobile Service Identity)** (*Unique 9-digit ship identifier*)
    - **IMO Number** (*if available*)  
    - **Call Sign**  
    - **Ship Type** (*e.g., Cargo, Passenger, Fishing Vessel*)  
    - **Ship Dimensions** (*Length and Width*)  
    - **AIS Antenna Position** (*Relative to the ship's hull*)  

2. Dynamic Information (real-time data).  
    *Sent at different intervals depending on speed and maneuvering.*

    - **Ship Coordinates (Latitude & Longitude)**  
    - **Course Over Ground (COG)**  
    - **Speed Over Ground (SOG)**  
    - **Heading** (*Direction the bow is pointing*)
    - **Ship Status** (*Underway, Anchored, Maneuvering, etc.*)  
    - **Rate of Turn (ROT)** (*Speed of course change*)  
    - **Last Update Time**  

3. Voyage Information (manually set by crew).  
    *Sent every **6 minutes**, manually set by crew*

    - **Destination Port**
    - **Estimated Time of Arrival (ETA)**  
    - **Draught** (*Ship's water depth below surface*)  
    - **Cargo Type** (*if transmitted*)
    - **Number of People on Board** (*optional*)  

### AIS Symbols and Legends {#ais-symbols-and-legends}

[Guidelines for AIS Symbol Presentation](https://www.e-navigation.nl/sites/default/files/sn_circ243-rev.2_-_guidelines_for_the_presentation_of_navigation-related_symbols_terms_and_abbreviations.pdf)

| Symbols             | Description   |
|---------------------|---------------|
| | |
| **Vessel Types Symbols** |    |
| *Green triangle*    | Cargo ship    |
| *Blue triangle*     | Passenger ship |
| *Black triangle*    | Fishing vessel |
| *Yellow triangle*   | Tugboat       |
| *Red triangle*      | Tanker        |
| *White triangle*    | Military vessel |
| *Orange triangle*   | Special craft (e.g., pilot, icebreaker) |
| *Flashing Red triangle* | Vessel in distress |
| | |
| **Navigational Aids Symbols** |    |
| *Green Buoy*              | Starboard marker (right-hand side of the channel) |
| *Red Buoy*                | Port marker (left-hand side of the channel) |
| *Anchor symbol*           | Anchorage area |
| *Ship symbol (SS)*        | Ferry or passenger terminal |
| *Port Crane symbol*       | Cargo port |
| *Black circle*            | Offshore platform |
| | |
| **Status Indicators** |    |
| *Solid triangle*  | Moving vessel |
| *Hollow triangle* | Anchored or Moored |
| *Rotating arrow*  | Undergoing maneuver |
| *Red Flashing icon* | Emergency alert |
| *Orange Exclamation mark* | AIS safety message |
| | |
| **Route and Speed Indicators** |    |
| *Thin Blue line*  | Planned route |
| *Dotted line*     | Past track |
| *Clock icon*      | Estimated time of arrival (ETA) |
| *Wave icon*       | Speed over water |

## Plugin Settings {#plugin-settings}

The plugin settings define the connection to the AIS data source and how vessels are displayed on the map. They are saved separately for each [profile](../personal/profiles.md).

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Go to: *<Translate android="true" ids="shared_string_menu,plugins_menu_group,plugin_ais_tracker_name,shared_string_settings"/>*

![AIS settings](@site/static/img/plugins/ais/ais_settings_2.webp) ![Collision warning settings](@site/static/img/plugins/ais/ais_settings_cpa_andr.webp)  

**Connection**

- *<Translate android="true" ids="external_device_details_connection"/>* — Shows the connection status and protocol. Tap it to choose the protocol and enter the connection parameters:
    - *TCP* — Connects to an NMEA device at a known address. Enter the *<Translate android="true" ids="ais_host_or_ip"/>* and *<Translate android="true" ids="ais_port"/>* (`4001` by default).
    - *UDP* — Receives data broadcast on the local network. Enter the *<Translate android="true" ids="ais_port"/>* (`10110` by default).
- *<Translate android="true" ids="ais_use_nmea_location"/>* — Replaces the phone position with the position from the NMEA stream. If the stream stops, OsmAnd uses the phone position again. Disabled by default.
- *<Translate android="true" ids="ais_run_in_background"/>* — Keeps receiving AIS data when the screen is off or OsmAnd is in the background. Disabled by default.

The connection can have the following statuses: *<Translate android="true" ids="ais_connection_not_set_up"/>*, *<Translate android="true" ids="ais_connection_not_connected"/>*, *<Translate android="true" ids="ais_connection_connecting"/>*, *<Translate android="true" ids="external_device_connected"/>*, *<Translate android="true" ids="ais_connection_no_data"/>*, and *<Translate android="true" ids="ais_connection_failed"/>*. When the connection is active, the number of received vessels is shown below.

**<Translate android="true" ids="ais_vessels_on_the_map_group"/>**

- *<Translate android="true" ids="ais_objects_visibility"/>* — Defines what happens to vessels without a signal:
    - *<Translate android="true" ids="ais_mark_as_outdated"/>* — The vessel symbol is crossed out after the selected time without a signal: 2–15 minutes or *<Translate android="true" ids="shared_string_off"/>*. The default value is 4 minutes.
    - *<Translate android="true" ids="ais_hide_after"/>* — The vessel is removed from the map after the selected time without a signal: 3–20 minutes. The default value is 7 minutes.
- *<Translate android="true" ids="ais_collision_warning"/>* — Highlights a vessel in red when it is projected to pass too close to your position. Disabled by default. When it is enabled, you can set:
    - *<Translate android="true" ids="ais_cpa_warning_time_title"/>* — How long before the closest approach the vessel is highlighted: 1–60 minutes. The default value is 1 minute.
    - *<Translate android="true" ids="ais_cpa_safe_distance"/>* — The distance below which an approach is considered dangerous: 0.02–2 nautical miles. The default value is 0.02 nautical miles. The distance is shown in the units of the selected profile.

**Note:** The collision warning only changes the vessel color on the map, without a sound or notification. It may not appear for vessels on opposite or nearly parallel courses.

**<Translate android="true" ids="ais_my_vessel"/>**

- *<Translate android="true" ids="ais_mmsi"/>* — The 9-digit identifier of your own vessel. Set it so that your vessel does not trigger collision warnings.
- *<Translate android="true" ids="ais_show_on_the_map"/>* — Shows the AIS marker of your own vessel on the map. Available only when the MMSI is set. Disabled by default.

</TabItem>

<TabItem value="ios" label="iOS">  

Go to: *<Translate ios="true" ids="shared_string_menu,plugins_menu_group,plugin_ais_tracker_name,shared_string_settings"/>*

![AIS vessel tracker](@site/static/img/plugins/ais/ais_settings_ios.webp)

| Setting |  Description  | Example  |
|---------|---------------|----------|
| | | |
| **IP address settings** | | |
| Protocol   | Choose protocol for receiving AIS data | `UDP/TCP` |
| IP address | Define the IPv4 address of the AIS data source (if TCP is used) | `192.168.200.16` |
| TCP port   | Define TCP port number for AIS data | `4001` |
| UDP port   | Define UDP port for OsmAnd AIS reception  | `10110` |
| Use NMEA as location source   | Use GPS positions from RMC/GGA NMEA messages as My location  | `On/Off` |
| | | |
| **AIS Signal reception timeout** | |  |
| Ship outdated timeout      | Set timeout for ship outdated visibility: after this time without signal reception, the ship symbol will be crossed out | `2 - 15 min / Disabled` |
| Timeout for visibility when ship is lost     | Set a timeout for AIS object visibility: If no signal is received within the specified duration, the object will be automatically removed from the display | `3 - 20 min` |
| | | |
| **Closest Point of Approach (CPA) Alerts** | | |
| CPA Warning Time | Vessel is marked red if time to CPA is below this limit | `1 - 60 min / Disabled` |
| CPA Warning Distance | Vessel is marked red if distance to CPA is below this limit | `0.02 - 2 nautical miles` |

</TabItem>

</Tabs>


### AIS Simulation Mode {#ais-simulation-mode}

> *You can simulate AIS vessel positions using [OsmAnd Development plugin](../plugins/development.md).*

1. **Download AIS data text files**:

    - [AIS Test 1](https://github.com/user-attachments/files/18689404/ais_test_1.txt)
    - [AIS Test 2](https://github.com/user-attachments/files/18689405/ais_test_2.txt)
    - [Single 3](https://github.com/user-attachments/files/18689403/333.txt)

2. **Load AIS data into OsmAnd**  
Open *<Translate android="true" ids="shared_string_menu,plugins_menu_group,development,shared_string_settings,ais_load_data"/>* and select one of the downloaded files.

3. **View AIS vessels on the map**  
Vessel icons will appear based on the simulated data. Tap the vessel icon to view detailed information.


## Related Articles {#related-articles}

- [Interact with Map](../../user/map/interact-with-map.md)
- [Global Settings](../../user/personal/global-settings.md)
- [Vector Maps (Map Styles)](../../user/map/vector-maps.md)
- [Nautical Plugin](../../user/plugins/nautical-charts.md)


