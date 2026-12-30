---
source-hash: 0bc81eafff7150743637316f7738ae435973dfc6235d1a4c588fd8797364a379
sidebar_position: 11
title:  OsmAnd Cloud
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';
import Poll from '@site/src/components/home/Poll';
import ProFeature from '@site/src/components/buttons/ProFeature.mdx';
import InfoAndroidOnly from '@site/src/components/_infoAndroidOnly.mdx';


## Огляд {#overview}

:::info Функція Pro
Повний доступ до OsmAnd Cloud входить до [**OsmAnd Pro**](../purchases/index.md) <ProFeature />. Безплатне резервне копіювання підтримуваних типів даних доступне з [OsmAnd Start](#osmand-start).
:::

:::note Кросплатформеність  
OsmAnd Cloud — це незалежний хмарний сервіс для зберігання даних, який *не привʼязаний* до певної версії платформи Android, iOS чи вебверсії.  
:::  

OsmAnd Cloud дозволяє **зберігати та синхронізувати особисті налаштування та дані додатку** на кількох пристроях. Ви можете отримати доступ до цих даних на будь-якому пристрої, де встановлено OsmAnd, включаючи настільну програму. Усі зміни, зроблені в додатку, можна **синхронізувати між платформами**, забезпечуючи безперебійний доступ до збережених даних.


## Кросплатформеність {#cross-platform}

OsmAnd Cloud дозволяє створювати резервні копії, відновлювати та синхронізувати ваші дані між Android, iOS та [вебверсією](../web/index.md). Завдяки кросплатформеним можливостям ви можете переносити **налаштування профілю**, **треки**, **улюблені місця**, **редагування/нотатки OSM** та багато іншого між пристроями. Крім того, **вебверсія** дозволяє планувати маршрути та зберігати їх для подальшого використання на підключених пристроях.  

OsmAnd підтримує **кросплатформене використання** на *([Android](../purchases/android.md) ← → [iOS](../purchases/ios.md) → [Web](https://osmand.net/map))* за допомогою таких кроків:

1. **Зареєструйте [обліковий запис](#login) в OsmAnd Cloud**:
 
    1.1 **Підпишіться на OsmAnd Pro для повного доступу до хмари.**  
   Дізнайтеся більше про покупку для [Android](../purchases/android.md#how-to-buy) або [iOS](../purchases/ios.md#how-to-buy).

    2.1 **Використовуйте безплатний план OsmAnd Start** для хмарного резервного копіювання улюблених місць, налаштувань, редагувань/нотаток OSM, історії пошуку та навігації, активних маркерів, історії маркерів, груп маршруту (Android) і швидких дій.  
   Безплатний ліміт сховища становить **5 МБ**.

2. **Використовуйте зареєстровану електронну пошту** як логін для активації [OsmAnd Pro](../purchases/cross.md), [OsmAnd Maps+](../purchases/cross.md) або OsmAnd Start на інших платформах.

:::note  
**OsmAnd Pro** — це кросплатформена підписка, яка включає всі функції OsmAnd. Ви можете придбати її в одному магазині (наприклад, Google Play, Huawei AppGallery) і використовувати також на **iOS**. Ваша **[зареєстрована електронна пошта](#login)** є вашим логіном для активації OsmAnd Pro [на різних платформах](../purchases/cross.md). 
:::


## Вхід {#login}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,register_opr_create_new_account"/> / <Translate android="true" ids="register_opr_have_account"/>*  

![Вхід до OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_1.png)  ![Вхід до OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_17.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud"/> → <Translate ios="true" ids="shared_string_get"/> / <Translate ios="true" ids="register_opr_have_account"/>*

![Вхід до OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_first_screen_ios.png)  ![Вхід до OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_ios_2.png)

</TabItem>

</Tabs>

Щоб створювати резервні копії та відновлювати дані, ви повинні увійти у свій обліковий запис OsmAnd Cloud.  

- Для реєстрації або входу вам потрібна активна підписка [OsmAnd Pro](#cross-platform) або [OsmAnd Start](#osmand-start). Ви можете перевірити статус своєї підписки в додатку OsmAnd:  
  *Меню → Налаштування → Покупки*.

- Ваш обліковий запис у хмарі **має бути зареєстрований на пристрої, на якому була здійснена початкова покупка**.

- *Процес входу*:  
  - Введіть свою електронну адресу та натисніть **Продовжити**.  
  - На вашу електронну пошту буде надіслано код підтвердження.
  - Прочитайте [тут](../troubleshooting/purchases_payments.md#verification-code-for-osmand-cloud-not-received), що робити, якщо ви не отримали код підтвердження.  
  - Використовуйте цей обліковий запис для входу в OsmAnd Cloud на інших пристроях.

- Якщо у вас є підписка **OsmAnd Pro**, ви можете продовжувати користуватися своїм обліковим записом OsmAnd Cloud ще **один рік** після закінчення терміну дії підписки.  

:::tip Вирішення проблем із входом
Якщо у вас виникли проблеми під час реєстрації:

- Переконайтеся, що ви реєструєтесь на **тому ж пристрої**, на якому була здійснена покупка.  
- Перевірте **підключення до Інтернету**, перш ніж спробувати знову.

:::


## OsmAnd Start {#osmand-start}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_settings,purchases"/>*  

![OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_osmand_start_1_andr.png)   ![OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_osmand_start_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,purchases"/>*

![OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_osmand_start_1_ios.png)   ![OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_osmand_start_2_ios.png)  

</TabItem>

</Tabs>  

План **OsmAnd Start** надає безплатний доступ до **OsmAnd Cloud** з **5 МБ** сховища, спільного для всіх перелічених нижче підтримуваних типів резервних копій. Цей план доступний для користувачів [OsmAnd Free або Maps+](../purchases/index.md).

Функції, що входять до OsmAnd Start:

- [Безплатне резервне копіювання Улюблених](../personal/favorites.md#free-cloud-backup) – Зберігайте важливі місця та маршрути в улюблених та отримуйте до них доступ з будь-якого пристрою, підключеного до OsmAnd Cloud.  
- [Безплатне резервне копіювання Налаштувань](../personal/profiles.md#free-cloud-backup) – Зберігайте налаштування вашого додатку OsmAnd в OsmAnd Cloud та відновлюйте їх на інших пристроях для безперебійного досвіду.  
- [Редагування/нотатки OSM](../plugins/osm-editing.md) – Робіть внесок у OpenStreetMap, створюючи та редагуючи дані карти, додаючи нотатки та зберігаючи зміни безпосередньо в OsmAnd Cloud.
- [Історія пошуку та навігації](../search/search-history.md) – Створюйте резервні копії історії пошуку та раніше використаних пунктів призначення навігації.
- [Маркери на карті](../personal/markers.md) – Створюйте резервні копії активних маркерів та історії маркерів.
- [Групи маршруту](../personal/markers.md) – Створюйте резервні копії груп маркерів та їхніх точок (лише Android).
- [Швидкі дії](../widgets/quick-action.md) – Створюйте резервні копії кнопок швидких дій та налаштованих для них дій.

Кожен стиснений файл може бути розміром до **2 МБ** у межах спільного ліміту сховища **5 МБ**.

### Як активувати OsmAnd Start {#how-to-activate-osmand-start}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Функції папки Улюблені для Android](@site/static/img/personal/favorites_free_backup_purch_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,my_favorites"/>*

![Дії з улюбленими для iOS](@site/static/img/personal/favorites_free_backup_purch_ios.png)

</TabItem>

</Tabs>

**Для використання OsmAnd Start вам потрібен обліковий запис OsmAnd Cloud**.

Щоб використовувати OsmAnd Start, виконайте такі дії:

- **Зареєструйте обліковий запис OsmAnd Cloud** - дивіться інструкції в розділі [Вхід](#login).
- Відкрийте *Меню → Налаштування → Покупки*.
- Виберіть **OsmAnd Start** з доступних опцій.
- **Створіть резервну копію**, щоб почати зберігати свої дані в OsmAnd Cloud.

:::note Обмеження підписки
Якщо у вас вже є підписка **OsmAnd Pro** або **активний обліковий запис OsmAnd Cloud**, план **OsmAnd Start** буде недоступний.
:::


## Остання синхронізація {#last-sync}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud"/>*  

![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_16.png)

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud"/>*

![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_ios_8-1.png)  

</TabItem>

</Tabs>  

**Остання синхронізація** — це спадне меню, яке показує, як давно дані востаннє синхронізувалися між цим пристроєм та хмарою.

- *Локальні зміни*. Показує загальну кількість локальних змін, не завантажених у хмару.
- *Хмарні зміни*. Загальна кількість змін, завантажених у хмару з інших пристроїв з моменту останньої синхронізації.
- *Конфлікти*. Загальна кількість розбіжностей між локальними та хмарними змінами.
- *Синхронізувати зараз*. Виберіть цю опцію, щоб синхронізувати всі вибрані розділи даних у меню [налаштувань](#settings), які ви змінили на цьому пристрої та в хмарі.  

**Синхронізувати зараз** поєднує кнопки *Вивантажити все* та *Завантажити все* в меню "Зміни", у розділах [Локальні та Хмарні](#local-and-cloud). **Конфлікти** таким чином не синхронізуються.

**Примітка:** Якщо назва файлу в OsmAnd Cloud задовга для вашого пристрою, цей файл не завантажується, а решта ваших даних синхронізується як зазвичай. Під час ручної синхронізації OsmAnd показує повідомлення *<Translate android="true" ids="cloud_file_name_too_long"/>*. Щоб завантажити файл, перейменуйте його в OsmAnd Cloud, наприклад, на [вебсайті OsmAnd](../web/web-tracks.md).

<!--
#### Syncing GPX Collections {#syncing-gpx-collections}

OsmAnd supports grouping GPX tracks into **collections**, which allows you to organize related tracks under a single label.

When using **OsmAnd Cloud**, GPX collections are:

- Backed up along with your personal data.
- Synchronized across devices.
- Restored with the same **collection structure** (including the name and all associated tracks).

> *This ensures that your route organization is preserved, even after reinstalling the app or switching to a new device.*

To use this feature:

1. Create or assign tracks to a collection via *Menu → My Places → Tracks*.
2. Go to *Menu → Settings → OsmAnd Cloud → Back up data* and enable synchronization.
3. On another device, sign in with the same OsmAnd Cloud account and restore the data.
-->

## Кошик {#trash}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,help_article_personal_storage_name,shared_string_trash"/>*

![Кошик OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_trash_1_andr.png)  ![Кошик OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_trash_2_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_trash"/>*

![Кошик OsmAnd Cloud](@site/static/img/personal/osmand-cloud/trash_ios.png) ![Кошик OsmAnd Cloud](@site/static/img/personal/osmand-cloud/trash_2_ios.png)

</TabItem>

</Tabs>  

Функція **Кошик** дозволяє переглядати та керувати файлами, які були видалені з OsmAnd Cloud. Вона призначена для запобігання випадковому видаленню файлів та незворотній втраті ваших даних.

- **Перегляд файлів**. *Кошик* містить список усіх раніше видалених файлів з папки *Зміни в хмарі*. Усі файли містять інформацію про дату та час їх видалення. Вони згруповані за місяцями та відсортовані від найновіших видалених до найстаріших файлів, що залишилися в Кошику.
- **Очистити кошик**.  

    ![Кошик OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_trash_3_andr.png)  

    Щоб звільнити місце від усіх файлів, видалених з хмари, ви можете скористатися функцією *Очистити кошик*. Вона доступна з *меню з трьома крапками* у верхньому правому куті екрана Кошика. Файли видаляються назавжди, без можливості їх відновлення.

- **Керування окремими файлами**.  

    ![Кошик OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_trash_4_andr.png)  

    - *<Translate ios="true" ids="restore_from_trash"/>*. За допомогою цієї функції ви можете відновити файли в OsmAnd Cloud. Після натискання вибраний файл переміщується з Кошика до розділу *Зміни* в папку *Хмара*.
    - *<Translate ios="true" ids="download_to_device"/>*. Ця функція дозволяє завантажити файл на пристрій. Якщо вибраний файл з такою ж назвою вже є в папці, з'явиться діалогове вікно *Файл вже існує*, в якому ви можете вибрати один з варіантів дій: *Замінити* або *Зберегти обидва*.
    - *<Translate ios="true" ids="shared_string_delete_immediately"/>*. Ця функція дозволяє назавжди видалити вибраний файл без можливості його відновлення. Будьте обережні при використанні цієї функції, оскільки операція є незворотною.


## Налаштування {#settings}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings"/>*

![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/deletion_option_new.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings"/>*

![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_ios_3-2.png)  

</TabItem>

</Tabs>

Цей розділ призначений для редагування та керування вашим OsmAnd Cloud.  


### Вибір даних для резервного копіювання {#select-data-to-back-up}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,backup_data"/>*

![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_3.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,backup_data"/>*

![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_ios_10.png)  

</TabItem>

</Tabs>

У цьому меню ви можете вибрати, які дані та папки завантажувати в хмару:

1. **Налаштування**. Ця вкладка містить усі ваші налаштування, такі як загальні налаштування, налаштування конкретних профілів, швидкі дії, POI та налаштування уникнення доріг.

2. **Мої місця**. На цій вкладці перелічені дані з меню [Мої місця](../personal/myplaces), включаючи улюблені місця, прикріплені медіа (лише Android), треки, нотатки OSM, маркери та інші елементи.

3. **Ресурси**. Тут ви можете вибрати резервне копіювання таких ресурсів, як улюблені місця, інформація про маршрути, голосові підказки та додаткові елементи.

Усі [карти](../start-with/download-maps.md) зберігаються на пристрої, на який вони були завантажені раніше. OsmAnd Cloud зберігає лише інформацію про те, які карти у вас є, та дату їх останньої зміни.

Вимкнення резервного копіювання для певного типу даних просто припиняє його синхронізацію з хмарою. Ваші наявні дані залишаються збереженими та можуть бути знову зарезервовані пізніше за потреби.


### Керування сховищем {#manage-storage}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,backup_version_history"/>*

![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_19-1.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,manage_storage"/>*

![Екран резервного копіювання даних iOS](@site/static/img/personal/osmand-cloud/cloud_ios_13.png)  

</TabItem>

</Tabs>  

Розділ меню **<Translate android="true" ids="backup_version_history"/>** (Android) / **<Translate ios="true" ids="manage_storage"/>** (iOS) відображає інформацію про те, скільки з 3.15 гігабайтів пам'яті в *Налаштуваннях*, *Моїх місцях* та *Ресурсах* використовується. Ви можете переглянути розмір сховища для кожного типу даних та видалити його з OsmAnd Cloud за потреби. 

Видалення даних з хмари не впливає на статус їх резервного копіювання чи локальні копії на вашому пристрої. Усі видалені елементи залишаються доступними в Кошику протягом 30 днів і можуть бути відновлені протягом цього періоду.

### Автоматичне резервне копіювання {#auto--backup}

<InfoAndroidOnly />

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,auto_backup_title"/>*

![Автоматичне резервне копіювання Android](@site/static/img/personal/osmand-cloud/auto_backup_android.png)

Автоматичне резервне копіювання автоматично зберігає вибрані дані OsmAnd у хмару через регулярні інтервали, доки додаток активний. Це допомагає захищати ваші дані та тримати їх синхронізованими між пристроями з одним обліковим записом. Екран автоматичного резервного копіювання поділений на три розширювані розділи: *Налаштування*, *Мої місця* та *Ресурси*.

Поведінка автоматичного резервного копіювання:

- Автоматичне резервне копіювання запускається приблизно щогодини, доки OsmAnd працює на передньому плані. Цей інтервал наразі не можна налаштувати в додатку. Його можна змінити шляхом імпорту файлу .osf.
- Автоматичне резервне копіювання також може початися, коли ви відкриваєте або повертаєтеся до екрана карти.
- Крім запланованих запусків, автоматичне резервне копіювання також може початися після змін у деяких типах даних (наприклад, Улюблені), використовуючи увімкнені типи резервного копіювання в налаштуваннях автоматичного резервного копіювання.
- Ви можете увімкнути/вимкнути кожен елемент або цілі розділи незалежно.
- Ваші дані залишаються доступними локально, навіть якщо автоматичне резервне копіювання вимкнено.


### Обліковий запис {#account}

![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_9-1.png)

Цей розділ містить інформацію про те, який з ваших облікових записів підключений до OsmAnd Cloud, і містить кнопку виходу. Щоб створити резервну копію або відновити дані, вам потрібно буде знову увійти.


### Опція видалення {#deletion-option}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,backup_danger_zone"/>*

![OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_8.png)   ![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_7.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,shared_string_settings,backup_danger_zone"/>*

![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_ios_11.png)   ![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_ios_12.png)

</TabItem>

</Tabs>  

Дії, які ви можете виконати в розділі **Небезпечна зона** меню "Налаштування", є незворотними і тому вимагають особливої уваги.

1. **Видалити всі мої дані**. Ця опція дозволяє видалити всі дані, раніше завантажені в OsmAnd Cloud, включаючи всю історію версій. Зверніть увагу, що після видалення ці дані неможливо відновити.

2. **Видалити старі версії**. Ця опція дозволяє видалити історію змін для раніше завантажених даних. Поточна версія даних буде збережена на сервері, але ви не зможете повернутися до попередніх версій.

3. **Видалити обліковий запис**. Щоб видалити обліковий запис, вам потрібно пройти процес верифікації. На вашу електронну адресу, зареєстровану в OsmAnd Cloud, буде надіслано одноразовий пароль для підтвердження.
    - Усі дані з OsmAnd Cloud будуть видалені. Дані на пристрої залишаться недоторканими.
    - Ваш обліковий запис та всі його дані будуть видалені.
    - Додаткові пристрої вийдуть з OsmAnd Cloud і втратять доступ до платних функцій.  

    ![OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_deletion_2_andr.png)


## Список змін {#list-of-changes}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_11.png)  

</TabItem>

<TabItem value="ios" label="iOS">

![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_ios_9-1.png)  

</TabItem>

</Tabs>  

У розділі [Остання синхронізація](#last-sync) спадного меню торкніться будь-якого елемента, щоб відкрити розділ "Зміни". Цей розділ містить три вкладки, що відображають усі доступні для редагування зміни. Якщо список порожній, з моменту останньої синхронізації змін не відбулося.

- Кожен елемент у списку **Зміни** містить **дату та точний час** останньої синхронізації, а також опції для миттєвого завантаження або вивантаження відповідної версії.

- **Завантаження змін із хмарного сховища перезапише локальні зміни**. Аналогічно, вивантаження локальних даних видаляє відповідні зміни з хмарної версії.

- У кожній вкладці дані **відсортовані за типом та за алфавітом**, щоб допомогти вам швидко знайти конкретні елементи, особливо при керуванні кількома файлами в OsmAnd Cloud.


### Локальні та Хмарні {#local-and-cloud}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,cloud_recent_changes,download_tab_local"/> / <Translate android="true" ids="shared_string_cloud"/>*

![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,cloud_recent_changes,download_tab_local"/> / <Translate ios="true" ids="shared_string_cloud"/>*

![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_ios_6.png)  

</TabItem>

</Tabs>

- **Локальні** - Ви можете синхронізувати всі локальні зміни, яких ще немає в хмарі, натиснувши **Вивантажити все**. Крім того, ви можете вивантажити конкретні зміни, вибравши їх зі списку та обравши **Вивантажити локальну версію**.  

    Зміни, які успішно завантажені в хмару, автоматично видаляються з вкладки *Зміни → Локальні* через певний період.  

- **Хмарні** - Вкладка **Хмарні** відображає список змін, доступних для завантаження з хмарного сховища. Ви можете завантажити всі зміни одразу за допомогою кнопки внизу екрана або завантажити їх окремо.  


### Конфлікти {#conflicts}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Перейдіть до: *<Translate android="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,cloud_recent_changes,cloud_conflicts"/>*

![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_13-2.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Перейдіть до: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,osmand_cloud,cloud_recent_changes,cloud_conflicts"/>*

![Зміни в OsmAnd Cloud](@site/static/img/personal/osmand-cloud/cloud_ios_7.png)  

</TabItem>

</Tabs>

**Конфлікт** виникає, коли **Локальна версія** та **Хмарна версія** файлу не збігаються.  

- Ви можете або **замінити Хмарну версію** локальними змінами, або **завантажити Хмарну версію** на свій пристрій.

- Коли конфлікт вирішено, він автоматично видаляється зі списку. Обробка зазвичай займає лише кілька митей.

- Натискання на файл у папці **Конфлікти** відображає деталі про **Локальну** та **Хмарну** версії, включаючи час останньої зміни та завантаження.

- Ви можете вибрати одну з таких дій:  
  - **Вивантажити локальну версію** – Замінює Хмарну версію локальним файлом.  
  - **Завантажити хмарну версію** – Замінює локальний файл Хмарною версією.


<!--
## Action Guides {#action-guides}

- Restore your data after purchases expire.
- It is absolutely crucial that your Cloud account be registered on the device where the purchase was originally made.
- Access for one more year after the subscription ends.

:::tip
If you have problems with the registration of your account:

- Check if you are registering on the device on which the purchase was made.
- You need to have an active Internet connection.

:::  
-->

## Пов'язані статті {#related-articles}

- [Покупки для Android](../purchases/android.md)
- [Покупки для iOS](../purchases/ios.md)
- [Кросплатформенні покупки](../purchases/cross.md)
- [Карти та ресурси](../personal/maps-resources.md)