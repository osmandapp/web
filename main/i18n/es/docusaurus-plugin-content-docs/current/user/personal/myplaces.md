---
source-hash: d133c22a33fd4d63a08daa811ecf1bf62fb966db490fca41322c51c064862c8f
sidebar_position: 6
title:  Mis lugares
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

## Resumen {#overview}

**Mis lugares** es el centro neurálgico de la aplicación OsmAnd para gestionar y personalizar todos los datos personales. Puede utilizar esta sección para organizar [Puntos favoritos](#favorites) marcados como importantes o visitados con frecuencia. La pestaña [Tracks](#tracks) le permite ver, importar, grabar y crear archivos GPX para ayudarle a mantener un historial detallado de sus rutas y viajes. También puede gestionar sus [Ediciones de OpenStreetMap](#openstreetmap-edits), facilitando la contribución a las mejoras y actualizaciones de los mapas. En Android, la pestaña [Multimedia](#media) reúne todas sus fotos, vídeos y notas de audio en un solo lugar, incluido el multimedia grabado en el mapa y los archivos adjuntos a favoritos. En iOS, Mis lugares también proporciona acceso a las [Guías de viaje](#travel-guides) marcadas como favoritas, lo que le permite organizar y abrir rápidamente el contenido de viaje guardado.

## Menú Mis lugares {#my-places-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ir a: *<Translate android="true" ids="shared_string_menu,shared_string_my_places"/>*  

![Mis lugares Android](@site/static/img/personal/my_places_android_new.png) ![Menú Mis lugares Android](@site/static/img/personal/my_places_menu_android_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Ir a: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places"/>*  

![Mis lugares iOS](@site/static/img/personal/my_places_ios_2.png)  ![Menú Mis lugares iOS](@site/static/img/personal/my_places_menu_ios.webp)

</TabItem>

</Tabs>

Mis lugares está organizado por categorías. Seleccione una pestaña para gestionar los datos correspondientes.

**Nota:** Todos los datos almacenados en el menú *Mis lugares* se pueden mover utilizando un formato especial `.osf` a través de las aplicaciones de su dispositivo. Este proceso simplifica el guardado y la transferencia de datos entre dispositivos y le permite compartirlos con otros usuarios de OsmAnd. 

### Favoritos {#favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ir a: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Menú de favoritos Android](@site/static/img/personal/favorites_menu_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Ir a: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Menú de favoritos iOS](@site/static/img/personal/favorites_menu_tab_ios.webp)

</TabItem>

</Tabs>

**Favoritos** le permiten marcar lugares importantes o visitados con frecuencia. Estos puntos favoritos se organizan en carpetas y se pueden personalizar con diferentes colores, formas e iconos. Puede navegar rápidamente a cualquier lugar favorito a través del menú **Mis lugares** sin necesidad de buscarlo repetidamente.

Para obtener instrucciones completas, consulte el artículo [Favoritos](../personal/favorites.md).

### Tracks {#tracks}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ir a: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_files"/>*

![Mis lugares con tracks en Android](@site/static/img/personal/tracks/view_all_tracks_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Ir a: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_tracks"/>*

![Mis lugares con tracks en iOS](@site/static/img/personal/tracks/my_places_tracks_menu_ios.webp)

</TabItem>

</Tabs>

**Tracks** ofrece potentes herramientas para grabar, crear y gestionar rutas dentro de OsmAnd. Se pueden utilizar para la [navegación](../navigation/setup/gpx-navigation.md), la [grabación de viajes](../plugins/trip-recording.md) o la [integración](../personal/tracks/manage-tracks.md#import) de archivos GPX externos.

Para obtener una guía completa, consulte el artículo [Gestionar Tracks](../personal/tracks/manage-tracks.md).

### Ediciones de OpenStreetMap {#openstreetmap-edits}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ir a: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Compartir](@site/static/img/plugins/osm-editing/my_places_osm.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Ir a: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Compartir](@site/static/img/plugins/osm-editing/my_places_osm_ios.webp)

</TabItem>

</Tabs>

La función **Ediciones de OpenStreetMap** de OsmAnd le permite contribuir a la comunidad cartográfica mundial añadiendo, modificando o comentando datos de mapas.

Consulte el [plugin de edición OSM](../plugins/osm-editing.md) para obtener instrucciones paso a paso.

### Multimedia {#media}

<InfoAndroidOnly />

Ir a: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_media"/>*

![Pestaña Multimedia de Mis lugares](@site/static/img/personal/my_places_media_android.webp)

La pestaña **Multimedia** muestra todas las fotos, vídeos y notas de audio de OsmAnd: las notas grabadas en el mapa con el [plugin Multimedia](../plugins/audio-video-notes.md), los archivos adjuntos a [favoritos](../personal/favorites.md#media) y el multimedia adjunto a los waypoints de los tracks mostrados en el mapa.

**Ordenación y vista.** Utilice los chips situados encima de la lista para cambiar cómo se muestra el multimedia:

- **Ordenación** — <Translate android="true" ids="gallery_sort_nearest"/>, <Translate android="true" ids="gallery_sort_last_modified"/>, <Translate android="true" ids="gallery_sort_name_a_z"/>, <Translate android="true" ids="gallery_sort_name_z_a"/>, <Translate android="true" ids="gallery_sort_newest_first"/>, <Translate android="true" ids="gallery_sort_oldest_first"/>, <Translate android="true" ids="gallery_sort_size_large_small"/>, <Translate android="true" ids="gallery_sort_size_small_large"/>, <Translate android="true" ids="gallery_sort_duration_long_short"/>, <Translate android="true" ids="gallery_sort_duration_short_long"/>.
- **<Translate android="true" ids="shared_string_grid"/>** — Cambia entre las vistas de lista y de cuadrícula.
- **<Translate android="true" ids="shared_string_group"/>** — Agrupa el multimedia por tipo: <Translate android="true" ids="shared_string_photo"/>, <Translate android="true" ids="shared_string_video"/> y <Translate android="true" ids="shared_string_audio"/>.

Cada elemento de la lista muestra una vista previa, el nombre del archivo y la fecha, el tamaño y la duración. El orden de estos detalles sigue la ordenación seleccionada. La duración solo se muestra para audio y vídeo. Si el multimedia está adjunto a un favorito o a un track, su nombre se muestra en la tercera línea. Debajo de la lista, un resumen muestra el número de fotos, vídeos y notas de audio y su tamaño total.

**Menú del elemento.** Pulse **⋮** junto a un elemento multimedia para abrir su menú:

- **<Translate android="true" ids="shared_string_view"/>** — Abre el multimedia en un visor a pantalla completa. El audio empieza a reproducirse.
- **<Translate android="true" ids="shared_string_show_on_map"/>** — Centra el mapa en la ubicación del multimedia. Disponible solo para multimedia con coordenadas.
- **<Translate android="true" ids="shared_string_details"/>** — Abre los [detalles](#media) del multimedia.
- **<Translate android="true" ids="shared_string_rename"/>** — Cambia el nombre del archivo. En el multimedia capturado en OsmAnd, el nuevo nombre se añade antes de la parte generada, por lo que el archivo conserva su fecha, hora y ubicación, por ejemplo `Beach Photo_2026-10-06_13-19-50_0jfaIJpQ--.jpg`. Consulte el [patrón de nombres de archivo](../personal/favorites.md#media).
- **<Translate android="true" ids="attach_to_favorite"/>** — Abre la lista de favoritos a los que adjuntar el multimedia.
- **<Translate android="true" ids="shared_string_share"/>** — Abre el menú de compartir del sistema con el archivo.
- **<Translate android="true" ids="shared_string_delete"/>** — Elimina permanentemente el archivo del dispositivo y lo quita de todos los favoritos a los que está adjunto.

**Detalles.** La pantalla <Translate android="true" ids="shared_string_details"/> muestra una vista previa del multimedia y las siguientes secciones:

- **<Translate android="true" ids="shared_string_file"/>** — Nombre, formato, fecha y hora de creación, tamaño, resolución (fotos y vídeos), duración (audio y vídeo) y ubicación en el formato de coordenadas seleccionado. Pulse el icono de ubicación para abrir la ubicación en el mapa.
- **<Translate android="true" ids="shared_string_attached_to"/>** — Favoritos a los que está adjunto el multimedia. Pulse **⋮** junto a un favorito y seleccione *<Translate android="true" ids="shared_string_detach"/>* para quitar el multimedia de este favorito, o *<Translate android="true" ids="shared_string_show"/>* para abrir el menú contextual del favorito.

Para obtener más información, visite la página del [plugin Multimedia](../plugins/audio-video-notes.md).

### Guías de viaje (iOS) {#travel-guides}

Ir a: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_travel_guides"/>*

![Guías de viaje iOS](@site/static/img/plan-route/travel_guides_ios.webp)

La sección **Viajes** contiene guías de viaje y artículos marcados como favoritos guardados para acceso sin conexión. Puede abrir, organizar y gestionar rápidamente su contenido de viaje guardado desde Mis lugares. La sección Viajes solo se muestra cuando se ha marcado como favorito más de una guía de viaje.

Para obtener información detallada, consulte el artículo [Guías de viaje](../plan-route/travel-guides.md).

## Artículos relacionados {#related-articles}

- [Gestionar Tracks](../personal/tracks/manage-tracks.md#import--export-track)
- [Favoritos](../personal/favorites.md)
- [Edición de OpenStreetMap](../plugins/osm-editing.md)
- [Multimedia](../plugins/audio-video-notes.md)
- [Guías de viaje](../plan-route/travel-guides.md)
- [Historial de búsqueda](../search/search-history.md#export-and-share)
- [Esquemas de paleta de colores](../personal/color-palette-schemes.md)