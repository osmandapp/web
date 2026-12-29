---
source-hash: 49218729ce88664e35e76195c919dbc5fc8f3c67e025fbb2cf049843c2190bc8
sidebar_position: 10
sidebar_label:  Cerca
title: Cerca sul sito web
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

Il **menu Cerca** è accessibile dal pannello laterale o dall'icona di ricerca 🔍 sulla mappa. Contiene:

- [Barra di ricerca](#search-bar). Inserisci parole chiave per cercare luoghi specifici, punti di interesse, preferiti o tracce. 
- [Sezione Categorie](#categories). Sfoglia le opzioni categorizzate per facilitare la ricerca di PDI.  
- [Sezione Esplora](#explore). Visualizza PDI popolari per il centro della mappa attuale ed esplora luoghi con foto sulla mappa.

![Menu di ricerca](@site/static/img/web/search.png)

## Opzioni di ricerca {#search-options}

### Barra di ricerca {#search-bar}

Usa la **Barra di ricerca** per trovare luoghi specifici, punti di interesse, [preferiti](../web/web-favorites.md) e [tracce](../web/web-tracks.md) per nome. Fai clic sull'icona di ricerca, inserisci la tua query e seleziona un risultato dall'elenco. Selezionando un PDI si apre il [Menu contestuale PDI](#poi-context-menu), mentre selezionando un preferito o una traccia si aprono i relativi dettagli, dove puoi visualizzare le informazioni e utilizzare azioni rapide.

Puoi anche combinare più parti in una sola query. Inserisci una categoria o un marchio insieme al nome di un luogo, ad esempio `Hotel Berlin` o `Billa Bratislava`, per trovare i PDI corrispondenti in quel luogo. Inserisci due categorie oppure una categoria e una proprietà, ad esempio `Fuel Diesel` o `Cafe Vegan`, per trovare i luoghi che corrispondono a entrambe.

Se cerchi per nome di categoria, il primo risultato potrebbe mostrare la categoria PDI corrispondente. I nomi delle categorie possono essere inseriti in lingue diverse, ad esempio `bank` o `банк`. Fai clic sulla categoria per aprire la vista [Ricerca per categorie](#categories).

![Opzioni di ricerca](@site/static/img/web/search_bar.png)

### Categorie {#categories}

Usa **Categorie** per sfogliare i PDI per tipo e visualizzarli sulla mappa. Il menu mostra sei categorie popolari per un accesso rapido. Se hai bisogno di più opzioni, fai clic su Mostra tutto per aprire l'elenco completo di 18 categorie disponibili. Selezionando una categoria vengono visualizzati i PDI corrispondenti sulla mappa; selezionando un PDI si apre il [Menu contestuale PDI](#poi-context-menu).

![Opzioni di ricerca](@site/static/img/web/search_categories.png)

### Esplora {#explore}

La sezione **Esplora** mostra [luoghi popolari](https://osmand.net/docs/user/map/popular_places) con foto direttamente sulla mappa. Crea un elenco di PDI per il centro della mappa attuale (ordinato per popolarità) e visualizza gli stessi luoghi come marcatori fotografici sulla mappa. Le immagini di anteprima e le informazioni sui PDI sono basate su Wikidata/Wikimedia e fonti correlate quando disponibili.

Apri la scheda di ricerca per accedere a Esplora — i risultati di Esplora vengono visualizzati automaticamente sulla mappa. Usa Mostra tutto per aprire l'elenco completo delle categorie Esplora. Puoi affinare ciò che appare nell'elenco e sulla mappa usando Filtri, che apre il menu delle categorie Esplora. Selezionando un PDI dall'elenco o sulla mappa si apre il [Menu contestuale PDI](#poi-context-menu).

![Opzioni di ricerca](@site/static/img/web/search_explore.png) ![Opzioni di ricerca](@site/static/img/web/explore_filters.png)

## Menu contestuale PDI {#poi-context-menu}

Indipendentemente dall'opzione di ricerca che usi (Barra di ricerca, Categorie o Esplora), selezionando un PDI sulla mappa o nell'elenco dei risultati si apre il Menu contestuale PDI. Il menu contestuale è il luogo principale per visualizzare le informazioni sui PDI ed eseguire azioni comuni. Combina i dettagli sui PDI (come posizione e dati correlati) con azioni rapide (ad esempio, salvare, condividere o avviare la pianificazione del percorso e la navigazione).

Per tornare all'elenco dei risultati, fai clic su *Indietro*. Per chiudere il menu, fai clic su *Chiudi* o premi Esc. La chiusura del menu cancella la ricerca, quindi la volta successiva Cerca si aprirà senza i risultati precedenti. La mappa rimane nella posizione corrente.

### Dettagli PDI {#poi-details}

Il **Menu contestuale PDI** visualizza informazioni chiave sul luogo selezionato e fornisce link basati sui dati OSM e Wikimedia/Wikidata disponibili:
- **Nome e icona** — mostra il nome del PDI e la sua icona.
- **Distanza e direzione** — mostra la distanza e la direzione verso il PDI.
- **Posizione** — visualizza le coordinate del PDI.
- **Orari di apertura** — mostra gli orari di apertura analizzati dai [dati OSM](https://wiki.openstreetmap.org/wiki/Key:opening_hours). Lo stato attuale e tutti gli orari sono mostrati nell'ora locale del luogo, indipendentemente dal fuso orario del browser. Lo stato viene aggiornato ogni volta che apri il Menu contestuale PDI (ad esempio, `Open until 19:00`, `Opens at 14:00` o `Opens tomorrow at 08:30`), e l'orario completo è mostrato di seguito.
- **Natale: orari di apertura** — mostra gli orari di apertura di un evento natalizio, come un mercatino di Natale, con il periodo dell'evento nella riga successiva. Se gli orari non possono essere riconosciuti completamente, vengono mostrati come memorizzati in [OpenStreetMap](https://wiki.openstreetmap.org/wiki/Key:xmas:opening_hours). Questi orari non influiscono sullo stato di apertura o chiusura del luogo.
- **Descrizione** — fornisce informazioni aggiuntive sul PDI quando disponibili (ad esempio, da Wikipedia).
- **Fotografie online** — mostra foto Wikimedia relative al PDI quando disponibili. Seleziona Mostra tutto per aprire la Galleria fotografica. Seleziona una foto per aprirla nella galleria (modalità Apri foto).
- **Dati oggetto** — informazioni aggiuntive sul PDI, inclusi tag OSM e altri dettagli come contatti, link social, link a Wikipedia e Wikivoyage, descrizioni e iscrizioni (quando disponibili).
- **ID OSM** — l'identificatore OpenStreetMap del PDI.
- **Coordinate** — seleziona le coordinate per copiarle.

![Menu contestuale PDI](@site/static/img/web/poi_context_menu_new.png)

### Azioni PDI {#poi-actions}

Il **Menu contestuale PDI** include pulsanti di azione per attività comuni. Usa queste azioni rapide per salvare un luogo, condividerlo o avviare la pianificazione del percorso e la navigazione:
- **Aggiungi preferito** — salva il PDI nei tuoi [Preferiti](../web/web-favorites.md#favorites-actions).
- **Condividi** — genera un link condivisibile che apre il PDI direttamente in OsmAnd Web. Il link include il nome del PDI, il tipo e le coordinate (pin).
- **Indicazioni da** — imposta il PDI selezionato come punto di partenza e apre il pannello del percorso in modo da poter scegliere una destinazione e un profilo.
- **Navigazione** — imposta il PDI selezionato come punto di destinazione per la [navigazione](../web/web-navigation.md#start-a-route).

### Galleria fotografica {#photo-gallery}

Fai clic su ***Mostra tutto*** nella sezione **Fotografie online** del Menu contestuale PDI per aprire la *Galleria fotografica* per il PDI selezionato. La galleria ti permette di sfogliare tutte le foto disponibili. Fai clic su una foto per aprirla in una vista più grande (modalità Apri foto). Usa Indietro per tornare al Menu contestuale PDI.

I dettagli della foto includono:
- **Data**. La data in cui la foto è stata scattata o caricata.  
- **Autore**. Il nome dell'autore della foto.  
- **Licenza**. Dettagli sui diritti di utilizzo della foto.  
- **Descrizione**. Informazioni aggiuntive sulla foto.

![Galleria fotografica](@site/static/img/web/poi_photo.png)


## Articoli correlati {#related-articles}

- [Cerca tutto](../search/search-all.md)
- [Cerca PDI](../search/search-poi.md)
- [Mappa](../web/web-map.md)