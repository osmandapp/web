---
source-hash: 26e431e3610f66aa4ec61a74e1ce1e920f6146542cfa39555d64c8a1855707c1
sidebar_position: 11
sidebar_label: Viajes
title: Viajes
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


## Resumen {#overview}

Viajes en el Planificador Web muestra un mapa de calor de las trazas GPS públicas subidas a OpenStreetMap y le permite abrir cada una de las rutas que lo forman. Cuanto más brillante es la línea, más rutas pasan por ese lugar. Puede filtrar las rutas por actividad y fecha de subida, encontrar las rutas que pasan por cualquier punto del mapa, ver sus detalles y descargarlas como archivos GPX.

Viajes es gratuito y funciona sin una cuenta de OsmAnd. Solo es necesario iniciar sesión para guardar una ruta en OsmAnd Cloud o para informar de un error en una ruta.

![Mapa de calor de Viajes](@site/static/img/web/travel_heatmap.webp)


## Cómo abrirlo {#how-to-open}

Abra *Menú → Viajes* en [osmand.net/map](https://osmand.net/map/) o vaya directamente a [osmand.net/map/travel](https://osmand.net/map/travel/).

La dirección de la página conserva las actividades seleccionadas, el intervalo de fechas, los filtros, la ruta abierta y la posición del mapa, por lo que puede compartir un enlace a la misma vista.


## Actividad y fecha {#activity-and-date}

- **Actividad** — las actividades cuyas rutas se muestran en el mapa de calor. *Todas las actividades*, *A pie + ciclismo* y *Sin motor* seleccionan conjuntos habituales con un solo clic. Debajo están los grupos de actividades: *Conducción*, *Motociclismo*, *A pie*, *Deportes de invierno*, *Ciclismo*, *Deportes aéreos*, *Deportes acuáticos* y *Otros*. Despliegue un grupo para seleccionar actividades individuales, por ejemplo, *Bicicleta de montaña* en *Ciclismo*. Los grupos y actividades sin rutas en la vista actual del mapa aparecen atenuados en gris.
- **Fecha** — dos controles deslizantes definen el intervalo de meses en que las rutas se subieron a OpenStreetMap. El mapa de calor se actualiza mientras arrastra un control deslizante.

Cuando abre Viajes, se muestran todas las actividades de todo el periodo. El botón **Restaurar a valores predefinidos** de la parte superior del panel selecciona *A pie + ciclismo* para los últimos 10 años.

![Lista de actividades de Viajes](@site/static/img/web/travel_activity.webp)

### Rutas en esta vista del mapa {#tracks-in-this-map-view}

Debajo de los filtros, el panel muestra cuántas rutas hay en la vista actual del mapa, por ejemplo, **3 245 de 5 522 rutas aquí**. El primer número cuenta las rutas de las actividades seleccionadas en el intervalo de fechas seleccionado. El segundo cuenta las rutas de las mismas actividades en todas las fechas. La línea inferior enumera los grupos de actividades más grandes, por ejemplo, *Conducción 2 298 · Ciclismo 471*, y *+3 más* indica cuántos grupos más tienen rutas en la vista.

Haga clic en este bloque para abrir *Rutas en esta vista del mapa*: cada grupo de actividades de la vista con una barra y el número de rutas. Seleccione o desmarque un grupo aquí para cambiar el filtro de actividad, o despliéguelo para ver las actividades individuales.

![Rutas en esta vista del mapa](@site/static/img/web/travel_tracks_in_view.webp)


## Aspecto {#appearance}

El botón **Aspecto** (icono de paleta) de la parte superior del panel abre los ajustes del mapa de calor. Se guardan en su navegador, y el botón de restauración del panel Aspecto los devuelve a los valores predefinidos.

- **Algoritmo** — *Suave* dibuja líneas suaves, *Líneas finas y nítidas (zoom bajo)* mantiene las líneas definidas cuando el mapa está alejado, *Celdas sin procesar* muestra la cuadrícula de celdas del mapa a partir de la que se construye el mapa de calor.
- **Colores** — la paleta de colores del mapa de calor: *Turbo* (predeterminada), *Vivo (mapa claro)*, *Cálido (mapa oscuro)* y *Azul (mapa oscuro)*.
- **Escala** — *Ecualizada* reparte los colores de manera uniforme entre las rutas de la vista, de modo que los lugares con 1, 2 y 3 rutas tienen colores distintos. *Logarítmica* utiliza una escala logarítmica.
- **Mapa gris** — muestra un mapa base gris bajo el mapa de calor.
- **Anchura** y **Resplandor** — la anchura y el resplandor de las líneas. No disponibles para *Celdas sin procesar*.
- **Opacidad** — la opacidad del mapa de calor.
- **Mín. de rutas por celda** — el número mínimo de rutas necesario para dibujar un lugar en el mapa de calor. Con *1* se muestran todas las rutas. Los valores más altos dejan solo los recorridos utilizados por muchas personas.

![Aspecto de Viajes](@site/static/img/web/travel_appearance.webp)


## Encontrar rutas en el mapa {#find-tracks-on-the-map}

Haga clic en cualquier lugar del mapa para ver las rutas que pasan por ahí. En ese punto aparece un círculo de búsqueda, y el panel enumera las rutas que lo atraviesan, por ejemplo, *16 rutas (radio 443 m)*. Las rutas encontradas se dibujan en el mapa con los colores de sus actividades.

- **Mover el círculo** — arrástrelo por el mapa.
- **Cambiar el radio** — arrastre el tirador del borde del círculo. Una etiqueta emergente muestra el radio, de 10 m a 50 km. Al soltar el tirador, se actualiza la lista.
- **Eliminar el punto** — haga clic en **✕** en el encabezado de la lista.

Cada ruta de la lista muestra su nombre, distancia, velocidad media, número de puntos, actividad, la fecha en que se subió a OpenStreetMap y un enlace a su ID de OSM. El botón de ordenar del encabezado de la lista ordena las rutas por nombre, distancia, fecha o duración. De forma predeterminada, se muestran primero las rutas más recientes.

Si por el círculo pasan demasiadas rutas, el panel le pide que acerque el mapa y vuelva a hacer clic, o que seleccione menos actividades o meses. Con un radio amplio, solo se enumeran las rutas más cercanas.

![Círculo de búsqueda y lista de rutas de Viajes](@site/static/img/web/travel_search.webp)

### Filtros {#filters}

**Nota:** El botón **Filtros** (icono de engranaje) está disponible después de hacer clic en un punto del mapa. Un punto en el botón indica que algunos filtros difieren de los predeterminados.

Los filtros se aplican a las rutas encontradas alrededor del punto:

- **Radio** — *Automático (según el zoom)* o un radio fijo de 100 m a 50 km.
- **Filtros de etiquetas** — muestran solo las rutas con las etiquetas que introduzca. *Coincide con cualquier etiqueta* conserva las rutas con al menos una de las etiquetas, *Contiene todas las etiquetas* conserva las rutas que las tienen todas.
- **Filtros avanzados** — intervalos para *Distancia*, *Distancia máx. entre puntos*, *Velocidad*, *Velocidad máx.*, *Duración total* y *Waypoints*. Los límites de los controles deslizantes se ajustan a las rutas encontradas alrededor del punto.
- **Mostrar iconos de inicio y fin** — marca el inicio y el fin de las rutas encontradas en el mapa.

El botón de restauración del panel Filtros devuelve los filtros a los valores predefinidos.

![Filtros de Viajes](@site/static/img/web/travel_filters.webp)


## Detalles de la ruta {#track-details}

Seleccione una ruta de la lista para abrirla. La ruta se muestra en el mapa, y el panel presenta su información en las pestañas *Resumen* y *Puntos*:

- Puntos, distancia, tiempo, velocidad (mín./media/máx.), tiempo en movimiento, subida/bajada y altitud (mín./media/máx.).
- Un gráfico de altitud, velocidad y pendiente.
- Descripción, actividad, ID de OSM (un enlace a la ruta en OpenStreetMap) y la fecha en que se añadió.

Botones de la parte superior de la ficha de la ruta:

- **Descargar** — descarga el archivo GPX original.
- **Guardar en la nube** — guarda la ruta en su [OsmAnd Cloud](../personal/osmand-cloud.md). Disponible después de iniciar sesión.

![Detalles de una ruta en Viajes](@site/static/img/web/travel_track_details.webp)


## Informar de un error {#report-a-mistake}

**Nota:** Para enviar una opinión, inicie sesión en su cuenta de OsmAnd. Las opiniones de otros usuarios son visibles sin iniciar sesión.

En la parte inferior de la ficha de la ruta, la sección **¿Has visto un error?** muestra las opiniones ya enviadas sobre esa ruta. Para añadir la suya:

1. En **¿Qué está mal?**, elija *La ruta es correcta*, *Actividad incorrecta*, *Grabación GPS deficiente*, *La línea se aparta del recorrido real*, *Dibujada o planificada, no grabada* o *No es una ruta real*.
2. Si lo desea, elija la **Actividad real** y añada un **Comentario**.
3. Haga clic en **Añadir**.

Después de enviarla, puede cambiar su opinión con **Actualizar** o quitarla con **Eliminar mi opinión**. Las opiniones ayudan a mejorar la forma en que las rutas se asignan a las actividades.

![Informar de un error en Viajes](@site/static/img/web/travel_feedback.webp)


## Origen de las rutas {#track-sources}

Viajes muestra solo trazas GPS públicas de OpenStreetMap. Las rutas grabadas en OsmAnd no se añaden automáticamente. Para añadir su ruta, súbala a OpenStreetMap desde la aplicación ([Subir track GPS](../plugins/osm-editing.md#upload-gps-track)). El panel también incluye enlaces a la página de trazas GPS de OpenStreetMap y a estas instrucciones (*Trazas GPS de OpenStreetMap · Cómo subirlas*).


## Artículos relacionados {#related-articles}

- [Introducción al Planificador Web](./web-overview.md)
- [Rutas](./web-tracks.md)
- [Edición de OpenStreetMap](../plugins/osm-editing.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)