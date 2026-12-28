---
source-hash: 95d7b481780f235f84194554d56792e2297df65897a0882939589fe8832a02d5
sidebar_position: 7
title:  الإجراء السريع (الأزرار المخصصة)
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

أداة الإجراء السريع هي عنصر واجهة مستخدم تفاعلي يوفر وصولاً سريعًا إلى الوظائف أو الإجراءات الرئيسية دون فتح إعدادات إضافية. توضع هذه الأداة على شاشة الخريطة الرئيسية وتسمح بتبسيط وتسريع التفاعل مع التطبيق، مما يجعله أكثر ملاءمة وكفاءة.  

![أداة الإجراء السريع](@site/static/img/widgets/quick_action_widget.png)


## أداة الإجراء السريع {#quick-action-widget}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">  

اذهب إلى: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,configure_screen_quick_action"/>*

![أداة الإجراء السريع_أندرويد](@site/static/img/widgets/quick_action_widget_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

اذهب إلى: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,configure_screen_quick_action"/>*

![أداة الإجراء السريع_iOS](@site/static/img/widgets/quick_action_widget_ios.png)

</TabItem>

</Tabs>

لاستخدام زر الإجراء السريع، يجب عليك تمكين هذه الأداة أولاً.  

<!--
- To open the Quick action menu, just tap the button.
- By default, the Quick action button will appear on the right corner (above the zoom buttons), but it can be moved to any part of the screen by long tapping it. -->


### إضافة وحذف الإجراءات {#add-and-delete-actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">

اذهب إلى: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,configure_screen_quick_action"/> → انقر على حذف (أيقونة سلة المهملات في الزاوية اليمنى العليا) → حدد الإجراءات*

![إضافة أداة الإجراء السريع_أندرويد](@site/static/img/widgets/quick_action_widget_andr.png)  ![زر مخصص أندرويد](@site/static/img/widgets/add_action_screen_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

اذهب إلى: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,configure_screen_quick_action"/>  → انقر على تعديل (أيقونة القلم في الزاوية اليمنى العليا) → حدد الإجراءات*

![إضافة أداة الإجراء السريع_iOS](@site/static/img/widgets/quick_action_widget_2_ios.png) ![زر مخصص iOS](@site/static/img/widgets/add_action_screen_ios.png)

</TabItem>

</Tabs>

يتم تنظيم جميع الإجراءات في قائمة **إضافة إجراء** وتجميعها حسب النوع. يمكن العثور على قائمة كاملة بالإجراءات وأوصافها في قسم [أنواع الإجراءات](#action-types).

يمكنك تعيين [إجراء واحد أو أكثر](#action-types) لزر الإجراء السريع. هناك طريقتان لإضافة الإجراءات.

- **في شاشة الإعدادات**. حدد زرًا من القائمة، وانقر على زر&nbsp;  "**＋**"  &nbsp; . تحتاج إلى تحديد [نوع الإجراء](#action-types) أولاً، ثم تغيير اسمه و[معلماته](#action-parameters).
- **في لوحة زر الإجراء السريع**. انقر على *زر الإجراء السريع* على شاشة الخريطة. في نهاية القائمة، على آخر شاشة في اللوحة، يوجد مربع "**＋**"  &nbsp;*إضافة إجراء*. انقر عليه وحدد إجراءً من [قائمة الأنواع](#action-types).


:::note

- يجب أن يكون لكل إجراء اسم فريد.
- يتم إنشاء الشاشات، المسماة رقميًا شاشة 1، شاشة 2، إلخ، تلقائيًا عندما يزيد عدد الإجراءات في القائمة إلى 6 عناصر.

:::


### معلمات الإجراء {#action-parameters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">  

![ترتيب أداة الإجراء السريع_أندرويد](@site/static/img/widgets/quick_action_widget_android_order.png)

</TabItem>

<TabItem value="ios" label="iOS">

![ترتيب أداة الإجراء السريع_iOS](@site/static/img/widgets/quick_action_widget_ios_order.png)

</TabItem>

</Tabs>

يتم تجميع الإجراءات المخصصة لزر الإجراء السريع في شاشات. يتم فتح مجموعات الإجراءات هذه عند النقر على هذا الزر على الخريطة. يتم إنشاء شاشات جديدة تلقائيًا عندما تتجاوز قائمة الإجراءات *6 عناصر*. يمكنك إعادة ترتيب الإجراءات لتناسب تفضيلاتك باتباع الخطوات التالية:  

**لأندرويد**.

1. عبر شاشة الإعدادات:

    - اذهب إلى *<Translate android="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,configure_screen_quick_action"/>*.
    - استخدم *الضغط والسحب* على أيقونة الخطين العموديين لإعادة ترتيب الإجراءات.

2. عبر قائمة الإجراء السريع:

    - افتح قائمة الإجراء السريع، ثم انقر مطولاً على *إضافة إجراء*.
    - استخدم *الضغط والسحب* على أيقونة الخطين العموديين لإعادة ترتيب الإجراءات.  

**لـ iOS**.

- انتقل إلى *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,configure_screen_quick_action"/>*.
- انقر على *تعديل* (أيقونة القلم)، ثم *اضغط واسحب* على أيقونة الخطوط العمودية الثلاثة لإعادة ترتيب الإجراءات.

:::info ملاحظة
بعض الإجراءات مثل *مصدر الخريطة*، *نمط الخريطة*، *طبقة علوية*، *طبقة سفلية*، *نظام ألوان التضاريس*، و*إضافة ملف شخصي* يمكن تعيينها كحلقة. كل نقرة على الزر تدور عبر الطبقات المحددة. يمكن إظهار مربع حوار مؤقت للاختيار يدويًا من القائمة، أو إخفاؤه للتبديل بالترتيب المحدد.
:::


## الأزرار على الشاشة {#buttons-on-the-screen}

### الأزرار المخصصة {#custom-buttons}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">

اذهب إلى: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,custom_buttons"/> →*&nbsp;  "**＋**"  &nbsp;*→ <Translate android="true" ids="add_button"/>*  

![زر مخصص أندرويد](@site/static/img/widgets/custom_button_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">

اذهب إلى: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,custom_buttons"/> →*&nbsp;  "**＋**"  &nbsp;*→ <Translate ios="true" ids="add_button"/>*  

![زر مخصص iOS](@site/static/img/widgets/custom_button_ios.png)  

</TabItem>

</Tabs>

**الأزرار المخصصة** هي أزرار إضافية على الخريطة تعمل بنفس طريقة زر *الإجراء السريع*. يمكنك إنشاء زر بإجراء واحد أو أكثر وعرضه على شاشة الخريطة.  توجد الأزرار المخصصة في قائمة *إعداد الشاشة → الأزرار → الأزرار المخصصة*. لكل زر قائمة إجراءات مستقلة عن الملف الشخصي ويجب أن يكون له ***اسم*** فريد، ومع ذلك، يمكن تشغيل/إيقاف الزر بشكل فردي لكل **ملف شخصي**.

جميع [الإجراءات](#action-types) المتاحة مطابقة لتلك التي يمكن تطبيقها على الإجراء السريع الافتراضي. يمكن تكوين الأزرار المخصصة كأزرار ***إجراء واحد***، والتي تطبق الإجراء المحدد فور النقر عليها، دون الحاجة إلى التنقل عبر قائمة إضافية.

### مظهر الزر {#button-appearance}

<InfoAndroidOnly/>

![مظهر زر الإجراء السريع](@site/static/img/widgets/qa_button_appearance_andr.png)

يمكنك تعديل مظهر أزرار الإجراء السريع من خلال: *القائمة → إعداد الشاشة → الأزرار المخصصة → الإجراء السريع → قائمة النقاط الثلاث → المظهر*. يوفر هذا الإعداد خيارات لتخصيص حجم الزر وشكله وأيقونته وشفافية الخلفية، مما يوفر تحكمًا أكبر في كيفية ظهور الأزرار على شاشتك.  

للحصول على إعدادات تخصيص مفصلة، راجع مقال [إعداد الشاشة](../widgets/configure-screen.md#button-appearance)، حيث يمكنك معرفة كيفية ضبط مظهر كل زر ليتناسب مع تفضيلاتك.

### تغيير موضع الزر {#change-button-position}

تظهر أداة *الإجراء السريع* في الزاوية السفلية من شاشة الخريطة عند تمكينها لأول مرة. يمكنك نقل الأداة إلى أي جزء من الشاشة عن طريق الضغط والسحب. لوضع الأزرار بدقة على شاشة الخريطة، يتم محاذاتها تلقائيًا إلى أقرب موضع شبكة غير مرئي عند سحبها.

- **المظهر الأولي**. بشكل افتراضي، توضع أداة الإجراء السريع في الزاوية اليمنى السفلية من واجهة الخريطة.

    ![عرض أداة الإجراء السريع](@site/static/img/widgets/quick_action_widget_view.png)

- **نقل الأداة**. بالضغط المطول والسحب على الأداة، يمكنك إعادة وضعها على الشاشة، مع محاذاة تلقائية للأعمدة والصفوف.  

    ![النقر على أداة الإجراء السريع](@site/static/img/widgets/quick_action_widget_tap.png)

- **الموضع الجديد**. بمجرد نقلها، ستبقى الأداة في موضعها الجديد على شاشة الخريطة حتى يتم تعديلها يدويًا مرة أخرى.

    ![نقل أداة الإجراء السريع](@site/static/img/widgets/quick_action_widget_move.png)

- **أزرار [مخصصة](#custom-buttons) متعددة**. يمكنك إضافة أزرار إجراء سريع متعددة إلى شاشة الخريطة. يمكن أيضًا تخصيص هذه الأزرار وإعادة وضعها بشكل فردي باستخدام نفس طريقة السحب والإفلات.

    ![نقل أداة الإجراء السريع](@site/static/img/widgets/quick_action_widget_multi.png)

### تخطيط الشبكة للأزرار {#grid-layout-for-buttons}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">  

![شبكة للأزرار_v_أندرويد](@site/static/img/widgets/grid_buttons_v_and.png) 

![شبكة للأزرار_h_أندرويد](@site/static/img/widgets/grid_buttons_h_1_and.png)

</TabItem>

<TabItem value="ios" label="iOS">

![شبكة للأزرار_v_iOS](@site/static/img/widgets/grid_buttons_v_ios.png) 

![شبكة للأزرار_h_iOS](@site/static/img/widgets/grid_buttons_h_1_ios.png)

</TabItem>

</Tabs>

[أزرار الخريطة](../widgets/map-buttons.md#overview) يتم ترتيبها تلقائيًا باستخدام تخطيط شبكة. يتم تعيين كل زر إلى إحدى الزوايا الأربع للشاشة (*أعلى يسار*، *أعلى يمين*، *أسفل يسار*، *أسفل يمين*). إذا لم يكن هناك مساحة كافية في الزاوية المعينة، يتم محاذاة الأزرار أفقيًا أو رأسيًا، اعتمادًا على اتجاه الشاشة.

يساعد هذا التخطيط في الحفاظ على اتساق الأزرار بصريًا وتجنب التداخل. على سبيل المثال، على شاشة أفقية، ستُرتب الأزرار في الزاوية اليمنى أفقيًا في أسفل الشاشة، بينما على شاشة رأسية ستمتد رأسيًا لأعلى أو لأسفل حسب الحاجة.

تتكيف الشبكة مع الواجهة المحيطة وتعيد وضع الأزرار عند الحاجة، مما يضمن بقاءها مرئية ولا تتداخل مع العناصر الأخرى على الشاشة. عند إضافة أو إزالة أو إعادة ترتيب الأدوات أو اللوحات، يتم تحديث التخطيط وفقًا لذلك بحيث يبقى ترتيب الأزرار متسقًا ولا يختبئ أي عنصر.

[الملفات الشخصية المستوردة](https://osmand.net/docs/user/personal/import-export#export) من جهاز آخر يتم تعديلها لتتناسب مع تخطيط الشبكة، مع الحفاظ على مواضع الأزرار الصحيحة عبر أحجام الشاشات والمنصات المختلفة.


## أنواع الإجراءات {#action-types}

### إعداد الخريطة {#configure-map}

| الإجراء | الوصف |
|:-------------|:-------------|
| إظهار / إخفاء <br/> [**المسارات**](../map/vector-maps.md#routes) | يمكنك تحديد أنواع المسارات لتمكين أو تعطيل عرضها. <br/> بعض المسارات لها إعدادات إضافية. بشكل افتراضي، إذا لم تحدد أي شيء في قائمة [إعداد الخريطة](../map/configure-map-menu.md)، فسيتم تعيين نوع المسار الأول من القائمة، وإلا فسيتم تعيين نوع من اختيارك. يمكنك قراءة المزيد في مقال [المسارات](../map/routes/index.md). <br/> - ***مسارات الدراجات***  &nbsp;(*المسار*، *شبكات العقد*) <br/> - ***مسارات الدراجات الجبلية***  &nbsp;(*مقياس MTB*، *IMBA*) <br/> - ***مسارات المشي لمسافات طويلة***  &nbsp;(*OSMC*، *الانتماء للشبكة*، *شبكات العقد*) <br/> - ***درجة صعوبة مسارات المشي لمسافات طويلة***  &nbsp;(*مقياس SAC*، *مقياس CAI*) <br/> - ***منحدرات التزلج*** <br/> - ***مسارات الخيل*** <br/> - ***رياضات المياه البيضاء*** <br/> - ***مسارات الجري*** <br/> - ***مسارات اللياقة البدنية*** <br/> - ***مسارات السفر***  &nbsp;(*المسارات*، *كتب السفر*، *النقاط*) <br/> |
| إظهار / إخفاء <br/> [**طبقات التضاريس**](../plugins/topography.md#overview) | يتم عرض جميع بيانات التضاريس كطبقات خريطة منفصلة. يمكنك تبديل رؤية هذه الطبقات بسرعة باستخدام الإجراء السريع. <br/> - ***خطوط الكنتور*** <br/> - ***التضاريس***  &nbsp;(*اعتمادًا على الطبقة المحددة في قائمة [إعداد الخريطة](../map/configure-map-menu.md)*، *سيتم عرض تظليل التلال*، *أو المنحدر*، *أو الارتفاع*.) |
| تغيير <br/> [**نظام ألوان التضاريس**](../plugins/topography.md#modify-color-scheme) | يسمح لك بتحديد لوحة ألوان واحدة أو أكثر من قائمة اللوحات الموجودة، والتي ستتغير عند النقر على الزر. |
| إظهار / إخفاء <br/> [**طبقات الطقس**](../plugins/weather.md#weather-layers) | يتم عرض جميع بيانات الطقس كطبقات خريطة منفصلة. باستخدام الإجراء السريع، يمكنك الوصول السريع لتبديل رؤية هذه الطبقات على الخريطة. <br/> - ***طبقة هطول الأمطار*** <br/> - ***طبقة السحب*** <br/> - ***طبقة الضغط الجوي*** <br/> - ***طبقة الرياح*** <br/> - ***طبقة رسوم متحركة الرياح*** <br/> - ***طبقة درجة الحرارة*** <br/> هناك أيضًا **طبقات الطقس** — مفتاح رئيسي لجميع طبقات الطقس النشطة. يقوم بإيقاف جميع طبقات الطقس المفعلة حاليًا دفعة واحدة. عند إعادة تشغيلها، يستعيد نفس مجموعة الطبقات التي كانت نشطة سابقًا. |
| فتح <br/> [**شاشة الطقس**](../plugins/weather.md) | يفتح شاشة توقعات [*الطقس*](../plugins/weather.md#weather-forecast-screen) مع المعلومات التفصيلية. |
| إظهار / إخفاء <br/> [**المفضلة**](../map/point-layers-on-map.md#favorites) | إظهار أو إخفاء النقاط المفضلة على الخريطة. |
| <Translate android="true" ids="quick_action_verb_show_hide"/> <br/> [**<Translate android="true" ids="quick_action_all_tracks"/>**](../personal/tracks/manage-tracks.md#track-menu) | إظهار أو إخفاء آخر المسارات المرئية على الخريطة. |
| <Translate android="true" ids="quick_action_verb_show_hide"/> <br/> [**<Translate android="true" ids="shared_string_tracks"/>**](../personal/tracks/manage-tracks.md#track-menu) | إظهار أو إخفاء مسار واحد أو أكثر على الخريطة. <br/> - *<Translate android="true" ids="confirm_every_run"/>*. يؤدي النقر على الإجراء إلى فتح قائمة المسارات، حيث يمكنك إظهار أو إخفاء مسار واحد أو أكثر منها. <br/> - *<Translate android="true" ids="shared_string_select"/>*. انقر على *<Translate android="true" ids="select_tracks"/>* واختر مسارًا واحدًا أو أكثر، بما في ذلك المسار الذي يتم تسجيله حاليًا. تؤدي نقرة واحدة إلى عرض المسارات المحددة على الخريطة، والنقرة التالية تخفيها. إذا لم يتبقَّ أي من المسارات المحددة، يؤدي النقر على الإجراء إلى فتح قائمة المسارات. <br/> - يتم إنشاء اسم الإجراء من اسم أول مسار محدد وعدد المسارات الأخرى، على سبيل المثال *اسم المسار +2*. يمكنك تغييره. <br/> - تتم إزالة المسارات المحذوفة من الإجراء تلقائيًا. |
| إظهار / إخفاء <br/> [**النقاط المهمة (POI)**](../map/point-layers-on-map.md#points-of-interest-pois) | تمكين أو تعطيل عرض طبقات النقاط المهمة مع الفئات المحددة على الخريطة.<br/>يمكنك تحديد فئات متعددة من النقاط المهمة. يحل الإجراء محل فئات النقاط المهمة المحددة من إعداد الخريطة دون استخدام الإجراءات السريعة.  |
| تغيير <br/> [**وضع الخريطة**](../map/vector-maps.md#map-mode) | وصول سريع للتبديل بين الوضعين النهاري والليلي. |
| تغيير <br/> [**<Translate ios="true" ids="quick_action_map_source_title"/>**](../map/raster-maps.md) | يسمح لك الزر بتعيين مصدر خريطة واحد أو قائمة من المصادر التي تتغير بشكل دائري عند النقر أو مع مربع حوار مؤقت. <br/> - *إظهار مربع حوار مؤقت*. يعرض مربع حوار بقائمة من الخرائط. <br/> - *عدم إظهار مربع حوار مؤقت*. تتغير مصادر الخريطة بترتيب محدد. <br/> - *الاسم المعروض* - *مصدر الخريطة* >. تشير ">" بعد اسم الخريطة إلى مصدر الخريطة المحدد حاليًا. <br/> - *الاسم المعروض* - > *مصدر الخريطة التالي*. تشير ">" قبل اسم الخريطة إلى ما سيكون عليه مصدر الخريطة المحدد التالي إذا تم تنفيذ الإجراء. <br/> - *ملاحظة*. لتغيير مصادر الخريطة في OsmAnd، يمكنك إما إعداد إجراء سريع واحد يسمح لك بالتبديل بين مصادر خرائط متعددة، أو إنشاء عدة إجراءات سريعة منفصلة، كل منها لمصدر خريطة معين. |
| إظهار / إخفاء <br /> [**النقل العام**](../map/vector-maps.md#transport) | تمكين أو تعطيل طبقة خريطة النقل العام <br /> - *نوع النقل*. عند النقر لأول مرة، يمكنك تحديد نوع واحد أو أكثر من أنواع النقل، بما في ذلك *محطات النقل*، *مسارات الحافلات والترولي باص والمكوكات*، *مسارات الترام والقطار*، *مسارات المترو*. |
| تغيير <br/> [**<Translate ios="true" ids="map_settings_over"/>**](../map/raster-maps.md) | إنشاء قائمة بمصادر الخرائط كطبقة علوية للخريطة والتنقل بينها. <br /> - *ملاحظة*. لتغيير الطبقات العلوية للخريطة في OsmAnd، يمكنك إما إعداد إجراء سريع واحد يسمح لك بالتبديل بين طبقات علوية متعددة، أو إنشاء عدة إجراءات سريعة منفصلة، كل منها لطبقة علوية معينة. |
| تغيير <br/> [**<Translate ios="true" ids="map_settings_under"/>**](../map/raster-maps.md) | إنشاء قائمة بمصادر الخرائط كطبقة سفلية للخريطة والتنقل بينها. <br /> - *ملاحظة*. لتغيير الطبقات السفلية للخريطة في OsmAnd، يمكنك إما إعداد إجراء سريع واحد يسمح لك بالتبديل بين طبقات سفلية متعددة، أو إنشاء عدة إجراءات سريعة منفصلة، كل منها لطبقة سفلية معينة.  |
| تغيير <br/> [**<Translate android="true" ids="quick_action_map_style"/>**](../map/map-styles.md#default-map-styles) | إنشاء قائمة بأنماط الخرائط للخرائط المتجهة والتنقل بينها. يمكنك إظهار أو إخفاء مربع حوار الاختيار: <br /> - *إذا تم إظهار المربع الحواري*، يمكنك اختيار أي نمط من القائمة. <br /> - *إذا تم إخفاء المربع الحواري*، يعمل الإجراء كمفتاح تبديل بنقرة واحدة (دورة فقط). <br /> عند الدوران، يظهر تسمية الإجراء السريع مع سهم (مثل > Nautical) النمط التالي للخريطة الذي سيتم تطبيقه عند النقر التالي، وليس النشط حاليًا. <br /> - *ملاحظة*. لتغيير أنماط الخريطة في OsmAnd، يمكنك إما إعداد إجراء سريع واحد يسمح لك بالتبديل بين طبقات علوية متعددة، أو إنشاء عدة إجراءات سريعة منفصلة، كل منها لنمط خريطة معين. |
| إظهار / إخفاء <br/> [**طبقة Mapillary**](../plugins/mapillary.md) | يسمح لك بعرض طبقات الخريطة مع صور على مستوى الشارع مقدمة من Mapillary. |
| <Translate android="true" ids="quick_action_verb_show_hide"/> <br/> [**<Translate android="true" ids="panoramax"/>**](../plugins/panoramax.md#quick-action) | يُظهر أو يُخفي طبقة Panoramax ذات الصور على مستوى الشارع على الخريطة (أندرويد فقط). |
| إظهار / إخفاء <br/> [**<Translate android="true" ids="osm_notes"/>**](../plugins/osm-editing.md) | يمكنك تحديد عرض أو إخفاء جميع ملاحظات OSM على الخريطة بنقرة واحدة على الزر. |


### الواجهة {#interface}

| الإجراء | الوصف |
|:-------------|:-------------|
| الانتقال <br/> **الشاشة السابقة** | مفتاح للعودة إلى الشاشة السابقة. |
| إظهار / إخفاء <br/> [**عرض الملاحة**](../navigation/setup/route-navigation.md) | تبديل رؤية عرض شاشة الملاحة. |
| إظهار / إخفاء <br/> [**عرض البحث**](../search/search-all.md) | يفتح أو يغلق عرض البحث. |
| إظهار / إخفاء <br/> [**القائمة الجانبية**](../start-with/main-menu.md) | تبديل رؤية القائمة الجانبية الرئيسية للوصول إلى الميزات الأساسية. |
| تشغيل / إيقاف <br/> [**قفل شاشة اللمس**](../map/interact-with-map.md#touch-screen-lock) | ينشط أو يعطل قفل شاشة اللمس لتجنب التفاعلات غير المقصودة مع الشاشة. |
| فتح <br/> **WunderLINQ Datagrid** | يفتح واجهة بيانات WunderLINQ لعرض معلومات الجهاز المتصل؛ يعيد التوجيه إلى متجر التطبيقات إذا لم يتم تثبيت تطبيق WunderLINQ المطلوب. |


### تفاعلات الخريطة {#map-interactions}

| الإجراء | الوصف |
|:-------------|:-------------|
| خريطة <br/> [**تكبير**](../map/interact-with-map.md) | تكبير الخريطة مع زيادة كمية البيانات المعروضة في نفس الوقت. |
| خريطة <br/> [**تصغير**](../map/interact-with-map.md) | تصغير الخريطة. من الملائم استخدامه مع [أداة المطور - مستوى التكبير](../widgets/info-widgets.md#developer-widgets). |
| تحريك <br/> [**الخريطة لأسفل**](../map/interact-with-map.md) | يمكنك استخدام زر الإجراء السريع لتحريك الخريطة لأسفل.  |
| تحريك <br/> [**الخريطة لأعلى**](../map/interact-with-map.md) | عند النقر، تتحرك شاشة الخريطة لأعلى. |
| تحريك <br/> [**الخريطة إلى اليسار**](../map/interact-with-map.md) | عند النقر على الزر، تتحرك شاشة الخريطة إلى اليسار. |
| تحريك <br/> [**الخريطة إلى اليمين**](../map/interact-with-map.md) | باستخدام زر الإجراء السريع، يمكنك تحريك الخريطة إلى اليمين. |
| تحريك <br/> [**إلى موقعي**](../map/interact-with-map.md#my-position-and-zoom) | ينقل الخريطة إلى موضع *موقعي*. |


### أماكني {#my-places}

| الإجراء | الوصف |
|:-------------|:-------------|
| بدء / إيقاف مؤقت <br/> [**تسجيل الرحلة**](../plugins/trip-recording.md#new-track-recording) | بدء جلسة تسجيل للمسار الحالي أو إيقافها مؤقتًا دون إكمال الرحلة. |
| بدء  <br/> [**مقطع رحلة جديد**](../plugins/trip-recording.md#overview-screen) | بدء مقطع جديد من الرحلة دون إيقاف التسجيل الكلي. |
| حفظ <br/> [**الرحلة المسجلة والمتابعة**](../plugins/trip-recording.md#current-track-recording) | حفظ تسجيل الرحلة الحالي ومتابعة التسجيل دون انقطاع. |
| إنهاء <br/> [**تسجيل الرحلة**](../plugins/trip-recording.md#current-track-recording) | إنهاء جلسة تسجيل الرحلة الحالية. |
| إضافة <br/> [**مفضلة**](../map/configure-map-menu.md#map-layers) | يضيف مفضلة إلى موقع الخريطة المحدد (المركزي). <br /> - *إظهار مربع حوار مؤقت*. يعرض مربع حوار تأكيد. <br /> - *المجموعة*. يضيف مفضلة إلى المجموعة المحددة. <br /> - *المظهر*. يضيف مفضلة بلون وأيقونة وشكل محددين مسبقًا. تكون لهذه الإعدادات أولوية على المظهر الافتراضي للمجلد. <br /> - *الاسم*. يضيف مفضلة ببادئة اسم محددة.  |
| إضافة <br/> [**نقطة مسار**](../map/point-layers-on-map.md#track-waypoints) | يضيف نقطة مسار جديدة إلى [المسار الذي يتم تسجيله حاليًا](../plugins/trip-recording.md) أو [أي مسار في أماكني](../personal/tracks/manage-tracks.md). <br /> - *إظهار مربع حوار مؤقت*. يعرض مربع حوار تأكيد. <br /> - *المجموعة*. يضيف مفضلة إلى المجموعة المحددة. <br /> - *المظهر*. يضيف نقطة مسار بلون وأيقونة وشكل محددين مسبقًا. <br /> - *الاسم*. يضيف مفضلة ببادئة اسم محددة.  |
| إضافة <br/> [**علامة خريطة**](../map/configure-map-menu.md#map-layers) | يضيف علامة إلى موقع خريطة محدد (مركزي). |
| إضافة <br/> [**مكان وقوف**](../plugins/parking.md) | يضيف مكان وقوف إلى موقع خريطة محدد (مركزي). يتم حذف موضع الوقوف القديم. |
| إضافة <br/> [**نقطة مهمة (POI)**](../map/point-layers-on-map.md#points-of-interest-pois) | يضيف نقطة مهمة إلى موقع خريطة محدد (مركزي) (نفس إجراء القائمة السياقية). <br /> - *إظهار مربع حوار مؤقت*. يعرض مربع حوار تأكيد. <br /> - *نوع النقطة المهمة* (اختياري). يحدد مسبقًا نوع نقطة OSM المهمة. <br /> - *علامة/قيمة* (متعددة). يضيف علامات / قيم [OpenStreetMap](https://wiki.openstreetmap.org/wiki/Map_Features) |
| إضافة <br/> [**ملاحظة OSM**](../plugins/osm-editing.md#create--modify-osm-note) | يضيف [ملاحظة OSM](https://wiki.openstreetmap.org/wiki/Notes)  <br /> - *إظهار مربع حوار مؤقت*. يعرض مربع حوار تأكيد. <br /> - *الرسالة*. يضيف رسالة افتراضية إلى الملاحظة. |
| إضافة <br/> [**ملاحظات وسائط**](../plugins/audio-video-notes.md) | يبدأ تسجيل ملاحظة صوتية / صورة / فيديو لموقع خريطة محدد (مركزي)؛ النقر المتكرر يوقف التسجيل. |
| إنشاء <br/> [**مسار جديد**](../plan-route/create-route.md) <br /> *أندرويد فقط* | يفتح أداة [تخطيط مسار](../plan-route/create-route.md) وينشئ مسارًا للموقع المحدد (المركزي) على الخريطة. |


### الملاحة {#navigation}

| الإجراء | الوصف |
|:-------------|:-------------|
| إضافة <br/> [**<Translate android="true" ids="quick_action_first_intermediate"/>**](../navigation/setup/route-navigation.md#intermediate-destinations) | يمكنك تحديد مركز شاشة الخريطة كأول نقطة وسيطة. تظل الوجهة السابقة كما هي. |
| تشغيل / إيقاف <br/> [**التوجيهات الصوتية**](../navigation/guidance/voice-navigation.md) | كتم أو إلغاء كتم التوجيه الصوتي أثناء الملاحة. |
| تعيين <br/> [**نقطة البداية**](../navigation/setup/route-navigation.md#set-destinations) | تحديد موقع خريطة محدد (مركزي) كنقطة انطلاق. |
| تعيين <br/> [**الوجهة**](../navigation/setup/route-navigation.md#set-destinations) | إضافة الموقع المحدد (المركزي) على الخريطة كوجهة. تصبح الوجهة السابقة آخر نقطة وسيطة.  |
| استبدال <br/> [**الوجهة**](../navigation/setup/route-navigation.md#intermediate-destinations) | تعيين / استبدال موقع خريطة محدد (مركزي) كوجهة. يتم حذف الوجهة السابقة. |
| تشغيل /إيقاف <br/> [**التكبير التلقائي للخريطة**](../map/interact-with-map.md) | تمكين أو تعطيل التكبير التلقائي للخريطة أثناء الملاحة. |
| بدء/إيقاف <br/> [**الملاحة**](../navigation/setup/route-navigation.md#start--stop-navigation) | بدء الملاحة (إذا كانت هناك نقطة وجهة موجودة) أو إيقاف الملاحة. |
| إيقاف مؤقت / استئناف <br/> [**الملاحة**](../navigation/setup/route-navigation.md#pause--resume-navigation) | إيقاف مؤقت / استئناف الملاحة. |
| إزالة <br/> [**نقطة الوجهة التالية**](../navigation/setup/route-navigation.md#intermediate-destinations) | يزيل النقطة الوسيطة التالية، إن وجدت، وإلا يزيل الوجهة ويعرض مربع حوار إنهاء الملاحة. يكون الإجراء غير نشط إذا لم يكن لديك أي وجهة. |
| محاكاة <br/> [**الموقع بواسطة GPX**](../plugins/development.md#gpx-track-simulation) | يحاكي موقع وحركة جهازك باستخدام مسار GPX. |


### الإعدادات {#settings}

| الإجراء | الوصف |
|:-------------|:-------------|
| تغيير <br/> [**ملف تعريف التطبيق**](../personal/profiles.md) | إنشاء قائمة بملفات تعريف التطبيق والتنقل بينها.  <br /> - *إظهار مربع حوار مؤقت*. يعرض مربع حوار بقائمة من الملفات الشخصية. <br /> - *عدم إظهار مربع حوار مؤقت*. تتغير الملفات الشخصية بترتيب محدد. <br /> - *ملاحظة*. يمكنك تخصيص إجراء واحد يسمح لك بالتبديل بين ملفات تعريف متعددة، أو إنشاء عدة إجراءات منفصلة، كل منها لملف تعريف معين. |
| تغيير <br/> [**ملف تعريف التطبيق إلى التالي**](../personal/profiles.md) | ينتقل إلى الملف الشخصي التالي في القائمة. |
| تغيير <br/> [**ملف تعريف التطبيق إلى السابق**](../personal/profiles.md) | ينتقل إلى الملف الشخصي السابق في القائمة. |
| تغيير <br/> [**<Translate android="true" ids="quick_action_display_position_in_center"/>**](../widgets/configure-screen.md#display-position-location-position-on-screen) <br /> (iOS **موضع الموقع على الشاشة**)  | يسمح لك بتعيين موضع مؤشر *موقعي* على الخريطة. يمكّن أو يعطّل المؤشر ليكون دائمًا في وسط الشاشة. |
| تغيير <br/> [**اتجاه الخريطة**](../map/interact-with-map#map-orientation-modes) | يسمح لك بتغيير وضع دوران الخريطة والتبديل بين أنواع الاتجاه المحددة. يمكنك اختيار الوضعيات التي تريد تضمينها في الدورة. |


## استخدام لوحة المفاتيح للإجراءات {#use-keyboard-for-actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="أندرويد">

*<Translate android="true" ids="shared_string_menu,shared_string_settings,shared_string_profiles,general_settings_2,external_input_device,shared_string_type"/> → &#43;*

![الأجهزة الخارجية](@site/static/img/map/external_custom_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

*<Translate ios="true" ids="shared_string_menu,shared_string_settings,shared_string_profiles,general_settings_2,external_input_device"/> → الجهاز → إضافة*

![الأجهزة الخارجية](@site/static/img/map/external_custom_2_ios.png)

</TabItem>

</Tabs> 

باستخدام وظائف أداة الإجراء السريع، يمكنك تعيين الإجراءات المطلوبة لمفاتيح جهاز الإدخال الخارجي الخاص بك. يمكن العثور على وصف في مقال [التفاعل مع الخريطة](../map/interact-with-map.md#custom-input-device-type).


## مقالات ذات صلة {#related-articles}

- [إعداد الشاشة](./configure-screen.md)
- [أزرار الخريطة](./map-buttons.md)
- [الأدوات المعلوماتية](./info-widgets.md)
- [أدوات الملاحة](./nav-widgets.md)
- [مسطرة نصف القطر والمسطرة](./radius-ruler.md)
- [أدوات العلامات](./markers.md)