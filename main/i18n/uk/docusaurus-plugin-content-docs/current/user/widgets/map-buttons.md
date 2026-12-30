---
source-hash: 5f49e7f4a7acdca8244f455851cf4e9787583b3fe4709b42885e86c6dbc08dc3
sidebar_position: 2
title:  Кнопки на мапі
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

Кнопки на мапі, зокрема *Масштаб*, *Пошук*, *Навігація*, *Компас*, *Моє місцезнаходження*, *3D-режим* та *Меню*, є основними елементами керування для взаємодії з мапою. Кожна кнопка пропонує певні функції для покращення вашого досвіду навігації та роботи з мапою.


## Моє місцезнаходження та Масштаб {#my-position-and-zoom}

![Меню налаштування екрана](@site/static/img/widgets/location_zoom_buttons.png)

Використовуйте ці кнопки, щоб керувати відображенням мапи на екрані вашого пристрою:

- **Моє місцезнаходження**. Показує, чи синхронізовано центр мапи з поточним географічним розташуванням вашого пристрою.
- **Масштаб**. Дозволяє регулювати рівень масштабування мапи, щоб відобразити більше або менше деталей.
Якщо ви хочете отримати більше інформації про використання цих кнопок, ви можете переглянути статтю [Взаємодія з мапою](../map/interact-with-map.md#my-position-and-zoom).


## Навігація {#navigation}

![Кнопка Маршрут дозволяє](@site/static/img/widgets/directions_button_allows.png)

Кнопка **Навігація** є важливою для планування маршруту та навігації:

- [Побудувати маршрут](../navigation/index.md). Використовуйте цю кнопку для створення маршруту.
- [Почати навігацію](../navigation/index.md). Запустіть покрокову навігацію.
- У режимі навігації кнопка *Маршрут* за замовчуванням невидима, але з'являється після короткого дотику до мапи.

Індикативні стани кнопки *Маршрут*:

- *Сіра іконка за замовчуванням* вказує на те, що маршрут ще не створено. Натискання на цю іконку відкриває функцію [налаштування маршруту](../navigation/setup/route-navigation.md).
- *Синя іконка за замовчуванням* вказує на те, що маршрут побудовано, але навігація ще не розпочалася. Натискання на цю іконку відкриває функцію [налаштування маршруту](../navigation/setup/route-navigation.md#start--stop-navigation).
- *Синя іконка зі стрілкою* вказує на те, що навігація активна. Натискання на цю іконку відкриває [деталі поточного маршруту](../navigation/setup/route-details.md).


## Налаштувати мапу {#configure-map}

![Налаштувати мапу](@site/static/img/widgets/configure_map.png)

Кнопка **Налаштувати мапу** надає доступ до [меню Налаштувати мапу](../map/configure-map-menu.md). Іконка також відображає [поточний профіль застосунку](../personal/profiles.md), що дозволяє ідентифікувати та перемикатися між різними профілями.


## Головне меню {#main-menu}

![Кнопка Головне меню](@site/static/img/widgets/main_menu_button.png)

Кнопка [**Головне меню**](../start-with/main-menu.md) відкриває загальне меню, надаючи доступ до [всіх функцій застосунку](../start-with/main-menu.md). У режимі навігації ця кнопка за замовчуванням прихована і стає видимою після короткого дотику до мапи.


## Пошук {#search}

![Кнопка Пошук](@site/static/img/widgets/search_button.png)

Кнопка Пошук надає швидкий доступ до [можливостей пошуку](../search/index.md), дозволяючи знаходити місця, точки інтересу та іншу інформацію безпосередньо з мапи.


## Компас {#compass}

Кнопка Компас вказує на орієнтацію мапи на екрані вашого пристрою. Для отримання додаткової інформації зверніться до статті [Взаємодія з мапою](../map/interact-with-map.md#map-orientation-modes).


### Режими орієнтації мапи {#map-orientation-modes}

- ![Компас](@site/static/img/widgets/map_butt_manually_ios.png)  
**Обертання вручну**. У цьому режимі ви можете вручну обертати мапу [жестом двома пальцями (дотик двома пальцями та обертання)](../map/interact-with-map.md#gestures) відповідно до ваших уподобань. Орієнтація мапи не залежить від напрямку руху або компаса пристрою, а визначається вами. Режим ручного обертання встановлено за замовчуванням.

- ![Компас](@site/static/img/widgets/map_butt_movem_dir_ios.png)  
**Напрямок руху**. У цьому режимі мапа орієнтується відповідно до напрямку вашого руху, відомого з даних GPS. Наприклад, якщо ви повертаєте праворуч, мапа також обертається так, що права сторона екрана відповідає напрямку руху. Для отримання детальної інформації перейдіть до розділу [Обертання мапи за напрямком руху](../map/interact-with-map.md#rotate-map-by-bearing).

- ![Компас](@site/static/img/widgets/map_butt_compas_dir_ios.png)  
**Напрямок за компасом**. Іконка на кнопці вказує на фактичну Північ, і мапа рухається відповідно до орієнтації компаса вашого пристрою. Таким чином, північ на мапі відповідає реальній півночі, і ви можете бачити орієнтацію мапи відносно навколишньої місцевості. Ваш пристрій повинен знаходитися в максимально горизонтальному положенні. Якщо у вашому пристрої немає датчика компаса, орієнтація мапи залишається незмінною.

- ![Компас](@site/static/img/widgets/map_butt_north_up_ios.png)  
**Північ вгорі**. У цьому режимі мапа фіксується (жорстко блокується) у напрямку на Північ, що відповідає верхньому краю вашого пристрою. Незалежно від напрямку руху пристрою, мапа залишається статичною, і ви можете бачити своє положення відносно оточення. Мапа не має автоматичного або ручного обертання.

### Поведінка при натисканні на Компас {#compass-tapping-behavior}

Кнопка компаса надає кілька дій для керування орієнтацією мапи:

- **Один дотик**. *Один дотик* до [кнопки Компас](../widgets/map-buttons.md#compass) (розташованої у верхньому лівому куті екрана, коли вона [видима](../widgets/map-buttons.md#display-options)) миттєво переорієнтовує орієнтацію мапи *на Північ* у всіх режимах орієнтації мапи. Навіть якщо мапа знаходиться в режимі *Напрямок за компасом*, вона все одно на мить обертається, а потім повертається до динамічної орієнтації цього режиму.

- **Подвійний дотик**. Щоб швидко перемикатися між режимами орієнтації мапи, наприклад, орієнтуватися за напрямком GPS або обертатися разом з пристроєм, *двічі торкніться* [кнопки Компас](../widgets/map-buttons.md#compass) (коли вона [видима](../widgets/map-buttons.md#display-options)).

- **Довгий дотик**. *Довгим дотиком* до [кнопки Компас](../widgets/map-buttons.md#compass) (коли вона [видима](../widgets/map-buttons.md#display-options)) ви можете відкрити список усіх режимів орієнтації мапи та вибрати потрібний. Цей список також можна відкрити в [Налаштуваннях профілю](../personal/profiles.md#appearance).


### Параметри відображення {#display-options}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_buttons,default_buttons,map_widget_compass"/>*

![Віджет Компас](@site/static/img/widgets/map_butt_compass_widg_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons,map_widget_compass"/>*

![Віджет Компас](@site/static/img/widgets/map_butt_compass_widg_ios.png)

</TabItem>

</Tabs>

Іконка компаса на кнопці завжди вказує на Північ. Ви можете вибрати, як кнопка компаса буде відображатися на екрані.

- **Завжди видима**. Кнопка не зникає з екрана.
- **Завжди прихована**. У цьому випадку ви не зможете швидко змінити орієнтацію мапи, але кнопка не займатиме місце на екрані.
- **Видима, якщо мапа повернута**. Кнопка невидима, поки компас вказує на Північ у верхній частині екрана вашого пристрою.  


## 3D-режим {#3d-mode}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_buttons,default_buttons,map_3d_mode_action"/>*  

![3D-режим](@site/static/img/widgets/map_butt_3D_mode_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_buttons,default_buttons,map_3d_mode_action"/>*  

![3D-режим](@site/static/img/widgets/map_butt_3D_mode_ios.png)

</TabItem>

</Tabs>  

- *<Translate android="true" ids="shared_string_hidden"/>*. Якщо для кнопки вибрано цей режим, для зміни вигляду мапи потрібно використовувати жест. Торкніться мапи двома пальцями та рухайте ними вгору та вниз, щоб налаштувати нахил мапи.  
- *<Translate android="true" ids="shared_string_visible"/>*. Кнопка завжди відображається на екрані мапи.
- *<Translate android="true" ids="visible_in_3d_mode"/>*. Кнопка відображається на екрані мапи, коли ви змінюєте вигляд мапи за допомогою жесту [*двома пальцями та рухом*](../map/interact-with-map.md#gestures).  

### Додаткові налаштування {#additional-settings}

1. **Відображення кнопки**. (*Для Android*) Налаштування для кнопки *3D-режим* з'являється у списку Налаштування екрана, лише якщо вибрано рушій рендерингу мапи [Версія 2 (OpenGL)](../personal/global-settings.md#map-rendering-engine).

2. **Зберігає кут**. Після переходу в 3D-режим і зміни кута вручну за допомогою жесту, кут зберігається і використовується при наступній активації 3D-режиму. Ця опція зберігається лише для профілю, вибраного на той момент.

3. **Переміщення**. Ви можете розмістити кнопку в будь-якому місці на екрані вашого пристрою. Для цього утримуйте кнопку і, не відриваючи пальця, перетягніть її в потрібне місце.

4. **Позиція кнопки**. Положення кнопки на мапі на екрані застосунку зберігається окремо для кожного профілю.

5. **Рекомендація**. Рекомендується завантажити та увімкнути [мапу з тінями рельєфу](../plugins/topography.md#hillshade-slope-and-altitude-layers) для вибраного регіону.


## Користувацькі кнопки {#custom-buttons}

[Віджет Швидка дія](./quick-action.md) — це кнопка, що налаштовується, якій можна призначити різні типи дій. Також можна мати кілька [Користувацьких кнопок](./quick-action.md#custom-buttons).


## Зовнішній вигляд кнопок мапи {#map-button-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

| Кнопки за замовчуванням | Користувацькі кнопки |
| :--- | :--- |
| ![Зовнішній вигляд кнопок мапи](@site/static/img/widgets/map_butt_appearance_default_andr.png) | ![Зовнішній вигляд кнопок мапи](@site/static/img/widgets/map_butt_appearance_custom_andr.png) |

**Перейти до** (для Користувацьких кнопок): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,quick_action_item"/>* → меню з трьома крапками → *<Translate android="true" ids="shared_string_appearance"/>*  
**Перейти до** (для всіх Кнопок за замовчуванням): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → меню з трьома крапками → *<Translate android="true" ids="shared_string_appearance"/>*  
**Перейти до** (для конкретної Кнопки за замовчуванням): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → виберіть кнопку → *<Translate android="true" ids="shared_string_appearance"/>*  

</TabItem>

<TabItem value="ios" label="iOS">  

| Кнопки за замовчуванням | Користувацькі кнопки |
| :--- | :--- |
| ![Зовнішній вигляд кнопок мапи](@site/static/img/widgets/map_butt_appearance_default_ios.png) | ![Зовнішній вигляд кнопок мапи](@site/static/img/widgets/map_butt_appearance_custom_ios.png) |

**Перейти до** (для Користувацьких кнопок): *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,shared_string_quick_actions"/>* → меню з трьома крапками → *<Translate ios="true" ids="shared_string_appearance"/>*
**Перейти до** (для конкретної Кнопки за замовчуванням): *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → виберіть кнопку → *<Translate ios="true" ids="shared_string_appearance"/>*

</TabItem>

</Tabs>

Налаштування зовнішнього вигляду кнопок дозволяє регулювати розмір, форму, іконку та прозорість фону як для [Швидкої дії (Користувацькі кнопки)](../widgets/quick-action.md#button-appearance), так і для [Кнопок за замовчуванням](../widgets/configure-screen.md#button-appearance). На Android налаштування зовнішнього вигляду можна застосовувати до всіх Кнопок за замовчуванням або до конкретної Кнопки за замовчуванням, тоді як на iOS вони доступні лише для конкретних Кнопок за замовчуванням.

Іконки кнопок можна встановити на:
- **Динамічна** – іконка змінюється залежно від поточної дії або стану.
- **Користувацька** – виберіть іконку з ваших доданих дій.
- **Специфічна** – виберіть фіксовану іконку, яка завжди відображатиметься.

Екран Зовнішнього вигляду включає попередній перегляд, що дозволяє побачити, як виглядатимуть ваші зміни на мапі перед виходом з налаштувань.


## Пов'язані статті {#related-articles}

- [Налаштувати екран](./configure-screen.md)
- [Інформаційні віджети](./info-widgets.md)
- [Навігаційні віджети](./nav-widgets.md)
- [Радіус-лінійка та Лінійка](./radius-ruler.md)
- [Віджети маркерів](./markers.md)
- [Швидка дія](./quick-action.md)