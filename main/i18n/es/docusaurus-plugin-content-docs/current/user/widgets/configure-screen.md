---
source-hash: 2df0aa40fa745d7bea67d053fadad8f1edc6460aba5fef619aa49fec471a010e
sidebar_position: 1
title:  Configurar pantalla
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

El menú **Configurar pantalla** en OsmAnd le permite personalizar la interfaz del mapa añadiendo y organizando widgets, botones y acciones rápidas en múltiples paneles.

Usted puede:

- Añadir widgets [informativos](../widgets/info-widgets.md), [de navegación](../widgets/nav-widgets.md) y [relacionados con marcadores](../widgets/markers.md).
- Añadir o editar [Acciones rápidas](../widgets/quick-action.md), [Botones personalizados](../widgets/quick-action.md#custom-buttons) y [Botones predeterminados](../widgets/map-buttons.md).
- Organizar widgets en paneles (superior, inferior, izquierdo, derecho, central).
- Crear múltiples **páginas** dentro de los paneles laterales, elegir el tamaño de los widgets.
- Elegir la altura de la fila y alternar los iconos de los widgets.
- Personalizar la [apariencia del panel de widgets](#widget-panel-appearance).

Todos los widgets son [dependientes del perfil](../personal/profiles.md) — cada perfil tiene su propio diseño, orden, visibilidad y configuración.


<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Ir a: *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*  

![Menú Configurar pantalla](@site/static/img/widgets/configure_screen_overview.webp)  ![Menú Configurar pantalla](@site/static/img/widgets/configure_screen_overview_2.webp)  

</TabItem>

<TabItem value="ios" label="iOS">  

Ir a: *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*  

![Menú Configurar pantalla](@site/static/img/widgets/configure_screen_overview_ios.webp)  

</TabItem>

</Tabs>


## Paneles de widgets {#widget-panels}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Ir a: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_widgets"/>*  

![Configurar pantalla](@site/static/img/widgets/configure_screen_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Ir a: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_widgets"/>*  

![Configurar pantalla](@site/static/img/widgets/configure_screen_ios.png)

</TabItem>

</Tabs>

OsmAnd le permite organizar la interfaz del mapa utilizando paneles de widgets personalizables.  
Puede añadir, reordenar, agrupar y eliminar widgets en los siguientes paneles:

- **Panel superior**
- **Panel inferior**
- **Panel izquierdo**
- **Panel derecho**

Cada panel admite diferentes comportamientos de diseño:

- Los **paneles superior e inferior** muestran los widgets en filas. Puede colocar uno o dos widgets por fila y añadir varias filas si es necesario.
- Los **paneles izquierdo y derecho** admiten varias páginas. Puede agrupar widgets en páginas separadas y cambiar entre ellas.


### Catálogo de widgets {#widgets-catalog}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menú Configurar pantalla](@site/static/img/widgets/configure_screen_widgets_panels_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menú Configurar pantalla](@site/static/img/widgets/configure_screen_widgets_panels_ios.png)

</TabItem>

</Tabs>

***Widgets de navegación:***  

- [Rumbo](../widgets/nav-widgets.md#bearing-widget).  
    Este conjunto muestra el rumbo absoluto o relativo a un objetivo en unidades angulares.  
    Se incluyen 3 widgets: *Rumbo relativo*, *Rumbo magnético*, *Rumbo verdadero*.

- [Perfil de elevación](../widgets/nav-widgets#elevation-widget) (*Solo superior/inferior*, *Solo Android*).  
    Muestra la elevación y la pendiente de la ruta.

- [Carriles](../widgets/nav-widgets#lanes) (*Solo superior/inferior*).  
    Guía visual de carriles.

- [Barra de marcadores de mapa](../widgets/markers.md#configure-marker-widgets) (*Solo superior/inferior*).  
    Muestra la distancia/dirección a los marcadores guardados.  
    Configurable para 1 o 2 marcadores.

- [Punto de navegación](../widgets/nav-widgets.md#navigation-points).  
    El conjunto muestra la distancia restante a un destino, punto intermedio, hora de llegada a un punto intermedio o tiempo de viaje para una ruta calculada.  
    Se incluyen 4 widgets: [Distancia al destino](../widgets/nav-widgets.md#distance-to-destination), [Distancia a punto intermedio](../widgets/nav-widgets.md#distance-to-intermediate), [Tiempo hasta punto intermedio](../widgets/nav-widgets.md#time-to-intermediate), [Tiempo hasta el destino](../widgets/nav-widgets.md#time-to-destination).

- [Maniobras de ruta](../widgets/nav-widgets.md#next-turn) (*Solo panel izquierdo/derecho*).  
    Este conjunto se activa durante la navegación y muestra la distancia y la flecha a la siguiente maniobra.  
    Se incluyen 3 widgets: *Próximo giro*, *Próximo giro (pequeño)*, *Segundo próximo giro*.

- [Límite de velocidad](../widgets/nav-widgets.md#speed-limit).  
    Muestra el límite de velocidad actual para la carretera.

- [Velocímetro](../widgets/info-widgets.md#speedometer).  
    Muestra la velocidad actual basada en datos de GPS y la velocidad limitada basada en [datos de OpenStreetMap](https://wiki.openstreetmap.org/wiki/Key:maxspeed).

- [Nombre de la calle](../widgets/nav-widgets#street-name) (*Solo superior/inferior*).  
    Muestra la calle actual o la próxima.

<br/>

***Widgets informativos:***

- [Altitud](../widgets/info-widgets.md#altitude-widgets).  
    El conjunto muestra la altitud sobre el nivel del mar para la ubicación actual o para el centro del mapa actual.  
    Se incluyen 2 widgets: *Altitud: ubicación actual*, *Elevación: centro del mapa*.

- [Velocidad media](../widgets/info-widgets.md#average-speed).  
    Muestra la velocidad media del viaje actual.

- [Nivel de batería](../widgets/info-widgets.md#battery-level).  
    Muestra el nivel de batería del dispositivo.

- [Widgets de coordenadas](../widgets/info-widgets#coordinates-widget) (*Solo superior/inferior*).  
    Este conjunto muestra las coordenadas geográficas de la geolocalización actual.  
    Se incluyen 2 widgets: *Coordenadas: centro del mapa*, *Coordenadas: ubicación actual*.

- [Velocidad actual](../widgets/info-widgets.md#current-speed).  
    Muestra la velocidad del sensor GPS.

- [Hora actual](../widgets/info-widgets.md#current-time).  
    Muestra la hora actual del sistema.

- [Tasa de planeo](../widgets/info-widgets.md#glide-ratio).  
    Los widgets muestran la tasa de planeo al objetivo y la tasa de planeo media para el vuelo actual.  
    Se incluyen 2 widgets: *Tasa de planeo al objetivo*, *Tasa de planeo media*.

- [Información GPS](../widgets/info-widgets.md#gps-info) (*Solo Android*).  
    Muestra el número de satélites detectados.

- [Marcadores de mapa](../widgets/markers.md).  
    El conjunto muestra la distancia o la hora estimada de llegada (ETA) para los dos primeros marcadores en [la lista](https://osmand.net/docs/user/personal/markers#itinerary-list).  
    Se incluyen 2 widgets: *Primer marcador*, *Segundo marcador*.

- [Regla de radio](../widgets/info-widgets.md#radius-ruler).  
    Muestra la distancia entre su ubicación y un punto en el mapa, rodeado por la [herramienta Regla de radio](../widgets/radius-ruler.md).

- [Amanecer, atardecer](../widgets/info-widgets.md#sun-position).  
    Muestra la hora del próximo amanecer o atardecer para el centro del mapa.  
    Se incluyen 2 widgets: *Amanecer*, *Atardecer*.

<br/>

***Widgets basados en complementos:***  

- [Notas de audio/vídeo](../widgets/info-widgets.md#audiovideo-notes-widget).  
    Acceso rápido para capturar medios.  
    Se incluyen 4 widgets: *Bajo demanda*, *Grabar audio*, *Grabar vídeo*, *Hacer una foto*.

- [Widgets de desarrollador](../widgets/info-widgets.md#developer-widgets).  
    Muestra información opcional.  
    Se incluyen 5 widgets: *FPS de renderizado de mapa*, *Inclinación de cámara*, *Elevación de cámara*, *Nivel de zoom*, *Distancia de la cámara al objetivo*, *RAM disponible*.  

- [Widgets de sensores externos](../widgets/info-widgets.md#external-sensors-widgets).  
    El conjunto ayuda a rastrear datos de sensores BLE/ANT+ en tiempo real.  
    Se incluyen 6 widgets: *Frecuencia cardíaca*, *Potencia de bicicleta* (*Solo Android*), *Cadencia de bicicleta*, *Velocidad de bicicleta*, *Distancia de bicicleta*, *Temperatura*.

- [Mapillary](../widgets/info-widgets.md#mapillary-widget).  
    Abre la aplicación Mapillary para imágenes a nivel de calle.

- [Estado de OsmAnd Tracker](../widgets/info-widgets.md#tracker-widget).  
    Acceso rápido a la [aplicación OsmAnd Tracker](https://play.google.com/store/apps/details?id=net.osmand.telegram).

- [Widget de aparcamiento](../widgets/info-widgets.md#parking-widget).  
    Distancia desde el centro de la pantalla hasta la ubicación de aparcamiento guardada.

- [Grabación de viaje](../widgets/info-widgets.md#trip-recording-widgets).  
    Inicia y detiene la grabación de la ruta y muestra los datos de la grabación de la ruta.  
    Se incluyen 4 widgets: *Distancia*, *Duración*, *Ascenso*, *Descenso*.

- [Tiempo](../widgets/info-widgets.md#weather-widgets).  
    Muestra información meteorológica detallada.  
    Se incluyen 5 widgets: *Temperatura*, *Presión del aire*, *Viento*, *Nubes*, *Precipitación*.

:::note Widgets dependientes del panel

- Solo disponibles en los **paneles superior e inferior** y deben colocarse en filas separadas: *Widgets de coordenadas, Widget de perfil de elevación, Widget de carriles, Barra de marcadores de mapa, Widget de nombre de calle*.
- Solo disponibles en los **paneles izquierdo y derecho**: *Maniobras de ruta*.

:::


### Filas {#rows}


<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menú Configurar pantalla](@site/static/img/widgets/configure_screen_widgets_rows_1_andr.png)  ![Menú Configurar pantalla](@site/static/img/widgets/configure_screen_widgets_rows_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menú Configurar pantalla](@site/static/img/widgets/configure_screen_widgets_rows_1_ios.png)  ![Menú Configurar pantalla](@site/static/img/widgets/configure_screen_widgets_rows_ios.png) 

</TabItem>

</Tabs>



La función **Modo de fila** le permite añadir tantas filas como sea necesario a los paneles superior e inferior. Puede mostrar varios widgets por fila, aumentando la cantidad de información visible.

***Cómo configurar filas:***

- **Añadir widgets**: Toque el botón *Más* (Android) o *Añadir widget* (iOS), luego seleccione de la lista de widgets disponibles.
- **Reordenar widgets**: Toque el botón *Lápiz* (Android) o *Editar* (iOS) para reorganizar los widgets.
- **Añadir filas**: Toque el botón *Añadir fila* para crear nuevas filas para sus widgets.
- **Mover widgets**: Arrastre los widgets entre diferentes filas.
- **Acceder a la configuración del widget**: Toque el icono *"i"* (Android) o la flecha *">"* (iOS) para abrir la configuración del widget.
- **Guardar cambios**: Toque *Aplicar* (Android) o *Hecho* (iOS) para guardar el diseño.


#### Tipos de widgets y restricciones {#widget-types-and-restrictions}

El modo le permite añadir **más de un widget en una sola fila** en los paneles superior e inferior para mostrar tanta información como sea necesario.  

- **Widgets complejos**. Solo se puede añadir un widget complejo por fila. Estos incluyen:
    - [Barra de marcadores de mapa (*Solo Android*)](../widgets/markers.md#configure-marker-widgets)
    - [Nombre de la calle](../widgets/nav-widgets#street-name)
    - [Widgets de coordenadas](../widgets/info-widgets#coordinates-widget)
    - [Carriles](../widgets/nav-widgets#lanes)
    - [Perfil de elevación (*Solo Android*)](../widgets/nav-widgets#elevation-widget)
    - [Maniobras de ruta](../widgets/nav-widgets.md#next-turn)

- **Widgets simples**. Se pueden añadir varios widgets simples a una sola fila. Estos widgets pueden mostrar *Nombre*, *Unidades de medida*, *Valor* e *Icono*. 

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Contorno de widget Android](@site/static/img/widgets/simple_widgets_andr.png) 

</TabItem>

<TabItem value="ios" label="iOS">  

![Contorno de widget iOS](@site/static/img/widgets/simple_widgets_ios.png) 

</TabItem>

</Tabs>


### Páginas {#pages}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Ir a: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate android="true" ids="map_widget_left"/> → Editar → Añadir página*  

![Página de widget](@site/static/img/widgets/widget_page_1_andr.png) ![Página de widget](@site/static/img/widgets/widget_page_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Ir a: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate ios="true" ids="map_widget_left"/> → Editar → Añadir página*

![Página de widget](@site/static/img/widgets/widget_page_1_ios.png) ![Página de widget](@site/static/img/widgets/widget_page_2_ios.png)  

</TabItem>

</Tabs>

Los widgets en los paneles derecho e izquierdo se pueden agrupar en **Páginas**. La función **Modo de páginas** le permite añadir 5 páginas a los paneles izquierdo y derecho.

***Cómo configurar filas:***

- **Añadir una página**. Vaya a la configuración del panel izquierdo/derecho y toque *Editar → Añadir página*.
- **Organizar widgets por página**. Esta función es útil cuando se necesitan diferentes conjuntos de widgets para diferentes tareas, como navegar en lugar de explorar el mapa.
- Las páginas le permiten crear **conjuntos de widgets** para escenarios específicos, mejorando el flujo de trabajo y reduciendo el desorden.


## Ajustes de widget {#widget-settings}

![Menú Configurar pantalla](@site/static/img/widgets/configure_screen_widgets_settings_1_andr.png)   ![Menú Configurar pantalla](@site/static/img/widgets/configure_screen_widgets_settings_2_andr.png)

Estos ajustes se aplican solo al widget seleccionado.

1. **Opciones de tamaño de widget** (*para todos los paneles*):  
    Puede personalizar el tamaño de los **Widgets simples** en los **paneles superior, inferior, izquierdo y derecho**:

    - **Pequeño**. Ideal para pantallas compactas, ahorrando más espacio en la pantalla para los mapas.
    - **Mediano** (*tamaño de widget predeterminado*). Equilibra la visibilidad y el uso del espacio.
    - **Grande**. Proporciona información de widget más grande y visible.  

2. **Ocultar iconos de widgets** (*para los paneles superior e inferior*):

    - Mejora la claridad y maximiza el espacio para datos importantes.
    - Especialmente útil al mostrar muchos widgets en la misma **fila**.

3. **Visibilidad de la etiqueta de texto del widget**

    - La visibilidad de la etiqueta de texto depende del tamaño del widget y la ubicación del panel. En los tamaños Mediano y Grande, las etiquetas siempre se muestran.
    - En el tamaño Pequeño, las etiquetas no se muestran en los paneles Izquierdo y Derecho. En los paneles Superior e Inferior, la etiqueta puede ocultarse automáticamente (cuando se posiciona en el lado derecho) para mantener los valores numéricos completamente visibles.
    - No hay una opción separada para activar o desactivar las etiquetas de texto.

<!--
3. **Hiding widget text labels**:

    - Automatically hides text labels to keep numeric information fully visible in compact layouts.
    - Helps maintain a clean and readable widget arrangement when space is limited.  
--> 

4. **Tamaño individual para diferentes filas** (*para todos los paneles*):

    - Los widgets se pueden dimensionar individualmente ajustando el tamaño de la fila y la columna.
    - **NOTA:** Cambiar el tamaño de un widget en una fila/columna cambiará el tamaño de todos los widgets en esa fila/columna.

5. **Para cambiar el tamaño del widget y la visibilidad del icono:**

    - Seleccione un widget que ya haya añadido al panel.  
    - Toque el icono de *Ajustes* en el lado derecho del campo del widget.
    - Toque el ajuste *Tamaño* y seleccione uno de los tamaños disponibles.
    - Cambie a la posición de apagado, en el campo *Mostrar icono*.


## Apariencia del panel de widgets {#widget-panel-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ir a: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_appearance"/>*

![Apariencia del panel de widgets](@site/static/img/widgets/widget_appearance.webp) ![Apariencia del panel de widgets](@site/static/img/widgets/widget_appearance_2.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Ir a: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_appearance"/>*

![Apariencia del panel de widgets](@site/static/img/widgets/widget_appearance_ios.webp) ![Apariencia del panel de widgets](@site/static/img/widgets/widget_appearance_2_ios.webp)

</TabItem>

</Tabs>

Los ajustes de apariencia le permiten personalizar el aspecto de todos los widgets en el panel seleccionado. Cada panel (*Superior*, *Inferior*, *Izquierdo*, *Derecho*) tiene sus propios ajustes de apariencia.

1. **Altura**. Controla la altura de los widgets en el panel seleccionado. Para los paneles Izquierdo y Derecho, este ajuste cambia la **altura del widget**. Para los paneles Superior e Inferior, cambia la **altura de la fila**. Opciones disponibles: *Original (predeterminado)*, *Pequeño*, *Mediano*, *Grande*.

2. **Icono**. Controla la visibilidad del icono. Opciones disponibles: *Original (predeterminado)*, *Activado*, *Desactivado*. 

3. **Color del texto**. Cambia el color del texto principal del widget. Opciones disponibles: *Predeterminado*, *Automático*, *Personalizado*. Cuando se selecciona **Personalizado**, puede configurar colores separados para los modos **Día** y **Noche**. Una vista previa en vivo muestra los colores seleccionados antes de aplicarlos.

4. **Color del texto secundario**. Cambia el color de los nombres y unidades de los widgets. Opciones disponibles: *Predeterminado*, *Automático*, *Personalizado*.

5. **Color de fondo**. Cambia el color de fondo de los widgets en el panel seleccionado. Opciones disponibles: *Predeterminado*, *Transparente*, *Personalizado*.

:::tip Compra
El color de fondo personalizado es una [función de pago](../purchases/index.md).  
:::

6. **Vista previa**. El área de vista previa muestra cómo se verán los widgets con los ajustes de apariencia seleccionados actualmente.

7. **Copiar ajustes de apariencia:**

    - Toque el menú ⋮ en la esquina superior derecha.
    - Seleccione Copiar desde.
    - Elija una de las siguientes opciones: *Otro perfil* o *Uno de los otros paneles*.

8. **Restablecer a predeterminado**. Devuelve todos los ajustes de apariencia del panel seleccionado a sus valores predeterminados.

    - *Android*. Toque el icono de restablecimiento en la esquina superior derecha.
    - *iOS*. Toque *Restablecer a predeterminado* en la parte inferior de la pantalla y confirme la acción.


## Personalización de paneles {#panels-customization}

### Menú contextual del widget {#widget-context-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menú contextual del widget](@site/static/img/widgets/widget_context_menu_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menú contextual del widget](@site/static/img/widgets/widget_context_menu_ios_new.png)

</TabItem>

</Tabs>

El **menú contextual del widget** proporciona una forma rápida de administrar y configurar widgets directamente desde la pantalla del mapa. Puede acceder a él ***manteniendo pulsado*** cualquier widget para personalizar el diseño de los widgets sin salir del mapa.


- **Añadir widget a la derecha/izquierda** (solo para *paneles superior e inferior*)
    - Seleccione una posición para el nuevo widget en relación con el actual.
    - Elija el widget de la lista de [Widgets disponibles](#widgets-catalog).

- **Añadir widget arriba/abajo** (solo para *paneles izquierdo y derecho*)
    - Seleccione si desea colocar el nuevo widget arriba o abajo del widget actual.
    - Toque el widget requerido en la lista para añadirlo a la posición especificada.

- **Ajustes**
    - Acceda a la configuración del widget (si está disponible) para personalizar su apariencia o comportamiento.

- **Eliminar**
    - Elimine el widget del panel.
    - Un aviso de confirmación garantiza que la acción sea intencional.

- **Mostrar pista en el mapa** 
    - Disponible para los widgets de [Grabación de viaje](../plugins/trip-recording.md).
    - Muestra su pista grabada actualmente en el mapa.

- **Restablecer velocidad media** (ejemplo de *Acciones específicas del widget*)
    - Disponible para el widget [Velocidad media](../widgets/info-widgets.md#average-speed).
    - Mantenga pulsado para restablecer instantáneamente el valor de la velocidad durante un viaje.


### Copias de widgets {#copies-of-widgets}

*Menú de OsmAnd → Configurar pantalla → Widgets → Panel*  

![Duplicado de widget](@site/static/img/widgets/widget_dublicate.png)  

OsmAnd le permite añadir múltiples instancias del mismo widget a diferentes paneles o páginas. Esta función es particularmente útil cuando necesita información consistente en diferentes vistas o perfiles.  

***Cómo duplicar widgets:***

- **Añadir el widget**. Vaya a: *Menú de OsmAnd → Configurar pantalla → Widgets → Panel →* **Añadir** *widget*.
- **Duplicar usando el menú contextual**. Toque el widget y seleccione **Duplicar** de la lista de acciones.
- **Método alternativo**. Seleccione el mismo widget de la lista de *Widgets disponibles* y toque *Añadir*.


### Mover o eliminar {#move-or-delete}

*Menú de OsmAnd → Configurar pantalla → Widgets → Panel*  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menú Configurar pantalla](@site/static/img/widgets/configure_screen_remove_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menú Configurar pantalla](@site/static/img/widgets/configure_screen_remove_ios.png) 

</TabItem>

</Tabs>



Puede reorganizar o eliminar widgets de la pantalla de la aplicación utilizando el modo **Editar**.  

***Cómo mover un widget:***

- Vaya a: *Menú de OsmAnd → Configurar pantalla → Widgets → Panel → Botón Editar*.
- Mantenga pulsado el **icono a la derecha** del widget.
- Arrástrelo a la posición requerida en la lista de widgets.

***Cómo eliminar un widget:***  

- Siga los mismos pasos que arriba.
- Toque el **icono de menos** a la izquierda del nombre del widget.
- Confirme la eliminación cuando se le solicite.


## Diseño de la pantalla del mapa {#map-screen-layout}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Ir a: *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*

![Diseño de la pantalla del mapa](@site/static/img/widgets/map_screen_layout_1.png) ![Diseño de la pantalla del mapa](@site/static/img/widgets/map_screen_layout_2.png)

La configuración de **Diseño de la pantalla del mapa** le permite controlar cómo se organizan los paneles de widgets en la pantalla del mapa. Ayuda a evitar que los widgets y botones se superpongan y mejora el uso del espacio en pantalla, especialmente al cambiar entre orientaciones vertical y horizontal.

Puede abrir la configuración de Diseño de la pantalla del mapa desde el menú Configurar pantalla, ya sea directamente desde las acciones de la pantalla o a través del menú de tres puntos.

</TabItem>

<TabItem value="ios" label="iOS"> 

Ir a: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/>*

![Diseño de la pantalla del mapa](@site/static/img/widgets/map_screen_layout_ios.webp) ![Diseño de la pantalla del mapa](@site/static/img/widgets/map_screen_layout_ios_2.webp) 

La configuración del diseño de la pantalla del mapa le permite controlar cómo se organizan los paneles de widgets en la pantalla del mapa en las orientaciones **<Translate ios="true" ids="map_orientation_portrait"/>** y **<Translate ios="true" ids="map_orientation_landscape"/>**. Para elegir cómo comparten las orientaciones los elementos de pantalla, toque **⋮** y seleccione **<Translate ios="true" ids="screen_elements"/>**.

</TabItem>

</Tabs>

### Diseños único y separado / Elementos de pantalla {#single-and-separate-layouts}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ir a: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → ⋮ → <Translate android="true" ids="map_screen_layout"/>*

![Diseño de la pantalla del mapa](@site/static/img/widgets/screen_layout_single.png) ![Diseño de la pantalla del mapa](@site/static/img/widgets/screen_layout_separate.png)

OsmAnd admite dos modos de diseño para la pantalla del mapa:
- **<Translate android="true" ids="single_layout"/>** – utiliza el mismo diseño de widgets para todas las orientaciones de pantalla. Esta opción está seleccionada por defecto.
- **<Translate android="true" ids="separate_layouts"/>** – le permite configurar diseños de widgets diferentes para las orientaciones Vertical y Horizontal.

Cuando se habilita Diseños separados, los cambios realizados en una orientación no afectan a la otra. Esto es útil si desea optimizar la pantalla del mapa de manera diferente para uso vertical y horizontal.

</TabItem>

<TabItem value="ios" label="iOS">

Ir a: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → ⋮ → <Translate ios="true" ids="screen_elements"/>*

![Diseño de la pantalla del mapa](@site/static/img/widgets/screen_shared.webp) ![Diseño de la pantalla del mapa](@site/static/img/widgets/screen_independent.webp)

El ajuste **<Translate ios="true" ids="screen_elements"/>** define si las orientaciones **<Translate ios="true" ids="map_orientation_portrait"/>** y **<Translate ios="true" ids="map_orientation_landscape"/>** utilizan los mismos elementos de pantalla o conjuntos independientes:

- **<Translate ios="true" ids="screen_elements_shared"/>** – Horizontal utiliza los mismos elementos de pantalla que Vertical. Los cambios en una orientación se aplican a ambas. Esta opción está seleccionada por defecto.
- **<Translate ios="true" ids="screen_elements_independent"/>** – Vertical y Horizontal tienen conjuntos independientes de elementos de pantalla. Los cambios realizados en una orientación no afectan a la otra.

Toque **✓** para aplicar la opción seleccionada.

Cuando se selecciona **<Translate ios="true" ids="screen_elements_independent"/>**, los paneles de widgets y la apariencia del panel de widgets se configuran por separado para cada orientación.

</TabItem>

</Tabs>


### Pestañas Vertical y Horizontal {#portrait-and-landscape-tabs}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Diseño de la pantalla del mapa](@site/static/img/widgets/screen_layout_tabs.png)

Cuando se habilita Diseños separados, se disponen dos pestañas en la pantalla Configurar: **Vertical** y **Horizontal**. Cada pestaña representa un diseño independiente para la orientación de pantalla correspondiente. Puede cambiar entre pestañas tocándolas.

Puede copiar el diseño entre orientaciones. Para acceder a estas acciones, toque el menú de tres puntos para el panel de widgets:
- **<Translate android="true" ids="copy_from_portrait_layout"/>** – copia la lista de widgets del diseño Vertical al diseño Horizontal.
- **<Translate android="true" ids="copy_from_landscape_layout"/>** – copia la lista de widgets del diseño Horizontal al diseño Vertical.

Solo se copia la lista de widgets, y la operación se aplica dentro del mismo perfil.

![Diseño de la pantalla del mapa](@site/static/img/widgets/screen_layout_portrait.png) ![Diseño de la pantalla del mapa](@site/static/img/widgets/screen_layout_landscape.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Diseño de la pantalla del mapa](@site/static/img/widgets/screen_layout_landscape.webp)

Las pestañas **<Translate ios="true" ids="map_orientation_portrait"/>** y **<Translate ios="true" ids="map_orientation_landscape"/>** están siempre disponibles en la parte superior del menú **<Translate ios="true" ids="layer_map_appearance"/>**. Cada pestaña muestra los ajustes de la orientación de pantalla correspondiente. Cuando **<Translate ios="true" ids="screen_elements"/>** está establecido en **<Translate ios="true" ids="screen_elements_independent"/>**, el menú se abre en la pestaña de la orientación actual del dispositivo. De lo contrario, se abre en la pestaña Vertical.

Cuando **<Translate ios="true" ids="screen_elements"/>** está establecido en **<Translate ios="true" ids="screen_elements_shared"/>**, la pestaña Horizontal muestra:

- Tarjeta **<Translate ios="true" ids="screen_elements"/>** – describe el modo actual. Toque **<Translate ios="true" ids="switch_to_independent"/>** para abrir los ajustes de Elementos de pantalla.
- **<Translate ios="true" ids="panels_layout"/>** y **<Translate ios="true" ids="shared_string_appearance"/>** – ajustes para la orientación Horizontal.

Los paneles de widgets, los botones y otros ajustes se configuran en la pestaña Vertical y se aplican a ambas orientaciones.

Cuando **<Translate ios="true" ids="screen_elements"/>** está establecido en **<Translate ios="true" ids="screen_elements_independent"/>**, puede copiar la lista de widgets de un panel desde la otra orientación. Abra el panel de widgets, toque **⋮** y seleccione:

- **<Translate ios="true" ids="copy_from_landscape_layout"/>** – disponible en la pestaña Vertical. Copia la lista de widgets del panel desde el diseño Horizontal.
- **<Translate ios="true" ids="copy_from_portrait_layout"/>** – disponible en la pestaña Horizontal. Copia la lista de widgets del panel desde el diseño Vertical.

Solo se copia la lista de widgets, y la operación se aplica dentro del mismo perfil.

En el iPhone Duo, el ajuste **<Translate ios="true" ids="unfolded_screen"/>** de *<Translate ios="true" ids="layer_map_appearance"/>* define si se usa el diseño **<Translate ios="true" ids="map_orientation_portrait"/>** o **<Translate ios="true" ids="map_orientation_landscape"/>** cuando el dispositivo está desplegado. El ajuste se guarda por separado para cada perfil. Cuando el dispositivo está plegado, el diseño sigue la orientación de la pantalla como de costumbre.

- **<Translate ios="true" ids="shared_string_never"/>** – el diseño Vertical se usa siempre en la pantalla desplegada.
- **<Translate ios="true" ids="unfolded_screen_held_upright"/>** – el diseño Horizontal se usa cuando el dispositivo se sostiene en vertical, y el diseño Vertical cuando se sostiene de lado.
- **<Translate ios="true" ids="unfolded_screen_held_sideways"/>** – el diseño Vertical se usa cuando el dispositivo se sostiene en vertical, y el diseño Horizontal cuando se sostiene de lado.
- **<Translate ios="true" ids="shared_string_always"/>** – el diseño Horizontal se usa siempre en la pantalla desplegada. Esta opción está seleccionada de forma predeterminada.

</TabItem>

</Tabs>

### Diseño de paneles {#panels-layout}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ir a: *<Translate android="true" ids="shared_string_menu,map_widget_config,panels_layout"/>*

![Diseño de la pantalla del mapa](@site/static/img/widgets/screen_layout_wide.png) ![Diseño de la pantalla del mapa](@site/static/img/widgets/screen_layout_compact.png)

La configuración de **Diseño de paneles** controla cómo se muestran los paneles de widgets superior e inferior. 

**Nota:** Esta opción solo está disponible cuando se habilita [Diseños separados](#single-and-separate-layouts).

Puede elegir entre dos modos:
- **<Translate android="true" ids="panels_layout_wide"/>** – los paneles superior e inferior abarcan todo el ancho de la pantalla.
- **<Translate android="true" ids="panels_layout_compact"/>** – los paneles superior e inferior se ajustan entre los paneles laterales y los botones del mapa.

El diseño de paneles se puede configurar de manera independiente para las orientaciones Vertical y Horizontal, permitiendo una mejor adaptación a diferentes tamaños y orientaciones de pantalla.

</TabItem>

<TabItem value="ios" label="iOS">

Ir a: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,panels_layout"/>*

![Diseño de la pantalla del mapa](@site/static/img/widgets/screen_layout_wide.webp) ![Diseño de la pantalla del mapa](@site/static/img/widgets/screen_layout_compact.webp)

El ajuste **<Translate ios="true" ids="panels_layout"/>** controla cómo se muestran los paneles de widgets superior e inferior. Puede elegir entre dos modos:

- **<Translate ios="true" ids="panels_layout_wide"/>** – los paneles superior e inferior abarcan todo el ancho de la pantalla. Esta opción está seleccionada por defecto.
- **<Translate ios="true" ids="panels_layout_compact"/>** – los paneles superior e inferior se ajustan entre los paneles laterales y los botones del mapa.

La vista previa muestra el modo seleccionado para la orientación actual. Toque **✓** para aplicar el modo seleccionado.

El diseño de paneles se configura por separado en las pestañas **<Translate ios="true" ids="map_orientation_portrait"/>** y **<Translate ios="true" ids="map_orientation_landscape"/>**, tanto con los elementos de pantalla **<Translate ios="true" ids="screen_elements_shared"/>** como **<Translate ios="true" ids="screen_elements_independent"/>**.

</TabItem>

</Tabs>


## Botones {#buttons}

### Botones personalizados {#custom-buttons}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Ir a: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Página de widget](@site/static/img/widgets/conf_screen_buttons_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Ir a: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Página de widget](@site/static/img/widgets/conf_screen_buttons_2_ios.png)

</TabItem>

</Tabs>

**Acción rápida (Botones personalizados)** le permite añadir una lista de acciones individuales de todas las [Acciones rápidas](../widgets/quick-action.md#custom-buttons) disponibles. Estas acciones se pueden asignar a uno o más botones de widget en la pantalla del mapa. Los botones personalizados proporcionan un acceso rápido a las acciones de uso frecuente.

### Botones predeterminados {#default-buttons}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Ir a: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Página de widget](@site/static/img/widgets/conf_screen_buttons_3_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Ir a: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Página de widget](@site/static/img/widgets/conf_screen_buttons_3_ios.png)

</TabItem>

</Tabs>

Los **Botones predeterminados** le permiten personalizar qué botones de mapa preestablecidos son visibles en la pantalla del mapa. Cada botón en la lista tiene un interruptor Encendido/Apagado junto a él. Puede elegir ocultar o mostrar los siguientes botones:

    - [Modo 3D](../widgets/map-buttons.md#3d-mode). Para iOS, el botón siempre está disponible. Para Android, aparece en la lista y está disponible para configurar si se selecciona el motor de renderizado de mapas [Versión 2 (OpenGL)](../personal/global-settings.md#map-rendering-engine).

    - [Brújula](../widgets/map-buttons.md#display-options). Indica cómo está orientado el mapa en el dispositivo.  
    3 vistas: *Siempre visible*, *Siempre oculto*, *Visible si el mapa está girado*.

    - [Configurar mapa](../map/configure-map-menu.md). Acceda a opciones para modificar el estilo del mapa, las capas y configuraciones adicionales.

    - [Menú](../widgets/map-buttons.md#main-menu). Abre el menú principal de la aplicación para acceder a todas las funciones.

    - [Mi ubicación](../widgets/map-buttons.md#my-position-and-zoom). Centra el mapa en su posición actual.

    - [Navegación](../widgets/map-buttons.md#navigation). Esencial para la planificación de rutas y el inicio de la navegación.

    - [Buscar](../widgets/map-buttons.md#search). Abre la herramienta de búsqueda para encontrar ubicaciones.

    - [Acercar / alejar](../widgets/map-buttons.md#my-position-and-zoom). Ajusta el nivel de zoom del mapa para mostrar más o menos detalles.

El **menú de tres puntos** en la pantalla de Botones predeterminados contiene acciones como:

    - *Restablecer a predeterminado*. Le permite devolver la configuración de los botones a su apariencia original.
    - *Copiar desde otro perfil*. Seleccione un perfil de la lista para copiar la visibilidad y apariencia de los botones.
    - *Apariencia (Solo Android)*. Ofrece una variedad de opciones de personalización para este tipo de botones. Para modificar la apariencia de un botón, toque el botón requerido de la lista y seleccione la opción [Apariencia](#button-appearance).


### Apariencia del botón {#button-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Apariencia del botón](@site/static/img/widgets/button_appearance_settings_andr.png)

**Ir a** (para Botones personalizados): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,quick_action_item"/>* → menú de tres puntos → *<Translate android="true" ids="shared_string_appearance"/>*  
**Ir a** (para todos los Botones predeterminados): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → menú de tres puntos → *<Translate android="true" ids="shared_string_appearance"/>*  
**Ir a** (para un Botón predeterminado específico): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → menú de tres puntos → *<Translate android="true" ids="shared_string_appearance"/>*  

</TabItem>

<TabItem value="ios" label="iOS">  

![Apariencia del botón](@site/static/img/widgets/button_appearance_settings_ios.png)

**Ir a** (para Botones personalizados): *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,shared_string_quick_actions"/>* → menú de tres puntos → *<Translate ios="true" ids="shared_string_appearance"/>*
**Ir a** (para un Botón predeterminado específico): *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → seleccionar un botón → *<Translate ios="true" ids="shared_string_appearance"/>*

</TabItem>

</Tabs>

La función *Apariencia del botón* le permite personalizar completamente el aspecto de los botones en la interfaz de su mapa. Estas opciones de personalización están disponibles tanto para *Acción rápida (Botones personalizados)* como para *Botones predeterminados*, proporcionando un control completo sobre la apariencia de la interfaz del mapa y permitiendo ajustes precisos en el diseño de los botones.

***Opciones de personalización***:

- **Icono**. Seleccione de una lista de iconos que representan acciones que ya ha añadido, lo que facilita la identificación de funciones de un vistazo.
- **Radio de esquina**. Ajuste esta configuración para cambiar la forma del botón, desde esquinas afiladas y cuadradas hasta bordes suaves y redondeados.
- **Tamaño**. Elija el tamaño del botón que mejor se adapte a su pantalla y se destaque según sea necesario. 
- **Opacidad del fondo** (Android) / **Fondo** (iOS). Controle la visibilidad del fondo del botón. Puede configurarlo para que sea completamente visible o parcialmente transparente, o mostrar solo la sombra del marco y el icono.


## Otros {#other}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Ir a: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_other"/>*

![Página de widget](@site/static/img/widgets/conf_screen_other_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

Ir a: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/>* *→ Otros*

![Página de widget](@site/static/img/widgets/conf_screen_other_ios.png)

</TabItem>

</Tabs>

- [<Translate android="true" ids="display_position"/> / <Translate ios="true" ids="position_on_map"/>](#display-position-location-position-on-screen). [⬇](#display-position-location-position-on-screen)
- [Distancia por toque](#distance-by-tap). [⬇](#distance-by-tap)
- [Velocímetro](../widgets/info-widgets.md#speedometer). Muestra la velocidad actual basada en datos de GPS y la velocidad limitada basada en [datos de OpenStreetMap](https://wiki.openstreetmap.org/wiki/Key:maxspeed). Los datos mostrados también dependen de la configuración de [Tolerancia de límite de velocidad](../navigation/guidance/voice-navigation.md#speed-limit) de OsmAnd.


### Posición en pantalla (Posición de la ubicación en la pantalla) {#display-position-location-position-on-screen}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Página de widget](@site/static/img/widgets/conf_screen_display_position_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Página de widget](@site/static/img/widgets/conf_screen_display_position_ios.png)

</TabItem>

</Tabs>

> *Posición de la ubicación en la pantalla* es el nombre de esta configuración en la versión de iOS de OsmAnd.  

Le permite establecer la ubicación del cursor en *[Mi ubicación](../map/interact-with-map.md#my-position-and-zoom)* en el mapa de OsmAnd. Hay tres opciones disponibles:  

- **<Translate android="true" ids="position_on_map_center"/>**. El cursor siempre se posiciona en el centro de la pantalla.
- **<Translate android="true" ids="position_on_map_bottom"/>**. *Mi ubicación* se coloca ligeramente por debajo del centro de la pantalla. Este modo le permite ver más información del mapa por delante de su movimiento, lo cual es útil durante la navegación.
- **<Translate android="true" ids="shared_string_automatic"/>**. Coloca *Mi ubicación* dependiendo de la *[Orientación del mapa](../map/interact-with-map.md#map-orientation-modes)* (*Inferior* - para la dirección del movimiento, *Centro* - para todos los demás).


### Distancia por toque {#distance-by-tap}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Distancia por toque Android](@site/static/img/widgets/distance_tap_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Distancia por toque iOS](@site/static/img/widgets/distance_tap_ios.png)

</TabItem>

</Tabs>

La herramienta **Distancia por toque** le permite medir distancias entre puntos del mapa sin utilizar la [Regla de radio](../widgets/radius-ruler.md#radius-ruler-widget) ni crear una ruta.

Existen dos casos de uso:

- **Distancia desde su ubicación hasta un punto**  
  Toque cualquier lugar del mapa y aparecerá una línea recta desde su ubicación actual hasta el punto tocado, junto con una etiqueta de distancia. La línea permanece en pantalla incluso si toca en otro lugar.

- **Distancia entre dos puntos cualesquiera**  
  Toque dos puntos del mapa simultáneamente (multitoque). Una línea conecta los dos puntos y se muestra la distancia medida.

También puede ajustar el tamaño del texto de la etiqueta de distancia. Vaya a: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_other,map_widget_distance_by_tap,text_size"/>*. Elija entre *<Translate android="true" ids="shared_string_normal"/>* (predeterminado) y *<Translate android="true" ids="shared_string_large"/>* (1,5× más grande). Cuando se selecciona la opción Grande, se añade automáticamente un espacio adicional entre la línea y la etiqueta para mejorar la legibilidad. Los cambios se aplican al instante sin reiniciar la aplicación.


## Acciones {#actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Ir a: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_actions"/>*  

![Página de widget](@site/static/img/widgets/widget_actions_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Ir a: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Cualquier panel*

![Página de widget](@site/static/img/widgets/widget_actions_ios.png)  

</TabItem>

</Tabs>

El acceso a acciones adicionales en la pantalla Configurar es:

- *Android*. Ubicado en la pantalla Configurar en la parte inferior de la pantalla en la sección *Acciones*: *Menú → Configurar pantalla → Acciones*.
- *Android / iOS*. Ubicado en las pantallas de cada Panel en el *menú de tres puntos* en la esquina superior derecha de la pantalla.

Acciones disponibles:

- **Restablecer a predeterminado**. Esta función le permite restablecer todas las configuraciones a los valores predeterminados si desea comenzar de nuevo, o usar solo las preestablecidas al iniciar OsmAnd.
- **Copiar desde otro perfil**. Esta función le permite importar rápidamente configuraciones de otro perfil, seleccionar las requeridas de la lista y copiar.


## Cambiar perfil {#switch-profile}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menú Configurar pantalla](@site/static/img/widgets/configure_screen_switch_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menú Configurar pantalla](@site/static/img/widgets/configure_screen_switch_ios.png)

</TabItem>

</Tabs>

- Para dispositivos **Android**, puede cambiar de perfil en la parte superior de la pantalla de inicio de Configurar pantalla utilizando los iconos de perfil disponibles.  
- Si está utilizando un dispositivo **iOS**, toque el icono de perfil en la esquina superior de la pantalla de inicio de Configurar pantalla y seleccione el perfil requerido de la lista para activarlo.  

**Tenga en cuenta**: La opción *Cambiar perfil* no muestra todos los perfiles existentes, sino solo aquellos que han sido *activados* en el menú de Configuración.


## Artículos relacionados {#related-articles}

- [Botones del mapa](./map-buttons.md)
- [Widgets informativos](./info-widgets.md)
- [Widgets de navegación](./nav-widgets.md)
- [Regla de radio y Regla](./radius-ruler.md)
- [Widgets de marcadores](./markers.md)
- [Acción rápida](./quick-action.md)