---
source-hash: 262c9b3c37c9ae20469d501e59f631d954932ce86abb6ee05d9ff3fad6b73d1e
sidebar_position: 9
sidebar_label:  Pianifica percorso
title: Pianifica percorso sul Sito Web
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


## Panoramica {#overview}

Il Pianificatore di Itinerari Web di OsmAnd ti permette di creare itinerari di navigazione, pianificare tracce e gestire file locali direttamente dal tuo browser. Questo strumento web è utile per creare itinerari di viaggio dettagliati che puoi sincronizzare con la tua app o condividere con altri.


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


## Crea Nuovo Itinerario {#create-new-route}

Esistono due modi per iniziare un nuovo itinerario in Pianifica percorso. La prima opzione è direttamente dalla mappa: fai clic con il pulsante destro del mouse in qualsiasi punto della mappa e seleziona **Crea un nuovo percorso**. La seconda opzione è dal pannello sinistro: fai clic sul pulsante **Crea traccia**.

Una volta creato l'itinerario, aggiungi punti direttamente sulla mappa. Ogni clic posiziona il punto successivo e il pianificatore costruisce l'itinerario tra i punti.

![Crea nuovo percorso in OsmAnd Web](@site/static/img/web/create_new_route_1.png)

### Importa Traccia {#import-track}

Se hai già un file di traccia, puoi importarlo in Pianifica percorso e continuare a lavorare con esso nel Pianificatore Web. Fai clic sul pulsante **Importa una traccia** e seleziona un file GPX dal tuo computer. Dopo il caricamento, la traccia appare nella tua lista locale e si apre nel pianificatore, in modo da poterla rivedere sulla mappa e procedere con la modifica e la gestione nei pannelli della traccia.

### File Locali {#local-files}

Tutti gli itinerari e le tracce che crei o importi in Pianifica percorso vengono aggiunti alla lista Locale nel pannello sinistro. Questo rende più facile mantenere più file GPX in un unico posto e passare da uno all'altro durante la pianificazione.

Ogni elemento nella lista ha un interruttore che ti permette di mostrare o nascondere rapidamente la traccia sulla mappa. Seleziona una traccia dalla lista per aprirla nel pianificatore e continuare a lavorare con essa. 

![Crea nuovo percorso in OsmAnd Web](@site/static/img/web/local_files.png)


## Gestisci Traccia {#manage-track}

Quando crei o importi un itinerario in Pianifica percorso, si apre un pannello verticale della traccia. Questo pannello ti permette di cambiare il profilo di instradamento e gestire l'itinerario.

Fai clic sul controllo del profilo per aprire la finestra di dialogo **Cambia profilo**. Seleziona il profilo richiesto (ad esempio, Auto, Bicicletta o Pedone), quindi scegli come applicarlo: *Segmenti successivi* applica il profilo solo alle nuove parti aggiunte da questo punto in poi, mentre *Tutti i segmenti* ricalcola l'intero itinerario utilizzando il profilo selezionato.

Dal pannello della traccia puoi anche **Eliminare** la traccia dalla tua lista locale. Usa **Annulla** per annullare l'ultima modifica alla traccia, ad esempio l'aggiunta di punti, la cancellazione di punti o waypoint, il taglio o la divisione, e **Ripristina** per ripeterla. Il pannello Panoramica mostra i valori del passaggio precedente. Dopo *Annulla* o *Ripristina*, usa di nuovo *Elevazione (Satellite) → ricalcola* per aggiornare i dati di elevazione satellitari.

Nel [pannello Panoramica](#overview-panel), puoi **Salva su Cloud** per mantenere l'itinerario per un uso successivo e **Scarica** come file GPX.

![Gestisci traccia in OsmAnd Web](@site/static/img/web/manage_track_2_new.png) ![Gestisci traccia in OsmAnd Web](@site/static/img/web/change_profile.png)


### Modificare i punti traccia {#edit-track-points}

Per modificare un singolo punto, fai clic con il pulsante destro del mouse su di esso sulla mappa. Il menu mostra solo le azioni disponibili per quel punto:

- **Elimina punto** — rimuove il punto dalla traccia.
- **Taglia prima / Taglia dopo** — rimuove tutti i punti prima o dopo il punto selezionato.
- **Spezza / Spezza dopo** — divide la traccia in parti separate nel punto selezionato. Il collegamento tra le parti viene rimosso.
- **Unisci prima / Unisci dopo** — ricollega le parti divise. Disponibile alle estremità delle parti divise.
- **Profilo prima / Profilo dopo** — apre la finestra di dialogo *Cambia profilo* per i segmenti prima o dopo il punto. *Segmento precedente* o *Segmento successivo* cambia solo il segmento più vicino, mentre *Tutti i segmenti precedenti* o *Tutti i segmenti successivi* cambia tutti i segmenti su quel lato del punto.

Quando aggiungi un punto con un profilo di instradamento a una traccia registrata importata, appare la finestra di dialogo *Aggiungi segmento con instradamento*. Dopo la conferma, i punti registrati diventano un unico segmento e la sua geometria non può essere modificata. *Spezza* e *Profilo prima / Profilo dopo* non sono disponibili per questo segmento.

![Modifica dei punti traccia in OsmAnd Web](@site/static/img/web/edit_track_points.webp)


## Pannelli Dettagli Traccia {#track-details-panels}

Il menu della traccia locale include tre pannelli: **Panoramica**, **Traccia** e **Punti**. Usali per visualizzare le informazioni sulla traccia e gestire i punti dell'itinerario e i waypoint.

### Pannello Panoramica {#overview-panel}

Il pannello Panoramica riassume la traccia selezionata e mostra i dati chiave sull'itinerario e sull'elevazione. Include una panoramica rapida delle statistiche dell'itinerario, più grafici e analisi aggiuntive della traccia basate sui dati della mappa disponibili.

La sezione di riepilogo mostra:

- Punti — il numero di punti dell'itinerario utilizzati per costruire l'itinerario.
- Distanza — la lunghezza totale dell'itinerario.
- Salita / discesa — ascesa totale e discesa totale lungo l'itinerario.
- Elevazione (min/media/max) — statistiche di elevazione per l'itinerario.
- Se i dati di elevazione sono mancanti o devono essere aggiornati, usa Elevazione (Satellite) → ricalcola per ricostruire l'elevazione utilizzando dati satellitari (quando disponibili).

Sotto il riepilogo, il pannello fornisce grafici:

- Elevazione — un profilo di elevazione dell'itinerario.
- Pendenza — un grafico della pendenza che mostra le variazioni di gradiente lungo la traccia.
- Velocità — un grafico della velocità lungo la traccia.

Puoi attivare o disattivare le seguenti opzioni:

- Mostra punti traccia — visualizza i punti traccia sulla mappa.
- Mostra waypoint — visualizza i waypoint sulla mappa.

Per dettagli aggiuntivi sulla traccia, apri le sezioni di analisi:

- Tipo di strada — suddivide la traccia in segmenti in base alla classificazione della strada.
- Superficie — mostra i tipi di superficie lungo l'itinerario basati sui dati OSM.
- Levigatezza — mostra la levigatezza dei segmenti basata sui tag OSM.

![Pannello informazioni di OsmAnd Web](@site/static/img/web/overview_panel.png) 

### Pannello Traccia {#track-panel}

Il pannello Traccia mostra l'elenco dei punti dell'itinerario utilizzati per costruire la traccia. Usalo per rivedere e modificare la struttura dell'itinerario: trascina i punti per riordinarli, rimuovi i punti usando l'icona di eliminazione o usa Cancella punti per rimuovere tutti i punti e ricominciare.

![Pannello traccia di OsmAnd Web](@site/static/img/web/track_panel_new.png)

### Pannello Punti {#points-panel}

Il pannello Punti viene utilizzato per visualizzare e gestire i waypoint per la traccia selezionata. I waypoint possono essere aggiunti dal menu contestuale della mappa — fai clic con il pulsante destro del mouse sulla mappa e scegli l'opzione per **Aggiungi waypoint**, quindi compila i dettagli del waypoint (come nome, icona e colore) e salvalo.

La modifica dei waypoint utilizza la stessa interfaccia di [Modifica preferiti](../web/web-favorites.md#edit-favorites). Puoi modificare le proprietà dei waypoint come nome, indirizzo, descrizione, icona, colore e forma utilizzando il pannello di modifica unificato. L'aspetto selezionato viene visualizzato in anteprima sia nel pannello di modifica che direttamente sulla mappa.

Nell'elenco dei Waypoint, puoi controllare se i waypoint sono mostrati sulla mappa e rimuovere waypoint individuali quando necessario. Per rimuovere tutti i waypoint dalla traccia in una volta, usa *Cancella tutti i waypoint*.

![Pannello Waypoint di OsmAnd Web](@site/static/img/web/points_panel_new.png)


## Articoli Correlati {#related-articles}

- [Pianifica un Itinerario](../plan-route/create-route.md)
- [Guide di Viaggio](../plan-route/travel-guides.md)
- [Navigazione](../web/web-navigation.md)