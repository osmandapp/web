---
source-hash: 627c2c21830d1233dba44cacd666d91b7c9653f1681b66a17ad59c7b8df6029b
sidebar_position: 4
title:  Пішохідний маршрут
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';


## Огляд {#overview}

Прокладання пішохідного маршруту — це процес пошуку найкращого маршруту для пішохода з одного місця в інше, з урахуванням таких факторів, як пішохідні зони, тротуари, пішохідні переходи та зручні для пішоходів перехрестя. Також можуть враховуватися інші фактори, наприклад *сходи*, що може бути корисним для доступності інвалідних візків. OsmAnd завжди використовує дані про висоту при розрахунку орієнтовного часу прибуття (часу на подолання відстані) відповідно до [правила Нейсміта](https://en.wikipedia.org/wiki/Naismith%27s_rule#Scarf's_equivalence_between_distance_and_climb).

Щоб налаштувати *Пішохідний маршрут*, перейдіть до розділу [Параметри маршруту](../guidance/navigation-settings#route-parameters) налаштувань навігації.
  
### Параметри маршруту - Пішки {#route-parameters---walking}

Пішохідний маршрут може бути корисним не лише в містах, де пішоходи можуть стикатися з різними перешкодами на шляху з одного місця в інше. Ви також можете використовувати цей тип маршрутизації під час бігу, походів і скандинавської ходьби за містом або в горах. Просто налаштуйте параметри маршрутизації відповідно до своїх потреб.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Налаштування пішохідного маршруту Android 2](@site/static/img/navigation/routing/routing_pedestrian_settings_andr_2.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Налаштування пішохідного маршруту iOS 2](@site/static/img/navigation/routing/pedestrian_routing_ios.png)

</TabItem>

</Tabs>

| Параметр | Опис | Примітка |
|:------------|:---------------|:---------------|
| *<Translate android="true" ids="impassable_road"/>* |  <details><summary> Виберіть дороги, яких ви хочете уникати під час навігації. Ви можете або [вибрати дорогу на карті](../../map/map-context-menu/#avoid-road), або вибрати типи доріг зі списку.  </summary>![Уникати доріг Android](@site/static/img/navigation/routing/avoid_pedestrian_andr.png) </details>       | <ul><li> [<Translate android="true" ids="routing_attr_avoid_unpaved_name"/>](https://wiki.openstreetmap.org/wiki/Key:surface)</li><li>[<Translate android="true" ids="routing_attr_avoid_ferries_name"/>](https://wiki.openstreetmap.org/wiki/Ferries) (тип водного транспорту, що перевозить транспортні засоби через водойми)</li><li>[<Translate android="true" ids="routing_attr_avoid_stairs_name"/>](https://wiki.openstreetmap.org/wiki/Tag:highway%3Dsteps)</li><li>[<Translate android="true" ids="routing_attr_avoid_tunnels_name"/>](https://wiki.openstreetmap.org/wiki/Key:tunnel)</li><li>[<Translate android="true" ids="routing_attr_avoid_motorway_name"/>](https://wiki.openstreetmap.org/wiki/Tag:highway%3Dmotorway)</li></ul>|
| *<Translate android="true" ids="prefer_in_routing_title"/>* | <details><summary> Ви можете вибрати, якому типу покриття надавати перевагу під час побудови маршруту. </summary> ![Надавати перевагу, пішохідний маршрут Android](@site/static/img/navigation/routing/prefer_pedestrian_andr.png)  </details>  | Ви можете вибрати один із двох варіантів:<ul><li>[<Translate android="true" ids="routing_attr_prefer_hiking_routes_name"/>](https://wiki.openstreetmap.org/wiki/Hiking#Tagging_ways,_points_and_areas). Такі маршрути зазвичай прокладені в природному середовищі: лісах, горах і парках. </li><li>[<Translate android="true" ids="routing_attr_prefer_tactile_paving_name"/>](https://wiki.openstreetmap.org/wiki/Key:tactile_paving). Ця система рельєфних тактильних покажчиків може встановлюватися на пішохідних доріжках, сходах і платформах громадського транспорту, щоб допомагати незрячим пішоходам і пішоходам із порушеннями зору пересуватися. </li></ul> |
| *<Translate android="true" ids="routing_attr_allow_private_name"/>* |  Обмеження приватного доступу будуть ігноруватися при розрахунку маршруту.  | Тег *[private](https://wiki.openstreetmap.org/wiki/Key:access)* використовується в OSM для опису обмежень на використання шосе та інших транспортних шляхів, а також будівель, входів, об'єктів благоустрою та відпочинку.   |
|*<Translate android="true" ids="routing_attr_height_obstacles_name"/>* | <details><summary> Дані про висоту будуть використовуватися при розрахунку маршруту: будуть встановлені [штрафи](../../../technical/osmand-file-formats/osmand-routing-xml.md#penalties-of-elevation-data) для доріг, які відрізняються від обраного типу. </summary> ![Використовувати дані висоти Android](@site/static/img/navigation/routing/pedestrian_elevation_andr.png)  </details> | Ця перевага може допомогти уникнути крутих пагорбів або, навпаки, надати їм перевагу. Ця опція може бути дуже корисною для пішохідного маршруту. Без даних про висоту буде розраховано найшвидший маршрут, як по рівнинній місцевості. |
|*<Translate android="true" ids="routing_attr_allow_via_ferrata_name"/>*| Маршрути *Via ferrata* будуть використовуватися для прокладання маршруту, коли ввімкнено цю опцію разом із *Використовувати дані висоти*.  | [Via ferrata](https://wiki.openstreetmap.org/wiki/Tag:highway%3Dvia_ferrata) — це гірський маршрут, обладнаний закріпленими тросами, скобами, драбинами та мостами. |

