---
source-hash: d133c22a33fd4d63a08daa811ecf1bf62fb966db490fca41322c51c064862c8f
sidebar_position: 6
title:  I miei luoghi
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

**I miei luoghi** è l'hub centrale dell'app OsmAnd per la gestione e la personalizzazione di tutti i dati personali. È possibile utilizzare questa sezione per organizzare [Punti preferiti](#favorites) contrassegnati come importanti o visitati di frequente. La scheda [Tracce](#tracks) consente di visualizzare, importare, registrare e creare file GPX per tenere una cronologia dettagliata dei propri percorsi e viaggi. È inoltre possibile gestire le [Modifiche OpenStreetMap](#openstreetmap-edits), facilitando il contributo ai miglioramenti e agli aggiornamenti delle mappe. Su Android, la scheda [File multimediali](#media) raccoglie in un unico posto tutte le foto, i video e le note audio, compresi i file multimediali registrati sulla mappa e quelli allegati ai preferiti. Su iOS, I miei luoghi fornisce anche l'accesso alle [Guide di viaggio](#travel-guides) salvate nei segnalibri, consentendo di organizzare e aprire rapidamente i contenuti di viaggio salvati.

## Menu I miei luoghi {#my-places-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Vai a: *<Translate android="true" ids="shared_string_menu,shared_string_my_places"/>*  

![I miei luoghi Android](@site/static/img/personal/my_places_android_new.png) ![Menu I miei luoghi Android](@site/static/img/personal/my_places_menu_android_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Vai a: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places"/>*  

![I miei luoghi iOS](@site/static/img/personal/my_places_ios_2.png)  ![Menu I miei luoghi iOS](@site/static/img/personal/my_places_menu_ios.webp)

</TabItem>

</Tabs>

I miei luoghi è organizzato per categorie. Seleziona una scheda per gestire i dati corrispondenti.

**Nota:** Tutti i dati memorizzati nel menu *I miei luoghi* possono essere spostati utilizzando un formato speciale `.osf` attraverso le applicazioni del dispositivo. Questo processo semplifica il salvataggio e il trasferimento dei dati tra i dispositivi e consente di condividerli con altri utenti di OsmAnd. 

### Preferiti {#favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Vai a: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Menu Preferiti Android](@site/static/img/personal/favorites_menu_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Vai a: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Menu Preferiti iOS](@site/static/img/personal/favorites_menu_tab_ios.webp)

</TabItem>

</Tabs>

I **Preferiti** consentono di aggiungere ai segnalibri luoghi importanti o visitati di frequente. Questi punti preferiti sono organizzati in cartelle e possono essere personalizzati con colori, forme e icone diverse. È possibile navigare rapidamente verso qualsiasi luogo preferito attraverso il menu **I miei luoghi** senza doverlo cercare ripetutamente.

Per istruzioni complete, consultare l'articolo [Preferiti](../personal/favorites.md).

### Tracce {#tracks}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Vai a: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_files"/>*

![I miei luoghi con tracce su Android](@site/static/img/personal/tracks/view_all_tracks_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Vai a: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_tracks"/>*

![I miei luoghi con tracce su iOS](@site/static/img/personal/tracks/my_places_tracks_menu_ios.webp)

</TabItem>

</Tabs>

Le **Tracce** offrono potenti strumenti per registrare, creare e gestire percorsi all'interno di OsmAnd. Possono essere utilizzate per la [navigazione](../navigation/setup/gpx-navigation.md), la [registrazione di viaggi](../plugins/trip-recording.md) o l'[integrazione](../personal/tracks/manage-tracks.md#import) di file GPX esterni.

Per una guida completa, consultare l'articolo [Gestisci Tracce](../personal/tracks/manage-tracks.md).

### Modifiche OpenStreetMap {#openstreetmap-edits}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Vai a: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Note OSM in I miei luoghi Android](@site/static/img/plugins/osm-editing/my_places_osm.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Vai a: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Note OSM in I miei luoghi iOS](@site/static/img/plugins/osm-editing/my_places_osm_ios.webp)

</TabItem>

</Tabs>

La funzione **Modifiche OpenStreetMap** di OsmAnd consente di contribuire alla comunità cartografica globale aggiungendo, modificando o commentando i dati della mappa.

Consultare il [plugin Modifica OSM](../plugins/osm-editing.md) per istruzioni passo-passo.

### File multimediali {#media}

<InfoAndroidOnly />

Vai a: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_media"/>*

![Scheda File multimediali in I miei luoghi](@site/static/img/personal/my_places_media_android.webp)

La scheda **File multimediali** mostra tutte le foto, i video e le note audio presenti in OsmAnd: le note registrate sulla mappa con il [plugin File multimediali](../plugins/audio-video-notes.md), i file allegati ai [preferiti](../personal/favorites.md#media) e i file multimediali allegati ai waypoint delle tracce mostrate sulla mappa.

**Ordinamento e visualizzazione.** Utilizzare i chip sopra l'elenco per modificare il modo in cui vengono visualizzati i file multimediali:

- **Ordinamento** — <Translate android="true" ids="gallery_sort_nearest"/>, <Translate android="true" ids="gallery_sort_last_modified"/>, <Translate android="true" ids="gallery_sort_name_a_z"/>, <Translate android="true" ids="gallery_sort_name_z_a"/>, <Translate android="true" ids="gallery_sort_newest_first"/>, <Translate android="true" ids="gallery_sort_oldest_first"/>, <Translate android="true" ids="gallery_sort_size_large_small"/>, <Translate android="true" ids="gallery_sort_size_small_large"/>, <Translate android="true" ids="gallery_sort_duration_long_short"/>, <Translate android="true" ids="gallery_sort_duration_short_long"/>.
- **<Translate android="true" ids="shared_string_grid"/>** — Passa dalla visualizzazione a elenco a quella a griglia e viceversa.
- **<Translate android="true" ids="shared_string_group"/>** — Raggruppa i file multimediali per tipo: <Translate android="true" ids="shared_string_photo"/>, <Translate android="true" ids="shared_string_video"/> e <Translate android="true" ids="shared_string_audio"/>.

Ogni elemento dell'elenco mostra un'anteprima, il nome del file, la data, la dimensione e la durata. L'ordine di questi dettagli segue l'ordinamento selezionato. La durata viene mostrata solo per audio e video. Se il file multimediale è allegato a un preferito o a una traccia, il relativo nome viene mostrato nella terza riga. Sotto l'elenco, un riepilogo mostra il numero di foto, video e note audio e la loro dimensione totale.

**Menu dell'elemento.** Toccare **⋮** accanto a un file multimediale per aprirne il menu:

- **<Translate android="true" ids="shared_string_view"/>** — Apre il file multimediale in un visualizzatore a schermo intero. L'audio viene riprodotto automaticamente.
- **<Translate android="true" ids="shared_string_show_on_map"/>** — Centra la mappa sulla posizione del file multimediale. Disponibile solo per i file con coordinate.
- **<Translate android="true" ids="shared_string_details"/>** — Apre i [dettagli](#media) del file multimediale.
- **<Translate android="true" ids="shared_string_rename"/>** — Modifica il nome del file. Per i file multimediali acquisiti in OsmAnd, il nuovo nome viene aggiunto prima della parte generata automaticamente, così il file mantiene data, ora e posizione, ad esempio `Beach Photo_2026-10-06_13-19-50_0jfaIJpQ--.jpg`. Vedere lo [schema di denominazione dei file](../personal/favorites.md#media).
- **<Translate android="true" ids="attach_to_favorite"/>** — Apre l'elenco dei preferiti a cui allegare il file multimediale.
- **<Translate android="true" ids="shared_string_share"/>** — Apre il menu di condivisione del sistema con il file.
- **<Translate android="true" ids="shared_string_delete"/>** — Elimina definitivamente il file dal dispositivo e lo rimuove da tutti i preferiti a cui è allegato.

**Dettagli.** La schermata <Translate android="true" ids="shared_string_details"/> mostra un'anteprima del file multimediale e le seguenti sezioni:

- **<Translate android="true" ids="shared_string_file"/>** — Nome, formato, data e ora di creazione, dimensione, risoluzione (foto e video), durata (audio e video) e posizione nel formato di coordinate selezionato. Toccare l'icona della posizione per aprire il punto sulla mappa.
- **<Translate android="true" ids="shared_string_attached_to"/>** — I preferiti a cui è allegato il file multimediale. Toccare **⋮** accanto a un preferito e selezionare *<Translate android="true" ids="shared_string_detach"/>* per rimuovere il file multimediale da quel preferito, oppure *<Translate android="true" ids="shared_string_show"/>* per aprire il menu contestuale del preferito.

Per ulteriori informazioni, visitare la pagina del [plugin File multimediali](../plugins/audio-video-notes.md).

### Guide di viaggio (iOS) {#travel-guides}

Vai a: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_travel_guides"/>*

![Guide di viaggio iOS](@site/static/img/plan-route/travel_guides_ios.webp)

La sezione **Viaggi** contiene le guide di viaggio e gli articoli salvati nei segnalibri per l'accesso offline. È possibile aprire, organizzare e gestire rapidamente i contenuti di viaggio salvati da I miei luoghi. La sezione Viaggi viene visualizzata solo quando è stato salvato nei segnalibri più di una guida di viaggio.

Per informazioni dettagliate, consultare l'articolo [Guide di viaggio](../plan-route/travel-guides.md).

## Articoli correlati {#related-articles}

- [Gestisci Tracce](../personal/tracks/manage-tracks.md#import--export-track)
- [Preferiti](../personal/favorites.md)
- [Modifica OpenStreetMap](../plugins/osm-editing.md)
- [File multimediali](../plugins/audio-video-notes.md)
- [Guide di viaggio](../plan-route/travel-guides.md)
- [Cronologia di ricerca](../search/search-history.md#export-and-share)
- [Schemi di tavolozze di colori](../personal/color-palette-schemes.md)