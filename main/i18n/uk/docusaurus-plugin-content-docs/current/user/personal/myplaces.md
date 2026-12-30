---
source-hash: d133c22a33fd4d63a08daa811ecf1bf62fb966db490fca41322c51c064862c8f
sidebar_position: 6
title:  Мої місця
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

**Мої місця** — це центральний вузол у застосунку OsmAnd для керування та налаштування всіх особистих даних. Ви можете використовувати цей розділ для впорядкування [Улюблених точок](#favorites), позначених як важливі або часто відвідувані. Вкладка [Треки](#tracks) дозволяє переглядати, імпортувати, записувати та створювати файли GPX, що допомагає вести детальну історію ваших маршрутів і подорожей. Ви також можете керувати своїми [редагуваннями OpenStreetMap](#openstreetmap-edits), що полегшує внесення змін до мапи та її оновлення. На Android вкладка [Медіа](#media) збирає всі ваші фото, відео та аудіонотатки в одному місці, зокрема медіафайли, записані на мапі, та файли, прикріплені до улюблених. На iOS «Мої місця» також надають доступ до збережених [Дорожніх путівників](#travel-guides), що дозволяє впорядковувати та швидко відкривати збережений туристичний контент.

## Меню Мої місця {#my-places-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_my_places"/>*  

![Мої місця Android](@site/static/img/personal/my_places_android_new.png) ![Меню Моїх місць Android](@site/static/img/personal/my_places_menu_android_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places"/>*  

![Мої місця iOS](@site/static/img/personal/my_places_ios_2.png)  ![Меню Моїх місць iOS](@site/static/img/personal/my_places_menu_ios.webp)

</TabItem>

</Tabs>

Мої місця впорядковано за категоріями. Виберіть вкладку, щоб керувати відповідними даними.

**Примітка:** Усі дані, що зберігаються в меню *Мої місця*, можна переміщувати за допомогою спеціального формату `.osf` через програми на вашому пристрої. Цей процес спрощує збереження та передачу даних між пристроями та дозволяє ділитися ними з іншими користувачами OsmAnd. 

### Улюблені {#favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Меню Улюблених Android](@site/static/img/personal/favorites_menu_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Меню Улюблених iOS](@site/static/img/personal/favorites_menu_tab_ios.webp)

</TabItem>

</Tabs>

**Улюблені** дозволяють додавати в закладки важливі або часто відвідувані місця. Ці улюблені точки впорядковані в теках і можуть бути налаштовані за допомогою різних кольорів, форм та іконок. Ви можете швидко перейти до будь-якого улюбленого місця через меню **Мої місця** без необхідності шукати його повторно.

Щоб отримати повні інструкції, зверніться до статті [Улюблені](../personal/favorites.md).

### Треки {#tracks}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_files"/>*

![Мої місця з треками на Android](@site/static/img/personal/tracks/view_all_tracks_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_tracks"/>*

![Мої місця з треками на iOS](@site/static/img/personal/tracks/my_places_tracks_menu_ios.webp)

</TabItem>

</Tabs>

**Треки** пропонують потужні інструменти для запису, створення та керування маршрутами в OsmAnd. Їх можна використовувати для [навігації](../navigation/setup/gpx-navigation.md), [запису поїздок](../plugins/trip-recording.md) або [інтеграції](../personal/tracks/manage-tracks.md#import) зовнішніх файлів GPX.

Щоб отримати вичерпні вказівки, дивіться статтю [Керування треками](../personal/tracks/manage-tracks.md).

### Редагування OpenStreetMap {#openstreetmap-edits}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Поділитися](@site/static/img/plugins/osm-editing/my_places_osm.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Поділитися](@site/static/img/plugins/osm-editing/my_places_osm_ios.webp)

</TabItem>

</Tabs>

Функція **Редагування OpenStreetMap** в OsmAnd дозволяє вам робити внесок у світову спільноту картографів, додаючи, змінюючи або коментуючи дані мапи.

Покрокові інструкції дивіться у статті про [плагін "Редагування OSM"](../plugins/osm-editing.md).

### Медіа {#media}

<InfoAndroidOnly />

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_media"/>*

![Вкладка «Медіа» в Моїх місцях](@site/static/img/personal/my_places_media_android.webp)

Вкладка **Медіа** показує всі фото, відео та аудіонотатки в OsmAnd: нотатки, записані на мапі за допомогою [плагіна «Медіа»](../plugins/audio-video-notes.md), файли, прикріплені до [улюблених](../personal/favorites.md#media), та медіафайли, прикріплені до шляхових точок треків, показаних на мапі.

**Сортування та вигляд.** За допомогою кнопок над списком можна змінити спосіб відображення медіафайлів:

- **Сортування** — <Translate android="true" ids="gallery_sort_nearest"/>, <Translate android="true" ids="gallery_sort_last_modified"/>, <Translate android="true" ids="gallery_sort_name_a_z"/>, <Translate android="true" ids="gallery_sort_name_z_a"/>, <Translate android="true" ids="gallery_sort_newest_first"/>, <Translate android="true" ids="gallery_sort_oldest_first"/>, <Translate android="true" ids="gallery_sort_size_large_small"/>, <Translate android="true" ids="gallery_sort_size_small_large"/>, <Translate android="true" ids="gallery_sort_duration_long_short"/>, <Translate android="true" ids="gallery_sort_duration_short_long"/>.
- **<Translate android="true" ids="shared_string_grid"/>** — перемикає між списком і сіткою.
- **<Translate android="true" ids="shared_string_group"/>** — групує медіафайли за типом: <Translate android="true" ids="shared_string_photo"/>, <Translate android="true" ids="shared_string_video"/> та <Translate android="true" ids="shared_string_audio"/>.

Кожен елемент списку показує попередній перегляд, назву файлу, а також дату, розмір і тривалість. Порядок цих даних залежить від вибраного сортування. Тривалість показується лише для аудіо та відео. Якщо медіафайл прикріплено до улюбленої точки або треку, їхня назва показується в третьому рядку. Під списком відображається підсумок: кількість фото, відео та аудіонотаток і їхній загальний розмір.

**Меню елемента.** Торкніться **⋮** поруч із медіафайлом, щоб відкрити його меню:

- **<Translate android="true" ids="shared_string_view"/>** — відкриває медіафайл у повноекранному переглядачі. Аудіо починає відтворюватися.
- **<Translate android="true" ids="shared_string_show_on_map"/>** — центрує мапу на місцезнаходженні медіафайлу. Доступно лише для медіафайлів із координатами.
- **<Translate android="true" ids="shared_string_details"/>** — відкриває [подробиці](#media) медіафайлу.
- **<Translate android="true" ids="shared_string_rename"/>** — змінює назву файлу. Для медіафайлів, записаних в OsmAnd, нова назва додається перед згенерованою частиною, тож файл зберігає дату, час і місцезнаходження, наприклад `Beach Photo_2026-10-06_13-19-50_0jfaIJpQ--.jpg`. Див. [шаблон назв файлів](../personal/favorites.md#media).
- **<Translate android="true" ids="attach_to_favorite"/>** — відкриває список улюблених, щоб прикріпити до них медіафайл.
- **<Translate android="true" ids="shared_string_share"/>** — відкриває системне меню поширення з файлом.
- **<Translate android="true" ids="shared_string_delete"/>** — назавжди видаляє файл із пристрою та прибирає його з усіх улюблених, до яких він прикріплений.

**Подробиці.** Екран <Translate android="true" ids="shared_string_details"/> показує попередній перегляд медіафайлу та такі розділи:

- **<Translate android="true" ids="shared_string_file"/>** — назва, формат, дата й час створення, розмір, роздільна здатність (фото та відео), тривалість (аудіо та відео) і місцезнаходження у вибраному форматі координат. Торкніться значка місцезнаходження, щоб відкрити це місце на мапі.
- **<Translate android="true" ids="shared_string_attached_to"/>** — улюблені точки, до яких прикріплено медіафайл. Торкніться **⋮** поруч з улюбленою точкою та виберіть *<Translate android="true" ids="shared_string_detach"/>*, щоб прибрати медіафайл із цієї точки, або *<Translate android="true" ids="shared_string_show"/>*, щоб відкрити контекстне меню улюбленої точки.

Для отримання додаткової інформації відвідайте сторінку [плагіна «Медіа»](../plugins/audio-video-notes.md).

### Дорожні путівники (iOS) {#travel-guides}

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_travel_guides"/>*

![Путівники iOS](@site/static/img/plan-route/travel_guides_ios.webp)

Розділ **Подорожі** містить збережені дорожні путівники та статті, збережені для офлайн-доступу. Ви можете швидко відкривати, впорядковувати та керувати збереженим туристичним контентом у «Моїх місцях». Розділ «Подорожі» відображається лише тоді, коли збережено більше одного путівника.

Для детальної інформації зверніться до статті [Дорожні путівники](../plan-route/travel-guides.md).

## Пов'язані статті {#related-articles}

- [Керування треками](../personal/tracks/manage-tracks.md#import--export-track)
- [Улюблені](../personal/favorites.md)
- [Редагування OpenStreetMap](../plugins/osm-editing.md)
- [Медіа](../plugins/audio-video-notes.md)
- [Дорожні путівники](../plan-route/travel-guides.md)
- [Історія пошуку](../search/search-history.md#export-and-share)
- [Схеми палітри кольорів](../personal/color-palette-schemes.md)