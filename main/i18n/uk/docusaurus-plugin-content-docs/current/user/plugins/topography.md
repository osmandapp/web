---
source-hash: 1dedf30fcafbdd4bf9df2e543bf8db14623c9186c879536ea1c090f7aff4544b
sidebar_position: 16
title: Топографія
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


## Огляд {#overview}

:::tip Придбання
Плагін "Топографія" — це [платна функція](../purchases/index.md).  
:::

Топографія — це важлива функція картографії, яка надає інформацію для візуальної оцінки рельєфу місцевості.
Топографічна інформація, така як [лінії контуру](#contour-lines), [рельєф](#terrain) (*Відтінення пагорбів* та *Ухил*), а також [3D-рельєф](#3d-relief), допомагає візуально оцінити рельєф місцевості, бачачи висоту, рельєф, екстремуми, крутизну або точки однакової висоти.

Кожна функція, що надається цим плагіном, є незалежним шаром карти, який, коли увімкнено, може відображатися над або під основним джерелом карти залежно від [налаштувань](../map/raster-maps.md#overlay).  

Плагін "Топографія" надає доступ до наступних типів карт:  

- [Лінії контуру](#contour-lines). Це [векторна карта](../map/vector-maps.md), представлена в [**метрах** або **футах**](#contour-lines-meters-or-feet). Лінії контуру показують рівні висот і допомагають візуалізувати рельєф.
- [Відтінення пагорбів](#hillshade-slope-and-altitude-layers). Типи карт із затіненням пагорбів та схилів роблять рельєф більш видимим і допомагають візуально інтерпретувати місцевість.
- [Ухил](#hillshade-slope-and-altitude-layers). [Растровий](../map/raster-maps.md) шар, що надає інформацію про крутизну схилів, яка може бути важливою для планування маршруту та безпеки.
- [3D-рельєф](#3d-relief). Це [векторна карта](../map/vector-maps.md), яка забезпечує тривимірне представлення місцевості, доступне лише з [підпискою OsmAnd Pro](../purchases/index.md).


<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

| Лінії контуру | Відтінення пагорбів | Ухил |
|:---|:---|:---|
| ![Контурні лінії Android](@site/static/img/plugins/contour-lines/Contour_lines_android.png) | ![Відтінення пагорбів Android](@site/static/img/plugins/contour-lines/Hillshade_android.png) | ![Ухили Android](@site/static/img/plugins/contour-lines/Slopes_android.png) |

</TabItem>

<TabItem value="ios" label="iOS">

| Лінії контуру | Відтінення пагорбів | Ухил |
|:---|:---|:---|
| ![Контурні лінії iOS](@site/static/img/plugins/contour-lines/Contour_lines_ios.png) | ![Відтінення пагорбів iOS](@site/static/img/plugins/contour-lines/Hillshades_ios.png) | ![Ухили iOS](@site/static/img/plugins/contour-lines/Slopes_ios.png) |

</TabItem>

</Tabs>

### Ліцензія на дані DEM, що використовуються OsmAnd для визначення рельєфу {#license-for-dem-data-used-by-osmand-for-terrain-detection}

Дані про висоту на карті (між 70 градусами північної широти та 70 градусами південної широти) були отримані з вимірювань, зроблених у рамках *Shuttle Radar Topography Mission (SRTM)*. Вона використовувала *Advanced Spaceborne Thermal Emission and Reflection Radiometer (ASTER)*, основний інструмент для отримання зображень у *NASA's Earth Observation System*.  
Для Північної Америки карти рельєфу та контурні лінії використовують національні дані про висоту високої роздільної здатності: приблизно 10 м для материкової частини США та приблизно 30 м для Аляски та більшої частини Канади й Мексики.  
Для отримання повної інформації дивіться [Ліцензію](https://github.com/osmandapp/OsmAnd/blob/master/LICENSE#L146).


<details>
<summary>Дані DEM (DSM)</summary>
   - <a href="https://www.eorc.jaxa.jp/ALOS/en/index_e.htm">ALOS DEM</a>. Оригінальні дані, використані для цього продукту, були надані JAXA AW3D.<br/>
	- <a href="http://hydro.iis.u-tokyo.ac.jp/~yamadai/MERIT_DEM">MERIT DEM.</a><br/>
	- <a href="https://doi.org/10.7910/DVN/OHHUKH">ArcticDEM</a>: Porter, Claire; Morin, Paul; Howat, Ian; Noh, Myoung-Jon; Bates, Brian; Peterman, Kenneth; Keesey, Scott; Schlenk, Matthew; Gardiner, Judith; Tomko, Karen; Willis, Michael; Kelleher, Cole; Cloutier, Michael; Husby, Eric; Foga, Steven; Nakamura, Hitomi; Platson, Melisa; Wethington, Michael, Jr.; Williamson, Cathleen; Bauer, Gregory; Enos, Jeremy; Arnold, Galen; Kramer, William; Becker, Peter; Doshi, Abhijit; D’Souza, Cristelle; Cummins, Pat; Laurier, Fabien; Bojesen, Mikkel, 2018, “ArcticDEM”, Harvard Dataverse, V1.<br/>
	- <a href="https://sonny.4lima.de">Sonny's LiDAR Digital Terrain Models of Europe</a> (DTM).<br/>
	- <a href="https://www.usgs.gov/3d-elevation-program">USGS 3D Elevation Program (3DEP)</a> через <a href="https://apps.nationalmap.gov/downloader/">The National Map</a> (США, Аляска) та <a href="https://portal.opentopography.org/raster?opentopoID=OTNED.012021.4269.2">USGS 1 arc-second DEM</a> на <a href="https://opentopography.org/">OpenTopography</a> (Канада, Мексика), зокрема дані від <a href="https://natural-resources.canada.ca/">Natural Resources Canada (NRCan)</a> та <a href="https://www.inegi.org.mx/">INEGI</a>.

</details>


## Необхідні параметри налаштування {#required-setup-parameters}

Щоб відобразити дані **ліній контуру** та **рельєфу (відтінення пагорбів, ухил)** на карті:

1. **Придбання**: [План придбання OsmAnd+, OsmAnd Maps+ або OsmAnd Pro](../plugins/index.md#purchase)
2. [Увімкніть](../plugins/index.md#enable--disable) плагін "Топографія" у розділі "Плагіни" *Головного меню*.
3. [Завантажте](#download-maps): "Лінії контуру", "Відтінення пагорбів", "Ухил" або карти "Рельєф (3D)".
4. **Увімкніть та налаштуйте**: "Лінії контуру", "Відтінення пагорбів" або "Ухил" для перегляду карти.
5. Ви також можете переглянути [навчальне відео на YouTube](https://www.youtube.com/watch?v=z8kp_M3FKoc&feature=emb_logo&ab_channel=BartEisenberg).  

Щоб відобразити [**3D-рельєф**](#3d-relief), вам потрібно придбати план *OsmAnd Pro*, що включає доступ до плагіна "Топографія".


## Завантаження карт {#download-maps}

Щоб почати працювати з функціоналом плагіна, вам потрібно завантажити карти, які вас цікавлять. Деякі карти, наприклад, "Лінії контуру" для гірських регіонів, можуть бути досить великими, перевищуючи 2 ГБ, і можуть не підтримуватися на застарілих пристроях.

Для стабільної роботи та економії ресурсів ви можете завантажити карту не всієї країни, а її окремих регіонів, якщо такі регіони пропонуються в застосунку. Інформація про розмір кожного типу карти вказана під їх назвою.


### Карти 3D-рельєфу {#3d-relief-maps}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,maps_and_resources,regions"/>*

![Завантаження контурних ліній Android](@site/static/img/plugins/contour-lines/downl_pack_andr_5.png)  ![Завантаження контурних ліній Android](@site/static/img/plugins/contour-lines/downl_pack_andr_4.png)

</TabItem>  

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,res_mapsres,res_worldwide"/>*

![Завантаження контурних ліній iOS](@site/static/img/plugins/contour-lines/downl_pack_ios_1.png) ![Завантаження контурних ліній iOS](@site/static/img/plugins/contour-lines/downl_pack_ios_2.png)

</TabItem>

</Tabs>

Вам потрібно завантажити карти **Рельєф (3D)** для відображення "Відтінення пагорбів", "Ухилу" та "3D-рельєфу". Після завантаження карт ви можете відобразити **Лінії контуру** та **Рельєф** за допомогою розділу [Налаштувати карту](../map/configure-map-menu.md) *Головного меню*.

Якщо карта, що відображається на екрані, не завантажена, то в *Меню → Налаштувати карту → розділ Топографія → Рельєф* внизу списку функцій буде відображено розділ *Завантажити карти* із запропонованими додатковими картами.


### Лінії контуру (метри або фути) {#contour-lines-meters-or-feet}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Діалог завантаження контурних ліній Android](@site/static/img/plugins/contour-lines/contour_lines_download_dialogue_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Діалог завантаження контурних ліній iOS](@site/static/img/plugins/contour-lines/ios_cont_lines_meters_feet1.png)

</TabItem>

</Tabs>  

Для [**ліній контуру**](#contour-lines) вам потрібно визначити, в яких [одиницях](../personal/profiles.md#units--formats) (метрах або футах) вони будуть відображатися на карті, і завантажити відповідну версію карти на ваш пристрій.

**Варіанти одиниць не є взаємозамінними**, тому якщо вам потрібно перейти з метрів на фути або навпаки, вам доведеться видалити попередню версію карти ліній контуру, щоб завантажити нову версію.


## Лінії контуру {#contour-lines}

:::tip Придбання
Лінії контуру — це [платна функція](../purchases/index.md).  
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,download_srtm_maps"/>*

![Меню контурних ліній Android](@site/static/img/plugins/contour-lines/topography_plugin_contour_lines_1_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,configure_map,srtm_plugin_name"/> → Лінії контуру*

![Меню контурних ліній iOS](@site/static/img/plugins/contour-lines/topography_plugin_contour_lines_1_ios.webp)

</TabItem>

</Tabs>  

[Лінії контуру](../map/vector-maps.md#-contour-lines) — це графічне представлення висот на карті, доступне у вигляді векторних карт. Вони утворюють лінії, що відповідають точкам з однаковою висотою, які формують контури, що дозволяють визначити, в якому напрямку і наскільки нахилена поверхня.

При використанні [рушія візуалізації карти](../personal/global-settings.md#map-rendering-engine):

- **Версія 2 (OpenGL)**. Лінії контуру підтримуються як у 3D-вигляді, так і в режимі 3D-рельєфу.
- **Версія 1**. Лінії контуру не підтримуються при використанні тайлових карт з Інтернету.

**Налаштування вигляду**:

- *<Translate android="true" ids="download_srtm_maps"/>*. Увімкнути або вимкнути лінії контуру.
- *<Translate android="true" ids="show_from_zoom_level"/>*. Визначте [рівні масштабування](../map/interact-with-map.md#my-position-and-zoom), на яких видно лінії контуру.
- *<Translate android="true" ids="srtm_color_scheme"/>*. Виберіть колір для відображення ліній контуру.
- *<Translate android="true" ids="rendering_attr_contourWidth_name"/>*. Налаштуйте ширину ліній контуру.
- *<Translate android="true" ids="rendering_attr_contourDensity_name"/>*. Виберіть щільність ліній контуру (Низька, Середня, Висока). Вища щільність може вплинути на швидкість завантаження.
- *<Translate android="true" ids="maps_and_resources"/>*. Переглядайте та завантажуйте карти ліній контуру для поточного регіону та прилеглих територій.

**Налаштування підписів**:

- *<Translate android="true" ids="rendering_attr_contourLabelDirection_name"/>*. Виберіть, як орієнтовані числа висот на лініях контуру:
    - *<Translate android="true" ids="rendering_value_upright_name"/>*. Числа повертаються разом із картою, тому завжди залишаються читабельними на екрані.
    - *<Translate android="true" ids="rendering_value_uphill_name"/>*. Верх кожного числа спрямований у бік вищої місцевості, як на паперових топографічних картах. Числа зберігають цей напрямок, коли карта обертається, тому на екрані вони можуть бути догори дриґом.

Короткі штрихи на лініях контуру вказують униз по схилу.


## Рельєф {#terrain}

:::tip Придбання
Рельєф — це [платна функція](../purchases/index.md).  
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,shared_string_terrain"/>*

![Меню рельєфу Android](@site/static/img/plugins/contour-lines/topography_plugin_terrain_menu_1_andr.webp)  ![Меню рельєфу Android](@site/static/img/plugins/contour-lines/topography_plugin_terrain_menu_4_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,configure_map,srtm_plugin_name,shared_string_terrain"/>*

![Меню рельєфу iOS](@site/static/img/plugins/contour-lines/topography_plugin_terrain_menu_1_ios.png)   ![Меню рельєфу iOS](@site/static/img/plugins/contour-lines/topography_plugin_terrain_menu_2_ios_new.png)

</TabItem>

</Tabs>  

Опція **Рельєф** вмикає та дозволяє налаштовувати три функції, такі як *Відтінення пагорбів*, *Ухил* та *Висота*. У iOS меню візуалізації також містить [*Тіні рельєфу*](#terrain-shadows) — режим затінення рельєфу в реальному часі на основі 3D-рельєфу.  
Особливості:  

- Одночасно можна увімкнути лише одну опцію: "Відтінення пагорбів", "Ухил", "Висота" або "Тіні рельєфу" (остання доступна лише в iOS).
- Якщо ви не бачите жодних змін після завантаження та увімкнення відповідної карти, рекомендується перезапустити застосунок.
- На Android екран «Рельєф» також показує рядки [3D-рельєф](#3d-relief) та [3D-будівлі](#3d-buildings), які відкривають їхні налаштування. Ці рядки залишаються видимими, коли перемикач «Рельєф» вимкнено.

Меню **Рельєф** включає вибір [візуалізації](#default-color-scheme) з можливістю її [зміни](#modify-color-scheme) (для [підписників Pro](../../user/purchases/index.md)), можливість змінювати прозорість шару на карті ([видимість](#visibility)) та вибирати [рівень масштабування](#zoom-levels) для його відображення, інформацію про розмір [кешованих даних](#cache-size) та список [карт](../../user/personal/maps-resources.md), необхідних для відображення шару.


## Шари відтінення пагорбів, ухилу та висоти {#hillshade-slope-and-altitude-layers}

| Відтінення пагорбів | Ухил | Висота |
| ------ | ------- | ------- |
| ![Відтінення пагорбів](../../../blog/2023-08-28-terrain/img/hillshade.png) | ![Ухил](../../../blog/2023-08-28-terrain/img/slope.png) | ![Ухил](../../../blog/2023-08-28-terrain/img/slope.png) |

**Відтінення пагорбів** базується на симуляції освітлення поверхні з використанням даних про рельєф. Цей метод передбачає створення тіней та відблисків на основі кута нахилу поверхні відносно джерела світла. В результаті ви бачите на карті природні пагорби, долини та інші деталі рельєфу.  

**Ухил** визначає кут нахилу поверхні на основі даних про висоту точок на карті. Розрахунки кута нахилу виконуються з урахуванням змін висоти та відстаней між точками, і представляють цю зміну як кут нахилу.  

**Висота** представляє висоту точок на карті відносно рівня моря. Це допомагає зрозуміти, як змінюється висота місцевості. Ця функція особливо корисна для таких видів діяльності, як піші прогулянки або катання на гірських велосипедах, де знання висоти може допомогти у плануванні маршрутів та управлінні фізичними навантаженнями. Дані про висоту отримуються з моделей висот і забезпечують чітке уявлення про високі та низькі точки, що полегшує оцінку складності маршруту або визначення вершин і долин на вашому шляху.

Растрові карти **Відтінення пагорбів**, **Ухил** та **Висота** створюються на основі растрових даних рельєфу, таких як цифрові моделі висот (DEM).

**Використання:**

- *Навігація.* Допомагає визначити круті схили, як спуски, так і підйоми, що може бути критично важливим для безпечної навігації.
- *Планування маршрутів.* Допомагає обирати найбільш підходящі маршрути, враховуючи рельєф.
- *Оцінка місцевості.* Зручно для візуалізації ландшафту, особливо якщо ви йдете пішки або їдете на велосипеді.


### Тіні рельєфу (iOS) {#terrain-shadows}

![Тіні рельєфу iOS](@site/static/img/plugins/contour-lines/terrain_shadows_ios.png)

**Тіні рельєфу** забезпечують динамічне затінення в реальному часі на основі 3D-геометрії рельєфу. На відміну від растрових карт відтінення пагорбів, ефект затінення генерується безпосередньо на пристрої з використанням даних рельєфу та автоматично відповідає поточній перспективі карти.

Тіні рельєфу потребують 3D-рельєфу та автоматично вмикають його при виборі. Функція призначена для покращення читабельності рельєфу при низькому впливі на продуктивність.


### Колірна схема за замовчуванням {#default-color-scheme}

| Відтінення пагорбів | Ухил | Висота |
| ------ | ------- | ------- |
|![Відтінення пагорбів](@site/static/img/plugins/contour-lines/color_scheme_hillshade_menu_2.png)|![Ухил](@site/static/img/plugins/contour-lines/color_scheme_slope_menu_2.png)| ![Меню](@site/static/img/plugins/contour-lines/color_scheme_altitude_menu.png) |

- *Відтінення пагорбів* використовує темні відтінки для показу схилів, вершин та низин. Віртуальне Сонце має фіксований азимут (напрямок) 315 градусів.

- *Ухил* використовує колір для візуалізації крутизни місцевості. Ви можете прочитати більше про це [тут](https://en.wikipedia.org/wiki/Grade_(slope)). Кожен колір відповідає куту відхилення від горизонталі. Додаткова колірна схема *Ухилу*, ***Avalanche***, доступна в меню **Змінити**.

- *Висота*. Карта висот забарвлює кожен піксель відповідно до розрахованої висоти карти, використовуючи градієнт із визначеної колірної схеми. Зазвичай схеми висот дуже залежать від місцевості. У гірських районах ви б віддали перевагу розподілу кольорів на ширший діапазон висот, а на рівнинних ділянках ви б обрали колірну схему з невеликим діапазоном між мінімальною/максимальною висотою.


### Змінити колірну схему {#modify-color-scheme}

:::info Функція Pro
*[Змінити колірну схему](../../user/personal/color-palette-schemes.md#terrain)* — це платна функція [**OsmAnd Pro**](../purchases/index.md) <ProFeature />.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Зміна кольорової схеми](@site/static/img/plugins/contour-lines/modify_color_scheme_slope_andr_new.webp)   ![Зміна кольорової схеми](@site/static/img/plugins/contour-lines/modify_color_scheme_2_2_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Зміна кольорової схеми](@site/static/img/plugins/contour-lines/modify_color_scheme_palette_ios.png)   ![Зміна кольорової схеми](@site/static/img/plugins/contour-lines/modify_color_scheme_palette_ios_2.png)

</TabItem>

</Tabs>

Функція *Змінити колірну схему* дозволяє вибрати колірну схему:

- З [попередньо визначеного списку](#default-color-scheme).
- З файлів колірних палітр, які ви створили на своєму комп'ютері. Користувацькі файли можна додати до OsmAnd за допомогою інструменту [імпорту/експорту](../personal/import-export.md).
- З палітр, створених або відредагованих безпосередньо в застосунку.

Користувацькі палітри базуються на колірних шкалах, де кожен колір відповідає конкретному значенню даних рельєфу, такому як *Висота* або *Ухил*. 
Ви можете:

- визначати кроки значень (рівні висот або відсотки ухилу);
- призначати кольори кожному кроку;
- додавати або видаляти кроки для налаштування колірних шкал.

**Примітка:** Відтінення пагорбів використовує фіксований алгоритм затінення і не підтримує користувацькі колірні палітри.

Для розширеного налаштування палітр за допомогою файлів палітр дивіться статтю [Кольорові схеми](../personal/color-palette-schemes.md#palette-modify).

### Видимість {#visibility}

| Видимість 31% | Видимість 74% |
| ------ | ------- |
| ![Видимість ](../../../blog/2023-08-28-terrain/img/31.png) | ![Видимість ](../../../blog/2023-08-28-terrain/img/74.png) |

Функція *Видимість* використовується для регулювання прозорості тіней для Відтінення пагорбів та кольорів, що використовуються для представлення кута в параметрі Ухил. Для [Тіней рельєфу](#terrain-shadows) в iOS видимість контролює силу ефекту затінення рельєфу.

### Рівні масштабування {#zoom-levels}

![Масштаб](../../../blog/2023-08-28-terrain/img/zoom.png)  

Функція *Рівні масштабування* дозволяє встановити мінімальне та максимальне значення рівнів масштабування карти, від 4 до 19, на яких відображатимуться шари карт Відтінення пагорбів або Ухил.

Рівні масштабування недоступні для Тіней рельєфу в iOS, оскільки ця візуалізація рендериться динамічно і не залежить від діапазонів видимості растрового шару.

### Розмір кешу {#cache-size}

**Розмір кешу** — це інформаційний розділ, який показує обсяг пам'ятки на вашому пристрої, що зараз використовується для даних *Рельєфу*. Кожного разу, коли ви переглядаєте інформацію *Відтінення пагорбів* або *Ухил* на карті, всі ці дані тимчасово зберігаються в кеші для швидкого доступу та подальшого використання, уникаючи додаткового навантаження на процесор вашого пристрою.  

**Очищення кешу** іноді необхідне, щоб звільнити місце на пристрої або вирішити потенційні проблеми з продуктивністю. Щоб очистити кеш, потрібно перейти до *Системних налаштувань* пристрою, потім шлях може бути таким: *Програми → OsmAnd → Сховище → Очистити кеш*.

### Рушій візуалізації (Android) {#rendering-engine-android}

**Відтінення пагорбів** та **Ухил** відображаються та налаштовуються в будь-якому вибраному [рушії візуалізації карти](../personal/global-settings.md#map-rendering-engine).

1. Якщо ви використовуєте **Рушій візуалізації карти Версія 1**, вам потрібно використовувати звичайне [завантаження](../start-with/download-maps.md) растрових карт Відтінення пагорбів та Ухил.

2. Якщо ви використовуєте **Рушій візуалізації карти Версія 2 (OpenGL)**:
    - Ви можете продовжувати використовувати звичайний тип завантаження растрових карт Відтінення пагорбів та Ухил. Однак для цього вам потрібно активувати [плагін розробки OsmAnd](../plugins/development.md) та увімкнути налаштування [Використовувати растровий формат SQLite для відтінення пагорбів та ухилу](../plugins/development.md#terrain).

    - Або ви можете використовувати завантаження [Карти рельєфу (3D)](../personal/maps-resources.md#paid-map-content). Це заощаджує місце в пам'яті вашого пристрою, а ефекти Відтінення пагорбів, Ухилу та 3D-рельєфу будуть генеруватися з них за допомогою вашого пристрою.

### Швидкі дії {#quick-actions}

![Запитання та відповіді про рельєф](@site/static/img/plugins/contour-lines/QA_for_terrain.png)

Ви можете використовувати кнопки *Швидка дія* на екрані карті для перемикання видимості шарів [Лінії контуру](#contour-lines), [Рельєф](#terrain) та [Кольорової схеми рельєфу](../../user/personal/color-palette-schemes.md#quick-actions). Залежно від шару, вибраного в меню Налаштувати карту, призначення дії *Рельєф* кнопці відображатиме *Відтінення пагорбів*, *Ухил* або *Висоту*.  

Основні налаштування для *Показати або приховати типи карт* знаходяться в розділі Топографія меню Налаштувати карту. У статті [Швидка дія](../widgets/quick-action.md#configure-map) ви можете знайти список шарів, доступних для відображення. Якщо вам потрібен швидкий доступ до цієї конфігурації карти, використовуйте інструмент *Користувацька кнопка*.

- Перейдіть до [Додати дію](../widgets/quick-action.md#custom-buttons): *Меню → Налаштувати екран → Користувацькі кнопки → Швидка дія → Додати дію → Налаштувати карту*.
- Додайте одну або кілька кнопок QA, щоб змінити видимість певного шару топографії.

## 3D-будівлі {#3d-buildings}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,enable_3d_objects"/>* 

![3D-будівлі](@site/static/img/map/3d_buildings_4_new.webp) ![3D-будівлі](@site/static/img/map/3d_buildings_3_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,configure_map,srtm_plugin_name,enable_3d_objects"/>*

![3D-будівлі](@site/static/img/map/3d_buildings_1_ios_new.png) ![3D-будівлі](@site/static/img/map/3d_buildings_highlight_ios.png)

</TabItem>

</Tabs>

Функція **3D-будівлі** відображає будівлі як об'ємні 3D-моделі замість плоских форм. Будівлі генеруються з даних [OpenStreetMap](https://wiki.openstreetmap.org/wiki/Simple_3D_Buildings), використовуючи інформацію про висоту з тегів, таких як `height` та `building:levels`, коли вони доступні. 

Для складних конструкцій OsmAnd використовує `building:part`, щоб рендерити окремі секції будівлі з різною висотою та формою. 

Якщо [дані OpenStreetMap](https://wiki.openstreetmap.org/wiki/Tag:tunnel%3Dbuilding_passage) включають проходи через будівлі, позначені тегом `tunnel=building_passage`, OsmAnd рендерить видимі отвори в 3D-моделі будівлі, щоб дороги або пішохідні шляхи, що проходять через будівлю, відображалися правильно. 

3D-будівлі можуть включати різні форми дахів на основі [даних OpenStreetMap](https://wiki.openstreetmap.org/wiki/Key:roof:shape). Тег `roof:shape` визначає геометрію даху, а `roof:levels` та `roof:height` надають інформацію про його висоту.

3D-будівлі показуються лише на вищих рівнях масштабування (вигляд міста/вулиці), де окремі будівлі можуть бути відображені. При масштабуванні та панорамуванні карти 3D-будівлі з'являються та зникають з плавною анімацією згасання. Коли POI або вибране місце (наприклад, мітка карти або пункт призначення навігації) знаходиться всередині будівлі, OsmAnd підсвічує відповідну будівлю, щоб полегшити її ідентифікацію на карті.

Використовуйте головний перемикач, щоб увімкнути або вимкнути 3D-рендеринг будівель. Коли увімкнено, налаштування також показує поточний [Рівень деталізації](#performance) (Низький або Високий) під головним перемикачем (*тільки Android*). Щоб переглянути будівлі в 3D, нахиліть карту, поклавши два пальці на екран і провівши вгору. У цьому режимі будівлі можуть частково закривати дороги або мітки карти залежно від налаштування видимості.

На Android ця опція доступна лише коли увімкнено плагін Топографія.  
Перейдіть до: *<Translate android="true" ids="shared_string_menu,plugin_settings,srtm_plugin_name"/>*

Налаштування 3D-будівель поділяються на дві групи, **Зовнішній вигляд** та **Продуктивність**, після яких іде окреме налаштування [**Положення Сонця**](#sun-position) (*лише Android*).

### Зовнішній вигляд {#appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![3D-будівлі](@site/static/img/map/3d_buildings_color.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![3D-будівлі](@site/static/img/map/3d_buildings_color_ios.png)

</TabItem>

</Tabs>

**<Translate android="true" ids="shared_string_appearance"/>** керує тим, як 3D-будівлі виглядають на карті. Він включає два налаштування: Колір та Видимість. 

**<Translate android="true" ids="shared_string_color"/>** дозволяє змінити колір будівлі. Коли ви натискаєте Колір, OsmAnd відкриває окремий екран попереднього перегляду, де ви можете бачити карту під час налаштування. На екрані попереднього перегляду відображається жива карта, тому ви можете одразу побачити, як вибраний колір впливає на будівлі.
- **Стиль карті** — використовує колір будівлі за замовчуванням з поточного вибраного стилю карти.
- **Користувацький** — дозволяє встановити користувацький колір будівлі окремо для режиму День / Ніч.

:::tip Придбання
Налаштування кольору 3D-будівель — це [платна функція](../purchases/index.md).  
:::

Якщо Користувацькі кольори не придбано, ви побачите порожній стан з коротким описом та кнопкою Отримати. Якщо Користувацький доступний, ви можете перемикатися між День і Ніч, вибрати колір з палітри (або відкрити Всі кольори), потім натиснути Застосувати.

**<Translate android="true" ids="gpx_visibility_txt"/>** керує непрозорістю (прозорістю) 3D-будівель. Використовуйте повзунок, щоб встановити видимість у відсотках. Повзунок дозволяє значення від 10% до 100%, за замовчуванням використовується 50%. Нижчі значення роблять будівлі більш прозорими та допомагають дорогам/міткам залишатися читабельними. Вищі значення роблять будівлі більш солідними та візуально домінуючими. Натискання Видимість також відкриває окремий екран попереднього перегляду з повзунком.

На екранах попереднього перегляду (Колір / Видимість) ви можете використовувати Скинути до стандартного з панелі додатка, щоб відновити стандартне значення.

### Продуктивність {#performance}

**<Translate android="true" ids="performance"/>** керує тим, як рендеряться 3D-будівлі. Він включає три налаштування: Рівень деталізації, Відстань перегляду та Тіні.

**<Translate android="true" ids="level_of_details"/>** визначає складність геометрії 3D-будівлі:
- Низький (за замовчуванням) — простіша геометрія.
- Високий — детальніша геометрія. Анімація згасання для 3D-будівель доступна лише з цим налаштуванням.

**<Translate android="true" ids="view_distance"/>** керує тим, наскільки далеко від камери рендеруються 3D-будівлі:
- Близько (за замовчуванням) — рендерить будівлі ближче до вас.
- Далеко — рендерить будівлі з більшої відстані.

**<Translate android="true" ids="cast_shadows"/>** (*лише Android*) керує тінями від сонця на карті:
- Вимкнено (за замовчуванням) — будівлі малюються без тіней.
- Увімкнено — будівлі відкидають тіні на землю та на стіни сусідніх будівель у напрямку, заданому в [<Translate android="true" ids="map_widget_sun_position"/>](#sun-position). Коли ввімкнено [3D-рельєф](#3d-relief), рельєф також відкидає тіні. Темність тіней будівель залежить від [видимості](#appearance) 3D-будівель.

Усі три опції продуктивності використовують двопозиційний перемикач безпосередньо на екрані налаштувань 3D-будівель. Тіні задаються окремо для кожного профілю та доступні лише з рушієм візуалізації [Версія 2 (OpenGL)](#rendering-engine-android).

**Примітка:** Використання *Високої деталізації* та *Далекої відстані перегляду* покращує візуальний вигляд, але може вплинути на продуктивність та збільшити використання батареї.

### Положення Сонця {#sun-position}

<InfoAndroidOnly />

![Сонце](@site/static/img/map/sun_setting.webp) ![Тіні від сонця](@site/static/img/map/sun_shadows.webp)

Налаштування **<Translate android="true" ids="map_widget_sun_position"/>** визначає напрямок світла для тіней будівель і для тіней рельєфу в 3D-рельєфі. Його можна відкрити з екрана 3D-будівель та з екрана 3D-рельєфу. У рядку показано поточний напрямок сонця, а після натискання відкривається панель попереднього перегляду з трьома режимами:

- **<Translate android="true" ids="sun_light_live"/>** — використовує реальне положення сонця над центром карти в поточний момент. Азимут і висота показані для довідки.
- **<Translate android="true" ids="shared_string_date"/>** — використовує реальне положення сонця над центром карти на вибрану вами дату й час. Час задається в часовому поясі вашого пристрою.
- **<Translate android="true" ids="shared_string_manual"/>** — дозволяє задати напрямок світла двома повзунками:
    - *<Translate android="true" ids="shared_string_azimuth"/>* — керує горизонтальним напрямком джерела світла (напрямок компаса сонця).
    - *<Translate android="true" ids="altitude"/>* — керує висотою сонця над горизонтом.

Зміни одразу з'являються на карті. Натисніть Застосувати, щоб підтвердити вибране положення сонця. Скидання до стандартного перемикає на ручний режим з азимутом 315° і висотою 45°.

**Примітка:** Положення Сонця доступне лише з рушієм візуалізації [Версія 2 (OpenGL)](#rendering-engine-android).


## 3D-рельєф {#3d-relief}

:::info Функція Pro
3D-рельєф — це платна функція [**OsmAnd Pro**](../purchases/index.md) <ProFeature />.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,relief_3d"/>*

![3D-рельєф](@site/static/img/map/configure_map_topography_andr_new.webp) ![3D-рельєф](@site/static/img/plugins/contour-lines/3drelief_screen_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,configure_map,srtm_plugin_name,shared_string_terrain,shared_string_relief_3d"/>*

![3D-рельєф](@site/static/img/plugins/contour-lines/3drelief_switch_ios.png)

</TabItem>

</Tabs>  

Функція 3D-рельєф створює рельєфний рельєф і забезпечує тривимірне представлення ландшафту. 3D-рельєф працює офлайн і може використовуватися з [векторними картами OsmAnd](../map/vector-maps.md) або будь-якими [растровими картами](../map/raster-maps.md#layers) як [Джерело карти](../map/raster-maps.md#main) або як [Підкладка/Накладка](../map/raster-maps.md#overlay).

На Android 3D-рельєф має власний екран налаштувань з головним перемикачем, [<Translate android="true" ids="vertical_exaggeration"/>](#vertical-exaggeration), [<Translate android="true" ids="terrain_shadows"/>](#terrain-shadows-android) та [<Translate android="true" ids="map_widget_sun_position"/>](#sun-position). Пункт 3D-рельєф у меню «Налаштувати карту» показує, чи ввімкнено 3D-рельєф, і поточну інтенсивність тіней рельєфу. Також 3D-рельєф можна відкрити з екрана «Рельєф».

***Як відобразити 3D-рельєф на карті.***

- Придбайте підписку **OsmAnd Pro** для [iOS](../purchases/ios.md#pro-features) or [Android](../purchases/android.md#pro-features).

- Перейдіть до [*<Translate Android="true" ids="shared_string_menu,configure_map"/>*](../map/configure-map-menu.md):
    - **Android**: прокрутіть до розділу *<Translate android="true" ids="srtm_plugin_name"/> → <Translate android="true" ids="relief_3d"/>*.
    - **iOS**: прокрутіть до розділу *<Translate ios="true" ids="srtm_plugin_name"/> → <Translate ios="true" ids="shared_string_terrain,shared_string_relief_3d"/>*.

- Завантажте [Карту рельєфу (3D)](#3d-relief-maps) регіонів, якщо необхідно.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

| Шар векторної карти | Шар растрової карти |
| ------ | ------- |
| ![3D-рельєф](@site/static/img/plugins/contour-lines/3drelief_button_android_1.png) | ![3D-рельєф](@site/static/img/plugins/contour-lines/3drelief_button_android_2.png) |

</TabItem>  

<TabItem value="ios" label="iOS">

| Шар векторної карти | Шар растрової карти |
| ------ | ------- |
| ![3D-рельєф](@site/static/img/plugins/contour-lines/3drelief_button_ios_1.png)  | ![3D-рельєф](@site/static/img/plugins/contour-lines/3drelief_button_ios_2.png) |

</TabItem>

</Tabs>

### Вертикальне перебільшення {#vertical-exaggeration}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,relief_3d"/> → Vertical exaggeration*

![Вертикальне перебільшення Android](@site/static/img/plugins/contour-lines/vertical_exag_and.png)

</TabItem>  

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,configure_map,srtm_plugin_name,shared_string_terrain,shared_string_relief_3d"/> → Vertical exaggeration*

![Вертикальне перебільшення iOS](@site/static/img/plugins/contour-lines/vertical_exag.png)

</TabItem>

</Tabs>

*Вертикальне перебільшення* — це спеціальний коефіцієнт для *3D-рельєфу*. Ви можете змінити масштаб (*Вертикальне перебільшення*) від x1 до x3. Ця функція дозволяє переглядати більш плавні контури рельєфу з підвищеною деталізацією.

### Тіні рельєфу (Android) {#terrain-shadows-android}

Перейдіть до: *<Translate android="true" ids="shared_string_menu,configure_map,srtm_plugin_name,relief_3d,terrain_shadows"/>*

![Тіні рельєфу Android](@site/static/img/plugins/contour-lines/terrain_shadows_andr.webp)

**<Translate android="true" ids="terrain_shadows"/>** затінюють 3D-рельєф у реальному часі на основі геометрії рельєфу та [положення Сонця](#sun-position). Вони малюються щоразу, коли ввімкнено 3D-рельєф.

Натисніть *Тіні рельєфу*, щоб відкрити панель попереднього перегляду, встановіть інтенсивність від 10% до 100% (за замовчуванням 40%) і натисніть Застосувати. Інтенсивність задається окремо для кожного профілю.

**Примітка:** Поки в Рельєфі показано Відтінення пагорбів, тіні рельєфу вимкнені, бо Відтінення пагорбів уже затінює рельєф.


### Відтінення пагорбів та 3D-рельєф {#hillshade-and-3d-relief}

| Відтінення пагорбів | 3D-рельєф |
|--------|---------|
| ![Шари рельєфу](@site/static/img/plugins/online-maps/hillshade_3d_relief_1.png) | ![Шари рельєфу](@site/static/img/plugins/online-maps/hillshade_3d_relief_2.png) |

**Відтінення пагорбів** — це тип карти, що відображає рельєф за допомогою тіней, створюючи візуальне представлення нахилу та форми земної поверхні.  
**3D-рельєф** — це функція, яка додає тривимірні ефекти до карті.  

Якщо ви **вимкнете** *Відтінення пагорбів* і **увімкнете** *3D-рельєф*, тіні рельєфу все одно будуть видимі, оскільки *Відтінення пагорбів* та *3D-рельєф* — це два різні способи візуалізації карти. *Відтінення пагорбів* створює тіні на основі рельєфу та додає їх до карти, тоді як *3D-рельєф* моделює 3D-елементи, щоб показати глибину та форму рельєфу, а тіні є частиною візуалізації. Ці функції можуть працювати паралельно, і вимкнення *Відтінення пагорбів* не впливає на відображення 3D-ефектів. На Android ці тіні рельєфу — це [тіні рельєфу](#terrain-shadows-android), і вони вимкнені, поки в Рельєфі показано Відтінення пагорбів.  

Коли **Відтінення пагорбів** **увімкнено**, зображення з тінями рельєфу виглядає детальнішим, темнішим і більш ступінчастим, ніж зображення *3D-рельєфу*. Пояснення полягає в тому, що *Відтінення пагорбів* підкреслює градієнти та контрасти рельєфу, створюючи чіткіше та детальніше зображення. Функція *3D-рельєф* надає карті більш плавний та згладжений вигляд, пом'якшуючи рельєф і потенційно зменшуючи видимість деяких дрібніших деталей.


## Поєднання типів шарів {#combine-layer-types}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Контурні лінії разом з відтіненням пагорбів](@site/static/img/plugins/contour-lines/4_hillshade_n_contour.png) ![Контурні лінії разом з ухилом](@site/static/img/plugins/contour-lines/5_slope_n_contour.png)

</TabItem>  

<TabItem value="ios" label="iOS">

![Контурні лінії разом із відтіненням пагорбів в iOS](@site/static/img/plugins/contour-lines/ios_hillshade_n_cont_lines1.png) ![Контурні лінії разом з ухилом в iOS](@site/static/img/plugins/contour-lines/ios_slope_n_cont_lines1.png)

</TabItem>

</Tabs>

OsmAnd дозволяє поєднувати кілька типів шарів карти для більш наочної візуалізації.

- Поєднання **Ліній контуру** та **Відтінення пагорбів** оптимальне для візуальної та числової оцінки крутизни гірських схилів.
- Поєднання **Ліній контуру** та шарів **Ухил** найкраще підходить для оцінки крутизни схилів та пошуку точок з однаковою висотою.
- Поєднання шарів **3D-рельєф** та **Відтінення пагорбів** дозволяє отримати більш реалістичне та наочне представлення рельєфу, рельєфу та деталей ландшафту. Це поєднання особливо підходить для гірської та горбистої місцевості.


## Пов'язані статті {#related-articles}

- [Взаємодія з картою](../../user/map/interact-with-map.md)
- [Глобальні налаштування](../../user/personal/global-settings.md)
- [Векторні карти (стилі карт)](../../user/map/vector-maps.md)

### Поширені проблеми та рішення {#common-issues-and-solutions}

<!-- Troubleshooting Steps-->

1. Як відновити покупку плагіна Топографія (раніше Лінії контуру). [(перевірити)](../troubleshooting/purchases_payments.md#how-to-restore-the-topography-formerly-contour-lines-plugin-purchase).
2. Лінії контуру, дані висоти або 3D-рельєф не відображаються. [(перевірити)](../troubleshooting/maps-data#contour-lines-elevation-data-or-3d-relief-are-not-displayed)
3. Карта автоматично перемикається в 3D-режим під час навігації:  
    - Переконайтеся, що кнопка **3D-режим** вимкнена в **Меню → Налаштувати екран → Кнопки → Кнопки за замовчуванням**.  
    - Перевірте, чи ввімкнено будь-які функції Рельєфу в **Меню → Налаштувати карту → Топографія**, які можуть викликати 3D-ефект.