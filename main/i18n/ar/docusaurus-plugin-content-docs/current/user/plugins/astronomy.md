---
source-hash: 0bc5d1b764cab40892d234cdb526a78904f75c7073c9a61d6b8a905043b2f4c1
sidebar_position: 3
title:  الفلك
unlistead: true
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

:::tip شراء
إضافة الفلك هي [ميزة مدفوعة](../purchases/index.md).  
:::

تعرض إضافة الفلك طبقة سماء مع النجوم والكوكبات والشمس والقمر والكواكب مباشرة على الخريطة. تستخدم كتالوجًا فلكيًا غير متصل للحساب وعرض المواقع الحالية والمستقبلية للأجسام السماوية. تسمح الإضافة أيضًا للمستخدمين باستكشاف سماء الليل وتحديد الأجسام وتخطيط الملاحظات من خلال عرض مساراتها عبر السماء.

تعمل الإضافة بشكل كامل دون اتصال باستخدام كتالوجات النجوم المدمجة، مما يسمح باستكشاف السماء حتى بدون اتصال بالإنترنت.


## معلمات الإعداد المطلوبة {#required-setup-parameters}
  
الإعدادات التالية مطلوبة لعرض طبقة الفلك:

1. تمكين [**إضافة الفلك**](../plugins/index.md#enable--disable) من قسم *الإضافات* في *القائمة الرئيسية*
2. استخدم **القائمة → خريطة النجوم** لفتح شاشة مخصصة مع سماء النجوم والإعدادات وأدوات التحكم في الوقت.
3. حدد **الوقت والتاريخ** باستخدام الأدوات على شاشة خريطة النجوم.
4. قم بتعديل ما يُعرض على خريطة النجوم باستخدام [**تكوين العرض**](#configure-view) — على سبيل المثال، تبديل الأجسام المرئية وأدوات العرض.
5. اضغط على زر **الإغلاق (X)** في أعلى شاشة خريطة النجوم للخروج من خريطة النجوم والعودة إلى خريطة الأرض.

على أندرويد، تعمل الإضافة مع محركي عرض الخريطة، لكنها تؤدي بشكل أفضل في وضع OpenGL.

## شاشة خريطة النجوم {#star-map-screen}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

**الذهاب إلى:** *إضافة مفعلة → <Translate android="true" ids="shared_string_menu,star_map"/>* 

![شاشة خريطة النجوم](@site/static/img/plugins/starwatcher/view_new_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

**الذهاب إلى:** *إضافة مفعلة → <Translate ios="true" ids="shared_string_menu,star_map"/>* 

![شاشة خريطة النجوم](@site/static/img/plugins/starwatcher/view_ios.webp)

</TabItem>

</Tabs>  

تعرض **شاشة خريطة النجوم** المخصصة قبة سماوية تفاعلية مع النجوم والكوكبات والكواكب ومسارات الشمس والقمر. في أسفل الشاشة، يمكنك الوصول إلى الأدوات التالية: 
- [**البحث**](#search) — يفتح شاشة البحث حيث يمكنك البحث عن الأجسام السماوية وتصفح كتالوجات السماء والفئات. 
- **الوقت والتاريخ** — يسمح لك بتغيير التاريخ والوقت لمراقبة السماء في لحظات مختلفة في الماضي أو المستقبل. هذا مفيد لتخطيط الملاحظات أو تتبع حركة الأجسام أو تعلم كيفية تغير السماء مع الوقت. إذا قمت بتعيين تاريخ/وقت مخصص، يعرض الشريط التاريخ والوقت الكامل، ويظهر زر إعادة تعيين بجانبه للعودة إلى الوقت الحالي للنظام.
- **<Translate android="true" ids="magnitude_filter"/>** — يسمح لك بتقييد النجوم التي تُعرض بناءً على سطوعها. استخدم الشريط المنزلق لتعيين قيمة السطوع الأقصى. القيم المنخفضة تعرض النجوم الأكثر سطوعًا فقط، بينما تكشف القيم الأعلى عن النجوم الأقل سطوعًا والأجسام السماوية العميقة. هذا يساعد في تقليل الفوضى البصرية أو محاكاة ما هو مرئي للعين المجردة.
- **<Translate android="true" ids="zoomIn"/> / <Translate android="true" ids="zoomOut"/>** — تغيير مقياس خريطة النجوم بسلاسة، خطوة واحدة لكل نقرة. تظهر الأزرار على أجهزة Android اللوحية وعلى Mac، في عمود واحد فوق زر <Translate android="true" ids="magnitude_filter"/>.
- [**<Translate android="true" ids="astro_configure_view"/>**](#configure-view) — يفتح إعدادات العرض التي تتحكم في كيفية عرض الأجسام والمسارات وخطوط المرجع على خريطة النجوم.

تعرض الشاشة نصف كرة السماء الكاملة فوق موقعك، متماشية مع اتجاه البوصلة. يمكن تدوير خريطة النجوم يدويًا بسحب الشاشة. بعد تمريرة سريعة، تستمر السماء في الحركة للحظة ثم تتباطأ تدريجيًا. لا يؤثر التدوير اليدوي لخريطة النجوم على اتجاه خريطة الأرض. تتبع خريطة الأرض دائمًا [وضع اتجاه الخريطة](../map/interact-with-map.md#map-orientation-modes) المحدد في إعداداتك. اضغط على الأجسام السماوية للحصول على تفاصيل مثل السطوع وأوقات الشروق/الغروب أو المسارات.

تحتفظ خريطة النجوم بآخر عرض لها. عند فتحها مرة أخرى، بما في ذلك بعد إعادة تشغيل التطبيق، تعرض نفس الاتجاه ومستوى التكبير الذي كانت عليه عند إغلاقها.

يمكن أيضًا لخريطة النجوم أن تتوافق مع اتجاه جهازك عند تمكين وضع البوصلة. في هذا الوضع، تدور السماء وفقًا لمستشعرات التسارع والبوصلة في الجهاز، مما يسمح لك باستكشاف السماء بحركة هاتفك جسديًا.


## قائمة السياق {#context-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![قائمة السياق](@site/static/img/plugins/starwatcher/context_menu_view.png)

</TabItem>

<TabItem value="ios" label="iOS">

![قائمة السياق](@site/static/img/plugins/starwatcher/context_menu_view_ios.webp)

</TabItem>

</Tabs> 

توفر **قائمة السياق** معلومات مفصلة عن الأجسام السماوية وأدوات لمراقبتها. تفتح عندما تضغط على جسم سماوي على خريطة النجوم.

عند تحديد جسم، يُبرز على خريطة النجوم بعلامة دائرة حمراء. كما يُصور حركته اليومية بحلقة ساعة (00–23)، تظهر مكان ظهور الجسم في السماء في كل ساعة من اليوم المحلي واتجاه حركته.

تظهر قائمة السياق في أسفل الشاشة وتحتوي على معلومات الجسم وإجراءات سريعة وتبويبات لاستكشاف رؤية الجسم وجدول الملاحظة.

### معلومات الجسم {#object-information}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![معلومات الجسم](@site/static/img/plugins/starwatcher/object_view_new.png) ![معلومات الجسم](@site/static/img/plugins/starwatcher/object_view_2.png)

</TabItem>

<TabItem value="ios" label="iOS">

![معلومات الجسم](@site/static/img/plugins/starwatcher/object_view_ios.webp) ![معلومات الجسم](@site/static/img/plugins/starwatcher/object_view_2_ios.webp)

</TabItem>

</Tabs>

يعرض القسم العلوي من قائمة السياق اسم الجسم وتصنيفه. أسفل الاسم، يُظهر نوع الجسم وكوكبته الأم أو مجموعته. على سبيل المثال:
- **بيتا دب الأصغر** — نجم • دب الأصغر
- **<Translate android="true" ids="astro_name_moon"/>** — قمر • الأرض
- **<Translate android="true" ids="astro_name_jupiter"/>** — كوكب • النظام الشمسي

تعرض كتل المعلومات السريعة المعلمات الرئيسية للملاحظة:  
- <Translate android="true" ids="astro_rise"/> – الوقت الذي يرتفع فيه الجسم فوق الأفق.
- <Translate android="true" ids="astro_set"/> – الوقت الذي يغرب فيه الجسم تحت الأفق.
- <Translate android="true" ids="shared_string_azimuth"/> – اتجاه الجسم بالنسبة للشمال (0°–360°).
- <Translate android="true" ids="altitude"/> – ارتفاع الجسم فوق الأفق.
- <Translate android="true" ids="shared_string_magnitude"/> – سطوع الجسم كما يُرى من الأرض. 
- المسافة (*iOS فقط*) – المسافة من الأرض إلى الجسم السماوي المحدد.

تُحدث هذه القيم ديناميكيًا بناءً على الوقت المحدد وموقع المستخدم.

أسفل كتل المعلومات السريعة، قد تشمل القائمة أيضًا معلومات إضافية وموارد عن الجسم:
- <Translate android="true" ids="astro_offline_knowledge_base_title"/> – يسمح لك بتحميل قاعدة بيانات موسعة مع مقالات ويكيبيديا وكتالوجات السماء العميقة للاستخدام غير المتصل. بعد التحميل، يمكن عرض معلومات مفصلة عن الأجسام السماوية مباشرة في التطبيق بدون اتصال بالإنترنت.
- <Translate android="true" ids="read_on_wiki"/> – يفتح مقالة ويكيبيديا للجسم في المتصفح. إذا كانت المقالة متاحة بلغات أخرى، يظهر في المقالة زر لغة يحمل رمز اللغة الحالية (على سبيل المثال، `En`). اضغط عليه لاختيار لغة أخرى من القائمة.
- <Translate android="true" ids="astro_designations"/> – يعرض أسماء بديلة ومعرفات الكتالوج للجسم (على سبيل المثال، HD،HIP، NGC). هذا القسم متاح للأجسام التي لها إدخالات في الكتالوج، مثل النجوم والأجسام السماوية العميقة. إذا لم يكن للجسم اسم شائع، يُستخدم أحد هذه التصنيفات كاسم أساسي.
- <Translate android="true" ids="online_photos"/> – يعرض الصور المتاحة المتعلقة بالجسم السماوي المحدد.

### الإجراءات {#actions}

أسفل معلومات الجسم، توفر قائمة السياق عدة إجراءات للتفاعل مع الجسم السماوي المحدد:
- **<Translate android="true" ids="shared_string_save"/>** – يضيف الجسم إلى قائمة المفضلات للوصول السريع.
- **<Translate android="true" ids="astro_locate"/>** – يركز الجسم المحدد على خريطة النجوم.
- **<Translate android="true" ids="astro_direction"/>** – يعرض الاتجاه إلى الجسم على الخريطة، مما يساعدك في توجيه نفسك أثناء مراقبة السماء.
- **<Translate android="true" ids="astro_path"/>** – يعرض مسار الجسم اليومي عبر السماء، مما يسمح لك برؤية كيفية حركته خلال اليوم.

### رسم بياني للرؤية {#visibility-graph}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![رسم بياني للرؤية](@site/static/img/plugins/starwatcher/visibility_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![رسم بياني للرؤية](@site/static/img/plugins/starwatcher/visibility_ios_new.webp)

</TabItem>

</Tabs>

تعرض تبويب **الرؤية** كيفية حركة الجسم المحدد عبر السماء خلال فترة 24 ساعة.

يعرض الرسم البياني ارتفاع الجسم فوق الأفق مع الوقت.

- المحور الأفقي يمثل الوقت من 12:00 إلى 12:00 اليوم التالي.
- المحور الرأسي يمثل الارتفاع من −30° إلى +90°.

تعرض المنحنى الملون ارتفاع الجسم طوال اليوم. يشير سهم لأعلى على الرسم البياني إلى شروق الجسم، ويشير سهم لأسفل إلى غروبه.

يمثل خلفية الرسم البياني حالة السماء وتتغير اعتمادًا على موقع الشمس. هذا يساعد في تحديد متى تكون الملاحظات ممكنة.

تمثل الألوان حالات السماء المختلفة:  
- أزرق فاتح — النهار
- أزرق أغمق — الشفق
- أزرق داكن / أسود — الليل

يعكس لون مسار الجسم أيضًا ارتفاعه:  
- أصفر – عالي في السماء (أفضل رؤية)
- برتقالي – ارتفاع متوسط
- أحمر – قريب من الأفق
- بنفسجي – تحت الأفق (غير مرئي)

يسمح مؤشر متحرك باستكشاف موقع الجسم في أوقات مختلفة. عند تحريك المؤشر، تُحدث قيم الوقت الحالي والارتفاع والسمت. تشمل قيمة السمت أيضًا اتجاه البوصلة المقابل (على سبيل المثال، 354° سمت (شمال)).

أسفل الرسم البياني، تُعرض أحداث الملاحظة المهمة: 
- **<Translate android="true" ids="astro_rise"/>** – عندما يرتفع الجسم فوق الأفق.
- **<Translate android="true" ids="astro_culmination"/>** – عندما يصل الجسم إلى أعلى ارتفاع له.
- **<Translate android="true" ids="astro_set"/>** – عندما يغرب الجسم تحت الأفق. إذا لم يرتفع الجسم أبدًا أو لم يغرب أبدًا، تُخفى القيم المقابلة.

يفتح الرسم البياني مع وضع المؤشر في الوقت الحالي للنظام. يُظهر الموقع المستخدم للحسابات أسفل الرسم البياني. يُعرض الموقع كاسم مدينة. في iOS، يتبع اسم المدينة المنطقة الزمنية للأوقات المعروضة، على سبيل المثال `Canberra · Kyiv time (UTC+2)`. تُعرض جميع الأوقات في علامة التبويب «الرؤية» بالمنطقة الزمنية لجهازك. إذا تغيرت الساعات خلال اليوم المعروض، يتم عرض كلا فرقي التوقيت UTC، على سبيل المثال `UTC+3 → UTC+2`.

### جدول الملاحظة {#observation-schedule}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![جدول الملاحظة](@site/static/img/plugins/starwatcher/schedule_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![جدول الملاحظة](@site/static/img/plugins/starwatcher/schedule_ios_new.webp)

</TabItem>

</Tabs>

تعرض تبويب **الجدول** رؤية الجسم المحدد للأسبوع الحالي. تمثل كل سطر يومًا واحدًا وتشمل:  
- يوم الأسبوع
- التاريخ
- وقت الشروق
- وقت الغروب. إذا وقع وقت الغروب في اليوم التالي، يُشار إليه بـ ⁺¹
- رسم بياني صغير للرؤية لهذا اليوم

يعرض الرسم البياني الصغير متى يكون الجسم مرئيًا خلال اليوم وكيفية تغير ارتفاعه. تمثل القسم الملون من الشريط الفترة التي يكون فيها الجسم فوق الأفق. يمثل الرسم البياني الصغير نطاق الوقت من 00:00 إلى 23:59 لليوم المحدد.

يمكنك التنقل بين الأسابيع باستخدام أزرار السهم في رأس الجدول. يسمح زر التقويم بالعودة إلى الأسبوع الحالي.

في iOS، تعرض الملاحظة أسفل الجدول المنطقة الزمنية للأوقات المعروضة، على سبيل المثال `Kyiv time (UTC+3)`. تُعرض جميع الأوقات في علامة التبويب «الجدول» بالمنطقة الزمنية لجهازك. إذا تغيرت الساعات خلال الأسبوع المعروض، يتم عرض كلا فرقي التوقيت UTC.

<!--
## Celestial Object Info {#celestial-object-info}

![Object info popup](@site/static/img/plugins/starwatcher/object-info_new.png)

Tap any **star, planet, constellation, or Sun/Moon** on the **Star map screen** or **map overlay** to view detailed information. Selected object  is highlighted on the Star map by a red circle marker, and its daily motion is visualized by an hour ring (00–23) showing where the object will be at each hour local time and the direction of movement.

**Displayed data:**
- **Azimuth**: Direction from North (0°-360°) where the object appears in the sky
- **Altitude**: Height above horizon (0° at horizon, 90° at zenith)
- **Magnitude**: Brightness scale (-26 for Sun to +6 for faint stars; lower = brighter)
- **Rise/Set times**: When the object rises above/sets below horizon
- **Distance** (planets): Average distance from Earth in AU/km

**Wikipedia integration**: Tap **"Wikipedia"** in the info popup to open the object's page in your browser (e.g. Sirius, Orion, Venus). Works offline for cached data, online for full articles.

**Long-press** celestial objects to **pin** them as map markers with live position updates, or **share** coordinates for group stargazing.

This feature helps identify objects in real sky, plan observations, and learn astronomy facts directly from OsmAnd.
-->

## العثور على النجوم بتقنية الواقع المعزز (وضع الكاميرا) {#ar-star-finding}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![عرض AR](@site/static/img/plugins/starwatcher/ar_view_android.webp)

**الذهاب إلى:** *إضافة مفعلة → <Translate android="true" ids="shared_string_menu,star_map"/> → وضع AR* 

</TabItem>

<TabItem value="ios" label="iOS">

![عرض AR](@site/static/img/plugins/starwatcher/ar_view_ios.webp)

**الذهاب إلى:** *إضافة مفعلة → <Translate ios="true" ids="shared_string_menu,star_map"/> → وضع AR*

</TabItem>

</Tabs>

تعمل طبقة **الفلك** مع **كاميرا الجهاز** لتمكين **مراقبة النجوم بتقنية الواقع المعزز (AR)**. وجه كاميرا هاتفك نحو سماء الليل الحقيقية ورؤية النجوم والكواكب والكوكبات والشمس/القمر مرسومة في الوقت الفعلي.

**كيفية عمل العثور على النجوم بتقنية AR:**
- **عرض الكاميرا الحي** يعرض السماء الحقيقية مع طبقات فلكية شفافة متماشية مع الأفق/البوصلة.
- **حرك الكاميرا** لمسح السماء — تُبرز الأجسام عند ظهورها في مجال رؤيتك.
- **اضغط على الأجسام المُبرزة** لرؤية السمت والارتفاع والسطوع وأوقات الشروق/الغروب ورابط ويكيبيديا.
- **معايرة البوصلة** مطلوبة للتوافق الدقيق (لوح بهاتفك في شكل 8 إذا لزم الأمر).

يستخدم وضع AR مستشعرات الجهاز (الجيروسكوب والتسارع والبوصلة) لتوافق الأجسام السماوية مع السماء الحقيقية.

**مثالي ل:**
- تحديد النجوم/الكواكب الخافتة غير المرئية للعين المجردة.
- تحديد مواقع الكوكبات بحركة الهاتف عبر السماء.
- التنقل في السماء في الوقت الفعلي أثناء الرحلات أو التخييم.


## تكوين العرض {#configure-view}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![تكوين العرض](@site/static/img/plugins/starwatcher/half_state_new.png) ![تكوين العرض](@site/static/img/plugins/starwatcher/full_state.png)

</TabItem>

<TabItem value="ios" label="iOS">

![تكوين العرض](@site/static/img/plugins/starwatcher/half_state_ios.webp) ![تكوين العرض](@site/static/img/plugins/starwatcher/full_state_ios.webp)

</TabItem>

</Tabs>

يسمح **<Translate android="true" ids="astro_configure_view"/>** بالتحكم في كيفية عرض خريطة النجوم من خلال تمكين أو تعطيل أوضاع العرض البصرية والأجسام وأدوات العرض.

لفتح تكوين العرض، اضغط على زر تكوين العرض في الزاوية اليمنى السفلية من شاشة خريطة النجوم. يُمثل الزر برمز طبقة (أشكال مكدسة)، يشير إلى إعدادات العرض والطبقات. يفتح تكوين العرض في حالة *نصف*، يعرض الخيارات الرئيسية للعرض. اسحب اللوحة لأعلى لتوسيعها إلى حالة *كاملة* والوصول إلى جميع الإعدادات المتاحة. لإغلاق تكوين العرض، اسحب اللوحة لأسفل مرة واحدة للعودة إلى حالة النصف، اسحب لأسفل مرة أخرى لإغلاقها تمامًا، أو اضغط في أي مكان على الخريطة خارج اللوحة. يمكنك أيضًا الضغط على زر الإغلاق (X) في الزاوية اليمنى العلوية من اللوحة.

### الأوضاع والإجراءات {#modes-and-actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![تكوين العرض](@site/static/img/plugins/starwatcher/view_with_map_new.png) ![تكوين العرض](@site/static/img/plugins/starwatcher/red_filter_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![تكوين العرض](@site/static/img/plugins/starwatcher/view_with_map_ios.webp) ![تكوين العرض](@site/static/img/plugins/starwatcher/red_filter_ios.webp)

</TabItem>

</Tabs>

يتحكم هذا القسم في أوضاع العرض الرئيسية لخريطة النجوم.

- **<Translate android="true" ids="map_2d"/> / <Translate android="true" ids="map_3d"/>**. ينتقل بين عرض مسار سماوي (2D)، الذي يعرض السماء كقبة مُسقطة مع مسارات الأجسام، وعرض سماء على شكل كرة أرضية (3D) يمثل الكرة السماوية.
- **<Translate android="true" ids="shared_string_map"/>**. يمكّن عرض خريطة أرض إضافية تُعرض أسفل خريطة النجوم، مما يسمح لك بربط الأجسام السماوية بمحيطك الجغرافي الحقيقي.
- **<Translate android="true" ids="red_filter"/>**. يطبق مرشح لون أحمر على الشاشة بأكملها لتقليل التلوث الضوئي والحفاظ على الرؤية الليلية أثناء الملاحظات في السماء المظلمة. على أندرويد، يتم إخفاء شريط الحالة وشريط التنقل أثناء تشغيل المرشح، باستثناء شاشة البحث. اسحب من حافة الشاشة لإظهارهما للحظة.

### الأجسام المرئية {#visible-objects}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![تكوين العرض](@site/static/img/plugins/starwatcher/solar_system.png) ![تكوين العرض](@site/static/img/plugins/starwatcher/constellations.png)

</TabItem>

<TabItem value="ios" label="iOS">

![تكوين العرض](@site/static/img/plugins/starwatcher/solar_system_ios.webp) ![تكوين العرض](@site/static/img/plugins/starwatcher/constellations_ios.webp)

</TabItem>

</Tabs>

يسمح هذا القسم لك باختيار أنواع الأجسام السماوية التي تُعرض على خريطة النجوم.

| الكائن | الوصف |
|-------|-------------|
| <Translate android="true" ids="astro_solar_system"/> | يعرض الشمس والقمر والكواكب المرئية. |
| <Translate android="true" ids="astro_constellations"/> | يعرض خطوط الكوكبات وأنماطها المكونة من النجوم. |
| <Translate android="true" ids="astro_stars"/> | يعرض النجوم الفردية المرئية على خريطة النجوم. |
| <Translate android="true" ids="astro_nebulas"/> | يعرض أجسام السدم حيث تتوفر. |
| <Translate android="true" ids="astro_star_clusters"/> | يعرض مجموعات النجوم كأجسام سماوية منفصلة. |
| <Translate android="true" ids="astro_deep_sky"/> | يُشغل أو يُوقف أجسام السماء العميقة مثل المجرات ومجموعات المجرات والثقوب السوداء. |

### خيارات العرض الشخصية {#personal-display-options}

تتحكم **خيارات العرض الشخصية** في أدوات بصرية إضافية متعلقة بتركيز المستخدم والملاحظة.

| الخيار | الوصف |
|-------|-------------|
| <Translate android="true" ids="astro_direction"/> | يعرض مؤشر اتجاه لمساعدتك في توجيه عرضك. |
| <Translate android="true" ids="astro_daily_path"/> | يعرض المسار اليومي للأجسام السماوية المحددة عبر السماء. |
| <Translate android="true" ids="shared_string_favorites"/> | يُبرز أو يعرض الأجسام المُحددة كمفضلات. |

### أدوات العرض {#rendering-aids}

تضيف **أدوات العرض** خطوط مرجعية وشبكات لمساعدة في توجيه خريطة النجوم.

| الأداة | الوصف |
|-------|-------------|
| <Translate android="true" ids="azimuthal_grid"/> | تضيف شبكة قائمة على السمت لتوجيه السماء الأفقي. |
| <Translate android="true" ids="meridian_line"/> | يعرض خط الخامرة الذي يعبر السماء من الشمال إلى الجنوب. |
| <Translate android="true" ids="equatorial_grid"/> | تعرض شبكة إحداثيات الاستواء السماوي. |
| <Translate android="true" ids="ecliptic_line"/> | يعرض خط المسار الشمسي الذي يمثل المسار الظاهري للشمس. |
| <Translate android="true" ids="equator_line"/> | يعرض إسقط الاستواء الأرضي على الكرة السماوية، مما يساعد في تصور دوران الأرض بالنسبة للسماء. |
| <Translate android="true" ids="galactic_line"/> | يعرض مستوى مجرة درب التبانة عبر السماء، مشيرًا إلى الاتجاه الرئيسي لقرص المجرة. |

<!-- 
## Astronomy Settings

*Main Menu → Plugins → Star map → ⚙️ button*

Choose visible layers and objects

### Star Layers

All astronomical data appears as map overlays, visible at zoom scales 5-15. Layers project the celestial sphere onto the flat map.

| Layer | Description |
|-------|-------------|
| Stars | Bright stars (up to magnitude 4-6) with labels and constellation lines |
| Constellations | Connects stars into familiar patterns like Orion or Big Dipper |
| Planets | Positions and daily paths for Mercury-Venus-Mars-Jupiter-Saturn (colored icons) |
| Sun & Moon | Arcs showing rise/set times and illumination phase |
| Horizon | Line separating visible sky from ground, with cardinal directions |

-->

## البحث {#search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![البحث](@site/static/img/plugins/starwatcher/explore_screen.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![البحث](@site/static/img/plugins/starwatcher/explore_screen_ios.webp)

</TabItem>

</Tabs>

تسمح ميزة **البحث** (**استكشاف** على iOS) في إضافة الفلك بالعثور على الأجسام السماوية واستكشاف فئات السماء والوصول إلى بيانات الملاحظة. لفتح البحث، اضغط على زر البحث على خريطة النجوم. هذا يفتح شاشة البحث، التي توفر عدة أقسام لاكتشاف وتنظيم الأجسام السماوية. تشمل شاشة البحث الأقسام التالية:

**1. شاهد الآن**

يُبرز قسم شاهد الآن الأجسام السماوية التي مرئية الآن أو الليلة. يعمل هذا القسم كأداة توصية، يعرض الأجسام التي تناسب الملاحظة بشكل أفضل بناءً على موقعك الحالي ووقتك.

**2. كسوف الشمس والقمر** (*أندرويد فقط*)

تتيح أدوات [كسوف الشمس](#solar-eclipse) و[كسوف القمر](#lunar-eclipse) استكشاف أحداث الكسوف حول العالم، وعرض تقدمها عبر الزمن، والتحقق من رؤية الكسوف على الخريطة.

**3. الفئات**

يسمح قسم الفئات بتصفح الأجسام حسب النوع: النظام الشمسي، الكوكبات، النجوم، السدم، مجموعات النجوم، والسماء العميقة. تفتح كل فئة قائمة بالأجسام مع معلومات رئيسية: اسم الجسم، النوع أو الكوكبة، السطوع (السطوع)، ووقت الشروق أو الغروب (إذا كان ذلك مناسبًا).

### كسوف الشمس (أندرويد فقط) {#solar-eclipse}

![كسوف الشمس](@site/static/img/plugins/starwatcher/solar_eclipse_andr.webp) ![كسوف الشمس](@site/static/img/plugins/starwatcher/solar_eclipse_path_andr.webp)

يسمح **مستكشف كسوف الشمس** باستكشاف كسوفات الشمس السابقة والقادمة حول العالم. يجمع بين خريطة النجوم وجدول زمني تفاعلي وتصور على الخريطة لإظهار كيفية تطور الكسوف في مواقع مختلفة.

يتضمن مستكشف كسوف الشمس الميزات التالية:

- **التنقل بين الكسوفات**. استخدم زري السابق والتالي للتبديل بين كسوفات الشمس المتاحة.
- **الجدول الزمني**. يعرض الجدول الزمني بداية الكسوف وذروته ونهايته. حرّك الشريط المنزلق لعرض الكسوف في أي لحظة أثناء الحدث. تُحدث جميع معلومات الكسوف تلقائيًا للوقت المحدد.
- **معلومات الكسوف**. تعرض لوحة المعلومات: نوع الكسوف، التاريخ والوقت الحالي، نسبة التغطية، ارتفاع الشمس، وإحداثيات مركز الخريطة. تُحسب المعلومات المعروضة لمركز الخريطة الحالي.
- **مسار الكسوف**. اضغط على «ملاءمة مسار الكسوف» لتوسيط الخريطة على مسار الكسوف. اضغط على *إظهار الخريطة* أو *إخفاء الخريطة* لعرض أو إخفاء مسار الكسوف على الخريطة. يُظهر مسار الكسوف مكان رؤية الكسوف وكيفية تحرك ظل القمر عبر سطح الأرض.

:::warning

لا تنظر مباشرة إلى الشمس بدون حماية مناسبة لمشاهدة الشمس. أوقات الكسوف تقريبية.

:::

### كسوف القمر (أندرويد فقط) {#lunar-eclipse}

![كسوف القمر](@site/static/img/plugins/starwatcher/lunar_eclipse_andr.webp) ![كسوف القمر](@site/static/img/plugins/starwatcher/lunar_eclipse_path_andr.webp)

يسمح **مستكشف كسوف القمر** باستكشاف كسوفات القمر حول العالم ومراقبة كيفية مرور القمر عبر ظل الأرض.

يتضمن مستكشف كسوف القمر الميزة التالية:

- **التنقل بين الكسوفات**. استخدم زري السابق والتالي للتبديل بين كسوفات القمر المتاحة.
- **أنواع الكسوف**. يدعم المستكشف: كسوفات شبه الظل، والكسوفات الجزئية، والكسوفات الكلية.
- **الجدول الزمني**. يعرض الجدول الزمني بداية الكسوف وذروته ونهايته. تشير العلامات على الجدول الزمني إلى المراحل المختلفة للكسوف. حرّك الشريط المنزلق لمراقبة الكسوف في أي نقطة أثناء الحدث.
- **معلومات الكسوف**. تعرض لوحة المعلومات: مرحلة الكسوف، نسبة التغطية، ارتفاع القمر، وإحداثيات مركز الخريطة. تُحسب المعلومات المعروضة لمركز الخريطة الحالي.
- **خريطة الرؤية**. اضغط على *ملاءمة الرؤية* لتوسيط الخريطة على منطقة رؤية الكسوف. اضغط على *إظهار الخريطة* أو *إخفاء الخريطة* لعرض أو إخفاء طبقة الرؤية. تُبرز طبقة الرؤية المناطق التي يكون فيها القمر فوق الأفق أثناء الكسوف.

:::warning

ألوان الظل وسطوعه تخطيطية ومخصصة للتصور فقط.

:::

### الترتيب والمرشحات {#sorting-and-filters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![الترتيب](@site/static/img/plugins/starwatcher/sorting.png) ![المرشحات](@site/static/img/plugins/starwatcher/filters.png)

</TabItem>

<TabItem value="ios" label="iOS">

![الترتيب](@site/static/img/plugins/starwatcher/sorting_ios.webp) ![المرشحات](@site/static/img/plugins/starwatcher/filters_ios.webp)

</TabItem>

</Tabs>

اضغط على شريط البحث لفتح واجهة البحث الكاملة. يمكنك تهيئة النتائج باستخدام خيارات الترتيب والتصفية.

يمكنك ترتيب الأجسام حسب:  
- الاسم (أ–ز أو ز–أ)
- <Translate android="true" ids="astro_sort_brightest_first"/>
- <Translate android="true" ids="astro_sort_faintest_first"/>
- <Translate android="true" ids="astro_sort_rises_soonest"/>
- <Translate android="true" ids="astro_sort_sets_soonest"/>

تساعد المرشحات في تضييق الأجسام المرئية.

**الرؤية**  
- <Translate android="true" ids="astro_filter_show_all"/> — يعرض جميع الأجسام
- <Translate android="true" ids="astro_filter_visible_now"/> — الأجسام فوق الأفق حاليًا
- <Translate android="true" ids="astro_filter_visible_tonight"/> — الأجسام المرئية بين الغروب والشروق

**مرشحات إضافية**  
- <Translate android="true" ids="astro_filter_naked_eye"/> — يعرض فقط الأجسام بسطوع ≤ 6

**الفئات**  
يمكنك تصفية النتائج حسب نوع الجسم. تحديد فئات محددة يُعطل تلقائيًا خيار الكل.

### بياناتي {#my-data}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![بياناتي](@site/static/img/plugins/starwatcher/my_data_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![بياناتي](@site/static/img/plugins/starwatcher/my_data_ios.webp)

</TabItem>

</Tabs>

يحتوي قسم بياناتي على الأجسام التي تفاعل معها المستخدم. يشمل هذا القسم ثلاث قوائم:

- <Translate android="true" ids="shared_string_favorites"/> — الأجسام المحفوظة من قائمة السياق.
- <Translate android="true" ids="astro_daily_path"/> — الأجسام التي تم تمكين مسار الحركة اليومي لها.
- <Translate android="true" ids="astro_directions"/> — الأجسام التي لها مؤشر اتجاه نشط على خريطة النجوم.

تحديد عنصر يفتح قائمة سياق الجسم.

### الكتالوجات {#catalogs}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![الكتالوجات](@site/static/img/plugins/starwatcher/catalogs_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![الكتالوجات](@site/static/img/plugins/starwatcher/catalogs_ios.webp)

</TabItem>

</Tabs>

يوفر قسم الكتالوجات الوصول إلى الكتالوجات الفلكية المتاحة في إضافة الفلك.

تحتوي الكتالوجات على مجموعات كبيرة من الأجسام السماوية مثل النجوم والمجرات والسدم ومجموعات النجوم. فتح كتالوج يعرض قائمة بالأجسام المدرجة في ذلك الكتالوج.

## المقالات ذات الصلة {#related-articles}

- [التفاعل مع الخريطة](../../user/map/interact-with-map.md)
- [الإعدادات العامة](../../user/personal/global-settings.md)
- [الخرائط المتجهة](../../user/map/vector-maps.md)