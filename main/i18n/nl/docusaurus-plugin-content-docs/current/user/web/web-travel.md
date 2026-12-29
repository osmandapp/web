---
source-hash: 26e431e3610f66aa4ec61a74e1ce1e920f6146542cfa39555d64c8a1855707c1
sidebar_position: 11
sidebar_label: Reizen
title: Reizen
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

Reizen in de Web Planner toont een heatmap van openbare GPS-sporen die naar OpenStreetMap zijn geüpload en laat u elke track erachter openen. Hoe helderder de lijn, hoe meer tracks door die plaats lopen. U kunt de tracks filteren op activiteit en uploaddatum, de tracks vinden die door een willekeurig punt op de kaart lopen, hun details bekijken en ze als GPX-bestanden downloaden.

Reizen is gratis en werkt zonder OsmAnd-account. Inloggen is alleen nodig om een track in OsmAnd Cloud op te slaan of om een fout in een track te melden.

![Heatmap in Reizen](@site/static/img/web/travel_heatmap.webp)


## Openen {#how-to-open}

Open *Menu → Reizen* op [osmand.net/map](https://osmand.net/map/), of ga rechtstreeks naar [osmand.net/map/travel](https://osmand.net/map/travel/).

Het pagina-adres bewaart de geselecteerde activiteiten, het datumbereik, de filters, de geopende track en de kaartpositie, zodat u een link naar dezelfde weergave kunt delen.


## Activiteit en datum {#activity-and-date}

- **Activiteit** — de activiteiten waarvan de tracks op de heatmap worden weergegeven. *Alle activiteiten*, *Te voet + fietsen* en *Zonder motor* selecteren veelgebruikte sets met één klik. Daaronder staan de activiteitsgroepen: *Rijden*, *Motorrijden*, *Te voet*, *Wintersport*, *Fietsen*, *Luchtsport*, *Watersport* en *Overig*. Klap een groep uit om afzonderlijke activiteiten te selecteren, bijvoorbeeld *Mountainbiken* bij *Fietsen*. Groepen en activiteiten zonder tracks in de huidige kaartweergave zijn grijs weergegeven.
- **Datum** — met twee schuifregelaars stelt u het bereik van maanden in waarin de tracks naar OpenStreetMap zijn geüpload. De heatmap wordt bijgewerkt terwijl u een schuifregelaar versleept.

Wanneer u Reizen opent, worden alle activiteiten voor de hele periode weergegeven. De knop **Terugzetten naar standaardwaarden** bovenaan het paneel selecteert *Te voet + fietsen* voor de afgelopen 10 jaar.

![Lijst met activiteiten in Reizen](@site/static/img/web/travel_activity.webp)

### Tracks in deze kaartweergave {#tracks-in-this-map-view}

Onder de filters toont het paneel hoeveel tracks zich in de huidige kaartweergave bevinden, bijvoorbeeld **3 245 van 5 522 tracks hier**. Het eerste getal telt de tracks van de geselecteerde activiteiten in het geselecteerde datumbereik. Het tweede telt de tracks van dezelfde activiteiten voor alle datums. De regel eronder vermeldt de grootste activiteitsgroepen, bijvoorbeeld *Rijden 2 298 · Fietsen 471*, en *+3 meer* geeft aan hoeveel andere groepen tracks in de weergave hebben.

Klik op dit blok om *Tracks in deze kaartweergave* te openen: elke activiteitsgroep in de weergave met een balk en het aantal tracks. Selecteer of deselecteer hier een groep om het activiteitenfilter te wijzigen, of klap deze uit om afzonderlijke activiteiten te zien.

![Tracks in deze kaartweergave](@site/static/img/web/travel_tracks_in_view.webp)


## Uiterlijk {#appearance}

De knop **Uiterlijk** (paletpictogram) bovenaan het paneel opent de instellingen van de heatmap. Ze worden in uw browser opgeslagen, en de resetknop in het paneel Uiterlijk zet ze terug naar de standaardwaarden.

- **Algoritme** — *Vloeiend* tekent zachte lijnen, *Scherpe dunne lijnen (laag zoomniveau)* houdt lijnen scherp wanneer de kaart is uitgezoomd, *Ruwe cellen* toont het raster van kaartcellen waaruit de heatmap is opgebouwd.
- **Kleuren** — het kleurenpalet van de heatmap: *Turbo* (standaard), *Fel (lichte kaart)*, *Heet (donkere kaart)* en *Blauw (donkere kaart)*.
- **Schaal** — *Genormaliseerd* verdeelt de kleuren gelijkmatig over de tracks in de weergave, zodat plaatsen met 1, 2 en 3 tracks verschillende kleuren krijgen. *Logaritmisch* gebruikt een logaritmische schaal.
- **Grijze kaart** — toont een grijze basiskaart onder de heatmap.
- **Breedte** en **Gloed** — de breedte en gloed van de lijnen. Niet beschikbaar voor *Ruwe cellen*.
- **Dekking** — de dekking van de heatmap.
- **Min. tracks per cel** — het minimale aantal tracks dat nodig is om een plaats op de heatmap te tekenen. Met *1* wordt elke track weergegeven. Bij hogere waarden blijven alleen de routes over die door veel mensen worden gebruikt.

![Uiterlijk in Reizen](@site/static/img/web/travel_appearance.webp)


## Tracks op de kaart zoeken {#find-tracks-on-the-map}

Klik ergens op de kaart om de tracks te zien die daar lopen. Op dat punt verschijnt een zoekcirkel en het paneel vermeldt de tracks die deze kruisen, bijvoorbeeld *16 tracks (straal 443 m)*. De gevonden tracks worden op de kaart getekend in de kleuren van hun activiteiten.

- **De cirkel verplaatsen** — sleep deze over de kaart.
- **De straal wijzigen** — sleep de greep op de rand van de cirkel. Een tooltip toont de straal, van 10 m tot 50 km. Wanneer u de greep loslaat, wordt de lijst bijgewerkt.
- **Het punt verwijderen** — klik op **✕** in de kop van de lijst.

Elke track in de lijst toont de naam, afstand, gemiddelde snelheid, het aantal punten, de activiteit, de datum waarop deze naar OpenStreetMap is geüpload en een link naar de OSM ID. Met de sorteerknop in de kop van de lijst sorteert u de tracks op naam, afstand, datum of duur. Standaard worden de nieuwste tracks eerst weergegeven.

Als er te veel tracks door de cirkel lopen, vraagt het paneel u om in te zoomen en opnieuw te klikken, of om minder activiteiten of maanden te selecteren. Bij een grote straal worden alleen de dichtstbijzijnde tracks vermeld.

![Zoekcirkel en tracklijst in Reizen](@site/static/img/web/travel_search.webp)

### Filters {#filters}

**Opmerking:** De knop **Filters** (tandwielpictogram) wordt beschikbaar nadat u op een punt op de kaart hebt geklikt. Een stip op de knop betekent dat sommige filters afwijken van de standaardwaarden.

De filters worden toegepast op de tracks die rond het punt zijn gevonden:

- **Straal** — *Automatisch (op zoomniveau)* of een vaste straal van 100 m tot 50 km.
- **Tagfilters** — toon alleen tracks met de tags die u invoert. *Komt overeen met een willekeurige tag* behoudt tracks met ten minste één van de tags, *Bevat alle tags* behoudt tracks met alle tags.
- **Geavanceerde filters** — bereiken voor *Afstand*, *Max. afstand tussen punten*, *Snelheid*, *Maximumsnelheid*, *Tijdsduur* en *Routepunten*. De grenzen van de schuifregelaars volgen de tracks die rond het punt zijn gevonden.
- **Start- en finishpictogrammen tonen** — markeert de start en finish van de gevonden tracks op de kaart.

De resetknop in het paneel Filters zet de filters terug naar de standaardwaarden.

![Filters in Reizen](@site/static/img/web/travel_filters.webp)


## Trackdetails {#track-details}

Selecteer een track in de lijst om deze te openen. De track wordt op de kaart weergegeven en het paneel toont de informatie ervan op de tabbladen *Overzicht* en *Punten*:

- Punten, afstand, tijd, snelheid (min/gem/max), tijd in beweging, stijgen/dalen en hoogte (min/gem/max).
- Een grafiek van hoogte, snelheid en helling.
- Beschrijving, activiteit, OSM ID (een link naar de track op OpenStreetMap) en de datum waarop deze is toegevoegd.

Knoppen bovenaan de trackkaart:

- **Download** — downloadt het originele GPX-bestand.
- **Opslaan in cloud** — slaat de track op in uw [OsmAnd Cloud](../personal/osmand-cloud.md). Beschikbaar na het inloggen.

![Trackdetails in Reizen](@site/static/img/web/travel_track_details.webp)


## Een fout melden {#report-a-mistake}

**Opmerking:** Log in op uw OsmAnd-account om feedback te versturen. Feedback van andere gebruikers is zichtbaar zonder in te loggen.

Onderaan de trackkaart toont de sectie **Een fout gezien?** de feedback die al voor deze track is verstuurd. Om uw eigen feedback toe te voegen:

1. Kies bij **Wat is er mis?** *Track is correct*, *Verkeerde activiteit*, *Slechte GPS-opname*, *Lijn wijkt af van de echte route*, *Getekend of gepland, niet opgenomen* of *Geen echte track*.
2. Kies eventueel de **Werkelijke activiteit** en voeg **Commentaar** toe.
3. Klik op **Voeg toe**.

Na het versturen kunt u uw feedback wijzigen met **Bijwerken** of verwijderen met **Mijn feedback verwijderen**. Feedback helpt om de toewijzing van tracks aan activiteiten te verbeteren.

![Een fout melden in Reizen](@site/static/img/web/travel_feedback.webp)


## Bronnen van tracks {#track-sources}

Reizen toont alleen openbare GPS-sporen van OpenStreetMap. Tracks die in OsmAnd zijn opgenomen, worden niet automatisch toegevoegd. Om uw track toe te voegen, uploadt u deze vanuit de app naar OpenStreetMap ([GPS-track uploaden](../plugins/osm-editing.md#upload-gps-track)). Het paneel bevat ook een link naar de pagina met GPS-sporen van OpenStreetMap en naar deze instructie (*GPS-sporen van OpenStreetMap · Uploaden: zo werkt het*).


## Gerelateerde artikelen {#related-articles}

- [Introductie tot de Web Planner](./web-overview.md)
- [Tracks](./web-tracks.md)
- [OpenStreetMap Bewerken](../plugins/osm-editing.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)
