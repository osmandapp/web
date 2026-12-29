---
source-hash: a7447cd8882de6d02aef7b67d1f8447bdfcc0bbf3bbd7e3ff86e48b6391b7e96
sidebar_position: 4
title:  Buscar PDI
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

<!--
<InfoIncompleteArticle/>
-->


## Vista general {#overview}

La funcionalidad de [Puntos de Interés (PDI) de OsmAnd](https://wiki.openstreetmap.org/wiki/Points_of_interest) proporciona precisión, visibilidad y comodidad para encontrar lugares, rutas y servicios interesantes cerca de su ubicación actual o de una zona seleccionada en el mapa.  

La barra de búsqueda le permite introducir palabras clave relacionadas con los lugares que le interesan. La búsqueda de PDI también presenta una cómoda lista ordenada por [categoría](#poi-search-by-categories) para ayudarle a encontrar rápidamente lo que busca, y el [filtro](#save-new-custom-filters) le permite seleccionar características específicas de los PDI para mostrar sólo los resultados relevantes.  

[Búsqueda personalizada](#customize-poi-search) mejora la funcionalidad de búsqueda al permitir la selección de múltiples categorías y subcategorías. Puede guardar los filtros creados para su uso futuro, lo que facilita la localización rápida de PDI que cumplan criterios o preferencias específicas. Para más detalles, consulte la sección sobre cómo guardar filtros personalizados [aquí](#save-new-custom-filters).  

OsmAnd proporciona varias formas de acceder a la herramienta de Búsqueda donde se encuentra la sección de **Búsqueda por categorías**.

- El [botón de búsqueda](../widgets/map-buttons.md#search) se muestra siempre en el mapa, y al pulsarlo accederá a la [pantalla general](#how-to-use) de la herramienta, donde encontrará la pestaña *Categorías*.
- Vaya al *Menú principal → Buscar → Pestaña Categorías*.
- Cuando se prepare para iniciar una ruta, pulse [*Navegación → Establecer destino → Campo de búsqueda → Pestaña Categorías*](../navigation/setup/route-navigation.md#set-target-point).  
- Vaya al [*Menú principal → Configurar mapa → Capa de PDI → Buscar*](../map/point-layers-on-map.md#points-of-interest-pois).


## Cómo utilizar {#how-to-use}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Buscar PDI Android](@site/static/img/search/poi_overlay_android_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Buscar PDI iOS](@site/static/img/search/poi_overlay_ios_new.png)

</TabItem>

</Tabs>

*Todos los tipos de PDI en OsmAnd los puede encontrar aquí:* [enlace de github](https://github.com/osmandapp/OsmAnd-resources/blob/dd575efb5aa4ec7e359bb50e8dc6de7c358ff258/poi/poi_types.xml).

- **Búsqueda de Puntos de Interés (PDI) por tipo y nombre**:
    - Le permite buscar:
       - PDI cercanos o categorías específicas de PDI.
       - [Rutas OSM](../map/routes/types-of-routes.md) por nombre, número de referencia o ID de relación utilizando el formato `O+relation_id` (por ejemplo: [Les Portes de Paris](https://hiking.waymarkedtrails.org/#route?id=13363916&map=12.0/48.8671/2.3788), GR 75, O13363916).
       - Objetos vinculados con identificadores de Wikidata (por ejemplo: [Q3406840](https://www.wikidata.org/wiki/Q3406840)).
       - [Lugares populares (Wikipedia)](../map/popular_places.md).
       - Lugares combinando un nombre de ciudad con un nombre o tipo de PDI (por ejemplo: aeropuerto de Berlín, Billa de Bratislava).
    - Es posible filtrar y ordenar los resultados por categoría, distancia o valoración.

El icono mostrado en los resultados de búsqueda corresponde al icono utilizado en el mapa y en el menú contextual del objeto.

Los resultados de búsqueda pueden incluir información adicional de ubicación, como la ciudad donde se encuentra el PDI. Esto ayuda a distinguir entre lugares con el mismo nombre al buscar marcas o lugares populares.
    
- **Buscar PDI en el mapa** - Mostrar en el mapa:
    - Puede seleccionar las categorías deseadas de la [**lista**](../map/point-layers-on-map.md#points-of-interest-pois) en *Configurar mapa → Mostrar capa de PDI...* y buscar por iconos en la ubicación esperada.
    - Puede introducir primero una consulta de búsqueda o puede empezar a buscar PDI en *Menú → Buscar → Categorías* y luego hacer clic en **Mostrar en el mapa**.

- **Búsqueda de marcas**:
    - La búsqueda de un local comercial por nombre de marca (como Audi, Starbucks o Aldi) es muy similar a la búsqueda de diferentes PDI por tipo, la principal diferencia es que la lista de marcas se proporciona dentro del mapa y está sujeta a cambios en cada actualización. 
    - La marca se define por la etiqueta OSM [***marca*** *nombre*](https://wiki.openstreetmap.org/wiki/Key:brand) y OsmAnd recopila tipos limitados de marcas por mapa con un máximo de 1000 marcas por mapa, sin embargo se asegura de que la lista de marcas esté alineada a través de los mapas vecinos.
    - La búsqueda de marcas no distingue entre mayúsculas y minúsculas. Por ejemplo, introducir `starbucks`, `Starbucks` o `STARBUCKS` devolverá los mismos resultados.
    - Sólo las marcas incluidas en el índice de datos del mapa aparecerán en los resultados de búsqueda.

![Buscar PDI Android](@site/static/img/search/brand_search_andr.png) ![Buscar PDI Android](@site/static/img/search/brand_search_2_andr.png)


:::note
Para realizar algunas de estas tareas (localizar direcciones, PDI) necesitará tener el archivo de mapa vectorial sin conexión. Inicialmente, la búsqueda se basa en los datos localizados en el mapa en el [área visible de la pantalla del dispositivo](./search-all.md#how-to-use).
:::  

### Consejos de búsqueda {#search-tips}

La búsqueda de PDI en OsmAnd admite diferentes formatos de entrada y combinaciones de nombres de lugares, marcas y ubicaciones. Si no puede encontrar el resultado esperado, pruebe los siguientes enfoques.

**1. Búsqueda dentro de una ciudad seleccionada**

Si muchos lugares tienen el mismo nombre, puede ser más fácil buscar primero la ciudad y abrirla en el mapa, y luego buscar el lugar dentro de esa área.

Flujo de trabajo de ejemplo:  
- Busque **Viena**.
- Abra la ciudad en el mapa.
- Busque **McDonald's**.

Esto limita los resultados al área seleccionada y a los objetos cercanos.

**2. Use consultas de búsqueda más específicas**

Las consultas muy cortas o abreviaturas pueden devolver muchos resultados porque coinciden con múltiples nombres de objetos.

Ejemplo:  
`St.`  
→ muchos resultados

`St. Volodymyr's Cathedral`  
→ objeto específico

**3. Búsqueda por nombres alternativos**

Algunos lugares en OpenStreetMap tienen etiquetas de nombre adicionales como:  
- `alt_name`
- `short_name`

La búsqueda de OsmAnd considera estos nombres, por lo que buscar diferentes variantes de un nombre puede devolver el mismo objeto.

**4. Un lugar puede aparecer en múltiples resultados de búsqueda**

Algunos PDI tienen múltiples atributos o categorías.

Ejemplo:  
`Sport = soccer; beachvolleyball`

Este lugar puede aparecer al buscar:  
- soccer
- voleibol de playa
- centro deportivo


## Búsqueda de PDI por categorías {#poi-search-by-categories}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Buscar PDI Android](@site/static/img/search/search_poi_categoties_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Buscar PDI iOS](@site/static/img/search/poi_list_1_ios.webp)

</TabItem>

</Tabs>

La herramienta **Búsqueda por categorías** le permite encontrar rápidamente objetos, lugares y rutas clasificados en diferentes categorías. 

Las categorías de PDI en OsmAnd se basan en etiquetas de OpenStreetMap. Algunos lugares pueden aparecer bajo una categoría más general si no hay un tipo más específico disponible en los datos del mapa (por ejemplo, una iglesia puede aparecer bajo `Place of worship`). Las oficinas de un tipo que OsmAnd no reconoce aparecen bajo `Company`.

Cada categoría tiene un conjunto único de características, y esta herramienta dispone de filtros que le permiten refinar los resultados de la búsqueda seleccionando diferentes valores para características adicionales. También puede encontrar lugares por una característica: escriba su nombre en la barra de búsqueda, por ejemplo, `Smoking`, y seleccione la categoría sugerida para ver los lugares donde esa característica está disponible.

Cómo funciona:

- *Selección de categoría* - Selecciona la categoría que le interesa, como restaurantes, hoteles, tiendas, rutas OSM, lugares populares de Wikipedia y otros, de una lista de categorías sugeridas.
- *Filtros de características* - Tras seleccionar una categoría, la aplicación muestra características adicionales que pueden utilizarse para refinar la búsqueda. Por ejemplo, para la categoría Restaurantes, puede seleccionar filtros como el tipo de cocina (italiana, china, etc.), el rango de precios, la valoración y la disponibilidad de aparcamiento.
- *Aplicación de filtros* - Usted selecciona los valores requeridos en los filtros, y entonces la aplicación aplica estos filtros a los resultados de la búsqueda para mostrar sólo aquellas propiedades que coinciden con las características especificadas.
- *Visualización de resultados* - Después de aplicar los filtros, OsmAnd muestra una lista con información breve que coincide con la categoría y las características establecidas.

En iOS, las acciones *Añadir categoría personalizada*, *Reordenar categorías* y *Borrar categorías personalizadas* se encuentran al final de la lista de categorías. *Borrar categorías personalizadas* solo aparece si ha creado categorías personalizadas.

<!--
Benefits:

- *User Customization* - Feature filters allow you to customize searches to meet their specific needs and preferences.
- *Refined results* - Filters help refine search results, making them more relevant and accurate.
- *Multiple Categories* - The OpenStreetMap database has an extensive set of POI categories, allowing you to find sites of different types and categories.

POI category search allows you to quickly find and select places of interest based on your needs. It is a handy tool for traveling, finding nearby services or places of interest, and planning routes based on selected POI categories.  

OsmAnd starts to find names and categories of POI by entered words. First results will be categories, second resolts will be POI with additional info, full name, categorie name, direction and distance to POI, work time. Pressing to needed categorie opens POI list of this categorie. 

Tapping to chosen POI in the list opens [Map Context menu](../map/map-context-menu.md#select-an-object-single-tap) of POI.   
-->

### Tipos de filtros {#types-of-filters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Buscar PDI Android](@site/static/img/search/search_poi_filter_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Buscar PDI iOS](@site/static/img/search/search_poi_filter_ios.webp)

</TabItem>

</Tabs>

Con la función **Filtro**, puede seleccionar las características necesarias y, como resultado, obtener una lista que contenga sólo los objetos relevantes. Para utilizar el filtro:

- Seleccione la categoría que le interese de la lista de categorías.
- En la pantalla que se abre, pulse el chip de filtro situado debajo del campo de entrada, junto al chip *Ordenar por*. En iOS, el chip se llama *Filtros* y muestra el número de filtros aplicados.
- En el filtro, seleccione el tipo de características.
- Para mostrar los resultados, pulse *<Translate android="true" ids="apply_filters"/>* en la parte inferior de la pantalla de filtros en Android, o el botón de la marca de verificación en la esquina superior derecha en iOS.

![Buscar PDI Android](@site/static/img/search/search_poi_filter_icon_andr.webp)  

Las características se muestran en el filtro de dos maneras:

- *Característica con un valor*: un interruptor, por ejemplo, *Bicicleta*. Actívelo para mostrar solo los lugares que tienen esta característica.
- *Característica con varios valores*: un grupo con el nombre de la característica como encabezado. Despliéguelo y seleccione los valores que necesite, por ejemplo, *Acceso para caravanas* → *Designado*, *Sí*.

Cada característica muestra el número de lugares que la tienen alrededor de la ubicación de búsqueda, y los grupos y valores se ordenan según este número. Un grupo muestra hasta 5 valores con lugares; pulse *Mostrar todo* para ver el resto. Los grupos que no tienen lugares cercanos se contraen en *Otro*.

Un filtro puede constar de un buen número de elementos, cuya presencia depende de la categoría seleccionada. Cada categoría tiene una serie de filtros específicos, organizados en carpetas por tipo. Hay un total de *21 categorías por defecto*. Algunas de ellas se enumeran aquí:

 1. **<Translate android="true" ids="poi_filter_accomodation"/>**. [Alojamiento](https://wiki.openstreetmap.org/wiki/Key:building#Accommodation) incluye instalaciones que proporcionan alojamiento temporal como hoteles, moteles, albergues, pensiones y campings. Estos lugares ofrecen comodidades y servicios para una estancia confortable durante el viaje.  
        Incluye *10* tipos de filtros: **Frigorífico** (tiene *2* valores), **Calefacción** (tiene *7* valores), **Tarifa de acceso a Internet** (tiene *3* valores), **Tipo de acceso a Internet** (tiene *3* valores), **Colchón** (tiene *2* valores), **Tipo de pago** (más de *10* valores), **Ducha** (tiene *1* valor), **Fumar** (tiene *6* valores), **Clasificación por estrellas** (tiene *10* valores), **Accesibilidad para sillas de ruedas** (tiene *4* valores), Abierto ahora / Abierto 24/7.

 2. **Cafetería y restaurante**. [Cafetería](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Dcafe) y [restaurantes](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Drestaurant) representan lugares de servicio de comidas.  
        Incluye *23* tipos de filtros: **Aire acondicionado** (tiene *2* valores), **Café** (tiene *1* valor), **Cambiador** (tiene *3* valores), **Café** (tiene *2* valores), **Cocina** (más de *10* valores), **A domicilio** (tiene *1* valor), **Dieta** (tiene *7* valores), **Plato** (más de *10* valores), **Recarga de agua potable** (tiene *1* valor), **Drive-in** (tiene *1* valor), **Tarifa de acceso a Internet** (tiene *3* valores), **Tipo de acceso a Internet** (tiene *3* valores), **Música en vivo** (tiene *1* valor), **Microcervecería** (tiene *1* valor), **Productos ecológicos** (tiene *2* valores), **Terraza** (tiene *1* valor), **Tipo de pago** (más de *10* valores), **Reserva** (tiene *5* valores), **Fumar** (tiene *6* valores), **Para llevar** (tiene *1* valor), **Tema** (más de *20* valores), **Tipo** (tiene *3* valores), **Accesibilidad para sillas de ruedas** (tiene *4* valores), Abierto ahora / Abierto 24/7.

 3. **Estación de carga**. Una [estación de carga](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Dcharging_station) es una instalación de infraestructura donde los propietarios de vehículos eléctricos pueden recargar sus coches, motocicletas u otros vehículos eléctricos. Estos puntos proporcionan cargadores y las conexiones adecuadas para suministrar energía a las baterías de los vehículos.
        Incluye *36* tipos de filtros: **Autenticación por aplicación** (tiene *1* valor), **Autenticación por tarjeta con chip** (tiene *1* valor), **Autenticación por llave** (tiene *1* valor), **Autenticación por llamada telefónica** (tiene *1* valor), **Autenticación por mensaje corto** (tiene *1* valor), **Autenticación no requerida** (tiene *1* valor), **Acceso para bicicletas** (tiene *1* valor), **Acceso para autobuses** (tiene *2* valores), **Autenticación sin contacto** (tiene *1* valor), **Tarifa** (tiene *2* valores), **Acceso para vehículos pesados** (tiene *5* valores), **Tarifa de acceso a Internet** (tiene *3* valores), **Tipo de acceso a Internet** (tiene *3* valores), **Acceso para automóviles** (tiene *1* valor), **Tarifa de aparcamiento** (tiene *2* valores), **Tipo de pago** (más de *10* valores), **Acceso para scooters** (tiene *1* valor), **Enchufe** (más de *20* valores), **Accesibilidad para sillas de ruedas** (tiene *4* valores), **filtros de salida y voltaje del conector para tipos de conectores individuales** (*17* filtros, cada uno con *3* valores), Abierto ahora / Abierto 24/7.  

 4. **Tienda de conveniencia y supermercado**. [Tienda de conveniencia](https://wiki.openstreetmap.org/wiki/Tag:shop%3Dconvenience) y [supermercado](https://wiki.openstreetmap.org/wiki/Tag:shop%3Dsupermarket) representan instalaciones de venta al por menor.
        Incluye *17* tipos de filtros: **Compra a granel** (tiene *2* valores), **Café** (tiene *1* valor), **Retirada de efectivo** (tiene *4* valores), **Cambiador** (tiene *3* valores), **Café** (tiene *2* valores), **A domicilio** (tiene *1* valor), **Dieta** (tiene *7* valores), **Drive through** (tiene *1* valor), **Helado** (tiene *1* valor), **Tarifa de acceso a Internet** (tiene *3* valores), **Se requiere membresía** (tiene *2* valores), **Productos ecológicos** (tiene *2* valores), **Tipo de pago** (más de *10* valores), **Filtro de segunda mano** (tiene *2* valores), **Autocaja** (tiene *2* valores), **Tipo** (tiene *3* valores), **Accesibilidad para sillas de ruedas** (tiene *4* valores), Abierto ahora / Abierto 24/7.

 5. **<Translate android="true" ids="poi_filter_emergency"/>**. [Emergencia](https://wiki.openstreetmap.org/wiki/Key:emergency) incluye instalaciones y lugares asociados a servicios de emergencia como hospitales, comisarías de policía, parques de bomberos y centros médicos de primeros auxilios.  
        No contiene ningún filtro.

 6. **Gasolinera**. Una [estación de combustible](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Dfuel), también conocida como estación de servicio, estación de gasolina y garaje de gasolina. Es la instalación de tipo minorista donde los vehículos de motor pueden ser repostados.  
        Incluye *17* tipos de filtros: **Surtidores automáticos de combustible** (tiene *1* valor), **Café** (tiene *1* valor), **Lavado de coches** (tiene *2* valores), **Retirada de efectivo** (tiene *4* valores), **Aire comprimido** (tiene *1* valor), **Tarjetas de combustible** (tiene *6* valores), **Tipo de combustible** (más de *20* valores), **Tipo de combustible (avia)** (tiene *4* valores), **Tarifa de acceso a Internet** (tiene *3* valores), **Tipo de pago** (tiene más de *20* valores), **Aseo** (tiene *1* valor), **Autocaja** (tiene *2* valores), **Autoservicio** (tiene *2* valores), **Acceso para motos de nieve** (tiene *3* valores), **Tipo** (tiene *3* valores), **Aspiradora** (tiene *1* valor), **Accesibilidad para sillas de ruedas** (tiene *4* valores), Abierto ahora / Abierto 24/7.  

 7. **Finanzas**. [Finanzas](https://wiki.openstreetmap.org/wiki/Tag:office%3Dfinancial) se utiliza para las oficinas de las empresas del sector financiero.  
        Incluye *5* tipos de filtros.  

 8. **Comida**. [Comida](https://wiki.openstreetmap.org/wiki/Category:Food_and_beverages) incluye todos los lugares que sirven comida y bebida.  
        Incluye *24* tipos de filtros.

 9. **Sanidad**. [Sanidad](https://wiki.openstreetmap.org/wiki/Healthcare) incluye los servicios prestados por diferentes profesionales en distintos tipos de instalaciones.  
        Incluye *13* tipos de filtros.

 10. **Ocio**. [Ocio](https://wiki.openstreetmap.org/wiki/Category:Leisure) incluye varios tipos de lugares e instalaciones para el entretenimiento.  
        Incluye *15* tipos de filtros.

 11. **Náutica**. Incluye PDI relacionados con tipos náuticos.  
        No contiene ningún filtro.

 12. **<Translate android="true" ids="poi_filter_closest_poi"/>**. Incluye los PDI que están cerca de usted.  
        Incluye *216* tipos de filtros.

 13. **<Translate android="true" ids="poi_filter_parking"/>**. [Aparcamiento](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Dparking) incluye instalaciones utilizadas por el público, clientes u otros usuarios autorizados para aparcar vehículos como coches y camiones, comúnmente conocido como aparcamiento (en inglés, *car park* en el Reino Unido o *parking lot* en Estados Unidos).  
        Incluye *34* tipos de filtros.

 14. **Transporte personal**. Todos los [tipos de vehículos](https://wiki.openstreetmap.org/wiki/Pl:Key:amenity#Transport) pueden estar en su posesión.  
        Incluye *38* tipos de filtros.

 15. **Lugares populares (Wikipedia)**. Para buscar en esta categoría, necesita descargar el [mapa de Wikipedia](../plugins/wikipedia.md#overview) de la región que le interese.  
        No contiene ningún filtro.

 16. **<Translate android="true" ids="poi_filter_public_transport"/>**. Es un sistema de transporte diseñado para transportar personas con fines públicos, accesible a todos los residentes y visitantes de una ciudad o región.  
        Incluye *9* tipos de filtros.

 17. **Rutas**. Incluye [rutas OSM](../map/routes/types-of-routes.md) para diversos tipos de actividades.  
        Incluye *14* tipos de filtros: **Punto de control**, **Nodo de red ciclista**, **Nodo de red de senderismo**, **Red de rutas (ciclismo)**, **Red de rutas (senderismo)**, **Categoría de punto de ruta**, **Deportes aéreos**, **Ciclismo**, **Conducción**, **A pie**, **Motociclismo**, **Otras rutas**, **Deportes acuáticos**, **Deportes de invierno**.

 18. **Visitas turísticas**. Es una actividad en la que las personas visitan lugares o sitios interesantes para familiarizarse con ellos y disfrutar de su belleza, historia o significado.  
        Incluye *8* tipos de filtros.

 19. **Deporte**. Incluye zonas para actividades deportivas.  
        Incluye *11* tipos de filtros.

 20. **Tienda**. [Tienda](https://wiki.openstreetmap.org/wiki/Key:shop) se refiere a una variedad de establecimientos y negocios que ofrecen diversos bienes o servicios para la venta, como tiendas de comestibles, tiendas de ropa, tiendas de electrónica y otros.  
        Incluye *36* tipos de filtros.

 21. **Turismo**. [Turismo](https://wiki.openstreetmap.org/wiki/Key:tourism) incluye lugares y cosas de interés específico para los turistas, incluyendo lugares para ver, lugares para alojarse, y cosas y lugares que proporcionan información y apoyo a los turistas.  
        Incluye *32* tipos de filtros.


### Reorganizar categorías {#rearrange-categories}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Buscar PDI Android](@site/static/img/search/search_poi_rearrange_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Buscar PDI iOS](@site/static/img/search/search_poi_rearrange_ios.png)

</TabItem>

</Tabs>

La función Reorganizar categorías le permite listar sólo las categorías que necesita y organizarlas en el orden que le resulte más cómodo utilizarlas.

Descripción y modo de empleo:

- Inicialmente, *la lista está ordenada alfabéticamente.* Las categorías creadas también se añaden por orden alfabético.
- Los cambios en la lista de categorías se realizan para cada perfil por separado.
- Mueva las categorías arrastrándolas y soltándolas en la posición correcta de la lista.
- *Para ocultar* las categorías innecesarias, pulse el icono **menos**.
- **Disponibles**. Las categorías previamente *Ocultas* pueden devolverse a la lista mostrada pulsando el icono **más**.
- Utilice el botón **Restablecer** a los valores predeterminados para devolver la lista al estado preestablecido.
- Las categorías creadas con [Búsqueda personalizada](#customize-poi-search) o [Filtros](#save-new-custom-filters) pueden eliminarse utilizando el icono **Eliminar**.  

![Buscar PDI Android](@site/static/img/search/search_poi_rearrange_del_andr.png)  


### Búsqueda en línea {#online-search}

<InfoAndroidOnly/>

![Buscar PDI Android](@site/static/img/search/search_online_2_andr_new.png)  

La **Búsqueda en línea** permite encontrar lugares, direcciones y puntos de interés en tiempo real. OsmAnd utiliza [Nominatim](https://nominatim.openstreetmap.org/ui/search.html), un geocodificador en línea desarrollado por OpenStreetMap que traduce las consultas de texto de los usuarios en coordenadas geográficas y viceversa.  

La búsqueda en línea incluye las siguientes funciones:

1. **Búsqueda por ubicación** - Puede introducir el nombre de una ciudad, calle, barrio u otra ubicación y OsmAnd le proporcionará resultados que coincidan con la consulta.
2. **Geocodificación** - La búsqueda en línea convierte sus consultas de texto en coordenadas geográficas, lo que permite una localización precisa.
3. **Geocodificación inversa** - Puede introducir coordenadas geográficas y la Búsqueda le devolverá la ubicación correspondiente como nombre de ciudad, nombre de calle o lugar en el mapa.
4. **Búsqueda por Puntos de Interés** - Permite buscar diferentes puntos por nombre o categoría.

Uso de la búsqueda en línea:

- La búsqueda en línea garantiza que los datos estén actualizados y que las actualizaciones estén disponibles, ya que el servicio se actualiza constantemente y utiliza fuentes de datos abiertas.
- Proporciona una amplia cobertura de lugares y objetos, lo que le permite encontrar lugares de interés en diferentes regiones del mundo.
- Las búsquedas en línea son en tiempo real, lo que proporciona un acceso rápido a los resultados de la búsqueda.
- Útil en ciudades y en autopistas con buena cobertura de Internet.
- La búsqueda en línea es cómoda de usar si no hay mapas de la región y si es imposible descargarlos.
- *Requiere una conexión a Internet constante y estable.*  

Para mejorar los resultados, antes de utilizar la herramienta de búsqueda, amplíe el mapa para acercarse al lugar donde necesita encontrar una ubicación específica. Si no se encuentra nada cerca, puede [aumentar el radio de búsqueda](./search-all.md#how-to-use). Cuando se busca sin conexión, si los resultados requeridos no están disponibles, OsmAnd sugiere utilizar la búsqueda en línea.  

Puede encontrar información sobre la Navegación en línea en el artículo [Rutas en línea](../navigation/routing/online-routing.md).



## Personalizar la búsqueda de PDI {#customize-poi-search}

La personalización de la búsqueda de PDI es una función de búsqueda avanzada que le permite encontrar PDI de diferentes categorías y combinarlos para una búsqueda más precisa y personalizada. A diferencia de la búsqueda de PDI estándar, que se limita a algunas categorías predefinidas, la búsqueda de PDI personalizada proporciona la flexibilidad de seleccionar y combinar diferentes tipos de PDI.  

Por ejemplo, puede buscar restaurantes y farmacias simultáneamente para encontrar el lugar más cercano para cenar y luego tomar su medicina. O buscar la gasolinera y el servicio de coches más cercanos cuando tenga un problema con su coche.  

Esta funcionalidad es especialmente útil en varios casos:  

- *Viajes*. Cuando viaje, utilizando la búsqueda personalizada podrá encontrar rápidamente diferentes lugares de interés y combinarlos para crear una ruta óptima.
- *Emergencias*. Si necesita encontrar varios tipos de servicios rápidamente, puede utilizar una búsqueda de PDI personalizada para obtener toda la información que necesita.
- *Búsqueda de servicios cercanos*. La Búsqueda personalizada le permite combinar diferentes categorías de PDI para facilitar la búsqueda si necesita encontrar varios tipos de servicios en un determinado barrio o en un determinado tramo de la ruta.

### Filtro de PDI personalizado {#custom-poi-filter}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Búsqueda personalizada Android](@site/static/img/search/search_custom_filter_andr.png)   ![Búsqueda personalizada Android](@site/static/img/search/search_custom_filter_second_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

<!--
![Custom POI iOS](@site/static/img/search/custom_poi_ios.png)   ![Custom POI types iOS](@site/static/img/search/custom_poi_types_ios.png)
-->

![PDI personalizado iOS](@site/static/img/search/custom_poi_filter_1_ios.png)   ![Tipos de PDI personalizados iOS](@site/static/img/search/custom_poi_filter_2_ios.png)

</TabItem>

</Tabs>  

El *Filtro de PDI personalizado* incluye conjuntos de categorías de servicios que consisten en valores relevantes. OsmAnd le permite recopilar y combinar los tipos de PDI requeridos de una o más categorías sugeridas.  

Para crear filtros personalizados para encontrar lugares en el mapa, seleccione las categorías y subcategorías de interés relevantes. Puede [guardar](#save-new-custom-filters) estos filtros para su uso posterior o [editarlos](#edit-an-existing-filter) si es necesario. Alternativamente, puede ver los datos filtrados sin guardarlos pulsando el botón *Mostrar*. Sin embargo, tenga en cuenta que si no guarda los filtros, todas las selecciones se cancelarán una vez que cambie de búsqueda o salga de la herramienta de búsqueda.

- Cada categoría de servicios contiene una lista de valores genéricos disponibles para los tipos de PDI.
- Tiene la opción de seleccionarlos o deseleccionarlos individualmente pulsando el campo del tipo que le interese.
- *Seleccionar todo* - Para ello, seleccione el botón de conmutación.
- Refine la lista excluyendo los innecesarios - Empiece a escribir el nombre sugerido en el campo *Buscar tipos de PDI*.  

### Categorías y sus filtros {#categories-and-their-filters}

1. **<Translate android="true" ids="amenity_type_administrative"/>**. Incluye 25 tipos: *Parcelas, Atolón, Municipio, Ciudad, Manzana, País, Palacio de justicia, Aduñas, Oficina diplomática, Granja, Gobierno, Aldea, Isla, Islote, Vivienda aislada, Localidad, Barrio, Policía, Prisión, Barrio, Zona residencial, Suburbio, Pueblo, Ayuntamiento, Villa*.  

2. **Christmas**. Incluye 5 tipos de filtros: *Evento de Navidad, Mercado de Navidad, Pirámide de Navidad, Tienda de Navidad, Árbol de Navidad*.

3. **<Translate android="true" ids="amenity_type_education"/>**. Incluye 18 tipos: *Adiestramiento de animales, Cuidado infantil, Colegio universitario, Escuela de baile, Dojo, Lugar de formación de conductores, Autoescuela, Institución educativa, Jardín de infancia, Escuela de idiomas, Biblioteca, Parada de biblioteca móvil, Escuela de música, Escuela, Alojamiento para estudiantes, Centro de formación, Escuela de tutorías, Universidad*.  

4. **<Translate android="true" ids="amenity_type_emergency"/>**. Incluye 26 tipos de filtros.  

<!--
5. **Emergency infrastructure**. Includes 12 types of filters.  
-->

5. **<Translate android="true" ids="amenity_type_finance"/>**. Incluye 12 tipos de filtros.

6. **Comida**. Incluye 12 tipos de filtros.  

7. **Peligro**. Incluye 5 tipos: *Peligro de avalancha, Peligro de erosión, Peligro de inundación, Peligro nuclear, Carretera resbaladiza*. La categoría Peligro incluye tanto PDI con etiquetas hazard=* en nodos como segmentos de carretera o sendero (ways) marcados con la misma etiqueta, si se exportan como objetos buscables. Para una visión general visual de todos los iconos de peligro utilizados en el mapa, consulte la sección [Peligro](https://osmand.net/docs/user/map-legend/osmand/#hazard1).

8. **<Translate android="true" ids="amenity_type_healthcare"/>**. Incluye 31 tipos de filtros.

9. **<Translate android="true" ids="amenity_type_leisure"/>**. Incluye 148 tipos de filtros.  

10. **<Translate android="true" ids="amenity_type_man_made"/>**. Incluye 121 tipos de filtros.  

11. **<Translate android="true" ids="amenity_type_military"/>**. Incluye 7 tipos: *Zona de peligro, Búnker militar, Base naval militar, Oficina militar, Campo militar, Zona militar, Lugar de explosión nuclear*.  

12. **<Translate android="true" ids="amenity_type_natural"/>**. Incluye 50 tipos de filtros.  

13. **Náutica**. Incluye 41 tipos de filtros.  

14. **<Translate android="true" ids="amenity_type_office"/>**. Incluye 39 tipos de filtros.

15. **Lugares populares (Wikipedia)**. Incluye 1 tipo: *Wikipedia*.

<!--
17. **Private access**. Does not include any filters.
-->

16. **Rutas**. Incluye 15 tipos de filtros.  

17. **Servicio**. Incluye 111 tipos de filtros.

18. **<Translate android="true" ids="amenity_type_sport"/>**. Incluye 119 tipos de filtros.  

19. **Tienda**. Incluye 156 tipos de filtros.  

20. **<Translate android="true" ids="amenity_type_tourism"/>**. Incluye 103 tipos de filtros.

21. **Transporte**. Incluye 97 tipos de filtros. 

22. **Viajes**. Incluye 2 tipos de filtros.

23. **Definido por el usuario**. Incluye 1 tipo: *Otro código postal definido por el usuario*.

<!--
:::note since OsmAnd 5.0 for Android
Available for search:

- Religious POIs based on the `amenity=place_of_worship` tag are divided into religious-specific locations such as churches, mosques, or synagogues.
- Minor amenities such as “bench”, "youth bench" (`amenity=bench`) are available in the category list.
:::
-->

### Guardar nuevos filtros personalizados {#save-new-custom-filters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">


![Guardar PDI personalizado Android](@site/static/img/search/custom_poi_save_android.png) ![Guardar PDI personalizado Android](@site/static/img/search/custom_poi_save_1_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Guardar PDI personalizado iOS](@site/static/img/search/custom_poi_save_2_ios.png)

</TabItem>

</Tabs>

Para **guardar** un filtro personalizado, seleccione los tipos de filtro y, a continuación:

- Pulse el botón *Mostrar* y seleccione el botón *Guardar* para iOS o el botón con el *icono que indica la acción de guardar* para Android.
- Introduzca un nombre para la nueva categoría.
- Su filtro aparecerá en la lista de la *pestaña Categorías* de la herramienta de búsqueda.  

Otra forma de **guardar**:

- Seleccione *[categoría](#poi-search-by-categories) → [icono de filtro](#types-of-filters) →* seleccione *tipos* de características *→ menú de tres puntos → Guardar filtro*.


### Editar un filtro existente {#edit-an-existing-filter}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Eliminar PDI personalizado Android](@site/static/img/search/custom_poi_delete_5_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Eliminar PDI personalizado iOS](@site/static/img/search/custom_poi_delete_4_ios.webp)

</TabItem>

</Tabs>

Desde la pantalla principal:

- Pulse el botón de la *Lupa* en la esquina superior izquierda de la pantalla del dispositivo para abrir el menú *Buscar*.
- Seleccione la pestaña *Categorías*.
- Seleccione una categoría personalizada guardada y aparecerá la pantalla de resultados de la búsqueda.
- Pulse el chip de filtro junto al chip *Ordenar por* para abrir la pantalla *Filtros*.
- Pulse el *menú de tres puntos*.
- En el menú desplegable, seleccione **Editar filtro**.
- Para guardar una búsqueda de PDI personalizada después de editarla:  
    - Seleccione las categorías de PDI y los tipos de filtro para ellas *→* pulse *Mostrar → menú de tres puntos → Guardar como →* introduzca un nuevo nombre de filtro o *guarde* los cambios en el actual.


### Eliminar filtro de PDI personalizado {#delete-custom-poi-filter}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Eliminar PDI personalizado Android](@site/static/img/search/custom_poi_delete_4_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Eliminar PDI personalizado iOS](@site/static/img/search/custom_poi_delete_2_ios.webp)

</TabItem>

</Tabs>

Sólo puede eliminar las categorías que se crearon utilizando filtros o la búsqueda personalizada.

- Vaya a la pestaña [Categorías](#poi-search-by-categories) y seleccione la que desee.
- Pulse el chip de filtro junto al chip *Ordenar por*.
- En el menú *Filtros*, pulse el *menú de tres puntos* ( &#8285; ) situado en la esquina superior derecha de la pantalla.
- Seleccione **Eliminar filtro**.
- ***No se puede deshacer la eliminación.***


### Eliminar categorías personalizadas (iOS) {#delete-custom-categories-ios}

![Eliminar PDI personalizado iOS](@site/static/img/search/custom_poi_delete_3_ios.png)  

Una opción adicional sólo para la aplicación de iOS es **Eliminar categorías personalizadas**.

- Este elemento se encuentra al final de la lista de la pestaña *Categorías*.
- Seleccione las categorías innecesarias una por una o *Seleccionar todo*.
- Pulse el botón **Eliminar**.  


## Artículos relacionados {#related-articles}

- [Buscar todo](./search-all.md)
- [Buscar dirección](./search-address.md)
- [Historial de búsqueda](./search-history.md)
- [Buscar coordenadas](./search-coordinates.md)