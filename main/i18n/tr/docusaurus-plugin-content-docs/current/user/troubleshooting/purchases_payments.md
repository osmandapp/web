---
source-hash: 2de1a95647b95326adc6ad32c4251c7cca63455f50e494ea96cde19fdee60782
sidebar_position: 2
title:  Satın Almalar ve Ödemeler
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';



## Çapraz Platform Satın Almaları {#cross-platform-purchases}

**OsmAnd Pro** ve **Maps+** (iOS için *Tüm Dünya Haritaları*), OsmAnd 5.0'dan itibaren Android ve iOS için mevcut olan **çapraz platform abonelikleridir**. Çapraz platform, örneğin Android mağazalarından (Google Play, Huawei AppGallery) birinden bir abonelik satın alırsanız, bunu iOS'ta ve web sürümünde de kullanabileceğiniz anlamına gelir.

- Çapraz platform aboneliği, **aynı OsmAnd Cloud hesabına bağlıysa** birden fazla cihazda ve platformda kullanılabilir.

- **OsmAnd+** (Android) gibi tek seferlik satın almalar ve mağazaya özel satın almalar platformlar arasında aktarılamaz.

- OsmAnd Pro'yu farklı işletim sistemlerinde çalışsalar bile 6 cihaza kadar kullanabilirsiniz.

- Satın alımlarınıza erişmek için her zaman tüm cihazlarda aynı OsmAnd Cloud hesabını kullandığınızdan emin olun.

- Daha fazla ayrıntı için bakınız: [Android satın alımları](../purchases/android.md), [iOS satın alımları](../purchases/ios.md), [Çapraz platform satın alımları](../purchases/cross.md) ve [OsmAnd Harita Portalı](../purchases/web.md).


### Satın alımınızı OsmAnd Cloud hesabına nasıl bağlarsınız {#how-to-link-your-purchase-to-osmand-cloud-account}

1. Bir OsmAnd Cloud hesabınız **yoksa**:

    - Satın alımı yaptığınız cihazda OsmAnd uygulamasını açın.
    - *Menü → Ayarlar → OsmAnd Cloud* yolunu izleyin.
    - **Yeni hesap oluştur**'a dokunun.
    - Hesabı oluşturduktan sonra *OsmAnd Menü → Ayarlar → Satın Almalar* yolunu izleyin.
    - Satın alımınızı yeni bir hesaba bağlamak için **Satın alımları geri yükle**'ye dokunun.

2. Zaten bir OsmAnd Cloud hesabınız **varsa**:

    - Satın alımı yaptığınız cihazda OsmAnd Cloud hesabına giriş yaptığınızdan emin olun.  
    - *OsmAnd Menü → Ayarlar → OsmAnd Cloud → Zaten bir hesabım var* yolunu izleyin.
    - Hesabınıza giriş yaptıktan sonra *OsmAnd Menü → Ayarlar → Satın Almalar* yolunu izleyin.
    - Satın alımı hesabınızla senkronize etmek için **Satın alımları geri yükle**'ye dokunun.


> Daha fazla bilgi için [OsmAnd Cloud](../personal/osmand-cloud.md#cross-platform), [Çapraz platform satın alımları](../purchases/cross.md) makalelerini okuyun.


### Satın Alımın Birden Fazla OsmAnd Cloud Hesabıyla İlişkilendirilmesi {#purchase-association-with-multiple-osmand-cloud-accounts}


_Maps+_ ve _Pro_ gibi çapraz platform satın alımları, orijinal satın alma makbuzunu (App Store veya Google Play'den) tutan cihazda en son etkinleştirilen OsmAnd Cloud hesabına bağlanır. Bu cihazdaki bir kullanıcı birincil hesabından (`OsmAnd Cloud account A`) çıkış yapıp yeni bir hesaba (`OsmAnd Cloud account B`) giriş yaparsa, OsmAnd sistemi lisansı otomatik olarak yeni `OsmAnd Cloud account B`'ye aktarır. Sonuç olarak, orijinal OsmAnd Cloud hesabınız diğer platformlarda satın alma durumunu kaybeder, çünkü lisans aynı anda yalnızca bir OsmAnd Cloud hesabında etkin olabilir.

Teknik olarak bu şu şekilde çalışır: satın almanın kendisi bir OsmAnd hesabına değil, Apple Kimliğinize veya Google Hesabınıza aittir. Satın alımın yapıldığı cihazdaki OsmAnd uygulaması, sunucumuza şu anda hangi OsmAnd Cloud hesabının etkin olduğunu bildirir. Sunucu da bu hesaba çapraz platform erişimi sağlar. Bu nedenle, "ana" cihaza en son giriş yapan hesap her zaman lisansın sahibi olur.

Satın alımı doğru hesaba (`OsmAnd Cloud account A`) geri yüklemek için ters işlemi yapmanız gerekir. Satın alımın yapıldığı aynı cihazda, yanlış `OsmAnd Cloud account B`'den çıkış yapmanız ve tekrar `OsmAnd Cloud account A`'ya giriş yapmanız gerekir. Bu işlem, sistemin satın alma makbuzunu yeniden doğrulamasını ve lisansı doğru `OsmAnd Cloud account A`'ya yeniden bağlamasını sağlayarak çapraz platform durumunu geri yükleyecektir.

> Daha fazla bilgi için [Çapraz platform satın alımları](../purchases/cross.md) makalelerini okuyun.

## Huawei Mobil Servisleri Olmadan Huawei AppGallery'de OsmAnd Nasıl Satın Alınır ve Geri Yüklenir {#how-to-buy-and-restore-osmand-in-the-huawei-appgallery-without-huawei-mobile-services}

1. **OsmAnd Satın Alın**:
   - Öncelikle, cihazınızın ayarlarında *Bilinmeyen Kaynaklardan Yükle* seçeneğini etkinleştirin. Bu seçeneği genellikle **Ayarlar → Güvenlik** bölümünde bulabilirsiniz.
   - Uygulama uyumluluğu için gerekli olan [Huawei Mobil Servisleri (HMS Core)](https://consumer.huawei.com/za/community/details/Download-the-latest-Huawei-HMS-Core-APK-5-3-0-312/topicId-142217/) uygulamasını yükleyin.
   - Ardından, [OsmAnd](https://appgallery.huawei.com/#/app/C101486545) sayfasında *Huawei AppGallery*'yi açın ve uygulamayı indirin.
   - Başlangıçta yalnızca ücretsiz sürüm indirilebilir. Satın alma işlemi yapmak için OsmAnd *Menü → Ayarlar → Satın Almalar* yolunu izleyin ve gerekli türü seçin.
   - Daha fazla ayrıntı için [bu sayfayı](https://osmand.net/docs/user/purchases/android#install-application) ziyaret edin.

2. **Satın alımı geri yükle**:
   - Satın alımınızı geri yüklemek için, OsmAnd satın alımınızla ilişkili aynı hesabı kullanarak *Huawei AppGallery*'ye giriş yapın.
   - [Huawei App Gallery sipariş geçmişi](https://consumer.huawei.com/en/support/content/en-us00694318/) bölümündeki işlem geçmişinizi kontrol edin.
   - Sorunları önlemek için *Huawei AppGallery*'yi güncellemeniz ve önbelleği temizlemeniz gerekebilir.
   - Satın alımlarınızı geri yüklemek için OsmAnd'da *Menü → Ayarlar → Satın Almalar → Satın Alımları Geri Yükle* yolunu izleyin.
   - Daha fazla bilgi için [Android Satın Almaları](https://osmand.net/docs/user/purchases/android#restore-subscription--in-app) makalesine bakın.

<!--
- Huawei Mobil Servislerini kurma talimatları.
- HMS Core olmadan OsmAnd nasıl satın alınır.
- Huawei AppGallery'deki satın alımları geri yükleyin.
-->

## Amazon mağazası kapanıyor - ne yapmalı {#amazon-store-is-closing---what-to-do}

**20 Ağustos 2025** tarihinde Amazon, Android cihazlar için Amazon Appstore'u kapatacaktır. Resmi duyuruyu [buradan](https://developer.amazon.com/apps-and-games/blogs/2025/02/upcoming-changes-to-amazon-appstore-for-android-devices-and-coins-program) okuyabilirsiniz.

Amazon üzerinden satın alma işlemleri yaptıysanız, **aboneliklerinizi (Pro, Maps+) veya uygulama içi (Maps+) satın alımlarınızı** başka bir platforma aktarmanız gerekecektir.

➡️ Şu anda, [abonelikler ve uygulama içi satın alımlar için çapraz platform aktarımı mümkündür](../purchases/cross.md).  
❗ **OsmAnd+** (bağımsız uygulama) OsmAnd Cloud hesabı aracılığıyla platformlar arasında aktarılamaz. Yardım için lütfen **support@osmand.net** adresinden iletişime geçin.

Amazon satın alımınız OsmAnd Cloud aracılığıyla otomatik olarak etkinleştirilemiyorsa, manuel aktarım için OsmAnd Destek ekibiyle — **support@osmand.net** — iletişime geçin. D01- ile başlayan Amazon işlem numarasını belirtin. Satın alınan ürünü gösteren bir ekran görüntüsü de önerilir.

10 yıldan daha eski satın alımlar aktarılamaz.

## Topografya (eski adıyla Kontur çizgileri) eklentisi satın alımını nasıl geri yüklerim {#how-to-restore-the-topography-formerly-contour-lines-plugin-purchase}

[Topografya eklentisini](https://play.google.com/store/apps/details?id=net.osmand.srtmPlugin.paid) geri yüklemek için:

1. Topografya eklentisini satın almak için kullanılan aynı Google Play hesabına giriş yapın ve [uygulamayı](https://play.google.com/store/apps/details?id=net.osmand.srtmPlugin.paid) yükleyin.
2. *Yükle* düğmesi etkin değilse, hem Google Play hem de OsmAnd uygulamalarının güncel olduğundan emin olun. Önbelleklerini temizleyin, cihazınızı yeniden başlatın ve eklentiyi tekrar yüklemeyi deneyin.
3. Kurulumdan sonra, *[OsmAnd menüsü → Eklentiler](../plugins/topography.md)* bölümünde Topografya eklentisini etkinleştirin, gerekli dosyaları *[Haritalar ve Kaynaklar](../start-with/download-maps.md#maps-and-resources)* bölümünden indirin ve *[Harita menüsünü yapılandır](../map/configure-map-menu.md)* aracılığıyla etkinleştirin.


## OsmAnd Unlimited'ın etkin olup olmadığını nasıl anlarım {#how-to-identify-if-osmand-unlimited-is-active}

*<Translate android="true" ids="shared_string_menu,maps_and_resources"/>* bölümüne gidin. Ücretsiz sürümde **<Translate android="true" ids="free_version_title"/>** afişi ücretsiz bölgenizi gösterir. Afiş görüntülenmiyorsa sınırsız harita indirme etkindir.


## iOS için OsmAnd'ın tam sürümünü ayrı bir uygulama olarak edinebilir miyim? {#can-i-get-the-full-version-of-osmand-as-a-separate-app-for-ios}

iOS için OsmAnd'ın yalnızca tek bir sürümü bulunmaktadır. Tam sürüme erişmek için uygulama içi satın alımlar yoluyla ek işlevlerin kilidini açmanız gerekir.


## Ücretsiz sürüme hangi haritalar dahildir? {#what-maps-are-included-in-the-free-version}

OsmAnd'ın ücretsiz sürümü bir bölgenin tüm haritalarını içerir. Bölge; bir ülke ya da ABD, Kanada, Rusya, Brezilya, Hindistan, Çin ve Avustralya'daki bir eyalettir.

- İndirdiğiniz ilk harita ücretsiz bölgenizi belirler. Bu bölgenin diğer haritaları sınırsız olarak indirilir.
- Cihazınızda zaten bulunan haritaların güncellemeleri ücretsizdir.
- Dünya genel haritası ile eş yükselti eğrileri ve Wikipedia gibi eklenti haritaları ücretsiz bölgeye dahil sayılmaz.
- OsmAnd 5.5 öncesinde ücretsiz sürümü kullandıysanız ücretsiz bölgeniz, mevcut konumunuza veya en çok harita verisi indirdiğiniz bölgeye göre belirlenir. Daha önce indirdiğiniz tüm haritalar cihazınızda kalır ve güncellenmeye devam eder.

**Not:** OsmAnd'ın 5.5'ten önceki sürümlerinde ücretsiz sürüm, iOS'ta 5, Android'de ise 7 harita indirme içerir. Her harita güncellemesi, yeni bir harita indirmek gibi indirme olarak sayılır; bu nedenle cihazınızda zaten bulunan haritaları güncellemek de ücretsiz indirme sayısını azaltır.


## Ücretsiz sürümde başka bir bölgenin haritalarını nasıl indirebilirim? {#how-can-i-download-maps-of-another-region-in-the-free-version}

Ücretsiz bölgenizin dışındaki bir haritayı indirdiğinizde OsmAnd iki seçenek sunar:

- **<Translate android="true" ids="free_region_delete_and_download"/>** — yeni haritanın bölgesi ücretsiz bölgeniz olur. Önceki bölgenin haritaları silinir; dünya genel haritası ve eklenti haritaları ise cihazınızda kalır.
- **<Translate android="true" ids="get_unlimited_downloads"/>** — tüm bölgelerin haritalarını içeren [Maps+](../purchases/index.md) satın alma ekranını açar.

Ücretsiz bölgenizi değiştirmek mümkündür, ancak değiştirme sayısı sınırlı olabilir.


## OsmAnd Cloud için Doğrulama Kodu Alınamadı {#verification-code-for-osmand-cloud-not-received}

Bir **OsmAnd Cloud** hesabı oluştururken **doğrulama kodunu** almazsanız, sorunu çözmek için aşağıdaki adımları izleyin:  

1. E-posta adresinizi kontrol edin.  
    **Doğru e-posta adresini** girdiğinizden emin olun. E-posta, **OsmAnd Pro** satın almak veya **OsmAnd Cloud** hesabınızı kaydetmek için kullanılan e-posta ile eşleşmelidir.  

2. Spam klasörlerini kontrol edin.  
    Bazen doğrulama e-postası spam olarak filtrelenebilir. **Spam**, **Gereksiz** veya **Promosyonlar** klasörlerinizde **OsmAnd**'dan gelen bir e-posta arayın.  

3. Kodun gelmesini bekleyin.  
    Bazı durumlarda, aktivasyon kodu e-postası **gecikebilir**. Bu, ek gecikmelere neden olabileceğinden, kısa bir süre içinde **birden fazla aktivasyon denemesinden** kaçının.  

4. Kodu yeniden göndermeyi deneyin.  
    **OsmAnd Cloud giriş ekranına** geri dönün ve mevcutsa **Kodu Yeniden Gönder**'i seçin. Başka bir kod istemeden önce birkaç dakika bekleyin.  

5. E-posta sunucusu kısıtlamalarını doğrulayın.  
    Bir **kurumsal veya özel e-posta alanı** kullanıyorsanız, e-postanın engellenmediğinden emin olmak için **e-posta sağlayıcınızla** kontrol edin. Sorunlar devam ederse farklı bir e-posta hizmeti (örneğin, Gmail, Outlook) kullanmayı düşünün.

<!--
## Satın Almalar ve Ödemeler {#purchases--payments}

- Satın Alma Görünmüyor
- Satın Alma Geri Yüklenmiyor
- Ödeme Sorunları
- Geri Ödeme Politikası
- Satın alma sorunlarına adım adım çözümler.
- Google Play, Huawei AppGallery önbelleğini temizleme talimatları.
- Satın alma görünmezse veya işlem başarısız olursa ne yapmalı.
- Satın alma görünmüyor - hesabınızı kontrol etme ve satın alımlarınızı geri yükleme önerileri.
- Ödeme sorunları - ödeme sorunları durumunda Google Play Destek ile iletişime geçme talimatları.


## SSS {#faq}

- Android ve iOS arasında bir satın almayı aktarabilir miyim?
- Bir satın almayı birden fazla cihazda kullanabilir miyim?
- Satın alma neden görünmüyor?
- Ödeme ayrıntılarını nerede bulabilirim?
- OsmAnd+'ı Android ve iOS arasında aktarabilir miyim?
- Uygulamayı yeniden yükledikten sonra satın alımları nasıl geri yüklerim?
- OsmAnd Pro nedir ve avantajları nelerdir?
- Aboneliğimi Google Play olmadan etkinleştirebilir miyim?
- Satın alımımı ailemle paylaşabilir miyim?
- OsmAnd+'ı başka bir telefona nasıl aktarırım?
- Yeniden yükledikten sonra satın alımım neden görünmüyor?
- Satın alımımı neden devam ettiremiyorum?
- Aboneliğimin etkin olup olmadığını nasıl anlarım?
- Bir satın almayı birden fazla cihazda kullanabilir miyim?
- OsmAnd'ı Google Play olmadan satın alabilir miyim?
- Ödeme ayrıntılarımı nerede bulabilirim?
-->