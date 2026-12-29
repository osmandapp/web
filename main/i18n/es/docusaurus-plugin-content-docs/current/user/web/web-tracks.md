---
source-hash: 691acdae756813975ca88fcb3e5fbca82e793e2046cb84c4dd634c1119a51b49
sidebar_position: 5
sidebar_label: Rutas
title: Rutas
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

El Planificador Web te ofrece una forma sencilla de trabajar con tus datos personales directamente en el navegador. Después de iniciar sesión, puedes abrir tus rutas, ajustarlas, crear nuevas o cargar archivos desde tu ordenador. 

Todos los cambios se sincronizan automáticamente a través de [OsmAnd Cloud](../personal/osmand-cloud.md), por lo que cualquier actualización que realices en la web aparecerá en tus dispositivos, y cualquier cosa que crees en tu teléfono también se mostrará aquí. Esto facilita el cambio entre plataformas y mantener tus datos consistentes dondequiera que uses OsmAnd.


## Cómo usar {#how-to-use}

Es una función de pago <ProFeature/>. Para usarla, inicia sesión en tu cuenta de OsmAnd Pro.

![Inicio de sesión en Rutas](@site/static/img/web/track_login.png) ![Inicio de sesión en Rutas](@site/static/img/web/track_login_2.png)

La sección de Rutas contiene todas las herramientas y acciones relacionadas con las rutas. Las siguientes opciones están disponibles:

- Mostrar rutas de [OsmAnd Cloud](#cloud-tracks).
- Añadir rutas en el mapa (carpeta **Visible en el mapa**).
- Ver toda la información de las rutas y el gráfico
- Modificar rutas y añadirlas a la Nube.
- Descargar y eliminar rutas.
- Crear nuevas carpetas o eliminarlas.
- Descargar carpetas como colección OSF u OBF.


## Importar rutas {#import-tracks}

Puedes importar rutas GPX al Planificador Web usando el botón Importar o arrastrando y soltando archivos GPX directamente sobre el mapa.

Para importar una ruta mediante arrastrar y soltar:
- Abre la sección Rutas.
- Arrastra uno o más archivos GPX desde tu ordenador.
- Suelta los archivos sobre el mapa o sobre una carpeta de rutas específica.

Cuando se arrastra un archivo sobre el mapa, se resalta el área disponible para soltarlo. Si sueltas el archivo directamente sobre el mapa, se importa en la carpeta Importar. Si lo sueltas sobre una carpeta existente, se importa en esa carpeta. Sin una suscripción activa de [OsmAnd Pro](../purchases/index.md), al soltar un archivo se abre un diálogo que explica que la importación de rutas requiere OsmAnd Pro.

El tamaño máximo de archivo es de 20 MB para archivos GPX y KML y de 2 MB para archivos KMZ. Los archivos más grandes no se importan y, en su lugar, aparece una advertencia. Cuando importas varios archivos a la vez, todos los archivos rechazados se enumeran en un solo mensaje. Las rutas de más de 20 MB que ya están almacenadas en OsmAnd Cloud tampoco se pueden abrir en la web, y aparece una notificación que sugiere abrirlas en la aplicación OsmAnd.

Una vez completada la importación, la ruta aparece en la lista de rutas, se sincroniza con [OsmAnd Cloud](../personal/osmand-cloud.md) y queda disponible en todos los dispositivos conectados a la misma cuenta.

Si una ruta no se puede importar o guardar en OsmAnd Cloud, un diálogo de error muestra el nombre del archivo y, cuando esté disponible, el motivo informado por el servidor.

![Arrastrar y soltar](@site/static/img/web/drag_and_drop.png)


## Visible en el mapa {#visible-on-the-map}

La vista **Visible en el mapa** enumera todas las rutas que se muestran actualmente en el mapa. Cualquier ruta se puede añadir a esta lista desde el panel principal de Rutas usando la opción **⋮ → Hacer ruta visible**.

Las rutas que son visibles en el mapa se resaltan en azul, mientras que las rutas que están actualmente ocultas aparecen en gris. Un interruptor junto a cada ruta te permite mostrarla u ocultarla rápidamente. El botón **Ocultar todo** desactiva todas las rutas visibles de una vez.

Debajo de la lista principal, la sección **Vistos recientemente** muestra rutas que se mostraron en el mapa anteriormente. Esto facilita volver a activar una ruta sin buscarla nuevamente en tus carpetas o en OsmAnd Cloud.

![Visible en el mapa](@site/static/img/web/visible_new.png) ![Visible en el mapa](@site/static/img/web/visible_new_2.png)


## Menú de carpeta de rutas {#track-folder-menu}

![Menú de carpeta de rutas](@site/static/img/web/collection_new.png)

Haz clic en el botón de tres puntos (⋮) para abrir el menú de *Carpeta de rutas*. Desde aquí, puedes:

 - Descargar como OSF.
 - Descargar como Colección OBF. Exporta la carpeta en Formato Binario de OsmAnd, eligiendo un [archivo OBF](https://osmand.net/docs/technical/osmand-file-formats/osmand-obf/) o un [Travel OBF](https://osmand.net/blog/routes#generated-travel-routes).
      -  **Archivo OBF**. Puedes descargar un mapa OBF sin conexión y abrirlo con OsmAnd en tu dispositivo. Es adecuado para mostrar un gran número de rutas en el mapa.
      -  **Travel OBF**. También puedes importar un mapa de rutas como un libro de viajes, lo que te permite seleccionar rutas individuales en el mapa y usarlas como archivos GPX normales. Un libro de viajes también admite funciones como mostrar rutas como puntos, filtrar rutas por tipo de actividad y filtrar waypoints.
 - Renombrar. Abre un diálogo donde puedes introducir un nuevo nombre para la carpeta seleccionada. El cambio se sincroniza con OsmAnd Cloud y aparecerá en todos los dispositivos conectados.
 - Eliminar. Abre un diálogo de confirmación. Eliminar una carpeta la elimina permanentemente junto con todas las rutas que contiene. Esta acción también se sincroniza a través de OsmAnd Cloud.

![Menú de carpeta de rutas](@site/static/img/web/collection_rename.png) ![Menú de carpeta de rutas](@site/static/img/web/collection_delete.png)

### Carpetas inteligentes {#smart-folders}

**Carpetas inteligentes** creadas en dispositivos móviles se pueden sincronizar y ver en la versión web a través de OsmAnd Cloud. Para asegurarte de que aparezcan en la web, la sincronización de [Ajustes de OsmAnd](../personal/osmand-cloud.md#select-data-to-back-up) debe estar habilitada en los ajustes de Cloud.  
Ve a: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,backup_data"/>*

Las carpetas inteligentes se almacenan actualmente como parte de la configuración global, por lo que se cargan en la Nube solo cuando la sincronización de Ajustes está activa. Después de crear o editar una carpeta inteligente, se recomienda ejecutar una sincronización manual para actualizar los datos.

En la web, las carpetas inteligentes se muestran en la lista de rutas con un icono de estrella distintivo, lo que facilita distinguirlas de las carpetas normales. El nombre de la carpeta se sincroniza primero, mientras que la lista de rutas depende de cómo esté configurada la carpeta en el dispositivo.

Las rutas se muestran solo si la configuración de la carpeta inteligente es compatible con la web. Esto incluye tanto los [ajustes de filtro](../personal/tracks/smart-folder.md#search-filter) como las [opciones de agrupación](../personal/tracks/smart-folder.md#managing-smart-folders). Si se utilizan parámetros no compatibles (por ejemplo, la ciudad más cercana), la carpeta puede aparecer sin rutas. Para una mejor compatibilidad, utiliza parámetros comunes como actividad, fecha, distancia o duración.

La sincronización de las carpetas inteligentes puede variar según la plataforma y la configuración de sincronización. Para obtener los resultados más consistentes, asegúrate de que la sincronización de Cloud esté habilitada y actualizada en todos los dispositivos.

En el menú de tres puntos (⋮) puedes realizar acciones adicionales para la carpeta inteligente. Puedes *Descargar como OSF*, *Descargar como colección OBF*, *Renombrar* o *Eliminar* la carpeta.

![Carpetas inteligentes](@site/static/img/web/smart_folder_new.png) ![Carpetas inteligentes](@site/static/img/web/smart_folder_menu_new.png)


## Rutas en la nube {#cloud-tracks}

Las rutas GPX que tienes en [OsmAnd Cloud](../personal/osmand-cloud.md) estarán disponibles para mostrar y editar después de iniciar sesión. Solo los **usuarios Pro** <ProFeature/> pueden acceder a ellas. Los usuarios de [**OsmAnd Start**](../personal/osmand-cloud.md#osmand-start) pueden descargar sus datos de la Nube incluso después de que expire su suscripción Pro.

Al seleccionar una ruta, el mapa centra automáticamente y ajusta el nivel de zoom para mostrar toda la ruta dentro del área visible del mapa.

También puedes abrir una ruta visible directamente desde el mapa. Pasa el cursor sobre la línea de la ruta para ver su nombre y, a continuación, haz clic en la línea o justo a su lado para abrir el panel de la ruta. El punto en el que has hecho clic se marca tanto en la línea de la ruta como en el gráfico. Mueve el puntero sobre el gráfico para ver otros puntos de la ruta, o haz clic en otra parte del mapa para quitar la marca.

Usa el botón **Enfoque** para ocultar todos los demás favoritos y rutas en el mapa, lo que facilita la revisión de la ruta seleccionada. Desactiva el modo Enfoque para restaurar la visibilidad de otros objetos del mapa.

Las siguientes funciones están disponibles después de elegir una ruta en la nube:
- *Información* - mostrando los datos de la ruta.
- *Elevación* - gráfico de elevación.
- *Velocidad* - gráfico de velocidad.
- *Pendiente* - gráfico de pendiente.
- *Recalcular elevación (Satélite)* - recalcula los valores de elevación para la ruta seleccionada y los muestra en el gráfico de elevación.
- *Tipo de carretera* - divide la ruta en segmentos por clasificación de carretera.
- *Superficie* - muestra los tipos de superficie a lo largo de la ruta.
- *Suavidad* - muestra la suavidad de los segmentos basada en etiquetas OSM.

![OsmAnd Web edición de GPX en la nube](@site/static/img/web/cloud_track_new.png) ![OsmAnd Web edición de GPX en la nube](@site/static/img/web/cloud_track_details_new.png)


## Artículos relacionados {#related-articles}

- [Administrar pistas](../personal/tracks/manage-tracks.md)
- [Analizador de rutas](../web/web-tracks-analyzer.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)