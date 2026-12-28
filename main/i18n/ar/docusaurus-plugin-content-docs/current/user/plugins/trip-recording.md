---
source-hash: 0dfa29c7ba867f4cb085a934550cb6dd23523943d48ba27f0b2d339caa631757
sidebar_position: 17
title:  تسجيل الرحلة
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

## نظرة عامة {#overview}

**ملحق تسجيل الرحلة** هو أداة أساسية لالتقاط مساراتك وحركاتك وتدريباتك. لا تتيح لك هذه الميزة تسجيل رحلاتك فحسب، بل تسمح أيضًا بإعادة استخدام مساراتك وتعديلها وتحديثها ومشاركتها بسهولة مع الآخرين.  

باستخدام *ملحق تسجيل الرحلة*، يمكنك إنشاء مسارات جديدة، وعرض المسارات المسجلة مباشرة على الخريطة، وإدارة السجلات الحالية. يقدم رؤى قيمة حول رحلاتك، مثل السرعة، وتغيرات الارتفاع، وتفاصيل التضاريس، والبيانات من أجهزة الاستشعار الخارجية. يسجل الملحق مسارك، مما يسمح بالتحليل المفصل والمشاركة بعد رحلتك.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![رحلة مسجلة في أندرويد](@site/static/img/plugins/trip-recording/trip_rec_pl_setup_andr_3.png)

</TabItem>

<TabItem value="ios" label="iOS">

![رحلة مسجلة في iOS](@site/static/img/plugins/trip-recording/trip_rec_pl_setup_ios_2.png)

</TabItem>

</Tabs>


## معلمات الإعداد المطلوبة {#required-setup-parameters}

لبدء تسجيل المسارات، تحتاج إلى إجراء الإعدادات التالية:

1. [تفعيل](../plugins/index.md#enable--disable) **ملحق تسجيل الرحلة**.  
2. [تكوين](#recording-settings) **إعدادات التسجيل** للملف الشخصي [profile](../personal/profiles.md) المطلوب.  
3. [إضافة](#widgets) **ودجات تسجيل الرحلة** إلى الشاشة (اختياري).
4. [إدارة](../map/tracks/appearance.md) المسارات على الخريطة (اختياري).


## تسجيل مسار جديد {#new-track-recording}

![ودجة المسافة/بدء-إيقاف في iOS](@site/static/img/plugins/trip-recording/create_new_track_and-1.png) ![ودجة المسافة/بدء-إيقاف في أندرويد](@site/static/img/plugins/trip-recording/create_new_track_ios-1.png)

باستخدام ملحق تسجيل الرحلة في OsmAnd، يمكنك بسهولة بدء تسجيل مسارك باستخدام مجموعة متنوعة من الخيارات المريحة. إليك كيف يمكنك بدء رحلتك:

- [ودجة المسافة/بدء-إيقاف](#distance-start-stop) — استخدمها لتفعيل التسجيل.

- [<Translate android="true" ids="start_recording"/>](../personal/myplaces.md#tracks) — انقر على الزر في تبويب *القائمة الرئيسية <Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_files"/>*.

- أزرار [الإجراء السريع](../widgets/quick-action.md#add-and-delete-actions) — لبدء تسجيل رحلة، اذهب إلى *القائمة ← تكوين الشاشة ← أزرار مخصصة ← إجراء سريع ← إضافة إجراء ← أماكني* واختر [بدء / إيقاف مؤقت: تسجيل الرحلة](../widgets/quick-action.md#my-places).

- *أندرويد فقط*:
    - اذهب إلى *القائمة الرئيسية <Translate android="true" ids="shared_string_menu,shared_string_trip_recording"/>*.

    - [إشعار النظام](#notifications) — استخدمه في منطقة الإشعارات بجهازك .

    - [مشغل التطبيق](#launcher-android) — استخدمه لبدء التسجيل .  

**توصيات:**

- [الموقع الدقيق](../start-with/first-steps.md#permission-to-access-the-location) — لتسجيل مسار دقيق، تأكد من أن OsmAnd لديه هذا الإذن.

- [استكشاف الأخطاء وإصلاحها](../troubleshooting/track-recording-issues.md#recorded-tracks-have-gaps) — **أجهزة iOS** أحيانًا **تعلق أو توقف التطبيقات** مؤقتًا عن العمل في الخلفية، مما قد يقطع تسجيل المسار.

- **مصدر الموقع** (*أندرويد فقط*) — اضبط الإعدادات في OsmAnd لاختيار مزود GPS الأنسب للتسجيلات الدقيقة. [تعلم المزيد هنا](../personal/global-settings.md#location-source).


### بدء حوار {#start-a-dialog}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

يفتح حوار البدء إذا تم تفعيل خيار **<Translate android="true" ids="show_start_dialog"/>** في قسم الإعدادات في مربع حوار البدء.

![بدء التسجيل في أندرويد](@site/static/img/plugins/trip-recording/start_rec_andr_1.png)  

</TabItem>

<TabItem value="ios" label="iOS">

يفتح حوار البدء إذا لم يتم تفعيل خيار **<Translate ios="true" ids="track_interval_remember"/>**.

![بدء التسجيل في iOS](@site/static/img/plugins/trip-recording/start_rec_ios_1.png)

</TabItem>

</Tabs>

- **الفاصل الزمني للتسجيل** (*أندرويد/iOS*). يتحكم هذا الإعداد في عدد المرات التي يطلب فيها التطبيق بيانات من مستشعر GPS لتحديد نقاط جديدة على مسارك. يتيح لك ضبط الفاصل الزمني الموازنة بين تفاصيل المسار واستخدام البطارية. سيؤدي الفاصل الزمني الأقصر إلى مسارات أكثر تفصيلاً ولكن استهلاكًا أعلى للبطارية، بينما يحافظ الفاصل الزمني الأطول على البطارية ولكنه يقلل من دقة المسار.

- **أيقونة الخط** (*أندرويد*). انقر على هذه الأيقونة للوصول إلى [خيارات مظهر المسار](../map/tracks/appearance.md). هنا، يمكنك تخصيص كيفية ظهور مسارك على الخريطة، بما في ذلك لون الخط وسمكه ونمطه. بمجرد حفظ مسار بمظهر مخصص، سيتم الاحتفاظ بهذه الإعدادات للتسجيلات المستقبلية، مما يضمن الاتساق في كل مرة تعرض فيها المسار أو تعيد تفعيله.

- **قائمة الإعدادات** (*أندرويد*). قم بالوصول إلى هذه القائمة لضبط تفضيلات التسجيل الخاصة بك. للحصول على نظرة عامة مفصلة، راجع قسم [إعدادات تسجيل الرحلة](#recording-settings).

- **تذكر اختياري** (*iOS*). عند التمكين، يبدأ تسجيل المسار تلقائيًا، دون المطالبة بإعدادات إضافية أو تأكيد. إذا كنت ترغل في تغيير إعدادات التسجيل قبل بدء مسار جديد، فأعد تشغيل ملحق تسجيل الرحلة لجعل قائمة الإعدادات تظهر مرة أخرى.


### المشغل (أندرويد) {#launcher-android}

![قائمة سياق الأيقونة](@site/static/img/plugins/trip-recording/launcher_icon_andr.png) ![أيقونة بدء التسجيل](@site/static/img/plugins/trip-recording/and_trip_rec_icon.png)

يمكنك بدء تسجيل مسار جديد بسرعة مباشرة من شاشة جهاز أندرويد الخاص بك باستخدام قائمة السياق لأيقونة تطبيق OsmAnd.

- **انقر نقرة طويلة** على أيقونة تطبيق OsmAnd لفتح قائمة السياق، حيث يمكنك العثور على خيار **بدء التسجيل**.

- انقر على خيار **بدء التسجيل** لتشغيل تطبيق OsmAnd مع عرض [إعدادات تسجيل المسار](#overview-screen) على الشاشة.

- **انقر نقرة طويلة** على خيار **بدء التسجيل** في قائمة سياق أيقونة التطبيق، لإضافة اختصار للوصول السريع.

أثناء تنشيط تسجيل المسار، ستظهر شارة إشعار على زاوية أيقونة تطبيق OsmAnd، تشير إلى أن التسجيل قيد التقدم. لمزيد من التفاصيل حول إدارة هذا الإشعار، راجع قسم [الإشعارات](#notifications).


## تسجيل المسار الحالي {#current-track-recording}

لـ *إيقاف / حفظ / إيقاف مؤقت*:

- لـ **إيقاف** التسجيل، انقر على الزر المقابل في مربع حوار [ودجة المسافة/بدء-إيقاف](#distance-start-stop).

- (*أندرويد فقط*) لـ **إيقاف** التسجيل، انقر على عنصر القائمة الرئيسية *تسجيل الرحلة*.

- لـ **إيقاف** أو **حفظ** مسار التسجيل، اذهب إلى *<Translate android="true" ids="shared_string_menu,shared_string_my_places"/>* *←* [*تبويب <Translate android="true" ids="shared_string_gpx_files"/>*](../personal/myplaces.md#tracks) وانقر على الزر المناسب في حقل *المسار قيد التسجيل حاليًا*.

- لـ **حفظ، إيقاف مؤقت، بدء** مقطع جديد، أو **إنهاء** التسجيل، استخدم أزرار [الإجراء السريع](../widgets/quick-action.md#add-and-delete-actions). اذهب إلى *القائمة ← تكوين الشاشة ← أزرار مخصصة ← إجراء سريع ← إضافة إجراء ← [أماكني](../widgets/quick-action.md#my-places)* وأضف زرًا أو أكثر من أزرار الإجراء السريع.

- (*أندرويد فقط*) لـ **إيقاف مؤقت** أو **حفظ** مسار التسجيل، استخدم [إشعار](#notifications) النظام في منطقة الإشعارات بجهازك.<br/><br/> ![إيقاف-حفظ-إيقاف مؤقت](@site/static/img/plugins/trip-recording/stop-save-pause_andr.png)


### شاشة النظرة العامة {#overview-screen}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![نظرة عامة](@site/static/img/plugins/trip-recording/overview_screen_graphs_new_andr.png)  ![نظرة عامة](@site/static/img/plugins/trip-recording/overview_screen_graphs_1_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![إنهاء التسجيل في iOS](@site/static/img/plugins/trip-recording/start_rec_ios_3.png)  ![إنهاء التسجيل في iOS](@site/static/img/plugins/trip-recording/overview_screen_graphs_1_new_ios.png)

</TabItem>

</Tabs>

في OsmAnd، تتعامل إصدارات **أندرويد** و **iOS** مع واجهة تسجيل المسار بشكل مختلف قليلاً. في أندرويد، ستجد قائمة مخصصة لسياق *تسجيل المسار*، بينما في iOS، يتم تبسيط هذا في قائمة سياق *المسار قيد التسجيل حاليًا*.

أثناء تسجيلك لمسار، يتم إنشاء رسوم بيانية ديناميكية، توفر بيانات مرئية في الوقت الفعلي حول رحلتك. يمكن أن تعكس هذه الرسوم البيانية معلومات للمسار بأكمله أو لمقطع محدد فقط، اعتمادًا على مستوى التكبير/التصغير الخاص بك.  
إليك ما يمكنك أن تجده فيها:

- **قيم البيانات**. على الجانب الأيمن من الرسم البياني توجد القيم ***الأعلى*** و***الأدنى*** و***المتوسطة*** للقسم المرئي من المسار.

- **رسم بياني للمعلومات الرئيسية**:
    - ***أندرويد***. بالنسبة ***للمحور Y*** على الرسم البياني، يمكنك تحديد *ما يصل إلى معلمتين* من جميع البيانات المتاحة مثل *الارتفاع* و*الميل* و*السرعة* و[معلومات المستشعر الخارجي](../plugins/external-sensors.md#trip-recording). بالنسبة ***للمحور X***، حدد لعرض إما *المسافة* أو *الوقت* أو *وقت اليوم*.
    - ***iOS***. يتم تنظيم المعلمات في علامات تبويب *نظرة عامة* و*الارتفاع* و*السرعة* مع القيم المناسبة للمحور Y و*المسافة* للمحور X.

- **الإحصائيات**. بالنسبة لأندرويد، يعرض مجموعة ثابتة من بيانات الإحصائيات بغض النظر من إعدادات الرسم البياني: *المسافة*، *المدة الزمنية*، *الصعود*، *النزول*، *متوسط السرعة*. بالنسبة لنظام iOS، تحتوي كل علامة تبويب، نظرة عامة، الارتفاع، والسرعة، على مجموعة بيانات مختلفة.

للحصول على عرض أكثر تفصيلاً، يمكنك **تغيير مقياس الرسم البياني**:

- استخدم [إيماءة الإصبعين](../map/interact-with-map.md#gestures) للتكبير أو التصغير والتركيز على فترات زمنية محددة.
- انقر على أي نقطة في الرسم البياني لعرض علامة تظهر القيم الدقيقة لتلك النقطة.

| |  
| ------------- |
|**تبويب نظرة عامة** iOS (بالنسبة لأندرويد، معلمات المحور Y هي *الارتفاع*، *السرعة*، ومعلمة المحور X هي *المسافة*). يعرض هذا التبويب رسمًا بيانيًا يوضح التغيرات في السرعة والارتفاع على طول المسار، وتفاصيل المسار الرئيسية. بيانات المسار لنظام iOS: *المسافة*، *المدة الزمنية*، *وقت البدء*، و*وقت الانتهاء*. يمكنك رؤية كيفية عرض ذلك في إصدارات أندرويد و iOS أدناه. |
| ![بيانات](@site/static/img/plugins/trip-recording/graph_overview_new_andr.png)  ![بيانات](@site/static/img/plugins/trip-recording/graph_overview_new_ios.png) |
| **تبويب الارتفاع** iOS (بالنسبة لأندرويد، معلمات المحور Y هي *الارتفاع*، *الميل*، ومعلمة المحور X هي *المسافة*). يركز هذا التبويب على ملف الارتفاع لمسارك المسجل، مما يوفر رؤى حول تغيرات الارتفاع ودرجات التضاريس. تشمل المقاييس الرئيسية لنظام iOS: *متوسط الارتفاع*، *نطاق الارتفاع*، *الصعود*، و*النزول*. توضح الرسوم البيانية أدناه الاختلافات بين واجهات أندرويد و iOS. |
| ![بيانات](@site/static/img/plugins/trip-recording/graph_altitude_new_andr.png)  ![بيانات](@site/static/img/plugins/trip-recording/graph_altitude_new_ios.png) |
| **تبويب السرعة** iOS (بالنسبة لأندرويد، معلمة المحور Y هي *السرعة* ومعلمة المحور X هي *المسافة*). يسلط تبويب السرعة الضوء على البيانات المتعلقة بالسرعة على طول المسار. بالنسبة لنظام iOS، يتضمن معلومات مثل *متوسط السرعة*، *السرعة القصوى*، *وقت الحركة*، و*المسافة المصححة*. تظهر لقطات الشاشة أدناه كيفية عرض هذه البيانات على كلا النظامين. |
| ![بيانات](@site/static/img/plugins/trip-recording/graph_speed_new_andr.png)  ![بيانات](@site/static/img/plugins/trip-recording/graph_speed_new_ios.png) |
| بالنسبة **لأندرويد**، يمكنك إنشاء المزيد من المجموعات من بيانات المحور Y المتاحة وقيم المحور X. |
| ![بيانات](@site/static/img/plugins/trip-recording/graph_y-x-combinations_andr.png) |

:::info
لمزيد من التفاصيل، يمكنك استكشاف [**قائمة سياق المسارات**](../map/tracks/track-context-menu.md#options)، حيث يمكنك إدارة خيارات متنوعة متعلقة بالمسار مثل إعادة التسمية أو الحذف أو إضافة نقاط الطريق. لضبط كيفية ظهور المسارات على الخريطة، قم بزيارة قسم [**المظهر**](../map/tracks/appearance.md). إذا كنت ترغب في إضافة نقاط طريق محددة إلى مسارك الحالي، فراجع دليل [**نقاط المسار**](../map/tracks/track-context-menu.md#points--waypoints). لأي تعديلات، مثل إعادة تسمية مسار، استخدم تبويب [**الخيارات**](https://osmand.net/docs/user/map/tracks/track-context-menu#options) داخل قائمة سياق المسارات.
:::


### العرض على الخريطة {#show-on-the-map}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![عرض_المسار_على_الخريطة_أندرويد_1](@site/static/img/plugins/trip-recording/show_tr_onmap_andr_1.png) ![تكوين مسارات الخريطة أندرويد](@site/static/img/map/tracks_and_routes/tracks_and_routes_display_1_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![عرض_المسار_على_الخريطة_iOS_1](@site/static/img/plugins/trip-recording/show_tr_onmap_ios_1.png) ![تكوين مسارات الخريطة iOS](@site/static/img/personal/tracks/follow_track_1_ios.png)
</TabItem>

</Tabs>

قم بإدارة المسارات المرئية على خريطتك باستخدام أحد الخيارين. توجه إلى *<Translate ios="true" ids="shared_string_menu,shared_string_my_places"/>* *←* [*تبويب <Translate ios="true" ids="shared_string_gpx_tracks"/>*](../map/tracks/index.md#my-places) وقم بتمكين خيار *العرض على الخريطة* لأي مسار تريد عرضه أو إخفاءه. بدلاً من ذلك، يمكنك الانتقال إلى *<Translate android="true" ids="shared_string_menu,configure_map"/>* *←* [*<Translate android="true" ids="shared_string_gpx_files"/>*](../map/tracks/index.md#configure-map) لضبط رؤية جميع مساراتك بسرعة في مكان واحد.


### ملف GPX المسجل {#recorded-gpx-file}

يلتقط OsmAnd رحلتك في [ملف GPX](https://en.wikipedia.org/wiki/GPS_Exchange_Format) منظم، باستخدام تسلسل هرمي من *ملف > مسار > مقاطع > نقاط*. إليك كيف يعمل:

- **النقاط** تمثل لحظات فردية من مسارك المسجل، كل منها موسوم بسمات مثل الإحداثيات والسرعة والارتفاع والاتجاه.
- يتم تجميع هذه النقاط لتشكل **المسارات**، والتي تمثل مسارك بأكمله.
- إذا كان هناك فجوة في التسجيل (على سبيل المثال، إذا تم إيقاف التتبع مؤقتًا)، فإن النقطة التالية بعد الانقطاع تبدأ **مقطعًا** جديدًا، مما يمثل الفصل في رحلتك.
- يتم تمثيل كل من **المقاطع** و**المسارات** بصريًا بأيقونات *البداية* و*النهاية* على الخريطة.

```xml
<extensions>
    <gpxtpx:TrackPointExtension>
        <gpxtpx:hr>107</gpxtpx:hr>
        <gpxtpx:atemp>107</gpxtpx:atemp>
        <gpxtpx:cad>107</gpxtpx:cad>
    </gpxtpx:TrackPointExtension>
</extensions>
```

<!-- ![GPX file of a recorded track](@site/static/img/plugins/trip-recording/exs_trkpt_seqn_with_segm4.png)

![GPX file of a recorded track](@site/static/img/plugins/trip-recording/exs_trkpt_seqn_with_segm2.png)  -->


| المعلمة | الوصف |
|-----------------|----------------|
| `trkpt` | **نقطة المسار** تمثل موقعًا جغرافيًا محددًا تم اكتشافه أثناء نشاطك. تتضمن كل نقطة مسار إحداثيات خط العرض وخط الطول، وتشكل أساس مسارك المسجل. |
| `trkseg`  | **مقطع المسار** يجمع نقاط المسار المتتالية، مفصولة بفواصل في النشاط، مثل التوقفات أو التوقفات. يساعد هذا في التمييز بين الحركة المستمرة وفترات الخمول ضمن تسجيل واحد.  |
| `lat` | **خط العرض** يشير إلى الموضع الشمالي-الجنوبي لنقطة على سطح الأرض. وهو نصف زوج الإحداثيات المستخدم لتحديد موقعك الدقيق.   |
| `lon` | **خط الطول** يحدد الموضع الشرقي-الغربي، مكملاً لخط العرض، لتحديد موقع نقطة على الكرة الأرضية بدقة. معًا، يحدد خط العرض وخط الطول موقعك الجغرافي الدقيق.    |
| `ele` | **الارتفاع** يقيس ارتفاع نقطة المسار فوق مستوى سطح البحر، مسجلاً بالأمتار. يمكن أن يكون هذا مفيدًا لتتبع تغيرات الارتفاع أثناء أنشطتك، مثل المشي لمسافات طويلة أو ركوب الدراجات.    |
| `time` | **الطابع الزمني** يسجل التاريخ والوقت الدقيقين عند تسجيل نقطة المسار. يتيح لك هذا تتبع مدة وتوقيت نشاطك بدقة.    |
| `hdop` | **التخفيف الأفقي للدقة (HDOP)** هو مقياس لدقة GPS، يعكس الخطأ المحتمل في الموقع بسبب مواقع الأقمار الصناعية. على عكس HDOP القياسي، تستخدم مسارات OsmAnd GPX هذه القيمة لتمثيل الدقة الأفقية بالأمتار. يرجى ملاحظة أن هذا التنفيذ يختلف عن معايير HDOP النموذجية. [تعلم المزيد](https://github.com/osmandapp/Osmand/issues/3445).   |
| `speed` | **السرعة** تسجل معدل حركتك بالأمتار في الثانية. يوفر نظرة ثاقبة على وتيرتك خلال أجزاء مختلفة من نشاطك.  |
| `heading`  | **الاتجاه** يشير إلى الاتجاه الذي يشير إليه مقدمة مركبتك أو جهازك، مقاسًا بالدرجات. يختلف عن المسار، وهو المسار الفعلي للحركة. يمكن أن تحدث اختلافات بسبب عوامل خارجية مثل الرياح أو التيارات أو ظروف الطريق. [المزيد عن الاتجاه](https://en.wikipedia.org/wiki/Heading_(navigation)).  |
| `speed_sensor` | **السرعة** من [أجهزة الاستشعار الخارجية](../plugins/external-sensors.md) تلتقط البيانات من أجهزة الاستشعار المتصلة، مما يوفر معلومات سرعة أكثر دقة، وهو أمر مفيد بشكل خاص عند ركوب الدراجات. لمزيد من التفاصيل، راجع [وثائق تنسيق ملف GPX](https://osmand.net/docs/technical/osmand-file-formats/osmand-gpx#sensor-data-tags).  |
| `cadence` | **الإيقاع** يقيس عدد دورات الدواسة في الدقيقة، مسجلاً باستخدام [أجهزة الاستشعار الخارجية](../plugins/external-sensors.md). هذا مفيد بشكل خاص لراكبي الدراجات الذين يهدفون إلى مراقبة وتحسين كفاءة الدواسة. [اقرأ المزيد](https://osmand.net/docs/technical/osmand-file-formats/osmand-gpx#sensor-data-tags).  |
| `power` | **قوة الدراجة** تحدد القوة المتولدة أثناء الدواسة، الملتقطة من [أجهزة الاستشعار الخارجية](../plugins/external-sensors.md). إنه مقياس أساسي لراكبي الدراجات الجادين الذين يرغبون في قياس أدائهم. [تعلم المزيد](https://osmand.net/docs/technical/osmand-file-formats/osmand-gpx#sensor-data-tags).   |
| `atemp` | **درجة حرارة الهواء** تسجل درجة حرارة الهواء المحيط أثناء نشاطك، مقاسة باستخدام [أجهزة الاستشعار الخارجية](../plugins/external-sensors.md). لاحظ أن درجة حرارة الماء غير مدعومة. [التفاصيل هنا](https://osmand.net/docs/technical/osmand-file-formats/osmand-gpx#sensor-data-tags).   |
| `hr` | **معدل ضربات القلب** يراقب نبضات قلبك في الدقيقة، باستخدام بيانات من [أجهزة الاستشعار](../plugins/external-sensors.md) المتصلة. يمكن أن تكون هذه المعلومات حيوية لتتبع أداء القلب والأوعية الدموية أثناء التدريبات. [اكتشف المزيد](https://osmand.net/docs/technical/osmand-file-formats/osmand-gpx#sensor-data-tags).  |


## إعدادات التسجيل {#recording-settings}

قبل أن تبدأ في تتبع رحلاتك، تحتاج إلى تكوين **ملحق تسجيل الرحلة** بشكل صحيح للحصول على الأداء الأمثل.

- **إعدادات خاصة بالملف الشخصي**. يمكن أن يكون لكل ملف شخصي في التطبيق إعدادات تسجيل رحلة فريدة خاصة به. يتيح لك ذلك تخصيص سلوك التسجيل بدقة بناءً على نشاطك، مثل القيادة أو ركوب الدراجات أو حتى المشي النوردي، والتي قد تتطلب تكوينات مختلفة.

- **تخصيص معلمات التسجيل**. يمكن أن تختلف إعدادات التسجيل اعتمادًا على كيفية تحركك. على سبيل المثال، قد تتطلب القيادة لمسافات طويلة تردد تسجيل أقل، بينما قد يستفيد المشي لمسافات طويلة أو المشي من تحديثات أكثر تكرارًا.

- **بيانات الموقع الدقيقة**. لضمان أن تكون تسجيلاتك سلسة وقابلة للاستخدام في المستقبل، يمكنك تخصيص طريقة التقاط نقاط الموقع. قد يشمل ذلك ضبط تردد التسجيل، أو تنسيق بياناتك (مثل عدد النقاط لكل وحدة مسافة)، أو التباعد بين النقاط المسجلة.

- **الإعدادات العامة**. يتم تكوين إعدادات تسجيل الرحلة لكل ملف شخصي، والتي يمكنك إدارتها في [الإعدادات](../personal/global-settings.md) العامة للتطبيق. قبل تخصيص ملحق تسجيل الرحلة، حدد الملف الشخصي الذي تريد تكوينه من قسم [الملفات الشخصية](../personal/profiles.md). من هناك، انتقل إلى إعدادات الملف الشخصي للوصول إلى خيارات تسجيل الرحلة.


<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![تكوين تسجيل الرحلة في أندرويد](@site/static/img/plugins/trip-recording/recording_sett_1_andr.png)  ![تكوين تسجيل الرحلة في أندرويد](@site/static/img/plugins/trip-recording/recording_sett_3_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![تكوين تسجيل الرحلة في iOS](@site/static/img/plugins/trip-recording/recording_sett_1_ios.webp)  ![تكوين تسجيل الرحلة في iOS](@site/static/img/plugins/trip-recording/recording_sett_2_ios.webp)

</TabItem>

</Tabs>

| المعلمة | الوصف |
|---|---|
| **حوار تحسين البطارية** (*أندرويد*) | يفتح [إعدادات تحسين البطارية في أندرويد](#battery-optimization). انقر على *لا تسأل مرة أخرى* إذا كنت لا تريد أن يتم سؤالك مرة أخرى. |
| **إظهار حوار البدء** (*أندرويد*) | يُمكّن حوارًا حيث يمكنك تكوين الإعدادات قبل بدء التسجيل. إذا تم تعطيله، يبدأ التسجيل تلقائيًا. |
| **تسجيل المسار تلقائيًا أثناء الملاحة** | يسجل المسار تلقائيًا أثناء الملاحة ويحفظه في تبويب *<Translate android="true" ids="shared_string_menu,shared_string_trip_recording"/>*.<br />*ملاحظة*: يستهلك تسجيل المسار البطارية ويستمر في العمل في الخلفية، حتى لو كانت الشاشة مغلقة. |
| **الفاصل الزمني العام للتسجيل** | يحدد عدد المرات التي يتم فيها تسجيل نقاط الموقع. الافتراضي هو 5 ثوانٍ. يتم تمكينه باستخدام *ودجة تسجيل الرحلة*. |
| **الحد الأدنى للإزاحة** | مرشح لتجنب تسجيل النقاط عندما يكون هناك حركة قليلة أو معدومة. يساعد على تقليل ضوضاء البيانات.<ul><li>*الآثار الجانبية*: قد لا يتم تسجيل فترات الراحة، وقد يتم تجاهل الحركات الصغيرة. يمكن أن يقلل هذا من بيانات ما بعد المعالجة ولكنه قد يمنع أيضًا تسجيل أخطاء GPS.</li><li>*توصية*: اضبط الإزاحة على 5 أمتار إذا كنت تريد تفاصيل أقل في تسجيلاتك.</li></ul> |
| **الحد الأدنى للدقة** | يقوم بتصفية نقاط الموقع التي تقل عن عتبة مؤشر الدقة الدنيا، كما أفاد الجهاز.<ul><li>*الآثار الجانبية*: قد تكون النقاط في المناطق ذات الإشارة الضعيفة (تحت الجسور، الأشجار، بين المباني، أو في بعض الظروف الجوية) مفقودة.</li><li>*توصية*: إذا لم تكن متأكدًا، فقد يكون من الأفضل تعطيل هذا المرشح لتجنب فقدان البيانات.</li></ul><details><summary>*ملاحظة*</summary>لنفترض أن GPS تم إيقافه قبل التسجيل مباشرة. في هذه الحالة، قد تكون النقطة المقاسة الأولى ذات دقة منخفضة، لذلك من الأفضل الانتظار قليلاً قبل تسجيل النقطة أو تسجيل أفضل 3 نقاط متتالية.</details> |
| **الحد الأدنى للسرعة** | يضبط عتبة لتجاهل النقاط المسجلة تحت سرعة معينة.<ul><li>*الآثار الجانبية*: لن يتم تسجيل الأقسام التي تنخفض فيها السرعة عن عتبة محددة.</li><li>*توصية*: استخدم مرشح *الحد الأدنى للإزاحة* بدلاً من ذلك، حيث يمكن أن يعطي نتائج أفضل دون فقدان بيانات مهمة.</li></ul><details><summary>*ملاحظة*</summary>جرب استخدام كشف الحركة عبر مرشح الحد الأدنى للإزاحة للتسجيل (B) أولاً، فقد ينتج عنه نتائج أفضل، وستفقد بيانات أقل. إذا ظلت مساراتك صاخبة عند السرعات المنخفضة، فجرب قيمًا غير صفرية هنا. يرجى ملاحظة أن بعض القياسات قد لا تبلغ عن أي قيمة سرعة على الإطلاق (بعض الطرق القائمة على الشبكة)، وفي هذه الحالة لن تسجل أي شيء.<br/><br/>فحص السرعة > 0: تبلغ معظم شرائح GPS عن قيمة سرعة فقط إذا قررت الخوارزمية أنك في حالة حركة، ولا تبلغ عن أي شيء إذا لم تكن كذلك. وبالتالي، فإن استخدام الإعداد > 0 في هذا المرشح يستخدم بمعنى ما كشف الحركة لشريحة GPS. ولكن حتى لو لم يتم تصفيتها هنا في وقت التسجيل، ما زلنا نستخدم هذه الميزة في تحليل GPX الخاص بنا لتحديد المسافة المصححة، أي أن القيمة المعروضة في هذا الحقل هي المسافة المسجلة أثناء الحركة.</details> |
| **تقسيم التسجيلات تلقائيًا بعد فجوة** | يقسم المسارات تلقائيًا بناءً على الفجوات الزمنية بين النقاط المسجلة. <ul><li>يبدأ مقطع جديد بعد فجوة مدتها 6 دقائق.</li><li>يبدأ مسار جديد بعد فجوة مدتها ساعتان.</li><li>يبدأ ملف جديد عند تغيير التاريخ.</li><li>يمكن أن تنتج الفجوات عن فقدان إشارة GPS أو انخفاض السرعة أو إعدادات التكوين.</li></ul><details><summary>*ملاحظة*</summary>يتم تحديد الفجوة عند عدم تسجيل أي نقاط. قد يحدث هذا إما لأن الموقع لم يتم اكتشافه أو لأنه تم اكتشافه ولكن لم يتم تسجيله. يمكن أن تسبب عدة عوامل هذا، بما في ذلك إشارات GPS الضعيفة بسبب سوء الأحوال الجوية، أو انخفاض سرعة الحركة عن العتبة المكونة. في مثل هذه الحالات، على الرغم من أن الجهاز قد يكتشف الموقع، إلا أنه لا يسجله.<br/><br/>يمكن أن تؤدي هذه الفجوات في البيانات المسجلة إلى إنشاء مقطع جديد داخل نفس المسار، أو مسار جديد في نفس الملف، أو ملف GPX جديد ضمن تسجيل واحد. تتم إدارة ذلك ضمن جلسة تسجيل بدء/إيقاف واحدة.</details> |
| **منع التسجيل المستقل** (*أندرويد*) | يوقف تسجيل المسار مؤقتًا عند إغلاق تطبيق OsmAnd (عبر *التطبيقات الحديثة*). لا يتم عرض مؤشر الخلفية في لوحة إشعارات أندرويد. |
| **تضمين الاتجاه** | يسجل الاتجاه (اتجاه الحركة) لكل نقطة في ملف GPX. الاتجاه هو الاتجاه الذي يواجهه الجهاز، والذي يمكن أن يختلف عن اتجاه الحركة بسبب عوامل خارجية مثل الرياح أو الانزلاق. |
| **النشاط**  | يتيح لك الخيار تحديد [نوع النشاط](../map/tracks/track-context-menu.md#track-activity-type) مسبقًا لملف شخصي، والذي يتم تطبيقه بعد ذلك تلقائيًا على جميع المسارات المسجلة. |
| **أجهزة الاستشعار الخارجية** <br/> *تحتاج إلى تفعيل الملحق* | يتم تسجيل البيانات من [أجهزة الاستشعار الخارجية](../plugins/external-sensors.md#trip-recording) مثل *<Translate android="true" ids="map_widget_ant_heart_rate"/>*، أو *<Translate android="true" ids="map_widget_ant_bicycle_speed"/>* في ملف GPX. لا يتم تسجيل بيانات *المسافة* على أندرويد أو iOS. يتم عرضه فقط عند تمكين [ملحق أجهزة الاستشعار الخارجية](../plugins/external-sensors.md). |
| **مقاييس المركبة** <br/> *تحتاج إلى تفعيل الملحق* | يتم تسجيل البيانات من [ماسح OBD-II](../plugins/vehicle-metrics.md#trip-recording) في ملف GPX. يتم عرضه فقط عند تمكين [ملحق مقاييس المركبة](../plugins/vehicle-metrics.md).<br />*ملاحظة*: يمكنك إضافة المقاييس التي سيتم تسجيلها في ملف GPX من القائمة: *<Translate android="true" ids="shared_string_menu,plugin_settings,shared_string_trip_recording,shared_string_settings"/>* |
| **مجلد تخزين المسارات** (*أندرويد*) | يحدد مكان تخزين المسارات المسجلة في تبويب *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_files"/>*. تشمل الخيارات تخزين جميع المسارات في مجلد Rec أو تنظيمها حسب الشهر، مثل Rec/yyyyy-mm. |
| **<Translate android="true" ids="trip_rec_start_from_notification"/>** | يتحكم في عرض إشعار نظام [تسجيل الرحلة](#notifications) في منطقة الإشعارات بالجهاز والذي يسمح لك ببدء تسجيل الرحلات. معطّل افتراضيًا. |
| **Live Activity** (*iOS*) | يعرض حالة التسجيل في [*Live Activity*](#notifications) على شاشة القفل وفي Dynamic Island. مفعّل افتراضيًا. |
| **التتبع عبر الإنترنت** (*أندرويد*) | يسمح بتتبع موقعك في الوقت الفعلي عن طريق إرسال النقاط المسجلة إلى عنوان URL محدد. يحدد الفاصل الزمني للتتبع عدد المرات التي يتم فيها إرسال النقاط، ويخزن المخزن المؤقت للوقت النقاط عند عدم وجود اتصال بالإنترنت.<details><summary>*ملاحظة*</summary>إذا تم تمكين هذا الخيار، وكان تسجيل المسار قيد التقدم، تتحول ودجة المسافة/بدء-إيقاف (REC) إلى اللون **الأخضر** بدلاً من **الأحمر**، مما يشير إلى أن كل نقطة مسجلة يتم إرسالها إلى عنوان URL محدد. يسمح لك حقل **عنوان الويب** بإدخال عنوان URL باستخدام تنسيق المعلمات التالي:<ul><li>`lat={0}`: خط العرض</li><li>`lon={1}`: خط الطول</li><li>`timestamp={2}`: الطابع الزمني (وقت يونكس)</li><li>`hdop={3}`: التخفيف الأفقي للدقة</li><li>`altitude={4}`: الارتفاع</li><li>`speed={5}`: السرعة</li><li>`bearing={6}`: الاتجاه (اتجاه الحركة)</li><li>`eta={7}`: الوقت المقدر للوصول (وقت يونكس)</li><li>`etfa={8}`: الوقت المقدر للوصول إلى النقطة المتوسطة الأولى أو نقطة النهاية (وقت يونكس)</li><li>`eda={9}`: المسافة المقدرة للوصول أو علامة (بالأمتار)</li><li>`edfa={10}`: المسافة المقدرة إلى النقطة المتوسطة الأولى أو نقطة النهاية (بالأمتار)</li><li>`batproc={11}`: مستوى بطارية الجهاز (بالنسبة المئوية)</li></ul>يمكنك ضبط **الفاصل الزمني للتتبع** لتحديد عدد المرات التي يتم فيها إرسال نقاط الموقع، مع خيارات تتراوح من 0 ثانية إلى 5 دقائق. بالإضافة إلى ذلك، يحدد معلم **المخزن المؤقت للوقت** المدة التي يتم فيها تخزين نقاط الموقع إذا لم يكن هناك اتصال بالإنترنت، مما يضمن حفظ البيانات وإرسالها عند استعادة الاتصال.</details><br />يخزن OsmAnd النقاط غير المرسلة فقط في الذاكرة المؤقتة للتطبيق أثناء تشغيل التطبيق. هذا يعني أن المخزن المؤقت لا يتم كتابته إلى التخزين الدائم. إذا تم إغلاق التطبيق، أو إيقافه قسرًا، أو إعادة تشغيل الجهاز، فسيتم فقدان جميع النقاط المخزنة مؤقتًا.<br />إعداد المخزن المؤقت للوقت لا يحدد مدة الاحتفاظ بالنقاط في الذاكرة — إنه يعمل فقط كمرشح في لحظة الرفع. عندما يحاول OsmAnd إرسال النقاط المخزنة، يتم فحص كل نقطة مقابل حد المخزن المؤقت للوقت. يتم إزالة النقاط الأقدم من الحد المحدد (مثل 24 ساعة) بدلاً من رفعها. ونتيجة لذلك، قد يحتوي المخزن المؤقت مؤقتًا على نقاط أقدم من قيمة المخزن المؤقت للوقت المختارة، لكن هذه النقاط سيتم التخلص منها أثناء عملية الرفع. |
| **المسارات** | مرجع سريع إلى المجلد حيث يتم حفظ المسارات في تبويب *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_files"/>*. |
| **إعادة تعيين إعدادات الملحق إلى الافتراضي** | يعيد تعيين جميع إعدادات تسجيل الرحلة للملف الشخصي الحالي إلى قيمها الافتراضية. |
| **نسخ من ملف شخصي آخر** (*أندرويد*) | ينسخ إعدادات تسجيل الرحلة من ملف شخصي إلى آخر. |


### تحسين البطارية {#battery-optimization}

<InfoAndroidOnly />

![مسار على الخريطة iOS](@site/static/img/plugins/trip-recording/battery_2_andr.png)  ![مسار على الخريطة iOS](@site/static/img/plugins/trip-recording/battery_1_andr.png)  

تتيح لك هذه الميزة إدارة إعدادات تحسين البطارية لـ OsmAnd لضمان الوصول غير المنقطع إلى موقعك، حتى عندما يعمل التطبيق في الخلفية أثناء الملاحة أو تسجيل المسار.

- **إعدادات تحسين البطارية**. يفتح إعدادات أندرويد، حيث يمكنك تعديل تفضيلات توفير البطارية لـ OsmAnd. [مزيد من التفاصيل هنا](../troubleshooting/general.md#optimizing-battery-consumption).
- **لا تسأل مرة أخرى**. يرفض مربع الحوار بشكل دائم، لذلك لن يظهر مرة أخرى.
- **إغلاق**. يغلق مربع الحوار مؤقتًا، والذي سيظهر مرة أخرى في المرة التالية التي يحتاج فيها تحسين البطارية إلى الانتباه.


### الإشعارات {#notifications}

أثناء تنشيط التسجيل، يعرض OsmAnd حالته خارج التطبيق: في إشعار نظام على أندرويد وفي *Live Activity* على iOS.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![إشعار تسجيل الرحلة](@site/static/img/plugins/trip-recording/trip_rec_notific_1_andr.png)  

يُعرض إشعار تسجيل الرحلة في منطقة إشعارات النظام عندما يكون التسجيل نشطًا. يضمن هذا الإشعار عدم مقاطعة عملية التسجيل من قبل النظام، ولا يمكن تعطيله أثناء التسجيل النشط. إذا تم تمكين [<Translate android="true" ids="trip_rec_start_from_notification"/>](#recording-settings) في إعدادات الملحق، فسيكون الإشعار مرئيًا دائمًا وبالتالي يسهّل بدء التسجيل منه.

- تفتح منطقة الإشعارات عند التمرير لأسفل من أعلى الشاشة وتغلق عند التمرير لأعلى. تخطرك هذه الرسائل بإجراءات مثل بدء/إيقاف تسجيل الرحلة، خاصة عند تمكين التسجيل التلقائي أثناء الملاحة.
- تظل الإشعارات مرئية بغض النظر عما إذا كان التطبيق يعمل في المقدمة أو الخلفية أو مغلقًا. يمكنك مسح الإشعار القديم يدويًا إذا لم تعد هناك حاجة إليه، لكن هذا لن يوقف التسجيل الجاري.

**ملاحظة هامة**.

هذا السلوك مطلوب من قبل أندرويد لأي خدمة تعمل في المقدمة، مثل تسجيل الرحلة، لتظل مرئية لك.

- إذا تمت إزالة الإشعار، فسيقوم أندرويد بإيقاف التسجيل تلقائيًا. يمكنك استخدام إعداد [منع التسجيل المستقل](#recording-settings).
- يؤثر إعداد **<Translate android="true" ids="trip_rec_start_from_notification"/>** على ما إذا كان شريط الإشعارات يعرض اختصارًا لبدء التسجيل عندما لا يكون هناك تسجيل نشط. إنه **لا** يتحكم في رؤية الإشعار أثناء التسجيل النشط.

**خيارات أندرويد إضافية**.

![إشعار تسجيل الرحلة](@site/static/img/plugins/trip-recording/trip_rec_notification_andr.png)

- في ***إعدادات أندرويد ← الإشعارات وشريط الحالة ← إشعارات شاشة القفل***، يمكنك إزالة OsmAnd من قائمة التطبيقات لمنع ظهور الإشعارات على شاشة القفل، وتجنب تنشيط الشاشة عن طريق الخطأ. لن يؤثر هذا على تسجيل المسار. ستظل الإشعارات تظهر في منطقة الإشعارات العادية.
- قد يظهر **OsmAnd** أيضًا تحت ***الخصوصية ← أذونات خاصة ← تشغيل الشاشة***. إذا كنت ترغب في منع تشغيل الشاشة عند ظهور إشعار، فحاول إزالة OsmAnd من هذه القائمة.

<!--
- OsmAnd is not listed under **Privacy** *→* **Special Permissions** → **Alarms and reminders**.
-->

**إشعار الشارة**.

![إشعار تسجيل الرحلة](@site/static/img/plugins/trip-recording/trip_rec_notification_badge_andr.png)

تظهر شارة أيقونة التطبيق بجوار أيقونة OsmAnd عندما يكون تسجيل المسار نشطًا.

- تختفي هذه الأيقونة عند اكتمال تسجيل المسار. للتحقق مما إذا كان التسجيل نشطًا، يمكنك الانتقال إلى *القائمة ← أماكني ← تبويب المسارات* أو النقر على الودجة لإدارة التسجيل.  
- إذا لم يكن هناك تسجيل قيد التقدم وكانت الشارة لا تزال معروضة، فقد يعني ذلك أن رسالة من OsmAnd قد تركت في لوحة إشعارات الجهاز.  
- لتعطيل الشارات في إعدادات أندرويد، انتقل إلى *إعدادات الجهاز ← التطبيقات ← OsmAnd ← الإشعارات* وقم بتعطيل خيار عرض الشارة لهذا التطبيق.

</TabItem>

<TabItem value="ios" label="iOS">

![Live Activity لتسجيل الرحلة في iOS](@site/static/img/plugins/trip-recording/trip_rec_live_activity_ios.webp)

تُعرض حالة التسجيل في *Live Activity* على شاشة القفل وفي [Dynamic Island](https://support.apple.com/guide/iphone/iph28f50d10d/ios). وهي تُظهر السرعة الحالية والمسافة والمدة والصعود/النزول للمسار المسجل.

- تكون *Live Activity* مفعّلة افتراضيًا. لإيقاف تشغيلها للملف الشخصي المحدد، عطّل *Live Activity* في [إعدادات الملحق](#recording-settings). لا يؤدي هذا إلى إيقاف التسجيل.
- إذا كانت *Live Activities* متوقفة لتطبيق OsmAnd في [إعدادات iOS](https://support.apple.com/en-us/120684) (*الإعدادات → التطبيقات → OsmAnd → Live Activities*)، فسيكون مفتاح التبديل غير نشط، ويظهر صف *فتح الإعدادات* أسفله.

</TabItem>

</Tabs>


## الودجات {#widgets}

تتيح لك الودجات عرض المعلومات الرئيسية حول تسجيل المسار مباشرة على الشاشة، مثل *متوسط الميل*، *المسافة*، *النزول*، *المدة*، *السرعة القصوى*، *وقت الحركة*، و*الصعود*. في أندرويد، يمكنك أيضًا إضافة ودجة *متوسط السرعة*.

لبدء استخدام *ودجات تسجيل الرحلة*، تحتاج إلى إجراء جميع الإعدادات التالية:

1. [تفعيل الملحق](../start-with/first-steps.md#how-to-configure-plugins).
2. تكوين إعدادات تسجيل الرحلة للملف الشخصي [profile](../personal/profiles.md) المطلوب.
3. إضافة **ودجات تسجيل الرحلة** اللازمة إلى الشاشة. لاحظ أن هذا التكوين **خاص بكل ملف شخصي**.


### إضافة ودجة التسجيل {#add-recording-widget}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

اذهب إلى: *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_widgets"/> ← اختر لوحة ← <Translate android="true" ids="map_widget_monitoring"/>*

![إضافة ودجة المسافة/بدء-إيقاف في أندرويد](@site/static/img/plugins/trip-recording/add_new_widg_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

اذهب إلى: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_widgets"/> ← اختر لوحة ← <Translate android="true" ids="map_widget_monitoring"/>*  

![إضافة ودجة المسافة/بدء-إيقاف في iOS](@site/static/img/plugins/trip-recording/add_recording_widgets_ios_moving_time.png)

</TabItem>

</Tabs>

توفر [ودجة تسجيل الرحلة](../widgets/info-widgets.md#trip-recording-widgets) طريقة سهلة لمراقبة حالة التسجيل والوصول السريع إلى إعدادات وتفاصيل التسجيل. تتم إضافة هذه الودجة تلقائيًا إلى شاشتك عند تمكين ملحق تسجيل الرحلة.

لتخصيص واجهتك، يمكنك إضافة أو إزالة ودجة تسجيل الرحلة و[الودجات الأخرى](../plugins/trip-recording#additional-widgets) من خلال قائمة تكوين الشاشة.


### أوضاع العرض {#display-modes}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![أوضاع العرض](@site/static/img/plugins/trip-recording/trip_rec_widgets_mode.png) ![أوضاع العرض](@site/static/img/plugins/trip-recording/average_slope_mode.png)

</TabItem>

<TabItem value="ios" label="iOS">

![أوضاع العرض](@site/static/img/widgets/tr_rec_wid_conf_scr_2_new.png) ![أوضاع العرض](@site/static/img/plugins/trip-recording/average_slope_mode_ios.png)

</TabItem>

</Tabs>

تدعم بعض ودجات تسجيل الرحلة أوضاع عرض متعددة. تتيح الأوضاع التبديل بين قيم الرحلة الإجمالية وقياسات لأحدث قسم صاعد أو نازل في الرحلة المسجلة حاليًا.

| **الودجة** | **الأوضاع المتاحة**  |
|-------|-------------|
| متوسط الميل | <Translate android="true" ids="shared_string_last_downhill"/>؛ <Translate android="true" ids="shared_string_last_uphill"/> |
| متوسط السرعة *(أندرويد فقط)* | متوسط الرحلة (افتراضي)؛ <Translate android="true" ids="shared_string_last_downhill"/>؛ <Translate android="true" ids="shared_string_last_uphill"/> |
| المسافة (بدء-إيقاف) | المسافة الإجمالية (افتراضي)؛ <Translate android="true" ids="shared_string_last_downhill"/>؛ <Translate android="true" ids="shared_string_last_uphill"/> |
| النزول | الإجمالي (افتراضي)؛ <Translate android="true" ids="shared_string_last_downhill"/> |
| السرعة القصوى | الإجمالي (افتراضي)؛ <Translate android="true" ids="shared_string_last_downhill"/>؛ <Translate android="true" ids="shared_string_last_uphill"/> |
| وقت الحركة | الإجمالي (افتراضي)؛ <Translate android="true" ids="shared_string_last_downhill"/>؛ <Translate android="true" ids="shared_string_last_uphill"/> |
| الصعود | الإجمالي (افتراضي)؛ <Translate android="true" ids="shared_string_last_uphill"/> |

يعتمد التبديل بين الأوضاع على الودجة:
- الصعود / النزول / السرعة القصوى / متوسط الميل / وقت الحركة / متوسط السرعة — انقر على الودجة على الخريطة للتبديل إلى وضعها.
- المسافة (بدء-إيقاف) — تدعم ودجة المسافة أوضاع عرض متعددة (حددها في إعدادات الودجة)، لكن النقر عليها يفتح دائمًا حوار تسجيل الرحلة، حيث يمكنك بدء وإيقاف وعرض معلومات مفصلة حول مسارك. 

إذا لم يحتوِ التسجيل الحالي بعد على قسم صاعد أو نازل، فإن الودجات في وضع آخر صعود أو آخر نزول تعرض 0 أو — (لا توجد بيانات).

**ملاحظات:** تنطبق الأوضاع على الرحلة المسجلة حاليًا وتُحدَّث مع استمرار التسجيل.


### المسافة (بدء-إيقاف) {#distance-start-stop}

<!--
<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Finish recording in Android](@site/static/img/plugins/trip-recording/distance_start_rec_new_andr.png)
![Trip recording widget](@site/static/img/plugins/trip-recording/trip_rec_widgets_mode.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Trip recording widget](@site/static/img/widgets/tr_rec_wid_conf_scr_new.png) ![Trip recording widget](@site/static/img/widgets/tr_rec_wid_conf_scr_2_new.png)

</TabItem>

</Tabs>  

When widgets are displayed on the map, tapping any of them reveals additional track details and allows interaction with the recording.
The *Distance* widget displays the total distance of your current recorded trip and acts as the main interface for managing your recordings. Tapping on it reveals the [Trip Recording dialog](#start-a-dialog), where you can start, stop, and view detailed information about your track.

- The widget is added automatically when the *Trip recording plugin* is enabled, but it can be hidden via the [Configure screen menu](../widgets/configure-screen.md#overview).
- If the *Show start dialog* option is disabled in the Trip Recording plugin settings, tapping the active widget will still open the *Trip Recording dialog* box, allowing you to access further options and information.  

In addition to the *Distance/Start-Stop* widget, the **Trip Recording plugin** includes five other widgets: *Duration*, *Uphill*, *Downhill*, *Max Speed*, and *Average Slope*. These provide additional information about your trip, helping you track the real-time progress.
-->

| |
|-----------|
| **المسافة/بدء-إيقاف**. تعرض هذه الودجة مسافة تسجيل رحلتك المستمرة. تتم إضافتها تلقائيًا عند تمكين ملحق تسجيل الرحلة، ولكن يمكنك إخفاؤها من خلال قائمة تكوين الشاشة. تتميز الودجة بثلاث حالات مميزة: *تسجيل* و*متوقف مؤقتًا* و*غير نشط*، تشير كل منها إلى الحالة الحالية لتسجيل رحلتك. |
| ![ودجة تسجيل الرحلة (REC)](@site/static/img/widgets/tr_rec_wid_rec.png) |
| لفتح [حوار تسجيل الرحلة](#start-a-dialog) عند النقر على ودجة غير نشطة، قم بتمكين خيار *إظهار حوار بدء التشغيل* في إعدادات ملحق تسجيل الرحلة. إذا تم تعطيل الخيار، سيبدأ التسجيل فورًا بعد النقر على الودجة دون فتح الحوار.| 


### الودجات الإضافية {#additional-widgets}

| |
|------------|
|**متوسط الميل**. يعرض متوسط الميل لآخر قسم صاعد أو نازل في الرحلة الحالية، اعتمادًا على الوضع المحدد. |
|![ودجات](@site/static/img/widgets/tr_rec_wid_average_slope.png)|
|**متوسط السرعة** *(أندرويد فقط)*. يعرض متوسط السرعة لرحلة التسجيل الحالية، أو متوسط السرعة خلال آخر قسم صاعد أو نازل، اعتمادًا على الوضع المحدد. |
|![ودجات](@site/static/img/widgets/tr_rec_wid_average_speed.png)|
|**النزول**. يشير إلى الإجمالي النازل أو قسم النزول الأخير، اعتمادًا على الوضع المحدد. |
|![ودجات](@site/static/img/widgets/tr_rec_wid_dow_new.png)|
|**المدة**. تعرض الوقت الإجمالي لتسجيل الرحلة الحالي بالساعات والدقائق. |
|![ودجات](@site/static/img/widgets/tr_rec_wid_dur_new.png)|
|**السرعة القصوى**. يعرض السرعة القصوى لرحلة التسجيل الحالية في الوضع المحدد. |
|![ودجات](@site/static/img/widgets/tr_rec_wid_max_speed.png)|
|**وقت الحركة**. يعرض وقت الحركة لرحلة التسجيل الحالية، أو الوقت لآخر صعود ونزول، اعتمادًا على الوضع المحدد. |
|![ودجات](@site/static/img/widgets/tr_rec_wid_moving_time.png)|  
|**الصعود**. يعرض الإجمالي الصاعد أو قسم الصعود الأخير، اعتمادًا على الوضع المحدد. |
|![ودجات](@site/static/img/widgets/tr_rec_wid_up_new.png)|

إذا كان لديك عدة ودجات محددة، يمكنك الوصول إلى نفس مربع الحوار لكل منها دون الحاجة إلى التبديل أو إغلاقه. تجعل هذه الواجهة الموحدة من السهل عرض وإدارة جميع المعلومات ذات الصلة بسلاسة.

<!--
### Max Speed & Average Slope {#max-speed--average-slope}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Max Speed Android](@site/static/img/widgets/max_speed_android.png) ![Average Slope Android](@site/static/img/widgets/average_slope_android.png) 

</TabItem>

<TabItem value="ios" label="iOS">

![Max Speed Android](@site/static/img/widgets/max_speed_ios.png) ![Average Slope Android](@site/static/img/widgets/average_slope_ios.png) 

</TabItem>

</Tabs> 

The **Max Speed** widget shows the maximum speed for the currently recorded trip. Tap the widget to switch between the overall maximum speed and the maximum speed from the last uphill or downhill section.

The **Average Slope** widget displays the average slope for the last uphill or downhill section of the current trip. It helps estimate how steep the previous climb or descent was, based on elevation gain and distance.
-->


## مقالات ذات صلة {#related-articles}

- [قائمة سياق الخريطة](../map/map-context-menu.md)
- [عرض المسار على الخريطة](../map/tracks/index.md)
- [التحليل على الخريطة](../map/tracks/index.md#analyze-track-on-map)
- [قائمة سياق المسار](../map/tracks/track-context-menu.md)
- [الملاحة حسب المسار](../navigation/setup/gpx-navigation.md)

### المشاكل الشائعة والحلول {#common-issues-and-solutions}

- تسجيل الرحلة لا يبدأ.
    - تأكد من تمكين **ملحق تسجيل الرحلة**: *القائمة ← الملحقات ← تسجيل الرحلة ← تفعيل*.
    - تحقق من صحة الإعدادات: *القائمة ← تكوين الملف الشخصي ← إعدادات الملحق ← تسجيل الرحلة*.
    - إذا لم يبدأ التسجيل بعد، أعد تشغيل التطبيق وحاول مرة أخرى.

- تسجيل الرحلة يتوقف بشكل غير متوقع.
    - تحقق مما إذا كانت *إعدادات تحسين البطارية في جهازك* توقف التسجيل. قد توقف بعض الأجهزة النشاط في الخلفية لتوفير الطاقة. اذهب إلى *إعدادات الجهاز ← البطارية*.

- المسافة المسجلة لا تتطابق مع المسافة الفعلية.
    - تحقق من تمكين GPS ووجود إشارة نشطة.  
    - قلل عتبة دقة GPS: *القائمة ← تكوين الملف الشخصي ← تسجيل الرحلة ← الحد الأدنى للدقة*.

- المسارات المسجلة بها تشويش. [(تحقق)](../troubleshooting/track-recording-issues.md#recorded-tracks-are-noisy).
- المسارات المسجلة بها فجوات. [(تحقق)](../troubleshooting/track-recording-issues.md#recorded-tracks-have-gaps)
- كيفية تتبع المسافة المقطوعة. [(تحقق)](../troubleshooting/track-recording-issues.md#how-to-track-traveled-distance)

للحصول على استكشاف أخطاء إضافي، قم بزيارة: [استكشاف أخطاء تسجيل المسار وإصلاحها](https://osmand.net/docs/user/troubleshooting/track-recording-issues).