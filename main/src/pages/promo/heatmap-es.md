---
title: OsmAnd Heatmap — por dónde se mueve la gente de verdad, en bici, a pie o en coche
---

import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';

![Logo](@site/static/img/promo/logo_osmand_black.png)

# OsmAnd Heatmap: explora millones de trazas GPS reales

**OsmAnd Heatmap** muestra por dónde se mueve la gente realmente: a pie, en bici, en coche y más. Se construye a partir de las **[trazas GPS públicas de OpenStreetMap](https://www.openstreetmap.org/traces)**: cada traza subida por los contribuidores de OSM se cuenta por celda del mapa, por actividad y por mes de subida, y se dibuja como un mapa de calor. Cuanto más brillante es la línea, más trazas pasan por ese punto.

Está construido íntegramente sobre datos abiertos, y te permite ver cada traza que hay detrás de la imagen.

El mapa de calor forma parte de **[OsmAnd Web](https://osmand.net/docs/user/web/)**: abre [osmand.net/map/travel](https://osmand.net/map/travel/) o elige **Menu → [Travel](https://osmand.net/docs/user/web/)** en [osmand.net/map](https://osmand.net/map/). Es gratuito y funciona sin cuenta.

Al final de este artículo encontrarás una breve encuesta. Tu opinión define lo que viene después.

![OsmAnd Heatmap alrededor de Cracovia](@site/static/img/promo/heatmap/overview.webp)

:::note Qué contiene
Hay indexadas más de **8,3 millones** de trazas GPX de OSM. Unas **6,7 millones** se muestran en el mapa; el resto son trazas muy cortas, dispersas o ilegibles. Las trazas se agrupan por actividad: coche, ciclismo (carretera, MTB, gravel, e-bike…), a pie (senderismo, correr, caminar…), moto, deportes de invierno, deportes acuáticos, deportes aéreos y otros.
:::

_________________

## La interfaz

El panel **Travel** de la izquierda contiene los filtros principales y el mapa ocupa el resto de la pantalla. Cada cambio se aplica al instante, y la posición del mapa y los filtros se guardan en la URL de la página.

### Actividad y fecha

- **Activity** — las opciones rápidas **All activities**, **Foot + cycling** y **No motor** cambian las combinaciones habituales con un clic. Debajo, cada grupo de actividad tiene una casilla; despliega un grupo para elegir actividades concretas, por ejemplo solo *Mountain biking* dentro de *Cycling*. Los grupos sin trazas en la vista actual del mapa aparecen en gris.
- **Date** — dos deslizadores limitan el mes de subida a OSM: solo se dibujan las trazas subidas a OpenStreetMap en ese periodo.

Por defecto, el mapa de calor muestra **Foot + cycling** de los **últimos 10 años**.

![Actividades](@site/static/img/promo/heatmap/activities.webp)

### Trazas en esta vista del mapa

Bajo los filtros, una línea como **781 of 1,507 tracks here** te indica cuántas trazas de la vista actual del mapa coinciden con tus actividades en el periodo elegido, del total de trazas de esas actividades. La segunda línea muestra los grupos más grandes, por ejemplo *Cycling 439 · Foot 342*. Púlsala para ver todas las actividades de la vista del mapa con una barra y un recuento, y cambiar el filtro de actividad ahí mismo.

### Appearance

El botón de la paleta, en la parte superior del panel, abre la apariencia del mapa de calor.

![Appearance](@site/static/img/promo/heatmap/appearance.webp)

- **Algorithm** — *Smooth* dibuja cintas suaves, *Sharp thin lines* mantiene las líneas nítidas a poco zoom, *Raw cells* muestra la cuadrícula subyacente.
- **Colors** — cuatro paletas: *Turbo* (por defecto), *Vivid* para el mapa claro, *Hot* y *Blue* para el mapa oscuro.
- **Scale** — *Equalized* reparte los colores de forma uniforme entre las trazas visibles (así 1, 2 y 3 trazas tienen colores distintos), *Logarithmic* es la escala logarítmica clásica.
- **Grey map** — un mapa base gris y sobrio bajo la capa de calor.
- **Width**, **Glow** y **Opacity** de las líneas.
- **Min tracks per cell** — el número mínimo de trazas necesario para dibujar una línea. Con **1** se ve cada traza individual; con **5** solo aparecen los lugares donde se superponen al menos cinco trazas: las rutas populares destacan y el ruido desaparece.

Los ajustes de apariencia se recuerdan en tu navegador.

<a id="color-palettes"></a>**Paletas de colores.** Las mismas calles de Cracovia en las cuatro paletas: *Turbo* y *Vivid* sobre el mapa normal (arriba), *Hot* y *Blue* con **Grey map** activado (abajo).

<table class="blogimage">
  <tr>
    <td><img src={require('@site/static/img/promo/heatmap/palette-turbo.webp').default} alt="Paleta Turbo"/></td>
    <td><img src={require('@site/static/img/promo/heatmap/palette-vivid.webp').default} alt="Paleta Vivid"/></td>
  </tr>
  <tr>
    <td><img src={require('@site/static/img/promo/heatmap/palette-hot.webp').default} alt="Paleta Hot sobre el mapa gris"/></td>
    <td><img src={require('@site/static/img/promo/heatmap/palette-blue.webp').default} alt="Paleta Blue sobre el mapa gris"/></td>
  </tr>
</table>

### Trazas bajo el clic

El mapa de calor no es solo una imagen: puedes llegar a las trazas que hay detrás. **Haz clic en cualquier punto del mapa**: aparece un círculo de búsqueda y el panel lista las trazas que pasan por él, con su nombre, longitud, velocidad media, actividad y fecha de subida. El radio se ajusta al nivel de zoom; arrastra el círculo para moverlo o quita el punto con **✕**. El botón de ordenación ordena la lista, por ejemplo por fecha.

**Cambia el tamaño del círculo directamente en el mapa.** Arrastra el pequeño tirador de su borde: una etiqueta muestra el nuevo radio, de 10 m a 50 km. Al soltarlo, la lista se actualiza con todas las trazas que cruzan el círculo, tanto si quedan dentro por completo como solo en parte. Así eliges exactamente la zona cuyas trazas quieres ver.

![Cambiar el tamaño del círculo de búsqueda](@site/static/img/promo/heatmap/search-radius.gif)

Una vez elegido un punto, el botón del engranaje abre **Filters**:

![Filtros](@site/static/img/promo/heatmap/filters.webp)

- **Radius** — *Auto (by zoom)* o un radio fijo de 100 m a 50 km.
- **Tag filters** — conserva solo las trazas con las etiquetas que escribas (cualquiera de ellas o todas).
- **Advanced filters** — distancia, distancia máxima entre puntos, velocidad media y máxima.

### Detalles de la traza y valoraciones

Elige una traza de la lista para abrir su ficha: la traza se dibuja en el mapa y el panel muestra su distancia, tiempo, velocidad, perfil de altitud, descripción, actividad, OSM ID (enlace a la traza original en OSM), etiquetas y fecha de subida. **Download** te da el archivo GPX original de OpenStreetMap con tiempo y altitud; **Save to OsmAnd Cloud** lo guarda en tu cuenta.

Al final de la ficha, **Noticed a mistake?** muestra lo que otros han dicho sobre la traza. Los usuarios con sesión iniciada pueden enviar su propia valoración: así ayudas a limpiar los datos (mira el ejemplo de abajo).

_________________

## Ejemplo: senderos de bicicleta de montaña en Alta Austria

Busquemos las rutas de MTB alrededor de Kallham, Austria (48,34° N, 13,66° E) que la gente recorrió en los últimos cinco años.

**1. Elige la actividad.** Abre la lista **Activity** y marca solo **Mountain biking** dentro de **Cycling**.

**2. Fija el periodo.** Mueve el deslizador izquierdo de fecha a Dec 2021: las trazas más antiguas no hacen falta.

**3. Fija la densidad.** En **Appearance**, pon **Min tracks per cell** a **3**: solo quedan los senderos recorridos por al menos tres personas.

O simplemente abre [este enlace](https://osmand.net/map/travel/?activity=mountain_biking&dateFrom=2021-12&dateTo=2026-12#13/48.3388/13.6612): ya incluye la actividad, el periodo y la posición del mapa (el ajuste de densidad se guarda en tu navegador, así que fíjalo una vez en Appearance).

El mapa muestra ahora la red de senderos que los ciclistas de montaña usan de verdad:

![Mapa de calor MTB cerca de Kallham](@site/static/img/promo/heatmap/example-filter-map.webp)

**4. Haz clic en un sendero.** Haz clic en una de las líneas brillantes. Aparece el círculo en el mapa, se dibujan las trazas que pasan por él y el panel las lista:

![Trazas bajo el clic](@site/static/img/promo/heatmap/example-tracks-list.webp)

**5. Selecciona una traza.** Haz clic en un elemento de la lista: la traza se muestra en el mapa y se abre su ficha. **Download** te da el archivo GPX original.

![Traza seleccionada](@site/static/img/promo/heatmap/example-track-selected.webp)

**6. Deja una valoración.** Desplázate por la ficha hasta **Noticed a mistake?**.

<table class="blogimage">
  <tr>
    <td><img src={require('@site/static/img/promo/heatmap/review.webp').default} alt="Noticed a mistake?"/></td>
    <td><img src={require('@site/static/img/promo/heatmap/review-verdicts.webp').default} alt="What's wrong?"/></td>
  </tr>
</table>

Inicia sesión con tu **cuenta de OsmAnd** (la que usas para OsmAnd Cloud) en [osmand.net/map/account](https://osmand.net/map/account/), elige en **What's wrong?** — *Track is correct*, *Wrong activity*, *Poor GPS recording*, *Line is off the real route*, *Drawn or planned, not recorded* o *Not a real track* —, indica opcionalmente la **Actual activity** y añade un comentario, y pulsa **Add**.

Tu valoración se guarda y se muestra bajo la traza para todos. Nos ayuda a mejorar la clasificación de actividades y a limpiar los datos.

_________________

## Consejos

- La URL conserva la posición del mapa, las actividades y el periodo, así que puedes compartir un enlace a cualquier lugar con tus filtros.
- Para el aspecto clásico de mapa de calor usa *Grey map* con la paleta *Hot* o *Blue*.
- En una calle concurrida pueden pasar cientos de trazas por el círculo: acerca el zoom, elige un radio menor o acota las actividades y las fechas.
- El botón **Reset to default**, en la parte superior del panel, restablece Foot + cycling y los últimos 10 años.

## Añade tus propias trazas

El mapa de calor se construye únicamente a partir de las trazas GPS públicas de [OpenStreetMap](https://www.openstreetmap.org/traces). Las trazas grabadas en OsmAnd no se añaden automáticamente: si quieres que tus rutas en bici y a pie aparezcan en el mapa de calor, súbelas a OpenStreetMap. Para ello necesitas una [cuenta de OpenStreetMap](https://www.openstreetmap.org/user/new) gratuita.

**Desde OsmAnd** (Android e iOS):

1. Activa el complemento **OpenStreetMap editing**: *Menu → Plugins*. Mira [cómo activar un complemento](https://osmand.net/docs/user/plugins/#enable--disable).
2. En los ajustes del complemento, pulsa **Login to OpenStreetMap** e inicia sesión con tu cuenta de OSM. Mira [Authorization](https://osmand.net/docs/user/plugins/osm-editing#authorization).
3. Abre una traza grabada en *Menu → My Places → Tracks* y elige **Upload to OpenStreetMap**: en Android está en la pestaña *Options* del menú de la traza, en iOS en la pestaña *Actions*. Para subir varias trazas a la vez, selecciónalas en la lista de trazas y usa el mismo comando.
4. Añade una descripción y etiquetas si quieres, y pon la visibilidad en **Identifiable** para que la traza sea pública.

Todos los ajustes se explican en [Upload GPS track](https://osmand.net/docs/user/plugins/osm-editing#upload-gps-track).

:::tip Por qué subirlas desde OsmAnd
No tienes que etiquetar la actividad a mano. OsmAnd la asigna automáticamente según el perfil con el que grabaste —ciclismo, senderismo, coche, etc.— y la envía a OpenStreetMap como etiqueta. El mapa de calor usa la misma lista de actividades que OsmAnd, así que tu traza cae en el grupo correcto. Si la actividad no es la correcta, es fácil cambiarla antes de subirla: en el menú de la traza ([Track activity type](https://osmand.net/docs/user/map/tracks/track-context-menu#track-activity-type)) o para muchas trazas a la vez en *My Places → Tracks* ([modo de selección](https://osmand.net/docs/user/personal/tracks/manage-tracks#selection-mode)). En el sitio web tienes que escribir tú las etiquetas de actividad.
:::

**Desde la web de OpenStreetMap:** inicia sesión en [openstreetmap.org](https://www.openstreetmap.org/), abre [Upload a trace](https://www.openstreetmap.org/traces/new), elige tu archivo GPX, añade una descripción y etiquetas que indiquen la actividad (por ejemplo *hiking* o *mtb*), pon la visibilidad en **Identifiable** y pulsa **Upload**.

Una traza nueva aparece en las [trazas GPS de OSM](https://www.openstreetmap.org/traces) en aproximadamente una hora, y en el mapa de calor tras la siguiente actualización de datos.

## Cuéntanos qué opinas

Tu opinión decide hacia dónde va el mapa de calor.

- **Encuesta de 2 minutos** — cómo lo usas y qué falta: [formulario de opinión sobre el Heatmap](https://docs.google.com/forms/d/e/1FAIpQLSdCoeb5zfARGb7fBoFPFBviY-pH-PS53NsvnNAYaessiTClRQ/viewform)
- **Valora las trazas** — haz clic en un sendero que conozcas, abre una traza y dinos si algo está mal. Lleva unos segundos y mejora los datos directamente (inicia sesión antes con tu cuenta de OsmAnd).

_________________

<LinksSocial/>
<LinksTelegram/>
