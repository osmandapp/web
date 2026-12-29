---
source-hash: 19d6ff7c55c3913d09f5ad722d1053eb202a843057869e98633ff5ce9589d713
sidebar_position: 6
title:  Ricerca Coordinate
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';


## Panoramica {#overview}

**La ricerca per coordinate di OsmAnd** consente di trovare una posizione specifica tramite latitudine e longitudine. Questo tipo di ricerca aiuta a identificare una posizione con precisione. È particolarmente utile per le aree che non dispongono di indirizzi precisi o per compiti geografici specifici come la creazione di geo-recinzioni o il posizionamento preciso in spazi aperti.

OsmAnd offre diversi modi per accedere allo *strumento di ricerca → [scheda Ricerca indirizzo](../search/search-address.md)*, dove si trova la **Ricerca coordinate**.

- Il [pulsante Cerca](../widgets/map-buttons.md#search) nella schermata dell'applicazione della mappa.
- Andare al *Menu principale di Android → Cerca → scheda Indirizzo → Ricerca coordinate*.
- Quando ci si prepara a iniziare un percorso, toccare *Navigazione → Imposta destinazione → Campo di ricerca → scheda Indirizzo → Ricerca coordinate*.  


## Come si usa {#how-to-use}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ricerca Coordinate Android](@site/static/img/search/coordinates_search_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Ricerca Coordinate iOS](@site/static/img/search/coordinates_search_ios.png)

</TabItem>

</Tabs>

Le coordinate possono essere inserite in qualsiasi formato disponibile, ma la posizione trovata viene visualizzata nei formati dell'elenco specificato in *Configura profilo → Impostazioni generali → Unità e formati*, con il formato primario per primo.

- Per utilizzare la ricerca per coordinate, è possibile digitarle singolarmente in ogni campo corrispondente, oppure incollare le coordinate precedentemente copiate nel campo di ricerca o inserirle in esso. L'applicazione chiede di selezionare una posizione adatta.
- La Ricerca coordinate converte automaticamente un formato di coordinate in un altro quando il formato specificato viene modificato nel campo con il loro elenco.
- Toccando la posizione suggerita si apre il [menu contestuale della mappa](../map/map-context-menu.md#select-any-point-long-tap).
- Maggiori informazioni sono disponibili qui [Coordinate geografiche](https://en.wikipedia.org/wiki/Geographic_coordinate_system).


**Ambito della funzione di ricerca per coordinate**:

- *Posizione precisa*. La ricerca per coordinate fornisce una posizione accurata. È possibile inserire coordinate precise ottenute, ad esempio, da altre fonti come una mappa, un dispositivo GPS o servizi online.
- *Luoghi senza indirizzo*. Le coordinate sono particolarmente utili quando si tratta di luoghi che non hanno un indirizzo esatto o quando l'indirizzo è sconosciuto. Ad esempio, può trattarsi di un'area remota, di un punto in mare o della cima di una montagna. Inserendo le coordinate, è possibile trovare e navigare verso tali luoghi senza dover conoscere l'indirizzo.
- *Condivisione della posizione*. La ricerca per coordinate offre un modo comodo per inserire le informazioni. È possibile inserire le coordinate manualmente o copiarle da altre fonti. Ciò può essere utile quando si condividono posizioni con altri o si utilizzano coordinate ottenute in precedenza.


## Formato delle coordinate {#coordinate-format}

Esistono diversi modi per inserire le coordinate per la ricerca. Per utilizzare ciascuno di essi, è molto importante seguire le regole di inserimento, altrimenti l'applicazione non sarà in grado di trovare la posizione.

### Coordinate Decimali {#decimal-coordinates}

![Ricerca Coordinate Android](@site/static/img/search/coordinates_search_degrees_andr.png)  

**<Translate android="true" ids="navigate_point_format_D"/>**. In questo formato, le coordinate di latitudine e longitudine sono scritte in formato decimale, ad esempio 52.37022° di latitudine e 4.89517° di longitudine per Amsterdam. Questo metodo di inserimento è facile da usare ed è il più comune. È possibile leggere di più sul formato delle coordinate decimali [qui](https://en.wikipedia.org/wiki/Decimal_degrees).  

- *Regole di inserimento*. Le coordinate di latitudine e longitudine sono scritte in formato decimale, dove la latitudine varia da -90 a 90 e la longitudine da -180 a 180.
- *Uso più comune*. Le coordinate decimali sono ampiamente utilizzate nelle applicazioni di navigazione, nei dispositivi GPS, nelle mappe web e in altri servizi di geo-posizionamento.  

### Gradi e Minuti {#degrees-and-minutes}

![Ricerca Coordinate Android](@site/static/img/search/coordinates_search_DM_andr.png)  

**<Translate android="true" ids="navigate_point_format_DM"/>**. In questo formato, le coordinate di latitudine e longitudine vengono registrate utilizzando gradi e minuti. Ad esempio, 37:46.29 di latitudine e -122:25.10 di longitudine per San Francisco. Questo formato può essere meno preciso e richiedere più tempo per l'inserimento.
- *Regole di inserimento*. Le coordinate di latitudine e longitudine sono scritte in un formato che utilizza gradi (:) e minuti (:).
- *Uso più comune*. Il formato DM si trova spesso nei sistemi di navigazione marittima, aviazione, astronomia e cartografia topografica.

### Gradi, Minuti e Secondi {#degrees-minutes-and-seconds}

![Ricerca Coordinate Android](@site/static/img/search/coordinates_search_DMS_andr.png)  

**<Translate android="true" ids="navigate_point_format_DMS"/>**. Il formato di coordinate DMS registra le coordinate geografiche in cui i valori sono espressi in gradi, minuti e secondi. I gradi (DDD) possono assumere valori da 0 a 180 per la longitudine e da 0 a 90 per la latitudine. I valori positivi indicano la longitudine est e la latitudine nord, mentre i valori negativi indicano la longitudine ovest e la latitudine sud. I minuti (MM) possono assumere valori da 0 a 59. I secondi (SS.S) rappresentano la frazione decimale di un secondo e possono anch'essi variare da 0 a 59,9.
- *Regole di inserimento*. Le coordinate di latitudine e longitudine sono scritte in un formato che utilizza gradi (:), minuti (:) e secondi (.).
- *Uso più comune*. Il formato DMS è ampiamente utilizzato in geodesia, applicazioni di navigazione, cartografia, astronomia e altri campi in cui è richiesta un'espressione più dettagliata delle coordinate di posizione.

### Sistema Universal Transversal Mercator {#universal-transversal-mercator-system}

![Ricerca Coordinate Android](@site/static/img/search/coordinates_search_UTM_andr.png)  

**<Translate android="true" ids="navigate_point_format_utm"/>**. In questo formato, le coordinate sono specificate utilizzando la zona UTM, le direzioni Est e Nord. Ad esempio, per Amsterdam, le coordinate potrebbero essere approssimativamente le seguenti: zona 31, direzione Est 581000, direzione Nord 5809000. L'inserimento di coordinate in formato UTM può richiedere una certa familiarità con il sistema ed essere più complesso di altri formati, ma fornisce una buona precisione e soddisfa gli standard globali di geo-posizionamento. È possibile leggere di più sul formato UTM [qui](https://en.wikipedia.org/wiki/Universal_Transverse_Mercator_coordinate_system).
- *Regole di inserimento*. Le coordinate sono registrate in un formato che utilizza la zona UTM e gli scostamenti Est e Nord.
- *Uso più comune*. Il formato UTM è spesso utilizzato in topografia, cartografia e sistemi informativi geografici per la misurazione e la navigazione.

### Open Location Code {#open-location-code} 

![Ricerca Coordinate Android](@site/static/img/search/coordinates_search_OLC_andr.png)  

**<Translate android="true" ids="navigate_point_format_olc"/>**  ((OLC) - 9F2X4WFJ+7W (Open Location Code rappresenta un'area di 9m x 14m)), noto anche come **Plus Code**, è un sistema di codifica della posizione globale. È una combinazione di lettere e numeri per indicare la latitudine e la longitudine di qualsiasi luogo del pianeta. Esempio di un codice OLC per Amsterdam: 9F3WCVWG+FP. In questo esempio, "9F3WCVWG" indica una griglia grossolana e "+FP" specifica una posizione all'interno di quell'area. Per saperne di più [qui](https://en.wikipedia.org/wiki/Open_Location_Code).
- *Regole di inserimento*.  
     - Il codice OLC è composto da 4 a 14 caratteri, che possono essere lettere da "C" a "Z" (ad eccezione di "I" e "O") e numeri da "2" a "9".
     - Il codice inizia con un prefisso globale che indica un continente o un'area.
     - Seguono gruppi di caratteri separati da punti. Ogni gruppo rappresenta un'area più ristretta.
    - Per chiarire la posizione, lettere e cifre sono integrate da altri caratteri nel codice OLC.  
- *Uso più comune*. L'OLC è spesso utilizzato in aree in cui non sono disponibili indirizzi precisi o sono difficili da determinare, come aree remote, deserti o oceani. È anche ampiamente utilizzato in applicazioni e servizi relativi al geo-posizionamento, alla consegna, ai servizi di emergenza e ad altre aree in cui è richiesta una localizzazione precisa senza l'uso di indirizzi tradizionali.

### Military Grid Reference System {#military-grid-reference-system}

![Ricerca Coordinate Android](@site/static/img/search/coordinates_search_MGRS_andr.png)  

**<Translate android="true" ids="navigate_point_mgrs"/>**. Si tratta di un sistema di coordinate spesso utilizzato in applicazioni militari. Si basa sul sistema UTM ed è integrato da un'ulteriore griglia di quadrati. Un esempio di coordinate in formato MGRS per una località in Australia può essere il seguente: 55HBE1234567890. In questo esempio, "55H" rappresenta la zona MGRS e "BE" il quadrato in cui si trova la località. "123456" rappresenta lo scostamento verso est e "7890" rappresenta lo scostamento verso nord all'interno di quel quadrato. Le MGRS sono ampiamente utilizzate in aree che richiedono un'elevata precisione e georeferenziazione. Sono particolarmente utili in ambienti in cui gli indirizzi possono non essere chiari o disponibili, come le operazioni militari o le spedizioni in aree remote. È possibile leggere di più sul formato MGRS [qui](https://en.wikipedia.org/wiki/Military_Grid_Reference_System).  
- *Regole di inserimento*. Le coordinate sono costituite da una zona MGRS, un quadrato e altre due cifre che indicano gli scostamenti est e nord.
- *Uso più comune*. Il formato MGRS è ampiamente utilizzato nella navigazione e nelle comunicazioni militari e può essere utile anche per gli appassionati di outdoor e gli escursionisti.

### Griglia Svizzera {#swiss-grid}

![Ricerca Coordinate Android](@site/static/img/search/coordinates_search_Swiss_andr.png)  

**Sistema di coordinate svizzero**. La Griglia Svizzera (CH1903) e la Griglia Svizzera (CH1903+) sono sistemi di coordinate ampiamente utilizzati in Svizzera per il posizionamento. Entrambi i formati si basano sul sistema CH1903, introdotto nel 1903 e basato sulla proiezione della Griglia Internazionale Svizzera. Esempio di coordinate in formato Griglia Svizzera (CH1903) — Est: 600000; Nord: 200000. In formato Griglia Svizzera (CH1903+) — Est: 600300; Nord: 200400. È possibile leggere di più sul sistema di coordinate geografiche della Griglia Svizzera [qui](https://en.wikipedia.org/wiki/Swiss_coordinate_system).  
 - *Regole di inserimento*.  
    - Le coordinate in formato CH1903 sono costituite da due componenti: Est e Nord.
    - La coordinata Est è espressa in metri da un punto chiamato Asse di Lucerna (zero Est).
    - La coordinata Nord è data in metri dall'equatore.
    - Il formato CH1903+ utilizza le stesse regole di inserimento del CH1903, ma con valori più precisi.
    - CH1903+ include correzioni per tenere conto degli spostamenti delle coordinate causati da cambiamenti nei movimenti tettonici in Svizzera.
- *Uso più comune*. I formati Griglia Svizzera (CH1903) e Griglia Svizzera (CH1903+) sono utilizzati in Svizzera per misurazioni geodetiche, cartografia, sistemi informativi geografici, edilizia e ingegneria. Questi formati forniscono un sistema di coordinate locale specifico per la Svizzera.

### Sistema Locator Maidenhead {#maidenhead-locator-system}

![Ricerca Coordinate Android](@site/static/img/search/coordinates_search_maidenhead.webp)

**Maidenhead**. Si tratta di un sistema di geocodifica utilizzato principalmente dagli operatori radioamatori. Codifica le posizioni geografiche in una breve sequenza di lettere e cifre, rendendolo comodo per identificare le posizioni e scambiare informazioni sulla posizione. Un esempio di coordinate in formato Maidenhead è KN29AS 19CX. La prima coppia di lettere identifica un campo grande, seguita da cifre e coppie di lettere aggiuntive che aumentano la precisione della posizione. È possibile leggere di più sul Maidenhead Locator System [qui](https://en.wikipedia.org/wiki/Maidenhead_Locator_System).  
- *Regole di inserimento*. Le coordinate sono costituite da coppie alternate di lettere e cifre. I localizzatori più lunghi forniscono una maggiore precisione posizionale.  
- *Uso più comune*. Il Maidenhead Locator System è ampiamente utilizzato dagli operatori radioamatori per la localizzazione delle stazioni, le comunicazioni radio e i concorsi.

Per ogni profilo è possibile impostare separatamente un elenco diverso di formati di coordinate. Per fare ciò, andare su *Impostazioni generali → [Formato coordinate](../personal/profiles.md#units--formats)*.


## Personalizza il formato delle coordinate {#customize-coordinate-format}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ricerca Coordinate Android](@site/static/img/search/customising_format.webp) ![Ricerca Coordinate Android](@site/static/img/search/searching_format.webp)

È possibile personalizzare l'elenco dei formati di coordinate disponibili per il profilo corrente.  
Andare su: *<Translate android="true" ids="shared_string_menu,configure_profile,general_settings_2,coordinates_format"/>*

</TabItem>

<TabItem value="ios" label="iOS">

![Ricerca Coordinate iOS](@site/static/img/search/customising_format_ios.webp) ![Ricerca Coordinate iOS](@site/static/img/search/searching_format_ios.webp)

È possibile personalizzare l'elenco dei formati di coordinate disponibili per il profilo corrente.  
Andare su: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,general_settings_2,units_and_formats,coords_format"/>*

</TabItem>

</Tabs>

Il primo formato dell'elenco è il formato **Primario**. Viene mostrato per primo nel [menu contestuale della mappa](../map/map-context-menu.md) ed è usato per impostazione predefinita nei [widget delle coordinate](../widgets/info-widgets.md#coordinates-widget).

In questa schermata è possibile:  
- Toccare il pulsante *Modifica* per impostare il formato delle coordinate primario, riordinare o rimuovere i formati di coordinate. Nell'elenco deve rimanere almeno un formato di coordinate.
- Toccare + per aggiungere un altro formato di coordinate. Nella schermata *Aggiungi formato* puoi cercare in un database di oltre 5.000 codici EPSG locali e nazionali per paese, nome o ID. Ogni formato aggiunto compare alla fine dell'elenco.
- Aprire il menu ⋮ per ripristinare l'elenco predefinito dei formati di coordinate o copiare i formati di coordinate da un altro profilo. 

Quando si cerca per coordinate, è possibile selezionare un formato di coordinate dall'elenco Recenti o toccare *Seleziona altro formato* per sfogliare tutti i sistemi di coordinate disponibili. È anche possibile cercare per nome del sistema di coordinate o codice EPSG. L'elenco *Recenti* mostra gli ultimi 5 formati aggiunti. Per i formati EPSG, i campi delle coordinate sono *Easting / X* e *Northing / Y*.


<!--

## Troubleshooting {#troubleshooting}

https://github.com/osmandapp/OsmAnd/issues/14081  

https://github.com/osmandapp/OsmAnd/issues/16114  

https://github.com/osmandapp/OsmAnd/issues/14081  

-->


## Articoli correlati {#related-articles}

- [Cerca tutto](./search-all.md)
- [Ricerca indirizzo](./search-address.md)
- [Inserimento Coordinate](../plan-route/coordinate-input.md)
- [Menu contestuale della mappa](../map/map-context-menu.md)
- [Widget informativi](../widgets/info-widgets.md)
- [Mappe vettoriali](../map/vector-maps.md)