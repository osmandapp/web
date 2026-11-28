---
source-hash: 2da53a8aa242bb195e58636b6ecf74b3bda942f80025c592da823faa4061ce50
sidebar_position: 4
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


# Android 5.5 {#android-55}



## Приєднатися до бета-тестування {#join-beta}

OsmAnd щоденно випускає декілька готових до використання збірок, що дозволяє відстежувати нові функції та брати участь у процесі перекладу OsmAnd. Ви можете взяти участь у тестуванні бета-версії OsmAnd за допомогою Google Play.

<div class="button-row">
  <a class="button button--active" href="https://play.google.com/apps/testing/net.osmand.plus">OsmAnd+</a>
  <a class="button button--active" href="https://play.google.com/apps/testing/net.osmand">OsmAnd</a>
</div>  

<br/>


## Що нового {#whats-new}

- **[Просторовий пошук](https://osmand.net/blog/offline-search-video)** увімкнено за замовчуванням, із точнішим ранжуванням, синонімами та пропозиціями виправлень для слів із помилками.
- **[Android Auto](https://osmand.net/docs/user/navigation/auto-car)** безплатний для всіх користувачів і отримав [пропозиції на основі нещодавніх пунктів призначення](https://osmand.net/docs/user/navigation/auto-car#dashboard-suggestions), автоматичний режим [Вільна поїздка](https://osmand.net/docs/user/navigation/auto-car#destination-points) під час водіння та підтримку [Google Assistant і Gemini](https://osmand.net/docs/user/navigation/auto-car#voice-control).
- **[Безплатна версія](https://osmand.net/docs/user/purchases/android#free-and-paid-features)** містить усі мапи одного регіону.
- Новий **плагін Panoramax** із зображеннями на рівні вулиці як шаром мапи, з фільтрами за автором, датою та типом.
- Реалістичні **[сонячні тіні](https://osmand.net/docs/user/plugins/topography#sun-position)** від 3D-будівель і рельєфу та регульовані **[тіні рельєфу](https://osmand.net/docs/user/plugins/topography#terrain-shadows-android)** для 3D-рельєфу.
- Медіатека в розділі **[Мої місця](https://osmand.net/docs/user/personal/myplaces)**, яка збирає ваші фото, відео та аудіонотатки в одному місці.
- Пунктирні та штрихові лінії у **[зовнішньому вигляді треку](https://osmand.net/docs/user/map/tracks/appearance#track-appearance-settings)**, також доступні як зовнішній вигляд папки за замовчуванням.
- Нові налаштування швидкості подорожі з діапазоном швидкості для розрахунку маршруту та часом прибуття на основі вашої фактичної швидкості в **[параметрах транспортного засобу](https://osmand.net/docs/user/navigation/guidance/vehicle-parameters#default-speed)**.
- Нова **[швидка дія](https://osmand.net/docs/user/widgets/quick-action#my-places)** для показу або приховування одного чи кількох треків одним дотиком.
- Підписи **[ізоліній](https://osmand.net/docs/user/plugins/topography#contour-lines)** можуть бути повернуті догори схилу, як на паперових топографічних мапах.
- Підтримка BLE-вимірювачів потужності у плагіні **[Зовнішні датчики](https://osmand.net/docs/user/plugins/external-sensors#pair-new-sensor)**.

<!--
- Navigation settings included in route links.
- The trip recording "Notification" option is renamed to "Start from notification" to make clear it only adds a start button.
-->


## Виправлення помилок {#bug-fixes}

- Виправлено [проблему](https://github.com/osmandapp/OsmAnd/issues/24228), через яку очищення кошика OsmAnd Cloud відновлювало видалені дані.
- Виправлено [оголошення про перерахунок маршруту](https://github.com/osmandapp/OsmAnd/issues/25544), що не відповідали фактичному відхиленню від маршруту.
- Виправлено [компас, що вказував у протилежний бік (на 180°)](https://github.com/osmandapp/OsmAnd/issues/26147) в перевернутій портретній орієнтації.
- Відновлено [зупинки з нульовою швидкістю](https://github.com/osmandapp/OsmAnd/issues/26351) на графіках швидкості.
- Усунено зникнення [кнопки «Старт»](https://github.com/osmandapp/OsmAnd/issues/26305) під час запису поїздки за великого розміру шрифту або дисплея.
- Запобігнено ситуації, коли [зовнішній вигляд треку](https://github.com/osmandapp/OsmAnd/issues/25686) залишався незастосованим після синхронізації з Cloud.
- Повернено [символи OSMC](https://github.com/osmandapp/OsmAnd/issues/26148) у списку «Що тут», який відкривається, коли торкнутися накладених щитків маршрутів.
- Оновлено [час сонячних затемнень](https://github.com/osmandapp/OsmAnd/issues/25830): тепер показується місцевий час замість світового.

<!--
- Fixed the parking position marker not showing when Favorites are hidden.
- Fixed imported Favorites going to the wrong folder.
-->
