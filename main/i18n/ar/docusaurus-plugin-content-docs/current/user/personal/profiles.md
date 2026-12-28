---
source-hash: e731aa673b163fa8f8b94c9222e3ef3825584263789a0825611b71ac9d83ff92
sidebar_position: 4
title:  الملفات الشخصية (الإعدادات)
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

## نظرة عامة {#overview}

يقدم OsmAnd مجموعة متنوعة من الملفات الشخصية الافتراضية المصممة لأنشطة مختلفة، بما في ذلك القيادة وركوب الدراجات والمشي والأنشطة الأكثر تخصصًا مثل التزلج وركوب القوارب. تم تصميم هذه الملفات الشخصية لتعزيز تجربة الملاحة الخاصة بك وفقًا للنشاط الذي تمارسه. يتضمن كل ملف شخصي خيارات قابلة للتكوين، مما يتيح لك ضبط الإعدادات ودمج ملحقات إضافية لتتناسب مع تفضيلاتك.

- بعض الملفات الشخصية، مثل *التزلج* و*القارب*، لها **ميزات إضافية** لا تتوفر إلا عند تمكين الملحقات المقابلة.

     - يمكن تفعيل الملحقات بالانتقال إلى *القائمة ← الملحقات ← عرض خريطة التزلج* أو *عرض الخريطة البحرية*.
     - يوفر تمكين الملحقات للملفات الشخصية الميزات الأساسية لتلبية المتطلبات المحددة لهذه الأنشطة.

- من المهم ملاحظة أن بعض الملفات الشخصية، مثل **الشاحنة**، **الدراجة النارية**، **الدراجة البخارية**، **القطار**، **الطائرة**، **القارب**، و**ركوب الخيل**، لا يتم تفعيلها افتراضيًا.

     - للوصول إلى هذه الملفات الشخصية واستخدامها، تحتاج إلى تمكينها يدويًا في *<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles"/>*.
     - تساعد هذه الطريقة في الحفاظ على قائمة منظمة وذات صلة بالملفات الشخصية عن طريق تفعيل تلك المطلوبة فقط لأنشطة معينة.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">

- *<Translate android="true" ids="shared_string_menu,configure_profile"/>* (تصفح الخريطة أو أي ملف شخصي آخر)
- *<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles"/>*  

![إعدادات الملفات الشخصية أندرويد](@site/static/img/personal/profiles/profile_settings_overview_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

اذهب إلى: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles"/>*

![إعدادات الملفات الشخصية iOS](@site/static/img/personal/profiles/profile_settings_ios.png)

</TabItem>

</Tabs>


## تكوين الملف الشخصي {#profile-configuration}

:::caution تطبيق الإعدادات على ملف شخصي محدد فقط
تنطبق جميع الإعدادات حصريًا على ملف تعريف التطبيق المحدد حاليًا.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">

![إعدادات الملفات الشخصية أندرويد](@site/static/img/personal/profiles/profile_settings_menu_1_andr.png)  ![إعدادات الملفات الشخصية أندرويد](@site/static/img/personal/profiles/profile_settings_menu_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![إعدادات الملفات الشخصية iOS](@site/static/img/personal/profiles/profile_settings_menu_2_ios.png)

</TabItem>

</Tabs>

يحتوي هذا القسم على جميع الإعدادات المتعلقة بالمظهر وخيارات الملاحة وعرض الخريطة وقائمة الإعدادات وشاشة الملف الشخصي.


### النسخ الاحتياطي السحابي المجاني {#free-cloud-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">

اذهب إلى: *<Translate android="true" ids="shared_string_menu,configure_profile"/>*

![وظائف مجلد المفضلة أندرويد](@site/static/img/personal/profile_settings_free_backup_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

اذهب إلى: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles"/>*

![إجراءات المفضلة iOS](@site/static/img/personal/profile_settings_free_backup_ios.png)

</TabItem>

</Tabs>

يسمح لك OsmAnd [بإنشاء نسخة احتياطية](../personal/osmand-cloud.md#osmand-start) من إعدادات ملف تعريف التطبيق الخاص بك إلى سحابة OsmAnd، مما يضمن تخزين تكويناتك بشكل آمن واستعادتها بسهولة عبر إصدارات Android و iOS والويب. تحمي ميزة النسخ الاحتياطي هذه إعداداتك في حالة فشل الجهاز أو إعادة تثبيت التطبيق. يمكنك الاستفادة من هذه الخطة الخاصة باستخدام [OsmAnd Start](../personal/osmand-cloud.md#osmand-start).  

يجب أن يكون لديك حساب [OsmAnd Cloud](../personal/osmand-cloud.md#login) لاستخدام *النسخ الاحتياطي المجاني للإعدادات*. إذا كان لديك اشتراك *OsmAnd Pro* أو حساب *OsmAnd Cloud* نشط، فلن يتم عرض لافتة العرض الترويجي.


## الإعدادات العامة {#general-settings}

يحتوي هذا القسم على إعدادات لمظهر التطبيق وزر البوصلة، ووحدات وتنسيقات بيانات الخريطة والملف الشخصي، وأجهزة الإدخال الخارجية، والعديد من الإعدادات الأخرى لإنشاء التكوين الأمثل لملفك الشخصي المختار.

### المظهر {#appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">

اذهب إلى: *<Translate android="true" ids="shared_string_menu,configure_profile,general_settings_2,shared_string_appearance"/>*

![الإعدادات العامة للملفات الشخصية: المظهر أندرويد](@site/static/img/personal/profiles/profiles_appearance_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

اذهب إلى: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,general_settings_2,shared_string_appearance"/>*

![الإعدادات العامة للملفات الشخصية: المظهر iOS](@site/static/img/personal/profiles/profiles_appearance_3_ios.webp)

</TabItem>

</Tabs>

- **<Translate android="true" ids="choose_osmand_theme"/>**. يسمح لك بتعيين سمة نهارية وليلية للتطبيق، والتي يمكن تطبيقها على ملف شخصي واحد أو على الجميع مرة واحدة. لا يغير هذا الخيار إعدادات [وضع الخريطة](../map/vector-maps.md#map-mode).
  - *سمة <Translate android="true" ids="dark_theme"/>*
  - *سمة <Translate android="true" ids="light_theme"/>*
  - *<Translate android="true" ids="system_default_theme"/>*  
      يطبق سمة النظام. بشكل افتراضي، ولجميع المستخدمين الجدد، يتوافق نمط الخريطة مع السمة الفاتحة أو الداكنة المحددة في إعدادات نظام جهازك.
- **<Translate android="true" ids="rotate_map_to"/>**. يسمح لك باختيار [وضع اتجاه الخريطة](../map/interact-with-map.md#map-orientation-modes) للملف الشخصي المحدد.
  - *<Translate android="true" ids="rotate_map_manual_opt"/>*
  - *<Translate android="true" ids="rotate_map_bearing_opt"/>*
  - *<Translate android="true" ids="rotate_map_compass_opt"/>*
  - *<Translate android="true" ids="rotate_map_north_opt"/>*

- **<Translate android="true" ids="map_screen_orientation"/>**. يضبط ويقفل وضع الشاشة في تطبيق OsmAnd. هذه الميزة غير مدعومة على iPad.
  - *<Translate android="true" ids="map_orientation_portrait"/>*
  - *<Translate android="true" ids="map_orientation_portrait_inverted"/>*
  - *<Translate android="true" ids="map_orientation_landscape"/>*
  - *<Translate android="true" ids="map_orientation_landscape_inverted"/>*
  - *<Translate android="true" ids="map_orientation_default"/>*  

- **[<Translate android="true" ids="screen_control"/>](../navigation/guidance/voice-navigation.md#screen-control)** (*أندرويد فقط*). يفتح قائمة التحكم في الشاشة، حيث يمكنك تحديد خيارات لشاشة الجهاز أثناء الملاحة لتوفير استهلاك بطارية الجهاز.  

- **إبقاء الشاشة قيد التشغيل** (*iOS فقط*). يحدد متى تبقى شاشة الجهاز قيد التشغيل أثناء فتح OsmAnd.
  - *<Translate ios="true" ids="shared_string_system_default"/>*. تُطفأ الشاشة وفقًا لمدة القفل التلقائي المحددة في إعدادات جهازك.
  - *أثناء الملاحة*. تبقى الشاشة قيد التشغيل أثناء نشاط الملاحة، وتُطفأ وفقًا لمدة القفل التلقائي عند إيقاف الملاحة مؤقتًا أو إنهائها. هذا الخيار غير متاح للملف الشخصي *<Translate ios="true" ids="rendering_value_browse_map_name"/>*.
  - *<Translate ios="true" ids="shared_string_always"/>*. تبقى الشاشة قيد التشغيل طوال الوقت أثناء فتح OsmAnd.
  - افتراضيًا، يستخدم الملف الشخصي *<Translate ios="true" ids="rendering_value_browse_map_name"/>* الخيار *<Translate ios="true" ids="shared_string_system_default"/>*، وتستخدم الملفات الشخصية الأخرى الخيار *أثناء الملاحة*.


### الوحدات والتنسيقات {#units--formats}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">

![الإعدادات العامة للملفات الشخصية: الوحدات والتنسيقات أندرويد](@site/static/img/personal/profiles/units_formats_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![الإعدادات العامة للملفات الشخصية: الوحدات والتنسيقات iOS](@site/static/img/personal/profiles/units_formats_ios.png)

</TabItem>

</Tabs>

في قسم **الوحدات والتنسيقات**، يمكنك ضبط وحدات القياس والتنسيقات لتتوافق مع تفضيلاتك الشخصية والمعايير الإقليمية، مما يضمن عرض جميع البيانات بشكل ملائم ومألوف.


<!--

<table>
    <thead>
        <tr>
            <th>Parameter</th>
            <th>Format</th>
            <th>Note</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td rowspan=4 align="left">**<Translate android="true" ids="driving_region"/>**</td>
            <td rowspan=2 align="left"><Translate android="true" ids="shared_string_automatic"/></td>
            <td align="left">According to the device location.</td>
        </tr>
        <tr>
            <td rowspan=2 align="left"><Translate android="true" ids="driving_region_europe_asia"/></td>
            <td align="left"><Translate android="true" ids="right_side_navigation"/>, <Translate android="true" ids="si_km_m"/></td>
        </tr>
        <tr>
            <td align="left"><Translate android="true" ids="driving_region_us"/></td>
            <td align="left"><Translate android="true" ids="right_side_navigation"/>, <Translate android="true" ids="si_mi_feet"/></td>
        </tr>
    </tbody>
</table>

-->

|  |  |  |
|:------------|:---------------|:---------------|
| **<Translate android="true" ids="driving_region"/>** | <Translate android="true" ids="shared_string_automatic"/> | <ul><li>وفقًا لموقع الجهاز</li></ul> |
|            | <Translate android="true" ids="driving_region_europe_asia"/>   | <ul><li><Translate android="true" ids="right_side_navigation"/></li><li><Translate android="true" ids="si_km_m"/></li></ul>  |
|            | <Translate android="true" ids="driving_region_us"/>   |  <ul><li><Translate android="true" ids="right_side_navigation"/></li><li><Translate android="true" ids="si_mi_feet"/></li></ul>  |
|            | <Translate android="true" ids="driving_region_canada"/>   | <ul><li><Translate android="true" ids="right_side_navigation"/></li><li><Translate android="true" ids="si_km_m"/></li></ul>   |
|            | <Translate android="true" ids="driving_region_uk"/>  |  <ul><li><Translate android="true" ids="left_side_navigation"/></li><li><Translate android="true" ids="si_mi_meters"/></li></ul>   |
|            | <Translate android="true" ids="driving_region_japan"/>   | <ul><li><Translate android="true" ids="left_side_navigation"/></li><li><Translate android="true" ids="si_km_m"/></li></ul>   |
|            | <Translate android="true" ids="driving_region_india"/>   | <ul><li><Translate android="true" ids="left_side_navigation"/></li><li><Translate android="true" ids="si_km_m"/></li></ul>   |
|            | <Translate android="true" ids="driving_region_australia"/>   |  <ul><li><Translate android="true" ids="left_side_navigation"/></li><li><Translate android="true" ids="si_km_m"/></li></ul>  |
|  |  |  |
| **<Translate android="true" ids="routing_attr_length_name"/>** | <Translate android="true" ids="si_km_m"/> | 1 كم / 1000 م |
|          | <Translate android="true" ids="si_mi_feet"/> | 0.62 ميل / 3281 قدم (1000 م) |
|          | <Translate android="true" ids="si_mi_meters"/> | 0.62 ميل / 1000 م |
|          | <Translate android="true" ids="si_mi_yard"/> | 1094 ياردة / 0.62 ميل (1000 م) |
|          | <Translate android="true" ids="si_nm_ft"/>, <Translate android="true" ids="si_nm_mt"/> | 0.54 ميل بحري / 3280.84 قدم / 1000 م<br/>تنطبق وحدات الطول على قيم المسافة الأفقية (مثل مسافات القيادة/المسار ومسافات المناورة في الملاحة).|
|  |  |  |
| **وحدات الارتفاع** | <ul><li><Translate android="true" ids="shared_string_meters"/></li><li><Translate android="true" ids="shared_string_feet"/></li></ul> | 1 م / 3.28 قدم<br/>تنطبق وحدات الارتفاع على قيم الارتفاع/الارتفاعات والمقاييس ذات الصلة (الصعود/الهبوط، نطاق الارتفاع) في أدوات الارتفاع، ومعلومات مسار الملاحة، وإحصاءات المسار، وتسميات ارتفاع قمم الجبال على الخريطة.<br/>افتراضيًا، تتزامن وحدات الارتفاع مع وحدات الطول وتصبح مستقلة فقط بعد تغييرها يدويًا من المستخدم. |
|  |  |  |
| **<Translate android="true" ids="coordinates_format"/>** | <Translate android="true" ids="dd_mm_mmmm_format"/> | مثال: 50.12333° 19.93233° (خط عرض خط طول) |
|          | <Translate android="true" ids="dd_mm_mmm_format"/> | مثال: 50°7.393′ 19°55.941′ (خط عرض خط طول)  |
|          | <Translate android="true" ids="dd_mm_ss_format"/> | مثال: 50°7′23.6″ 19°55′56.4″ (خط عرض خط طول) 23°27′30″ |
|          | <Translate android="true" ids="navigate_point_format_utm"/> | 34N 5552876 423678 (منطقة شمال شرق) . [<Translate android="true" ids="utm_format_descr"/>](https://en.wikipedia.org/wiki/Universal_Transverse_Mercator_coordinate_system) |
|          | <Translate android="true" ids="navigate_point_format_mgrs"/> | مثال: 34U DA 23678 52873 . [<Translate android="true" ids="mgrs_format_descr"/>](https://en.wikipedia.org/wiki/Military_Grid_Reference_System)  |
|          | <Translate android="true" ids="navigate_point_format_olc"/> | مثال:  9F2X4WFJ+7W ([رمز الموقع المفتوح](https://en.wikipedia.org/wiki/Open_Location_Code) يمثل منطقة 9م × 14م)  |
|          | <Translate android="true" ids="navigate_point_format_swiss_grid"/> | مثال: 2 215 227.87, 830 915.9 ([نظام الإحداثيات السويسري](https://en.wikipedia.org/wiki/Swiss_coordinate_system#:~:text=The%20Swiss%20coordinate%20system%20(or,Office%20of%20Topography%20(Swisstopo).)))  |
|          | <Translate android="true" ids="navigate_point_format_swiss_grid_plus"/> | مثال: 4 215 227.87, 1 830 915.9 ([نظام الإحداثيات السويسري](https://en.wikipedia.org/wiki/Swiss_coordinate_system#:~:text=The%20Swiss%20coordinate%20system%20(or,Office%20of%20Topography%20(Swisstopo).))) |
|          | <Translate android="true" ids="navigate_point_format_maidenhead"/> | مثال: KN29AS 19CX. [<Translate android="true" ids="maidenhead_format_descr"/>](https://en.wikipedia.org/wiki/Maidenhead_Locator_System) |
|  |  |  |
| **<Translate android="true" ids="angular_measeurement"/>** (*أندرويد*) / **<Translate ios="true" ids="angular_units"/>** (iOS)| درجات 180° | جميع القيم الزاوية لها قراءات من 0° إلى 180° ومن 0° إلى -180°.  |
|          | درجات 360° | جميع القيم الزاوية لها قراءات من 0° إلى 360°.  |
|          | <Translate android="true" ids="shared_string_milliradians"/> | جميع القيم الزاوية لها [قيمة بالمللي راديان](https://en.wikipedia.org/wiki/Milliradian).  |
|  |  |  |
| **<Translate android="true" ids="external_device_characteristic_speed"/>** | <Translate android="true" ids="si_kmh"/> | 90 كم/ساعة  |
|          | <Translate android="true" ids="si_mph"/> | 55.92 ميل/ساعة  |
|          | <Translate android="true" ids="si_m_s"/> | 25 م/ث |
|          | <Translate android="true" ids="si_min_m"/> | 1.073 دقيقة/م |
|          | <Translate android="true" ids="si_min_km"/> | 0.667 دقيقة/كم |
|          | <Translate android="true" ids="si_nm_h"/> | 48.59 عقدة |
|  |  |  |
| **<Translate android="true" ids="shared_string_volume"/>** | <Translate android="true" ids="litres"/> | أوروبا، آسيا، أمريكا اللاتينية، كندا، اليابان، الهند، أستراليا |
|  | <Translate android="true" ids="imperial_gallons"/> | المملكة المتحدة وما شابهها |
|  | <Translate android="true" ids="us_gallons"/> | الولايات المتحدة |
|  |  |  |
| **<Translate android="true" ids="shared_string_temperature"/>**| <Translate android="true" ids="system_default_theme"/> |  |
|  | <Translate android="true" ids="weather_temperature_celsius"/> |  |
|  | <Translate android="true" ids="weather_temperature_fahrenheit"/> |  |
|  |  |  |
| **<Translate android="true" ids="distance_during_navigation"/>** | <Translate android="true" ids="precise"/> | *للقياسات الدقيقة*، اختر كيفية عرض معلومات المسافة في أدوات الملاحة، مثل المسافة إلى نقطة، أو المنعطف التالي، أو حارة معينة. |
|          | <Translate android="true" ids="round_up"/> | *لقراءة أفضل*، سيتم تقريب الأرقام المعروضة في أدوات الملاحة (المسافة إلى نقطة، المنعطف التالي، أو الحارة) لأسفل ليكون لها أرقام أقل. <br/> على سبيل المثال: 3672 م *→* 3.6 كم،&nbsp; 462 م *→* 400 م،&nbsp; 184 م *→* 150 م،&nbsp; 47 م *→* 40 م،&nbsp; 18 م *→* 15 م. |


### أخرى {#other}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">

اذهب إلى: *<Translate android="true" ids="shared_string_menu,configure_profile,general_settings_2,shared_string_other"/>*

![الإعدادات العامة للملفات الشخصية: أخرى أندرويد](@site/static/img/personal/profiles/other_settings_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

اذهب إلى: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,general_settings_2,shared_string_others"/>*

![الإعدادات العامة للملفات الشخصية: أخرى iOS](@site/static/img/personal/profiles/profile_general_settings_other_ios.png)  

</TabItem>

</Tabs>

يوفر قسم **أخرى** إعدادات ملف شخصي إضافية لتخصيص واجهة OsmAnd وعناصر التحكم في الإدخال. تتيح لك هذه الإعدادات تكوين الأجهزة الخارجية، وضبط تفضيلات الرسوم المتحركة، وتبديل وضع ملء الشاشة.

- [<Translate android="true" ids="external_input_device"/>](../map/interact-with-map.md#external-input-devices) – قم بتوصيل وحدات تحكم خارجية مثل *<Translate ios="true" ids="sett_wunderlinq_ext_input"/>*, *<Translate ios="true" ids="sett_generic_ext_input"/>*, أو *<Translate android="true" ids="sett_parrot_ext_input"/>* لتشغيل OsmAnd باستخدام الأزرار المادية.

- **<Translate android="true" ids="position_animation"/>** / **تحريك الموقع الخاص** – يتم تحريك أيقونة [الموقع](../map/interact-with-map.md#my-position-and-zoom) مع كل نقطة GPS يتم تلقيها (مرة واحدة في الثانية). قد يكون هناك تأخير طفيف في حركتها، خاصة أثناء الحركة السريعة أو تقلبات إشارة GPS. يمكنك ضبط هذا التأثير باستخدام إعداد *وقت التنبؤ* (أندرويد فقط): تزيد القيم الأعلى من السلاسة ولكنها تضيف تأخيرًا، بينما تقلل القيم الأقل من التأخير ولكنها قد تجعل الحركة أقل سلاسة.

- **<Translate android="true" ids="use_volume_buttons_as_zoom"/>** (*أندرويد فقط*) – تمكين أو تعطيل القدرة على استخدام أزرار الصوت في جهازك [لتكبير](../map/interact-with-map.md#my-position-and-zoom) وتصغير الخريطة.

- [<Translate android="true" ids="use_kalman_filter_compass"/>](../map/interact-with-map.md#rotate-by-compass) (*أندرويد فقط*) – ينعم دوران الخريطة بـ [حركة تدريجية](https://en.wikipedia.org/wiki/Kalman_filter)، مما يقلل من التحولات المفاجئة في الموقع. هذا يسبب تأخيرًا صغيرًا (*أقل من ثانية واحدة*).

<!-- - [<Translate android="true" ids="use_magnetic_sensor"/>](../map/interact-with-map.md#rotate-by-compass) (*Android only*) – Uses your device’s [magnetic sensor](https://en.wikipedia.org/wiki/Kalman_filter) to stabilize map rotation, reducing abrupt changes. This also introduces a slight delay.-->

- **<Translate android="true" ids="tap_on_map_to_hide_interface"/>** (*أندرويد فقط*) – انقر على مساحة فارغة على الخريطة لإخفاء أزرار التحكم والأدوات، مما يزيد من رؤية الخريطة. انقر على صف الإعداد لاختيار أشرطة النظام التي يتم إخفاؤها أيضًا: *<Translate android="true" ids="fullscreen_mode_status_bar"/>* (<Translate android="true" ids="fullscreen_mode_status_bar_descr"/>؛ متوقف افتراضيًا) و*<Translate android="true" ids="fullscreen_mode_navigation_bar"/>* (<Translate android="true" ids="fullscreen_mode_navigation_bar_descr"/>؛ مفعّل افتراضيًا). اسحب من حافة الشاشة لإظهار الأشرطة المخفية للحظة، وانقر على الخريطة مرة أخرى لإعادة كل شيء. عند إخفاء شريط الحالة على جهاز به فتحة للكاميرا، تملأ الخريطة منطقة الفتحة. تنطبق الإعدادات على الملف الشخصي الحالي، وبعد إغلاقها يمكنك تحديد *<Translate android="true" ids="apply_to_all_profiles"/>*.

- [<Translate android="true" ids="do_not_use_animations"/>](../map/interact-with-map.md#remove-animations) (*أندرويد فقط*) – تعطيل الرسوم المتحركة في وضع الملاحة لانتقالات أسرع للشاشة.



## إعدادات الملاحة {#navigation-settings}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">

اذهب إلى: *<Translate android="true" ids="shared_string_menu,configure_profile,routing_settings_2"/>*

![إعدادات الملاحة أندرويد](@site/static/img/navigation/navigation_settings_overview_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

اذهب إلى: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,routing_settings_2"/>*  

![إعدادات الملاحة iOS](@site/static/img/navigation/navigation_settings_overview_2_ios.png)

</TabItem>

</Tabs>

للحصول على نظرة عامة مفصلة على خيارات الملاحة، راجع مقال [إعدادات الملاحة](../navigation/guidance/navigation-settings.md)، الذي يشرح كيفية تكوين OsmAnd للحصول على تجربة ملاحة مثالية.

- [نوع الملاحة](../navigation/guidance/navigation-settings.md#navigation-type) - اختر وضع الملاحة المناسب بناءً على طريقة سفرك وتوفر الإنترنت.

- [معلمات المسار](../navigation/guidance/navigation-settings.md#route-parameters) - حدد كيفية حساب OsmAnd للمسارات، بما في ذلك تفضيلات تجنب طرق معينة أو تحديد أنواع المسارات.

- [تنبيهات الشاشة](../navigation/guidance/navigation-settings.md#screen-alerts) - قم بتمكين *أداة التنبيهات* لعرض إشعارات في الوقت الفعلي لحدود السرعة والمنعطفات وظروف الطريق المهمة الأخرى.

- [التوجيهات الصوتية](../navigation/guidance/navigation-settings.md#voice-prompts) - قم بتمكين التوجيه الصوتي لتلقي تعليمات الملاحة المنطوقة أثناء القيادة أو المشي على طول مسار محدد.

- [معلمات المركبة](../navigation/guidance/navigation-settings.md#vehicle-parameters) – قم بتكوين الإعدادات الخاصة بالمركبة مثل السرعة القصوى وارتفاع المركبة لضمان توجيه دقيق وتجنب الطرق المحظورة.

- [تخصيص خط المسار](../navigation/guidance/navigation-settings.md#customize-route-line) – اضبط لون وعرض ونمط خط المسار المعروض على الخريطة لتحسين الرؤية أثناء الملاحة.

- [الخريطة أثناء الملاحة](../navigation/guidance/navigation-settings.md#map-during-navigation) – عرض الموقع في الوقت الفعلي على الخريطة، وتتبع التقدم على طول المسار، وتحسين التوجيه باستخدام المعالم.

- [توجيه المسار المفصل](../navigation/guidance/navigation-settings.md) – تحسين الملاحة منعطفًا بمنعطف عن طريق محاذاة مسارك مع الطرق المرسومة على الخريطة. الإعدادات المتاحة: *اسأل في كل مرة* أو *دائمًا*.

:::info
لا توجد إعدادات ملاحة في ملف تعريف *تصفح الخريطة*.  
:::


## تكوين الخريطة {#configure-map}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">

- *<Translate android="true" ids="shared_string_menu,configure_profile,configure_map"/>*  
- *<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles"/>* *→ تكوين الخريطة*

![إعدادات تهيئة الخريطة للملفات الشخصية أندرويد](@site/static/img/personal/profiles/profile_configure_map_1_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

اذهب إلى: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,configure_map"/>*  

![إعدادات تهيئة الخريطة للملفات الشخصية iOS](@site/static/img/personal/profiles/profile_configure_map_ios.png)

</TabItem>

</Tabs>

تتيح لك قائمة [<Translate android="true" ids="configure_map"/>](../map/configure-map-menu.md) تخصيص إعدادات عرض الخريطة للملف الشخصي المحدد، مما يتيح تصورًا أفضل لعناصر الخريطة الرئيسية.  

باستخدام هذه القائمة، يمكنك:

- **تسليط الضوء على عناصر الخريطة المهمة**، بما في ذلك [النقاط المفضلة](../personal/favorites.md)، [علامات الملاحة](../personal/markers.md)، أو [نقاط الاهتمام](../map/point-layers-on-map.md#points-of-interest-pois) الخاصة على الخريطة.

- **عرض مسارات وملفات GPX محددة**، بما في ذلك مسارات الطرف الثالث للملاحة أو التحليل.

- **تراكب طبقات خريطة إضافية**، مثل [معلومات التضاريس](../plugins/topography.md)، **صور الأقمار الصناعية**، أو [خرائط نقطية](../map/raster-maps.md) أخرى متاحة.

- **تمكين تصور وسائل النقل العام**، وعرض [المسارات والمحطات](../map/public-transport.md) لتخطيط أفضل للرحلات.

- **ضبط مظهر الخريطة** عن طريق تحديد [نمط خريطة](../map/map-styles.md) مختلف ليناسب احتياجاتك.


## تكوين الشاشة {#configure-screen}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">  

- اذهب إلى: *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*  
- اذهب إلى: *القائمة ← الإعدادات ← ملف تعريف التطبيق ← تكوين الشاشة*

![قائمة تهيئة الشاشة](@site/static/img/widgets/configure_screen_overview_1-1_andr.png)  ![قائمة تهيئة الشاشة](@site/static/img/widgets/configure_screen_overview_3_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

اذهب إلى: *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*  

![قائمة تهيئة الشاشة](@site/static/img/widgets/configure_screen_overview_ios_1.png)  ![قائمة تهيئة الشاشة](@site/static/img/widgets/configure_screen_overview_ios_2.png)

</TabItem>

</Tabs>

[<Translate android="true" ids="map_widget_config"/>](../widgets/configure-screen.md) هي قائمة تتيح لك تكوين الأدوات للملف الشخصي المحدد ليتم عرضها على الخريطة. على هذه الشاشة، يمكنك تمكين وتكوين الأدوات [المعلوماتية](../widgets/info-widgets.md) و[الملاحية](../widgets/nav-widgets.md)، بالإضافة إلى عناصر أخرى.


## مظهر الملف الشخصي {#profile-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">

اذهب إلى: *<Translate android="true" ids="shared_string_menu,configure_profile,profile_appearance"/>*

![مظهر الملفات الشخصية](@site/static/img/personal/profiles/profile_appearance_1_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

اذهب إلى: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,profile_appearance"/>*  

![مظهر الملفات الشخصية](@site/static/img/personal/profiles/profile_appearance_1_ios_new.png)

</TabItem>

</Tabs>

تتيح لك إعدادات **مظهر الملف الشخصي** تخصيص اسم ملفك الشخصي وتمثيله المرئي. يمكنك أيضًا تعديل مظهر [موقعي](#my-location-appearance) هنا. بينما يجب أن يكون *اسم الملف الشخصي* فريدًا، يمكن أن تكون *الأيقونات* و*الألوان* هي نفسها عبر ملفات شخصية مختلفة. سيتم تطبيق هذه التغييرات عبر أجزاء مختلفة من التطبيق، مثل قائمة [إعداد المسار](../navigation/setup/route-navigation.md).


## مظهر موقعي {#my-location-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">

اذهب إلى: *<Translate android="true" ids="shared_string_menu,configure_profile,profile_appearance"/>*

![مظهر موقعي](@site/static/img/personal/profiles/location_appearance_andr.png)

تتيح لك إعدادات **مظهر موقعي** تخصيص كيفية عرض موقعك على الخريطة، سواء عند الثبات (الراحة) أو أثناء الحركة (الملاحة). يتم اكتشاف الحركة بواسطة نظام التشغيل عندما تكون سرعة الجهاز **أكبر من الصفر**.

</TabItem>

<TabItem value="ios" label="iOS">

اذهب إلى: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,profile_appearance"/>*  

![مظهر موقعي](@site/static/img/personal/profiles/location_appearance_2_ios_new.png)

تتيح لك إعدادات **مظهر موقعي** تخصيص كيفية عرض موقعك على الخريطة، سواء عند الثبات (الراحة) أو أثناء الحركة (الملاحة). يتم اكتشاف الحركة بواسطة نظام التشغيل عندما تكون سرعة الجهاز **أكبر من الصفر**.

استخدم **<Translate ios="true" ids="icon_size"/>** لضبط حجم أيقونة موقعي بشكل مستقل عن حجم نص التطبيق. يمكنك تعيين أحجام مختلفة لوضعي الراحة والملاحة. يمكن ضبط الحجم من 50% إلى 300% (50، 75، 100، 125، 150، 200، 250، 300%). القيمة الافتراضية هي 100%. انقر على حجم الأيقونة لفتح إعدادات الحجم، ثم استخدم الشريط المنزلق أو أزرار الخطوة + / – لتغيير القيمة. استخدم **<Translate ios="true" ids="reset_to_default"/>** للعودة إلى 100%.

</TabItem>

</Tabs>


### زاوية العرض ونصف قطر الموقع {#view-angle-and-location-radius}

يمكنك تخصيص العناصر المرئية المتعلقة بموقعك وتطبيقها بشكل منفصل أو معًا لمواضع **الراحة** و**الملاحة**. لكل من الوضعين ثنائي الأبعاد وثلاثي الأبعاد، يتم عرض *زاوية العرض* و*نصف قطر الموقع* بنفس اللون المحدد [لملف تعريف الملاحة](#profile-appearance)، مباشرة أسفل أيقونة [موقعي](../map/interact-with-map.md#my-position-and-zoom).

- **<Translate android="true" ids="view_angle"/>** – يعرض منطقة **على شكل مخروط** تشير إلى الاتجاه الذي تواجهه حاليًا.  
- **<Translate android="true" ids="location_radius"/>** – يعرض منطقة **دائرية** حول أيقونتك، تمثل دقة موقعك الحالي.


### أيقونات ثلاثية الأبعاد مخصصة {#custom-3d-icons}

للحصول على تجربة أكثر تخصيصًا، يمكنك إنشاء وإضافة **أيقونات ثلاثية الأبعاد مخصصة** إلى OsmAnd.  

***كيفية إضافة أيقونة موقع ثلاثية الأبعاد مخصصة:***

1. **إنشاء نموذج ثلاثي الأبعاد**. صمم أيقونتك بتنسيقات [MTL و OBJ](https://en.wikipedia.org/wiki/Wavefront_.obj_file).

2. **دمج النموذج في OsmAnd:**  
   - قم بتطوير [ملحق مخصص](../plugins/custom.md) باستخدام [مثال الملحق](https://osmand.net/uploads/plugins/model.plugin/1/model.plugin-1.osf) المقدم.  
   - ضع ملفات الأيقونة ثلاثية الأبعاد في المسارات التالية:  

     `..osmand/models/icon_folder_name/custom_3d_file.mtl`  
     `..osmand/models/icon_folder_name/custom_3d_file.obj`

   - بدلاً من ذلك، انسخ ملفات **MTL و OBJ** مباشرة إلى مجلد OsmAnd باستخدام نفس بنية الدليل.  

### أوضاع اتجاه الخريطة {#map-orientation-modes-my-location}

يمكنك التحكم في كيفية تصرف أيقونة **موقعي** باستخدام [أوضاع اتجاه الخريطة](../widgets/map-buttons.md#compass) المختلفة.  

- إذا كانت أيقونة الموقع **تهتز أو تدور** أثناء الثبات، فانتقل من **وضع اتجاه الحركة** ([تدوير الخريطة حسب الاتجاه](../map/interact-with-map.md#rotate-map-by-bearing)) إلى وضع آخر.  
- اضبط الإعدادات الإضافية في *القائمة ← الإعدادات ← ملفات تعريف التطبيق ← مظهر الملف الشخصي ← خيارات*.
- تعرف على المزيد حول تتبع الاتجاه والاتجاه في قسم [أداة الاتجاه](../widgets/nav-widgets#bearing-widget).  


## تخصيص واجهة المستخدم {#ui-customization}

<InfoAndroidOnly />

:::note للملحقات غير المستخدمة
لإخفاء جميع معلمات التحكم في [الملحقات](../plugins/index.md#configure-plugin) غير المستخدمة، قم بتعطيلها.
:::

*<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles,ui_customization"/>*

![تخصيص واجهة المستخدم للملف الشخصي أندرويد](@site/static/img/personal/profiles/profile_ui_customization_android.png)  

باستخدام ميزة تخصيص واجهة المستخدم، يمكنك ضبط عدد العناصر في الإجراءات مثل [<Translate android="true" ids="shared_string_drawer"/>](../start-with/main-menu.md#customize-advanced-use-of-android)، [<Translate android="true" ids="configure_map"/>](../map/configure-map-menu.md) و [<Translate android="true" ids="context_menu_actions"/>](../map/map-context-menu.md). يمكن العثور على معلومات حول عدد العناصر المضافة من إجمالي العناصر الممكنة تحت عنوان كل ميزة.


### القائمة الجانبية (Drawer) {#drawer}

![القائمة الجانبية للملف الشخصي أندرويد](@site/static/img/personal/profiles/profile_drawer_moving_android.png)  ![إعادة تعيين الملف الشخصي أندرويد](@site/static/img/personal/profiles/profile_drawer_reset_item_android.png)  

- **العناصر المرئية الرئيسية** - في قسم *تخصيص واجهة المستخدم*، يمكنك *إعادة ترتيب وإخفاء واستعادة* العناصر من [القائمة الجانبية](../start-with/main-menu.md#customize-advanced-use-of-android) لتتناسب مع تفضيلاتك.

- **<Translate android="true" ids="reset_to_default"/>** - يستعيد *القائمة الأصلية للعناصر* في القائمة الجانبية، ويلغي أي تخصيصات على الفور.

- **<Translate android="true" ids="copy_from_other_profile"/>** - يسمح لك بنسخ *تخطيط القائمة الجانبية* من ملف شخصي آخر في OsmAnd للحفاظ على إعداد متسق عبر الملفات الشخصية.

### تكوين الخريطة {#configuring-the-map}

![قائمة تهيئة الخريطة للملف الشخصي أندرويد](@site/static/img/personal/profiles/profile_configure_map_visible_andr.png) ![قائمة تهيئة الخريطة للملف الشخصي أندرويد](@site/static/img/personal/profiles/profile_configure_map_show_andr.png)

- **قائمة تكوين الخريطة** - في قسم *تخصيص واجهة المستخدم*، يمكنك *إعادة ترتيب أو إخفاء العناصر* من [قائمة تكوين الخريطة](../map/configure-map-menu.md)، مما يتيح الوصول السريع إلى الإعدادات المستخدمة بشكل متكرر.

- **<Translate android="true" ids="reset_to_default"/>** - يستعيد *قائمة العناصر الأصلية* في قائمة تكوين الخريطة، ويزيل أي تغييرات.

- **<Translate android="true" ids="copy_from_other_profile"/>** - ينسخ *تخطيط قائمة تكوين الخريطة* من ملف شخصي آخر في OsmAnd.


### إجراءات قائمة السياق {#context-menu-actions}

![القائمة السياقية للملف الشخصي أندرويد](@site/static/img/personal/profiles/profile_context_menu_visible_andr.png)  ![إعادة تعيين قائمة تهيئة الخريطة للملف الشخصي أندرويد](@site/static/img/personal/profiles/profile_context_menu_hidden_2_andr.png)

- **قائمة سياق الخريطة** - في قسم تخصيص واجهة المستخدم، يمكنك إعادة ترتيب أو إخفاء العناصر في [قائمة سياق الخريطة](../map/map-context-menu.md) لتحسين الوصول إلى الميزات المستخدمة بشكل متكرر.

- **<Translate android="true" ids="reset_to_default"/>** – يستعيد *قائمة العناصر الافتراضية* في قائمة سياق الخريطة، ويعيد أي تعديلات على الفور.

- **<Translate android="true" ids="copy_from_other_profile"/>** – ينسخ *ترتيب قائمة السياق* من ملف شخصي آخر في OsmAnd للحفاظ على الاتساق عبر الملفات الشخصية المختلفة.


## إعدادات الملحقات {#plugin-settings}

:::caution الوصول إلى إعدادات الملحقات
للوصول إلى إعدادات الملحق، يجب عليك أولاً [**تمكين الملحق**](../plugins/index.md#enable--disable) في *قسم الملحقات في القائمة الرئيسية*.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">

اذهب إلى: *<Translate android="true" ids="shared_string_menu,shared_string_settings,application_profiles,plugin_settings"/>*  

![إعدادات ملحقات الملف الشخصي أندرويد](@site/static/img/personal/profiles/profile_plugins_1_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

اذهب إلى: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,plugins_menu_group"/>*

![إعدادات ملحقات الملف الشخصي iOS](@site/static/img/personal/profiles/profile_plugins_1_ios.png)

</TabItem>

</Tabs>

تفتح الملحقات ميزات إضافية للتطبيق ويمكن أن تكون [مدفوعة أو مجانية](../plugins/index.md#purchase). بعض الملحقات لها [إعداداتها](../plugins/index.md#plugin-settings) الخاصة، والبعض الآخر لا. يمنحك OsmAnd إمكانية تكوين الملحقات لكل ملف شخصي على حدة.


- **تسجيل الرحلة**. يفتح هذا العنصر [إعدادات تسجيل الرحلة](../plugins/trip-recording.md#recording-settings) للملف الشخصي المحدد، حيث يمكنك اختيار أي معلمات لتسجيل رحلاتك.

- **الطقس**. تتيح لك طبقات خريطة [الطقس](../plugins/weather.md#weather-settings) التفاعلية مراقبة درجة الحرارة وضغط الهواء وتغطية السحب وسرعة الرياح وهطول الأمطار في مدينتك أو أي مكان آخر على خريطة عالمية.

- **ملاحظات صوتية / فيديو** (*أندرويد فقط*). يفتح هذا العنصر [إعدادات ملحق الصوت والفيديو](../plugins/audio-video-notes.md#plugin-settings) للملف الشخصي المحدد. يوسع ملحق *ملاحظات الصوت/الفيديو* وظائف OsmAnd من خلال السماح لك بإنشاء ملاحظاتك بتنسيقات مختلفة مثل الصور أو الفيديو أو الصوت وربطها بموقع جغرافي أو الموقع الحالي.  

- **تحرير OpenStreetMap**. يفتح هذا العنصر [إعدادات ملحق تحرير OpenStreetMap](../plugins/osm-editing.md#settings) للملف الشخصي المحدد. باستخدام OsmAnd وملحق تحرير OSM، يمكنك المساهمة في OpenStreetMap.org عن طريق إنشاء أو تعديل نقاط الاهتمام، وإضافة أو التعليق على الملاحظات، وتحميل مسارات GPX المسجلة.

- **المستشعرات الخارجية**. عند النقر على عنصر في قسم *إعدادات الملحقات*، يتم فتح [إعدادات المستشعرات الخارجية](../plugins/external-sensors.md#sensor-settings) للملف الشخصي المحدد. يتيح لك ملحق المستشعرات الخارجية قراءة وتسجيل البيانات من المستشعرات الخارجية اللاسلكية وعرضها باستخدام الأدوات في تطبيق OsmAnd.

- **إمكانية الوصول** (*أندرويد فقط*). يفتح هذا العنصر [إعدادات ملحق إمكانية الوصول](../plugins/accessibility.md#plugin-settings) للملف الشخصي المحدد. تتيح لك إعدادات ملحق إمكانية الوصول تخصيص التطبيق وفقًا لاحتياجاتك. تتعلق جميع الإعدادات بعملية الملاحة ويتم تعيينها بشكل فردي لكل ملف شخصي.

- **تطوير OsmAnd**. تفتح هذه القائمة [إعدادات ملحق تطوير OsmAnd](../plugins/development.md#plugin-settings)، حيث يمكنك تكوين تطبيق OsmAnd لأغراض الاختبار أو استكشاف الميزات القادمة. هذه الإعدادات مخصصة للمطورين وليست مطلوبة للاستخدام العادي للتطبيق.  

  > ***يؤثر تغيير إعدادات ملحق تطوير OsmAnd على جميع الملفات الشخصية.***

- **ويكيبيديا**. تفتح هذه القائمة *[إعدادات ملحق ويكيبيديا](../plugins/wikipedia.md#wikipedia-settings)* للملف الشخصي المحدد. يمكنك تحديد اللغة التي سيتم عرض المقالات بها، واختيار ما إذا كنت تريد تنزيل الصور من ويكيبيديا، ومسح ذاكرة التخزين المؤقت للصور. يعزز وجود ويكيبيديا في رحلتك تجربتك من خلال توفير معلومات حول الأماكن التي تزورها. يعمل دون اتصال بالإنترنت ويعرض مقالات ويكيبيديا ذات الصلة مباشرة على الخريطة المتعلقة بنقاط الاهتمام.

- **مقاييس المركبة**. تفتح هذه القائمة *[إعدادات ملحق مقاييس المركبة](../plugins/vehicle-metrics.md#scanner-settings)*. يسمح لك بتوصيل ماسح OBD-II بـ OsmAnd.

- **متتبع سفن AIS** (أندرويد فقط). تفتح هذه القائمة *[إعدادات ملحق متتبع سفن AIS](../plugins/ais-tracker.md#plugin-settings)*. يسمح لك هذا الملحق بتوصيل متتبع AIS بـ OsmAnd.



## الإجراءات {#actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">

![إعدادات إجراءات الملفات الشخصية أندرويد](@site/static/img/personal/profiles/profile_actions_settings_android.png)  

</TabItem>

<TabItem value="ios" label="iOS">

![إعدادات إجراءات الملفات الشخصية iOS](@site/static/img/personal/profiles/profile_actions_settings_ios.png)  

</TabItem>

</Tabs>

الإجراءات مع الملف الشخصي المحدد:  

- [تصدير الملف الشخصي](https://osmand.net/docs/user/personal/import-export#export) - تصدير جميع إعدادات الملف الشخصي المحدد بتنسيق OSF.

- **نسخ من ملف شخصي آخر** - ينسخ جميع الإعدادات من ملف شخصي آخر موجود في تطبيق OsmAnd الخاص بك.

- **إعادة التعيين إلى الافتراضي** - يعيد جميع الإعدادات إلى الحالة الأولية.

- **حذف الملف الشخصي**:
    - هذا الإجراء متاح فقط لنظام *أندرويد* وفقط *لملف شخصي مخصص*.
    - لا يمكن حذف الملفات الشخصية الافتراضية.
    - لإضافة ملف شخصي، اذهب إلى *القائمة ← الإعدادات ← ملفات تعريف التطبيق ← + ملف شخصي جديد*.


## مقالات ذات صلة {#related-articles}

- [إدارة المسارات](../personal/tracks/manage-tracks.md#import--export-track)
- [سجل البحث](../search/search-history.md#export-and-share)
- [مخططات لوحة الألوان](../personal/color-palette-schemes.md)