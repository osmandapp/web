---
source-hash: 08b7dc41984ceb8233706355b4691209c15d17a0430de1562a11cb1adcc40045
sidebar_position: 3
sidebar_label: Kaart
title: Wereldkaart op de Website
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


## Overzicht {#overview}

De OsmAnd-webkaart is een wereldkaart gebaseerd op [OpenStreetMap (OSM)](https://www.openstreetmap.org/) gegevens. Het stelt gebruikers in staat om hun eigen gegevens te bekijken, zoals tracks en favorieten, navigatieroutes voor elk profiel te maken en toegang te krijgen tot extra functies zoals het weer, openbare GPX-tracks, POI's en Wikimedia-afbeeldingen. Verken en pas uw gegevenservaring rechtstreeks in uw browser aan.

![OsmAnd Web overzicht](@site/static/img/web/web_map_all.png)


## Kaart Contextmenu {#map-context-menu}

Om het te openen, klikt u met de rechtermuisknop ergens op de kaart. Dit menu bevat de volgende acties:

<!--
- **Where am I** – Quickly find your current location on the map. This feature displays the nearest addresses to the selected point on the map.
-->

- **Weer openen** – Ga naar het [Weermenu](../web/web-weather.md) om weergegevens te bekijken.
- **Nieuwe route maken** – Opent de [*Plan een route*-tool](../web/web-navigation.md) met de geselecteerde locatie als start- of eindpunt.
- **Favoriet toevoegen** – Hiermee kunt u een [favoriet](../web/web-favorites.md#favorites-actions) op elk punt op de kaart maken en opslaan voor eenvoudige toegang.
- **Route vanaf** – Stelt het geselecteerde punt in als de [startlocatie](../web/web-navigation.md#start-a-route) voor navigatie.
- **Route naar** – Stelt het geselecteerde punt in als de [bestemming voor navigatie](../web/web-navigation.md#start-a-route).
- **Coördinaten kopiëren** – Kopieert de coördinaten van het geselecteerde punt voor extern gebruik.
- **Regio's tonen** – Toont de regio's die bij de geselecteerde locatie horen.

<!--
- **Add pin** – Places a pin to mark a location on the map. ([Example](https://osmand.net/map/?pin=37.546483,-77.446446#15/37.5458/-77.4470))

![Map Context menu](@site/static/img/web/map_context_menu.png)

Add pin option will be added back once it becomes available again.
-->

![Kaart Contextmenu](@site/static/img/web/map_context_menu_2_new.png)


## Geselecteerd Object {#selected-object}

Wanneer een object op de kaart (zoals een POI, favoriet of navigatiepunt) is geselecteerd, wordt het gemarkeerd met een grotere pin. Slechts één object kan tegelijkertijd worden geselecteerd.

Als het geselecteerde object al zichtbaar is op het scherm, verplaatst de kaart zich niet. Als het buiten het huidige zichtveld ligt, centreert de kaart erop zonder het zoomniveau te wijzigen.

De geselecteerde marker blijft zichtbaar bij het zoomen op de kaart.

Aangrenzende markers kunnen worden verborgen om het geselecteerde object gemakkelijker zichtbaar te maken.

Wanneer het kaarttype [OsmAnd vector (interactief)](#map-type) is ingeschakeld, kunt u objecten direct op de kaart selecteren, waaronder POI's, gebouwen, huisnummers en haltes van het openbaar vervoer. Wanneer u de aanwijzer boven een selecteerbaar object houdt, verandert deze in een wijzende hand. Objecten zonder naam of pictogram, zoals naamloze wegen en voetpaden, kunnen niet worden geselecteerd.

Door een object te selecteren opent u het detailpaneel:

- **POI** — het paneel toont dezelfde informatie en snelle acties als in de resultaten van [Zoeken](web-search.md) en de [POI-overlay](#poi-overlay).
- **Object zonder POI-gegevens** — bijvoorbeeld een gebouw of een huisnummer. Het paneel toont het objecttype, het adres en de coördinaten.
- **Halte van het openbaar vervoer** — het paneel kan ook de sectie Lijnen met het filter voor het vervoerstype bevatten, zoals beschreven in [Vervoersstops](#transport-stops).

Als er meerdere objecten op het geselecteerde punt liggen, toont het paneel ze één voor één. Gebruik de pijlen naast de sluitknop om tussen ze te wisselen. De terugpijl verschijnt vanaf het tweede object en de vooruitpijl is inactief bij het laatste.

![Geselecteerd Object](@site/static/img/web/selected_object_favorite.png) ![Geselecteerd Object](@site/static/img/web/several_objects.webp)



## Menu Kaart configureren {#configure-map-menu}

Het menu Kaart configureren stelt u in staat om de weergave-instellingen voor kaartgegevens te beheren, zoals POI-lagen, favorieten, tracks, hoogtelijnen, terrein en kaarttype. Dit menu is beschikbaar nadat u bent ingelogd op uw OsmAnd-account. Om het te openen, klikt u op de knop in de **linkerbovenhoek** of opent u het via het **Menu**.

- [POI-overlay...](#poi-overlay). Hiermee kunt u de benodigde POI-categorieën kiezen en op de kaart weergeven.
- [Favorieten](#favorites). Schakel de weergave van favorieten op de kaart in of uit.
- [Tracks](#tracks). Bevat GPX-tracks die zichtbaar zijn op de kaart.
- [Vervoersstops](#transport-stops). Schakel de weergave van openbare vervoersstops op de kaart in of uit. 
- [Hoogtelijnen](#contour-lines). Schakel de weergave van hoogtelijnen op de kaart in of uit.
- [Terrein](#terrain). Schakel het terrein-kleurenschema op de kaart in of uit.
- [OsmAnd vector (interactief) / OsmAnd raster (tegels)](#map-type). Toont het momenteel gebruikte kaarttype en stelt u in staat te schakelen tussen de vectorkaart en de rasterkaart.

![Menu Kaart configureren](@site/static/img/web/configure_map_web_new_2.webp)


### POI-overlay {#poi-overlay}

De functie POI-overlay stelt u in staat om Points of Interest (POI's) op de kaart weer te geven op basis van geselecteerde categorieën. Dit is handig wanneer u plaatsen direct op de kaart wilt doorbladeren.

Om de overlay te openen: *Menu Kaart configureren → POI-overlay*...De overlaylijst bevat 18 categorieën. U kunt één categorie inschakelen of meerdere categorieën in elke combinatie inschakelen. Wanneer ten minste één categorie is ingeschakeld, biedt de overlay een actie **Alles deselecteren** om de selectie in één keer te wissen.

**Opmerking:** Als u op zoek bent naar een specifieke plaats, kunt u ook de [**Zoeksectie**](web-search.md) op de kaart gebruiken.

Zodra POI's worden weergegeven, opent het selecteren van een POI-marker op de kaart het detailpaneel dat de beschikbare informatie voor dat object toont. Afhankelijk van de POI kan het bevatten: plaatsnaam en type, adres, contactvelden, OSM-gerelateerde identificatiegegevens en coördinaten, referentielinks (Wikipedia, Wikidata), indien aanwezig. 

Voor POI's die online foto's hebben, toont het detailpaneel een blok Online foto's met miniaturen. Toon alles opent een galerijweergave met de volledige fotolijst. In de fotoviewer toont OsmAnd Web fotometagegevens indien beschikbaar, inclusief: datum, auteur, licentie en beschrijving.

In het POI-detailpaneel zijn snelle acties beschikbaar via de actieknoppen:
- *Aan favorieten toevoegen* — slaat de POI op in uw Favorieten.
- *Delen* — genereert een deelbare link die de POI direct opent in OsmAnd Web. De link bevat de POI-naam, type en coördinaten (pin).
- *Route vanaf* — stelt de geselecteerde POI in als startpunt en opent het Routepaneel zodat u een bestemming en profiel kunt kiezen.
- *Navigatie* — stelt de geselecteerde POI in als bestemmingspunt voor navigatie.

![POI's menu](@site/static/img/web/poi_categories.png) ![POI's menu](@site/static/img/web/poi_photo_new.png)


### Favorieten {#favorites}

Met één klik kunt u favorieten op de kaart in- of uitschakelen. Echter, alleen favorieten met [**Toon op kaart ingeschakeld**](../web/web-favorites.md#manage-favorites) worden weergegeven.


### Tracks {#tracks}

Deze sectie bevat een lijst van uw [**GPX-tracks die zichtbaar zijn op de kaart**](../web/web-tracks.md#visible-on-the-map) en **Recent zichtbaar**-tracks.

- U kunt tracks direct in- of uitschakelen.  
- Schakel tracks in of uit vanuit de lijst **Recent zichtbaar**.  

Elke track heeft een menu (⋮) met de volgende commando's:

- **Track verbergen**: Verbergt de momenteel zichtbare track van de kaart.  
- **Track zichtbaar maken**: Toont een track uit de lijst Recent zichtbaar op de kaart.  
- **Uiterlijk**: Opent het paneel Uiterlijk voor een track uit OsmAnd Cloud. Onder dit item toont het menu onlangs gebruikte kleuren. Klik op een kleur om deze op de track toe te passen.
- **Hernoemen**: Hiermee kunt u de track hernoemen voor eenvoudiger identificatie.  
- **Dupliceren**: Maakt een kopie van de track.
- **Delen**: Opent het deelscherm (dezelfde als voor [Favorieten](../web/web-favorites.md#share)).
- **Downloaden**: Slaat de track op uw lokale apparaat op.  
- **Verwijderen**: Verwijdert de track permanent uit de lijst.

Wanneer u een track opent, wordt een paneel met een bovenste actie-balk weergegeven. De balk toont de tracknaam en biedt snelle toegang tot acties. Naast de commando's van het driepuntmenu bevat de bovenste balk **Bewerken** en **Uiterlijk**. Voor tracks uit OsmAnd Cloud opent Uiterlijk een paneel waarin u de kleur en breedte van de track kunt wijzigen (*Dun*, *Gemiddeld*, *Dik* of *Aangepast* van 1 tot 24) en *Richtingspijlen* en *Start-/finishpictogrammen* kunt in- of uitschakelen. De kaart toont een voorbeeld van de wijzigingen. Klik op **Pas toe** om ze op te slaan. **Terugzetten naar standaardwaarden** herstelt de waarden uit het GPX-bestand; klik op **Pas toe** om ze op te slaan.

Het trackpaneel bevat de volgende tabbladen:

- Overzicht — toont algemene trackinformatie.
- Track — momenteel niet geïmplementeerd.
- Punten — toont waypoints en routepunten gegroepeerd op type.

![Menu Kaart configureren Tracks](@site/static/img/web/configure_map_track_new.webp) ![Menu Kaart configureren Tracks](@site/static/img/web/configure_map_track_2_new.webp)

### Vervoersstops {#transport-stops}

De optie **Vervoersstops** stelt u in staat om openbare vervoersstops direct op de kaart weer te geven. Wanneer ingeschakeld, verschijnen stopmarkeringen over de hele kaart, die locaties vertegenwoordigen waar openbare vervoersroutes stoppen. Het selecteren van een vervoersstop opent een contextpaneel met informatie over die stop en de vervoersroutes die erdoorheen gaan. Het stoppaneel bevat verschillende secties.

**1. Stopinformatie**

De bovenste sectie toont basisinformatie over de geselecteerde stop, inclusief de naam en locatie. Snelle actieknoppen stellen u in staat om: *De stop aan Favorieten toevoegen, Een link naar de stop te delen, Navigatie vanaf de stop te starten, De stop als bestemming in te stellen*.

**2. Lijnen**

De sectie Lijnen somt alle openbare vervoersroutes op die door de geselecteerde stop gaan. Elk item toont: het vervoerstype, het routenummer en de routenaam.

Het selecteren van een route opent een routagedetailpaneel met aanvullende informatie over die route, inclusief het aantal stops en het gemiddelde interval tussen voertuigen (indien beschikbaar).

Het routagedetailpaneel toont ook de volledige lijst van stops langs de route. De momenteel geselecteerde stop is gemarkeerd, en u kunt een andere stop selecteren om de locatie op de kaart te bekijken. Stops vóór de geselecteerde stop kunnen worden samengevouwen tot één item (bijvoorbeeld “15 stops ervoor”).

Navigatieknoppen stellen u in staat om tussen stops langs de route te navigeren met de bedieningen *Vorige* en *Volgende*. Wanneer een stop is geselecteerd, wordt de locatie op de kaart gemarkeerd. De geselecteerde route en de stops ervan worden ook op de kaart weergegeven om de routirichtingen te visualiseren.

**3. Vervoerstypefilter**

Een vervoerstypefilter stelt u in staat om de routes in de lijst te filteren. Standaard is de filter ingesteld op *Alle* en worden alle beschikbare routes weergegeven. U kunt een specifiek vervoerstype selecteren (bijvoorbeeld Bus, Tram of Metro) om alleen routes van dat type te tonen. De filter wordt elke keer dat het stoppaneel wordt geopend teruggezet naar *Alle*.

**4. Dichtbijzijnde routes**

De sectie Dichtbijzijnde routes kan aanvullende routes tonen die zich dicht bij de geselecteerde stop bevinden. Dit helpt u om snel alternatieve vervoersopties in de omliggende omgeving te ontdekken.

![Vervoersstops](@site/static/img/web/configure_map_transport_stops.png)

### Hoogtelijnen {#contour-lines}

**Hoogtelijnen** tonen de vorm van het terrein en de hoogte ervan. Dit is een betaalde functie, beschikbaar met [Maps+ of OsmAnd Pro](https://osmand.net/docs/user/purchases/).

Om ze weer te geven, zet u de schakelaar **Hoogtelijnen** in het menu Kaart configureren aan. De schakelaar staat standaard uit.

Hoogtelijnen zijn beschikbaar op de kaart [OsmAnd vector (interactief)](#map-type). Als de rasterkaart is geselecteerd, toont het item de hint *Beschikbaar met vectorkaarten*. Klik erop om het kaarttype naar vector te wijzigen en zet daarna de schakelaar aan.

Het detailniveau hangt af van de zoom van de kaart, die in de pagina-URL na `#` wordt weergegeven:

- **Zoom 13** — hoogtelijnen verschijnen op de kaart.
- **Zoom 14** — hoogtelabels verschijnen, beginnend bij intervallen van 20 m of 200 ft.
- **Zoom 15 en hoger** — gedetailleerdere labels verschijnen, beginnend bij intervallen van 10 m of 40 ft.

De hoogte wordt in voet weergegeven als de geselecteerde optie [Lengte-eenheden](#units) voet gebruikt, en in meters bij alle andere opties.

![Menu Kaart configureren Hoogtelijnen](@site/static/img/web/configure_map_contour_lines.webp)

### Terrein {#terrain}

De sectie **Terrein** is een betaalde functie, beschikbaar met [Maps+ of OsmAnd Pro](https://osmand.net/docs/user/purchases/). Om deze functie te gebruiken, moet u eerst inloggen op uw OsmAnd-account.

In deze sectie kunt u:

- Een **kleurenschema** voor terrein kiezen:
  - **Reliëfschaduw**
  - **Helling**
  - **Hoogte**
- De zichtbaarheid van de geselecteerde terreinlaag aanpassen van **0% tot 100%**.

![Menu Kaart configureren Terrein](@site/static/img/web/configure_map_terrain.png)

### Kaarttype {#map-type}

Selecteer het kaarttype-item in het menu Kaart configureren om een van de volgende opties te kiezen:

- **OsmAnd vector (interactief)** — het standaardkaarttype. Het toont gedetailleerde kaartgegevens in een stijl die lijkt op die van de OsmAnd-app. Op dit kaarttype kunt u [objecten direct op de kaart selecteren](#selected-object).
- **OsmAnd raster (tegels)** — de kaart wordt weergegeven als kant-en-klare afbeeldingen. Op dit kaarttype kunt u alleen markers selecteren die over de kaart worden weergegeven, zoals resultaten van [Zoeken](web-search.md), markers van de [POI-overlay](#poi-overlay), [favorieten](#favorites) en [vervoersstops](#transport-stops).

Het geselecteerde kaarttype wordt opgeslagen en toegepast wanneer u de kaart de volgende keer opent. **Terugzetten naar standaardwaarden** in de header van Kaart configureren schakelt de kaart terug naar **OsmAnd vector (interactief)**.

Terwijl de vectorkaart wordt geladen, wordt er een voortgangsring weergegeven op de knop Kaart configureren.

De vectorkaart vereist een browser met WebGL-ondersteuning. Als WebGL niet beschikbaar is, schakelt de kaart automatisch over naar **OsmAnd raster (tegels)**.


## Instellingen {#settings}

In de Web Planner zijn de *Algemene instellingen* (Weergavetaal, Lengte-eenheden, Snelheidseenheid) beschikbaar voor alle gebruikers, ongeacht of u bent ingelogd of niet. Zodra u inlogt met uw OsmAnd-account, verschijnt er een extra sectie OsmAnd Cloud in het Instellingspaneel. U kunt meer lezen over OsmAnd Cloud [hier](./web-cloud.md).

### Taal {#language}

Om de interfacetaal te wijzigen:

*Ga naar: Menu → ⚙ Instellingen → Weergavetaal*

![Web Taal](@site/static/img/web/web_language.png)

### Eenheden {#units}

*Ga naar: Menu → ⚙ Instellingen → Lengte-eenheden*  
*Ga naar: Menu → ⚙ Instellingen → Snelheidseenheid*

U kunt kiezen welke eenheden worden gebruikt om afstand, hoogte en snelheid weer te geven op de kaart, in routedetails en in meetgereedschappen. Dit helpt u om OsmAnd consistent te houden met uw gewone gewoonten of regionale standaarden.

De optie **Lengte-eenheden** definieert hoe horizontale afstand en hoogte worden weergegeven:
- Kilometers/meters.
- Mijlen/voeten.
- Mijlen/meters.
- Mijlen/yards.
- Zeemijlen/meters.
- Zeemijlen/voeten. 

Bijvoorbeeld, een afstand van 10 km wordt weergegeven als ongeveer 6,21 mi als u een van de opties Mijlen/... kiest, of als ongeveer 5,40 nmi wanneer Zeemijlen/... is geselecteerd.

De optie **Snelheidseenheid** bepaalt hoe de huidige snelheid en snelheidslimieten worden weergegeven:
- Kilometer per uur.
- Mijl per uur.
- Meter per seconde.
- Minuten per mijl.
- Minuten per kilometer.
- Zeemijlen per uur (knopen). 

Bijvoorbeeld, een snelheid van 90 km/u komt overeen met 25 m/s of ongeveer 55,92 mph.

![Web Eenheden](@site/static/img/web/web_units_len.png) ![Web Eenheden](@site/static/img/web/web_units_spe.png)


<!--
## Map style {#map-style}

In this section of the menu, you can change the map style. You can read more about how to do this in the article [Vector Maps (Map Styles)](../map/vector-maps.md) for the OsmAnd app. The settings in the web version are no different.  
**Some examples:**

- Nautical map style

![OsmAnd Web Map Style](@site/static/img/web/web_map_style_nautical.png)

- Topo map style

![OsmAnd Web Favorites add](@site/static/img/web/web_map_style_topo.png)
-->


## URL-schema's {#url-schemes}

Voor eenvoudig gebruik van de OsmAnd-webservice (en applicatie) kunt u gebruikmaken van directe links. Dit zijn speciale URL's waarmee u locatiegegevens kunt overdragen en details kunt opnemen over pinnen, tracks, weer en meer.

Deze URL's kunnen worden gekopieerd en gedeeld via elk medium dat door uw apparaat wordt ondersteund en zijn compatibel met zowel de Android- als de iOS-versie van OsmAnd.

1. **URL met een pin op de kaart:**

  https://osmand.net/map/?pin=52.491143,7.116394#9/52.3924/6.3116

  ![OsmAnd Web Track maken](@site/static/img/plan-route/web_url_pin.png)

  De kaart opent gecentreerd op de pin. Het zoomniveau wordt overgenomen uit het deel van de URL na `#`. Als de URL geen dergelijk deel heeft, opent de kaart op zoomniveau 9. Dit geldt ook voor links die zijn gemaakt met de knop *Delen* in het [POI-contextmenu](../web/web-search.md#poi-actions).

2. **URL zonder pin op de kaart:**

  https://osmand.net/map/#9/52.3924/6.3116

  ![OsmAnd Web Track maken](@site/static/img/plan-route/web_url_without.png)

3. **URL met navigatie:** `osmand.net/map/navigate`

  https://osmand.net/map/navigate/?start=52.236210,5.119629&finish=52.412472,4.855957&type=osmand&profile=car&pin=52.491143,7.116394#9/52.3873/5.2570

  ![OsmAnd Web Track maken](@site/static/img/plan-route/web_url_track.png)

Afhankelijk van de opgegeven parameters kunnen URL-strings het volgende bevatten:

- **latitude**: breedtegraadwaarde als een getal.  
- **longitude**: lengtegraadwaarde als een getal.  
- **start-finish**: coördinaten voor navigatie.  
- **profile**: navigatieprofiel (bijv. auto, fiets).  
- **zoom**: zoomniveau.

4. **Weer**&nbsp; – &nbsp;`osmand.net/map/weather`

***Voorbeeld***, u kunt direct naar de weerpagina gaan met opgegeven coördinaten:  
    [`https://osmand.net/map/weather/#9/52.2394/21.0362`](https://osmand.net/map/weather/#9/52.2394/21.0362)

5. **Account**&nbsp; – &nbsp;`osmand.net/map/account`

6. **Kaart configureren**&nbsp; – &nbsp;`osmand.net/map/configure/`

7. **Tracks**&nbsp; – &nbsp;`osmand.net/map/mydata/tracks`

8. **Favorieten**&nbsp; – &nbsp;`osmand.net/map/mydata/favorites`

9. **Instellingen**&nbsp; – &nbsp;`osmand.net/map/settings`

10. **Plan een route**&nbsp; - &nbsp;`osmand.net/map/plan`

11. Directe link naar de huidige [**Verken-pagina**](https://osmand.net/docs/user/web/web-search#explore)&nbsp; - &nbsp;`osmand.net/map/search`

12. **POI-details**&nbsp; – &nbsp;`osmand.net/map/poi/`

13. **Kaartobject zonder POI-gegevens** (bijvoorbeeld een gebouw)&nbsp; – &nbsp;`osmand.net/map/obj/`


## Gerelateerde artikelen {#related-articles}

- [Kaart Contextmenu](../map/map-context-menu.md)
- [OsmAnd-account](./web-cloud.md)
- [Tracks](./web-tracks.md)
- [Favorieten](./web-favorites.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)