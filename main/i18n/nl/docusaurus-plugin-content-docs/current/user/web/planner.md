---
source-hash: 262c9b3c37c9ae20469d501e59f631d954932ce86abb6ee05d9ff3fad6b73d1e
sidebar_position: 9
sidebar_label:  Route Plannen
title: Route Plannen op de Website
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
-->


## Overzicht {#overview}

Met de OsmAnd Web Route Planner kunt u navigatieroutes aanmaken, tracks plannen en lokale bestanden rechtstreeks vanuit uw browser beheren. Deze webtool is handig voor het maken van gedetailleerde reisroutes die u kunt synchroniseren met uw app of kunt delen met anderen.


<!--
## Navigation Route {#navigation-route}

To create a navigation route, follow these steps:

- **Right-click** on the map to add waypoints:

  - *Navigate from*. Set the starting point.
  - *Navigate to*. Set the destination.
  - *Navigate via*. Add intermediate points if needed.

- After setting the start and end points, the route will be displayed on the map.

- In the **Route** block:

  - Move the start and end points if needed.
  - Edit the waypoints and choose the desired route type (e.g., car, bicycle, walking).

  ![OsmAnd Web Create Route](@site/static/img/web/navigation.png)

- Select the appropriate **Route Profile** for different navigation options.

  ![OsmAnd Web Create Route](@site/static/img/web/profile_type.png)

- Click on the orange circles along the route to view detailed navigation instructions.

  ![OsmAnd Web Create Route](@site/static/img/web/nav_instr.png)

- To share the route, copy the URL. Example: [https://osmand.net/map/?start=43.792163,11.215324&finish=43.852850,11.121941&via=43.812605,11.134644&type=osmand&profile=bicycle#13/43.8200/11.1352](https://osmand.net/map/?start=43.792163,11.215324&finish=43.852850,11.121941&via=43.812605,11.134644&type=osmand&profile=bicycle#13/43.8200/11.1352)

-->


## Nieuwe Route Aanmaken {#create-new-route}

Er zijn twee manieren om een nieuwe route te starten in Route plannen. De eerste optie is direct vanaf de kaart: rechtermuisklik ergens op de kaart en selecteer **Nieuwe route aanmaken**. De tweede optie is vanaf het linker paneel: klik op de knop **Track aanmaken**.

Zodra de route is aangemaakt, voeg punten direct toe op de kaart. Elke klik plaatst het volgende punt, en de planner bouwt de route tussen de punten.

![OsmAnd Web Nieuwe route aanmaken](@site/static/img/web/create_new_route_1.png)

### Track Importeren {#import-track}

Als u al een trackbestand hebt, kunt u het importeren in Route plannen en doorgaan met werken eraan in de Web Planner. Klik op de knop **Track importeren** en selecteer een GPX-bestand van uw computer. Na de upload verschijnt de track in uw lokale lijst en opent deze in de planner, zodat u deze op de kaart kunt bekijken en doorgaan met bewerken en beheren in de trackpanelen.

### Lokale Bestanden {#local-files}

Alle routes en tracks die u aanmaakt of importeert in Route plannen worden toegevoegd aan de Lokale lijst in het linker paneel. Dit maakt het eenvoudiger om meerdere GPX-bestanden op één plaats te bewaren en tussen hen te schakelen tijdens het plannen.

Elk item in de lijst heeft een schakelaar waarmee u de track snel op de kaart kunt tonen of verbergen. Selecteer een track uit de lijst om deze te openen in de planner en doorgaan met werken eraan. 

![OsmAnd Web Nieuwe route aanmaken](@site/static/img/web/local_files.png)


## Track Beheren {#manage-track}

Wanneer u een route aanmaakt of importeert in Route plannen, opent een verticaal trackpaneel. Dit paneel stelt u in staat om het routeringsprofiel te wijzigen en de route te beheren.

Klik op de profielbesturing om het dialoogvenster **Profiel wijzigen** te openen. Selecteer het vereiste profiel (bijvoorbeeld Auto, Fiets of Voetganger), kies vervolgens hoe u het wilt toepassen: *Volgende segmenten* past het profiel alleen toe op nieuwe delen die vanaf dit punt worden toegevoegd, terwijl *Alle segmenten* de gehele route herberekent met het geselecteerde profiel.

Vanuit het trackpaneel kunt u ook de track **Verwijderen** uit uw lokale lijst. Gebruik **Ongedaan maken** om de laatste wijziging aan de track te annuleren, zoals het toevoegen van punten, het wissen van punten of waypoints, bijsnijden of splitsen, en **Opnieuw uitvoeren** om deze te herhalen. Het Overzichtspaneel toont de waarden van de vorige stap. Gebruik na *Ongedaan maken* of *Opnieuw uitvoeren* opnieuw *Hoogte (Satelliet) → herberekenen* om de satelliethoogtegegevens bij te werken.

In het [Overzichtspaneel](#overview-panel) kunt u **Opslaan in cloud** om de route voor later gebruik te bewaren en het **Downloaden** als GPX-bestand.

![OsmAnd Web Track beheren](@site/static/img/web/manage_track_2_new.png) ![OsmAnd Web Track beheren](@site/static/img/web/change_profile.png)


### Trackpunten bewerken {#edit-track-points}

Om één punt te bewerken, klikt u er met de rechtermuisknop op de kaart op. Het menu toont alleen de acties die voor dit punt beschikbaar zijn:

- **Verwijder punt** — verwijdert het punt uit de track.
- **Alles wegknippen voor dit punt / Alles wegknippen na dit punt** — verwijdert alle punten voor of na het geselecteerde punt.
- **Hiervoor splitsen / Hierna splitsen** — splitst de track bij het geselecteerde punt in afzonderlijke delen. De verbinding tussen de delen wordt verwijderd.
- **Hiervoor samenvoegen / Hierna samenvoegen** — verbindt de gesplitste delen weer. Beschikbaar aan de uiteinden van de gesplitste delen.
- **Profiel hiervoor / Profiel hierna** — opent het dialoogvenster *Profiel wijzigen* voor de segmenten voor of na het punt. *Vorig segment* of *Volgende segment* wijzigt alleen het dichtstbijzijnde segment, terwijl *Alle voorgaande segmenten* of *Alle volgende segmenten* elk segment aan die kant van het punt wijzigt.

Wanneer u met een routeringsprofiel een punt toevoegt aan een geïmporteerde opgenomen track, verschijnt het dialoogvenster *Segment met routering toevoegen*. Na uw bevestiging worden de opgenomen punten één segment, waarvan de geometrie niet kan worden bewerkt. *Splitsen* en *Profiel hiervoor / Profiel hierna* zijn niet beschikbaar voor dit segment.

![OsmAnd Web Trackpunten bewerken](@site/static/img/web/edit_track_points.webp)


## Trackdetails Panelen {#track-details-panels}

Het lokale trackmenu bevat drie panelen: **Overzicht**, **Track** en **Punten**. Gebruik ze om trackinformatie te bekijken en routepunten en waypoints te beheren.

### Overzichtspaneel {#overview-panel}

Het Overzichtspaneel vat de geselecteerde track samen en toont belangrijke route- en hoogtegegevens. Het bevat een snel overzicht van de routestatistieken, plus grafieken en aanvullende trackanalyse op basis van beschikbare kaartgegevens.

Het samenvattingsgedeelte toont:

- Punten — het aantal routepunten dat is gebruikt om de route op te bouwen.
- Afstand — de totale routelengte.
- Stijging / daling — totale stijging en totale daling langs de route.
- Hoogte (min/gem/max) — hoogte-statistieken voor de route.
- Als hoogtegegevens ontbreken of moeten worden bijgewerkt, gebruik Hoogte (Satelliet) → herberekenen om de hoogte te herbouwen met behulp van satellietgegevens (indien beschikbaar).

Onder de samenvatting biedt het paneel grafieken:

- Hoogte — een hoogteprofiel van de route.
- Helling — een hellingsgrafiek die gradiëntveranderingen langs de track toont.
- Snelheid — een snelheidsgrafiek langs de track.

U kunt de volgende opties in- of uitschakelen:

- Trackpunten tonen — toont trackpunten op de kaart.
- Waypoints tonen — toont waypoints op de kaart.

Voor aanvullende trackdetails, open de analysesecties:

- Wegentype — verdeelt de track in segmenten op basis van wegeclassificatie.
- Oppervlak — toont oppervlaktypes langs de route op basis van OSM-gegevens.
- Gladheid — toont segmentgladheid op basis van OSM-tags.

![OsmAnd Web Infopaneel](@site/static/img/web/overview_panel.png) 

### Track-paneel {#track-panel}

Het Track-paneel toont de lijst van routepunten die zijn gebruikt om de track op te bouwen. Gebruik het om de routestructuur te beoordelen en te bewerken: sleep punten om ze te herordenen, verwijder punten met behulp van het verwijderpictogram, of gebruik Punten wissen om alle punten te verwijderen en opnieuw te beginnen.

![OsmAnd Web Trackpaneel](@site/static/img/web/track_panel_new.png)

### Punten-paneel {#points-panel}

Het Punten-paneel wordt gebruikt om waypoints voor de geselecteerde track te bekijken en te beheren. Waypoints kunnen worden toegevoegd vanuit het contextmenu van de kaart — rechtermuisklik op de kaart en kies de optie om **Routepunt toevoegen**, vul vervolgens de waypointdetails in (zoals naam, pictogram en kleur) en sla het op.

Waypoint-bewerking gebruikt dezelfde interface als [Favorieten bewerken](../web/web-favorites.md#edit-favorites). U kunt waypoint-eigenschappen zoals naam, adres, beschrijving, pictogram, kleur en vorm wijzigen met behulp van het uniforme Bewerkingspaneel. De geselecteerde weergave wordt zowel in het bewerkingspaneel als rechtstreeks op de kaart weergegeven.

In de Waypoints-lijst kunt u beheren of waypoints op de kaart worden weergegeven en individuele waypoints verwijderen indien nodig. Om alle waypoints van de track tegelijk te verwijderen, gebruik *Alle waypoints wissen*.

![OsmAnd Web Waypoints-paneel](@site/static/img/web/points_panel_new.png)


## Gerelateerde Artikelen {#related-articles}

- [Een Route Plannen](../plan-route/create-route.md)
- [Reisgidsen](../plan-route/travel-guides.md)
- [Navigatie](../web/web-navigation.md)