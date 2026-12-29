---
source-hash: f068bb5dc323d7b7970101a3c90698cfceebd7d73937c5a17768ba1d34afd5bf
sidebar_position: 8
title: Populaire Plaatsen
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

:::tip Aankoop
Populaire Plaatsen is een [betaalde functie](../purchases/index.md).  
:::

De functie **Populaire Plaatsen** in OsmAnd markeert opmerkelijke bezienswaardigheden en attracties met behulp van open gestructureerde gegevens van [Wikidata](https://www.wikidata.org) en [Wikipedia](https://www.wikipedia.org/). Het helpt gebruikers bekende bestemmingen te verkennen met meertalige beschrijvingen en foto's.

Elke plaats in deze functie is gekoppeld aan een **Wikidata ID**, waarmee OsmAnd geverifieerde namen, voorbeeldafbeeldingen en links naar Wikipedia-artikelen kan weergeven. Deze tool toont **niet** alle OpenStreetMap (OSM) punten. Het is beperkt tot POI's met Wikidata-referenties.

Momenteel bevat de samengestelde database wereldwijd ongeveer **50.000 tot 150.000 top beoordeelde plaatsen**, geselecteerd uit meer dan **1 miljoen** Wikidata + OSM-objecten.

:::note
*Dit is de eerste versie van de functie Populaire Plaatsen. Feedback is welkom op [GitHub](https://github.com/osmandapp/OsmAnd)*.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Populaire plaatsen](@site/static/img/map/popular_places/popular_places.png) ![Populaire plaatsen](@site/static/img/map/popular_places/popular_places_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Populaire plaatsen](@site/static/img/map/popular_places/popular_places.webp) ![Populaire plaatsen](@site/static/img/map/popular_places/popular_places_1.webp)

</TabItem>

</Tabs>


## Gegevensbronnen {#data-sources}

**Populaire Plaatsen** zijn gebaseerd op gestructureerde inhoud van [Wikidata](https://www.wikidata.org) en [Wikipedia](https://www.wikipedia.org/).

Alleen POI's met een gekoppeld **Wikidata ID** worden weergegeven. Deze ID's verbinden kaartobjecten met geverifieerde namen, beschrijvingen en afbeeldingen.

U kunt de Wikidata-link direct bekijken in het [Kaartcontextmenu](../map/map-context-menu.md). Door op de Wikidata-tag te tikken, wordt de volledige objectpagina op de Wikidata-website geopend.

Afbeeldingen en andere op Wikidata gebaseerde inhoud in Populaire Plaatsen worden op schema bijgewerkt en verschijnen mogelijk niet onmiddellijk na wijzigingen in Wikidata of Wikimedia Commons. Huidige bijwerkingsfrequentie: twee keer per maand — op de **10e** en **20e**.

Leer hoe u een Wikidata ID kunt vinden: [Wikipedia: Finding a Wikidata ID](https://en.wikipedia.org/wiki/Wikipedia:Finding_a_Wikidata_ID)


## Hoe te gebruiken {#how-to-use}

De functie **Populaire Plaatsen** omvat zowel een samengestelde lijst van nabijgelegen bezienswaardigheden als een laag van op Wikipedia gebaseerde POI's op de kaart.

Er zijn twee hoofdzakelijke manieren om toegang te krijgen tot deze functie:

- **Gratis versie**  
  Toegang via [Zoeken](#explore-in-search) om nabijgelegen plaatsen in lijstweergave te verkennen.  
  Ga naar: *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>*
  
  Deze Verkenlijst toont populariteitsgerangschikte Wikipedia/Wikidata-plaatsen in de buurt van uw locatie en werkt online. Op Android toont deze maximaal 50 plaatsen. Omdat Verken-/Wikipedia-resultaten op basis van beoordelingen zijn gerangschikt, kan de volgorde in deze resultaten verschillen van reguliere POI-zoekopdrachten.

- **Betaalde versies** *(Maps+ en OsmAnd Pro)*  
  Schakel de visuele laag in via [Kaart configureren](#enable-layer).  
  Ga naar: *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*  

  In deze modus verschijnen populaire POI's direct op de kaart met miniatuurvoorbeelden en Wikipedia-inhoud.

  U kunt schakelen tussen **online** en **offline** Wikipedia-bronnen in de instellingen van de laag. Lees meer in [Laag inschakelen](#enable-layer).


## Verkennen in Zoeken {#explore-in-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ga naar: *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>*

![Verkenmodus](@site/static/img/map/popular_places/popular_places_search.webp) ![Verkenmodus](@site/static/img/map/popular_places/popular_places_search_2.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Ga naar: *<Translate ios="true" ids="shared_string_search,shared_string_explore,popular_places_nearby"/>*

![Verkenmodus iOS](@site/static/img/search/history_search_new_ios.webp) ![Verkenmodus iOS](@site/static/img/search/popular_places_ios.webp)

</TabItem>

</Tabs>

Het gedeelte **<Translate android="true" ids="popular_places_nearby"/>** toont top beoordeelde bezienswaardigheden in de buurt van uw huidige locatie. Elk item bevat:

- Naam van de plaats.
- Korte beschrijving.
- POI-categorielabel.
- Afstand en richting.
- Miniatuurafbeelding (indien beschikbaar).

Op Android toont het gedeelte een scrollbare lijst. Tik op **Toon alles** om de volledige lijst te bekijken, of op **Toon op de kaart** om alle vermelde POI's op de kaart weer te geven.

Op iOS toont het gedeelte 3 plaatsen. Tik op *Toon alles* om het scherm *Populaire plaatsen* te openen. Daar kunt u de lijst op naam doorzoeken, plaatsen sorteren op *Relevantie* of *Dichtstbijzijnde*, en op *Toon op de kaart* tikken om de plaatsen op de kaart weer te geven. De kaarten op dit scherm tonen ook het adres, de openingstijden en een beschrijving.

Door op een plaats te tikken, wordt het [POI-contextmenu](./map-context-menu.md) geopend, waar u foto's kunt bekijken en toegang krijgt tot gerelateerde [Wikipedia-inhoud](../plugins/wikipedia.md).

:::tip
De op zoeken gebaseerde Verkenmodus werkt **alleen online** in de gratis versie.  
Om het **offline** te gebruiken, heeft u een [Maps+ of OsmAnd Pro](../purchases/index.md) abonnement en gedownloade [Wikipedia-kaarten](../plugins/wikipedia.md) nodig.
:::


## Laag inschakelen {#enable-layer}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ga naar: *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*

![Menu Populaire plaatsen](@site/static/img/map/popular_places/popular_places_menu.png)

</TabItem>

<TabItem value="ios" label="iOS">

Ga naar: *<Translate ios="true" ids="shared_string_menu,configure_map"/> → Populaire plaatsen (Wikipedia)*

![Menu Populaire plaatsen](@site/static/img/map/popular_places/popular_places_menu_ios.png)

</TabItem>

</Tabs>

De functie **Populaire Plaatsen (Wikipedia)** is beschikbaar in het menu [Kaart configureren](./configure-map-menu.md). Om populaire plaatsen direct op de kaart weer te geven, schakelt u de POI-laag in met gegevens van Wikipedia met behulp van Wikidata-afbeeldingen.

Voordat u deze functie gebruikt:

- Zorg ervoor dat de [Wikipedia-plugin](../plugins/wikipedia.md) is ingeschakeld.
- Download Wikipedia-gegevens voor uw regio als u deze offline wilt gebruiken.

### Laagopties {#layer-options}

Eenmaal ingeschakeld, worden de volgende opties beschikbaar:

- **<Translate android="true" ids="poi_osmwiki"/>** – Schakel Wikipedia POI's op de kaart in of uit.

- **POI-bron** – Schakel tussen:
  - *Alleen offline* modus — gebruikt gedownloade Wikipedia-kaartgegevens voor uw regio. 
  - *Alleen online* modus — laadt plaatsen en afbeeldingsvoorbeelden online. Online resultaten kunnen afhankelijk zijn van uw geselecteerde taalinstellingen.

- **<Translate android="true" ids="shared_string_language"/>** – Selecteer de taal voor Wikipedia-beschrijvingen.

- **<Translate android="true" ids="show_image_previews"/>** – Toon miniatuurafbeeldingen van Wikidata naast POI's. Als afbeeldingsvoorbeelden zijn uitgeschakeld, worden Populaire Plaatsen weergegeven met pictogrammen in plaats van miniaturen op de kaart. Afbeeldingsvoorbeelden gebruiken op Wikidata/Wikipedia gekoppelde afbeeldingen: in *Alleen offline* modus zijn voorbeelden afhankelijk van de gedownloade Wikipedia-gegevens, terwijl in *Alleen online* modus de voorbeelden online worden opgehaald.

Door op een POI op de kaart te tikken, wordt het [POI-contextmenu](./map-context-menu.md) geopend, waar u [online foto's](#online-photos) kunt bekijken en toegang krijgt tot gekoppelde [Wikipedia-artikelen](../plugins/wikipedia.md).


## Online foto's {#online-photos}

*<Translate android="true" ids="help_article_map_map_context_menu_name,online_photos"/>*

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Contextmenu Online foto's Android](@site/static/img/map/popular_places/online_photos_android.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Contextmenu Online foto's iOS](@site/static/img/map/popular_places/online_photos_ios.png)

</TabItem>

</Tabs>

Dit is een sectie binnen het [POI-contextmenu](./map-context-menu.md) die een fotovoorbeeld van de geselecteerde Populaire Plaats (Wikipedia) en foto's die in OpenStreetMap aan de POI zijn gekoppeld weergeeft. Een foto uit de tag [`mapillary`](https://wiki.openstreetmap.org/wiki/Key:mapillary) van de POI wordt als eerste getoond, ook als de [Mapillary-plugin](../plugins/mapillary.md) is uitgeschakeld. Op Android volgen daarna foto's uit de tag [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax), dus de volgorde is Mapillary, Panoramax, Wikimedia. Als de tag `panoramax` meerdere foto's bevat, wordt elk daarvan getoond. U kunt horizontaal scrollen om door de beschikbare foto's te bladeren, of op een afbeelding tikken om deze in [volledig scherm](#gallery) te openen.

Online bekeken afbeeldingen worden automatisch gecachet voor offline toegang. Gecachte foto's tonen een klein offline badge in de hoek. Het voorbeeldrooster past zich aan aan de schermgrootte op iPadOS en macOS, voor een comfortabele afbeeldingslay-out op grotere schermen. OsmAnd voorkomt ook herhaalde netwerkverzoeken wanneer de sectie Online foto's wordt gesloten, en annuleert eerdere verzoeken bij snel schakelen tussen verschillende POI's.

### Galerij {#gallery}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Galerijmenu – Android](@site/static/img/map/gallery_menu_android.png)
![Galerijmenu – Android](@site/static/img/map/gallery_menu_android_1_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Galerijmenu – iOS](@site/static/img/map/gallery_menu_ios.png)
![Galerijmenu – iOS](@site/static/img/map/gallery_menu_ios_1.png)

</TabItem>

</Tabs>

Het **Galerijmenu** kan tot **100 afbeeldingen** weergeven die gerelateerd zijn aan het geselecteerde nuttige punt. Om deze afbeeldingen te bekijken, tikt u op **Alles tonen** (Android) / **Bekijk alles** (iOS). U kunt door alle beschikbare foto's vegen. Door kort op een foto te tikken, wordt een gedetailleerde weergave geopend met: *Beschrijving (tot twee regels, alleen Android)*, *Naam*, *Datum toegevoegd*, *Auteur*, *Licentie*.  

Op iOS, iPadOS en macOS kunt u foto's navigeren met toetsenbordinstellingen (←/→ om tussen afbeeldingen te verplaatsen, Enter/Space om te openen).

U kunt ook de volgende acties uitvoeren op elke foto:

- **Delen**  
  Deel de geselecteerde afbeelding via een compatibele app die op uw apparaat is geïnstalleerd (bijv. berichten, e-mail of sociale media). De gedeelde inhoud bevat de afbeelding en de bronlink (indien beschikbaar).

- **Details**  
  Open een gedetailleerde weergave met metadata over de afbeelding, waaronder: *Beschrijving (volledige tekst)*, *Naam*, *Datum toegevoegd*, *Auteur*, *Licentie*, *Bron* en *Directe link*. Op Android tonen Mapillary- en Panoramax-foto's *Auteur*, *Toegevoegd* (de opnamedatum), *Bron*, *Licentie* en een *Link* naar de fotopagina op [Mapillary](https://www.mapillary.com/) of [Panoramax](https://panoramax.xyz/). Panoramax-360°-foto's worden in OsmAnd vlak weergegeven. Om ze te draaien, opent u de fotopagina met de *Link*.

  **Opmerking:** De beschrijvingstaal hangt af van de weergavetaal van de toepassing. Als de beschrijving in de geselecteerde taal niet beschikbaar is, toont OsmAnd de Engelse versie of de eerste beschikbare vertaling.

- **Openen in browser**  
  Open de bronpagina van de afbeelding (meestal op [Wikimedia Commons](https://commons.wikimedia.org/), of de fotoviewerpagina voor Mapillary- en Panoramax-foto's) in uw standaardbrowser. Hiermee kunt u de volledige afbeelding, licentie-informatie en gerelateerde inhoud bekijken.

- **Downloaden**  
  Sla de afbeelding op in de opslag van uw apparaat. De gedownloade afbeelding is te vinden in de standaard Downloads-map van uw apparaat en is offline toegankelijk.

**Opmerking:** Downloaden slaat de afbeelding permanent op in de opslag van het apparaat voor offline gebruik, terwijl gecachte foto's automatisch worden opgeslagen en alleen offline binnen de app beschikbaar zijn.


## Gerelateerde artikelen {#related-articles}

- [Kaartcontextmenu](./map-context-menu.md)
- [Kaart configureren](./configure-map-menu.md)
- [POI zoeken](../search/search-poi.md)
- [Wikipedia-plugin](../plugins/wikipedia.md)