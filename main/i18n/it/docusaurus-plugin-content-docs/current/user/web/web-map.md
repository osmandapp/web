---
source-hash: 08b7dc41984ceb8233706355b4691209c15d17a0430de1562a11cb1adcc40045
sidebar_position: 3
sidebar_label: Mappa
title: Mappa Globale sul Sito Web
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


## Panoramica {#overview}

La mappa web di OsmAnd è una mappa globale basata sui dati di [OpenStreetMap (OSM)](https://www.openstreetmap.org/). Permette agli utenti di visualizzare i propri dati, come tracce e preferiti, creare percorsi di navigazione per qualsiasi profilo e accedere a funzionalità aggiuntive come meteo, tracce GPX pubbliche, POI e immagini di Wikimedia. Esplora e personalizza la tua esperienza con i dati direttamente nel tuo browser.

![OsmAnd Web, panoramica](@site/static/img/web/web_map_all.png)


## Menu Contestuale della Mappa {#map-context-menu}

Per aprirlo, fare clic con il pulsante destro del mouse in un punto qualsiasi della mappa. Questo menu include le seguenti azioni:

<!--
- **Where am I** – Quickly find your current location on the map. This feature displays the nearest addresses to the selected point on the map.
-->

- **Apri meteo** – Accedi al [menu Meteo](../web/web-weather.md) per visualizzare i dettagli meteorologici.
- **Crea nuovo percorso** – Apre lo strumento [*Pianifica un percorso*](../web/web-navigation.md) con la posizione selezionata come punto di partenza o di destinazione.
- **Aggiungi Preferito** – Consente di creare e salvare un [preferito](../web/web-favorites.md#favorites-actions) in qualsiasi punto della mappa per un facile accesso.
- **Indicazioni da** – Imposta il punto selezionato come [luogo di partenza](../web/web-navigation.md#start-a-route) per la navigazione.
- **Indicazioni verso** – Imposta il punto selezionato come [destinazione per la navigazione](../web/web-navigation.md#start-a-route).
- **Copia coordinate** – Copia le coordinate del punto selezionato per uso esterno.
- **Mostra regioni** – Visualizza le regioni associate alla posizione selezionata.

<!--
- **Add pin** – Places a pin to mark a location on the map. ([Example](https://osmand.net/map/?pin=37.546483,-77.446446#15/37.5458/-77.4470))

![Map Context menu](@site/static/img/web/map_context_menu.png)

Add pin option will be added back once it becomes available again.
-->

![Menu contestuale della mappa](@site/static/img/web/map_context_menu_2_new.png)


## Oggetto Selezionato {#selected-object}

Quando un oggetto sulla mappa (come un POI, un preferito o un punto di navigazione) viene selezionato, viene evidenziato con un pin più grande. Solo un oggetto può essere selezionato alla volta.

Se l'oggetto selezionato è già visibile sullo schermo, la mappa non si sposta. Se si trova al di fuori della vista corrente, la mappa si centra su di esso senza modificare il livello di zoom.

Il marker selezionato rimane visibile durante lo zoom della mappa.

I marker vicini potrebbero essere nascosti per rendere l'oggetto selezionato più facile da vedere.

Quando il tipo di mappa [OsmAnd vettoriale (interattiva)](#map-type) è abilitato, è possibile selezionare gli oggetti direttamente sulla mappa, inclusi PDI, edifici, numeri civici e fermate del trasporto pubblico. Quando si passa il cursore su un oggetto selezionabile, il puntatore diventa una mano che indica. Gli oggetti senza nome o icona, come strade e sentieri senza nome, non possono essere selezionati.

Selezionando un oggetto si apre il suo pannello di dettagli:

- **PDI** — il pannello mostra le stesse informazioni e azioni rapide dei risultati della [Ricerca](web-search.md) e della [sovrapposizione PDI](#poi-overlay).
- **Oggetto senza dati PDI** — ad esempio un edificio o un numero civico. Il pannello mostra il tipo di oggetto, l'indirizzo e le coordinate.
- **Fermata del trasporto pubblico** — il pannello può includere anche la sezione Percorsi con il filtro del tipo di trasporto, come descritto in [Fermate trasporti](#transport-stops).

Se nel punto selezionato si trovano più oggetti, il pannello li mostra uno alla volta. Usa le frecce accanto al pulsante di chiusura per passare dall'uno all'altro. La freccia indietro appare a partire dal secondo oggetto e la freccia avanti è inattiva sull'ultimo.

![Oggetto selezionato](@site/static/img/web/selected_object_favorite.png) ![Oggetto selezionato](@site/static/img/web/several_objects.webp)



## Menu Configura la mappa {#configure-map-menu}

Il menu Configura la mappa consente di gestire le impostazioni di visualizzazione dei dati della mappa, come i livelli POI, i Preferiti, le tracce, le curve di livello, il terreno e il tipo di mappa. Questo menu è disponibile dopo aver effettuato l'accesso al proprio account OsmAnd. Per aprirlo, fare clic sul pulsante nell'**angolo in alto a sinistra** o accedervi tramite il **Menu**.

- [PDI…](#poi-overlay). Consente di scegliere e mostrare le categorie di POI necessarie sulla mappa.
- [Preferiti](#favorites). Attiva o disattiva la visualizzazione dei preferiti sulla mappa.
- [Tracce](#tracks). Contiene le tracce GPX visibili sulla mappa.
- [Fermate trasporti](#transport-stops). Attiva o disattiva la visualizzazione delle fermate di trasporto pubblico sulla mappa. 
- [Curve di livello](#contour-lines). Attiva o disattiva la visualizzazione delle curve di livello sulla mappa.
- [Terreno](#terrain). Abilita o disabilita la combinazione di colori del terreno sulla mappa.
- [OsmAnd vettoriale (interattiva) / OsmAnd raster (tile)](#map-type). Mostra il tipo di mappa attualmente in uso e consente di passare dalla mappa vettoriale a quella raster.

![Menu Configura la mappa](@site/static/img/web/configure_map_web_new_2.webp)


### Sovrapposizione POI {#poi-overlay}

La funzionalità di sovrapposizione POI consente di visualizzare i Punti di Interesse (POI) sulla mappa per categorie selezionate. Questo è utile quando si desidera sfogliare i luoghi direttamente sulla mappa.

Per aprire la sovrapposizione: *Menu Configura la mappa → PDI…* L'elenco della sovrapposizione contiene 18 categorie. È possibile abilitare una categoria o abilitare più categorie in qualsiasi combinazione. Quando almeno una categoria è abilitata, la sovrapposizione fornisce un'azione **Deseleziona tutto** per cancellare la selezione in una volta sola.

**Nota:** Se stai cercando un luogo specifico, puoi anche utilizzare la [**sezione Cerca**](web-search.md) sulla mappa.

Una volta visualizzati i POI, la selezione di un marker POI sulla mappa apre il suo pannello di dettagli che mostra le informazioni disponibili per quell'oggetto. A seconda del POI, può includere: nome del luogo e tipo, indirizzo, campi di contatto, identificatori correlati a OSM e coordinate, link di riferimento (Wikipedia, Wikidata), quando presenti. 

Per i POI che hanno foto online, il pannello di dettagli mostra un blocco Fotografie online con miniature. Mostra tutto apre una vista galleria con l'elenco completo delle foto. Nel visualizzatore di foto, OsmAnd Web visualizza i metadati delle foto quando disponibili, inclusi: data, autore, licenza e descrizione.

Nel pannello di dettagli POI, sono disponibili azioni rapide dai pulsanti di azione:
- *Aggiungi preferito* — salva il POI nei tuoi Preferiti.
- *Condividi* — genera un link condivisibile che apre il POI direttamente in OsmAnd Web. Il link include il nome del POI, il tipo e le coordinate (pin).
- *Indicazioni da* — imposta il POI selezionato come punto di partenza e apre il pannello Percorso in modo da poter scegliere una destinazione e un profilo.
- *Navigazione* — imposta il POI selezionato come punto di destinazione per la navigazione.

![Menu PDI](@site/static/img/web/poi_categories.png) ![Menu PDI](@site/static/img/web/poi_photo_new.png)


### Preferiti {#favorites}

Con un solo clic, è possibile attivare o disattivare i preferiti sulla mappa. Tuttavia, verranno visualizzati solo i preferiti con l'opzione [**Mostra sulla mappa abilitata**](../web/web-favorites.md#manage-favorites).


### Tracce {#tracks}

Questa sezione contiene un elenco delle tue [**tracce GPX visibili sulla mappa**](../web/web-tracks.md#visible-on-the-map) e delle tracce **Visibili di recente**.

- È possibile attivare o disattivare le tracce direttamente.  
- Attivare o disattivare le tracce dall'elenco **Visibili di recente**.  

Ogni traccia ha un menu (⋮) con i seguenti comandi:

- **Nascondi percorso**: Nasconde la traccia attualmente visibile dalla mappa.  
- **Rendi il percorso visibile**: Visualizza una traccia dall'elenco Visibili di recente sulla mappa.  
- **Aspetto**: Apre il pannello Aspetto per una traccia di OsmAnd Cloud. Sotto questa voce, il menu mostra i colori usati di recente. Fai clic su un colore per applicarlo alla traccia.
- **Rinomina**: Consente di rinominare la traccia per una più facile identificazione.  
- **Duplica**: Crea una copia della traccia.
- **Condividi**: Apre la schermata di condivisione (stessa come per [Preferiti](../web/web-favorites.md#share)).
- **Scarica**: Salva la traccia sul dispositivo locale.  
- **Elimina**: Rimuove permanentemente la traccia dall'elenco.

Quando apri una traccia, viene visualizzato un pannello con una barra di azioni superiore. La barra mostra il nome della traccia e fornisce accesso rapido alle azioni. Oltre ai comandi del menu a tre punti, la barra superiore include **Modifica** e **Aspetto**. Per le tracce di OsmAnd Cloud, Aspetto apre un pannello in cui puoi cambiare il colore e la larghezza della traccia (*Sottile*, *Medio*, *Spesso* o *Personalizzato* da 1 a 24) e attivare o disattivare *Frecce di direzione* e *Icone di partenza e arrivo*. La mappa mostra un'anteprima delle modifiche. Fai clic su **Applica** per salvarle. **Reimposta predefiniti** ripristina i valori dal file GPX; fai clic su **Applica** per salvarli.

Il pannello della traccia include le seguenti schede:

- Panoramica — mostra le informazioni generali sulla traccia.
- Traccia — attualmente non implementata.
- Punti — mostra i waypoint e i punti di rotta raggruppati per tipo.

![Menu Configura la mappa, Tracce](@site/static/img/web/configure_map_track_new.webp) ![Menu Configura la mappa, Tracce](@site/static/img/web/configure_map_track_2_new.webp)

### Fermate trasporti {#transport-stops}

L'opzione **Fermate trasporti** consente di visualizzare le fermate di trasporto pubblico direttamente sulla mappa. Quando abilitata, i marker delle fermate appaiono sulla mappa, rappresentando le posizione in cui si fermano le rotte di trasporto pubblico. Selezionando una fermata di trasporto si apre un pannello contestuale con informazioni su quella fermata e le rotte di trasporto che vi passano. Il pannello della fermata contiene diverse sezioni.

**1. Informazioni sulla fermata**

La sezione superiore mostra informazioni di base sulla fermata selezionata, inclusi nome e posizione. I pulsanti di azione rapida consentono di: *Aggiungere la fermata ai Preferiti, Condividere un link alla fermata, Iniziare la navigazione dalla fermata, Impostare la fermata come destinazione*.

**2. Percorsi**

La sezione Percorsi elenca tutte le rotte di trasporto pubblico che passano attraverso la fermata selezionata. Ogni elemento mostra: il tipo di trasporto, il numero della rotta e il nome della rotta.

Selezionando una rotta si apre un pannello di dettagli della rotta che mostra informazioni aggiuntive su quella rotta, inclusi il numero di fermate e l'intervallo medio tra i veicoli (quando disponibile).

Il pannello di dettagli della rotta mostra anche l'elenco completo delle fermate lungo la rotta. La fermata attualmente selezionata è evidenziata e puoi selezionarne un'altra per visualizzarne la posizione sulla mappa. Le fermate prima della fermata selezionata potrebbero essere collassate in un singolo elemento (ad esempio “15 fermate prima”).

I pulsanti di navigazione consentono di spostarsi tra le fermate lungo la rotta utilizzando i controlli *Precedente* e *Successivo*. Quando una fermata è selezionata, la sua posizione è evidenziata sulla mappa. La rotta selezionata e le sue fermate sono anche visualizzate sulla mappa per aiutare a visualizzare la direzione della rotta.

**3. Filtro per tipo di trasporto**

Un filtro per tipo di trasporto consente di filtrare le rotte mostrate nell'elenco. Per impostazione predefinita, il filtro è impostato su *Tutti* e mostra tutte le rotte disponibili. Puoi selezionare un tipo di trasporto specifico (ad esempio Autobus, Tram o Metropolitana) per mostrare solo le rotte di quel tipo. Il filtro si resetta su *Tutti* ogni volta che il pannello della fermata viene aperto.

**4. Percorsi vicini**

La sezione Percorsi vicini potrebbe mostrare rotte aggiuntive situate vicino alla fermata selezionata. Questo ti aiuta a scoprire rapidamente opzioni di trasporto alternative nell'area circostante.

![Fermate trasporti](@site/static/img/web/configure_map_transport_stops.png)

### Curve di livello {#contour-lines}

Le **Curve di livello** mostrano la forma del terreno e la sua elevazione. Si tratta di una funzione a pagamento, disponibile con [Maps+ o OsmAnd Pro](https://osmand.net/docs/user/purchases/).

Per visualizzarle, attiva l'interruttore **Curve di livello** nel menu Configura la mappa. L'interruttore è disattivato per impostazione predefinita.

Le curve di livello sono disponibili sulla mappa [OsmAnd vettoriale (interattiva)](#map-type). Se è selezionata la mappa raster, la voce mostra il suggerimento *Disponibile con le mappe vettoriali*. Fai clic su di esso per cambiare il tipo di mappa in vettoriale, quindi attiva l'interruttore.

Il livello di dettaglio dipende dallo zoom della mappa, indicato nell'URL della pagina dopo `#`:

- **Zoom 13** — le curve di livello compaiono sulla mappa.
- **Zoom 14** — compaiono le etichette di elevazione, a partire da intervalli di 20 m o 200 ft.
- **Zoom 15 e superiore** — compaiono etichette più dettagliate, a partire da intervalli di 10 m o 40 ft.

L'elevazione è mostrata in piedi se l'opzione [Unità di misura di lunghezza](#units) selezionata usa i piedi, e in metri per tutte le altre opzioni.

![Menu Configura la mappa, Curve di livello](@site/static/img/web/configure_map_contour_lines.webp)

### Terreno {#terrain}

La sezione **Terreno** è una funzione a pagamento, disponibile con [Maps+ o OsmAnd Pro](https://osmand.net/docs/user/purchases/). Per utilizzare questa funzione, è necessario prima accedere al proprio account OsmAnd.

In questa sezione è possibile:

- Scegliere una **combinazione di colori** per il terreno:
  - **Ombreggiatura rilievi**
  - **Pendenza**
  - **Altezza**
- Regolare la visibilità del livello di terreno selezionato da **0% a 100%**.

![Menu Configura la mappa, Terreno](@site/static/img/web/configure_map_terrain.png)

### Tipo di mappa {#map-type}

Seleziona la voce del tipo di mappa nel menu Configura la mappa per scegliere una delle seguenti opzioni:

- **OsmAnd vettoriale (interattiva)** — il tipo di mappa predefinito. Mostra dati cartografici dettagliati in uno stile simile all'app OsmAnd. Con questo tipo di mappa è possibile [selezionare gli oggetti direttamente sulla mappa](#selected-object).
- **OsmAnd raster (tile)** — la mappa visualizzata come immagini già pronte. Con questo tipo di mappa è possibile selezionare solo i marker visualizzati sulla mappa, come i risultati della [Ricerca](web-search.md), i marker della [sovrapposizione PDI](#poi-overlay), i [Preferiti](#favorites) e le [fermate di trasporto](#transport-stops).

Il tipo di mappa selezionato viene salvato e applicato alla successiva apertura della mappa. **Reimposta predefiniti** nell'intestazione di Configura la mappa riporta la mappa su **OsmAnd vettoriale (interattiva)**.

Durante il caricamento della mappa vettoriale, sul pulsante Configura la mappa viene visualizzato un anello di avanzamento.

La mappa vettoriale richiede un browser con supporto WebGL. Se WebGL non è disponibile, la mappa passa automaticamente a **OsmAnd raster (tile)**.


## Impostazioni {#settings}

Nel Pianificatore Web, le *Impostazioni generali* (Lingua interfaccia, Unità di misura di lunghezza, Unità di misura della velocità) sono disponibili per tutti gli utenti, sia che tu sia connesso o meno. Una volta effettuato l'accesso con il tuo account OsmAnd, appare una sezione aggiuntiva OsmAnd Cloud nel pannello delle Impostazioni. Puoi leggere di OsmAnd Cloud [qui](./web-cloud.md).

### Lingua {#language}

Per cambiare la lingua dell'interfaccia:

*Vai a: Menu → ⚙ Impostazioni → Lingua interfaccia*

![Lingua di OsmAnd Web](@site/static/img/web/web_language.png)

### Unità {#units}

*Vai a: Menu → ⚙ Impostazioni → Unità di misura di lunghezza*  
*Vai a: Menu → ⚙ Impostazioni → Unità di misura della velocità*

Puoi scegliere quali unità utilizzare per visualizzare distanza, elevazione e velocità sulla mappa, nei dettagli del percorso e negli strumenti di misurazione. Questo ti aiuta a mantenere OsmAnd coerente con le tue abitudini usuali o gli standard regionali.

L'opzione **Unità di misura di lunghezza** definisce come vengono mostrate la distanza orizzontale e l'elevazione:
- Chilometri/metri.
- Miglia/piedi.
- Miglia/metri.
- Miglia/iarde.
- Miglia nautiche/metri.
- Miglia nautiche/piedi. 

Ad esempio, una distanza di 10 km verrà mostrata come circa 6,21 mi se scegli una delle opzioni Miglia/..., o come circa 5,40 nmi quando viene selezionata Miglia nautiche/....

L'opzione **Unità di misura della velocità** controlla come vengono visualizzate la velocità attuale e i limiti di velocità:
- Chilometri all'ora.
- Miglia all'ora.
- Metri al secondo.
- Minuti per miglio.
- Minuti per chilometro.
- Miglia nautiche all'ora (nodi). 

Ad esempio, una velocità di 90 km/h corrisponde a 25 m/s o circa 55,92 mph.

![Unità di OsmAnd Web](@site/static/img/web/web_units_len.png) ![Unità di OsmAnd Web](@site/static/img/web/web_units_spe.png)


<!--
## Map style {#map-style}

In this section of the menu, you can change the map style. You can read more about how to do this in the article [Vector Maps (Map Styles)](../map/vector-maps.md) for the OsmAnd app. The settings in the web version are no different.  
**Some examples:**

- Nautical map style

![OsmAnd Web Map Style](@site/static/img/web/web_map_style_nautical.png)

- Topo map style

![OsmAnd Web Favorites add](@site/static/img/web/web_map_style_topo.png)
-->


## Schemi URL {#url-schemes}

Per un facile utilizzo del servizio web (e dell'applicazione) di OsmAnd, è possibile usufruire di link diretti. Si tratta di URL speciali che consentono di trasferire dati di localizzazione e includono dettagli su segnaposto, tracce, meteo e altro ancora.

Questi URL possono essere copiati e condivisi utilizzando qualsiasi mezzo supportato dal tuo dispositivo e sono compatibili con entrambe le versioni Android e iOS di OsmAnd.

1. **URL con un segnaposto sulla mappa:**

  https://osmand.net/map/?pin=52.491143,7.116394#9/52.3924/6.3116

  ![OsmAnd Web, URL](@site/static/img/plan-route/web_url_pin.png)

  La mappa si apre centrata sul segnaposto. Il livello di zoom viene preso dalla parte dell'URL dopo `#`. Se l'URL non contiene questa parte, la mappa si apre al livello di zoom 9. Questo vale anche per i link creati con il pulsante *Condividi* nel [Menu contestuale PDI](../web/web-search.md#poi-actions).

2. **URL senza segnaposto sulla mappa:**

  https://osmand.net/map/#9/52.3924/6.3116

  ![OsmAnd Web, URL](@site/static/img/plan-route/web_url_without.png)

3. **URL con navigazione:** `osmand.net/map/navigate`

  https://osmand.net/map/navigate/?start=52.236210,5.119629&finish=52.412472,4.855957&type=osmand&profile=car&pin=52.491143,7.116394#9/52.3873/5.2570

  ![OsmAnd Web, URL](@site/static/img/plan-route/web_url_track.png)

A seconda dei parametri specificati, le stringhe URL possono contenere:

- **latitude**: valore della latitudine come numero.  
- **longitude**: valore della longitudine come numero.  
- **start-finish**: coordinate per la navigazione.  
- **profile**: profilo di navigazione (es. auto, bici).  
- **zoom**: livello di zoom.

4. **Meteo**&nbsp; – &nbsp;`osmand.net/map/weather`

***Ad esempio***, è possibile accedere direttamente alla pagina del meteo con le coordinate specificate:  
    [`https://osmand.net/map/weather/#9/52.2394/21.0362`](https://osmand.net/map/weather/#9/52.2394/21.0362)

5. **Account**&nbsp; – &nbsp;`osmand.net/map/account`

6. **Configura la mappa**&nbsp; – &nbsp;`osmand.net/map/configure/`

7. **Tracce**&nbsp; – &nbsp;`osmand.net/map/mydata/tracks`

8. **Preferiti**&nbsp; – &nbsp;`osmand.net/map/mydata/favorites`

9. **Impostazioni**&nbsp; – &nbsp;`osmand.net/map/settings`

10. **Pianifica un Percorso**&nbsp; - &nbsp;`osmand.net/map/plan`

11. Link diretto alla pagina [**Esplora**](https://osmand.net/docs/user/web/web-search#explore) attuale&nbsp; - &nbsp;`osmand.net/map/search`

12. **Dettagli PDI**&nbsp; – &nbsp;`osmand.net/map/poi/`

13. **Oggetto della mappa senza dati PDI** (ad esempio un edificio)&nbsp; – &nbsp;`osmand.net/map/obj/`


## Articoli Correlati {#related-articles}

- [Menu Contestuale della Mappa](../map/map-context-menu.md)
- [Account OsmAnd](./web-cloud.md)
- [Tracce](./web-tracks.md)
- [Preferiti](./web-favorites.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)
