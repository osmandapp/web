---
source-hash: 04bb8eb2b1c8b30b97b5016c68f2b0de688c38c44449e4ebb8b695d258cad44b
sidebar_position: 2
title:  AIS Vessel Tracker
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

## Panoramica {#overview}

Il plugin **AIS Vessel Tracker** visualizza le posizioni dell'[Automatic Identification System (AIS)](https://en.wikipedia.org/wiki/Automatic_identification_system) e le informazioni dettagliate sulle imbarcazioni vicine. I dati AIS vengono ricevuti tramite una connessione di rete da un ricevitore AIS esterno.

Il plugin può ricevere dati NMEA tramite una connessione di rete utilizzando TCP o UDP. Le posizioni GPS ricevute dai messaggi NMEA RMC/GGA possono essere utilizzate anche come Mia posizione in OsmAnd.

:::caution AVVERTENZA
**Questo plugin è un progetto amatoriale e non è progettato per garantire affidabilità o precisione. NON fare affidamento su questo software per la navigazione o per la sicurezza delle persone.**
:::

## Parametri di Configurazione Richiesti {#required-setup-parameters}

Per utilizzare il plugin AIS Vessel Tracker, è necessario abilitare il plugin e configurare una connessione di rete a una fonte dati AIS/NMEA esterna:

1. [Abilita](../plugins/index.md#enable--disable) il plugin **AIS vessel tracker** in *Menu principale → Plugin → AIS vessel tracker*.
2. Configura le [impostazioni AIS](../map/raster-maps.md#layers)
3. Configura la connessione alla tua **fonte dati AIS/NMEA** utilizzando **TCP** o **UDP**.
4. Verifica che le imbarcazioni siano visualizzate sulla mappa di OsmAnd.

Su iOS, puoi inoltre abilitare *Usa NMEA come fonte di posizione* per utilizzare le posizioni GPS dai messaggi NMEA RMC/GGA come posizione corrente in OsmAnd.

## Imbarcazioni sulla Mappa {#vessels-on-the-map}

L'AIS opera su *frequenze VHF* (161.975 MHz e 162.025 MHz) e ha un raggio di segnale limitato a causa della propagazione in linea di vista.

***Raggio di ricezione AIS tipico:***

- 15–20 miglia nautiche (28–37 km)
- Dipende dall'altezza dell'antenna, dalle condizioni ambientali e dagli ostacoli

***Visualizzazione AIS sulla mappa:***

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Localizzatore di imbarcazioni AIS](@site/static/img/plugins/ais/ais.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Localizzatore di imbarcazioni AIS](@site/static/img/plugins/ais/ais.webp)

</TabItem>

</Tabs>

Se configurato correttamente, le posizione delle imbarcazioni appariranno sulla mappa. Caratteristiche principali:

- Le imbarcazioni si muovono in base alla velocità e alla rotta in tempo reale.
- Nuove navi entrano ed escono dinamicamente dall'area visibile.
- Toccando un'imbarcazione si aprono informazioni dettagliate.

### Informazioni sull'Imbarcazione AIS {#ais-vessel-information}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Localizzatore di imbarcazioni AIS](@site/static/img/plugins/ais/ais_menu.png) ![Localizzatore di imbarcazioni AIS](@site/static/img/plugins/ais/ais_menu_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Localizzatore di imbarcazioni AIS](@site/static/img/plugins/ais/ais_menu.webp)

</TabItem>

</Tabs>

Le imbarcazioni AIS trasmettono tre tipi di dati:

1. Informazioni Statiche (dati immutabili).  
    *Inviate ogni **6 minuti** o su richiesta.*

    - **Nome Nave** (*se impostato*)  
    - **MMSI (Maritime Mobile Service Identity)** (*Identificativo univoco della nave a 9 cifre*)
    - **Numero IMO** (*se disponibile*)  
    - **Nominativo Internazionale**  
    - **Tipo di Nave** (*es. Cargo, Passeggeri, Pesca*)  
    - **Dimensioni della Nave** (*Lunghezza e Larghezza*)  
    - **Posizione dell'Antenna AIS** (*Relativa allo scafo della nave*)  

2. Informazioni Dinamiche (dati in tempo reale).  
    *Inviate a intervalli diversi a seconda della velocità e delle manovre.*

    - **Coordinate della Nave (Latitudine e Longitudine)**  
    - **Rotta rispetto al fondo (COG)**  
    - **Velocità rispetto al fondo (SOG)**  
    - **Prora** (*Direzione in cui punta la prua*)
    - **Stato della Nave** (*In navigazione, Ancorata, In manovra, ecc.*)  
    - **Velocità di virata (ROT)** (*Velocità di cambio rotta*)  
    - **Ora dell'ultimo aggiornamento**  

3. Informazioni sul Viaggio (impostate manualmente dall'equipaggio).  
    *Inviate ogni **6 minuti**, impostate manualmente dall'equipaggio*

    - **Porto di Destinazione**
    - **Orario di Arrivo Previsto (ETA)**  
    - **Pescaggio** (*Profondità della nave sotto la superficie dell'acqua*)  
    - **Tipo di Carico** (*se trasmesso*)
    - **Numero di Persone a Bordo** (*opzionale*)  

### Simboli e Legende AIS {#ais-symbols-and-legends}

[Linee guida per la presentazione dei simboli AIS](https://www.e-navigation.nl/sites/default/files/sn_circ243-rev.2_-_guidelines_for_the_presentation_of_navigation-related_symbols_terms_and_abbreviations.pdf)

| Simboli             | Descrizione   |
|---------------------|---------------|
| | |
| **Simboli dei Tipi di Imbarcazione** |    |
| *Triangolo verde*    | Nave da carico    |
| *Triangolo blu*     | Nave passeggeri |
| *Triangolo nero*    | Imbarcazione da pesca |
| *Triangolo giallo*   | Rimorchiatore       |
| *Triangolo rosso*      | Petroliera        |
| *Triangolo bianco*    | Nave militare |
| *Triangolo arancione*   | Unità speciale (es. pilota, rompighiaccio) |
| *Triangolo rosso lampeggiante* | Imbarcazione in pericolo |
| | |
| **Simboli degli Ausili alla Navigazione** |    |
| *Boa verde*              | Segnale di dritta (lato destro del canale) |
| *Boa rossa*                | Segnale di babordo (lato sinistro del canale) |
| *Simbolo dell'ancora*           | Area di ancoraggio |
| *Simbolo della nave (SS)*        | Terminal traghetti o passeggeri |
| *Simbolo della gru portuale*       | Porto mercantile |
| *Cerchio nero*            | Piattaforma offshore |
| | |
| **Indicatori di Stato** |    |
| *Triangolo pieno*  | Imbarcazione in movimento |
| *Triangolo vuoto* | Ancorata o Ormeggiata |
| *Freccia rotante*  | In manovra |
| *Icona rossa lampeggiante* | Allarme di emergenza |
| *Punto esclamativo arancione* | Messaggio di sicurezza AIS |
| | |
| **Indicatori di Rotta e Velocità** |    |
| *Linea blu sottile*  | Rotta pianificata |
| *Linea punteggiata*     | Traccia passata |
| *Icona dell'orologio*      | Orario di arrivo previsto (ETA) |
| *Icona dell'onda*       | Velocità sull'acqua |

## Impostazioni del Plugin {#plugin-settings}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

*<Translate android="true" ids="shared_string_menu,plugins_menu_group,plugin_ais_tracker_name,shared_string_settings"/>*

![Impostazioni AIS](@site/static/img/plugins/ais/ais_settings_2.webp)  

</TabItem>

<TabItem value="ios" label="iOS">  

*<Translate ios="true" ids="shared_string_menu,plugins_menu_group"/>* → *AIS vessel tracker* → *<Translate ios="true" ids="shared_string_settings"/>* 

![Localizzatore di imbarcazioni AIS](@site/static/img/plugins/ais/ais_settings_ios.webp)

</TabItem>

</Tabs>

Il plugin *AIS vessel tracker* offre varie impostazioni per personalizzare la navigazione e l'interazione per gli utenti con disabilità. Queste impostazioni si applicano a tutti i [profili](../personal/profiles.md) in OsmAnd.

| Impostazione |  Descrizione  | Esempio  |
|---------|---------------|----------|
| | | |
| **Impostazioni indirizzo IP** | | |
| Protocollo   | Scegli il protocollo per la ricezione dei dati AIS | `UDP/TCP` |
| Indirizzo IP | Definisci l'IP della fonte dati AIS (se si usa TCP) | `192.168.200.16` |
| Porta TCP   | Definisci il numero di porta TCP per i dati AIS | `4001` |
| Porta UDP   | Definisci la porta UDP per la ricezione AIS di OsmAnd  | `10110` |
| Ricevi dati AIS anche se OsmAnd è in pausa (*solo Android*)   | Mantiene attivo l'ascolto dei messaggi AIS se OsmAnd è in pausa o in background. Se disabilitato, non viene ricevuto alcun messaggio AIS quando OsmAnd è in background  | `Yes/No` |
| Usa NMEA come fonte di posizione (*solo iOS*)   | Usa le posizioni GPS dei messaggi NMEA RMC/GGA come La mia posizione  | `On/Off` |
| | | |
| **Timeout ricezione segnale AIS** | |  |
| Timeout nave non aggiornata      | Imposta il timeout di visibilità per le navi non aggiornate: trascorso questo tempo senza ricevere segnale, il simbolo della nave verrà barrato | `2 - 15 min / Disabled` |
| Timeout di visibilità per nave persa     | Imposta un timeout per la visibilità degli oggetti AIS: se non viene ricevuto alcun segnale entro il periodo specificato, l'oggetto viene rimosso automaticamente dalla visualizzazione | `3 - 20 min` |
| | | |
| **Avvisi sul Punto di Avvicinamento Minimo (CPA)** | | |
| Tempo di avviso CPA | L'imbarcazione è contrassegnata in rosso se il tempo al CPA è inferiore a questo limite | `1 - 60 min / Disabled` |
| Distanza di avviso CPA | L'imbarcazione è contrassegnata in rosso se la distanza dal CPA è inferiore a questo limite | `0.02 - 2 nautical miles` |

### Modalità di Simulazione AIS {#ais-simulation-mode}

> *È possibile simulare le posizione delle imbarcazioni AIS utilizzando il [plugin Sviluppo di OsmAnd](../plugins/development.md).*

1. **Scarica i file di testo dei dati AIS**:

    - [AIS Test 1](https://github.com/user-attachments/files/18689404/ais_test_1.txt)
    - [AIS Test 2](https://github.com/user-attachments/files/18689405/ais_test_2.txt)
    - [Single 3](https://github.com/user-attachments/files/18689403/333.txt)

2. **Carica i dati AIS in OsmAnd**  
Apri *<Translate android="true" ids="shared_string_menu,plugins_menu_group,development,shared_string_settings,ais_load_data"/>* e seleziona uno dei file scaricati.

3. **Visualizza le imbarcazioni AIS sulla mappa**  
Le icone delle imbarcazioni appariranno in base ai dati simulati. Tocca l'icona dell'imbarcazione per visualizzare informazioni dettagliate.

## Articoli Correlati {#related-articles}

- [Interagire con la Mappa](../../user/map/interact-with-map.md)
- [Impostazioni Globali](../../user/personal/global-settings.md)
- [Mappe Vettoriali (Stili Mappa)](../../user/map/vector-maps.md)
- [Plugin Nautico](../../user/plugins/nautical-charts.md)