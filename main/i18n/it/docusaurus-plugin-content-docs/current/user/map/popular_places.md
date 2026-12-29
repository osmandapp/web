---
source-hash: f068bb5dc323d7b7970101a3c90698cfceebd7d73937c5a17768ba1d34afd5bf
sidebar_position: 8
title: Luoghi Popolari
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

:::tip Acquisto
Luoghi Popolari è una [funzionalità a pagamento](../purchases/index.md).  
:::

La funzione **Luoghi Popolari** di OsmAnd evidenzia punti di riferimento e attrazioni importanti utilizzando dati strutturati aperti da [Wikidata](https://www.wikidata.org) e [Wikipedia](https://www.wikipedia.org/). Aiuta gli utenti a esplorare destinazioni famose con descrizioni multilingue e foto.

Ogni luogo incluso in questa funzione è collegato a un **ID Wikidata**, che consente a OsmAnd di visualizzare nomi verificati, immagini di anteprima e collegamenti ad articoli di Wikipedia. Questo strumento **non** mostra tutti i punti di OpenStreetMap (OSM). È limitato ai POI con riferimenti a Wikidata.

Attualmente, il database curato include circa **50.000 a 150.000 luoghi tra i più votati** a livello globale, selezionati da oltre **1 milione** di oggetti Wikidata + OSM.

:::note
*Questa è la prima versione della funzione Luoghi Popolari. I feedback sono benvenuti su [GitHub](https://github.com/osmandapp/OsmAnd)*.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Luoghi popolari](@site/static/img/map/popular_places/popular_places.png) ![Luoghi popolari](@site/static/img/map/popular_places/popular_places_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Luoghi popolari](@site/static/img/map/popular_places/popular_places.webp) ![Luoghi popolari](@site/static/img/map/popular_places/popular_places_1.webp)

</TabItem>

</Tabs>


## Fonti dei dati {#data-sources}

I **Luoghi Popolari** si basano su contenuti strutturati provenienti da [Wikidata](https://www.wikidata.org) e [Wikipedia](https://www.wikipedia.org/).

Vengono visualizzati solo i POI con un **ID Wikidata** collegato. Questi ID collegano gli oggetti della mappa a nomi, descrizioni e immagini verificate.

È possibile visualizzare il link di Wikidata direttamente nel [Menu Contestuale della Mappa](../map/map-context-menu.md). Toccando il tag Wikidata si apre la pagina completa dell'oggetto sul sito web di Wikidata.

Le immagini e altri contenuti basati su Wikidata nei Luoghi Popolari vengono aggiornati secondo una pianificazione e potrebbero non apparire immediatamente dopo le modifiche in Wikidata o Wikimedia Commons. Frequenza di aggiornamento attuale: due volte al mese — il **10** e il **20**.

Scopri come trovare un ID Wikidata: [Wikipedia: Finding a Wikidata ID](https://en.wikipedia.org/wiki/Wikipedia:Finding_a_Wikidata_ID)


## Come si usa {#how-to-use}

La funzione **Luoghi Popolari** include sia un elenco curato di punti di riferimento nelle vicinanze, sia un livello di POI basati su Wikipedia sulla mappa.

Ci sono due modi principali per accedere a questa funzione:

- **Versione gratuita**  
  Accesso tramite [Ricerca](#explore-in-search) per esplorare i luoghi vicini in una visualizzazione a elenco.  
  Vai a: *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>* 
  
  Questa lista Esplora mostra luoghi Wikipedia/Wikidata classificati per popolarità vicino a te e funziona online. Su Android, visualizza fino a 50 luoghi. Poiché i risultati Esplora/Wikipedia sono classificati per rating, l'ordinamento in questi risultati potrebbe differire dalla ricerca POI regolare.

- **Versioni a pagamento** *(Maps+ e OsmAnd Pro)*  
  Abilita la sovrapposizione visiva in [Configura Mappa](#enable-layer).  
  Vai a: *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*

  In questa modalità, i POI popolari appaiono direttamente sulla mappa con anteprime in miniatura e contenuti di Wikipedia.

  È possibile passare da una fonte Wikipedia **online** a una **offline** nelle impostazioni di sovrapposizione. Per saperne di più, consultare la sezione [Abilita Livello](#enable-layer).


## Esplora nella Ricerca {#explore-in-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Vai a: *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>*

![Modalità Esplora](@site/static/img/map/popular_places/popular_places_search.webp) ![Modalità Esplora](@site/static/img/map/popular_places/popular_places_search_2.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Vai a: *<Translate ios="true" ids="shared_string_search,shared_string_explore,popular_places_nearby"/>*

![Modalità Esplora iOS](@site/static/img/search/history_search_new_ios.webp) ![Modalità Esplora iOS](@site/static/img/search/popular_places_ios.webp)

</TabItem>

</Tabs>

La sezione **<Translate android="true" ids="popular_places_nearby"/>** mostra i punti di riferimento più votati vicino alla tua posizione attuale. Ogni elemento include:

- Nome del luogo.
- Breve descrizione.
- Tag della categoria POI.
- Distanza e direzione.
- Immagine in miniatura (se disponibile).

Su Android, la sezione mostra un elenco scorrevole. Tocca **Mostra tutto** per visualizzare l'elenco completo, o **Mostra sulla mappa** per visualizzare tutti i POI elencati sulla mappa.

Su iOS, la sezione mostra 3 luoghi. Tocca *Mostra tutto* per aprire la schermata *Luoghi popolari*. Qui è possibile cercare nell'elenco per nome, ordinare i luoghi per *Rilevanza* o *Il più vicino* e toccare *Mostra sulla mappa* per visualizzare i luoghi sulla mappa. Le schede in questa schermata mostrano anche l'indirizzo, gli orari di apertura e una descrizione.

Toccando un luogo qualsiasi si apre il [menu contestuale del POI](./map-context-menu.md), dove è possibile visualizzare in anteprima le foto e accedere ai relativi [contenuti di Wikipedia](../plugins/wikipedia.md).

:::tip
La modalità Esplora basata sulla ricerca funziona **solo online** nella versione gratuita.  
Per utilizzarla **offline**, è necessario un abbonamento a [Maps+ o OsmAnd Pro](../purchases/index.md) e aver scaricato le [mappe di Wikipedia](../plugins/wikipedia.md).
:::


## Abilita Livello {#enable-layer}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Vai a: *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*

![Menu luoghi popolari](@site/static/img/map/popular_places/popular_places_menu.png)

</TabItem>

<TabItem value="ios" label="iOS">

Vai a: *<Translate ios="true" ids="shared_string_menu,configure_map"/> → Luoghi popolari (Wikipedia)*

![Menu luoghi popolari](@site/static/img/map/popular_places/popular_places_menu_ios.png)

</TabItem>

</Tabs>

La funzione **Luoghi Popolari (Wikipedia)** è disponibile nel menu [Configura Mappa](./configure-map-menu.md). Per visualizzare i luoghi popolari direttamente sulla mappa, abilita il livello POI con i dati di Wikipedia utilizzando le immagini di Wikidata.

Prima di utilizzare questa funzione:

- Assicurati che il [Plugin Wikipedia](../plugins/wikipedia.md) sia abilitato.
- Scarica i dati di Wikipedia per la tua regione se vuoi usarli offline.

### Opzioni Livello {#layer-options}

Una volta abilitate, diventano disponibili le seguenti opzioni:

- **<Translate android="true" ids="poi_osmwiki"/>** – Attiva/disattiva i POI di Wikipedia sulla mappa.

- **Fonte POI** – Passa da:
  - Modalità *Solo Offline* — utilizza i dati della mappa Wikipedia scaricati per la tua regione. 
  - Modalità *Solo Online* — carica luoghi e anteprime delle immagini online. I risultati online potrebbero dipendere dalle impostazioni di lingua selezionate.

- **<Translate android="true" ids="shared_string_language"/>** – Seleziona la lingua per le descrizioni di Wikipedia.

- **<Translate android="true" ids="show_image_previews"/>** – Mostra le anteprime delle immagini da Wikidata accanto ai POI. Se le anteprime delle immagini sono disabilitate, i Luoghi Popolari vengono mostrati con icone invece di miniature sulla mappa. Le anteprime delle immagini utilizzano immagini collegate a Wikidata/Wikipedia: in modalità *Solo Offline* le anteprime dipendono dai dati Wikipedia scaricati, mentre in modalità *Solo Online* le anteprime vengono recuperate online.

Toccando un POI sulla mappa si apre il [menu contestuale del POI](./map-context-menu.md), dove è possibile visualizzare [foto online](#online-photos) e accedere agli [articoli di Wikipedia](../plugins/wikipedia.md) collegati.


## Foto online {#online-photos}

*<Translate android="true" ids="help_article_map_map_context_menu_name,online_photos"/>*

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu contestuale Foto online Android](@site/static/img/map/popular_places/online_photos_android.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu contestuale Foto online iOS](@site/static/img/map/popular_places/online_photos_ios.png)

</TabItem>

</Tabs>

Questa è una sezione all'interno del [menu contestuale del POI](./map-context-menu.md) che mostra un'anteprima fotografica del Luogo Popolare (Wikipedia) selezionato e le foto collegate al POI in OpenStreetMap. Una foto dal tag [`mapillary`](https://wiki.openstreetmap.org/wiki/Key:mapillary) del POI viene mostrata per prima, anche quando il [plugin Mapillary](../plugins/mapillary.md) è disabilitato. Su Android, le foto dal tag [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax) vengono dopo, quindi l'ordine è Mapillary, Panoramax, Wikimedia. Se il tag `panoramax` elenca più foto, vengono mostrate tutte. È possibile scorrere orizzontalmente per sfogliare le foto disponibili, o toccare una qualsiasi immagine per aprirla in [modalità a schermo intero](#gallery).

Le immagini visualizzate online vengono memorizzate automaticamente in cache per l'accesso offline. Le foto memorizzate in cache mostrano un piccolo badge offline nell'angolo. La griglia di anteprima si adatta alla dimensione dello schermo su iPadOS e macOS, garantendo un layout confortevole delle immagini su display più grandi. OsmAnd evita anche di attivare richieste di rete ripetute quando la sezione Foto Online viene chiusa e annulla le richieste precedenti quando si passa rapidamente tra diversi POI.

### Galleria {#gallery}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu Galleria – Android](@site/static/img/map/gallery_menu_android.png)
![Menu Galleria – Android](@site/static/img/map/gallery_menu_android_1_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu Galleria – iOS](@site/static/img/map/gallery_menu_ios.png)
![Menu Galleria – iOS](@site/static/img/map/gallery_menu_ios_1.png)

</TabItem>

</Tabs>

Il **Menu Galleria** può visualizzare fino a **100 immagini** relative al punto di interesse selezionato. Per visualizzare queste immagini, tocca **Mostra tutto** (Android) / **Visualizza tutto** (iOS). È possibile scorrere tutte le foto disponibili. Toccando brevemente una foto si apre una vista dettagliata che mostra: *Descrizione (fino a due righe, solo Android)*, *Nome*, *Data di aggiunta*, *Autore*, *Licenza*.

Su iOS, iPadOS e macOS, è possibile navigare tra le foto utilizzando i tasti della tastiera (←/→ per spostarsi tra le immagini, Enter/Spazio per aprire).

È inoltre possibile eseguire le seguenti azioni su ogni foto:

- **Condividi**  
  Condividi l'immagine selezionata utilizzando qualsiasi app compatibile installata sul tuo dispositivo (ad es. messaggistica, e-mail o social media). Il contenuto condiviso include l'immagine e il link alla sua fonte (se disponibile).

- **Dettagli**  
  Apre una vista dettagliata che mostra i metadati dell'immagine, tra cui: *Descrizione (testo completo)*, *Nome*, *Data di aggiunta*, *Autore*, *Licenza*, *Fonte* e *Link diretto*. Su Android, le foto Mapillary e Panoramax mostrano *Autore*, *Aggiunta* (la data di scatto), *Fonte*, *Licenza* e un *Link* alla pagina della foto su [Mapillary](https://www.mapillary.com/) o [Panoramax](https://panoramax.xyz/). Le foto a 360° di Panoramax vengono mostrate piatte in OsmAnd. Per ruotarle, aprire la pagina della foto tramite il *Link*.

  **Nota:** La lingua della descrizione dipende dalla lingua di visualizzazione dell'applicazione. Se la descrizione nella lingua selezionata non è disponibile, OsmAnd mostra la versione in inglese o la prima traduzione disponibile.

- **Apri nel browser**  
  Lancia la pagina di origine dell'immagine (solitamente su [Wikimedia Commons](https://commons.wikimedia.org/), o la pagina del visualizzatore di foto per le foto Mapillary e Panoramax) nel tuo browser predefinito. Ciò consente di visualizzare l'immagine completa, le informazioni sulla licenza e i contenuti correlati.

- **Scarica**  
  Salva l'immagine nella memoria del tuo dispositivo. L'immagine scaricata si trova nella cartella Download predefinita del dispositivo e può essere consultata offline.

**Nota:** Il download salva l'immagine nello storage del dispositivo per un uso offline permanente, mentre le foto memorizzate in cache vengono salvate automaticamente e disponibili offline solo all'interno dell'app.


## Articoli Correlati {#related-articles}

- [Menu contestuale della mappa](./map-context-menu.md)
- [Configura Mappa](./configure-map-menu.md)
- [Ricerca POI](../search/search-poi.md)
- [Plugin Wikipedia](../plugins/wikipedia.md)