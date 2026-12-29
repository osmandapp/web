---
source-hash: a69cc08b99dc5935c08ddf5bd346ccab023569d739e32c7b3c65e03f28947187
sidebar_position: 4
title:  Voertuigparameters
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

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ga naar: *<Translate android="true" ids="shared_string_menu,configure_profile,routing_settings_2"/>*  

![Navigatie-instellingen Android](@site/static/img/navigation/vehicle-parameters_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Ga naar: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,routing_settings_2"/>*  

![Navigatie-instellingen Android](@site/static/img/navigation/navigation_settings_vehicle-parameters_ios.png)

</TabItem>

</Tabs>  

Voor een optimale routeberekening in OsmAnd dient u rekening te houden met de volgende voertuigparameters:

1. Stel de [*Standaardsnelheid*](#default-speed) en het [*Snelheidsbereik*](#speed-range) in — de minimum- en maximumsnelheid van het voertuig. Dit helpt de applicatie de benodigde tijd te bepalen om de route te voltooien en de beste route te kiezen, rekening houdend met de snelheidslimieten op verschillende wegsegmenten.
2. Specificeer het [*type*](#fuel-used-by-motor) brandstof dat door de motor wordt gebruikt. Hiermee kan de app de CO2-uitstoot schatten.
3. Voer de [*capaciteit van uw tank*](#fuel-tank-capacity) in om uw brandstofniveau en -verbruik nauwkeurig bij te houden.
4. Definieer de [*afmetings- en gewichtsparameters*](#size-parameters) van uw voertuig, wat de app kan helpen de optimale route te berekenen en obstakels op de weg als gevolg van beperkingen te vermijden.

Het correct instellen van de parameters in de OsmAnd-app helpt u problemen te voorkomen bij het navigeren van een route, de meest geschikte te kiezen op basis van het type voertuig en wegbeperkingen, en de tijd voor uw reis te berekenen.


## Afmetingsparameters {#size-parameters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ga naar: *<Translate android="true" ids="shared_string_menu,configure_profile,routing_settings_2"/>*  

![Navigatie-instellingen Android](@site/static/img/navigation/navigation_settings_sizes2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Ga naar: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,routing_settings_2"/>*  

![Navigatie-instellingen Android](@site/static/img/navigation/navigation_settings_sizes2_ios.png)

</TabItem>

</Tabs>

Voertuigparameters beïnvloeden de navigatie en routeconstructie omdat ze de beschikbaarheid van wegen, bruggen, veerboten, dammen en andere infrastructuur bepalen. Als de hoogte, breedte, lengte of het gewicht van een voertuig de toegestane waarden voor bepaalde weggedeelten overschrijdt, zal het OsmAnd-navigatiesysteem een alternatieve route vinden om obstakels onderweg te vermijden.  

- De meeteenheden komen overeen met de instellingen die zijn geselecteerd in *Algemene instellingen → [Eenheden & formaten](../../personal/profiles.md#units--formats)*.
- De voertuigparameters kunnen handmatig worden ingesteld.
- Als u de meetparameter van het voertuig handmatig selecteert, zal de applicatie u de dichtstbijzijnde waarde uit de kant-en-klare lijst aanbieden. Dit is nodig om fouten te voorkomen en de route correcter op te bouwen.
- U kunt voertuigparameters kiezen uit een kant-en-klare lijst met afmetingen.
- Stel de afmeting niet in op *Geen*, wat betekent dat er geen beperkingen op de geselecteerde parameter worden toegepast.  

### Limieten {#limits}

**1.** [**<Translate android="true" ids="routing_attr_weight_name"/> limiet**](https://wiki.openstreetmap.org/wiki/Key:maxweight) - <Translate android="true" ids="weight_limit_description"/> De gewichtsparameter is alleen beschikbaar in navigatietypes zoals [*Auto, Vrachtwagen* en *Motorfiets*](../../navigation/routing/car-based-routing.md).  

![Navigatie-instellingen Android](@site/static/img/navigation/navigation_settings_weight_andr.png)

**2.**  [**<Translate android="true" ids="routing_attr_height_name"/> limiet**](https://wiki.openstreetmap.org/wiki/Key:maxheight) - <Translate android="true" ids="height_limit_description"/> De hoogteparameter is alleen beschikbaar in navigatietypes zoals *[Auto, Vrachtwagen, Motorfiets](../../navigation/routing/car-based-routing.md)* en *[Boot](../../navigation/routing/boat-navigation.md)*.  

![Navigatie-instellingen Android](@site/static/img/navigation/navigation_settings_height_andr.png)
![Navigatie-instellingen Android](@site/static/img/navigation/navigation_settings_height_boat_andr.png)  

**3.** [**<Translate android="true" ids="routing_attr_length_name"/> limiet**](https://wiki.openstreetmap.org/wiki/Key:maxlength) - <Translate android="true" ids="lenght_limit_description"/> De lengteparameter is alleen beschikbaar in navigatietypes zoals [*Auto, Vrachtwagen* en *Motorfiets*](../../navigation/routing/car-based-routing.md).  

![Navigatie-instellingen Android](@site/static/img/navigation/navigation_settings_length_andr.png)

**4.** [**<Translate android="true" ids="routing_attr_width_name"/> limiet**](https://wiki.openstreetmap.org/wiki/Key:maxwidth) - <Translate android="true" ids="width_limit_description"/> De breedteparameter is alleen beschikbaar in navigatietypes zoals *[Auto, Vrachtwagen, Motorfiets](../../navigation/routing/car-based-routing.md)* en *[Boot](../../navigation/routing/boat-navigation.md)*.  

![Navigatie-instellingen Android](@site/static/img/navigation/navigation_settings_width_andr.png)
![Navigatie-instellingen Android](@site/static/img/navigation/navigation_settings_width_boat_andr.png)

Op Android is deze parameter ook beschikbaar voor *[Fietsprofielen](../../navigation/routing/bicycle-based-routing.md)* om smalle fietspaden te vermijden.

![Navigatie-instellingen Android](@site/static/img/navigation/navigation_settings_width_bicycle.png)

**5.** [**Maximale aslast limiet**](https://wiki.openstreetmap.org/wiki/Key:maxaxleload) - Geef de maximale aslast van uw voertuig op om wegen en bruggen met asgewichtbeperkingen te vermijden. Deze parameter is alleen beschikbaar in navigatietypes zoals [*Vrachtwagen*](../../navigation/routing/car-based-routing.md).  

![Navigatie-instellingen Android](@site/static/img/navigation/max_axle_load.png)

**6.** [**Maximaal gewicht bij volle belading**](https://wiki.openstreetmap.org/wiki/Key:maxweightrating) - Geef het maximale totale gewicht van uw voertuig bij volle belading op om wegen en bruggen met algemene gewichtbeperkingen te vermijden. Deze parameter is alleen beschikbaar in navigatietypes zoals [*Vrachtwagen*](../../navigation/routing/car-based-routing.md).  

![Navigatie-instellingen Android](@site/static/img/navigation/max_weight_at_full_load.png)

Limieten op voertuigparameters kunnen belangrijk zijn voor navigatie en verkeersveiligheid. Enkele van deze beperkingen kunnen zijn:  

1. Beperkingen voor voertuigen die in bepaalde stedelijke gebieden rijden.  
2. Beperkingen voor voertuigverkeer op specifieke weggedeelten, zoals waar bruggen, tunnels met beperkte ruimte, lage viaducten, complexe bochten of andere constructies zijn.  
3. Gewichtslimieten per voertuig-as kunnen vooral belangrijk zijn voor vrachtwagens.
4. Beperkingen voor voertuigen die onder bepaalde omstandigheden rijden, zoals bij hoge temperaturen, natte of besneeuwde wegen, 's nachts of bij weersomstandigheden met beperkt zicht.


## Brandstofparameters {#fuel-parameters}

### Brandstof gebruikt door motor {#fuel-used-by-motor}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Navigatieroute Android](@site/static/img/navigation/route/navigation_settings_fuel_motor_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Navigatieroute iOS](@site/static/img/navigation/route/navigation_settings_fuel_motor_ios_new.png)

</TabItem>

</Tabs>

Als u het motortype selecteert in de voertuigparameters, worden de [***CO2-voetafdrukgegevens***](../../navigation/setup/route-details.md#elevation-info) boven de grafiek weergegeven in [Routedetails](../setup/route-details.md).
Beschikbare zeven brandstoftypes: ***Benzine, Diesel, LPG, CNG, Elektrisch, Hybride*** en ***Ethanol***.  

**Toepasbaarheid:**

De instelling **Brandstof gebruikt door motor** is alleen beschikbaar in voertuiggebaseerde navigatie zoals *[Auto, Motorfiets en Vrachtwagen](../../navigation/routing/car-based-routing.md)*.


### Brandstoftankcapaciteit {#fuel-tank-capacity}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Navigatie-instellingen Android](@site/static/img/navigation/navigation_settings_tank_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Navigatie-instellingen Android](@site/static/img/navigation/navigation_settings_tank_ios.png)

</TabItem>

</Tabs>


De parameter **Brandstoftankcapaciteit** stelt u in staat om het [brandstofniveau](../../widgets/info-widgets.md#vehicle-metrics-widgets) en het [verbruik](../../widgets/info-widgets.md#vehicle-metrics-widgets) van uw voertuig nauwkeuriger te volgen door het totale volume van uw tank op te geven. De standaardwaarde is ~50 ***liter***. De meeteenheid voor brandstofcapaciteit wordt bepaald door het [Profiel (Instellingen)](../..//personal/profiles.md#units--formats) geconfigureerd in *Menu → Configureer profiel → Algemene instellingen → Eenheden & Formaten → Volume-eenheid*.

**Toepasbaarheid:**

De instelling **Brandstoftankcapaciteit** is alleen beschikbaar in voertuiggebaseerde navigatie. Voor navigatietypes zoals *Fiets*, *Paardrijden*, *Te voet* en *Ski* wordt deze parameter niet weergegeven in de Voertuigparameters.


## Snelheidsparameters

### Standaardsnelheid {#default-speed}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ga naar: *<Translate android="true" ids="shared_string_menu,configure_profile,routing_settings_2,vehicle_parameters,travel_speed"/>*

![Reissnelheid Android](@site/static/img/navigation/navigation_settings_travel_speed_andr.webp)

Het scherm *Reissnelheid* bevat de instellingen *Standaardsnelheid*, *Snelheidsbereik* en *Geschatte aankomsttijd* van het profiel. Wijzigingen worden direct opgeslagen. De knop *Standaardwaarden herstellen* in de bovenbalk herstelt de standaardwaarden van alle instellingen op het scherm.

De **Standaardsnelheid** is de standaard bewegingssnelheid voor deze vervoersmodus ([Standaard snelheidslimieten](https://wiki.openstreetmap.org/wiki/Default_speed_limits)). Voor de profielen *Wandelen*, *Paardrijden* en *Fietsen*, in kleine stappen equivalent aan 0,1 km/u (mph) ([Eenheden & formaten](https://osmand.net/docs/user/personal/profiles#units--formats)), en voor de andere profielen, in stappen equivalent aan 1 km/u (1 mph). Het wordt gebruikt:
- Om de [routetijd](../../widgets/nav-widgets.md#time-to-intermediate) te schatten wanneer de snelheid niet kan worden bepaald aan de hand van de wegen, zoals bij [GPX-navigatie](../setup/gpx-navigation.md), [Skiroutes](../routing/ski-routing.md), [Bootroutes](../routing/boat-navigation.md), [Voetganger](../routing/pedestrian-routing.md) en andere vergelijkbare profielen.
- Om te bepalen wanneer [gesproken aanwijzingen](../guidance/voice-navigation.md) worden geactiveerd.
- Om de geschatte aankomsttijd voor kaartmarkeringen te bepalen via een rechte lijn navigatie als de gemiddelde snelheid nog niet is berekend.

De *Standaardsnelheid* kan alleen worden ingesteld binnen het [*Snelheidsbereik*](#speed-range): wanneer u het bereik versmalt, verschuift de *Standaardsnelheid* mee.

</TabItem>

<TabItem value="ios" label="iOS">

![Navigatie-instellingen](@site/static/img/navigation/navigation_settings_speeds_ios.png)

De **Standaardsnelheid** is de standaard bewegingssnelheid voor deze vervoersmodus ([Standaard snelheidslimieten](https://wiki.openstreetmap.org/wiki/Default_speed_limits)). Voor de profielen *Wandelen*, *Paardrijden* en *Fietsen*, in kleine stappen equivalent aan 0,1 km/u (mph) ([Eenheden & formaten](https://osmand.net/docs/user/personal/profiles#units--formats)), en voor de andere profielen, in stappen equivalent aan 1 km/u (1 mph). Het wordt gebruikt:
- Om de [routetijd](../../widgets/nav-widgets.md#time-to-intermediate) te schatten wanneer de snelheid niet kan worden bepaald aan de hand van de wegen, zoals bij [GPX-navigatie](../setup/gpx-navigation.md), [Skiroutes](../routing/ski-routing.md), [Bootroutes](../routing/boat-navigation.md), [Voetganger](../routing/pedestrian-routing.md) en andere vergelijkbare profielen.
- Om te bepalen wanneer [gesproken aanwijzingen](../guidance/voice-navigation.md) worden geactiveerd.
- Om de geschatte aankomsttijd voor kaartmarkeringen te bepalen via een rechte lijn navigatie als de gemiddelde snelheid nog niet is berekend.

</TabItem>

</Tabs>


### Snelheidsbereik {#speed-range}

<InfoAndroidOnly />

Voor sommige navigatietypes kan de minimaal en maximaal toegestane snelheid worden ingesteld. Beide waarden worden ingesteld met één schuifregelaar met twee handvatten. Als ze zijn ingesteld, gaat de routeberekeningsengine ervan uit dat het voertuig of de vervoersmodus niet sneller zal bewegen dan de maximumsnelheid en niet langzamer dan de minimumsnelheid. Het *Snelheidsbereik* wordt gebruikt voor zowel de routeberekening als de aankomsttijd.
Dit maakt het bijvoorbeeld mogelijk om een **brandstofefficiënte** route te creëren waarbij het brandstofverbruik optimaal is bij de ingestelde **maximumsnelheid** en de routeberekeningsengine een kortere route zal vinden door langere maar snellere wegen te vermijden.

- **Minimumsnelheid** — stelt de minimale rijsnelheid in voor alle wegtypes op de route. Het verhoogt de prioriteit voor wegen met een aanbevolen snelheid die lager is dan de minimale snelheid.
- **Maximumsnelheid** — stelt de maximale rijsnelheid in en verlaagt de prioriteit voor wegen met een mogelijke snelheid die hoger is dan de maximale.

Het *Snelheidsbereik* is niet beschikbaar voor profielen met rechte-lijnroutering, bijvoorbeeld *Vliegtuig*.


### Geschatte aankomsttijd {#estimated-arrival-time}

<InfoAndroidOnly />

De instellingen voor *Geschatte aankomsttijd* bepalen hoe OsmAnd de aankomsttijd tijdens de navigatie berekent.

- **Pas aan op mijn snelheid** — standaard uit. Wanneer de instelling uit staat, komt de aankomsttijd uit de verwachte snelheid op elke weg van de route. Wanneer deze aan staat, deelt OsmAnd de resterende afstand door uw gemiddelde snelheid over het geselecteerde *Interval*. Alleen beweging tijdens de navigatie wordt meegeteld, stops worden overgeslagen. Direct nadat de navigatie is gestart, combineert de aankomsttijd de routeschatting met uw gemiddelde snelheid totdat u gedurende het hele *Interval* of 15 minuten in beweging bent geweest, afhankelijk van wat korter is.
- **Interval** — de periode waarover uw gemiddelde snelheid wordt gemeten, van 15 seconden tot 60 minuten. De standaardwaarde is 15 minuten. De instelling is beschikbaar wanneer *Pas aan op mijn snelheid* aan staat.

De aangepaste aankomsttijd wordt getoond in de widgets [*Tijd tot bestemming*](../../widgets/nav-widgets.md#time-to-destination) en [*Tijd tot tussenpunt*](../../widgets/nav-widgets.md#time-to-intermediate), in de navigatiemelding en in [Android Auto](../auto-car.md). De tijd tot de volgende afslag en gesproken aanwijzingen worden niet beïnvloed.


## Gerelateerde artikelen {#related-articles}

- [Routeparameters](../routing/osmand-routing.md#routing-types)
- [Navigatie-instellingen](./navigation-settings.md)
- [Gesproken aanwijzingen / Meldingen](./voice-navigation.md)
- [Android Auto](../auto-car.md)
- [CarPlay](../car-play.md)