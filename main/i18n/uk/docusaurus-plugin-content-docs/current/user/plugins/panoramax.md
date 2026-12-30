---
source-hash: 0777f7978057e45db06348c7727c8588a1deffed11152e596787dc4b192770c9
sidebar_position: 13.5
title:  Panoramax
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

<InfoAndroidOnly />

## Огляд {#overview}

Плагін Panoramax показує зображення вулиць із [Panoramax](https://panoramax.xyz/) як шар на мапі OsmAnd. Panoramax — це федеративна платформа, на якій учасники діляться фотографіями вулиць із відкритою ліцензією. Шар показує, де вже зроблено фотографії, тож ви можете оглянути місце перед поїздкою або спланувати, де ще потрібно зняти нові зображення.

Для перегляду шару та фотографій потрібне підключення до Інтернету.

Фотографії, прив'язані до POI в OpenStreetMap за допомогою тегу [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax), відображаються в розділі [Онлайн-фотографії](../map/popular_places.md#online-photos) контекстного меню POI, навіть якщо плагін Panoramax вимкнено.


## Необхідні параметри налаштування {#required-setup-parameters}

Щоб відобразити зображення вулиць Panoramax на мапі OsmAnd:

1. Увімкніть [плагін Panoramax](../plugins/index.md#enable--disable) у розділі *Плагіни* *Головного меню*.
2. Увімкніть [шар Panoramax](#enable-layer) для потрібного профілю в меню *Налаштувати мапу*.


## Шар мапи {#map-layer}

![Шар Panoramax на мапі Android](@site/static/img/plugins/panoramax/panoramax_map_layer_andr.webp)

Шар Panoramax з'являється на мапі, коли ви наближаєте її до рівня вулиць:

- **Фіолетові лінії** — послідовності, тобто маршрути, вздовж яких було зроблено серію фотографій.
- **Точки** — окремі фотографії. Вони з'являються на лініях, коли ви наближаєте мапу ще більше.

Торкніться точки, щоб відкрити фотографію в [переглядачі фотографій Panoramax](#photo-viewer). Якщо точка фотографії перекривається з іншим об'єктом на мапі, виберіть *<Translate android="true" ids="panoramax_image"/>* зі списку об'єктів у цьому місці.


### Увімкнути шар {#enable-layer}

![Шар Panoramax у меню «Налаштувати мапу» Android](@site/static/img/plugins/panoramax/panoramax_configure_map_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/>*

Щоб відобразити шар, увімкніть рядок **<Translate android="true" ids="panoramax"/>** у розділі *Показ* меню [Налаштувати мапу](../map/configure-map-menu.md). Шар вмикається або вимикається окремо для кожного профілю.

Торкніться кнопки з трьома крапками (&#8285;) поруч із рядком, щоб відкрити [налаштування шару](#data-filtering).


### Фільтрація даних {#data-filtering}

![Фільтри Panoramax Android](@site/static/img/plugins/panoramax/panoramax_filters_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/> → &#8285;*

Ви можете відфільтрувати шар, щоб відображати лише потрібні фотографії:

- **<Translate android="true" ids="street_level_imagery"/>** — показує або приховує шар Panoramax на мапі.
- **<Translate android="true" ids="mapillary_menu_title_username"/>** — показує лише фотографії, зроблені вибраним учасником. Почніть вводити ім'я користувача та виберіть його з підказок. Якщо учасника з таким ім'ям не знайдено, з'явиться повідомлення *<Translate android="true" ids="wrong_user_name"/>*.
- **<Translate android="true" ids="shared_string_date"/>** — показує лише фотографії, зроблені протягом вибраного періоду. Встановіть дати *<Translate android="true" ids="mapillary_menu_date_from"/>* і *<Translate android="true" ids="shared_string_to"/>*.
- **<Translate android="true" ids="mapillary_menu_title_pano"/>** — показує лише 360-градусні фотографії.
- **<Translate android="true" ids="mapillary_menu_title_tile_cache"/>** — торкніться **<Translate android="true" ids="shared_string_reload"/>**, щоб завантажити актуальні дані для шару. Вибрані фільтри зберігаються.

Торкніться **<Translate android="true" ids="shared_string_apply"/>**, щоб показати відфільтровані фотографії на мапі, або **<Translate android="true" ids="shared_string_reset"/>**, щоб очистити всі фільтри. Фільтри однакові для всіх профілів і зберігаються після перезапуску додатка.


## Переглядач фотографій {#photo-viewer}

![Переглядач фотографій Panoramax Android](@site/static/img/plugins/panoramax/panoramax_photo_viewer_andr.webp)

Коли ви торкаєтеся точки фотографії на мапі, фотографія відкривається над мапою. У переглядачі фотографій ви можете:

- Переходити до попередньої або наступної фотографії послідовності чи відтворити послідовність.
- Переглянути автора, дату зйомки фотографії та її ліцензію.
- Перетягувати 360-градусну фотографію, щоб роззирнутися.

Вибрана фотографія позначається на мапі. Маркер показує, де було зроблено фотографію, а його конус — напрямок огляду. Коли ви переходите від фотографії до фотографії або повертаєте 360-градусну фотографію, маркер стежить за напрямком огляду.

Щоб відкрити фотографію на вебсайті Panoramax, торкніться кнопки з трьома крапками (&#8285;) і виберіть **<Translate android="true" ids="open_panoramax"/>**.

**Примітка:** Без підключення до Інтернету переглядач показує повідомлення *<Translate android="true" ids="panoramax_no_internet_desc"/>* Торкніться **<Translate android="true" ids="retry"/>** після відновлення з'єднання.


## Швидка дія {#quick-action}

[Швидка дія](../widgets/quick-action.md) **Показати / Сховати Panoramax** вмикає або вимикає шар Panoramax одним дотиком. Ви можете знайти її в категорії швидких дій *Налаштування мапи*.


## Пов'язані статті {#related-articles}

- [Онлайн-фотографії](../map/popular_places.md#online-photos)
- [Mapillary](./mapillary.md)
- [Налаштувати мапу](../map/configure-map-menu.md)
- [Швидка дія](../widgets/quick-action.md)