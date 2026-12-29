---
source-hash: 691acdae756813975ca88fcb3e5fbca82e793e2046cb84c4dd634c1119a51b49
sidebar_position: 5
sidebar_label: Tracce
title: Tracce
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

Il Pianificatore Web ti offre un modo semplice per lavorare con i tuoi dati personali direttamente nel browser. Dopo aver effettuato l'accesso, puoi aprire le tue tracce, regolarle, crearne di nuove o caricare file dal tuo computer. 

Tutte le modifiche vengono sincronizzate automaticamente tramite [OsmAnd Cloud](../personal/osmand-cloud.md), quindi tutto ciò che aggiorni sul web appare sui tuoi dispositivi e tutto ciò che crei sul telefono appare qui. Questo rende facile passare tra le piattaforme e mantenere i tuoi dati coerenti ovunque utilizzi OsmAnd.


## Come usarlo {#how-to-use}

Si tratta di una funzionalità a pagamento <ProFeature/>. Per utilizzarla, accedi al tuo account OsmAnd Pro.

![Accesso alle tracce](@site/static/img/web/track_login.png) ![Accesso alle tracce](@site/static/img/web/track_login_2.png)

La sezione Tracce contiene tutti gli strumenti e le azioni relativi alle tracce. Sono disponibili le seguenti opzioni:

- Mostra tracce da [OsmAnd Cloud](#cloud-tracks).
- Aggiungere tracce sulla mappa (cartella **Visibile sulla mappa**).
- Visualizzare tutte le info sulle tracce e il grafico
- Modifica tracce e aggiungile al Cloud.
- Scarica ed elimina tracce.
- Crea nuove cartelle o eliminale.
- Scarica cartelle come collezione OSF o OBF.


## Importa tracce {#import-tracks}

Puoi importare tracce GPX nel Pianificatore Web utilizzando il pulsante Importa o trascinando e rilasciando i file GPX direttamente sulla mappa.

Per importare una traccia tramite trascinamento:
- Apri la sezione Tracce.
- Trascina uno o più file GPX dal tuo computer.
- Rilascia i file sulla mappa o su una cartella traccia specifica.

Quando un file viene trascinato sulla mappa, l'area di rilascio disponibile viene evidenziata. Se rilasci il file direttamente sulla mappa, viene importato nella cartella Import. Se lo rilasci su una cartella esistente, viene importato in quella cartella. Senza un abbonamento [OsmAnd Pro](../purchases/index.md) attivo, il rilascio di un file apre una finestra di dialogo che spiega che l'importazione delle tracce richiede OsmAnd Pro.

La dimensione massima del file è 20 MB per i file GPX e KML e 2 MB per i file KMZ. I file più grandi non vengono importati e viene mostrato un avviso. Quando importi più file contemporaneamente, tutti i file rifiutati sono elencati in un unico messaggio. Anche le tracce più grandi di 20 MB già archiviate in OsmAnd Cloud non possono essere aperte sul web e una notifica suggerisce di aprirle nell'app OsmAnd.

Al termine dell'importazione, la traccia appare nell'elenco delle tracce, viene sincronizzata con [OsmAnd Cloud](../personal/osmand-cloud.md) e diventa disponibile su tutti i dispositivi collegati allo stesso account.

Se non è possibile importare o salvare una traccia in OsmAnd Cloud, una finestra di dialogo di errore mostra il nome del file e, quando disponibile, il motivo segnalato dal server.

![Trascinamento](@site/static/img/web/drag_and_drop.png)


## Visibile sulla mappa {#visible-on-the-map}

La vista **Visibile sulla mappa** elenca tutte le tracce attualmente visualizzate sulla mappa. Qualsiasi traccia può essere aggiunta a questa lista dal pannello principale Tracce utilizzando l'opzione **⋮ → Rendi il percorso visibile**.

Le tracce visibili sulla mappa sono evidenziate in blu, mentre le tracce attualmente nascoste appaiono in grigio. Un interruttore accanto a ogni traccia ti permette di mostrarla o nasconderla rapidamente. Il pulsante **Nascondi tutto** disattiva tutte le tracce visibili contemporaneamente.

Sotto l'elenco principale, la sezione **Visibili di recente** mostra le tracce che erano visualizzate sulla mappa in precedenza. Questo rende facile riattivare una traccia senza doverla cercare di nuovo nelle tue cartelle o in OsmAnd Cloud.

![Visibile sulla mappa](@site/static/img/web/visible_new.png) ![Visibile sulla mappa](@site/static/img/web/visible_new_2.png)


## Menu cartella traccia {#track-folder-menu}

![Menu cartella traccia](@site/static/img/web/collection_new.png)

Fai clic sul pulsante a tre punti (⋮) per aprire il menu *Cartella traccia*. Da qui, puoi:

 - Scarica come OSF.
 - Scarica come collezione OBF. Esporta la cartella in formato binario OsmAnd, scegliendo un [file OBF](https://osmand.net/docs/technical/osmand-file-formats/osmand-obf/) o un [Travel OBF](https://osmand.net/blog/routes#generated-travel-routes).
      -  **File OBF**. Puoi scaricare una mappa OBF offline e aprirla con OsmAnd sul tuo dispositivo. È adatta per visualizzare un gran numero di tracce sulla mappa.
      -  **Travel OBF**. Puoi anche importare una mappa di tracce come libro di viaggio, che ti permette di selezionare tracce individuali sulla mappa e utilizzarle come normali file GPX. Un libro di viaggio supporta anche funzionalità come la visualizzazione delle tracce come punti, il filtraggio delle tracce per tipo di attività e il filtraggio dei waypoint.
 - Rinomina. Apre una finestra di dialogo in cui puoi inserire un nuovo nome per la cartella selezionata. La modifica viene sincronizzata con OsmAnd Cloud e apparirà su tutti i dispositivi connessi.
 - Elimina. Apre una finestra di conferma. L'eliminazione di una cartella la rimuove permanentemente insieme a tutte le tracce che contiene. Questa azione viene anche sincronizzata tramite OsmAnd Cloud.

![Menu cartella traccia](@site/static/img/web/collection_rename.png) ![Menu cartella traccia](@site/static/img/web/collection_delete.png)

### Cartelle intelligenti {#smart-folders}

Le **Cartelle intelligenti** create sui dispositivi mobili possono essere sincronizzate e visualizzate nella versione web tramite OsmAnd Cloud. Per assicurarne la visualizzazione sul web, la sincronizzazione di [Impostazioni di OsmAnd](../personal/osmand-cloud.md#select-data-to-back-up) deve essere abilitata nelle impostazioni di Cloud.  
Vai a: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,backup_data"/>*

Le Cartelle intelligenti sono attualmente memorizzate come parte delle impostazioni globali, quindi vengono caricate nel Cloud solo quando la sincronizzazione delle Impostazioni è attiva. Dopo aver creato o modificato una Cartella intelligente, si consiglia di eseguire una sincronizzazione manuale per aggiornare i dati.

Sul web, le Cartelle intelligenti vengono visualizzate nell'elenco delle tracce con un'icona a stella distinta, rendendole facili da distinguere dalle cartelle normali. Il nome della cartella viene sincronizzato per primo, mentre l'elenco delle tracce dipende dalla configurazione della cartella sul dispositivo.

Le tracce vengono visualizzate solo se la configurazione della Cartella intelligente è supportata sul web. Ciò include sia le [impostazioni di filtro](../personal/tracks/smart-folder.md#search-filter) sia le [opzioni di raggruppamento](../personal/tracks/smart-folder.md#managing-smart-folders). Se vengono utilizzati parametri non supportati (ad esempio, città più vicina), la cartella potrebbe apparire senza tracce. Per una migliore compatibilità, utilizza parametri comuni come attività, data, distanza o durata.

La sincronizzazione delle Cartelle intelligenti può variare a seconda della piattaforma e della configurazione di sincronizzazione. Per risultati più coerenti, assicurati che la sincronizzazione Cloud sia abilitata e aggiornata su tutti i dispositivi.

Il menu a tre punti (⋮) fornisce azioni aggiuntive per la Cartella intelligente. Puoi scaricare la cartella (*Scarica come OSF*, *Scarica come collezione OBF*), rinominarla (*Rinomina*) o eliminarla (*Elimina*).

![Cartelle intelligenti](@site/static/img/web/smart_folder_new.png) ![Cartelle intelligenti](@site/static/img/web/smart_folder_menu_new.png)


## Tracce Cloud {#cloud-tracks}

Le tracce GPX che hai in [OsmAnd Cloud](../personal/osmand-cloud.md) saranno disponibili per la visualizzazione e la modifica dopo l'accesso. Solo per utenti **Pro** <ProFeature/> e per utenti di [**OsmAnd Start**](../personal/osmand-cloud.md#osmand-start) (che possono scaricare i loro dati anche dopo la scadenza dell'abbonamento Pro).

Quando selezioni una traccia, la mappa centra automaticamente e regola il livello di zoom per visualizzare l'intera traccia nell'area visibile della mappa.

Puoi anche aprire una traccia visibile direttamente dalla mappa. Passa il cursore sulla linea della traccia per vedere il nome della traccia, quindi fai clic sulla linea o subito accanto per aprire il pannello della traccia. Il punto cliccato viene contrassegnato sia sulla linea della traccia sia sul grafico. Sposta il puntatore sul grafico per vedere altri punti della traccia, oppure fai clic altrove sulla mappa per rimuovere il contrassegno.

Usa il pulsante **Focus** per nascondere tutti gli altri preferiti e tracce sulla mappa, rendendo più facile esaminare la traccia selezionata. Disattiva la modalità Focus per ripristinare la visibilità degli altri oggetti della mappa.

Le seguenti funzionalità sono disponibili dopo aver selezionato una traccia cloud:
- *Informazioni* - visualizzazione dei dati della traccia.
- *Elevazione* - grafico dell'elevazione.
- *Velocità* - grafico della velocità.
- *Pendenza* - grafico della pendenza.
- *Ricalcola elevazione (satellite)* - ricalcola i valori di elevazione per la traccia selezionata e li mostra nel grafico dell'elevazione.
- *Tipo di strada* - divide la traccia in segmenti per classificazione stradale.
- *Superficie* - mostra i tipi di superfici della traccia lungo il percorso.
- *Levigatezza* - visualizza la levigatezza del segmento basata sui tag OSM.

![Modifica GPX nel cloud di OsmAnd Web](@site/static/img/web/cloud_track_new.png) ![Modifica GPX nel cloud di OsmAnd Web](@site/static/img/web/cloud_track_details_new.png)


## Articoli correlati {#related-articles}

- [Gestisci tracce](../personal/tracks/manage-tracks.md)
- [Analizzatore percorsi](../web/web-tracks-analyzer.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)