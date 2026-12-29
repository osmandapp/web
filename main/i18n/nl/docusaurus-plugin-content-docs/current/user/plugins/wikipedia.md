---
source-hash: 15d49bb0a51bde6a96859143a096fc9ae43659fa8e1fada3dc9753b8a8f92c70
sidebar_position: 20
title:  Wikipedia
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



## Overzicht {#overview}

:::info Betaalde functie
De Wikipedia-plugin is een [betaalde functie](../purchases/index.md) van de OsmAnd-app.  
:::

Wikipedia bij de hand hebben tijdens uw reis helpt u meer te leren over de plaatsen die u bezoekt. Het is offline beschikbaar en toont Populaire Plaatsen (Android) / Wikipedia-artikelen (iOS) gerelateerd aan nuttige plaatsen direct op de kaart.  

De Wikipedia-plugin is een aparte functie die naar behoefte kan worden in- of uitgeschakeld. Eenmaal ingeschakeld, kunt u Wikipedia-gegevens [downloaden](../personal/maps-resources#downloads-menu) voor elke geografische regio. De kaart heeft twee soorten geüploade kennis van Wikipedia: beknopte informatie en een volledig artikel.  


Beknopte informatie wordt geleverd door Wikipedia POI's (een afkorting voor "[point of interest](../map/point-layers-on-map.md)"). Als de Wikipedia-optie in het menu is ingeschakeld, verschijnt er een Wikipedia POI op de kaart. Wanneer u op een nuttige plaats tikt, wordt deze uitgebreid om beknopte informatie van Wikipedia te geven, evenals de mogelijkheid om een volledig artikel te openen. De Wikipedia POI, evenals gerelateerde artikelen, zijn offline beschikbaar. U kunt ze naar behoefte lezen, van taal wisselen en naar andere informatie op Wikipedia zoeken.  


[Wikipedia](https://en.wikipedia.org/wiki/Wikipedia) is een gratis, meertalige, open-collaboratieve online encyclopedie die wordt gemaakt en onderhouden door een gemeenschap van vrijwillige redacteuren met behulp van een op wiki gebaseerd bewerkingssysteem.  

&nbsp;  
![Wikipedia](@site/static/img/map/map-wikipedia.png)


## Vereiste Instellingen {#required-setup-parameters}

Om Wikipedia-gegevens op de kaart weer te geven, moet u de volgende instellingen maken:

1. [Koop](../plugins/index.md#purchase) de Wikipedia-plugin en [schakel](../plugins/index.md#enable--disable) deze in in de sectie Plugins van het *Hoofdmenu*.
2. Download de [Wikipedia-pakketten](#download-wikipedia-packages) voor de vereiste regio's.  
3. Toon de [Wikipedia-POI's](#display-wikipedia-on-the-map) op de kaart voor het vereiste profiel.  
4. Configureer voorkeur [talen](#set-preferred-language) om artikelen te lezen.


## Wikipedia-pakketten downloaden {#download-wikipedia-packages}

Wikipedia-gegevens zijn beschikbaar voor elke geografische regio. Als het voor de ene regio is geladen en voor de andere niet, kunt u in het eerste geval met Wikipedia-informatie werken bij het bekijken van de regio op een kaart, en in het andere geval zal de regio geen Wikipedia-informatie hebben. Eenmaal geladen, wordt Wikipedia-data algemeen beschikbaar, ook offline.

Om de Wikipedia-gegevens voor een regio te downloaden, gaat u naar de [beschikbare pakketten om te downloaden in het *Hoofdmenu*](../start-with/download-maps.md#downloading-maps), zoekt u de benodigde regio en opent u deze. De Wikipedia-gegevens bevinden zich tussen andere pakketten.

U kunt Wikipedia-gegevens als volgt per regio openen om te downloaden:

1. **Android**. Ga naar: *<Translate android="true" ids="shared_string_menu,maps_and_resources,regions"/>*
2. **iOS**. Ga naar: *<Translate ios="true" ids="shared_string_menu,res_mapsres,res_worldwide"/>*
3. Selecteer de vereiste regio. Zodra de regio is geopend, bevinden de Wikipedia-gegevens zich tussen andere pakketten.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Om te zien welke gegevens al zijn geüpload, gaat u naar *<Translate android="true" ids="shared_string_menu,download_tab_local,download_wikipedia_maps"/>*  

![Wikipedia downloaden in Android](@site/static/img/plugins/wikipedia/download_wikipedia_android2.png)

</TabItem>

<TabItem value="ios" label="iOS">

Om te zien welke gegevens al zijn geüpload, gaat u naar *<Translate ios="true" ids="shared_string_menu,res_mapsres,download_tab_local"/>*  

![Wikipedia downloaden in iOS](@site/static/img/plugins/wikipedia/download_wikipedia_ios2.png)

</TabItem>

</Tabs>


## Wikipedia op de kaart weergeven {#display-wikipedia-on-the-map}

Door Wikipedia-gegevens voor de vereiste regio's te laden, kunt u de zichtbaarheid van die gegevens op de kaart regelen. De zichtbaarheid wordt geregeld door [Populaire plaatsen (Wikipedia)](../map/point-layers-on-map.md#-wikipedia) **voor Android** / [Wikipedia-POI's](../map/point-layers-on-map.md#-wikipedia) **voor iOS**, die kunnen worden getoond of verborgen voor alle geüploade regio's door een bepaald [profiel](../personal/profiles.md), bijvoorbeeld een profiel voor autorijden, een profiel voor fietsen, een ander profiel om openbaar vervoer te tonen, en anderen.  

Om Wikipedia-POI's te tonen of te verbergen, selecteer eerst een profiel en schakel vervolgens de **Wikipedia** optie in/uit.

Om Wikipedia-POI's te tonen/verbergen, doet u het volgende:

1. Ga naar: 

   **<Translate android="true" ids="android_button_seq"/>**: [*<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*](../map/popular_places.md#overview) 

   **<Translate ios="true" ids="ios_button_seq"/>**: *<Translate ios="true" ids="shared_string_menu,configure_map,download_wikipedia_maps"/>*

2. Selecteer een profiel en zoek naar de *<Translate android="true" ids="shared_string_show"/>*/*<Translate ios="true" ids="shared_string_show_on_map"/>* sectie van de instellingen in het menu.  
3. Schakel  *<Translate android="true" ids="poi_osmwiki"/>* **voor Android** / *<Translate ios="true" ids="download_wikipedia_maps"/>* **voor iOS** in.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Wikipedia-POI's op Android](@site/static/img/map/map-wikipedia-on-map.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Wikipedia-POI op iOS](@site/static/img/map/map-wikipedia-on-map_ios.png)

</TabItem>

</Tabs>


## Zoeken in Wikipedia {#search-wikipedia}

Met geüploade Wikipedia-gegevens is het, ongeacht de zichtbaarheidsmodus van de [Wikipedia-POI's](../map/point-layers-on-map.md#-wikipedia) op de kaart, mogelijk om [te zoeken](../search/search-poi.md) naar alle informatie van Wikipedia.

Wanneer u op de zoekknop tikt, verschijnt er een extra paneel waarmee u de gehele tekst en/of een specifieke categorie kunt [zoeken](../search/index.md). In het eerste geval tonen de zoekresultaten Wikipedia-POI's met bijbehorende Wikipedia-artikelen naast andere soorten informatie. In het geval van een [zoekopdracht in de categorie Wikipedia](../search/search-poi.md#poi-search-by-categories), tonen de zoekresultaten alleen Wikipedia-informatie, gesorteerd op de dichtstbijzijnde locatie ten opzichte van het gebied van de kaart dat momenteel op het scherm wordt weergegeven.  

- In de **Android** versie kunt u [Zoeken](../search/index.md) openen door op het *zoekpictogram* in de linkerbovenhoek van het scherm te tikken en/of op de optie *Zoek* in het menu te tikken.
- In de **iOS** versie, om [Zoeken](../search/index.md) te openen, bevindt het zoekpictogram zich in de linkerbovenhoek van het scherm.
- Om te zoeken naar de [categorie](../search/search-poi.md#poi-search-by-categories) Wikipedia, selecteer: *<Translate android="true" ids="map_widget_search,search_categories,shared_string_wikipedia"/>*

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Wikipedia-categorie op Android](@site/static/img/map/map-wikipedia-search-on-map.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Wikipedia-categorie op iOS](@site/static/img/map/map-wikipedia-search-on-map_ios.png)

</TabItem>

</Tabs>

- Tik indien nodig op de optie **Toon Wikipedia op de kaart** bovenaan het zoekpaneel en de zoekresultaten uit de categorie Wikipedia verschijnen op de kaart.  


## Wikipedia-artikel {#wikipedia-article}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Om het Wikipedia-artikel te openen:

1. Schakel [Wikipedia-POI-laag](../map/point-layers-on-map.md#-wikipedia) in voor een gespecificeerd profiel.
2. Tik op een POI op de kaart.
3. In het [contextmenu](../map/map-context-menu.md) van een POI tik op [Details](../map/map-context-menu.md#details) (of trek het *contextmenu* gewoon omhoog) om een samenvatting van het gekozen [Wikipedia-artikel](../map/map-context-menu.md#article-description) te bekijken.
4. Gebruik de *Lees het hele artikel* knop om de volledige versie van het Wikipedia-artikel te openen.
5. Als de Wikipedia-gegevens niet zijn gedownload, verschijnt de *Lees op Wikipedia* knop.
6. Tikken op deze knop opent een dialoog met de volgende opties: 
- Wikipedia downloaden en openen in de browser (betaalde versie).
- Wikipedia offline lezen en openen in de browser (gratis versie).

![Franse Wikipedia-POI in het Engels](@site/static/img/plugins/wikipedia/wikipedia_article_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

Om het Wikipedia-artikel te openen:

1. Schakel [Wikipedia-POI-laag](../map/point-layers-on-map.md#-wikipedia) in voor een gespecificeerd profiel.
2. Tik op een POI op de kaart.
3. In het [contextmenu](../map/map-context-menu.md) van een POI tik op [Details](../map/map-context-menu.md#details) (of trek het *contextmenu* gewoon omhoog) om een samenvatting van het gekozen [Wikipedia-artikel](../map/map-context-menu.md#article-description) te bekijken.
4. Als u op die tekst tikt, wordt u doorgestuurd naar het offline Wikipedia-artikel.
5. Gebruik de *Lees artikel* knop om de volledige versie van het Wikipedia-artikel te openen.

![Franse Wikipedia-POI in het Engels in iOS](@site/static/img/plugins/wikipedia/ios_wiki_language2.png)

</TabItem>

</Tabs>


## Wikipedia-instellingen {#wikipedia-settings}

U kunt de [taal(-en)](#set-preferred-language) instellen waarin u [artikelen](#wikipedia-article) het liefst leest voor elk [profiel](../personal/profiles.md), de [opties voor het downloaden van afbeeldingen](#download-images) configureren en de [afbeeldingscache](#image-cache) beheren. In iOS worden de opties voor het downloaden van afbeeldingen per profiel ingesteld. In Android gelden ze voor alle profielen.

Alle Wikipedia-instellingen zijn verzameld in de instellingen van de Wikipedia-plugin:

- **Android**. Ga naar: *<Translate android="true" ids="shared_string_menu,plugins_menu_group,shared_string_wikipedia,shared_string_settings"/>*. Gebruik de profielknop bovenaan het scherm om het profiel te selecteren waarvan u de instellingen wilt wijzigen.
- **iOS**. Ga naar: *<Translate ios="true" ids="shared_string_menu,plugins_menu_group,download_wikipedia_maps"/> → &#x2699;*

### Voorkeurstaal instellen {#set-preferred-language}

In de **Android** en **iOS** versies van de OsmAnd-app kunt u uw voorkeurstaal (of talen) voor het weergeven van Wikipedia-artikelen instellen met behulp van het menu *Kaart configureren*. Als u meer dan één taal selecteert, worden de *Wikipedia*-artikelen op de kaart weergegeven in een van hen. Ga naar:

1. *<Translate android="true" ids="shared_string_menu,configure_map"/>*.
2. Selecteer het benodigde profiel en kies in de *<Translate android="true" ids="shared_string_show"/>* sectie *<Translate android="true" ids="poi_osmwiki"/>* voor Android / *<Translate ios="true" ids="download_wikipedia_maps"/>* voor iOS.  
3. Schakel de *<Translate android="true" ids="shared_string_all_languages"/>* optie uit.  
4. Selecteer specifieke taal(-en) in de geopende lijst.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Een voorkeurstaal instellen op Android](@site/static/img/plugins/wikipedia/and_select_languages_wiki1.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Een voorkeurstaal instellen op iOS](@site/static/img/map/map-wikipedia-language-2-ios.png)

</TabItem>

</Tabs>

:::note
U kunt de voorkeurstaal voor Wikipedia-artikelen ook instellen in de instellingen van de Wikipedia-plugin:

- **Android**. *<Translate android="true" ids="shared_string_menu,plugins_menu_group,shared_string_wikipedia,shared_string_settings,shared_string_languages"/>*
- **iOS**. *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,plugins_menu_group,download_wikipedia_maps"/>*
- **iOS**. *<Translate ios="true" ids="shared_string_menu,plugins_menu_group,download_wikipedia_maps"/> → &#x2699;*

:::

### Van taal wisselen binnen het artikel {#switch-languages-inside-the-article}

Als het *Wikipedia-artikel* beschikbaar is in verschillende talen, kunt u de taal wisselen tijdens het lezen. Na het tikken op het bijbehorende icoon in de rechterbovenhoek van het scherm krijgt u opties om uit te kiezen.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Van taal wisselen voor een specifiek artikel](@site/static/img/plugins/wikipedia/and_lang_inside_article.png)

</TabItem>  

<TabItem value="ios" label="iOS">

![Van taal wisselen voor een specifiek artikel](@site/static/img/plugins/wikipedia/switch_languages_ios_1.png)

</TabItem>

</Tabs>


### Afbeeldingen downloaden {#download-images}

U kunt kiezen of u afbeeldingen van Wikipedia op uw apparaat wilt downloaden of niet binnen het *Wikipedia-artikel*:

- **Android**. Open *[Wikipedia-artikel](#display-wikipedia-on-the-map) → &#8942; → Opties*
- **iOS**. Open *[Wikipedia-artikel](#display-wikipedia-on-the-map) → Afbeeldingspictogram*

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Afbeeldingen in- of uitschakelen](@site/static/img/plugins/wikipedia/images_android.png)

</TabItem>  

<TabItem value="ios" label="iOS">

![Afbeeldingen in- of uitschakelen](@site/static/img/plugins/wikipedia/images_menu_ios_2.png)

</TabItem>

</Tabs>

U kunt de opties voor het downloaden van afbeeldingen ook openen in de *instellingen van de Wikipedia-plugin*:

- **Android**. *<Translate android="true" ids="shared_string_menu,plugins_menu_group,shared_string_wikipedia,shared_string_settings,download_images"/>*
- **iOS**. *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,plugins_menu_group,download_wikipedia_maps,wikivoyage_download_pics"/>*
- **iOS**. *<Translate ios="true" ids="shared_string_menu,plugins_menu_group,download_wikipedia_maps"/> → &#x2699; → <Translate ios="true" ids="wikivoyage_download_pics"/>*

![Afbeeldingen in- of uitschakelen](@site/static/img/plugins/wikipedia/images_menu_ios.png)

### Afbeeldingscache {#image-cache}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Afbeeldingscache op Android](@site/static/img/plugins/wikipedia/image_cache_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Afbeeldingscache op iOS](@site/static/img/plugins/wikipedia/image_cache_ios.webp)

</TabItem>

</Tabs>

De instellingen van de Wikipedia-plugin tonen de grootte van de op uw apparaat opgeslagen afbeeldingen. De afbeeldingscache wordt gedeeld met de Reisgidsen, dus als u de cache wist, worden ook de opgeslagen afbeeldingen van reisgidsen verwijderd.

Om de opgeslagen afbeeldingen te verwijderen, gaat u naar:

- **Android**. *<Translate android="true" ids="shared_string_menu,plugins_menu_group,shared_string_wikipedia,shared_string_settings,images_cache"/>* → *<Translate android="true" ids="shared_string_clear"/>*
- **iOS**. *<Translate ios="true" ids="shared_string_menu,plugins_menu_group,download_wikipedia_maps"/> → &#x2699; → <Translate ios="true" ids="wikivoyage_download_pics,remove_cache"/>*


## Gerelateerde artikelen {#related-articles}

- [Interactie met de kaart](../../user/map/interact-with-map.md)
- [Algemene instellingen](../../user/personal/global-settings.md)
- [Vectorkaarten (Kaartstijlen)](../../user/map/vector-maps.md)