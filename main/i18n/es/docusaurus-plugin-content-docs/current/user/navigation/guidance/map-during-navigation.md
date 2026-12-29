---
source-hash: 968394db45647827e95cb32f776ef7f818433675c6fb40f6ba7071f88e7d270d
sidebar_position: 2
title: Pantalla del mapa durante la navegación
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

Este artículo describe cómo configurar la apariencia del mapa durante la navegación. Esto incluye características como mostrar [PDI a lo largo de la ruta](#show-points-along-the-route), usar [alertas en pantalla](#screen-alerts), [apariencia de la línea de ruta](#route-line-appearance) incluyendo color, ancho y flechas de giro. Estas características están estrechamente relacionadas con los [ajustes de navegación de ruta](../setup/route-navigation.md#settings).


## Mapa durante la navegación {#map-during-navigation}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ir a: *<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles,routing_settings_2,map_during_navigation"/>*  

![Pantalla del mapa durante la navegación](@site/static/img/navigation/map_during_navigation_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

Ir a: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,routing_settings_2,map_during_navigation"/>*  

![Pantalla del mapa durante la navegación](@site/static/img/navigation/map_during_navigation_2_ios.png)

</TabItem>

</Tabs>

Al navegar, el mapa es una herramienta visual para localizar su posición, identificar su destino, planificar su ruta y ver la guía de navegación. Puede usar el zoom para hacer esto y arrastrar y rotar el mapa según sea necesario. El mapa también puede mostrar información de carreteras, nombres de calles, edificios y otros objetos para ayudarle a determinar fácilmente su ruta.  

Durante la navegación, la apariencia del mapa se ajusta según el perfil de navegación seleccionado. Antes de comenzar la navegación, asegúrese de que la apariencia del mapa se alinee con sus preferencias sobre cómo debería funcionar mientras conduce.

| Parámetro | Descripción | Nota |
|:------------|:---------------|:---------------|
| *<Translate android="true" ids="choose_auto_follow_route"/>* | El tiempo durante el cual la vista del mapa se sincroniza con la posición actual después de moverse.  |  *Valor:* <br /> Nunca, 5 seg, 10 seg, 15 seg, 20 seg, 25 seg, 30 seg, 45 seg, 60 seg, 90 seg.|
| *<Translate android="true" ids="auto_zoom_map"/>*  | Escala automáticamente el mapa según su velocidad, siempre que el mapa esté sincronizado con su posición actual. | *Valor:* <br /> *<Translate android="true" ids="auto_zoom_none"/>* - zoom manual. <br /> *<Translate android="true" ids="auto_zoom_farthest"/>* - el zoom es de 200 m.<br /> *<Translate android="true" ids="auto_zoom_far"/>* - el zoom es de 100 m. <br /> *<Translate android="true" ids="auto_zoom_close"/>* - el zoom es de 5 m. <br /> Los cambios de zoom automático pueden ser animados (Suave) o basados en pasos (Discreto), dependiendo de los [Ajustes de desarrollo](navigation-settings.md#development-settings). En el modo Suave, los cambios de zoom usan una animación controlada (alrededor de 0.1 zoom/segundo). El zoom automático no ajusta el zoom a velocidades muy bajas (por debajo de ~7 km/h). Si el cambio de zoom requerido tomaría menos de ~1.5 segundos, la animación no se inicia. <br /> El zoom automático busca mantener la maniobra próxima dentro de un área de enfoque estable en pantalla, por lo que la distancia visible hacia adelante permanece consistente mientras conduce.|
| *Ángulo de zoom automático 3D* | Establece la inclinación del mapa al cambiar a vista 3D durante la navegación. Un ángulo más alto hace que el horizonte aparezca más lejos, proporcionando mayor visibilidad hacia adelante. |Se aplica solo cuando el Zoom automático está habilitado. Valores: 20°, 25°, 30°, 35°, 40°. Predeterminado: 25°. <br /> Al acercarse a una maniobra/intersección, la aplicación puede reducir gradualmente la inclinación 3D hacia una vista 2D para mantener legible la próxima vuelta. |
| *Vista previa de la próxima vuelta* | Rota automáticamente el mapa ligeramente con antelación para mostrar la próxima vuelta o maniobra durante la navegación. Ayuda a anticipar las acciones próximas.  | Habilitado por defecto. Si exporta e importa nuevamente un perfil, asegúrese de verificar esta configuración, ya que en algunas versiones anteriores podría restablecerse a “habilitado.”  <br /> La rotación/vista previa se activa una vez que el punto de la próxima maniobra entra en el área de enfoque (por lo que el mapa comienza a “mirar” la vuelta cuando se vuelve relevante). |
| *<Translate android="true" ids="snap_to_road"/>*  | El icono de la posición actual se asociará con la ruta de navegación actual.  | Puede desactivar esta opción, pero todas las opciones relacionadas con la carretera, como la visualización de carriles, tampoco serán visibles durante la navegación.  |



## Mostrar puntos a lo largo de la ruta {#show-points-along-the-route}

El ajuste *Mostrar a lo largo de la ruta* le permite configurar parámetros de ruta adicionales y es necesario para el funcionamiento de widgets como el [Nombre de la calle](../../widgets/nav-widgets#street-name) y el [Widget de alertas](../../widgets/nav-widgets.md#alert-widget). Las opciones incluyen mostrar [**PDI**](#points-of-interest-pois) y [**Mis Favoritos**](#my-favorites) a lo largo de la ruta o usarlos como un complemento a los ya configurados para el perfil, así como mostrar una lista completa de [**Advertencias de tráfico**](#traffic-warnings) a lo largo de la ruta.  

- La capacidad de establecer diferentes distancias (hasta 5 km, o 3.11 millas, dependiendo de la [unidad de longitud](../../personal/profiles.md#units--formats) que establezca) desde la ruta hasta los puntos cercanos es útil cuando se utilizan tipos de enrutamiento como [Línea recta](../routing/straight-line-routing.md) o [Directo al punto](../routing/direct-to-point-routing.md).
- Para el ajuste *Mostrar a lo largo de la ruta*, se recomienda usar [Indicaciones de voz](../guidance/voice-navigation.md) para la navegación.
- *PDI, Favorito y Advertencias de tráfico* no se muestran en la lista de una ruta que ya ha recorrido.

:::info Nota
La opción **Mostrar a lo largo de la ruta** afecta solo a las listas de PDI y Mis Favoritos, no al mapa en sí. Los iconos de PDI y Favoritos se muestran en todas partes del mapa independientemente de su distancia de la ruta.
:::


### Ver y seleccionar puntos {#view-and-select-points}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ir a: *<Translate android="true" ids="shared_string_menu,shared_string_navigation,shared_string_settings,show_along_the_route"/>*

![puntos a lo largo de la ruta](@site/static/img/navigation/show-points-along-4-andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Ir a: *<Translate ios="true" ids="shared_string_menu,shared_string_navigation,shared_string_settings"/>* *→ Mostrar a lo largo de la ruta*

![puntos a lo largo de la ruta](@site/static/img/navigation/show-points-along-4-ios.png)  

</TabItem>

</Tabs>

Cuando crea una ruta, puede establecer los tipos de puntos que se mostrarán a lo largo de la ruta en la sección *Navegación*.


### Puntos de interés (PDI) {#points-of-interest-pois}

![Superposición de PDI en Android](@site/static/img/map/poi_overlay_android.png) ![Superposición de PDI en iOS](@site/static/img/map/poi_overlay_ios.png)

Los ajustes de PDI en [*<Translate android="true" ids="shared_string_menu,configure_map,shared_string_shows,layer_poi"/>*](../../map/point-layers-on-map.md#points-of-interest-pois) están asociados con el ajuste **Mostrar a lo largo de la ruta**. 

Cuando especifica la visualización de ciertos PDI en *Configurar mapa*, todos se muestran en los mapas que ha descargado, ya sea que haya seleccionado categorías o, si no le importa qué categoría, haya seleccionado PDI cercanos.  

- El número y la identificación de los PDI es *dependiente de la escala*.

- El ajuste *Mostrar a lo largo de la ruta* muestra la misma categoría que en la *Superposición de PDI*, pero ve la *lista completa* de PDI seleccionados de una vez, comenzando desde el punto de la ubicación actual a la distancia establecida dentro de su ruta.  

- Puede eliminar PDI innecesarios de la lista o editarlos en el [Menú contextual](../../map/map-context-menu.md) tocando uno de ellos.

- La lista contiene los [tipos de PDI](../../map/point-layers-on-map.md#poi-types) seleccionados e información breve sobre cada uno de ellos, como el *icono de tipo, nombre, distancia desde el punto de ubicación actual hasta el PDI a lo largo de la ruta*, e *indicaciones de a qué lado de la ruta en línea recta y a qué distancia se encuentra el PDI*.  


### Mis Favoritos {#my-favorites}

La lista contiene todos los puntos [Favorito](../../personal/favorites.md#favorite-point) añadidos previamente cerca de la ruta que ha creado. Al igual que con los PDI, puede seleccionar la distancia a la que se encuentran estos puntos.  

- Si [desactiva la visualización de Favoritos en el mapa](../../map/configure-map-menu.md), no desaparecen de la lista y continúan mostrándose en el [widget](../../widgets/nav-widgets.md#street-name) y anunciándose cuando se acerca a ellos.

- Puede añadir sus *puntos Favoritos* al mapa no solo con anticipación, sino también mientras navega por una ruta.

- *Para actualizar la lista*, desactive Mis Favoritos y luego vuelva a activarlos.

- Cada punto contiene un nombre o coordenadas, un grupo, la distancia desde el punto de ubicación actual hasta el *Favorito* directamente en la línea de la ruta, información sobre qué tan lejos a la derecha o a la izquierda está el punto de la línea, y la dirección de la ruta.


### Advertencias de tráfico {#traffic-warnings}

*Las advertencias de tráfico* no se muestran directamente en el mapa como los *PDI* o *Mis Favoritos*.

- **Para habilitar** esta opción y ver las advertencias, primero debe habilitar y configurar el [Widget de alertas](../../widgets/nav-widgets.md#alert-widget).

- La opción de mostrar *Advertencias de tráfico* a lo largo de su ruta le permite ver la lista completa justo antes de comenzar su ruta, lo cual es útil al planificar su viaje.

- Puede eliminar alertas innecesarias de la lista, o tocar el nombre de la alerta para [editar la ubicación](../../map/map-context-menu.md#avoid-road).


## Alertas en pantalla {#screen-alerts}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ir a: *<Translate android="true" ids="shared_string_menu,configure_profile,routing_settings_2"/>*  

</TabItem>

<TabItem value="ios" label="iOS">

Ir a: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,routing_settings_2"/>*  

</TabItem>

</Tabs>

| Parámetro | Descripción | Nota |
|:------------|:---------------|:---------------|
| **<Translate android="true" ids="screen_alerts"/>** | Las notificaciones, como advertencias de tráfico o límites de velocidad, aparecerán en la pantalla como un widget. Aparecen en la esquina inferior izquierda mientras navega. | [Tipos de widgets de alerta](../../widgets/nav-widgets.md#alert-widget)   |


## Apariencia de la línea de ruta {#route-line-appearance}

:::info Función Pro
La personalización de la línea de ruta es una función de pago de [**OsmAnd Pro**](../../purchases/index.md) <ProFeature />.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ir a: *<Translate android="true" ids="shared_string_menu,shared_string_settings,configure_profile,routing_settings_2,customize_route_line"/>*  

![Ruta de navegación en Android](@site/static/img/navigation/route/route_line_appearance_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

Ir a: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,routing_settings_2,customize_route_line"/>*

![Ruta de navegación en iOS](@site/static/img/navigation/route/RLApp_iOS.png)

</TabItem>

</Tabs>  

Puede seleccionar la apariencia de la línea de ruta por estilo o seleccionar manualmente el color, el ancho y la transparencia de la línea. Además, puede elegir si desea mostrar flechas de giro y flechas de dirección en la línea.

**Avanzado**: el ajuste Personalizar línea de ruta le permite ajustar la apariencia de la línea de ruta para mostrar cambios de elevación, subidas o bajadas significativas, hielo en la carretera, carreteras sin pavimentar, autopistas y otros posibles obstáculos. También puede seleccionar o crear [esquemas de color](../../personal/color-palette-schemes.md#tracks-routes) personalizados para aplicar a la línea de ruta.


### Color {#color}

El ajuste **Color** cambia los tonos de color de las líneas de ruta. Su color general cambia según el tipo seleccionado de la colección de OsmAnd y según la **Leyenda del mapa**. Alternativamente, su color se convierte en el color y la transparencia que establezca manualmente.

- ***<Translate android="true" id="map_widget_renderer"/>***. Se utiliza con los colores predeterminados. Para una descripción completa de los colores, vaya a [Estilos de mapa predeterminados](../../map/map-styles.md#default-map-styles).  
    ![estilo de mapa](@site/static/img/navigation/route/map_st_2.png)

- ***Personalizado***. Le permite seleccionar una línea en cualquier color y transparencia preferidos. Puede seleccionar diferentes configuraciones para el mapa diurno y por separado para el mapa nocturno. La paleta de colores incluye colores de acceso rápido, una opción para añadir un color personalizado (*+*), y una lista completa de colores disponibles (*Todos los colores*).            
    ![personalizado](@site/static/img/navigation/route/custom_new.png)   ![personalizado](@site/static/img/navigation/route/custom_ios_new.png)

- ***<Translate android="true" id="altitude"/>***. Muestra la altura del punto de la ruta como un gradiente **verde-amarillo-rojo**. El **verde** indica el punto más bajo de la ruta, el **amarillo** indica la altura promedio del punto y el **rojo** es el más alto. Si la diferencia de altitud de la ruta es < 100 metros, el gradiente se aplica parcialmente o no se aplica, por ejemplo, para una subida simple de 100 metros a 150 metros, el gradiente será **verde-amarillo**. Tenga en cuenta que el color no representa el valor absoluto de la altitud.  
    ![Altitud](@site/static/img/navigation/route/Altitude_rl.png)

- ***<ProFeature/> &nbsp; <Translate android="true" id="shared_string_slope"/>***. La línea de la ruta se colorea en diferentes colores según el perfil de elevación de la ruta. Una descripción detallada se encuentra en el artículo del *plugin de Topografía*, sección [Pendiente](../../plugins/topography.md#hillshade-slope-and-altitude-layers).  
    ![Altitud](@site/static/img/navigation/route/Slope.png)   ![Altitud](@site/static/img/navigation/route/Slope4.png)

- ***<ProFeature/> &nbsp;<Translate android="true" id="routeInfo_roadClass_name"/>***. Colorea una ruta o línea de track según la *clasificación de la carretera*. Una descripción detallada se encuentra en la sección *Mapas vectoriales - [Estilo de carretera](../../map/vector-maps.md#road-style)*.  
    ![Altitud](@site/static/img/navigation/route/Roud_type.png)

- ***<ProFeature/> &nbsp;<Translate android="true" id="routeInfo_surface_name" />***. Proporciona información sobre la superficie física de la carretera o sendero. Una descripción detallada se puede encontrar en el artículo *Estilo de mapa de OsmAnd - [Superficie](../../map-legend/osmand.md#surface-smoothness)* en la sección *Leyenda del mapa*.  
    ![Altitud](@site/static/img/navigation/route/Surface.png)

- ***<ProFeature/> &nbsp;<Translate android="true" id="routeInfo_smoothness_name"/>***. Clasificación de la maniobrabilidad de la carretera o sendero para vehículos con ruedas, especialmente en lo que respecta a la regularidad y suavidad de la superficie. Una descripción detallada se puede encontrar en el artículo *Estilo de mapa de OsmAnd - [Suavidad](../../map-legend/osmand.md#surface-smoothness)* en la sección *Leyenda del mapa*.  
    ![Altitud](@site/static/img/navigation/route/Smoothness.png)

- ***<ProFeature/> &nbsp;<Translate android="true" id="routeInfo_winter_ice_road_name" />***. Colorea una ruta o línea de track según la *clasificación de carreteras de invierno*. Una descripción detallada se puede encontrar en el artículo *Estilos de mapa*, sección [Carreteras de invierno y hielo](../../map/map-styles.md#winter-and-ski).  
    ![Altitud](@site/static/img/navigation/route/Winter.png)

- ***<ProFeature/> &nbsp;<Translate android="true" id="routeInfo_tracktype_name" />***. Coloración de una ruta o línea de sendero por composición del pavimento. Típicamente, se usa cuando la red de carreteras está en gran parte sin pavimentar. Una descripción detallada se puede encontrar en el artículo *Estilo de mapa de OsmAnd - [Firmeza de la superficie](../../map-legend/osmand.md#surface-smoothness)* en la sección *Leyenda del mapa*.  
    ![Altitud](@site/static/img/navigation/route/firmness.png)

- ***<ProFeature/> &nbsp;Dificultad de los senderos para caballos***. Renderiza los caminos según la dificultad de los senderos para caballos.  
    ![Altitud](@site/static/img/navigation/route/firmness.png)


### Ancho {#width}

Puede ajustar el ancho de la línea de la ruta para alinearla con la carretera o el camino que se muestra en el mapa. Para una identificación visual más clara, puede aumentar o disminuir manualmente el ancho de la línea según sea necesario. Para más detalles, consulte el artículo *Tracks y Rutas — [Apariencia](../../map/tracks/appearance.md)*.

- ***<Translate android="true" id="map_widget_renderer"/>***. Se utiliza con el ancho predeterminado establecido por OsmAnd. Una descripción completa se puede encontrar en el artículo *[Estilos de mapa](../../map/map-styles.md)*.  
    ![estilo de mapa](@site/static/img/navigation/route/map_st_2.png)

- ***Anchos Delgado, Medio y Grueso***. Puede seleccionar el ancho de la línea para que coincida con el ancho de la carretera, o enfatizar más fuertemente la línea de la ruta en el mapa.  
    ![ancho](@site/static/img/navigation/route/width_med.png)

- ***Personalizado***. Le permite mostrar una línea del ancho que necesite. Use la barra deslizante para seleccionar el ancho.  
    ![personalizado](@site/static/img/navigation/route/custom_2.png)  


### Flechas de giro {#turn-arrows}

El ajuste Flechas de giro le permite seleccionar si se muestran flechas de giro en la línea de la ruta.  

- ***En el mapa***  
    ![Flechas de giro en el mapa](@site/static/img/navigation/route/turn_arr_on_map_and.png)   ![Flechas de giro en el mapa iOS](@site/static/img/navigation/route/turn_arr_ios_on_map.png)  

- ***En la aplicación***  
    ![Flechas de giro](@site/static/img/navigation/route/turn_arr.png)   ![Flechas de giro iOS](@site/static/img/navigation/route/turn_arr_ios.png)


## Artículos relacionados {#related-articles}

- [Parámetros de ruta](../routing/osmand-routing.md#routing-types)
- [Preparación de la ruta](../setup/route-navigation.md)
- [Navegación por track](../setup/gpx-navigation.md)
- [Navegación por marcadores](../setup/markers-navigation.md)
- [Detalles de la ruta](../setup/route-details.md)
- [Ajustes de navegación](./navigation-settings.md)
- [Indicaciones de voz / Notificaciones](./voice-navigation.md)
- [Android Auto](../auto-car.md)
- [CarPlay](../car-play.md)