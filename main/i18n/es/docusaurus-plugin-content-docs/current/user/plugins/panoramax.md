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

## Resumen {#overview}

El complemento Panoramax muestra imágenes a nivel de calle de [Panoramax](https://panoramax.xyz/) como una capa sobre el mapa de OsmAnd. Panoramax es una plataforma federada en la que los colaboradores comparten fotos a nivel de calle con licencia abierta. La capa muestra dónde ya se han tomado fotos, de modo que puede ver un lugar antes de ir o planificar dónde aún hace falta registrar nuevas imágenes.

Se requiere conexión a Internet para ver la capa y las fotos.

Las fotos vinculadas a un PDI en OpenStreetMap con la etiqueta [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax) se muestran en la sección [Fotos en línea](../map/popular_places.md#online-photos) del menú contextual del PDI, incluso cuando el complemento Panoramax está desactivado.


## Parámetros de configuración requeridos {#required-setup-parameters}

Para mostrar imágenes a nivel de calle de Panoramax en el mapa de OsmAnd:

1. Active el [complemento Panoramax](../plugins/index.md#enable--disable) en la sección *Complementos* del *Menú principal*.
2. Active la [capa de Panoramax](#enable-layer) para el perfil requerido en el menú *Configurar mapa*.


## Capa del mapa {#map-layer}

![Capa de Panoramax en el mapa Android](@site/static/img/plugins/panoramax/panoramax_map_layer_andr.webp)

La capa de Panoramax aparece en el mapa cuando se acerca hasta el nivel de calle:

- **Líneas moradas**: secuencias, los recorridos a lo largo de los cuales se tomó una serie de fotos.
- **Puntos**: fotos individuales. Aparecen sobre las líneas al acercar aún más el mapa.

Toque un punto para abrir la foto en el [visor de fotos de Panoramax](#photo-viewer). Si un punto de foto se superpone a otro objeto del mapa, seleccione *<Translate android="true" ids="panoramax_image"/>* en la lista de objetos de esa ubicación.


### Activar capa {#enable-layer}

![Capa de Panoramax en Configurar mapa Android](@site/static/img/plugins/panoramax/panoramax_configure_map_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/>*

Para mostrar la capa, active la fila **<Translate android="true" ids="panoramax"/>** en la sección *Mostrar* del menú [Configurar mapa](../map/configure-map-menu.md). La capa se activa o desactiva por separado para cada perfil.

Toque el botón de tres puntos (&#8285;) situado junto a la fila para abrir los [ajustes de la capa](#data-filtering).


### Filtrado de datos {#data-filtering}

![Filtros de Panoramax Android](@site/static/img/plugins/panoramax/panoramax_filters_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/> → &#8285;*

Puede filtrar la capa para mostrar solo las fotos que necesite:

- **<Translate android="true" ids="street_level_imagery"/>**: muestra u oculta la capa de Panoramax en el mapa.
- **<Translate android="true" ids="mapillary_menu_title_username"/>**: muestra solo las fotos tomadas por el colaborador seleccionado. Empiece a escribir un nombre de usuario y elíjalo entre las sugerencias. Si no se encuentra ningún colaborador con ese nombre, aparece el mensaje *<Translate android="true" ids="wrong_user_name"/>*.
- **<Translate android="true" ids="shared_string_date"/>**: muestra solo las fotos tomadas dentro del período seleccionado. Establezca las fechas *<Translate android="true" ids="mapillary_menu_date_from"/>* y *<Translate android="true" ids="shared_string_to"/>*.
- **<Translate android="true" ids="mapillary_menu_title_pano"/>**: muestra solo las fotos de 360°.
- **<Translate android="true" ids="mapillary_menu_title_tile_cache"/>**: toque **<Translate android="true" ids="shared_string_reload"/>** para cargar los datos actualizados de la capa. Los filtros seleccionados se conservan.

Toque **<Translate android="true" ids="shared_string_apply"/>** para mostrar las fotos filtradas en el mapa, o **<Translate android="true" ids="shared_string_reset"/>** para borrar todos los filtros. Los filtros son los mismos para todos los perfiles y se conservan después de reiniciar la aplicación.


## Visor de fotos {#photo-viewer}

![Visor de fotos de Panoramax Android](@site/static/img/plugins/panoramax/panoramax_photo_viewer_andr.webp)

Al tocar un punto de foto en el mapa, la foto se abre encima del mapa. En el visor de fotos puede:

- Pasar a la foto anterior o siguiente de la secuencia, o reproducir la secuencia.
- Ver el autor, la fecha en que se tomó la foto y su licencia.
- Arrastrar una foto de 360° para mirar alrededor.

La foto seleccionada se marca en el mapa. El marcador muestra dónde se tomó la foto, y su cono indica la dirección de la vista. Cuando pasa de una foto a otra o gira una foto de 360°, el marcador sigue la vista.

Para abrir la foto en el sitio web de Panoramax, toque el botón de tres puntos (&#8285;) y seleccione **<Translate android="true" ids="open_panoramax"/>**.

**Nota:** Sin conexión a Internet, el visor muestra el mensaje *<Translate android="true" ids="panoramax_no_internet_desc"/>* Toque **<Translate android="true" ids="retry"/>** cuando se restablezca la conexión.


## Acción rápida {#quick-action}

La [acción rápida](../widgets/quick-action.md) **Mostrar / Ocultar Panoramax** activa o desactiva la capa de Panoramax con un solo toque. Puede encontrarla en la categoría de acciones rápidas *Configurar mapa*.


## Artículos relacionados {#related-articles}

- [Fotos en línea](../map/popular_places.md#online-photos)
- [Mapillary](./mapillary.md)
- [Configurar mapa](../map/configure-map-menu.md)
- [Acción rápida](../widgets/quick-action.md)