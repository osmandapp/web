---
source-hash: 49218729ce88664e35e76195c919dbc5fc8f3c67e025fbb2cf049843c2190bc8
sidebar_position: 10
sidebar_label:  Búsqueda
title: Búsqueda en el sitio web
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

## Resumen {#overview}

El **menú de Búsqueda** se puede acceder desde el panel lateral o desde el icono de Búsqueda 🔍 en el mapa. Contiene:

- [Barra de búsqueda](#search-bar). Introduce palabras clave para buscar ubicaciones específicas, puntos de interés, favoritos o rutas. 
- [Sección de Categorías](#categories). Navega a través de opciones categorizadas para búsquedas de PDI más fáciles.  
- [Sección Explorar](#explore). Ver PDI populares para el centro actual del mapa y explorar lugares con fotos en el mapa.

![Menú de búsqueda](@site/static/img/web/search.png)

## Opciones de búsqueda {#search-options}

### Barra de búsqueda {#search-bar}

Usa la **Barra de búsqueda** para encontrar lugares específicos, puntos de interés, [favoritos](../web/web-favorites.md), y [rutas](../web/web-tracks.md) por nombre. Haz clic en el icono de Búsqueda, introduce tu consulta y selecciona un resultado de la lista. Seleccionar un PDI abre el [Menú contextual de PDI](#poi-context-menu), mientras que seleccionar un favorito o una ruta abre sus detalles, donde puedes ver información y usar acciones rápidas.

También puedes combinar varias partes en una sola consulta. Introduce una categoría o una marca junto con un nombre de lugar, por ejemplo, `Hotel Berlin` o `Billa Bratislava`, para encontrar PDI coincidentes en ese lugar. Introduce dos categorías o una categoría y una propiedad, por ejemplo, `Fuel Diesel` o `Cafe Vegan`, para encontrar lugares que coincidan con ambos.

Si buscas por un nombre de categoría, el primer resultado puede mostrar la categoría de PDI correspondiente. Los nombres de las categorías se pueden introducir en diferentes idiomas, por ejemplo, `bank` o `банк`. Haz clic en la categoría para abrir la vista de [búsqueda por Categorías](#categories).

![Opciones de búsqueda](@site/static/img/web/search_bar.png)

### Categorías {#categories}

Usa **Categorías** para navegar por PDI por tipo y mostrarlos en el mapa. El menú muestra seis categorías populares para un acceso rápido. Si necesitas más opciones, haz clic en Mostrar todo para abrir la lista completa de 18 categorías disponibles. Seleccionar una categoría muestra los PDI coincidentes en el mapa; seleccionar un PDI abre el [Menú contextual de PDI](#poi-context-menu).

![Opciones de búsqueda](@site/static/img/web/search_categories.png)

### Explorar {#explore}

La sección **Explorar** muestra [lugares populares](https://osmand.net/docs/user/map/popular_places) con fotos directamente en el mapa. Crea una lista de PDI para el centro actual del mapa (ordenados por popularidad) y muestra los mismos lugares como marcadores de fotos en el mapa. Las imágenes de vista previa e información de PDI se basan en Wikidata/Wikimedia y fuentes relacionadas cuando están disponibles.

Abre la pestaña de Búsqueda para acceder a Explorar: los resultados de Explorar se muestran en el mapa automáticamente. Usa Mostrar todo para abrir la lista completa de categorías de Explorar. Puedes refinar lo que aparece en la lista y en el mapa usando Filtro, que abre el menú de categorías de Explorar. Seleccionar un PDI de la lista o en el mapa abre el [Menú contextual de PDI](#poi-context-menu).

![Opciones de búsqueda](@site/static/img/web/search_explore.png) ![Opciones de búsqueda](@site/static/img/web/explore_filters.png)

## Menú contextual de PDI {#poi-context-menu}

No importa qué opción de búsqueda uses (Barra de búsqueda, Categorías o Explorar), seleccionar un PDI en el mapa o en la lista de resultados abre el Menú contextual de PDI. El menú contextual es el lugar principal para ver información de PDI y realizar acciones comunes. Combina detalles de PDI (como ubicación y datos relacionados) con acciones rápidas (por ejemplo, guardar, compartir o iniciar navegación).

Para volver a la lista de resultados, haz clic en *Atrás*. Para cerrar el menú, haz clic en *Cerrar* o pulsa Esc. Al cerrar el menú se borra la búsqueda, por lo que la próxima vez que abras Búsqueda no aparecerán los resultados anteriores. El mapa permanece en su posición actual.

### Detalles de PDI {#poi-details}

El **Menú contextual de PDI** muestra información clave sobre el lugar seleccionado y proporciona enlaces basados en los datos disponibles de OSM y Wikimedia/Wikidata:
- **Nombre e icono** — muestra el nombre del PDI y su icono.
- **Distancia y dirección** — muestra la distancia y la dirección al PDI.
- **Ubicación** — muestra las coordenadas del PDI.
- **Horario de apertura** — muestra las horas de apertura analizadas de [datos de OSM](https://wiki.openstreetmap.org/wiki/Key:opening_hours). El estado actual y todas las horas se muestran en la hora local del lugar, independientemente de la zona horaria de tu navegador. El estado se actualiza cada vez que abres el Menú contextual de PDI (por ejemplo, `Open until 19:00`, `Opens at 14:00` u `Opens tomorrow at 08:30`), y el horario completo se muestra a continuación.
- **Xmas: opening hours** — muestra el horario de apertura de un evento navideño, como un mercado de Navidad, con el periodo del evento en la línea siguiente. Si las horas no se pueden reconocer por completo, se muestran tal como están almacenadas en [OpenStreetMap](https://wiki.openstreetmap.org/wiki/Key:xmas:opening_hours). Estas horas no afectan al estado abierto o cerrado del lugar.
- **Descripción** — proporciona información adicional sobre el PDI cuando está disponible (por ejemplo, de Wikipedia).
- **Fotos en línea** — muestra fotos de Wikimedia relacionadas con el PDI cuando están disponibles. Selecciona Mostrar todo para abrir la Galería de fotos. Selecciona una foto para abrirla en la galería (modo Abrir foto).
- **Datos del objeto** — información adicional de PDI, incluyendo etiquetas de OSM y otros detalles como contactos, enlaces sociales, enlaces a Wikipedia y Wikivoyage, descripciones e inscripciones (cuando están disponibles).
- **ID de OSM** — el identificador de OpenStreetMap del PDI.
- **Coordenadas** — selecciona las coordenadas para copiarlas.

![Menú contextual de PDI](@site/static/img/web/poi_context_menu_new.png)

### Acciones de PDI {#poi-actions}

El **Menú contextual de PDI** incluye botones de acción para tareas comunes. Usa estas acciones rápidas para guardar un lugar, compartirlo o iniciar la planificación de rutas y navegación:
- **Añadir a Favoritos** — guarda el PDI en tus [Favoritos](../web/web-favorites.md#favorites-actions).
- **Compartir** — genera un enlace compartible que abre el PDI directamente en OsmAnd Web. El enlace incluye el nombre del PDI, tipo y coordenadas (pin).
- **Direcciones desde** — establece el PDI seleccionado como punto de inicio y abre el panel de rutas para que puedas elegir un destino y perfil.
- **Navegación** — establece el PDI seleccionado como punto de destino para la [navegación](../web/web-navigation.md#start-a-route).

### Galería de fotos {#photo-gallery}

Haz clic en ***Mostrar todo*** en la sección **Fotos en línea** del Menú contextual de PDI para abrir la *Galería de fotos* del PDI seleccionado. La galería te permite navegar por todas las fotos disponibles. Haz clic en una foto para abrirla en una vista más grande (modo Abrir foto). Usa Atrás para volver al Menú contextual de PDI.

Los detalles de la foto incluyen:
- **Fecha**. La fecha en que se tomó o subió la foto.  
- **Autor**. El nombre del autor de la foto.  
- **Información de licencia**. Detalles sobre los derechos de uso de la foto.  
- **Descripción**. Información adicional sobre la foto.

![Galería de fotos](@site/static/img/web/poi_photo.png)


## Artículos relacionados {#related-articles}

- [Buscar todo](../search/search-all.md)
- [Buscar PDI](../search/search-poi.md)
- [Mapa](../web/web-map.md)