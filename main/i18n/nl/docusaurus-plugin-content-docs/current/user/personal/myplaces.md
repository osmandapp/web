---
source-hash: d133c22a33fd4d63a08daa811ecf1bf62fb966db490fca41322c51c064862c8f
sidebar_position: 6
title:  Mijn Plaatsen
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

## Overzicht {#overview}

**Mijn Plaatsen** is de centrale hub in de OsmAnd-app voor het beheren en aanpassen van alle persoonlijke gegevens. U kunt deze sectie gebruiken om [Favoriete punten](#favorites) te organiseren die als belangrijk of vaak bezocht zijn gemarkeerd. Het tabblad [Tracks](#tracks) stelt u in staat GPX-bestanden te bekijken, importeren, opnemen en maken om u te helpen een gedetailleerde geschiedenis van uw routes en reizen bij te houden. U kunt ook uw [OpenStreetMap-bewerkingen](#openstreetmap-edits) beheren, wat het bijdragen aan kaartverbeteringen en -updates eenvoudig maakt. Op Android verzamelt het tabblad [Media](#media) al uw foto's, video's en audionotities op één plek, inclusief media die op de kaart zijn opgenomen en bestanden die aan favorieten zijn gekoppeld. Op iOS biedt Mijn Plaatsen ook toegang tot bladwijzers van [Reisgidsen](#travel-guides), zodat u opgeslagen reisinformatie kunt organiseren en snel kunt openen.

## Mijn Plaatsen Menu {#my-places-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ga naar: *<Translate android="true" ids="shared_string_menu,shared_string_my_places"/>*  

![Mijn Plaatsen Android](@site/static/img/personal/my_places_android_new.png) ![Mijn Plaatsen-menu Android](@site/static/img/personal/my_places_menu_android_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Ga naar: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places"/>*  

![Mijn Plaatsen iOS](@site/static/img/personal/my_places_ios_2.png)  ![Mijn Plaatsen-menu iOS](@site/static/img/personal/my_places_menu_ios.webp)

</TabItem>

</Tabs>

Mijn Plaatsen is georganiseerd per categorieën. Selecteer een tabblad om de bijbehorende gegevens te beheren.

**Opmerking:** Alle gegevens die zijn opgeslagen in het menu *Mijn Plaatsen* kunnen worden verplaatst met behulp van een speciaal `.osf`-formaat via applicaties op uw apparaat. Dit proces vereenvoudigt het opslaan en overdragen van gegevens tussen apparaten en stelt u in staat deze te delen met andere OsmAnd-gebruikers. 

### Favorieten {#favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ga naar: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Favorietenmenu Android](@site/static/img/personal/favorites_menu_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Ga naar: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Favorietenmenu iOS](@site/static/img/personal/favorites_menu_tab_ios.webp)

</TabItem>

</Tabs>

**Favorieten** stellen u in staat om belangrijke of vaak bezochte locaties te markeren. Deze favoriete punten zijn georganiseerd in mappen en kunnen worden aangepast met verschillende kleuren, vormen en pictogrammen. U kunt snel naar elke favoriete plaats navigeren via het menu **Mijn Plaatsen** zonder er herhaaldelijk naar te hoeven zoeken.

Voor volledige instructies, raadpleeg het artikel [Favorieten](../personal/favorites.md).

### Tracks {#tracks}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ga naar: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_files"/>*

![Mijn Plaatsen met tracks in Android](@site/static/img/personal/tracks/view_all_tracks_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Ga naar: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_tracks"/>*

![Mijn Plaatsen met tracks in iOS](@site/static/img/personal/tracks/my_places_tracks_menu_ios.webp)

</TabItem>

</Tabs>

**Tracks** bieden krachtige hulpmiddelen voor het opnemen, maken en beheren van routes binnen OsmAnd. Ze kunnen worden gebruikt voor [navigatie](../navigation/setup/gpx-navigation.md), [ritregistratie](../plugins/trip-recording.md), of het [integreren](../personal/tracks/manage-tracks.md#import) van externe GPX-bestanden.

Voor uitgebreide begeleiding, zie het artikel [Tracks beheren](../personal/tracks/manage-tracks.md).

### OpenStreetMap-bewerkingen {#openstreetmap-edits}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ga naar: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Delen](@site/static/img/plugins/osm-editing/my_places_osm.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Ga naar: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Delen](@site/static/img/plugins/osm-editing/my_places_osm_ios.webp)

</TabItem>

</Tabs>

De functie **OpenStreetMap-bewerkingen** van OsmAnd stelt u in staat bij te dragen aan de wereldwijde kaartgemeenschap door kaartgegevens toe te voegen, te wijzigen of er commentaar op te geven.

Raadpleeg de [OSM-bewerkingsplugin](../plugins/osm-editing.md) voor stapsgewijze instructies.

### Media {#media}

<InfoAndroidOnly />

Ga naar: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_media"/>*

![Tabblad Media in Mijn Plaatsen](@site/static/img/personal/my_places_media_android.webp)

Het tabblad **Media** toont alle foto's, video's en audionotities in OsmAnd: notities die op de kaart zijn opgenomen met de [Media-plugin](../plugins/audio-video-notes.md), bestanden die aan [favorieten](../personal/favorites.md#media) zijn gekoppeld en media die zijn gekoppeld aan waypoints van tracks die op de kaart worden weergegeven.

**Sorteren en weergave.** Gebruik de chips boven de lijst om de weergave van de media te wijzigen:

- **Sorteren** — <Translate android="true" ids="gallery_sort_nearest"/>, <Translate android="true" ids="gallery_sort_last_modified"/>, <Translate android="true" ids="gallery_sort_name_a_z"/>, <Translate android="true" ids="gallery_sort_name_z_a"/>, <Translate android="true" ids="gallery_sort_newest_first"/>, <Translate android="true" ids="gallery_sort_oldest_first"/>, <Translate android="true" ids="gallery_sort_size_large_small"/>, <Translate android="true" ids="gallery_sort_size_small_large"/>, <Translate android="true" ids="gallery_sort_duration_long_short"/>, <Translate android="true" ids="gallery_sort_duration_short_long"/>.
- **<Translate android="true" ids="shared_string_grid"/>** — Schakelt tussen de lijst- en rasterweergave.
- **<Translate android="true" ids="shared_string_group"/>** — Groepeert media op type: <Translate android="true" ids="shared_string_photo"/>, <Translate android="true" ids="shared_string_video"/> en <Translate android="true" ids="shared_string_audio"/>.

Elk item in de lijst toont een voorbeeld, de bestandsnaam en de datum, grootte en duur. De volgorde van deze gegevens volgt de geselecteerde sortering. De duur wordt alleen voor audio en video getoond. Als de media aan een favoriet of een track zijn gekoppeld, wordt de naam daarvan op de derde regel getoond. Onder de lijst toont een samenvatting het aantal foto's, video's en audionotities en hun totale grootte.

**Itemmenu.** Tik op **⋮** naast een media-item om het menu ervan te openen:

- **<Translate android="true" ids="shared_string_view"/>** — Opent de media in een viewer op volledig scherm. Audio begint met afspelen.
- **<Translate android="true" ids="shared_string_show_on_map"/>** — Centreert de kaart op de locatie van de media. Alleen beschikbaar voor media met coördinaten.
- **<Translate android="true" ids="shared_string_details"/>** — Opent de [details](#media) van de media.
- **<Translate android="true" ids="shared_string_rename"/>** — Wijzigt de bestandsnaam. Bij media die in OsmAnd zijn vastgelegd, wordt de nieuwe naam vóór het gegenereerde deel toegevoegd, zodat het bestand zijn datum, tijd en locatie behoudt, bijvoorbeeld `Beach Photo_2026-10-06_13-19-50_0jfaIJpQ--.jpg`. Zie het [patroon voor bestandsnamen](../personal/favorites.md#media).
- **<Translate android="true" ids="attach_to_favorite"/>** — Opent de lijst met favorieten om de media aan te koppelen.
- **<Translate android="true" ids="shared_string_share"/>** — Opent het deelmenu van het systeem met het bestand.
- **<Translate android="true" ids="shared_string_delete"/>** — Verwijdert het bestand permanent van het apparaat en verwijdert het uit alle favorieten waaraan het is gekoppeld.

**Details.** Het scherm <Translate android="true" ids="shared_string_details"/> toont een voorbeeld van de media en de volgende secties:

- **<Translate android="true" ids="shared_string_file"/>** — Naam, formaat, datum en tijd van aanmaak, grootte, resolutie (foto's en video's), duur (audio en video) en locatie in het geselecteerde coördinatenformaat. Tik op het locatie-icoon om de locatie op de kaart te openen.
- **<Translate android="true" ids="shared_string_attached_to"/>** — Favorieten waaraan de media zijn gekoppeld. Tik op **⋮** naast een favoriet en selecteer *<Translate android="true" ids="shared_string_detach"/>* om de media van deze favoriet te ontkoppelen, of *<Translate android="true" ids="shared_string_show"/>* om het contextmenu van de favoriet te openen.

Voor meer informatie, bezoek de pagina van de [Media-plugin](../plugins/audio-video-notes.md).

### Reisgidsen (iOS) {#travel-guides}

Ga naar: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_travel_guides"/>*

![Reisgidsen iOS](@site/static/img/plan-route/travel_guides_ios.webp)

De sectie **Reis** bevat bladwijzers van reisgidsen en artikelen die zijn opgeslagen voor offline toegang. U kunt uw opgeslagen reisinformatie vanuit Mijn Plaatsen snel openen, organiseren en beheren. De sectie Reis wordt alleen weergegeven wanneer meer dan één reisgids als bladwijzer is opgeslagen.

Voor gedetailleerde informatie, raadpleeg het artikel [Reisgidsen](../plan-route/travel-guides.md).

## Gerelateerde artikelen {#related-articles}

- [Tracks beheren](../personal/tracks/manage-tracks.md#import--export-track)
- [Favorieten](../personal/favorites.md)
- [OpenStreetMap-bewerking](../plugins/osm-editing.md)
- [Media](../plugins/audio-video-notes.md)
- [Reisgidsen](../plan-route/travel-guides.md)
- [Zoekgeschiedenis](../search/search-history.md#export-and-share)
- [Kleurenpaletschema's](../personal/color-palette-schemes.md)