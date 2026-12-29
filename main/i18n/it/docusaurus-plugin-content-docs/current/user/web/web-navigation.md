---
source-hash: 6bb2edef8790f3e082f00346364007855bbd0c0ab79783fee69199064de06fae
sidebar_position: 8
sidebar_label:  Navigazione
title: Navigazione sul Web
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


## Panoramica {#overview}

Utilizza **Navigazione sul Web** per creare un percorso sulla mappa e visualizzare in anteprima la guida con indicazioni turn-by-turn. Calcola un percorso per la modalità di viaggio selezionata, mostra la distanza e il tempo previsti e ti permette di controllare le variazioni di altitudine e le curve imminenti. Puoi affinare il percorso nelle impostazioni di Navigazione (ad esempio, consentendo o evitando determinati tipi di strade o utilizzando parametri del veicolo) e utilizzare più punti di percorso quando necessario.


## Avvia un Percorso {#start-a-route}

Nello stato vuoto, Navigazione ti invita ad aggiungere punti di percorso: *Clicca sulla mappa per impostare i punti Partenza e Destinazione*.

I punti di percorso possono essere forniti dal pannello Percorso. Quando selezioni **Imposta punto di partenza** o **Imposta destinazione**, il campo mostra suggerimenti come *Posizione attuale* e punti utilizzati in precedenza dalla cronologia. Puoi rimuovere i suggerimenti salvati utilizzando *Cancella cronologia*.

Puoi anche inserire coordinate direttamente nei campi dei punti di percorso utilizzando il formato latitudine, longitudine (ad esempio, 48.23737, 24.40830). Altri formati di coordinate o link condivisi potrebbero non essere sempre riconosciuti. Se una posizione non viene analizzata correttamente, prova a convertirla in lat,lon o trova il luogo utilizzando la ricerca.

Navigazione segue un flusso semplice: il primo punto diventa la Partenza e il punto successivo diventa la Destinazione. Non appena entrambi i punti sono impostati, il percorso viene calcolato e visualizzato sulla mappa.

![Navigazione Web](@site/static/img/web/navigation_start.png)

### Gestisci i Punti di Percorso {#manage-route-points}

Puoi espandere un percorso oltre Partenza → Destinazione aggiungendo punti intermedi. Utilizza il pulsante più (+) accanto all'elenco dei punti per aggiungere un punto intermedio (un nuovo punto viene inserito sopra la Destinazione). I punti intermedi possono essere rimossi utilizzando il pulsante meno (–).

Scambia Partenza e Destinazione — scambia la Partenza e la Destinazione mantenendo i punti intermedi invariati. L'azione è contrassegnata da un'icona che mostra due frecce in direzioni opposte.

![Navigazione Web](@site/static/img/web/navigation_points.png)


## Profilo di Routing {#routing-profile}

In cima al pannello Percorso, puoi scegliere un profilo di routing per il tuo percorso. Un set di profili comunemente utilizzati è mostrato come quattro icone. Per accedere a più opzioni, apri il menu a tre punti accanto alle icone del profilo. Espande l'elenco completo dei profili disponibili.

I profili di routing nel Web Planner utilizzano le stesse regole e impostazioni di routing dell'app mobile OsmAnd. Per dettagli su come vengono calcolati i percorsi e su come funzionano i parametri di routing, consulta [OsmAnd Routing](https://osmand.net/docs/user/navigation/routing/osmand-routing).

Quando cambi il profilo, Navigazione aggiorna il percorso per adattarlo alla modalità di viaggio selezionata.

![Navigazione Web](@site/static/img/web/navigation_profile.png)


## Impostazioni di Navigazione {#navigation-settings}

Per regolare come vengono calcolati i percorsi, apri Impostazioni utilizzando l'icona a ingranaggio nel pannello Percorso (per le impostazioni di navigazione nell'app mobile OsmAnd, consulta [qui](https://osmand.net/docs/user/navigation/guidance/navigation-settings)). Le impostazioni sono raggruppate in sezioni che puoi espandere/collassare. L'insieme di sezioni e opzioni dipende dal profilo di routing selezionato, quindi vedrai parametri diversi per diverse modalità di viaggio.

Le sezioni tipiche includono:

- **Impostazioni generali** — opzioni specifiche del profilo (ad esempio, nel profilo auto puoi vedere interruttori come *Percorso più efficiente rispetto ai consumi* e *Trasporto merci*).
- **Consenti** — opzioni che permettono tipi specifici di strade o sentieri durante il routing.
- **Evitare** — opzioni che escludono determinati tipi di strade o situazioni dal percorso (ad esempio, evitando autostrade a pedaggio, traghetti, autostrade, tunnel, ecc.).
- **[Parametri del Veicolo](../navigation/guidance/vehicle-parameters.md)** — disponibili per i profili basati su veicolo. Ti permette di specificare vincoli del veicolo (come dimensioni/peso), che possono influenzare il routing su strade ristrette.

![Navigazione Web](@site/static/img/web/navigation_settings.png) ![Navigazione Web](@site/static/img/web/navigation_settings_2.png)


## Allegare Traccia {#attaching-track}

Il blocco **[Associa alle strade](https://osmand.net/docs/user/navigation/setup/gpx-navigation?_highlight=attach&_highlight=roads#attach-to-the-roads)** ti permette di utilizzare una traccia GPX esistente come base per la navigazione. OsmAnd Web abbina la traccia alle strade vicine per fornire indicazioni turn-by-turn.

Quando clicchi Seleziona percorso, il browser apre un selettore di file dove puoi scegliere un file .gpx dal tuo computer. Dopo aver selezionato una traccia:
- La traccia viene visualizzata sulla mappa e utilizzata per calcolare il percorso.
- Il riassunto del percorso (distanza e tempo) è mostrato nel pannello Percorso.
- Il file selezionato appare sotto Percorso selezionato (con il nome del file della traccia).
- Puoi rimuovere la traccia allegata utilizzando il pulsante meno (–) accanto a Percorso selezionato.


## Dettagli del Percorso {#route-details}

![Navigazione Web](@site/static/img/web/navigation_overview.png) ![Navigazione Web](@site/static/img/web/navigation_turns_new.png)

Quando un percorso viene calcolato, il pannello mostra un riassunto di base (distanza, tempo, salita/discesa) e un pulsante **Dettagli**. Utilizza Dettagli per aprire la vista del percorso con più schede. Le schede principali includono Panoramica, Traccia e Punti. La scheda Curve è disponibile tramite la freccia (›) nella barra delle schede.

Panoramica riassume il percorso e i dati di altitudine:
- **Punti** — il numero di punti di percorso utilizzati per costruire il percorso.
- **Percorso** — distanza e tempo.
- **Salita/Discesa** — ascesa e discesa totali.
- **Altitudine (min/media/max)** — statistiche di altitudine per il percorso.
- **Altitudine (Satellite)** — ricalcola i dati di altitudine della traccia utilizzando dati del terreno (DEM) e aggiorna il grafico di altitudine.

Sotto il riassunto, il grafico di altitudine ti aiuta a ispezionare il profilo del percorso. Puoi attivare/disattivare Altitudine e Pendenza e utilizzare il cursore sotto il grafico per concentrarti su una parte specifica del percorso.

Utilizza Curve per la guida turn-by-turn. Il percorso è anche contrassegnato con cerchi arancioni lungo la linea. Clicca su un cerchio per aprire un pop-up con l'istruzione di navigazione corrispondente. Il pop-up può anche includere:
- Evita — evita quel segmento specifico.
- Way ID — un link al way OSM sottostante per quella parte del percorso.

Puoi affinare il percorso direttamente sulla mappa trascinando i marker del percorso in un altro punto. Quando clicchi e trascini un marker su un'altra strada (o in una posizione vicina) e poi lo rilasci:
- OsmAnd Web ricalcola il percorso per passare attraverso la nuova posizione.
- Il marker spostato viene convertito in un nuovo punto intermedio.
- Il nuovo punto intermedio appare nel pannello Percorso come un punto aggiuntivo inserito sopra la Destinazione e il riassunto del percorso si aggiorna di conseguenza.
- Puoi gestire il punto via aggiunto allo stesso modo degli altri [punti intermedi](#manage-route-points).

![Navigazione Web](@site/static/img/web/navigation_on_map.png)

### Scarica e Salva {#download-and-save}

Utilizza *Scarica* per esportare il percorso come traccia. La finestra di download offre due opzioni:
**Dati percorso completi** — include dati completi, incluse le istruzioni di navigazione.
**[Percorso semplificato](https://osmand.net/docs/user/plan-route/create-route/?current-os=ios&#save-route)** — una versione più leggera più adatta per l'uso con altre app.

Se prevedi di aprire il GPX in app di terze parti, scegli Percorso semplificato per una migliore compatibilità. Questo aiuta a evitare casi in cui un'altra app potrebbe visualizzare un segmento errato dopo l'importazione.

Qual è la differenza:
- I dati percorso completi possono includere informazioni sul percorso/navigazione in aggiunta alla geometria della traccia (utile se desideri mantenere le istruzioni di navigazione o modificare nuovamente il percorso in OsmAnd).
- Il percorso semplificato esporta un GPX più pulito destinato ad altre app rimuovendo i dati sul percorso/navigazione e lasciando solo la forma della traccia. I waypoint sono preservati durante l'esportazione di una traccia semplificata.

Puoi salvare il percorso come traccia utilizzando *Salva su Cloud / Salva su OsmAnd Cloud*. Questo apre una finestra di dialogo dove puoi confermare il salvataggio nelle tracce cloud, modificare il Nome, opzionalmente scegliere una Cartella, quindi Salva o Annulla. Se non sei connesso, *Salva su Cloud / Salva su OsmAnd Cloud* apre la pagina Prezzi.

![Navigazione Web](@site/static/img/web/download_options.png)

### Condividi un Percorso {#share-a-route}

Per condividere il percorso, copia l'URL. Esempio: [https://osmand.net/map/?start=43.792163,11.215324&finish=43.852850,11.121941&via=43.812605,11.134644&type=osmand&profile=bicycle#13/43.8200/11.1352](https://osmand.net/map/?start=43.792163,11.215324&finish=43.852850,11.121941&via=43.812605,11.134644&type=osmand&profile=bicycle#13/43.8200/11.1352)

Quando apri un link condiviso, il percorso viene ripristinato sulla mappa. Se necessario, puoi modificare manualmente il [profilo di routing](#routing-profile) nel pannello Percorso.


## Articoli Correlati {#related-articles}

- [Preparazione del Percorso](../navigation/setup/route-navigation.md)
- [Impostazioni di Navigazione](../navigation/guidance/navigation-settings.md)
- [Informazioni sul routing di OsmAnd](../navigation/routing/osmand-routing.md)
- [Parametri del Veicolo](../navigation/guidance/vehicle-parameters.md)
- [Pianifica Percorso](../web/planner.md)