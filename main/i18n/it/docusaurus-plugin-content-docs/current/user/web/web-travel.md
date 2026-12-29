---
source-hash: 26e431e3610f66aa4ec61a74e1ce1e920f6146542cfa39555d64c8a1855707c1
sidebar_position: 11
sidebar_label: Viaggi
title: Viaggi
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


## Panoramica {#overview}

La sezione Viaggi del Pianificatore Web mostra una heatmap delle tracce GPS pubbliche caricate su OpenStreetMap e ti permette di aprire ogni traccia che la compone. Più la linea è luminosa, più tracce passano in quel luogo. Puoi filtrare le tracce per attività e data di caricamento, trovare le tracce che passano per qualsiasi punto della mappa, visualizzarne i dettagli e scaricarle come file GPX.

Viaggi è gratuito e funziona senza un account OsmAnd. L'accesso è necessario solo per salvare una traccia su OsmAnd Cloud o per segnalare un errore in una traccia.

![Heatmap di Viaggi](@site/static/img/web/travel_heatmap.webp)


## Come aprirlo {#how-to-open}

Apri *Menu → Viaggi* su [osmand.net/map](https://osmand.net/map/), oppure vai direttamente a [osmand.net/map/travel](https://osmand.net/map/travel/).

L'indirizzo della pagina conserva le attività selezionate, l'intervallo di date, i filtri, la traccia aperta e la posizione della mappa, così puoi condividere un link alla stessa vista.


## Attività e data {#activity-and-date}

- **Attività** — le attività le cui tracce sono mostrate sulla heatmap. *Tutte le attività*, *A piedi + bici* e *Senza motore* selezionano con un clic gli insiemi più comuni. Sotto si trovano i gruppi di attività: *Guida*, *Moto*, *A piedi*, *Sport invernali*, *Ciclismo*, *Sport aerei*, *Sport acquatici* e *Altro*. Espandi un gruppo per selezionare singole attività, ad esempio *Mountain bike* in *Ciclismo*. I gruppi e le attività senza tracce nella vista corrente della mappa sono in grigio.
- **Data** — due cursori impostano l'intervallo di mesi in cui le tracce sono state caricate su OpenStreetMap. La heatmap si aggiorna mentre trascini un cursore.

Quando apri Viaggi, vengono mostrate tutte le attività per l'intero periodo. Il pulsante **Reimposta predefiniti** nella parte superiore del pannello seleziona *A piedi + bici* per gli ultimi 10 anni.

![Elenco delle attività in Viaggi](@site/static/img/web/travel_activity.webp)

### Tracce in questa vista della mappa {#tracks-in-this-map-view}

Sotto i filtri, il pannello mostra quante tracce si trovano nella vista corrente della mappa, ad esempio **3 245 percorsi su 5 522 qui**. Il primo numero conta le tracce delle attività selezionate nell'intervallo di date selezionato. Il secondo conta le tracce delle stesse attività per tutte le date. La riga sottostante elenca i gruppi di attività più numerosi, ad esempio *Guida 2 298 · Ciclismo 471*, e *+3 altre* indica quanti altri gruppi hanno tracce nella vista.

Fai clic su questo blocco per aprire *Percorsi in questa vista della mappa*: ogni gruppo di attività presente nella vista con una barra e il numero di tracce. Seleziona o deseleziona un gruppo qui per modificare il filtro delle attività, oppure espandilo per vedere le singole attività.

![Tracce in questa vista della mappa](@site/static/img/web/travel_tracks_in_view.webp)


## Aspetto {#appearance}

Il pulsante **Aspetto** (icona della tavolozza) nella parte superiore del pannello apre le impostazioni della heatmap. Vengono salvate nel tuo browser e il pulsante di ripristino nel pannello Aspetto le riporta ai valori predefiniti.

- **Algoritmo** — *Morbido* disegna linee sfumate, *Linee sottili nitide (zoom basso)* mantiene le linee nitide quando la mappa è rimpicciolita, *Celle grezze* mostra la griglia di celle della mappa da cui è costruita la heatmap.
- **Colori** — la tavolozza di colori della heatmap: *Turbo* (predefinita), *Vivace (mappa chiara)*, *Caldo (mappa scura)* e *Blu (mappa scura)*.
- **Scala** — *Equalizzata* distribuisce i colori in modo uniforme tra le tracce nella vista, così i luoghi con 1, 2 e 3 tracce hanno colori diversi. *Logaritmica* utilizza una scala logaritmica.
- **Mappa grigia** — mostra una mappa di base grigia sotto la heatmap.
- **Larghezza** e **Bagliore** — la larghezza e il bagliore delle linee. Non disponibili per *Celle grezze*.
- **Opacità** — l'opacità della heatmap.
- **Min. percorsi per cella** — il numero minimo di tracce necessario per disegnare un luogo sulla heatmap. Con *1* viene mostrata ogni traccia. Valori più alti lasciano solo i percorsi utilizzati da molte persone.

![Aspetto in Viaggi](@site/static/img/web/travel_appearance.webp)


## Trovare tracce sulla mappa {#find-tracks-on-the-map}

Fai clic in un punto qualsiasi della mappa per vedere le tracce che passano di lì. In quel punto appare un cerchio di ricerca e il pannello elenca le tracce che lo attraversano, ad esempio *16 percorsi (raggio 443 m)*. Le tracce trovate sono disegnate sulla mappa con i colori delle rispettive attività.

- **Spostare il cerchio** — trascinalo sulla mappa.
- **Cambiare il raggio** — trascina la maniglia sul bordo del cerchio. Un suggerimento mostra il raggio, da 10 m a 50 km. Quando rilasci la maniglia, l'elenco viene aggiornato.
- **Rimuovere il punto** — fai clic su **✕** nell'intestazione dell'elenco.

Ogni traccia nell'elenco mostra il nome, la distanza, la velocità media, il numero di punti, l'attività, la data di caricamento su OpenStreetMap e un link al suo ID OSM. Il pulsante di ordinamento nell'intestazione dell'elenco ordina le tracce per nome, distanza, data o durata. Per impostazione predefinita, le tracce più recenti sono mostrate per prime.

Se troppe tracce attraversano il cerchio, il pannello ti chiede di ingrandire la mappa e fare di nuovo clic, oppure di selezionare meno attività o mesi. Con un raggio ampio, vengono elencate solo le tracce più vicine.

![Cerchio di ricerca ed elenco delle tracce in Viaggi](@site/static/img/web/travel_search.webp)

### Filtri {#filters}

**Nota:** Il pulsante **Filtri** (icona a ingranaggio) diventa disponibile dopo aver fatto clic su un punto della mappa. Un pallino sul pulsante indica che alcuni filtri sono diversi da quelli predefiniti.

I filtri si applicano alle tracce trovate intorno al punto:

- **Raggio** — *Automatico (in base allo zoom)* oppure un raggio fisso da 100 m a 50 km.
- **Filtri per tag** — mostra solo le tracce con i tag che inserisci. *Corrisponde a qualsiasi tag* mantiene le tracce con almeno uno dei tag, *Contiene tutti i tag* mantiene le tracce che li hanno tutti.
- **Filtri avanzati** — intervalli per *Distanza*, *Distanza max tra i punti*, *Velocità*, *Velocità massima*, *Tempo totale* e *Waypoint*. I limiti dei cursori seguono le tracce trovate intorno al punto.
- **Mostra le icone di partenza e arrivo** — segna sulla mappa la partenza e l'arrivo delle tracce trovate.

Il pulsante di ripristino nel pannello Filtri riporta i filtri ai valori predefiniti.

![Filtri in Viaggi](@site/static/img/web/travel_filters.webp)


## Dettagli della traccia {#track-details}

Seleziona una traccia nell'elenco per aprirla. La traccia viene mostrata sulla mappa e il pannello visualizza le sue informazioni nelle schede *Panoramica* e *Punti*:

- Punti, distanza, tempo, velocità (min/media/max), tempo in movimento, salita/discesa ed elevazione (min/media/max).
- Un grafico di elevazione, velocità e pendenza.
- Descrizione, attività, ID OSM (un link alla traccia su OpenStreetMap) e data in cui è stata aggiunta.

Pulsanti nella parte superiore della scheda della traccia:

- **Scarica** — scarica il file GPX originale.
- **Salva su Cloud** — salva la traccia nel tuo [OsmAnd Cloud](../personal/osmand-cloud.md). Disponibile dopo l'accesso.

![Dettagli della traccia in Viaggi](@site/static/img/web/travel_track_details.webp)


## Segnalare un errore {#report-a-mistake}

**Nota:** Per inviare una segnalazione, accedi al tuo account OsmAnd. Le segnalazioni degli altri utenti sono visibili anche senza accedere.

In fondo alla scheda della traccia, la sezione **Hai notato un errore?** mostra le segnalazioni già inviate per questa traccia. Per aggiungere la tua:

1. In **Cosa non va?**, scegli *Il percorso è corretto*, *Attività sbagliata*, *Registrazione GPS scadente*, *La linea si discosta dal percorso reale*, *Disegnato o pianificato, non registrato* o *Non è un percorso reale*.
2. Facoltativamente, scegli l'**Attività effettiva** e aggiungi un **Commento**.
3. Fai clic su **Aggiungi**.

Dopo l'invio, puoi modificare la tua segnalazione con **Aggiorna** o rimuoverla con **Elimina la mia segnalazione**. Le segnalazioni aiutano a migliorare l'assegnazione delle tracce alle attività.

![Segnalare un errore in Viaggi](@site/static/img/web/travel_feedback.webp)


## Fonti delle tracce {#track-sources}

Viaggi mostra solo tracce GPS pubbliche di OpenStreetMap. Le tracce registrate in OsmAnd non vengono aggiunte automaticamente. Per aggiungere la tua traccia, caricala su OpenStreetMap dall'app ([Caricare una traccia GPS](../plugins/osm-editing.md#upload-gps-track)). Il pannello contiene anche i link alla pagina delle tracce GPS di OpenStreetMap e a queste istruzioni (*Tracce GPS da OpenStreetMap · Come caricarle*).


## Articoli correlati {#related-articles}

- [Introduzione al Pianificatore Web](./web-overview.md)
- [Tracce](./web-tracks.md)
- [Modifica di OpenStreetMap](../plugins/osm-editing.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)