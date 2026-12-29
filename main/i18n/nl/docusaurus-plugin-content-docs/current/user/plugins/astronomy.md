---
source-hash: 0bc5d1b764cab40892d234cdb526a78904f75c7073c9a61d6b8a905043b2f4c1
sidebar_position: 3
title: Astronomie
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

## Overzicht {#overview}

:::tip Aankoop
De Astronomie-plugin is een [betaalde functie](../purchases/index.md).  
:::

De Astronomie-plugin toont een hemeloverlay met sterren, sterrenbeelden, de Zon, de Maan en planeten direct op de kaart. Het gebruikt een offline hemelcatalogus om de huidige en toekomstige posities van hemellichamen te berekenen en weer te geven. De plugin stelt gebruikers ook in staat om de nachtelijke hemel te verkennen, objecten te identificeren en waarnemingen te plannen door hun banen over de hemel te bekijken.

De plugin werkt volledig offline met ingebouwde sterrencatalogi, waardoor hemelverkenning mogelijk is zelfs zonder internetverbinding.


## Vereiste instelparameters {#required-setup-parameters}
  
De volgende instellingen zijn vereist om de Astronomie-overlay weer te geven:

1. Activeer de [**Astronomie**-plugin](../plugins/index.md#enable--disable) vanuit het *Plugins*-gedeelte van het *Hoofdmenu*
2. Gebruik **Menu → Sterrenkaart** om het speciale scherm met sterrenhemel, instellingen en tijdregelaars te openen.
3. Selecteer **tijd en datum** met behulp van de regelaars op het Sterrenkaart-scherm.
4. Pas aan wat er op de Sterrenkaart wordt weergegeven met behulp van [**Weergave configureren**](#configure-view) — bijvoorbeeld, schakel zichtbare objecten en weergavehulpmiddelen in of uit.
5. Tik op de knop **Sluiten (X)** bovenaan het Sterrenkaart-scherm om de Sterrenkaart te verlaten en terug te keren naar de Aardekaart.

Op Android werkt de plugin met beide kaartweergavemotoren, maar presteert het beste in OpenGL-modus.

## Sterrenkaart-scherm {#star-map-screen}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

**Ga naar:** *Geactiveerde plugin → <Translate android="true" ids="shared_string_menu,star_map"/>* 

![Sterrenkaartscherm](@site/static/img/plugins/starwatcher/view_new_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

**Ga naar:** *Geactiveerde plugin → <Translate ios="true" ids="shared_string_menu,star_map"/>* 

![Sterrenkaartscherm](@site/static/img/plugins/starwatcher/view_ios.webp)

</TabItem>

</Tabs>  

Het speciale **Sterrenkaart-scherm** toont een interactieve hemelkoepel met sterren, sterrenbeelden, planeten, Zon- en Maanbanen. Onderaan het scherm kun je toegang krijgen tot de volgende regelaars: 
- [**Zoeken**](#search) — opent het Zoekscherm waar je naar hemellichamen kunt zoeken en hemelcatalogi en categorieën kunt doorbladeren. 
- **Tijd en datum** — laat je de datum en tijd wijzigen om de hemel op verschillende momenten in het verleden of de toekomst te observeren. Dit is handig voor het plannen van waarnemingen, het volgen van objectbewegingen of het leren hoe de hemel in de loop van de tijd verandert. Als je een aangepaste datum/tijd instelt, toont de chip de volledige datum en tijd, en verschijnt er een resetknop ernaast om terug te keren naar de huidige systeemtijd.
- **<Translate android="true" ids="magnitude_filter"/>** — stelt je in staat om te beperken welke sterren worden weergegeven op basis van hun helderheid. Gebruik de schuifregelaar om de maximale groottewaarde in te stellen. Lagere waarden tonen alleen de helderste sterren, terwijl hogere waarden zwakkere sterren en deep-sky-objecten onthullen. Dit helpt om visuele rommel te verminderen of te simuleren wat met het blote oog zichtbaar is.
- **<Translate android="true" ids="zoomIn"/> / <Translate android="true" ids="zoomOut"/>** — wijzig de schaal van de Sterrenkaart geleidelijk, één stap per tik. De knoppen worden getoond op Android-tablets en op Mac, in één kolom boven de knop <Translate android="true" ids="magnitude_filter"/>.
- [**<Translate android="true" ids="astro_configure_view"/>**](#configure-view) — opent weergave-instellingen die bepalen hoe objecten, banen en referentielijnen op de Sterrenkaart worden weergegeven.

Het scherm rendert de volledige hemisfeer boven je locatie, afgestemd op de kompasrichting. De Sterrenkaart kan handmatig worden gedraaid door het scherm te slepen. Na een snelle veegbeweging blijft de hemel nog even doorbewegen en vertraagt daarna geleidelijk. Handmatige rotatie van de Sterrenkaart beïnvloedt de oriëntatie van de Aardekaart niet. De Aardekaart volgt altijd de [kaartoriëntatiemodus](../map/interact-with-map.md#map-orientation-modes) die is geselecteerd in je instellingen. Tik op hemellichamen voor details zoals grootte, opkomst/ondergangstijden of banen.

De Sterrenkaart onthoudt zijn laatste weergave. Wanneer je hem opnieuw opent, ook na het herstarten van de app, toont hij dezelfde richting en hetzelfde zoomniveau als toen je hem sloot.

De Sterrenkaart kan ook afgestemd zijn op de oriëntatie van je apparaat wanneer de kompasmodus is ingeschakeld. In deze modus roteert de hemel volgens de accelerometer- en kompassensoren van het apparaat, waardoor je de hemel kunt verkennen door fysiek je telefoon te bewegen.


## Contextmenu {#context-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Contextmenu](@site/static/img/plugins/starwatcher/context_menu_view.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Contextmenu](@site/static/img/plugins/starwatcher/context_menu_view_ios.webp)

</TabItem>

</Tabs> 

Het **Contextmenu** biedt gedetailleerde informatie over hemellichamen en hulpmiddelen voor het observeren ervan. Het opent wanneer je op een hemellichaam tikt op de Sterrenkaart.

Wanneer een object is geselecteerd, wordt het gemarkeerd op de Sterrenkaart met een rode cirkelmarkering. De dagelijkse beweging wordt ook gevisualiseerd door een uurcirkel (00–23), die aangeeft waar het object in de hemel zal verschijnen op elk uur van de lokale dag en de richting van de beweging.

Het Contextmenu verschijnt onderaan het scherm en bevat objectinformatie, snelle acties en tabbladen voor het verkennen van de zichtbaarheid en waarnemingsschema van het object.

### Objectinformatie {#object-information}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Objectinformatie](@site/static/img/plugins/starwatcher/object_view_new.png) ![Objectinformatie](@site/static/img/plugins/starwatcher/object_view_2.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Objectinformatie](@site/static/img/plugins/starwatcher/object_view_ios.webp) ![Objectinformatie](@site/static/img/plugins/starwatcher/object_view_2_ios.webp)

</TabItem>

</Tabs>

Het bovenste gedeelte van het Contextmenu toont de naam en classificatie van het object. Onder de naam worden het objecttype en het bovenliggende sterrenbeeld of de groep weergegeven. Bijvoorbeeld:  
- **Beta Ursae Minoris** — Ster • Ursa Minor
- **<Translate android="true" ids="astro_name_moon"/>** — Satelliet • Aarde
- **<Translate android="true" ids="astro_name_jupiter"/>** — Planeet • Zonnestelsel

Snelle informatieblokken tonen belangrijke waarnemingsparameters:  
- <Translate android="true" ids="astro_rise"/> – de tijd waarop het object boven de horizon opkomt.
- <Translate android="true" ids="astro_set"/> – de tijd waarop het object onder de horizon zakt.
- <Translate android="true" ids="shared_string_azimuth"/> – de richting van het object ten opzichte van het noorden (0°–360°).
- <Translate android="true" ids="altitude"/> – de hoogte van het object boven de horizon.
- <Translate android="true" ids="shared_string_magnitude"/> – de helderheid van het object zoals gezien vanaf de aarde. 
- Afstand (*alleen iOS*) – de afstand van de aarde tot het geselecteerde hemellichaam.

Deze waarden worden dynamisch bijgewerkt op basis van de geselecteerde tijd en de locatie van de gebruiker.

Onder de snelle informatieblokken kan het menu ook aanvullende informatie en bronnen over het object bevatten:  
- <Translate android="true" ids="astro_offline_knowledge_base_title"/> – Maakt het mogelijk om een uitgebreide database met Wikipedia-artikelen en deep-sky-catalogi te downloaden voor offline gebruik. Na het downloaden kunnen gedetailleerde informatie over hemellichamen direct in de app worden bekeken zonder internetverbinding.
- <Translate android="true" ids="read_on_wiki"/> – Opent het Wikipedia-artikel over het object. Als het artikel in andere talen beschikbaar is, verschijnt in het artikel een taalknop met de huidige taalcode (bijvoorbeeld `En`). Tik erop om een andere taal uit de lijst te kiezen.
- <Translate android="true" ids="astro_designations"/> – Toont alternatieve namen en catalogusidentificaties voor het object (bijvoorbeeld HD, HIP, NGC). Deze sectie is beschikbaar voor objecten met catalogusvermeldingen, zoals sterren en deep-sky-objecten. Als het object geen algemene naam heeft, wordt een van deze aanduidingen gebruikt als primaire naam.
- <Translate android="true" ids="online_photos"/> – Toont beschikbare foto's met betrekking tot het geselecteerde hemellichaam.

### Acties {#actions}

Onder de objectinformatie biedt het Contextmenu verschillende acties voor interactie met het geselecteerde hemellichaam:
- **<Translate android="true" ids="shared_string_save"/>** – Voegt het object toe aan je Favorietenlijst voor snelle toegang.
- **<Translate android="true" ids="astro_locate"/>** – Centreert het geselecteerde object op de Sterrenkaart.
- **<Translate android="true" ids="astro_direction"/>** – Toont de richting naar het object op de kaart, om je te helpen oriënteren tijdens het observeren van de hemel.
- **<Translate android="true" ids="astro_path"/>** – Toont de dagelijkse baan van het object over de hemel, zodat je kunt zien hoe het tijdens de dag beweegt.

### Zichtbaarheidsgrafiek {#visibility-graph}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Zichtbaarheidsgrafiek](@site/static/img/plugins/starwatcher/visibility_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Zichtbaarheidsgrafiek](@site/static/img/plugins/starwatcher/visibility_ios_new.webp)

</TabItem>

</Tabs>

Het tabblad **Zichtbaarheid** toont hoe het geselecteerde object over de hemel beweegt tijdens een periode van 24 uur.

De grafiek toont de hoogte van het object boven de horizon in de loop van de tijd.

- De horizontale as vertegenwoordigt de tijd van 12:00 tot 12:00 de volgende dag.
- De verticale as vertegenwoordigt de hoogte van −30° tot +90°.

De gekleurde curve toont de hoogte van het object gedurende de dag. Een pijl omhoog op de grafiek markeert de opkomst van het object en een pijl omlaag de ondergang.

De achtergrond van de grafiek vertegenwoordigt de toestand van de hemel en verandert afhankelijk van de positie van de Zon. Dit helpt om te identificeren wanneer waarnemingen mogelijk zijn.

De kleuren vertegenwoordigen verschillende hemelomstandigheden:  
- lichtblauw — dagtijd
- donkerder blauw — schemering
- donkerblauw / zwart — nacht

De kleur van de baan van het object weerspiegelt ook de hoogte:  
- geel – hoog aan de hemel (beste zichtbaarheid)
- oranje – gemiddelde hoogte
- rood – dicht bij de horizon
- paars – onder de horizon (niet zichtbaar)

Een beweegbare indicator stelt je in staat om de positie van het object op verschillende tijdstippen te verkennen. Wanneer de indicator wordt verplaatst, worden de huidige tijd, hoogte en azimutwaarden bijgewerkt. De azimutwaarde bevat ook de bijbehorende kompasrichting (bijvoorbeeld 354° Az (N)).

Onder de grafiek worden belangrijke waarnemingsgebeurtenissen weergegeven: 
- **<Translate android="true" ids="astro_rise"/>** – wanneer het object boven de horizon opkomt.
- **<Translate android="true" ids="astro_culmination"/>** – wanneer het object zijn hoogste hoogte bereikt.
- **<Translate android="true" ids="astro_set"/>** – wanneer het object onder de horizon zakt. Als het object nooit opkomt of nooit zakt, worden de bijbehorende waarden verborgen.

De grafiek opent met de indicator gepositioneerd op de huidige systeemtijd. De locatie die wordt gebruikt voor berekeningen, wordt onder de grafiek weergegeven als een stadsnaam. Op iOS wordt de stadsnaam gevolgd door de tijdzone van de weergegeven tijden, bijvoorbeeld `Canberra · Kyiv time (UTC+2)`. Alle tijden op het tabblad Zichtbaarheid worden getoond in de tijdzone van je apparaat. Als de klok tijdens de weergegeven dag verspringt, worden beide UTC-verschuivingen getoond, bijvoorbeeld `UTC+3 → UTC+2`.

### Waarnemingsschema {#observation-schedule}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Waarnemingsschema](@site/static/img/plugins/starwatcher/schedule_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Waarnemingsschema](@site/static/img/plugins/starwatcher/schedule_ios_new.webp)

</TabItem>

</Tabs>

Het tabblad **Schema** toont de zichtbaarheid van het geselecteerde object voor de huidige week. Elke rij vertegenwoordigt één dag en bevat:  
- de dag van de week
- de datum
- opkomsttijd
- ondergangstijd. Als de ondergangstijd op de volgende dag valt, wordt deze gemarkeerd met ⁺¹
- een kleine zichtbaarheidgrafiek voor die dag

De minigrafiek toont wanneer het object gedurende de dag zichtbaar is en hoe de hoogte verandert. Het gekleurde gedeelte van de balk vertegenwoordigt de periode waarin het object boven de horizon staat. De minigrafiek vertegenwoordigt het tijdinterval van 00:00 tot 23:59 voor de geselecteerde dag.

Je kunt tussen weken navigeren met behulp van de pijltjestoetsen in de kop van het Schema. De kalenderknop stelt je in staat om terug te keren naar de huidige week.

Op iOS toont de opmerking onder het schema de tijdzone van de weergegeven tijden, bijvoorbeeld `Kyiv time (UTC+3)`. Alle tijden op het tabblad Schema worden getoond in de tijdzone van je apparaat. Als de klok tijdens de weergegeven week verspringt, worden beide UTC-verschuivingen getoond.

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

## AR-ster vinden (Camera-modus) {#ar-star-finding}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![AR-weergave](@site/static/img/plugins/starwatcher/ar_view_android.webp)

**Ga naar:** *Geactiveerde plugin → <Translate android="true" ids="shared_string_menu,star_map"/> → AR-modus* 

</TabItem>

<TabItem value="ios" label="iOS">

![AR-weergave](@site/static/img/plugins/starwatcher/ar_view_ios.webp)

**Ga naar:** *Geactiveerde plugin → <Translate ios="true" ids="shared_string_menu,star_map"/> → AR-modus*

</TabItem>

</Tabs>

De **Astronomie**-laag werkt met de **camera van je apparaat** om **Augmented Reality (AR) sterrenkijken** mogelijk te maken. Richt de camera van je telefoon op de echte nachtelijke hemel en zie sterren, planeten, sterrenbeelden, Zon/Maan overlegd in real-time.

**Hoe AR-ster vinden werkt:**
- **Live camerabeeld** toont echte hemel met transparante astronomische overlays afgestemd op horizon/kompas.
- **Beweeg camera** om hemel te scannen — objecten worden gemarkeerd wanneer ze in je gezichtsveld verschijnen.
- **Tik op gemarkeerde objecten** om azimut, hoogte, grootte, opkomst/ondergangstijden en Wikipedia-koppeling te zien.
- **Kompaskalibratie** vereist voor nauwkeurige uitlijning (zwaai telefoon in figuur-8 als nodig).

De AR-modus gebruikt apparaatssensoren (gyroscoop, accelerometer en kompas) om hemellichamen uit te lijnen met de echte hemel.

**Perfect voor:**
- Het identificeren van zwakke sterren/planeten die met het blote oog onzichtbaar zijn.
- Het lokaliseren van sterrenbeelden door de telefoon over de hemel te bewegen.
- Real-time hemelnavigatie tijdens wandelingen of kamperen.


## Weergave configureren {#configure-view}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Weergave configureren](@site/static/img/plugins/starwatcher/half_state_new.png) ![Weergave configureren](@site/static/img/plugins/starwatcher/full_state.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Weergave configureren](@site/static/img/plugins/starwatcher/half_state_ios.webp) ![Weergave configureren](@site/static/img/plugins/starwatcher/full_state_ios.webp)

</TabItem>

</Tabs>

**<Translate android="true" ids="astro_configure_view"/>** stelt je in staat om te bepalen hoe de Sterrenkaart wordt weergegeven door visuele modi, objecten en weergavehulpmiddelen in of uit te schakelen.

Om Weergave configureren te openen, tik je op de knop Weergave configureren in de rechteronderhoek van het Sterrenkaart-scherm. De knop wordt weergegeven door een laagstijl-icoon (gestapelde vormen), dat weergave- en laaginstellingen aangeeft. Weergave configureren opent in een *Half-stand*, met de belangrijkste weergave-opties. Veeg het paneel omhoog om het uit te breiden naar *Full-stand* en toegang te krijgen tot alle beschikbare instellingen. Om Weergave configureren te sluiten, veeg je het paneel één keer omlaag om terug te keren naar de Half-stand, veeg je nog een keer omlaag om het volledig te sluiten, of tik je ergens op de kaart buiten het paneel. Je kunt ook op de knop Sluiten (X) in de rechterbovenhoek van het paneel tikken.

### Modi en acties {#modes-and-actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Weergave configureren](@site/static/img/plugins/starwatcher/view_with_map_new.png) ![Weergave configureren](@site/static/img/plugins/starwatcher/red_filter_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Weergave configureren](@site/static/img/plugins/starwatcher/view_with_map_ios.webp) ![Weergave configureren](@site/static/img/plugins/starwatcher/red_filter_ios.webp)

</TabItem>

</Tabs>

Dit gedeelte regelt de belangrijkste weergavemodi van de Sterrenkaart.

- **<Translate android="true" ids="map_2d"/> / <Translate android="true" ids="map_3d"/>**. Schakelt tussen een hemelbaanweergave (2D), die de hemel toont als een geprojecteerde koepel met objectbanen, en een bolvormige hemelweergave (3D) die de hemelbol vertegenwoordigt.
- **<Translate android="true" ids="shared_string_map"/>**. Schakelt een aanvullende Aardekaart-weergave in die onder de Sterrenkaart wordt weergegeven, zodat je hemellichamen kunt relateren aan je echte geografische omgeving.
- **<Translate android="true" ids="red_filter"/>**. Past een rood kleurfilter toe op het gehele scherm om lichtvervuiling te verminderen en nachtzicht te behouden tijdens waarnemingen in donkere hemels. Op Android worden de statusbalk en de navigatiebalk verborgen zolang het filter aan staat, behalve in Zoeken. Veeg vanaf de rand van het scherm om ze even te tonen.

### Zichtbare objecten {#visible-objects}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Weergave configureren](@site/static/img/plugins/starwatcher/solar_system.png) ![Weergave configureren](@site/static/img/plugins/starwatcher/constellations.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Weergave configureren](@site/static/img/plugins/starwatcher/solar_system_ios.webp) ![Weergave configureren](@site/static/img/plugins/starwatcher/constellations_ios.webp)

</TabItem>

</Tabs>

Dit gedeelte stelt je in staat om te kiezen welke typen hemellichamen op de Sterrenkaart worden weergegeven.

| Object | Beschrijving |
|-------|-------------|
| <Translate android="true" ids="astro_solar_system"/> | Toont de Zon, Maan en zichtbare planeten. |
| <Translate android="true" ids="astro_constellations"/> | Toont sterrenbeeldlijnen en patronen gevormd door sterren. |
| <Translate android="true" ids="astro_stars"/> | Toont individuele sterren die zichtbaar zijn op de Sterrenkaart. |
| <Translate android="true" ids="astro_nebulas"/> | Toont nevelobjecten waar beschikbaar. |
| <Translate android="true" ids="astro_star_clusters"/> | Toont sterrenhopen als afzonderlijke hemellichamen. |
| <Translate android="true" ids="astro_deep_sky"/> | Schakelt deep-sky-objecten in of uit, zoals sterrenstelsels, sterrenstelselclusters en zwarte gaten. |

### Persoonlijke weergave-opties {#personal-display-options}

**Persoonlijke weergave-opties** regelen aanvullende visuele hulpmiddelen met betrekking tot gebruikersfocus en waarneming.

| Optie | Beschrijving |
|-------|-------------|
| <Translate android="true" ids="astro_direction"/> | Toont een richtingsindicator om je weergave te helpen oriënteren. |
| <Translate android="true" ids="astro_daily_path"/> | Toont de dagelijkse baan van geselecteerde hemellichamen over de hemel. |
| <Translate android="true" ids="shared_string_favorites"/> | Markeert of toont objecten die als favorieten zijn gemarkeerd. |

### Weergavehulpmiddelen {#rendering-aids}

**Weergavehulpmiddelen** voegen referentielijnen en roosters toe om de Sterrenkaart te helpen oriënteren.

| Hulpmiddel | Beschrijving |
|------------|-------------|
| <Translate android="true" ids="azimuthal_grid"/> | Voegt een azimutgebaseerd rooster toe voor horizontale hemeloriëntatie. |
| <Translate android="true" ids="meridian_line"/> | Toont de meridiaanlijn die de hemel van noord naar zuid doorkruist. |
| <Translate android="true" ids="equatorial_grid"/> | Toont het hemel-equatoriale coördinatenrooster. |
| <Translate android="true" ids="ecliptic_line"/> | Toont de ekliptieklijn die de schijnbare baan van de Zon vertegenwoordigt. |
| <Translate android="true" ids="equator_line"/> | Toont de equatoriale projectie van de aarde op de hemelbol, om de rotatie van de aarde ten opzichte van de hemel te visualiseren. |
| <Translate android="true" ids="galactic_line"/> | Toont het vlak van de Melkweg over de hemel, dat de hoofdrichting van de galactische schijf aangeeft. |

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

## Zoeken {#search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Zoeken](@site/static/img/plugins/starwatcher/explore_screen.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Zoeken](@site/static/img/plugins/starwatcher/explore_screen_ios.webp)

</TabItem>

</Tabs>

De **Zoek**-functie (**Verkennen** op iOS) in de Astronomie-plugin stelt je in staat om hemellichamen te vinden, hemelcategorieën te verkennen en waarnemingsgegevens te openen. Om Zoeken te openen, tik je op de Zoekknop op de Sterrenkaart. Dit opent het Zoekscherm, dat verschillende secties biedt voor het ontdekken en organiseren van hemellichamen. Het Zoekscherm bevat de volgende secties:

**1. Nu kijken**

De sectie Nu kijken markeert hemellichamen die nu of vanavond zichtbaar zijn. Deze sectie fungeert als een aanbevelingshulpmiddel en toont objecten die het beste geschikt voor waarneming op basis van je huidige locatie en tijd.

**2. Zonne- en maansverduisteringen** (*alleen Android*)

De hulpmiddelen [Zonsverduistering](#solar-eclipse) en [Maansverduistering](#lunar-eclipse) stellen je in staat om wereldwijde verduisteringsgebeurtenissen te verkennen, hun verloop in de tijd te bekijken en de zichtbaarheid van verduisteringen op de kaart te controleren.

**3. Categorieën**

De sectie Categorieën stelt je in staat om objecten te doorbladeren op type: Zonnestelsel, Sterrenbeelden, Sterren, Nevels, Sterrenhopen en Deep sky. Elke categorie opent een lijst met objecten met belangrijke informatie: objectnaam, type of sterrenbeeld, grootte (helderheid) en opkomst- of ondergangstijd (indien van toepassing).

### Zonsverduistering (alleen Android) {#solar-eclipse}

![Zonsverduistering](@site/static/img/plugins/starwatcher/solar_eclipse_andr.webp) ![Zonsverduistering](@site/static/img/plugins/starwatcher/solar_eclipse_path_andr.webp)

De **Zonsverduistering-verkenner** stelt je in staat om voorbije en komende zonsverduisteringen over de hele wereld te verkennen. Het combineert de Sterrenkaart met een interactieve tijdlijn en kaartvisualisatie om te laten zien hoe een verduistering zich op verschillende locaties ontwikkelt.

De Zonsverduistering-verkenner bevat de volgende functies:

- **Verduisteringsnavigatie**. Gebruik de knoppen Vorige en Volgende om tussen beschikbare zonsverduisteringen te schakelen.
- **Tijdlijn**. De tijdlijn toont het begin, het maximum en het einde van de verduistering. Verplaats de schuifregelaar om de verduistering op elk moment tijdens de gebeurtenis te bekijken. Alle verduisteringsinformatie wordt automatisch bijgewerkt voor de geselecteerde tijd.
- **Verduisteringsinformatie**. Het informatiepaneel toont: type verduistering, huidige datum en tijd, verduisteringsverduistering, hoogte van de Zon en coördinaten van het kaartcentrum. De weergegeven informatie wordt berekend voor het huidige kaartcentrum.
- **Verduisteringspad**. Tik op Pas verduisteringspad aan om de kaart op het verduisteringspad te centreren. Tik op *Kaart tonen* of *Kaart verbergen* om het verduisteringspad op de kaart weer te geven of te verbergen. Het verduisteringspad toont waar de verduistering zichtbaar is en hoe de schaduw van de Maan over het aardoppervlak beweegt.

:::warning

Kijk nooit rechtstreeks naar de Zon zonder geschikte bescherming voor het bekijken van de zon. Verduisteringstijden zijn schattingen.

:::

### Maansverduistering (alleen Android) {#lunar-eclipse}

![Maansverduistering](@site/static/img/plugins/starwatcher/lunar_eclipse_andr.webp) ![Maansverduistering](@site/static/img/plugins/starwatcher/lunar_eclipse_path_andr.webp)

De **Maansverduistering-verkenner** stelt je in staat om wereldwijde maansverduisteringen te verkennen en te observeren hoe de Maan door de schaduw van de aarde beweegt.

De Maansverduistering-verkenner bevat de volgende functie:

- **Verduisteringsnavigatie**. Gebruik de knoppen Vorige en Volgende om tussen beschikbare maansverduisteringen te schakelen.
- **Verduisteringstypen**. De verkenner ondersteunt: halfschaduwverduisteringen, gedeeltelijke verduisteringen en totale verduisteringen
- **Tijdlijn**. De tijdlijn toont het begin, het maximum en het einde van de verduistering. Markeringen op de tijdlijn geven de verschillende fasen van de verduistering aan. Verplaats de schuifregelaar om de verduistering op elk punt tijdens de gebeurtenis te observeren.
- **Verduisteringsinformatie**. Het informatiepaneel toont: verduisteringsfase, verduisteringsverduistering, hoogte van de Maan en coördinaten van het kaartcentrum. De weergegeven informatie wordt berekend voor het huidige kaartcentrum.
- **Zichtbaarheidskaart**. Tik op *Pas zichtbaarheid aan* om de kaart op het zichtbaarheidsgebied van de verduistering te centreren. Tik op *Kaart tonen* of *Kaart verbergen* om de zichtbaarheidslaag weer te geven of te verbergen. De zichtbaarheidslaag markeert regio's waar de Maan tijdens de verduistering boven de horizon staat.

:::warning

Schaduwkleuren en -helderheid zijn schematisch en alleen bedoeld voor visualisatie.

:::

### Sorteren en filters {#sorting-and-filters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Sorteren](@site/static/img/plugins/starwatcher/sorting.png) ![Filters](@site/static/img/plugins/starwatcher/filters.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Sorteren](@site/static/img/plugins/starwatcher/sorting_ios.webp) ![Filters](@site/static/img/plugins/starwatcher/filters_ios.webp)

</TabItem>

</Tabs>

Tik op de zoekbalk om de volledige zoekinterface te openen. Je kunt resultaten verfijnen met sorteer- en filteropties.

Je kunt objecten sorteren op:  
- Naam (A–Z of Z–A)
- <Translate android="true" ids="astro_sort_brightest_first"/>
- <Translate android="true" ids="astro_sort_faintest_first"/>
- <Translate android="true" ids="astro_sort_rises_soonest"/>
- <Translate android="true" ids="astro_sort_sets_soonest"/>

Filters helpen om zichtbare objecten te beperken.

**Zichtbaarheid**  
- <Translate android="true" ids="astro_filter_show_all"/> — toont alle objecten
- <Translate android="true" ids="astro_filter_visible_now"/> — objecten momenteel boven de horizon
- <Translate android="true" ids="astro_filter_visible_tonight"/> — objecten zichtbaar tussen zonsondergang en zonsopgang

**Aanvullende filters**  
- <Translate android="true" ids="astro_filter_naked_eye"/> — toont alleen objecten met grootte ≤ 6

**Categorieën**  
Je kunt resultaten filteren op objecttype. Het selecteren van specifieke categorieën schakelt de Alle-optie automatisch uit.

### Mijn gegevens {#my-data}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Mijn gegevens](@site/static/img/plugins/starwatcher/my_data_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Mijn gegevens](@site/static/img/plugins/starwatcher/my_data_ios.webp)

</TabItem>

</Tabs>

De sectie Mijn gegevens bevat objecten waarmee de gebruiker heeft geïnteracteerd. Deze sectie bevat drie lijsten:

- <Translate android="true" ids="shared_string_favorites"/> — objecten opgeslagen vanuit het contextmenu.
- <Translate android="true" ids="astro_daily_path"/> — objecten waarvoor de dagelijkse bewegingsbaan is ingeschakeld.
- <Translate android="true" ids="astro_directions"/> — objecten met een actieve richtingsindicator op de Sterrenkaart.

Het selecteren van een item opent het contextmenu van het object.

### Catalogi {#catalogs}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Catalogi](@site/static/img/plugins/starwatcher/catalogs_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Catalogi](@site/static/img/plugins/starwatcher/catalogs_ios.webp)

</TabItem>

</Tabs>

De sectie Catalogi biedt toegang tot astronomische catalogi die beschikbaar zijn in de Astronomie-plugin.

Catalogi bevatten grote collecties hemellichamen zoals sterren, sterrenstelsels, nevels en sterrenhopen. Het openen van een catalogus toont een lijst met objecten die in die catalogus zijn opgenomen.

## Gerelateerde artikelen {#related-articles}

- [Interacteer met kaart](../../user/map/interact-with-map.md)
- [Globale instellingen](../../user/personal/global-settings.md)
- [Vectorkaarten](../../user/map/vector-maps.md)