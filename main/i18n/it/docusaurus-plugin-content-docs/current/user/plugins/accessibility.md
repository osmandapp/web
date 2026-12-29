---
source-hash: 89b0308bdd98cc705da7d02015eb2f5c89e762c0c7d022da2740f234bb12eb33
sidebar_position: 1
title:  Accessibilità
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

:::caution Nota
Il plugin Accessibilità è disponibile solo sulla **versione Android** di OsmAnd. La [versione iOS](#how-to-use-ios) si basa sulle impostazioni di accessibilità predefinite del sistema.
:::

## Panoramica {#overview}

L'accessibilità migliora l'usabilità per gli utenti non vedenti e ipovedenti integrandosi con gli strumenti di [Android Accessibility](https://www.android.com/accessibility/). Il plugin offre **sintesi vocale, controllo gestuale, annunci automatici** e **feedback aptico** per rendere la navigazione più accessibile. Su iOS, OsmAnd utilizza le funzioni di accessibilità integrate di Apple, come VoiceOver.


### Come usare (Android) {#how-to-use-android}

![Accessibilità](@site/static/img/plugins/Accessibility/access_turned_off.png)

***Abilita il plugin Accessibilità:***  

1. **Attiva il plugin**: *Menu → Plugin → Accessibilità → Abilita*.

2. **Attiva la modalità accessibilità**:  
   - Vai su *Impostazioni di sistema → Accessibilità* sul tuo dispositivo Android.
   - Abilita TalkBack o un altro lettore di schermo.

3. **Regola le impostazioni del plugin**:  
   - Apri le [impostazioni di Accessibilità](#plugin-settings) all'interno dell'app OsmAnd.
   - Configura funzioni come la velocità di sintesi vocale, l'annuncio automatico e il feedback aptico.

<br/>

***Caratteristiche e funzionalità:***

- **Controlli gestuali**:
   - Supporta tutti i [gesti standard di OsmAnd](../map/interact-with-map.md#gestures).
   - Adatta i gesti per allinearli con le istruzioni di **TalkBack** di Android.

- **Integrazione con TalkBack**:
   - Il lettore di schermo TalkBack offre una guida audio per la navigazione e le interazioni con i menu.
   - Scopri di più sui gesti di TalkBack [qui](https://support.google.com/accessibility/android/answer/6151827?hl=en&ref_topic=10601570#zippy=%2Cother%2Cbasic-navigation).

- **Operazioni in background**. Il feedback audio e aptico continua anche quando lo schermo è spento o bloccato.

- **Azioni del pulsante Bussola**:

| Gesto | Azione | Equivalente TalkBack |
|-----|-----|-----|
| **Tocco singolo** | Ruota la mappa verso **Nord** | **Doppio tocco** |
| **Tocco lungo** | Apre l'elenco degli [orientamenti della mappa](../map/interact-with-map.md#map-orientation-modes) | **Doppio tocco e tieni premuto** |
| **Doppio tocco** | *Non disponibile in modalità Accessibilità* | *Non supportato* |


### Come usare (iOS) {#how-to-use-ios}

La versione iOS di OsmAnd utilizza gli **strumenti di accessibilità integrati** del sistema.

1. **Abilita VoiceOver**:
   - Vai su *Impostazioni → Accessibilità → VoiceOver*.
   - Configura i **gesti di VoiceOver** da utilizzare con OsmAnd.

2. **Funzionalità supportate**:
   - **Supporto del lettore di schermo** per le interazioni con la mappa.
   - **Palette di colori**. VoiceOver legge il nome del colore, la sua trasparenza (se il colore è semitrasparente) e se il colore è selezionato. L'opzione *<Translate ios="true" ids="shared_string_duplicate_color"/>* è disponibile per qualsiasi colore come azione di VoiceOver. Per i colori personalizzati sono disponibili anche le opzioni *<Translate ios="true" ids="shared_string_edit_color"/>* e *<Translate ios="true" ids="shared_string_delete_color"/>*.
   - **Gesti personalizzabili** tramite le impostazioni di iOS.
   - Tutti i [gesti standard di OsmAnd](../map/interact-with-map.md#gestures) sono disponibili.

3. **Scopri di più**:
   - Leggi le funzioni di accessibilità visiva di iOS [qui](https://www.apple.com/accessibility/vision/).
   - Esplora i gesti di VoiceOver per iPhone [qui](https://support.apple.com/en-gb/guide/iphone/iph3e2e2281/ios).


## Parametri di configurazione richiesti {#required-setup-parameters}

Per attivare le funzioni di accessibilità del dispositivo in OsmAnd, è necessario effettuare le seguenti impostazioni:

1. **Abilita il** [plugin Accessibilità](../plugins/index.md#enable--disable):  *Menu → Plugin → Accessibilità → Abilita*.  
2. **Abilita la modalità accessibilità** sul tuo dispositivo.
3. Configura le [impostazioni](#plugin-settings) del plugin Accessibilità.


## Annuncio automatico {#autoannounce}

Per abilitare:
*La mia posizione* (Tocco lungo) → *Mostra dettagli* → *Avvia/Ferma annuncio automatico*

- Un tocco lungo su **La mia posizione** apre un menu con le opzioni ***Mostra la tua posizione*** e ***Mostra dettagli***. Selezionando Mostra dettagli visualizza informazioni aggiuntive sul percorso e fornisce il pulsante ***Avvia/Ferma annuncio automatico***.
- Imposta il **Periodo di annuncio automatico** (ad es. *10 secondi*) per controllare la frequenza degli annunci.
- Con **TalkBack** abilitato, queste notifiche vengono lette ad alta voce. Se **TalkBack** non è abilitato nelle impostazioni di sistema del dispositivo, OsmAnd non fornirà *notifiche vocali* e mostrerà solo *notifiche di testo* sullo schermo.  

### Annuncio automatico intelligente {#smart-autoannounce}

Per abilitare:
*Plugin* → *Accessibilità* → *Impostazioni* → *Annuncio automatico intelligente*

La funzione **Annuncio automatico intelligente** opera sopra l'Annuncio automatico. Avvia prima l'Annuncio automatico e quindi abilita l'Annuncio automatico intelligente nelle impostazioni del plugin.

Quando l'Annuncio automatico intelligente è abilitato, gli annunci vengono attivati quando il bersaglio di navigazione corrente cambia settore. Questo accade tipicamente quando il tuo movimento cambia la direzione verso la prossima svolta o destinazione. Quando l'Annuncio automatico intelligente è disabilitato, OsmAnd mostra notifiche periodiche in base al Periodo di annuncio automatico.

**Nota:** Solo il Periodo di annuncio automatico può essere regolato. Il trigger di “cambio di settore” non è configurabile nelle impostazioni dell'app. 


## Impostazioni del plugin {#plugin-settings}

*<Translate android="true" ids="shared_string_menu,plugins_menu_group,shared_string_accessibility,shared_string_settings"/>*

![Accessibilità](@site/static/img/plugins/accessibility/access_new.png)  

Il plugin Accessibilità offre varie impostazioni per personalizzare la navigazione e l'interazione per gli utenti con disabilità. Queste impostazioni vengono applicate per ogni [profilo](../personal/profiles.md) in OsmAnd.

| Impostazione                   | Descrizione |  
|---------------------------|-------------|  
| **Modalità Accessibilità**    | Abilita le *funzioni integrate di OsmAnd* o utilizza le **impostazioni di sistema**. |  
| **Velocità di sintesi vocale**           | Controlla la *velocità della sintesi vocale*, con un intervallo dal **50% al 200%**. |  
| **Ingrandimento zoom a pizzico**    | Ingrandisce temporaneamente la mappa mentre effettui lo zoom a pizzico e mantieni le dita sullo schermo, ingrandendo testo e icone senza modificare il livello di zoom effettivo. |
| [Annuncio automatico intelligente](#smart-autoannounce)    | Fornisce una *guida vocale* quando si devia dal percorso. |  
| **Periodo annuncio automatico**   | Imposta il tempo minimo tra gli annunci, da **5 secondi a 5 minuti**. |  
| [Stile direzione](#direction-style)       | Scegli tra *Laterale (8 direzioni)* o *Orario (12 direzioni)*. |  
| **Indicazioni audio**      | Riproduce *guide audio* che indicano la direzione. |  
| **Indicazioni aptiche**     | Fornisce un *feedback a vibrazione* per svolte e deviazioni.|  

***Suggerimenti per un'accessibilità ottimizzata:***

- **Lettore di schermo** - Usa TalkBack (*Android*) o VoiceOver (*iOS*) per una migliore interazione con la mappa.
- **Navigazione audio** - Abilita l'annuncio automatico per ricevere indicazioni vocali mentre lo schermo è spento.
- **Feedback aptico** - Ideale per ambienti a bassa visibilità o quando le guide audio non sono pratiche.


### Stile direzione {#direction-style}

L'impostazione **Stile direzione** definisce come vengono presentate le istruzioni di navigazione:

- Laterale (8 direzioni) – utilizza direzioni classiche sinistra/destra o cardinali/intercardinali.
- Orario (12 direzioni) – utilizza guide basate sul quadrante dell'orologio, come “alle 3 in punto” o “alle 10 in punto”.

Questa funzione è progettata per migliorare la consapevolezza spaziale, specialmente per gli utenti ipovedenti che preferiscono l'orientamento basato sull'orologio.

Per abilitare:
*Menu* → *Plugin* → *Accessibilità* → *Impostazioni* → *Stile direzione* → scegli **Laterale** o **Orario**.

:::info nota
Lo Stile direzione è un'opzione indipendente. Non è collegato all'Annuncio automatico intelligente e funziona indipendentemente dal fatto che l'Annuncio automatico intelligente sia abilitato.
:::

## Articoli correlati {#related-articles}

- [Interagire con la mappa](../../user/map/interact-with-map.md)
- [Impostazioni globali](../../user/personal/global-settings.md)
- [Mappe vettoriali (Stili mappa)](../../user/map/vector-maps.md)