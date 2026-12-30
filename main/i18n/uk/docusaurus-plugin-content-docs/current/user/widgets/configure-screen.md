---
source-hash: 2df0aa40fa745d7bea67d053fadad8f1edc6460aba5fef619aa49fec471a010e
sidebar_position: 1
title:  Налаштувати екран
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

Меню **Налаштувати екран** в OsmAnd дозволяє налаштувати інтерфейс мапи, додаючи та впорядковуючи віджети, кнопки та швидкі дії на кількох панелях.

Ви можете:

- Додавати [інформаційні](../widgets/info-widgets.md), [навігаційні](../widgets/nav-widgets.md) та [пов'язані з маркерами](../widgets/markers.md) віджети.
- Додавати або редагувати [Швидкі дії](../widgets/quick-action.md), [Користувацькі кнопки](../widgets/quick-action.md#custom-buttons) та [Кнопки за замовчуванням](../widgets/map-buttons.md).
- Організовувати віджети на панелях (верхній, нижній, лівій, правій, центральній).
- Створювати кілька **сторінок** на бічних панелях, обирати розмір віджетів.
- Обирати висоту рядка та вмикати/вимикати іконки віджетів.
- Налаштовувати [вигляд панелі віджетів](#widget-panel-appearance).

Усі віджети [залежать від профілю](../personal/profiles.md) — кожен профіль має власний макет, порядок, видимість і налаштування.


<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*  

![Меню «Налаштувати екран»](@site/static/img/widgets/configure_screen_overview.webp)  ![Меню «Налаштувати екран»](@site/static/img/widgets/configure_screen_overview_2.webp)  

</TabItem>

<TabItem value="ios" label="iOS">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*  

![Меню «Налаштувати екран»](@site/static/img/widgets/configure_screen_overview_ios.webp)  

</TabItem>

</Tabs>


## Панелі віджетів {#widget-panels}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_widgets"/>*  

![Налаштувати екран](@site/static/img/widgets/configure_screen_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_widgets"/>*  

![Налаштувати екран](@site/static/img/widgets/configure_screen_ios.png)

</TabItem>

</Tabs>

OsmAnd дозволяє організувати інтерфейс мапи за допомогою настроюваних панелей віджетів.  
Ви можете додавати, змінювати порядок, групувати та видаляти віджети на наступних панелях:

- **Верхня панель**
- **Нижня панель**
- **Ліва панель**
- **Права панель**

Кожна панель підтримує різну поведінку макета:

- **Верхня та нижня панелі** відображають віджети в рядках. Ви можете розмістити один або два віджети в рядку та додати кілька рядків за потреби.
- **Ліва та права панелі** підтримують кілька сторінок. Ви можете групувати віджети на окремі сторінки та перемикатися між ними.


### Каталог віджетів {#widgets-catalog}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Меню «Налаштувати екран»](@site/static/img/widgets/configure_screen_widgets_panels_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Меню «Налаштувати екран»](@site/static/img/widgets/configure_screen_widgets_panels_ios.png)

</TabItem>

</Tabs>

***Навігаційні віджети:***  

- [Азимут](../widgets/nav-widgets.md#bearing-widget).  
    Цей набір показує абсолютний або відносний азимут до цілі в кутових одиницях.  
    Включено 3 віджети: *Відносний азимут*, *Магнітний азимут*, *Справжній азимут*.

- [Профіль висот](../widgets/nav-widgets#elevation-widget) (*Лише верхня/нижня панель*, *Лише Android*).  
    Відображає висоту та нахил маршруту.

- [Смуги руху](../widgets/nav-widgets#lanes) (*Лише верхня/нижня панель*).  
    Візуальне ведення по смугах.

- [Панель маркерів мапи](../widgets/markers.md#configure-marker-widgets) (*Лише верхня/нижня панель*).  
    Показує відстань/напрямок до збережених маркерів.  
    Налаштовується для 1 або 2 маркерів.

- [Точка навігації](../widgets/nav-widgets.md#navigation-points).  
    Набір показує відстань, що залишилася до пункту призначення, проміжної точки, час прибуття до проміжної точки або час у дорозі для розрахованого маршруту.  
    Включено 4 віджети: [Відстань до пункту призначення](../widgets/nav-widgets.md#distance-to-destination), [Відстань до проміжної точки](../widgets/nav-widgets.md#distance-to-intermediate), [Час до проміжної точки](../widgets/nav-widgets.md#time-to-intermediate), [Час до пункту призначення](../widgets/nav-widgets.md#time-to-destination).

- [Маневри на маршруті](../widgets/nav-widgets.md#next-turn) (*Лише ліва/права панель*).  
    Цей набір активується під час навігації та показує відстань і стрілку до наступного маневру.  
    Включено 3 віджети: *Наступний поворот*, *Наступний поворот (малий)*, *Другий наступний поворот*.

- [Обмеження швидкості](../widgets/nav-widgets.md#speed-limit).  
    Відображає поточне обмеження швидкості на дорозі.

- [Спідометр](../widgets/info-widgets.md#speedometer).  
    Показує поточну швидкість на основі даних GPS та обмежену швидкість на основі [даних OpenStreetMap](https://wiki.openstreetmap.org/wiki/Key:maxspeed).

- [Назва вулиці](../widgets/nav-widgets#street-name) (*Лише верхня/нижня панель*).  
    Відображає поточну або наступну вулицю.

<br/>

***Інформаційні віджети:***

- [Висота](../widgets/info-widgets.md#altitude-widgets).  
    Набір відображає висоту над рівнем моря для поточного місцезнаходження або для поточного центру мапи.  
    Включено 2 віджети: *Висота: поточне місцезнаходження*, *Висота: центр мапи*.

- [Середня швидкість](../widgets/info-widgets.md#average-speed).  
    Показує середню швидкість поточної поїздки.

- [Рівень заряду батареї](../widgets/info-widgets.md#battery-level).  
    Відображає рівень заряду батареї пристрою.

- [Віджети координат](../widgets/info-widgets#coordinates-widget) (*Лише верхня/нижня панель*).  
    Цей набір відображає географічні координати поточного місцезнаходження.  
    Включено 2 віджети: *Координати: центр мапи*, *Координати: поточне місцезнаходження*.

- [Поточна швидкість](../widgets/info-widgets.md#current-speed).  
    Відображає швидкість з датчика GPS.

- [Поточний час](../widgets/info-widgets.md#current-time).  
    Відображає поточний системний час.

- [Аеродинамічна якість](../widgets/info-widgets.md#glide-ratio).  
    Віджети показують аеродинамічну якість до цілі та середню аеродинамічну якість для поточного польоту.  
    Включено 2 віджети: *Аеродинамічна якість до цілі*, *Середня аеродинамічна якість*.

- [Інформація GPS](../widgets/info-widgets.md#gps-info) (*Лише Android*).  
    Показує кількість виявлених супутників.

- [Маркери мапи](../widgets/markers.md).  
    Набір показує відстань або орієнтований час прибуття (ETA) для перших двох маркерів у [списку](https://osmand.net/docs/user/personal/markers#itinerary-list).  
    Включено 2 віджети: *Перший маркер*, *Другий маркер*.

- [Радіусна лінійка](../widgets/info-widgets.md#radius-ruler).  
    Показує відстань між вашим місцезнаходженням і точкою на мапі, обведеною [інструментом Радіусна лінійка](../widgets/radius-ruler.md).

- [Схід, захід сонця](../widgets/info-widgets.md#sun-position).  
    Показує час наступного сходу або заходу сонця для центру мапи.  
    Включено 2 віджети: *Схід сонця*, *Захід сонця*.

<br/>

***Віджети плагінів:***  

- [Аудіо/відео нотатки](../widgets/info-widgets.md#audiovideo-notes-widget).  
    Швидкий доступ до запису медіа.  
    Включено 4 віджети: *За запитом*, *Записати аудіо*, *Записати відео*, *Зробити фото*.

- [Віджети розробника](../widgets/info-widgets.md#developer-widgets).  
    Відображає додаткову інформацію.  
    Включено 5 віджетів: *FPS рендерингу мапи*, *Нахил камери*, *Висота камери*, *Рівень масштабування*, *Відстань від камери до цілі*, *Доступна оперативна пам'ять*.  

- [Віджети зовнішніх датчиків](../widgets/info-widgets.md#external-sensors-widgets).  
    Набір допомагає відстежувати дані з датчиків BLE/ANT+ в реальному часі.  
    Включено 6 віджетів: *Пульс*, *Потужність велосипеда* (*Лише Android*), *Каденс велосипеда*, *Швидкість велосипеда*, *Відстань велосипеда*, *Температура*.

- [Mapillary](../widgets/info-widgets.md#mapillary-widget).  
    Відкриває додаток Mapillary для перегляду зображень на рівні вулиць.

- [Статус OsmAnd Tracker](../widgets/info-widgets.md#tracker-widget).  
    Швидкий доступ до [додатку OsmAnd Tracker](https://play.google.com/store/apps/details?id=net.osmand.telegram).

- [Віджет паркування](../widgets/info-widgets.md#parking-widget).  
    Відстань від центру екрана до збереженого місця паркування.

- [Запис треку](../widgets/info-widgets.md#trip-recording-widgets).  
    Запускає та зупиняє запис треку, а також відображає дані запису треку.  
    Включено 4 віджети: *Відстань*, *Тривалість*, *Підйом*, *Спуск*.

- [Погода](../widgets/info-widgets.md#weather-widgets).  
    Відображає детальну інформацію про погоду.  
    Включено 5 віджетів: *Температура*, *Атмосферний тиск*, *Вітер*, *Хмарність*, *Опади*.

:::note Віджети, що залежать від панелі

- Доступні лише на **верхній та нижній панелях** і повинні розміщуватися в окремих рядках: *Віджети координат, Віджет профілю висот, Віджет смуг руху, Панель маркерів мапи, Віджет назви вулиці*.
- Доступні лише на **лівій та правій панелях**: *Маневри на маршруті*.

:::


### Рядки {#rows}


<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Меню «Налаштувати екран»](@site/static/img/widgets/configure_screen_widgets_rows_1_andr.png)  ![Меню «Налаштувати екран»](@site/static/img/widgets/configure_screen_widgets_rows_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Меню «Налаштувати екран»](@site/static/img/widgets/configure_screen_widgets_rows_1_ios.png)  ![Меню «Налаштувати екран»](@site/static/img/widgets/configure_screen_widgets_rows_ios.png) 

</TabItem>

</Tabs>

Функція **Режим рядків** дозволяє додавати стільки рядків, скільки потрібно, до верхньої та нижньої панелей. Ви можете відображати кілька віджетів у рядку, збільшуючи кількість видимої інформації.

***Як налаштувати рядки:***

- **Додати віджети**: Натисніть кнопку *Плюс* (Android) або *Додати віджет* (iOS), а потім виберіть зі списку доступних віджетів.
- **Змінити порядок віджетів**: Натисніть кнопку *Олівець* (Android) або *Редагувати* (iOS), щоб змінити порядок віджетів.
- **Додати рядки**: Натисніть кнопку *Додати рядок*, щоб створити нові рядки для ваших віджетів.
- **Перемістити віджети**: Перетягуйте віджети між різними рядками.
- **Доступ до налаштувань віджета**: Натисніть іконку *"i"* (Android) або стрілку *">"* (iOS), щоб відкрити налаштування віджета.
- **Зберегти зміни**: Натисніть *Застосувати* (Android) або *Готово* (iOS), щоб зберегти макет.


#### Типи та обмеження віджетів {#widget-types-and-restrictions}

Цей режим дозволяє додавати **більше одного віджета в один рядок** на верхній та нижній панелях, щоб відображати стільки інформації, скільки потрібно.  

- **Складні віджети**. В один рядок можна додати лише один складний віджет. До них належать:
    - [Панель маркерів мапи (*Лише Android*)](../widgets/markers.md#configure-marker-widgets)
    - [Назва вулиці](../widgets/nav-widgets#street-name)
    - [Віджети координат](../widgets/info-widgets#coordinates-widget)
    - [Смуги руху](../widgets/nav-widgets#lanes)
    - [Профіль висот (*Лише Android*)](../widgets/nav-widgets#elevation-widget)
    - [Маневри на маршруті](../widgets/nav-widgets.md#next-turn)

- **Прості віджети**. В один рядок можна додати кілька простих віджетів. Ці віджети можуть відображати *Назву*, *Одиниці вимірювання*, *Значення* та *Іконку*. 

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Рядок віджетів Android](@site/static/img/widgets/simple_widgets_andr.png) 

</TabItem>

<TabItem value="ios" label="iOS">  

![Рядок віджетів iOS](@site/static/img/widgets/simple_widgets_ios.png) 

</TabItem>

</Tabs>


### Сторінки {#pages}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate android="true" ids="map_widget_left"/> → Редагувати → Додати сторінку*  

![Сторінка віджетів](@site/static/img/widgets/widget_page_1_andr.png) ![Сторінка віджетів](@site/static/img/widgets/widget_page_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate ios="true" ids="map_widget_left"/> → Редагувати → Додати сторінку*

![Сторінка віджетів](@site/static/img/widgets/widget_page_1_ios.png) ![Сторінка віджетів](@site/static/img/widgets/widget_page_2_ios.png)  

</TabItem>

</Tabs>

Віджети на правій та лівій панелях можна групувати в **Сторінки**. Функція **Режим сторінок** дозволяє додати 5 сторінок до лівої та правої панелей.

***Як налаштувати сторінки:***

- **Додати сторінку**. Перейдіть до налаштувань лівої/правої панелі та натисніть *Редагувати → Додати сторінку*.
- **Організувати віджети за сторінками**. Ця функція корисна, коли для різних завдань потрібні різні набори віджетів, наприклад, для навігації та перегляду мапи.
- Сторінки дозволяють створювати **набори віджетів** для конкретних сценаріїв, покращуючи робочий процес і зменшуючи безлад.


## Налаштування віджетів {#widget-settings}

![Меню «Налаштувати екран»](@site/static/img/widgets/configure_screen_widgets_settings_1_andr.png)   ![Меню «Налаштувати екран»](@site/static/img/widgets/configure_screen_widgets_settings_2_andr.png)

Ці налаштування застосовуються лише до вибраного віджета.

1. **Параметри розміру віджета** (*для всіх панелей*):  
    Ви можете налаштувати розмір **Простих віджетів** на **Верхній, Нижній, Лівій та Правій панелях**:

    - **Малий**. Ідеально підходить для компактних дисплеїв, заощаджуючи більше місця на екрані для мап.
    - **Середній** (*розмір віджета за замовчуванням*). Балансує видимість та використання простору.
    - **Великий**. Надає більшу, більш видиму інформацію віджета.  

2. **Приховування іконок віджетів** (*для верхньої та нижньої панелей*):

    - Покращує чіткість і максимізує простір для важливих даних.
    - Особливо корисно при відображенні багатьох віджетів в одному **рядку**.

3. **Видимість текстових міток віджета**

    - Видимість текстових міток залежить від розміру віджета та розташування панелі. У середніх і великих розмірах мітки завжди відображаються.
    - У малому розмірі мітки не показуються на лівій і правій панелях. На верхній і нижній панелях мітка може бути автоматично прихована (коли розташована з правого боку), щоб числові значення залишалися повністю видимими.
    - Немає окремої опції для вмикання/вимикання текстових міток.

<!--
3. **Hiding widget text labels**:

    - Automatically hides text labels to keep numeric information fully visible in compact layouts.
    - Helps maintain a clean and readable widget arrangement when space is limited.  
--> 

4. **Індивідуальний розмір для різних рядків** (*для всіх панелей*):

    - Розмір віджетів можна індивідуально налаштувати, регулюючи розмір рядка та стовпця.
    - **ПРИМІТКА:** Зміна розміру одного віджета в рядку/стовпці змінить розмір усіх віджетів у цьому рядку/стовпці.

5. **Щоб змінити розмір віджета та видимість іконки:**

    - Виберіть віджет, який ви вже додали на панель.  
    - Натисніть іконку *Налаштування* праворуч від поля віджета.
    - Натисніть налаштування *Розмір* і виберіть один з доступних розмірів.
    - Перемкніть у положення Вимкнено в полі *Показувати іконку*.


## Вигляд панелі віджетів {#widget-panel-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_appearance"/>*

![Вигляд панелі віджетів](@site/static/img/widgets/widget_appearance.webp) ![Вигляд панелі віджетів](@site/static/img/widgets/widget_appearance_2.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_appearance"/>*

![Вигляд панелі віджетів](@site/static/img/widgets/widget_appearance_ios.webp) ![Вигляд панелі віджетів](@site/static/img/widgets/widget_appearance_2_ios.webp)

</TabItem>

</Tabs>

Налаштування вигляду дозволяють налаштувати зовнішній вигляд усіх віджетів на вибраній панелі. Кожна панель (*Верхня*, *Нижня*, *Ліва*, *Права*) має власні налаштування вигляду.

1. **Висота**. Керує висотою віджетів на вибраній панелі. Для лівої та правої панелей цей параметр змінює **Висоту віджета**. Для верхньої та нижньої панелей — **Висоту рядка**. Доступні варіанти: *Оригінальний (за замовчуванням)*, *Малий*, *Середній*, *Великий*.

2. **Іконка**. Керує видимістю іконки. Доступні варіанти: *Оригінальний (за замовчуванням)*, *Увімкнено*, *Вимкнено*. 

3. **Колір тексту**. Змінює колір основного тексту віджета. Доступні варіанти: *За замовчуванням*, *Автоматичний*, *Користувацький*. Якщо вибрано **Користувацький**, можна налаштувати окремі кольори для режимів **День** та **Ніч**. Попередній перегляд показує вибрані кольори до їх застосування.

4. **Колір вторинного тексту**. Змінює колір назв віджетів та одиниць вимірювання. Доступні варіанти: *За замовчуванням*, *Автоматичний*, *Користувацький*.

5. **Колір фону**. Змінює колір фону віджетів на вибраній панелі. Доступні варіанти: *За замовчуванням*, *Прозорий*, *Користувацький*.

:::tip Придбання
Користувацький колір фону — це [платна функція](../purchases/index.md).  
:::

6. **Попередній перегляд**. Область попереднього перегляду показує, як виглядатимуть віджети з поточними налаштуваннями вигляду.

7. **Копіювати налаштування вигляду:**

    - Натисніть меню ⋮ у верхньому правому куті.
    - Виберіть *Копіювати з*.
    - Виберіть один із варіантів: *Інший профіль* або *Одна з інших панелей*.

8. **Скинути до стандартних**. Повертає всі налаштування вигляду вибраної панелі до значень за замовчуванням.

    - *Android*. Натисніть іконку скидання у верхньому правому куті.
    - *iOS*. Натисніть *Скинути до стандартних* внизу екрана та підтвердьте дію.


## Налаштування панелей {#panels-customization}

### Контекстне меню віджета {#widget-context-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Контекстне меню віджета](@site/static/img/widgets/widget_context_menu_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Контекстне меню віджета](@site/static/img/widgets/widget_context_menu_ios_new.png)

</TabItem>

</Tabs>

**Контекстне меню віджета** надає швидкий спосіб керування та налаштування віджетів безпосередньо з екрана мапи. Ви можете отримати до нього доступ, ***довгим натисканням*** будь-якого віджета, щоб налаштувати макет віджетів, не виходячи з мапи.


- **Додати віджет праворуч/ліворуч** (тільки для *верхньої та нижньої панелей*)
    - Виберіть позицію для нового віджета відносно поточного.
    - Виберіть віджет зі списку [Доступні віджети](#widgets-catalog).

- **Додати віджет вище/нижче** (тільки для *лівої та правої панелей*)
    - Виберіть, чи розмістити новий віджет вище або нижче поточного.
    - Натисніть потрібний віджет у списку, щоб додати його у вказану позицію.

- **Налаштування**
    - Доступ до налаштувань віджета (якщо доступно) для налаштування його зовнішнього вигляду або поведінки.

- **Видалити**
    - Видалити віджет з панелі.
    - Підтвердження гарантує, що дія є навмисною.

- **Показати трек на мапі** 
    - Доступно для віджетів [Запису треку](../plugins/trip-recording.md).
    - Відображає ваш поточний записаний трек на мапі.

- **Скинути середню швидкість** (приклад *дій, специфічних для віджета*)
    - Доступно для віджета [Середня швидкість](../widgets/info-widgets.md#average-speed).
    - Довге натискання для миттєвого скидання значення швидкості під час поїздки.


### Копії віджетів {#copies-of-widgets}

*Меню → Налаштувати екран → Віджети → Панель*  

![Копія віджета](@site/static/img/widgets/widget_dublicate.png)  

OsmAnd дозволяє додавати кілька екземплярів одного й того ж віджета на різні панелі або сторінки. Ця функція особливо корисна, коли вам потрібна послідовна інформація в різних переглядах або профілях.  

***Як дублювати віджети:***

- **Додати віджет**. Перейдіть до: *Меню → Налаштувати екран → Віджети → Панель →* **Додати** *віджет*.
- **Дублювати за допомогою контекстного меню**. Натисніть на віджет і виберіть **Дублювати** зі списку дій.
- **Альтернативний метод**. Виберіть той самий віджет зі списку *Доступні віджети* та натисніть *Додати*.


### Перемістити або видалити {#move-or-delete}

*Меню → Налаштувати екран → Віджети → Панель*  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Меню «Налаштувати екран»](@site/static/img/widgets/configure_screen_remove_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Меню «Налаштувати екран»](@site/static/img/widgets/configure_screen_remove_ios.png) 

</TabItem>

</Tabs>

Ви можете перевпорядковувати або видаляти віджети з екрана програми за допомогою режиму **Редагувати**.  

***Як перемістити віджет:***

- Перейдіть до: *Меню → Налаштувати екран → Віджети → Панель → кнопка Редагувати*.
- Довго натисніть **іконку праворуч** від віджета.
- Перетягніть його на потрібну позицію у списку віджетів.

***Як видалити віджет:***  

- Виконайте ті ж кроки, що й вище.
- Натисніть **іконку мінус** ліворуч від назви віджета.
- Підтвердьте видалення, коли з'явиться запит.


## Макет екрана мапи {#map-screen-layout}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*

![Макет екрана мапи](@site/static/img/widgets/map_screen_layout_1.png) ![Макет екрана мапи](@site/static/img/widgets/map_screen_layout_2.png)

Налаштування **Макет екрана мапи** дозволяє контролювати, як панелі віджетів розташовані на екрані мапи. Воно допомагає запобігти накладанню віджетів і кнопок та покращити використання простору на екрані, особливо під час перемикання між портретною та альбомною орієнтаціями.

Ви можете відкрити налаштування макету екрана мапи з меню Налаштувати екран, безпосередньо з дій на екрані або через меню з трьома крапками.

</TabItem>

<TabItem value="ios" label="iOS"> 

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/>*

![Макет екрана мапи](@site/static/img/widgets/map_screen_layout_ios.webp) ![Макет екрана мапи](@site/static/img/widgets/map_screen_layout_ios_2.webp) 

Налаштування макету екрана мапи дозволяють контролювати, як панелі віджетів розташовані на екрані мапи в **<Translate ios="true" ids="map_orientation_portrait"/>** та **<Translate ios="true" ids="map_orientation_landscape"/>** орієнтаціях. Щоб вибрати, як орієнтації спільно використовують елементи екрана, натисніть **⋮** і виберіть **<Translate ios="true" ids="screen_elements"/>**.

</TabItem>

</Tabs>

### Одиночні та окремі макети / Елементи екрана {#single-and-separate-layouts}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → ⋮ → <Translate android="true" ids="map_screen_layout"/>*

![Макет екрана мапи](@site/static/img/widgets/screen_layout_single.png) ![Макет екрана мапи](@site/static/img/widgets/screen_layout_separate.png)

OsmAnd підтримує два режими макету для екрана мапи:
- **<Translate android="true" ids="single_layout"/>** – використовує той самий макет віджетів для всіх орієнтацій екрана. Ця опція вибрана за замовчуванням.
- **<Translate android="true" ids="separate_layouts"/>** – дозволяє налаштувати різні макети віджетів для портретної та альбомної орієнтацій.

Коли ввімкнено окремі макети, зміни, внесені в одній орієнтації, не впливають на іншу. Це корисно, якщо ви хочете оптимізувати екран мапи по-різному для портретного та альбомного використання.

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → ⋮ → <Translate ios="true" ids="screen_elements"/>*

![Макет екрана мапи](@site/static/img/widgets/screen_shared.webp) ![Макет екрана мапи](@site/static/img/widgets/screen_independent.webp)

Налаштування **<Translate ios="true" ids="screen_elements"/>** визначає, чи використовують **<Translate ios="true" ids="map_orientation_portrait"/>** та **<Translate ios="true" ids="map_orientation_landscape"/>** орієнтації однакові елементи екрана, чи незалежні набори:

- **<Translate ios="true" ids="screen_elements_shared"/>** – альбомна орієнтація використовує ті самі елементи екрана, що й портретна. Зміни в одній орієнтації застосовуються до обох. Ця опція вибрана за замовчуванням.
- **<Translate ios="true" ids="screen_elements_independent"/>** – портретна та альбомна орієнтації мають незалежні набори елементів екрана. Зміни, внесені в одній орієнтації, не впливають на іншу.

Натисніть **✓**, щоб застосувати вибрану опцію.

Коли вибрано **<Translate ios="true" ids="screen_elements_independent"/>**, панелі віджетів і вигляд панелей віджетів налаштовуються окремо для кожної орієнтації.

</TabItem>

</Tabs>


### Вкладки портретної та альбомної орієнтацій {#portrait-and-landscape-tabs}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Макет екрана мапи](@site/static/img/widgets/screen_layout_tabs.png)

Коли ввімкнено окремі макети, у Налаштувати екран стають доступними дві вкладки: **Портретна** та **Альбомна**. Кожна вкладка є незалежним макетом для відповідної орієнтації екрана. Ви можете перемикатися між вкладками, натискаючи на них.

Ви можете копіювати макет між орієнтаціями. Щоб отримати доступ до цих дій, натисніть меню з трьома крапками для панелі віджетів:
- **<Translate android="true" ids="copy_from_portrait_layout"/>** – копіює список віджетів з портретного макету до альбомного макету.
- **<Translate android="true" ids="copy_from_landscape_layout"/>** – копіює список віджетів з альбомного макету до портретного макету.

Копіюється лише список віджетів, і операція застосовується в межах того самого профілю.

![Макет екрана мапи](@site/static/img/widgets/screen_layout_portrait.png) ![Макет екрана мапи](@site/static/img/widgets/screen_layout_landscape.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Макет екрана мапи](@site/static/img/widgets/screen_layout_landscape.webp)

Вкладки **<Translate ios="true" ids="map_orientation_portrait"/>** та **<Translate ios="true" ids="map_orientation_landscape"/>** завжди доступні вгорі меню **<Translate ios="true" ids="layer_map_appearance"/>**. Кожна вкладка показує налаштування для відповідної орієнтації екрана. Якщо для **<Translate ios="true" ids="screen_elements"/>** вибрано **<Translate ios="true" ids="screen_elements_independent"/>**, меню відкривається на вкладці поточної орієнтації пристрою. В іншому разі воно відкривається на портретній вкладці.

Якщо для **<Translate ios="true" ids="screen_elements"/>** вибрано **<Translate ios="true" ids="screen_elements_shared"/>**, альбомна вкладка показує:

- Картку **<Translate ios="true" ids="screen_elements"/>** – описує поточний режим. Натисніть **<Translate ios="true" ids="switch_to_independent"/>**, щоб відкрити налаштування елементів екрана.
- **<Translate ios="true" ids="panels_layout"/>** та **<Translate ios="true" ids="shared_string_appearance"/>** – налаштування для альбомної орієнтації.

Панелі віджетів, кнопки та інші налаштування конфігуруються на портретній вкладці й застосовуються до обох орієнтацій.

Якщо для **<Translate ios="true" ids="screen_elements"/>** вибрано **<Translate ios="true" ids="screen_elements_independent"/>**, ви можете скопіювати список віджетів панелі з іншої орієнтації. Відкрийте панель віджетів, натисніть **⋮** і виберіть:

- **<Translate ios="true" ids="copy_from_landscape_layout"/>** – доступно на портретній вкладці. Копіює список віджетів панелі з альбомного макету.
- **<Translate ios="true" ids="copy_from_portrait_layout"/>** – доступно на альбомній вкладці. Копіює список віджетів панелі з портретного макету.

Копіюється лише список віджетів, і операція застосовується в межах того самого профілю.

На iPhone Duo налаштування **<Translate ios="true" ids="unfolded_screen"/>** у *<Translate ios="true" ids="layer_map_appearance"/>* визначає, який макет, **<Translate ios="true" ids="map_orientation_portrait"/>** чи **<Translate ios="true" ids="map_orientation_landscape"/>**, використовується, коли пристрій розкладений. Налаштування зберігається окремо для кожного профілю. Коли пристрій складений, макет, як зазвичай, залежить від орієнтації екрана.

- **<Translate ios="true" ids="shared_string_never"/>** – на розкладеному екрані завжди використовується портретний макет.
- **<Translate ios="true" ids="unfolded_screen_held_upright"/>** – альбомний макет використовується, коли пристрій тримають вертикально, а портретний – коли його тримають боком.
- **<Translate ios="true" ids="unfolded_screen_held_sideways"/>** – портретний макет використовується, коли пристрій тримають вертикально, а альбомний – коли його тримають боком.
- **<Translate ios="true" ids="shared_string_always"/>** – на розкладеному екрані завжди використовується альбомний макет. Цей варіант вибрано за замовчуванням.

</TabItem>

</Tabs>

### Макет панелей {#panels-layout}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,map_widget_config,panels_layout"/>*

![Макет екрана мапи](@site/static/img/widgets/screen_layout_wide.png) ![Макет екрана мапи](@site/static/img/widgets/screen_layout_compact.png)

Налаштування **Макет панелей** контролює, як відображаються верхня та нижня панелі віджетів. 

**Примітка:** Ця опція доступна лише коли [Окремі макети](#single-and-separate-layouts) увімкнено.

Ви можете вибрати між двома режимами:
- **<Translate android="true" ids="panels_layout_wide"/>** – верхня та нижня панелі займають повну ширину екрана.
- **<Translate android="true" ids="panels_layout_compact"/>** – верхня та нижня панелі вміщуються між бічними панелями та кнопками мапи.

Макет панелей можна налаштувати незалежно для портретної та альбомної орієнтацій, дозволяючи кращу адаптацію до різних розмірів і орієнтацій екрана.

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,panels_layout"/>*

![Макет екрана мапи](@site/static/img/widgets/screen_layout_wide.webp) ![Макет екрана мапи](@site/static/img/widgets/screen_layout_compact.webp)

Налаштування **<Translate ios="true" ids="panels_layout"/>** контролює, як відображаються верхня та нижня панелі віджетів. Ви можете вибрати між двома режимами:

- **<Translate ios="true" ids="panels_layout_wide"/>** – верхня та нижня панелі займають повну ширину екрана. Ця опція вибрана за замовчуванням.
- **<Translate ios="true" ids="panels_layout_compact"/>** – верхня та нижня панелі вміщуються між бічними панелями та кнопками мапи.

Попередній перегляд показує вибраний режим для поточної орієнтації. Натисніть **✓**, щоб застосувати вибраний режим.

Макет панелей налаштовується окремо на вкладках **<Translate ios="true" ids="map_orientation_portrait"/>** та **<Translate ios="true" ids="map_orientation_landscape"/>**, як для спільних (**<Translate ios="true" ids="screen_elements_shared"/>**), так і для незалежних (**<Translate ios="true" ids="screen_elements_independent"/>**) елементів екрана.

</TabItem>

</Tabs>


## Кнопки {#buttons}

### Користувацькі кнопки {#custom-buttons}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Сторінка віджетів](@site/static/img/widgets/conf_screen_buttons_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Сторінка віджетів](@site/static/img/widgets/conf_screen_buttons_2_ios.png)

</TabItem>

</Tabs>

**Швидка дія (Користувацькі кнопки)** дозволяє додати список окремих дій з усіх доступних [Швидких дій](../widgets/quick-action.md#custom-buttons). Ці дії можна призначити одній або кільком кнопкам-віджетам на екрані мапи. Користувацькі кнопки забезпечують швидкий доступ до часто використовуваних дій.

### Кнопки за замовчуванням {#default-buttons}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Сторінка віджетів](@site/static/img/widgets/conf_screen_buttons_3_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Сторінка віджетів](@site/static/img/widgets/conf_screen_buttons_3_ios.png)

</TabItem>

</Tabs>

**Кнопки за замовчуванням** дозволяють налаштувати, які попередньо встановлені кнопки мапи будуть видимі на екрані мапи. Кожна кнопка в списку має перемикач Увімкнено/Вимкнено поруч з нею. Ви можете приховати або показати наступні кнопки:

    - [3D-режим](../widgets/map-buttons.md#3d-mode). Для iOS кнопка завжди доступна. Для Android вона з'являється у списку та доступна для налаштування, якщо вибрано рушій рендерингу мапи [Версія 2 (OpenGL)](../personal/global-settings.md#map-rendering-engine).

    - [Компас](../widgets/map-buttons.md#display-options). Вказує, як мапа орієнтована на пристрої.  
    3 режими перегляду: *Завжди видимий*, *Завжди прихований*, *Видимий, якщо мапа повернута*.

    - [Налаштувати мапу](../map/configure-map-menu.md). Доступ до опцій для зміни стилю мапи, шарів та додаткових налаштувань.

    - [Меню](../widgets/map-buttons.md#main-menu). Відкриває головне меню програми для доступу до всіх функцій.

    - [Моє місцезнаходження](../widgets/map-buttons.md#my-position-and-zoom). Центрує мапу на вашому поточному положенні.

    - [Навігація](../widgets/map-buttons.md#navigation). Важливо для планування маршруту та початку навігації.

    - [Пошук](../widgets/map-buttons.md#search). Відкриває інструмент пошуку для знаходження місць.

    - [Збільшити / зменшити](../widgets/map-buttons.md#my-position-and-zoom). Регулює рівень масштабування мапи, щоб показати більше або менше деталей.

Меню з трьома крапками на екрані кнопок за замовчуванням містить такі дії, як:

    - *Скинути до стандартних*. Дозволяє повернути налаштування кнопок до їх початкового вигляду.
    - *Копіювати з іншого профілю*. Виберіть профіль зі списку, щоб скопіювати налаштування видимості та зовнішнього вигляду кнопок.
    - *Зовнішній вигляд (Лише Android)*. Пропонує різноманітні варіанти налаштування для цього типу кнопок. Щоб змінити зовнішній вигляд кнопки, натисніть потрібну кнопку зі списку та виберіть опцію [Зовнішній вигляд](#button-appearance).


### Зовнішній вигляд кнопки {#button-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Зовнішній вигляд кнопки](@site/static/img/widgets/button_appearance_settings_andr.png)

**Перейдіть до** (для користувацьких кнопок): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,quick_action_item"/>* → меню з трьома крапками → *<Translate android="true" ids="shared_string_appearance"/>*  
**Перейдіть до** (для всіх кнопок за замовчуванням): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → меню з трьома крапками → *<Translate android="true" ids="shared_string_appearance"/>*  
**Перейдіть до** (для конкретної кнопки за замовчуванням): *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → виберіть кнопку → *<Translate android="true" ids="shared_string_appearance"/>*  

</TabItem>

<TabItem value="ios" label="iOS">  

![Зовнішній вигляд кнопки](@site/static/img/widgets/button_appearance_settings_ios.png)

**Перейдіть до** (для користувацьких кнопок): *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,shared_string_quick_actions"/>* → меню з трьома крапками → *<Translate ios="true" ids="shared_string_appearance"/>*
**Перейдіть до** (для конкретної кнопки за замовчуванням): *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → виберіть кнопку → *<Translate ios="true" ids="shared_string_appearance"/>*

</TabItem>

</Tabs>

Функція *Зовнішній вигляд кнопки* дозволяє повністю налаштувати вигляд кнопок на вашому інтерфейсі мапи. Ці параметри налаштування доступні як для *Швидкої дії (Користувацькі кнопки)*, так і для *Кнопок за замовчуванням*, забезпечуючи всебічний контроль над зовнішнім виглядом інтерфейсу мапи та дозволяючи точне налаштування дизайну кнопок.

***Параметри налаштування***:

- **Іконка**. Виберіть зі списку іконок, які позначають дії, що ви вже додали, що полегшує ідентифікацію функцій з першого погляду.
- **Радіус кутів**. Налаштуйте цей параметр, щоб змінити форму кнопки, від гострих, квадратних кутів до гладких, закруглених країв.
- **Розмір**. Виберіть розмір кнопки, який найкраще підходить для вашого екрана та виділяється за потреби. 
- **Прозорість фону** (Android) / **Фон** (iOS). Контролюйте видимість фону кнопки. Ви можете встановити його повністю видимим або частково прозорим, або відображати лише тінь рамки та іконку.


## Інше {#other}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_other"/>*

![Сторінка віджетів](@site/static/img/widgets/conf_screen_other_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/>* *→ Інше*

![Сторінка віджетів](@site/static/img/widgets/conf_screen_other_ios.png)

</TabItem>

</Tabs>

- [<Translate android="true" ids="display_position"/> / <Translate ios="true" ids="position_on_map"/>](#display-position-location-position-on-screen). [⬇](#display-position-location-position-on-screen)
- [Відстань за дотиком](#distance-by-tap). [⬇](#distance-by-tap)
- [Спідометр](../widgets/info-widgets.md#speedometer). Показує поточну швидкість на основі даних GPS та обмежену швидкість на основі [даних OpenStreetMap](https://wiki.openstreetmap.org/wiki/Key:maxspeed). Відображені дані також залежать від налаштування OsmAnd [Допуск обмеження швидкості](../navigation/guidance/voice-navigation.md#speed-limit).


### Позиція на екрані (Положення на екрані) {#display-position-location-position-on-screen}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Сторінка віджетів](@site/static/img/widgets/conf_screen_display_position_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Сторінка віджетів](@site/static/img/widgets/conf_screen_display_position_ios.png)

</TabItem>

</Tabs>

> *Положення на екрані* — це назва цього налаштування в iOS-версії OsmAnd.  

Дозволяє встановити розміщення курсора *[Моє місцезнаходження](../map/interact-with-map.md#my-position-and-zoom)* на мапі OsmAnd. Доступні три варіанти:  

- **<Translate android="true" ids="position_on_map_center"/>**. Курсор завжди розташований у центрі екрана.
- **<Translate android="true" ids="position_on_map_bottom"/>**. *Моє місцезнаходження* розміщується трохи нижче центру екрана. Цей режим дозволяє бачити більше інформації на мапі попереду вашого руху, що корисно під час навігації.
- **<Translate android="true" ids="shared_string_automatic"/>**. Розміщує *Моє місцезнаходження* залежно від *[Орієнтації мапи](../map/interact-with-map.md#map-orientation-modes)* (*Внизу* - для напрямку руху, *В центрі* - для всіх інших).

### Відстань за дотиком {#distance-by-tap}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Відстань за дотиком Android](@site/static/img/widgets/distance_tap_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Відстань за дотиком iOS](@site/static/img/widgets/distance_tap_ios.png)

</TabItem>

</Tabs>

Інструмент **Відстань за дотиком** дозволяє вимірювати відстані між точками на мапі без використання [Радіусної лінійки](../widgets/radius-ruler.md#radius-ruler-widget) або створення маршруту.

Існує два сценарії використання:

- **Відстань від вашого місцезнаходження до точки**  
  Торкніться будь-якої точки на мапі, і з’явиться пряма лінія від вашого поточного місцезнаходження до вибраної точки разом із міткою відстані. Лінія залишається на екрані, навіть якщо ви торкнетеся іншого місця.

- **Відстань між будь-якими двома точками**  
  Одночасно торкніться двох точок на мапі (мультитач). Лінія з’єднує дві точки, і відображається виміряна відстань.

Ви також можете налаштувати розмір тексту мітки відстані. Перейдіть до: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_other,map_widget_distance_by_tap,text_size"/>*. Виберіть між *<Translate android="true" ids="shared_string_normal"/>* (за замовчуванням) і *<Translate android="true" ids="shared_string_large"/>* (у 1,5 раза більше). Коли вибрано варіант «Великий», автоматично додається додатковий інтервал між лінією та міткою для кращої читабельності. Зміни застосовуються миттєво без перезапуску застосунку.


## Дії {#actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_actions"/>*  

![Сторінка віджетів](@site/static/img/widgets/widget_actions_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → Будь-яка панель*

![Сторінка віджетів](@site/static/img/widgets/widget_actions_ios.png)  

</TabItem>

</Tabs>

Доступ до додаткових дій на екрані Налаштувати екран:

- *Android*. Розташовано на екрані Налаштувати екран внизу екрана в розділі *Дії*: *Меню → Налаштувати екран → Дії*.
- *Android / iOS*. Розташовано на екранах кожної Панелі в *меню з трьома крапками* у верхньому правому куті екрана.

Доступні дії:

- **Скинути до стандартних**. Ця функція дозволяє скинути всі налаштування до значень за замовчуванням, якщо ви хочете почати все спочатку або використовувати лише попередньо встановлені налаштування при запуску OsmAnd.
- **Копіювати з іншого профілю**. Ця функція дозволяє швидко імпортувати налаштування з іншого профілю, вибрати потрібні зі списку та скопіювати.


## Перемкнути профіль {#switch-profile}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Меню «Налаштувати екран»](@site/static/img/widgets/configure_screen_switch_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Меню «Налаштувати екран»](@site/static/img/widgets/configure_screen_switch_ios.png)

</TabItem>

</Tabs>

- Для пристроїв **Android** ви можете змінювати профілі у верхній частині головного екрана Налаштувати екран за допомогою доступних іконок профілів.  
- Якщо ви використовуєте пристрій **iOS**, натисніть іконку профілю у верхньому куті головного екрана Налаштувати екран і виберіть потрібний профіль зі списку, щоб активувати його.  

**Зверніть увагу**: *Опція перемикання профілю* не відображає всі наявні профілі, а лише ті, які були *увімкнені* в меню Налаштування.


## Пов'язані статті {#related-articles}

- [Кнопки на мапі](./map-buttons.md)
- [Інформаційні віджети](./info-widgets.md)
- [Віджети навігації](./nav-widgets.md)
- [Радіусна лінійка та Лінійка](./radius-ruler.md)
- [Віджети маркерів](./markers.md)
- [Швидка дія](./quick-action.md)