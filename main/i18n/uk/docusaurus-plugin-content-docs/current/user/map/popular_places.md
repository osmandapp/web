---
source-hash: f068bb5dc323d7b7970101a3c90698cfceebd7d73937c5a17768ba1d34afd5bf
sidebar_position: 8
title: Популярні місця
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

## Огляд {#overview}

:::tip Купівля
Популярні місця — це [платна функція](../purchases/index.md).  
:::

Функція **Популярні місця** в OsmAnd висвітлює визначні пам'ятки та цікаві місця, використовуючи відкриті структуровані дані з [Wikidata](https://www.wikidata.org) та [Wikipedia](https://www.wikipedia.org/). Вона допомагає користувачам досліджувати відомі місця з багатомовними описами та фотографіями.

Кожне місце, включене в цю функцію, пов'язане з **Wikidata ID**, що дозволяє OsmAnd відображати перевірені назви, зображення для попереднього перегляду та посилання на статті Вікіпедії. Цей інструмент **не** показує всі точки OpenStreetMap (OSM). Він обмежується POI з посиланнями на Wikidata.

Наразі підібрана база даних включає приблизно **50 000–150 000 найрейтинговіших місць** у всьому світі, відібраних з понад **1 мільйона** об'єктів Wikidata + OSM.

:::note
*Це перша версія функції «Популярні місця». Відгуки вітаються на [GitHub](https://github.com/osmandapp/OsmAnd)*.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Популярні місця](@site/static/img/map/popular_places/popular_places.png) ![Популярні місця](@site/static/img/map/popular_places/popular_places_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Популярні місця](@site/static/img/map/popular_places/popular_places.webp) ![Популярні місця](@site/static/img/map/popular_places/popular_places_1.webp)

</TabItem>

</Tabs>


## Джерела даних {#data-sources}

**Популярні місця** базуються на структурованому контенті з [Wikidata](https://www.wikidata.org) та [Wikipedia](https://www.wikipedia.org/).

Відображаються лише POI з пов'язаним **Wikidata ID**. Ці ідентифікатори пов'язують об'єкти на мапі з перевіреними назвами, описами та зображеннями.

Ви можете переглянути посилання на Wikidata безпосередньо в [Контекстному меню мапи](../map/map-context-menu.md). Натискання на тег Wikidata відкриває повну сторінку об'єкта на сайті Wikidata.

Зображення та інший контент на основі Wikidata у розділі «Популярні місця» оновлюються за графіком і можуть не з'являтися негайно після змін у Wikidata чи Wikimedia Commons. Поточна частота оновлення: двічі на місяць — **10-го** та **20-го**.

Дізнайтеся, як знайти Wikidata ID: [Wikipedia: Finding a Wikidata ID](https://en.wikipedia.org/wiki/Wikipedia:Finding_a_Wikidata_ID)


## Як користуватися {#how-to-use}

Функція **Популярні місця** включає як підібраний список визначних пам'яток поблизу, так і шар POI на основі Вікіпедії на мапі.

Існує два основних способи доступу до цієї функції:

- **Безкоштовна версія**  
  Доступ через [Пошук](#explore-in-search) для перегляду найближчих місць у вигляді списку.  
  Перейдіть до: *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>* 
  
  Цей список Дослідження показує місця Вікіпедії/Wikidata, ранжовані за популярністю, поблизу вас, і працює онлайн. На Android він відображає до 50 місць. Оскільки результати Дослідження/Вікіпедії ранжуються за рейтингом, порядок у цих результатах може відрізнятися від звичайного пошуку POI.

- **Платні версії** *(Maps+ та OsmAnd Pro)*  
  Увімкніть візуальний шар у [Налаштуваннях мапи](#enable-layer).  
  Перейдіть до: *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*

  У цьому режимі популярні POI з'являються безпосередньо на мапі з мініатюрами для попереднього перегляду та вмістом з Вікіпедії.

  Ви можете перемикатися між **онлайн** та **офлайн** джерелами Вікіпедії в налаштуваннях шару. Дізнайтеся більше в розділі [Увімкнути шар](#enable-layer).


## Дослідити в Пошуку {#explore-in-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>*

![Режим дослідження](@site/static/img/map/popular_places/popular_places_search.webp) ![Режим дослідження](@site/static/img/map/popular_places/popular_places_search_2.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_search,shared_string_explore,popular_places_nearby"/>*

![Режим дослідження iOS](@site/static/img/search/history_search_new_ios.webp) ![Режим дослідження iOS](@site/static/img/search/popular_places_ios.webp)

</TabItem>

</Tabs>

Розділ **<Translate android="true" ids="popular_places_nearby"/>** відображає найпопулярніші пам'ятки поблизу вашого поточного місцезнаходження. Кожен елемент включає:

- Назву місця.
- Короткий опис.
- Тег категорії POI.
- Відстань та напрямок.
- Мініатюру зображення (за наявності).

На Android розділ відображає список, який можна прокручувати. Натисніть **Показати усе**, щоб переглянути повний список, або **Показати**, щоб відобразити всі перелічені POI на мапі.

На iOS розділ відображає 3 місця. Торкніться *Показати усе*, щоб відкрити екран *Популярні місця*. Там ви можете шукати в списку за назвою, сортувати місця за варіантами *Релевантність* або *Найближчі* та торкнутися *Показати*, щоб відобразити місця на мапі. Картки на цьому екрані також показують адресу, години роботи та опис.

Натискання на будь-яке місце відкриває [контекстне меню POI](./map-context-menu.md), де ви можете переглянути фотографії та отримати доступ до пов'язаного [вмісту Вікіпедії](../plugins/wikipedia.md).

:::tip
Режим дослідження на основі пошуку працює **лише онлайн** у безкоштовній версії.  
Щоб використовувати його **офлайн**, вам потрібна підписка [Maps+ або OsmAnd Pro](../purchases/index.md) та завантажені [мапи Вікіпедії](../plugins/wikipedia.md).
:::


## Увімкнути шар {#enable-layer}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*

![Меню популярних місць](@site/static/img/map/popular_places/popular_places_menu.png)

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,configure_map"/> → Популярні місця (Вікіпедія)*

![Меню популярних місць](@site/static/img/map/popular_places/popular_places_menu_ios.png)

</TabItem>

</Tabs>

Функція **Популярні місця (Вікіпедія)** доступна в меню [Налаштування мапи](./configure-map-menu.md). Щоб відображати популярні місця безпосередньо на мапі, увімкніть шар POI з даними з Вікіпедії, використовуючи зображення з Wikidata.

Перед використанням цієї функції:

- Переконайтеся, що [плагін Вікіпедії](../plugins/wikipedia.md) увімкнено.
- Завантажте дані Вікіпедії для вашого регіону, якщо ви хочете використовувати їх в офлайн-режимі.

### Опції шару {#layer-options}

Після ввімкнення стають доступними такі опції:

- **<Translate android="true" ids="poi_osmwiki"/>** – Перемикання відображення POI Вікіпедії на мапі.

- **Джерело POI** – Перемикання між:
  - Режим *Тільки офлайн* — використовує завантажені дані мапи Вікіпедії для вашого регіону. 
  - Режим *Тільки онлайн* — завантажує місця та попередні перегляди зображень онлайн. Онлайн-результати можуть залежати від ваших налаштувань мови.

- **<Translate android="true" ids="shared_string_language"/>** – Вибір мови для описів з Вікіпедії.

- **<Translate android="true" ids="show_image_previews"/>** – Показувати мініатюри зображень з Wikidata поруч з POI. Якщо попередні перегляди зображень вимкнено, популярні місця відображаються з іконками замість мініатюр на мапі. Попередні перегляди зображень використовують зображення, пов'язані з Wikidata/Wikipedia: у режимі *Тільки офлайн* попередні перегляди залежать від завантажених даних Вікіпедії, тоді як у режимі *Тільки онлайн* попередні перегляди завантажуються онлайн.

Натискання на POI на мапі відкриває [контекстне меню POI](./map-context-menu.md), де ви можете переглянути [онлайн-фотографії](#online-photos) та отримати доступ до пов'язаних [статей Вікіпедії](../plugins/wikipedia.md).


## Онлайн-фотографії {#online-photos}

*<Translate android="true" ids="help_article_map_map_context_menu_name,online_photos"/>*

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Контекстне меню онлайн-фото Android](@site/static/img/map/popular_places/online_photos_android.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Контекстне меню онлайн-фото iOS](@site/static/img/map/popular_places/online_photos_ios.png)

</TabItem>

</Tabs>

Це розділ у [контекстному меню POI](./map-context-menu.md), який відображає попередній перегляд фотографій обраного популярного місця (Вікіпедія) та фотографій, прив’язаних до POI в OpenStreetMap. Фото з тегу [`mapillary`](https://wiki.openstreetmap.org/wiki/Key:mapillary) цього POI показується першим, навіть якщо [плагін Mapillary](../plugins/mapillary.md) вимкнено. На Android далі йдуть фото з тегу [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax), тож порядок такий: Mapillary, Panoramax, Wikimedia. Якщо тег `panoramax` містить кілька фотографій, показується кожна з них. Ви можете прокручувати по горизонталі, щоб переглянути доступні фотографії, або торкнутися будь-якого зображення, щоб відкрити його в [повноекранному режимі](#gallery).

Зображення, переглянуті онлайн, автоматично кешуються для офлайн-доступу. Кешовані фотографії відображають маленьку позначку офлайн-режиму в кутку. Сітка попереднього перегляду адаптується до розміру екрана на iPadOS та macOS, забезпечуючи зручне розміщення зображень на більших дисплеях. OsmAnd також уникає повторних мережевих запитів при закритті розділу Онлайн-фотографії та скасовує попередні запити при швидкому перемиканні між різними POI.

### Галерея {#gallery}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Меню галереї – Android](@site/static/img/map/gallery_menu_android.png)
![Меню галереї – Android](@site/static/img/map/gallery_menu_android_1_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Меню галереї – iOS](@site/static/img/map/gallery_menu_ios.png)
![Меню галереї – iOS](@site/static/img/map/gallery_menu_ios_1.png)

</TabItem>

</Tabs>

**Меню галереї** може відображати до **100 зображень**, пов'язаних з обраною точкою інтересу. Щоб переглянути ці зображення, натисніть **Показати усе** (Android) / **Подивитись все** (iOS). Ви можете перегортати всі доступні фотографії. Коротке натискання на фотографію відкриває детальний перегляд, що показує: *Опис (до двох рядків, лише Android)*, *Назва*, *Дата додавання*, *Автор*, *Ліцензія*.

На iOS, iPadOS та macOS ви можете переглядати фотографії за допомогою клавіш клавіатури (←/→ для переміщення між зображеннями, Enter/Space для відкриття).

Ви також можете виконати такі дії з кожною фотографією:

- **Поділитися**  
  Поділіться вибраним зображенням за допомогою будь-якого сумісного додатка, встановленого на вашому пристрої (наприклад, месенджери, електронна пошта або соціальні мережі). Спільний вміст включає зображення та посилання на його джерело (за наявності).

- **Докладніше**  
  Відкрийте детальний перегляд, що показує метадані про зображення, включаючи: *Опис (повний текст)*, *Назва*, *Дата додавання*, *Автор*, *Ліцензія*, *Джерело* та *Пряме посилання*. На Android для фото Mapillary та Panoramax показуються *Автор*, *Додано* (дата зйомки), *Джерело*, *Ліцензія* та *Посилання* на сторінку фото на [Mapillary](https://www.mapillary.com/) або [Panoramax](https://panoramax.xyz/). 360-градусні фото Panoramax в OsmAnd показуються пласкими. Щоб повертати їх, відкрийте сторінку фото за *Посиланням*.

  **Примітка:** Мова опису залежить від мови інтерфейсу додатка. Якщо опис обраною мовою недоступний, OsmAnd показує англійську версію або першу доступну перекладену версію.

- **Відкрити в браузері**  
  Запустіть сторінку джерела зображення (зазвичай на [Wikimedia Commons](https://commons.wikimedia.org/), а для фото Mapillary та Panoramax — сторінку перегляду фото) у вашому браузері за замовчуванням. Це дозволяє переглянути повне зображення, інформацію про ліцензування та пов'язаний вміст.

- **Завантажити**  
  Збережіть зображення в сховищі пристрою. Завантажене зображення можна знайти в папці "Завантаження" вашого пристрою за замовчуванням і отримати до нього доступ в автономному режимі.


**Примітка:** Завантаження зберігає зображення в сховище пристрою для постійного офлайн-використання, тоді як кешовані фотографії зберігаються автоматично та доступні офлайн лише в межах додатка.


## Пов'язані статті {#related-articles}

- [Контекстне меню мапи](./map-context-menu.md)
- [Налаштування мапи](./configure-map-menu.md)
- [Пошук POI](../search/search-poi.md)
- [Плагін Вікіпедії](../plugins/wikipedia.md)