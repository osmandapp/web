---
source-hash: 5817f269d9e628fcc7b7d03378650cc9a52f08177b4b21ca5f933a03a0e887bd
sidebar_position: 5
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

# iOS 5.5 {#ios-55}

## Приєднатися до бета-тестування {#join-beta}

Бета-збірки iOS (TestFlight) зазвичай надаються щотижня (після демонстрації Team Sprint). Вони не містять описів і можуть мати безперервне версіонування. Вважається, що вони стабільні та готові до використання.  

<div>
  <a class="button button--active" href="https://testflight.apple.com/join/7poGNCKy">Приєднатися до TestFlight</a>
</div>

<br/>


## Що нового {#whats-new}

- **[CarPlay](https://osmand.net/docs/user/navigation/car-play)** наразі безплатний для всіх користувачів і отримав нові [налаштування](https://osmand.net/docs/user/navigation/car-play#settings) орієнтації мапи та частоти кадрів, а також кнопку «Дім», доступну одним дотиком із меню навігації.
- **[Безплатна версія](https://osmand.net/docs/user/purchases/ios#free-and-paid-features)** містить усі мапи одного регіону.
- Перероблений **[Пошук](https://osmand.net/docs/user/search/search-all)** відкривається як бічна панель поверх мапи, із чипами для сортування, області пошуку та типів POI, а також новою вкладкою **[Дослідити](https://osmand.net/docs/user/search/search-history)** з популярними місцями поблизу та вашою історією.
- Нові **[формати координат](https://osmand.net/docs/user/search/search-coordinates#customize-coordinate-format)**, зокрема системи EPSG, локатор Maidenhead і Swiss Grid, з основним форматом і списком бажаних.
- Окремі **[макети віджетів](https://osmand.net/docs/user/widgets/configure-screen#single-and-separate-layouts)** для портретної та альбомної орієнтації, а також **[широкі або компактні](https://osmand.net/docs/user/widgets/configure-screen#panels-layout)** верхня й нижня панелі.
- Настроюваний **[зовнішній вигляд панелі віджетів](https://osmand.net/docs/user/widgets/configure-screen#widget-panel-appearance)**: розмір віджетів, значки, кольори тексту та фону.
- Нове налаштування **[Не вимикати екран](https://osmand.net/docs/user/personal/profiles#appearance)** для кожного профілю: дотримуватися системного тайм-ауту, не вимикати екран лише під час навігації або завжди залишати його ввімкненим.
- Підписи **[ізоліній](https://osmand.net/docs/user/plugins/topography#contour-lines)** можуть бути повернуті догори схилу, як на паперових топографічних мапах.
- Повні налаштування зовнішнього вигляду, коли ви **[змінюєте кілька Обраних](https://osmand.net/docs/user/personal/favorites#bulk-edit--delete)** одночасно та у швидких діях **[Додати обране та Додати шляхову точку](https://osmand.net/docs/user/widgets/quick-action#my-places)**.
- **[Проміжні пункти призначення](https://osmand.net/docs/user/navigation/setup/route-details#turn-by-turn-information)** показуються в деталях маршруту з номером, назвою, а також відстанню й часом від початку.

## Виправлення помилок {#bug-fixes}

- Виправлено [проблему](https://github.com/osmandapp/OsmAnd-iOS/issues/5696), через яку очищення кошика OsmAnd Cloud відновлювало видалені мапи та Обране.
- Виправлено [падіння висоти до 0](https://github.com/osmandapp/OsmAnd-iOS/issues/5526) у треках, записаних у фоновому режимі.
- Усунено [конфлікти синхронізації OsmAnd Cloud](https://github.com/osmandapp/OsmAnd-iOS/issues/5463) після оновлення мап на кількох пристроях.
- Запобігнено появі [Обраного з прихованих папок](https://github.com/osmandapp/OsmAnd-iOS/issues/5558) у результатах пошуку.
- Виправлено [закриття Планування маршруту](https://github.com/osmandapp/OsmAnd-iOS/issues/5947) під час дотику до треку на мапі.
- Виправлено [час пішої подорожі](https://github.com/osmandapp/OsmAnd-iOS/issues/5787), що показувався для автомобільних маршрутів після «Прив'язати до доріг».
- Виправлено [шляхові точки, додані до треку запису](https://github.com/osmandapp/OsmAnd-iOS/issues/5893), які не реагували на дотики.
- Усунено [блимання значка шляхової точки](https://github.com/osmandapp/OsmAnd-iOS/issues/2764) під час запису треку.

<!--
- Fixed map updates for mappers with Devanagari and Eastern Arabic numerals.
- Fixed the map zooming out when you add a Quick Action while moving.
- Fixed KML import creating an empty track.
-->