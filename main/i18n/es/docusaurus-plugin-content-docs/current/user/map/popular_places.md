---
source-hash: f068bb5dc323d7b7970101a3c90698cfceebd7d73937c5a17768ba1d34afd5bf
sidebar_position: 8
title: Lugares populares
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

## Descripción general {#overview}

:::tip Compra
Lugares populares es una [función de pago](../purchases/index.md).  
:::

La función **Lugares populares** de OsmAnd destaca puntos de referencia y atracciones notables utilizando datos abiertos estructurados de [Wikidata](https://www.wikidata.org) y [Wikipedia](https://www.wikipedia.org/). Ayuda a los usuarios a explorar destinos conocidos con descripciones multilingües y fotos.

Cada lugar incluido en esta función está vinculado a un **ID de Wikidata**, lo que permite a OsmAnd mostrar nombres verificados, imágenes de vista previa y enlaces a artículos de Wikipedia. Esta herramienta **no** muestra todos los puntos de OpenStreetMap (OSM). Se limita a los PDI con referencias de Wikidata.

Actualmente, la base de datos seleccionada incluye aproximadamente **50.000 a 150.000 lugares mejor valorados** en todo el mundo, seleccionados entre más de **1 millón** de objetos de Wikidata + OSM.

:::note
*Esta es la primera versión de la función Lugares populares. Los comentarios son bienvenidos en [GitHub](https://github.com/osmandapp/OsmAnd)*.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Lugares populares](@site/static/img/map/popular_places/popular_places.png) ![Lugares populares](@site/static/img/map/popular_places/popular_places_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Lugares populares](@site/static/img/map/popular_places/popular_places.webp) ![Lugares populares](@site/static/img/map/popular_places/popular_places_1.webp)

</TabItem>

</Tabs>


## Fuentes de datos {#data-sources}

**Lugares populares** se basan en contenido estructurado de [Wikidata](https://www.wikidata.org) y [Wikipedia](https://www.wikipedia.org/).

Solo se muestran los PDI con un **ID de Wikidata** vinculado. Estos ID conectan los objetos del mapa con nombres, descripciones e imágenes verificados.

Puede ver el enlace de Wikidata directamente en el [Menú contextual del mapa](../map/map-context-menu.md). Al tocar la etiqueta de Wikidata se abre la página completa del objeto en el sitio web de Wikidata.

Las imágenes y otro contenido basado en Wikidata en Lugares populares se actualizan según un horario y pueden no aparecer inmediatamente después de los cambios en Wikidata o Wikimedia Commons. Frecuencia de actualización actual: dos veces al mes — el **10** y el **20**.

Aprenda a encontrar un ID de Wikidata: [Wikipedia: Finding a Wikidata ID](https://en.wikipedia.org/wiki/Wikipedia:Finding_a_Wikidata_ID)


## Cómo usar {#how-to-use}

La función **Lugares populares** incluye tanto una lista seleccionada de puntos de referencia cercanos como una capa de PDI basados en Wikipedia en el mapa.

Hay dos formas principales de acceder a esta función:

- **Versión gratuita**  
  Acceda a través de [Búsqueda](#explore-in-search) para explorar lugares cercanos en una vista de lista.  
  Ir a: *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>* 
  
  Esta lista Explorar muestra lugares Wikipedia/Wikidata clasificados por popularidad cerca de usted y funciona en línea. En Android, muestra hasta 50 lugares. Dado que los resultados de Explorar/Wikipedia están clasificados por calificación, el orden en estos resultados puede diferir de la búsqueda regular de PDI.

- **Versiones de pago** *(Maps+ y OsmAnd Pro)*  
  Active la superposición visual en [Configurar mapa](#enable-layer).  
  Ir a: *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*

  En este modo, los PDI populares aparecen directamente en el mapa con vistas previas en miniatura y contenido de Wikipedia.

  Puede cambiar entre fuentes de Wikipedia **en línea** y **fuera de línea** en la configuración de la superposición. Obtenga más información en [Activar capa](#enable-layer).


## Explorar en Búsqueda {#explore-in-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ir a: *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>*

![Modo Explorar](@site/static/img/map/popular_places/popular_places_search.webp) ![Modo Explorar](@site/static/img/map/popular_places/popular_places_search_2.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Ir a: *<Translate ios="true" ids="shared_string_search,shared_string_explore,popular_places_nearby"/>*

![Modo Explorar iOS](@site/static/img/search/history_search_new_ios.webp) ![Modo Explorar iOS](@site/static/img/search/popular_places_ios.webp)

</TabItem>

</Tabs>

La sección **<Translate android="true" ids="popular_places_nearby"/>** muestra los puntos de referencia mejor valorados cerca de su ubicación actual. Cada elemento incluye:

- Nombre del lugar.
- Descripción breve.
- Etiqueta de categoría de PDI.
- Distancia y dirección.
- Imagen en miniatura (si está disponible).

En Android, la sección muestra una lista desplazable. Toque **Mostrar todo** para ver la lista completa, o **Mostrar en el mapa** para mostrar todos los PDI de la lista en el mapa.

En iOS, la sección muestra 3 lugares. Toque *Mostrar todo* para abrir la pantalla *Lugares populares*. Allí puede buscar en la lista por nombre, ordenar los lugares por *Relevancia* o *Más cercano* y tocar *Mostrar en el mapa* para mostrar los lugares en el mapa. Las tarjetas de esta pantalla también muestran la dirección, el horario de apertura y una descripción.

Al tocar cualquier lugar se abre el [menú contextual de PDI](./map-context-menu.md), donde puede previsualizar fotos y acceder al [contenido de Wikipedia](../plugins/wikipedia.md) relacionado.

:::tip
El modo Explorar basado en la búsqueda funciona **solo en línea** en la versión gratuita.  
Para usarlo **fuera de línea**, necesita una suscripción a [Maps+ u OsmAnd Pro](../purchases/index.md) y haber descargado los [mapas de Wikipedia](../plugins/wikipedia.md).
:::


## Activar capa {#enable-layer}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ir a: *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*

![Menú de lugares populares](@site/static/img/map/popular_places/popular_places_menu.png)

</TabItem>

<TabItem value="ios" label="iOS">

Ir a: *<Translate ios="true" ids="shared_string_menu,configure_map"/> → Lugares populares (Wikipedia)*

![Menú de lugares populares](@site/static/img/map/popular_places/popular_places_menu_ios.png)

</TabItem>

</Tabs>

La función **Lugares populares (Wikipedia)** está disponible en el [menú Configurar mapa](./configure-map-menu.md). Para mostrar lugares populares directamente en el mapa, active la capa de PDI con datos de Wikipedia utilizando imágenes de Wikidata.

Antes de usar esta función:

- Asegúrese de que el [Plugin de Wikipedia](../plugins/wikipedia.md) esté activado.
- Descargue los datos de Wikipedia para su región si desea usarlos sin conexión.

### Opciones de capa {#layer-options}

Una vez activada, las siguientes opciones estarán disponibles:

- **<Translate android="true" ids="poi_osmwiki"/>** – Activa/desactiva los PDI de Wikipedia en el mapa.

- **Fuente de PDI** – Cambiar entre:
  - Modo *Solo sin conexión* — utiliza los datos del mapa de Wikipedia descargados para su región. 
  - Modo *Solo en línea* — carga lugares e imágenes de vista previa en línea. Los resultados en línea pueden depender de la configuración de idioma seleccionada.

- **<Translate android="true" ids="shared_string_language"/>** – Seleccione el idioma para las descripciones de Wikipedia.

- **<Translate android="true" ids="show_image_previews"/>** – Muestra miniaturas de imágenes de Wikidata junto a los PDI. Si las vistas previas de imágenes están desactivadas, los Lugares populares se muestran con iconos en lugar de miniaturas en el mapa. Las vistas previas de imágenes utilizan imágenes vinculadas a Wikidata/Wikipedia: en el modo *Solo sin conexión* las vistas previas dependen de los datos de Wikipedia descargados, mientras que en el modo *Solo en línea* se obtienen en línea.

Al tocar un PDI en el mapa se abre el [menú contextual de PDI](./map-context-menu.md), donde puede ver [fotos en línea](#online-photos) y acceder a los [artículos de Wikipedia](../plugins/wikipedia.md) vinculados.


## Fotos en línea {#online-photos}

*<Translate android="true" ids="help_article_map_map_context_menu_name,online_photos"/>*

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menú contextual de fotos en línea Android](@site/static/img/map/popular_places/online_photos_android.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menú contextual de fotos en línea iOS](@site/static/img/map/popular_places/online_photos_ios.png)

</TabItem>

</Tabs>

Esta es una sección dentro del [menú contextual de PDI](./map-context-menu.md) que muestra una vista previa de la foto del Lugar Popular (Wikipedia) seleccionado y fotos enlazadas al PDI en OpenStreetMap. Una foto de la etiqueta [`mapillary`](https://wiki.openstreetmap.org/wiki/Key:mapillary) del PDI se muestra primero, incluso cuando el [plugin de Mapillary](../plugins/mapillary.md) está desactivado. En Android, las fotos de la etiqueta [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax) vienen a continuación, por lo que el orden es Mapillary, Panoramax, Wikimedia. Si la etiqueta `panoramax` incluye varias fotos, se muestran todas. Puede desplazarse horizontalmente para navegar por las fotos disponibles, o tocar cualquier imagen para abrirla en [modo de pantalla completa](#gallery).

Las imágenes vistas en línea se almacenan en caché automáticamente para acceso sin conexión. Las fotos en caché muestran una pequeña insignia de modo sin conexión en la esquina. La cuadrícula de vista previa se adapta al tamaño de la pantalla en iPadOS y macOS, asegurando un diseño de imagen cómodo en pantallas más grandes. OsmAnd también evita activar solicitudes de red repetidas cuando se cierra la sección de Fotos en línea, y cancela solicitudes anteriores al cambiar rápidamente entre diferentes PDI.

### Galería {#gallery}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menú de galería Android](@site/static/img/map/gallery_menu_android.png)
![Menú de galería Android](@site/static/img/map/gallery_menu_android_1_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menú de galería iOS](@site/static/img/map/gallery_menu_ios.png)
![Menú de galería iOS](@site/static/img/map/gallery_menu_ios_1.png)

</TabItem>

</Tabs>

El **Menú de la galería** puede mostrar hasta **100 imágenes** relacionadas con el punto de interés seleccionado. Para ver estas imágenes, toque **Mostrar todo** (Android) / **Ver todo** (iOS). Puede deslizar a través de todas las fotos disponibles. Al tocar una foto se abre brevemente una vista detallada que muestra: *Descripción (texto completo)*, *Nombre*, *Fecha de adición*, *Autor*, *Licencia*.  

En iOS, iPadOS y macOS, puede navegar por las fotos utilizando las teclas del teclado (←/→ para moverse entre imágenes, Enter/Space para abrir).

También puede realizar las siguientes acciones en cada foto:

- **Compartir**  
  Comparta la imagen seleccionada utilizando cualquier aplicación compatible instalada en su dispositivo (por ejemplo, mensajería, correo electrónico o redes sociales). El contenido compartido incluye la imagen y su enlace de origen (si está disponible).

- **Detalles**  
  Abre una vista detallada que muestra metadatos sobre la imagen, incluyendo: *Descripción (texto completo)*, *Nombre*, *Fecha de adición*, *Autor*, *Licencia*, *Fuente* y *Enlace directo*. En Android, las fotos de Mapillary y Panoramax muestran *Autor*, *Añadida* (la fecha de captura), *Fuente*, *Licencia* y un *Enlace* a la página de la foto en [Mapillary](https://www.mapillary.com/) o [Panoramax](https://panoramax.xyz/). Las fotos 360° de Panoramax se muestran planas en OsmAnd. Para girarlas, abra la página de la foto con el *Enlace*.

  **Nota:** El idioma de la descripción depende del idioma de visualización de la aplicación. Si la descripción en el idioma seleccionado no está disponible, OsmAnd muestra la versión en inglés o la primera traducción disponible.

- **Abrir en el navegador**  
  Abre la página de origen de la imagen (generalmente en [Wikimedia Commons](https://commons.wikimedia.org/), o la página del visor de fotos para las fotos de Mapillary y Panoramax) en su navegador predeterminado. Esto le permite ver la imagen completa, la información de licencia y el contenido relacionado.

- **Descargar**  
  Guarda la imagen en el almacenamiento de su dispositivo. La imagen descargada se puede encontrar en la carpeta de descargas predeterminada de su dispositivo y se puede acceder a ella sin conexión.


**Nota:** Descargar guarda la imagen en el almacenamiento del dispositivo para uso sin conexión permanente, mientras que las fotos en caché se almacenan automáticamente y están disponibles sin conexión solo dentro de la aplicación.


## Artículos relacionados {#related-articles}

- [Menú contextual del mapa](./map-context-menu.md)
- [Configurar mapa](./configure-map-menu.md)
- [Buscar PDI](../search/search-poi.md)
- [Plugin de Wikipedia](../plugins/wikipedia.md)