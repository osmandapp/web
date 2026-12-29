---
source-hash: d87b1741585c35fa39f8bc1e8d1cc99637b5755bd9068e0f5c28a2f2409f8270
sidebar_position: 1
title:  Cerca Tutto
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

<!--
<InfoIncompleteArticle/>
-->

## Panoramica {#overview}

**La Ricerca** è uno strumento utile per trovare rapidamente luoghi. È possibile utilizzare la Ricerca per trovare una località tramite indirizzo, coordinate, punti di interesse (PDI), o ricerche precedenti. La [Ricerca Indirizzo](#search-address) consente di inserire l'indirizzo desiderato per ottenere una posizione esatta. La ricerca tramite [Coordinate](#search-coordinates) funziona con coordinate geografiche come latitudine e longitudine. Con la ricerca [PDI](#search-poi) è possibile cercare luoghi vicini in categorie specifiche, come caffè, hotel o stazioni di servizio. La scheda [Esplora](#search-explore) evidenzia luoghi popolari nelle vicinanze e fornisce un rapido accesso alle località visitate di recente. La funzione di ricerca facilita la pianificazione di viaggi, la navigazione in terreni sconosciuti e la ricerca di PDI nelle vicinanze.


## Come si usa {#how-to-use}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Elenco PDI ricerca Android](@site/static/img/search/search_online_2_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Elenco PDI ricerca iOS](@site/static/img/search/poi_list_1_ios.webp)  

</TabItem>

</Tabs>

Per avviare la ricerca è necessario seguire uno dei seguenti passaggi:

- Toccare il [pulsante Cerca](../widgets/map-buttons.md#search) sulla schermata dell'applicazione della mappa e inserire la propria richiesta.

- Andare al *Menu principale → Cerca → inserire la richiesta di ricerca*.

- Durante la preparazione per avviare un percorso, toccare [*Navigazione → Imposta destinazione → Campo di ricerca*](../navigation/setup/route-navigation.md#set-target-point) *→ richiesta di ricerca*.  


Informazioni importanti:

- ***Per effettuare una ricerca con OsmAnd sono necessarie le mappe vettoriali offline scaricate***.

- Inizialmente, **la ricerca si basa sui dati presenti sulla mappa nell'area visibile dello schermo del dispositivo**, ma se non viene trovato nulla, OsmAnd propone di aumentare il raggio di ricerca.  

### Query di base {#basic-queries}

***Elenco delle query***:

- Coordinate in tutti i formati disponibili.
- Indirizzo:
    - Via, Numero civico;
    - Città, Via;
    - Incroci stradali;
    - Città;
    - Dati Tiger;
    - Codice postale, Numero civico;
    - Codice postale, Via, Numero civico.
- Ricerca PDI per nome e per categoria con filtri aggiuntivi.
- Ricerca percorsi OSM per nome e per categoria con filtri aggiuntivi.
- Ricerca delle cime e dei vulcani più importanti.
- Ricerca per articoli della guida di viaggio (richiede il download del file corrispondente delle guide di viaggio).
- Ricerca per Preferiti e Waypoint.
- Ricerca icone per nomi di sottocategorie di PDI.
- Ricerca per tracce.
- Ricerca per locali commerciali e marchi.
- Ricerca online (Nominatim).
- Ricerca URL (Google e OsmAnd). OsmAnd può riconoscere molti link condivisi di Google Maps, inclusi i link brevi da `maps.app.goo.gl`.
- Cronologia Ricerche.

<!--
***Supported formats*:**  

***Tags*** can be used as a search query. They consist of ***a key and a value***, for example:
*addr:street=StreetName*.  
To avoid confusion, sometimes the key or value is surrounded by quotation marks: **key="value" or "key"="value"**. The quotation marks and equal sign are not part of the tag content.
-->

### Ordinamento dei risultati di ricerca {#sorting-search-results}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Elenco PDI ricerca Android](@site/static/img/search/search_sort_by.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Elenco PDI ricerca iOS](@site/static/img/search/search_sort_by_ios.webp)

</TabItem>

</Tabs>

OsmAnd ordina automaticamente i risultati della ricerca in base a diversi criteri:

1. **Corrispondenza con le query** — I risultati che contengono corrispondenze esatte o parziali con le parole inserite vengono visualizzati più in alto.

2. **Rilevanza** — Gli oggetti il cui nome corrisponde strettamente alla query di ricerca vengono solitamente mostrati più in alto nei risultati.

3. **Tipo di oggetto** — A seconda della query, i risultati possono includere diversi tipi di oggetti come città, strade, indirizzi o PDI.

4. **Distanza** — Quando i risultati hanno criteri di corrispondenza e tipi di oggetto simili, vengono mostrati per primi i risultati più vicini alla posizione attuale dell'utente.

5. **Importanza** — Luoghi noti o frequentemente citati possono apparire più in alto nei risultati quando corrispondono strettamente alla query di ricerca.

È inoltre possibile modificare manualmente l'ordine di ordinamento dei risultati di ricerca utilizzando il chip di ordinamento nella parte superiore dell'elenco dei risultati di ricerca. Il chip mostra l'opzione selezionata. Toccarlo e scegliere una delle seguenti opzioni nel menu *Ordina per*:
- **Rilevanza** — Ordina i risultati di ricerca in base alla rilevanza rispetto alla query di ricerca.
- **Più vicini** — Ordina i risultati di ricerca in base alla distanza, mostrando prima i risultati più vicini.


### Ricerca full-text {#full-text-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ricerca preferiti Android](@site/static/img/search/favorite_search_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Ricerca preferiti iOS](@site/static/img/search/favorite_search_ios.webp)  

</TabItem>

</Tabs>

È possibile trovare la posizione richiesta sulla mappa dall'elenco di punti che appaiono mentre si inserisce una query.

1. Iniziare a digitare il nome o l'indirizzo nella barra di ricerca.

2. Durante la digitazione, l'elenco mostra i risultati che corrispondono alla query. I risultati sono ordinati come descritto nella sezione [Ordinamento dei risultati di ricerca](#sorting-search-results).

3. Durante la ricerca per nome, OsmAnd visualizza i chip dei tipi di PDI in base ai tipi presenti nei risultati di ricerca. Toccare un chip per filtrare i risultati in base al tipo di PDI selezionato. È possibile selezionare più tipi di PDI. Una volta selezionato, un chip si sposta nella prima posizione dell'elenco. Toccare nuovamente un chip selezionato per deselezionarlo e tornare ai risultati di ricerca completi.

4. Se si inserisce un [nome di marchio](../search/search-poi.md#how-to-use), l'elenco inizierà con i risultati con questo nome, ordinati per distanza più vicina.

5. I risultati di ricerca possono includere anche un [articolo della guida di viaggio](../plan-route/travel-guides.md#travel-article). Toccandolo si apre direttamente l'articolo, anziché mostrare una posizione sulla mappa.

Se non viene trovato nulla, nei risultati della ricerca compare il messaggio *Nessun risultato per* con la tua query e il raggio di ricerca. Tocca *Aumenta raggio* per cercare in un'area più ampia. Se a una categoria di PDI sono applicati dei filtri, tocca *Cancella filtri* per reimpostarli.

:::note Limitazioni dei dati TIGER nella ricerca di indirizzi
OsmAnd ha integrato i [**dati TIGER**](../../technical/algorithms/trace-address-search-issues.md#us-address-search-and-tiger-data) nelle mappe degli Stati Uniti per fornire informazioni sugli indirizzi statunitensi. Il set di dati TIGER è **basato su intervalli** e non contiene numeri civici precisi, quindi alcuni indirizzi potrebbero essere mancanti o imprecisi.
:::

### Ricerca spaziale {#spatial-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ricerca spaziale Android](@site/static/img/search/spatial_search.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Ricerca spaziale iOS](@site/static/img/search/spatial_search_ios.webp)

</TabItem>

</Tabs>

La Ricerca spaziale è un motore di ricerca che tiene conto di dove si trovano gli oggetti l'uno rispetto all'altro, non solo di quanto i loro nomi corrispondono alla query. Aiuta OsmAnd a interpretare correttamente le query che combinano più parti, come il nome di un luogo e una categoria di PDI.

La Ricerca spaziale è abilitata per impostazione predefinita e viene usata per le query di PDI e indirizzi. Per usare invece il motore di ricerca standard, vai alle impostazioni del [plugin Sviluppo OsmAnd](../plugins/development.md#internal-algorithms) e disattiva *<Translate android="true" ids="use_spatial_search"/>*. Su iOS, questa opzione si trova nella sezione *<Translate ios="true" ids="shared_string_search"/>*.

**Nota:** la Ricerca spaziale funziona con le mappe dell'edizione di luglio 2026 o successive. Se hai mappe più vecchie dopo aver aggiornato OsmAnd da una versione precedente alla 5.5, il messaggio *<Translate android="true" ids="outdated_maps_warning_title"/>* viene mostrato una sola volta. Tocca *<Translate android="true" ids="shared_string_update"/>* per aprire l'elenco degli aggiornamenti delle mappe. Se entro 100 km dalla posizione di ricerca è scaricata una mappa di un'edizione precedente, viene usato il motore di ricerca standard e una riga in cima ai risultati della ricerca propone di aggiornare le mappe. Toccala per aprire *<Translate android="true" ids="maps_and_resources,download_tab_updates"/>*. Dopo l'aggiornamento, la Ricerca spaziale viene usata a partire dalla query successiva.

Con la Ricerca spaziale puoi:
- Cercare un PDI in un luogo specifico. Inserisci una categoria e il nome di un luogo in un'unica query, ad esempio, Hotel Berlino. Il nome del luogo viene usato come area di ricerca e la categoria viene cercata al suo interno.
- Cercare luoghi che soddisfano due condizioni. Inserisci due categorie o una categoria e una proprietà, ad esempio, Carburante Diesel o Caffè Vegano, per trovare i luoghi che soddisfano entrambe. Una query come Carburante McDonald's trova i distributori di carburante situati vicino a un McDonald's. L'ordine delle parole è importante. La prima parola indica cosa stai cercando e la seconda indica cosa deve essere vicino. Ad esempio, McDonald’s Carburante trova i ristoranti McDonald’s situati vicino ai distributori di carburante.
- Cercare intorno a un luogo trovato. Inserisci una categoria e il nome di un luogo, ad esempio, *Hotel Berlino*, poi tocca *Hotel vicino a Berlino* in cima ai risultati di ricerca. Il nome di questo luogo viene aggiunto al chip [Cerca intorno](#search-around).
- Usare diversi formati di nomi di vie e nomi di categorie tradotti nelle tue query. Le categorie vengono trovate in base ai loro nomi nella lingua dell'app, in inglese, nella [lingua della mappa](../map/vector-maps.md#map-language) e nella lingua principale della regione in cui cerchi. Ad esempio, con l'app in ucraino, `schule` a Lipsia trova la categoria Scuola.
- Trovare una categoria tramite altre parole che le persone usano comunemente per indicarla. Ad esempio, `RV park` trova Area camper.
- Ottenere risultati più rapidi cercando per categorie di PDI popolari, come farmacia, parcheggio o ristorante.
- Vedere i risultati degli indirizzi su due righe. La prima riga mostra il numero civico e la via, la seconda la città. Tocca una via nei risultati per vedere l'elenco dei suoi edifici.
- Trovare aree, come i confini amministrativi. Compaiono nei risultati con il tipo *<Translate android="true" ids="city_type_boundary"/>*.
- Vedere gli articoli di Wikipedia e gli indirizzi con lo stesso nome come risultati separati.
- Trovare luoghi in base a una proprietà condivisa da diversi tipi di PDI, come una specialità medica. Ad esempio, la riga `Paediatrics` elenca i tipi che hanno questa specialità (*Ospedale, Medici…*). Toccala per vedere tutti i luoghi con questa specialità, compresi medici, cliniche e ospedali.
- Trovare negozi che offrono servizi postali. Inserisci `Post partner` per vederli nei risultati. La categoria `Post office` mostra solo gli uffici postali.
- Ottenere una query corretta quando una parola contiene un errore di battitura. Se in una parola di quattro o più lettere una lettera manca, è in più, è sbagliata o è scambiata di posto, nei risultati compare una riga con la query corretta e un'icona di ricerca arancione. Toccala per cercare la query corretta. Ad esempio, `dersden` suggerisce `dresden`.

Mentre digiti una parola, i risultati della ricerca mostrano come righe le categorie di PDI corrispondenti e i luoghi con nomi corrispondenti. I luoghi di una categoria compaiono nei risultati dopo aver digitato per intero una parola del nome della categoria. Ad esempio, `ca` mostra le righe delle categorie e i nomi corrispondenti, mentre `cafe` elenca i caffè.

Se il luogo che cerchi è lontano dalla posizione di ricerca, tocca *<Translate android="true" ids="show_more"/>* finché non vengono mostrati tutti i risultati, quindi tocca *<Translate android="true" ids="increase_search_radius"/>* sotto l'elenco. Puoi aumentare il raggio due volte, fino a 700 km. Dopodiché, il pulsante non viene più mostrato.

**Nota:** se una parola breve corrisponde a un numero molto elevato di oggetti nelle mappe scaricate, viene cercata solo come parola intera. Digita più lettere per vedere i risultati che iniziano con essa.

### Cerca intorno {#search-around}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Cerca intorno](@site/static/img/search/search_around_berlin.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Ricerca preferiti iOS](@site/static/img/search/search_around_ios.webp)  

</TabItem>

</Tabs>

Quando il centro della mappa dista più di 50 m dalla tua posizione e la mappa non segue la tua posizione, la ricerca viene eseguita intorno al centro della mappa e il campo di ricerca mostra *Cerca a N km di distanza*. Accanto al chip di ordinamento compare un chip con l'area di ricerca. Su Android, compare quando il centro della mappa dista più di 70 km dalla tua posizione. Su iOS, compare ogni volta che la ricerca viene eseguita intorno al centro della mappa. Il chip mostra l'opzione selezionata. Toccalo e scegli una delle seguenti opzioni:
- **Centro della mappa** — Esegue la ricerca intorno al centro attuale della mappa. Questa opzione è selezionata per impostazione predefinita. Su iOS, l'opzione mostra la distanza dal centro della mappa alla tua posizione.
- **La mia posizione** (*Android*) / **Vicino a me** (*iOS*) — Esegue la ricerca intorno alla posizione attuale.
- **Nome del luogo** — Esegue la ricerca intorno a un luogo trovato con la [Ricerca spaziale](#spatial-search). Ad esempio, inserisci *Hotel Berlino*, poi tocca *Hotel vicino a Berlino* in cima ai risultati di ricerca. *Berlino* compare sul chip e vengono mostrati gli hotel intorno a Berlino. Questa opzione non è disponibile quando viene usato il motore di ricerca standard. 

### Cerca sulla mappa {#search-on-the-map}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ricerca PDI Android](@site/static/img/search/poi_overlay_android_new.png) ![Ricerca PDI Android](@site/static/img/search/poi_overlay_android_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

![Ricerca PDI iOS](@site/static/img/search/poi_overlay_ios_new.png) ![Ricerca PDI iOS](@site/static/img/search/poi_overlay_ios_new.webp)

</TabItem>

</Tabs>

OsmAnd consente di cercare i punti visualizzati su una mappa sullo schermo del dispositivo. Per fare ciò:

- Utilizzare [uno dei modi](#how-to-use) per accedere allo strumento di ricerca. Su iOS, la Ricerca si apre come pannello laterale ed è possibile spostare e ingrandire la mappa mentre è aperta.
- Iniziare a digitare il nome o l'indirizzo nella casella di ricerca.
- Il pulsante *Mostra sulla mappa* appare quando i risultati includono almeno una via, un PDI o un altro oggetto della mappa. È un pulsante di azione mobile (FAB) nella parte inferiore della schermata dei risultati di ricerca. Se i risultati contengono solo categorie, coordinate, Preferiti o suggerimenti di ricerca, il pulsante è nascosto.
- Toccare questo pulsante per andare alla mappa. I luoghi trovati vengono mostrati sulla mappa. Toccare un luogo per aprire il suo [menu contestuale](../map/map-context-menu.md).
- È possibile continuare a digitare la query nella parte superiore dello schermo.
- Per vedere i luoghi trovati come elenco, toccare il pulsante *Lista* nella barra degli strumenti di ricerca. L'elenco si apre in un pannello sopra la mappa.
- Su iOS, toccare l'icona *<Translate ios="true" ids="poi_filter_keep_on_map"/>* nella barra degli strumenti di ricerca per mantenere la categoria trovata sulla mappa come [livello PDI](../map/point-layers-on-map.md#points-of-interest-pois) dopo aver chiuso la ricerca. L'icona compare per le categorie di PDI e per i filtri personalizzati salvati che non sono ancora nel livello.

Quando si torna dalla mappa, si riapre la schermata di ricerca precedente.


### Cerca nelle vicinanze {#search-nearby}

![Ricerca Android](@site/static/img/search/search_all_near_location_andr_new.png)

È possibile utilizzare la ricerca nelle vicinanze di una posizione specifica. Per fare ciò, selezionare il punto richiesto [dall'elenco nel menu di ricerca](#full-text-search) o selezionarlo direttamente sulla mappa. Nel [menu contestuale della mappa](../map/map-context-menu.md#actions), selezionare *Azioni → Cerca nelle vicinanze*.


## Ricerca Indirizzo {#search-address}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ricerca Android](@site/static/img/search/search_address_2_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Ricerca iOS](@site/static/img/search/street_search_ios_2.webp)  

</TabItem>

</Tabs>

**Ricerca Indirizzo** utilizza i dati di OpenStreetMap. Questo tipo di ricerca consente di trovare la posizione e la direzione verso un indirizzo specifico da un elenco già ordinato. Per saperne di più, consultare l'articolo [Ricerca Indirizzo](./search-address.md).


## Ricerca Esplora {#search-explore}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ricerca Esplora](@site/static/img/search/explore_search_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Ricerca cronologia](@site/static/img/search/history_search_ios.webp)

</TabItem>

</Tabs>

La scheda **Esplora** nello strumento di Ricerca ti aiuta a scoprire rapidamente i luoghi vicini alla tua posizione attuale e ad accedere alla tua cronologia. Per ulteriori informazioni, consulta l'articolo [Ricerca Esplora](./search-history.md).


## Ricerca PDI {#search-poi}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ricerca PDI Android](@site/static/img/search/search_poi_categoties_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Ricerca PDI iOS](@site/static/img/search/poi_list_1_ios.webp)

</TabItem>

</Tabs>

La **Ricerca PDI** è un elenco, ordinato per categoria, con cui è possibile trovare facilmente luoghi e servizi vicino alla propria posizione attuale o a un'area selezionata sulla mappa.

- La [Ricerca PDI personalizzata](./search-poi.md#customize-poi-search) consente di combinare diverse categorie di PDI per semplificare e personalizzare la ricerca.  
Ad esempio, se è necessario trovare diversi tipi di servizi in una determinata area o in una determinata sezione di un percorso.

- OsmAnd fornisce una [Ricerca online](./search-poi.md#online-search) che funziona in tempo reale, offrendo un accesso rapido ai risultati della ricerca.  
È comoda da usare quando le mappe della regione non sono disponibili, ma è necessaria una connessione Internet costante e stabile.

- Leggere l'articolo [Ricerca PDI](./search-poi.md) per ulteriori informazioni.


## Ricerca Coordinate {#search-coordinates}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ricerca Coordinate Android](@site/static/img/search/coordinates_search_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Ricerca Coordinate iOS](@site/static/img/search/coordinates_search_ios.png)

</TabItem>

</Tabs>

La ricerca per coordinate fornisce una posizione precisa. È possibile inserire coordinate precise ottenute, ad esempio, da altre fonti come una mappa, un dispositivo GPS o servizi online, il che è particolarmente utile quando si tratta di luoghi che non hanno un indirizzo esatto. Per ulteriori informazioni, consultare l'articolo [Ricerca Coordinate](./search-coordinates.md).


## Articoli correlati {#related-articles}

- [Ricerca Indirizzo](./search-address.md)
- [Ricerca Esplora](./search-history.md)
- [Ricerca PDI](./search-poi.md)
- [Ricerca Coordinate](./search-coordinates.md)
- [Luoghi Popolari](../map/popular_places.md)