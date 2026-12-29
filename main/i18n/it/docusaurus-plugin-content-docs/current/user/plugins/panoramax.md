---
source-hash: 0777f7978057e45db06348c7727c8588a1deffed11152e596787dc4b192770c9
sidebar_position: 13.5
title:  Panoramax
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

<InfoAndroidOnly />

## Panoramica {#overview}

Il plugin Panoramax mostra le immagini a livello stradale di [Panoramax](https://panoramax.xyz/) come livello sulla mappa di OsmAnd. Panoramax è una piattaforma federata in cui i contributori condividono foto a livello stradale con licenza aperta. Il livello mostra dove sono già state scattate delle foto, così puoi vedere in anteprima un luogo prima di andarci o pianificare dove occorre ancora registrare nuove immagini.

Per visualizzare il livello e le foto è necessaria una connessione a Internet.

Le foto collegate a un PDI in OpenStreetMap con il tag [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax) vengono mostrate nella sezione [Foto online](../map/popular_places.md#online-photos) del menu contestuale del PDI, anche quando il plugin Panoramax è disabilitato.


## Parametri di configurazione richiesti {#required-setup-parameters}

Per visualizzare le immagini a livello stradale di Panoramax sulla mappa di OsmAnd:

1. Abilita il [plugin Panoramax](../plugins/index.md#enable--disable) nella sezione *Plugin* del *Menu principale*.
2. Attiva il [livello Panoramax](#enable-layer) per il profilo richiesto nel menu *Configura mappa*.


## Livello mappa {#map-layer}

![Livello Panoramax sulla mappa Android](@site/static/img/plugins/panoramax/panoramax_map_layer_andr.webp)

Il livello Panoramax compare sulla mappa quando ingrandisci fino al livello stradale:

- **Linee viola** — sequenze, i percorsi lungo i quali è stata scattata una serie di foto.
- **Punti** — singole foto. Compaiono sulle linee quando ingrandisci ulteriormente.

Tocca un punto per aprire la foto nel [visualizzatore di foto di Panoramax](#photo-viewer). Se il punto di una foto si sovrappone a un altro oggetto sulla mappa, seleziona *<Translate android="true" ids="panoramax_image"/>* dall'elenco degli oggetti in quella posizione.


### Abilitare il livello {#enable-layer}

![Livello Panoramax in Configura mappa Android](@site/static/img/plugins/panoramax/panoramax_configure_map_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/>*

Per visualizzare il livello, attiva la riga **<Translate android="true" ids="panoramax"/>** nella sezione *Mostra* del menu [Configura mappa](../map/configure-map-menu.md). Il livello si attiva o disattiva separatamente per ogni profilo.

Tocca il pulsante con i tre punti (&#8285;) accanto alla riga per aprire le [impostazioni del livello](#data-filtering).


### Filtrare i dati {#data-filtering}

![Filtri Panoramax Android](@site/static/img/plugins/panoramax/panoramax_filters_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/> → &#8285;*

Puoi filtrare il livello per mostrare solo le foto che ti servono:

- **<Translate android="true" ids="street_level_imagery"/>** — mostra o nasconde il livello Panoramax sulla mappa.
- **<Translate android="true" ids="mapillary_menu_title_username"/>** — mostra solo le foto scattate dal contributore selezionato. Inizia a digitare un nome utente e sceglilo tra i suggerimenti. Se non viene trovato alcun contributore con questo nome, compare il messaggio *<Translate android="true" ids="wrong_user_name"/>*.
- **<Translate android="true" ids="shared_string_date"/>** — mostra solo le foto scattate nel periodo selezionato. Imposta le date *<Translate android="true" ids="mapillary_menu_date_from"/>* e *<Translate android="true" ids="shared_string_to"/>*.
- **<Translate android="true" ids="mapillary_menu_title_pano"/>** — mostra solo le foto a 360°.
- **<Translate android="true" ids="mapillary_menu_title_tile_cache"/>** — tocca **<Translate android="true" ids="shared_string_reload"/>** per caricare i dati aggiornati del livello. I filtri selezionati vengono mantenuti.

Tocca **<Translate android="true" ids="shared_string_apply"/>** per mostrare sulla mappa le foto filtrate, oppure **<Translate android="true" ids="shared_string_reset"/>** per cancellare tutti i filtri. I filtri sono gli stessi per tutti i profili e vengono mantenuti dopo il riavvio dell'app.


## Visualizzatore di foto {#photo-viewer}

![Visualizzatore di foto Panoramax Android](@site/static/img/plugins/panoramax/panoramax_photo_viewer_andr.webp)

Quando tocchi il punto di una foto sulla mappa, la foto si apre sopra la mappa. Nel visualizzatore di foto puoi:

- Passare alla foto precedente o successiva della sequenza, oppure riprodurre la sequenza.
- Vedere l'autore, la data in cui la foto è stata scattata e la sua licenza.
- Trascinare una foto a 360° per guardarti intorno.

La foto selezionata è contrassegnata sulla mappa. L'indicatore mostra dove è stata scattata la foto e il suo cono mostra la direzione di visuale. Quando passi da una foto all'altra o ruoti una foto a 360°, l'indicatore segue la visuale.

Per aprire la foto sul sito web di Panoramax, tocca il pulsante con i tre punti (&#8285;) e seleziona **<Translate android="true" ids="open_panoramax"/>**.

**Nota:** senza connessione a Internet, il visualizzatore mostra il messaggio *<Translate android="true" ids="panoramax_no_internet_desc"/>* Tocca **<Translate android="true" ids="retry"/>** dopo il ripristino della connessione.


## Azione rapida {#quick-action}

L'[azione rapida](../widgets/quick-action.md) **Mostra / Nascondi Panoramax** attiva o disattiva il livello Panoramax con un solo tocco. La trovi nella categoria *Configura mappa* delle azioni rapide.


## Articoli correlati {#related-articles}

- [Foto online](../map/popular_places.md#online-photos)
- [Mapillary](./mapillary.md)
- [Configura mappa](../map/configure-map-menu.md)
- [Azione rapida](../widgets/quick-action.md)