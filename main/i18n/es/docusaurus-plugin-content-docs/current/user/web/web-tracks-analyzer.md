---
source-hash: c35b48b75c008612b036302e055181306b64e216afa3939f782a05d93c7ed8f5
sidebar_position: 7
sidebar_label: Analizador de rutas
title: Analizador de rutas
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

**Analizador de rutas** es una herramienta web que ayuda a analizar segmentos de rutas repetidos entre puntos seleccionados en el mapa. Por ejemplo, puedes usarla para comparar tus recorridos en la misma subida o tus desplazamientos diarios. Para usar esta función con tus propios datos, necesitas una cuenta de OsmAnd Pro con rutas sincronizadas a OsmAnd Cloud; de lo contrario, tus rutas no estarán disponibles en el Planificador Web. Escanea tus rutas y encuentra todos los segmentos que pasan por la(s) ubicación(es) elegida(s), permitiéndote comparar velocidad, elevación, distancia y tiempo en múltiples actividades.

## Cómo usar {#how-to-use}

1. [Inicia sesión](./web-cloud.md#login) en tu cuenta de OsmAnd Pro en el Portal de mapas web. Tus rutas deben estar sincronizadas con [OsmAnd Cloud](./web-cloud.md#cloud-sync).
2. Abre *Menú → Analizador de rutas* (el icono de gráfico con una lupa).
3. En el panel **Seleccionar rutas**, elige **Todas las rutas** o solo las carpetas que necesites.
4. Haz clic derecho en el mapa y selecciona **Punto A**. Para analizar un segmento entre dos puntos, también establece **Punto B**.
5. Revisa la lista de segmentos encontrados, [ordénala y elige qué parámetros mostrar](#sorting-and-visible-parameters).

Con un punto, el analizador encuentra segmentos de rutas que pasan por la ubicación seleccionada. Con dos puntos, encuentra y analiza segmentos entre el Punto A y el Punto B.

![Analizador de rutas](@site/static/img/web/web_analyzer_select.png) ![Analizador de rutas](@site/static/img/web/web_analyzer_points_new.png)


## Ordenación y parámetros visibles {#sorting-and-visible-parameters}
Después de que el analizador encuentre segmentos coincidentes, los resultados se muestran como una lista. La lista se puede reordenar usando la opción **Ordenar**, que cambia cómo se listan los segmentos. Además, el botón **Campos** abre el panel de Parámetros visibles, donde puedes controlar qué parámetros de análisis se muestran para cada segmento. Puedes mostrar todos los parámetros disponibles o seleccionar solo aquellos relevantes para tu análisis.

Los parámetros disponibles incluyen:

- Velocidad máx., Velocidad media y Velocidad mín.
- Altitud máxima, Altitud media y Altitud mínima.
- Subida y Bajada.
- Fecha.
- Período de tiempo, Hora de inicio, Hora de fin, Duración y Tiempo en movimiento.
- Longitud.

![Analizador de rutas](@site/static/img/web/web_analyzer_sort.png) ![Analizador de rutas](@site/static/img/web/web_analyzer_fields.png)

## Análisis de datos {#data-analysis}

Cada segmento coincidente se muestra en la lista de resultados a la izquierda. Para cada segmento, se muestra un conjunto de parámetros calculados, dependiendo de qué Parámetros visibles estén habilitados.

Cada segmento también tiene un menú de tres puntos (⋮) con las siguientes acciones:
- Abrir ruta — abre la ruta completa relacionada con el segmento seleccionado.
- Ocultar ruta / Hacer ruta visible — controla si la ruta se muestra en el mapa.
- Excluir — elimina el segmento de los resultados actuales del análisis.

![Analizador de rutas](@site/static/img/web/web_analyzer_menu.png)

### Gráficos {#graphs}

Debajo del mapa, el analizador muestra un gráfico que visualiza los segmentos seleccionados. El gráfico representa datos solo para los segmentos encontrados entre los puntos seleccionados, no para las rutas completas.

El gráfico soporta cambiar entre diferentes tipos de datos:
- Altitud.
- Pendiente.
- Velocidad.
Solo se muestra un tipo de dato a la vez, y cambiarlo actualiza el gráfico inmediatamente.

Cuando hay múltiples segmentos, el gráfico muestra datos para varios segmentos simultáneamente. Un selector encima del gráfico te permite elegir cuántos gráficos de segmentos se muestran a la vez y cambiar entre ellos.

![Analizador de rutas](@site/static/img/web/web_analyzer_altitude.png) ![Analizador de rutas](@site/static/img/web/web_analyzer_tracks.png)

## Artículos relacionados {#related-articles}

- [Rutas](../web/web-tracks.md)
- [Administrar pistas](../personal/tracks/manage-tracks.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)