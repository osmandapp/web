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

## نظرة عامة {#overview}

يعرض ملحق Panoramax صورًا على مستوى الشارع من [Panoramax](https://panoramax.xyz/) كطبقة على خريطة OsmAnd. Panoramax منصة اتحادية يشارك فيها المساهمون صورًا على مستوى الشارع بتراخيص مفتوحة. تبيّن الطبقة الأماكن التي التُقطت فيها صور بالفعل، حتى تتمكن من معاينة مكان قبل الذهاب إليه أو التخطيط للأماكن التي لا تزال بحاجة إلى تسجيل صور جديدة.

يلزم اتصال بالإنترنت لعرض الطبقة والصور.

تُعرض الصور المرتبطة بنقطة اهتمام في OpenStreetMap بواسطة وسم [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax) في قسم [الصور عبر الإنترنت](../map/popular_places.md#online-photos) من قائمة سياق نقطة الاهتمام، حتى عندما يكون ملحق Panoramax معطلاً.


## إعدادات التهيئة المطلوبة {#required-setup-parameters}

لعرض صور Panoramax على مستوى الشارع على خريطة OsmAnd:

1. فعّل [ملحق Panoramax](../plugins/index.md#enable--disable) في قسم *الملحقات* من *القائمة الرئيسية*.
2. شغّل [طبقة Panoramax](#enable-layer) للملف الشخصي المطلوب في قائمة *تكوين الخريطة*.


## طبقة الخريطة {#map-layer}

![طبقة Panoramax على الخريطة أندرويد](@site/static/img/plugins/panoramax/panoramax_map_layer_andr.webp)

تظهر طبقة Panoramax على الخريطة عند التكبير إلى مستوى الشارع:

- **الخطوط الأرجوانية** — التسلسلات، أي المسارات التي التُقطت على طولها سلسلة من الصور.
- **النقاط** — صور فردية. تظهر على الخطوط عند زيادة التكبير.

انقر على نقطة لفتح الصورة في [عارض صور Panoramax](#photo-viewer). إذا تداخلت نقطة صورة مع كائن آخر على الخريطة، فحدد *<Translate android="true" ids="panoramax_image"/>* من قائمة الكائنات في هذا الموقع.


### تفعيل الطبقة {#enable-layer}

![طبقة Panoramax في تكوين الخريطة أندرويد](@site/static/img/plugins/panoramax/panoramax_configure_map_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/>*

لعرض الطبقة، شغّل صف **<Translate android="true" ids="panoramax"/>** في قسم *إظهار* من قائمة [تكوين الخريطة](../map/configure-map-menu.md). يتم تشغيل الطبقة أو إيقافها بشكل منفصل لكل ملف شخصي.

انقر على زر النقاط الثلاث (&#8285;) بجانب الصف لفتح [إعدادات الطبقة](#data-filtering).


### فلترة البيانات {#data-filtering}

![عوامل تصفية Panoramax أندرويد](@site/static/img/plugins/panoramax/panoramax_filters_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/> → &#8285;*

يمكنك تصفية الطبقة لعرض الصور التي تحتاجها فقط:

- **<Translate android="true" ids="street_level_imagery"/>** — يعرض طبقة Panoramax على الخريطة أو يخفيها.
- **<Translate android="true" ids="mapillary_menu_title_username"/>** — يعرض فقط الصور التي التقطها المساهم المحدد. ابدأ بكتابة اسم المستخدم واختره من الاقتراحات. إذا لم يُعثر على مساهم بهذا الاسم، تظهر رسالة *<Translate android="true" ids="wrong_user_name"/>*.
- **<Translate android="true" ids="shared_string_date"/>** — يعرض فقط الصور الملتقطة خلال الفترة المحددة. عيّن تاريخَي *<Translate android="true" ids="mapillary_menu_date_from"/>* و *<Translate android="true" ids="shared_string_to"/>*.
- **<Translate android="true" ids="mapillary_menu_title_pano"/>** — يعرض صور 360° فقط.
- **<Translate android="true" ids="mapillary_menu_title_tile_cache"/>** — انقر على **<Translate android="true" ids="shared_string_reload"/>** لتحميل أحدث بيانات الطبقة. تبقى عوامل التصفية المحددة كما هي.

انقر على **<Translate android="true" ids="shared_string_apply"/>** لعرض الصور المصفاة على الخريطة، أو على **<Translate android="true" ids="shared_string_reset"/>** لمسح جميع عوامل التصفية. عوامل التصفية هي نفسها لجميع الملفات الشخصية وتبقى محفوظة بعد إعادة تشغيل التطبيق.


## عارض الصور {#photo-viewer}

![عارض صور Panoramax أندرويد](@site/static/img/plugins/panoramax/panoramax_photo_viewer_andr.webp)

عند النقر على نقطة صورة على الخريطة، تُفتح الصورة فوق الخريطة. في عارض الصور، يمكنك:

- الانتقال إلى الصورة السابقة أو التالية في التسلسل، أو تشغيل التسلسل.
- رؤية المؤلف وتاريخ التقاط الصورة وترخيصها.
- سحب صورة 360° للنظر حولك.

تُميَّز الصورة المحددة على الخريطة. تبيّن العلامة المكان الذي التُقطت فيه الصورة، ويبيّن مخروطها اتجاه الرؤية. عند الانتقال من صورة إلى أخرى أو تدوير صورة 360°، تتبع العلامة العرض.

لفتح الصورة على موقع Panoramax، انقر على زر النقاط الثلاث (&#8285;) وحدد **<Translate android="true" ids="open_panoramax"/>**.

**ملاحظة:** بدون اتصال بالإنترنت، يعرض العارض الرسالة *<Translate android="true" ids="panoramax_no_internet_desc"/>* انقر على **<Translate android="true" ids="retry"/>** بعد استعادة الاتصال.


## الإجراء السريع {#quick-action}

يقوم [الإجراء السريع](../widgets/quick-action.md) **إظهار / إخفاء Panoramax** بتشغيل طبقة Panoramax أو إيقافها بنقرة واحدة. يمكنك العثور عليه في فئة *تكوين الخريطة* ضمن الإجراءات السريعة.


## مقالات ذات صلة {#related-articles}

- [الصور عبر الإنترنت](../map/popular_places.md#online-photos)
- [Mapillary](./mapillary.md)
- [تكوين الخريطة](../map/configure-map-menu.md)
- [الإجراء السريع](../widgets/quick-action.md)