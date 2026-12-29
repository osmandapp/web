---
source-hash: 08b7dc41984ceb8233706355b4691209c15d17a0430de1562a11cb1adcc40045
sidebar_position: 3
sidebar_label: Mapa
title: Mapa global en el sitio web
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

<!--
<InfoIncompleteArticle/>


:::info
The *[osmand.net/map](https://osmand.net/map/)* site is currently being developed and tested.  
**Therefore, the layout and operation of some functions on the site may be different from those described in this article.**

We created the [Discussion theme](https://github.com/osmandapp/OsmAnd/discussions/16567) on our GitHub so you can leave feedback there.
:::
-->


## Resumen {#overview}

El mapa web de OsmAnd es un mapa global basado en datos de [OpenStreetMap (OSM)](https://www.openstreetmap.org/). Permite a los usuarios ver sus propios datos, como rutas y favoritos, crear rutas de navegación para cualquier perfil y acceder a funciones adicionales como el tiempo, rutas GPX públicas, PDI e imágenes de Wikimedia. Explora y personaliza tu experiencia con los datos directamente en tu navegador.

![Mapa completo de OsmAnd Web](@site/static/img/web/web_map_all.png)


## Menú contextual del mapa {#map-context-menu}

Para abrirlo, haz clic derecho en cualquier parte del mapa. Este menú incluye las siguientes acciones:

<!--
- **Where am I** – Quickly find your current location on the map. This feature displays the nearest addresses to the selected point on the map.
-->

- **Abrir tiempo** – Accede al [Menú del tiempo](../web/web-weather.md) para ver los detalles meteorológicos.
- **Crear nueva ruta** – Abre la herramienta [*Planificar una ruta*](../web/web-navigation.md) con la ubicación seleccionada como punto de partida o de destino.
- **Añadir Favorito** – Te permite crear y guardar un [favorito](../web/web-favorites.md#favorites-actions) en cualquier punto del mapa para un acceso fácil.
- **Direcciones desde** – Establece el punto seleccionado como la [ubicación de inicio](../web/web-navigation.md#start-a-route) para la navegación.
- **Direcciones a** – Establece el punto seleccionado como el [destino para la navegación](../web/web-navigation.md#start-a-route).
- **Copiar coordenadas** – Copia las coordenadas del punto seleccionado para uso externo.
- **Mostrar regiones** – Muestra las regiones asociadas con la ubicación seleccionada.

<!--
- **Add pin** – Places a pin to mark a location on the map. ([Example](https://osmand.net/map/?pin=37.546483,-77.446446#15/37.5458/-77.4470))

![Map Context menu](@site/static/img/web/map_context_menu.png)

Add pin option will be added back once it becomes available again.
-->

![Menú contextual del mapa](@site/static/img/web/map_context_menu_2_new.png)


## Objeto seleccionado {#selected-object}

Cuando se selecciona un objeto en el mapa (como un PDI, favorito o punto de navegación), se resalta con un pin más grande. Solo se puede seleccionar un objeto a la vez.

Si el objeto seleccionado ya es visible en la pantalla, el mapa no se mueve. Si está fuera de la vista actual, el mapa se centra en él sin cambiar el nivel de zoom.

El marcador seleccionado permanece visible al hacer zoom en el mapa.

Los marcadores cercanos pueden ocultarse para hacer más fácil ver el objeto seleccionado.

Cuando el tipo de mapa [OsmAnd vector (interactive)](#map-type) está habilitado, puedes seleccionar objetos directamente en el mapa, incluidos PDI, edificios, números de casa y paradas de transporte público. Al pasar el cursor sobre un objeto seleccionable, el puntero cambia a una mano señalando. Los objetos sin nombre ni icono, como carreteras sin nombre y senderos peatonales, no se pueden seleccionar.

Al seleccionar un objeto se abre su panel de detalles:

- **PDI** — el panel muestra la misma información y acciones rápidas que en los resultados de [Búsqueda](web-search.md) y en la [superposición de PDI](#poi-overlay).
- **Objeto sin datos de PDI** — por ejemplo, un edificio o un número de casa. El panel muestra el tipo de objeto, la dirección y las coordenadas.
- **Parada de transporte público** — el panel también puede incluir la sección Rutas con el filtro de tipo de transporte, como se describe en [Paradas de transporte](#transport-stops).

Si varios objetos están ubicados en el punto seleccionado, el panel los muestra uno a uno. Usa las flechas junto al botón de cierre para cambiar entre ellos. La flecha de retroceso aparece a partir del segundo objeto, y la flecha de avance está inactiva en el último.

![Objeto seleccionado](@site/static/img/web/selected_object_favorite.png) ![Objeto seleccionado](@site/static/img/web/several_objects.webp)



## Menú Configurar mapa {#configure-map-menu}

El menú Configurar mapa te permite gestionar los ajustes de visualización de los datos del mapa, como las capas de PDI, Favoritos, rutas, curvas de nivel, terreno y tipo de mapa. Este menú está disponible después de que inicies sesión en tu cuenta de OsmAnd. Para abrirlo, haz clic en el botón en la **esquina superior izquierda** o accede a él a través del **Menú**.

- [Superposición de PDI...](#poi-overlay). Te permite elegir y mostrar las categorías de PDI necesarias en el mapa.
- [Favoritos](#favorites). Activa o desactiva la visualización de favoritos en el mapa.
- [Rutas](#tracks). Contiene las rutas GPX visibles en el mapa.
- [Paradas de transporte](#transport-stops). Activa o desactiva la visualización de paradas de transporte público en el mapa. 
- [Curvas de nivel](#contour-lines). Activa o desactiva la visualización de curvas de nivel en el mapa.
- [Terreno](#terrain). Activa o desactiva el esquema de color del terreno en el mapa.
- [OsmAnd vector (interactive) / OsmAnd raster (tiles)](#map-type). Muestra el tipo de mapa actualmente en uso y te permite cambiar entre el mapa vectorial y el raster.

![Menú Configurar mapa](@site/static/img/web/configure_map_web_new_2.webp)


### Superposición de PDI {#poi-overlay}

La función de superposición de PDI te permite mostrar Puntos de Interés (PDI) en el mapa por categorías seleccionadas. Esto es útil cuando quieres explorar lugares directamente en el mapa.

Para abrir la superposición: *Menú Configurar mapa → Superposición de PDI*... La lista de superposición contiene 18 categorías. Puedes habilitar una categoría o habilitar múltiples categorías en cualquier combinación. Cuando al menos una categoría está habilitada, la superposición proporciona una acción **Deseleccionar todo** para borrar la selección de una vez.

**Nota:** Si estás buscando un lugar específico, también puedes usar la [**sección de Búsqueda**](web-search.md) en el mapa.

Una vez que se muestran los PDI, seleccionar un marcador de PDI en el mapa abre su panel de detalles que muestra la información disponible para ese objeto. Dependiendo del PDI, puede incluir: nombre del lugar y tipo, dirección, campos de contacto, identificadores relacionados con OSM y coordenadas, enlaces de referencia (Wikipedia, Wikidata), cuando estén presentes. 

Para los PDI que tienen fotos en línea, el panel de detalles muestra un bloque de Fotos en línea con miniaturas. Mostrar todo abre una vista de galería con la lista completa de fotos. En el visor de fotos, OsmAnd Web muestra los metadatos de la foto cuando están disponibles, incluyendo: fecha, autor, licencia y descripción.

En el panel de detalles de PDI, hay acciones rápidas disponibles desde los botones de acción:
- *Añadir a Favoritos* — guarda el PDI en tus Favoritos.
- *Compartir* — genera un enlace compartible que abre el PDI directamente en OsmAnd Web. El enlace incluye el nombre del PDI, tipo y coordenadas (pin).
- *Direcciones desde* — establece el PDI seleccionado como punto de inicio y abre el panel de Ruta para que puedas elegir un destino y perfil.
- *Navegación* — establece el PDI seleccionado como punto de destino para la navegación.

![Menú de PDI](@site/static/img/web/poi_categories.png) ![Menú de PDI](@site/static/img/web/poi_photo_new.png)


### Favoritos {#favorites}

Con un solo clic, puedes activar o desactivar los favoritos en el mapa. Sin embargo, solo se mostrarán los favoritos con la opción [**Mostrar en el mapa activada**](../web/web-favorites.md#manage-favorites).


### Rutas {#tracks}

Esta sección contiene una lista de tus [**rutas GPX visibles en el mapa**](../web/web-tracks.md#visible-on-the-map) y las de **Vistos recientemente**.

- Puedes activar o desactivar las rutas directamente.  
- Activa o desactiva las rutas desde la lista de **Vistos recientemente**.  

Cada ruta tiene un menú (⋮) con los siguientes comandos:

- **Ocultar ruta**: Oculta la ruta actualmente visible del mapa.  
- **Hacer ruta visible**: Muestra una ruta de la lista de Vistos recientemente en el mapa.  
- **Aspecto**: Abre el panel Aspecto para una ruta de OsmAnd Cloud. Debajo de este elemento, el menú muestra los colores usados recientemente. Haz clic en un color para aplicarlo a la ruta.
- **Renombrar**: Te permite renombrar la ruta para una identificación más fácil.
- **Duplicar**: Crea una copia de la ruta.
- **Compartir**: Abre la pantalla de compartición (igual que para [Favoritos](../web/web-favorites.md#share)).
- **Descargar**: Guarda la ruta en tu dispositivo local.  
- **Eliminar**: Elimina la ruta permanentemente de la lista.

Cuando abres una ruta, se muestra un panel con una barra de acciones superior. La barra muestra el nombre de la ruta y proporciona acceso rápido a acciones. Además de los comandos del menú de tres puntos, la barra superior incluye **Editar** y **Aspecto**. Para las rutas de OsmAnd Cloud, Aspecto abre un panel donde puedes cambiar el color y la anchura de la ruta (*Fino*, *Mediano*, *Grueso* o *Personalizado* de 1 a 24) y activar o desactivar *Flechas de dirección* e *Iconos de inicio y fin*. El mapa muestra una vista previa de los cambios. Haz clic en **Aplicar** para guardarlos. **Restaurar a valores predefinidos** devuelve los valores del archivo GPX; haz clic en **Aplicar** para guardarlos.

El panel de la ruta incluye las siguientes pestañas:

- Resumen — muestra información general de la ruta.
- Ruta — actualmente no implementado.
- Puntos — muestra waypoints y puntos de ruta agrupados por tipo.

![Menú Configurar mapa Rutas](@site/static/img/web/configure_map_track_new.webp) ![Menú Configurar mapa Rutas](@site/static/img/web/configure_map_track_2_new.webp)

### Paradas de transporte {#transport-stops}

La opción **Paradas de transporte** te permite mostrar paradas de transporte público directamente en el mapa. Cuando está habilitada, los marcadores de paradas aparecen en todo el mapa, representando ubicaciones donde se detienen las rutas de transporte público. Al seleccionar una parada de transporte, se abre un panel contextual con información sobre esa parada y las rutas de transporte que pasan por ella. El panel de la parada contiene varias secciones.

**1. Información de la parada**

La sección superior muestra información básica sobre la parada seleccionada, incluyendo su nombre y ubicación. Los botones de acción rápida te permiten: *Añadir la parada a Favoritos, Compartir un enlace a la parada, Iniciar navegación desde la parada, Establecer la parada como destino*.

**2. Rutas**

La sección de Rutas lista todas las rutas de transporte público que pasan por la parada seleccionada. Cada elemento muestra: el tipo de transporte, el número de ruta y el nombre de la ruta.

Al seleccionar una ruta, se abre un panel de detalles de la ruta que muestra información adicional sobre esa ruta, incluyendo el número de paradas y el intervalo promedio entre vehículos (cuando esté disponible).

El panel de detalles de la ruta también muestra la lista completa de paradas a lo largo de la ruta. La parada seleccionada actualmente está resaltada, y puedes seleccionar otra parada para ver su ubicación en el mapa. Las paradas anteriores a la parada seleccionada pueden colapsarse en un solo elemento (por ejemplo, “15 paradas antes”).

Los botones de navegación te permiten moverte entre paradas a lo largo de la ruta usando los controles de *Anterior* y *Siguiente*. Cuando se selecciona una parada, su ubicación se resalta en el mapa. La ruta seleccionada y sus paradas también se muestran en el mapa para ayudar a visualizar la dirección de la ruta.

**3. Filtro de tipo de transporte**

Un filtro de tipo de transporte te permite filtrar las rutas mostradas en la lista. Por defecto, el filtro está establecido en *Todo* y muestra todas las rutas disponibles. Puedes seleccionar un tipo de transporte específico (por ejemplo, Autobús, Tranvía o Metro) para mostrar solo rutas de ese tipo. El filtro se restablece a *Todo* cada vez que se abre el panel de la parada.

**4. Rutas cercanas**

La sección de Rutas cercanas puede mostrar rutas adicionales ubicadas cerca de la parada seleccionada. Esto te ayuda a descubrir rápidamente opciones de transporte alternativas en el área circundante.

![Paradas de transporte](@site/static/img/web/configure_map_transport_stops.png)

### Curvas de nivel {#contour-lines}

Las **Curvas de nivel** muestran la forma del terreno y su altitud. Es una función de pago, disponible con [Maps+ u OsmAnd Pro](https://osmand.net/docs/user/purchases/).

Para mostrarlas, activa el interruptor **Curvas de nivel** en el menú Configurar mapa. El interruptor está desactivado de forma predeterminada.

Las curvas de nivel están disponibles en el mapa [OsmAnd vector (interactive)](#map-type). Si está seleccionado el mapa raster, el elemento muestra la indicación *Disponible con mapas vectoriales*. Haz clic en él para cambiar el tipo de mapa a vectorial y, a continuación, activa el interruptor.

El nivel de detalle depende del zoom del mapa, que se muestra en la URL de la página después de `#`:

- **Zoom 13** — las curvas de nivel aparecen en el mapa.
- **Zoom 14** — aparecen las etiquetas de altitud, a partir de intervalos de 20 m o 200 ft.
- **Zoom 15 y superior** — aparecen etiquetas más detalladas, a partir de intervalos de 10 m o 40 ft.

La altitud se muestra en pies si la opción seleccionada en [Unidades de longitud](#units) usa pies, y en metros para todas las demás opciones.

![Menú Configurar mapa Curvas de nivel](@site/static/img/web/configure_map_contour_lines.webp)

### Terreno {#terrain}

La sección **Terreno** es una función de pago, disponible con [Maps+ u OsmAnd Pro](https://osmand.net/docs/user/purchases/). Para usar esta función, primero debes iniciar sesión en tu cuenta de OsmAnd.

En esta sección, puedes:

- Elegir un **esquema de color** para el terreno:
  - **Sombreado**
  - **Pendiente**
  - **Altura**
- Ajustar la visibilidad de la capa de terreno seleccionada de **0% a 100%**.

![Menú Configurar mapa Terreno](@site/static/img/web/configure_map_terrain.png)

### Tipo de mapa {#map-type}

Selecciona el elemento tipo de mapa en el menú Configurar mapa para elegir uno de los siguientes:

- **OsmAnd vector (interactive)** — el tipo de mapa predeterminado. Muestra datos cartográficos detallados con un estilo similar al de la aplicación OsmAnd. En este tipo de mapa, puedes [seleccionar objetos directamente en el mapa](#selected-object).
- **OsmAnd raster (tiles)** — el mapa mostrado como imágenes ya generadas. En este tipo de mapa, solo puedes seleccionar marcadores mostrados sobre el mapa, como los resultados de [Búsqueda](web-search.md), los marcadores de [superposición de PDI](#poi-overlay), [favoritos](#favorites) y [paradas de transporte](#transport-stops).

El tipo de mapa seleccionado se guarda y se aplica la próxima vez que abras el mapa. **Restaurar a valores predefinidos** en el encabezado de Configurar mapa cambia el mapa de nuevo a **OsmAnd vector (interactive)**.

Mientras se carga el mapa vectorial, se muestra un anillo de progreso en el botón Configurar mapa.

El mapa vectorial requiere un navegador con soporte para WebGL. Si WebGL no está disponible, el mapa cambia automáticamente a **OsmAnd raster (tiles)**.


## Ajustes {#settings}

En el Planificador Web, los *Ajustes generales* (Idioma de visualización, Unidades de longitud, Unidad de velocidad) están disponibles para todos los usuarios, independientemente de si has iniciado sesión o no. Una vez que inicies sesión con tu cuenta de OsmAnd, aparece una sección adicional de OsmAnd Cloud en el panel de Ajustes. Puedes leer sobre OsmAnd Cloud [aquí](./web-cloud.md).

### Idioma {#language}

Para cambiar el idioma de la interfaz:

*Ve a: Menú → ⚙ Ajustes → Idioma de visualización*

![Idioma web](@site/static/img/web/web_language.png)

### Unidades {#units}

*Ve a: Menú → ⚙ Ajustes → Unidades de longitud*  
*Ve a: Menú → ⚙ Ajustes → Unidad de velocidad*

Puedes elegir qué unidades se utilizan para mostrar la distancia, la elevación y la velocidad en el mapa, en los detalles de la ruta y en las herramientas de medición. Esto te ayuda a mantener OsmAnd consistente con tus hábitos habituales o estándares regionales.

La opción **Unidades de longitud** define cómo se muestran la distancia horizontal y la elevación:
- Kilómetros/metros.
- Millas/pies.
- Millas/metros.
- Millas/yardas.
- Millas náuticas/metros.
- Millas náuticas/pies. 

Por ejemplo, una distancia de 10 km se mostrará como aproximadamente 6,21 mi si eliges una de las opciones Millas/..., o como aproximadamente 5,40 nmi cuando se selecciona Millas náuticas/...

La opción **Unidad de velocidad** controla cómo se muestran la velocidad actual y los límites de velocidad:
- Kilómetros por hora.
- Millas por hora.
- Metros por segundo.
- Minutos por milla.
- Minutos por kilómetro.
- Millas náuticas por hora (nudos). 

Por ejemplo, una velocidad de 90 km/h corresponde a 25 m/s o aproximadamente 55,92 mph.

![Unidades web](@site/static/img/web/web_units_len.png) ![Unidades web](@site/static/img/web/web_units_spe.png)


<!--
## Map style {#map-style}

In this section of the menu, you can change the map style. You can read more about how to do this in the article [Vector Maps (Map Styles)](../map/vector-maps.md) for the OsmAnd app. The settings in the web version are no different.  
**Some examples:**

- Nautical map style

![OsmAnd Web Map Style](@site/static/img/web/web_map_style_nautical.png)

- Topo map style

![OsmAnd Web Favorites add](@site/static/img/web/web_map_style_topo.png)
-->


## Esquemas de URL {#url-schemes}

Para un uso fácil del servicio web de OsmAnd (y la aplicación), puedes aprovechar los enlaces directos. Estas son URL especiales que te permiten transferir datos de ubicación e incluir detalles sobre marcadores, rutas, tiempo y más.

Estas URL se pueden copiar y compartir utilizando cualquier medio compatible con tu dispositivo y son compatibles con las versiones de OsmAnd para Android e iOS.

1. **URL con un marcador en el mapa:**

  https://osmand.net/map/?pin=52.491143,7.116394#9/52.3924/6.3116

  ![Crear ruta en OsmAnd Web](@site/static/img/plan-route/web_url_pin.png)

  El mapa se abre centrado en el pin. El nivel de zoom se toma de la parte de la URL posterior a `#`. Si la URL no tiene esa parte, el mapa se abre con el nivel de zoom 9. Esto también se aplica a los enlaces creados con el botón *Compartir* en el [Menú contextual de PDI](../web/web-search.md#poi-actions).

2. **URL sin un marcador en el mapa:**

  https://osmand.net/map/#9/52.3924/6.3116

  ![Crear ruta en OsmAnd Web](@site/static/img/plan-route/web_url_without.png)

3. **URL con navegación:** `osmand.net/map/navigate`

  https://osmand.net/map/navigate/?start=52.236210,5.119629&finish=52.412472,4.855957&type=osmand&profile=car&pin=52.491143,7.116394#9/52.3873/5.2570

  ![Crear ruta en OsmAnd Web](@site/static/img/plan-route/web_url_track.png)

Dependiendo de los parámetros especificados, las cadenas de URL pueden contener:

- **latitude**: valor de latitud como un número.  
- **longitude**: valor de longitud como un número.  
- **start-finish**: coordenadas para la navegación.  
- **profile**: perfil de navegación (p. ej., coche, bicicleta).  
- **zoom**: nivel de zoom.

4. **Tiempo**&nbsp; – &nbsp;`osmand.net/map/weather`

***Por ejemplo***, puedes acceder directamente a la página del tiempo con coordenadas especificadas:  
    [`https://osmand.net/map/weather/#9/52.2394/21.0362`](https://osmand.net/map/weather/#9/52.2394/21.0362)

5. **Cuenta**&nbsp; – &nbsp;`osmand.net/map/account`

6. **Configurar mapa**&nbsp; – &nbsp;`osmand.net/map/configure/`

7. **Rutas**&nbsp; – &nbsp;`osmand.net/map/mydata/tracks`

8. **Favoritos**&nbsp; – &nbsp;`osmand.net/map/mydata/favorites`

9. **Ajustes**&nbsp; – &nbsp;`osmand.net/map/settings`

10. **Planificar una ruta**&nbsp; - &nbsp;`osmand.net/map/plan`

11. Enlace directo a la página [**Explorar**](https://osmand.net/docs/user/web/web-search#explore) actual&nbsp; - &nbsp;`osmand.net/map/search`

12. **Detalles de PDI**&nbsp; – &nbsp;`osmand.net/map/poi/`

13. **Objeto del mapa sin datos de PDI** (por ejemplo, un edificio)&nbsp; – &nbsp;`osmand.net/map/obj/`


## Artículos relacionados {#related-articles}

- [Menú contextual del mapa](../map/map-context-menu.md)
- [Cuenta de OsmAnd](./web-cloud.md)
- [Rutas](./web-tracks.md)
- [Favoritos](./web-favorites.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)
