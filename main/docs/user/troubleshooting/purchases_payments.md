---
sidebar_position: 2
title:  Purchases & Payments
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';


## Cross-Platform Purchases {#cross-platform-purchases}

**OsmAnd Pro** and **Maps+** (*All World Maps* for iOS) are **cross-platform subscriptions** available for Android and iOS starting with OsmAnd 5.0. Cross-platform means that if you purchase a subscription, for example, in one of the Android stores (Google Play, Huawei AppGallery), you can also use it on iOS and in the web version.

- Cross-platform subscription can be used on multiple devices and platforms **if linked to the same OsmAnd Cloud account**.

- One-time purchases such as **OsmAnd+** (Android) and store-specific purchases are not transferable between platforms.

- You can use OsmAnd Pro on up to 6 devices, even if they run different operating systems.

- Always ensure you're using the same OsmAnd Cloud account across all devices to access your purchases.

- For more details, see: [Android purchases](../purchases/android.md), [iOS purchases](../purchases/ios.md), [Cross platfrom purchases](../purchases/cross.md) and [OsmAnd Map Portal](../purchases/web.md).


### How to link your purchase to OsmAnd Cloud account {#how-to-link-your-purchase-to-osmand-cloud-account}

1. If you **don’t have** an OsmAnd Cloud account:

    - Open the OsmAnd app on the device where you made the purchase.
    - Go to *Menu → Settings → OsmAnd Cloud*.
    - Tap **Create new account**.
    - After creating the account, go to *OsmAnd Menu → Settings → Purchases*.
    - Tap **Restore purchases** to link your purchase to a new account.

2. If you **already have** an OsmAnd Cloud account:

    - Make sure you are logged into the OsmAnd Cloud account on the device where you made the purchase.  
    - Navigate to *OsmAnd Menu → Settings → OsmAnd Cloud → I already have an account*
    - After logging into your account, go to *OsmAnd Menu → Settings → Purchases*.
    - Tap **Restore purchases** to synchronize the purchase with your account.


> For more information, read [OsmAnd Cloud](../personal/osmand-cloud.md#cross-platform), [Cross platfrom purchases](../purchases/cross.md) articles.


### Purchase Association with Multiple OsmAnd Cloud Accounts {#purchase-association-with-multiple-osmand-cloud-accounts}


A cross-platform purchase, such as _Maps+_ and _Pro_, is linked to the OsmAnd Cloud account that was last activated on the device holding the original purchase receipt (from the App Store or Google Play). If a user on this device logs out of their primary account (`OsmAnd Cloud account A`) and logs into a new one (`OsmAnd Cloud account B`), the OsmAnd system automatically transfers the license to the new `OsmAnd Cloud account B`. As a result, your original OsmAnd Cloud account loses its purchases status on other platforms, as the license can only be active on one OsmAnd Cloud account at a time.

Technically, this works as follows: the purchase itself belongs to your Apple ID or Google Account, not to an OsmAnd account. The OsmAnd app on the device with the purchase simply informs our server which OsmAnd Cloud account is currently active. The server, in turn, grants cross-platform access to that account. Therefore, the last account to log in on the "main" device always becomes the holder of the license.

To restore the purchase to the correct account (`OsmAnd Cloud account A`), you must perform the reverse action. On the same device where the purchase was made, you need to log out of the incorrect `OsmAnd Cloud account B` and log back into `OsmAnd Cloud account A`. This process will force the system to re-verify the purchase receipt and re-link the license to the correct `OsmAnd Cloud account A`, restoring its cross-platform status.

> For more information, read [Cross platfrom purchases](../purchases/cross.md) articles.

## How to Buy and Restore OsmAnd in the Huawei AppGallery without Huawei Mobile Services {#how-to-buy-and-restore-osmand-in-the-huawei-appgallery-without-huawei-mobile-services}

1. **Buy OsmAnd**:
   - First, enable *Install from Unknown Sources* in your device's settings. You can usually find this option in **Settings → Security**.
   - Install the [Huawei Mobile Services (HMS Core)](https://consumer.huawei.com/za/community/details/Download-the-latest-Huawei-HMS-Core-APK-5-3-0-312/topicId-142217/), which is essential for app compatibility.
   - Next, open *Huawei AppGallery* on the [OsmAnd](https://appgallery.huawei.com/#/app/C101486545) page and download the app.
   - Only the free version is available for download initially. To make a purchase, go to OsmAnd *Menu → Settings → Purchases* and select the required type.
   - For further details, visit [this page](https://osmand.net/docs/user/purchases/android#install-application).

2. **Restore purchase**:
   - To restore your purchase, log in to *Huawei AppGallery* using the same account associated with your OsmAnd purchase.
   - Check your transaction history in the [Huawei App Gallery order history](https://consumer.huawei.com/en/support/content/en-us00694318/).
   - You may need to update *Huawei AppGallery* and clear the cache to avoid issues.
   - To restore your purchases, follow *Menu → Settings → Purchases → Restore Purchases* in OsmAnd.
   - For more information, see the article [Android Purchases](https://osmand.net/docs/user/purchases/android#restore-subscription--in-app).

<!--
- Instructions for setting up Huawei Mobile Services.
- How to buy OsmAnd without HMS Core.
- Restore purchases in the Huawei AppGallery.
-->

## Amazon store is closing - what to do {#amazon-store-is-closing---what-to-do}

On **August 20, 2025**, Amazon will shut down the Amazon Appstore for Android devices. You can read the official announcement [here](https://developer.amazon.com/apps-and-games/blogs/2025/02/upcoming-changes-to-amazon-appstore-for-android-devices-and-coins-program).

If you have made purchases via Amazon, you will need to **transfer your subscriptions (Pro, Maps+) or in-app (Maps+) purchases** to another platform.

➡️ Currently, [cross-platform transfer is possible for subscriptions and in-app purchases](../purchases/cross.md).  
❗ **OsmAnd+** (standalone app) cannot be transferred between platforms via OsmAnd Cloud account. For assistance, please contact **support@osmand.net**.

If your Amazon purchase cannot be activated automatically through OsmAnd Cloud, contact OsmAnd Support — **support@osmand.net** — for manual transfer. Provide the Amazon transaction number starting with D01-. A screenshot showing the purchased product is also recommended.

Purchases made more than 10 years ago cannot be transferred.

## How to restore the Topography (formerly Contour lines) plugin purchase {#how-to-restore-the-topography-formerly-contour-lines-plugin-purchase}

To restore the [Topography plugin](https://play.google.com/store/apps/details?id=net.osmand.srtmPlugin.paid):

1. Log into the same Google Play account used to purchase the Topography plugin, and install [the app](https://play.google.com/store/apps/details?id=net.osmand.srtmPlugin.paid).
2. If the *Install* button is inactive, ensure that both the Google Play and OsmAnd apps are up to date. Clear their cache, restart your device, and try installing the plugin again.
3. After installation, enable the Topography plugin in the *[OsmAnd menu → Plugins](../plugins/topography.md)*, download the required files in the *[Maps and Resources](../start-with/download-maps.md#maps-and-resources)*, and activate it through the *[Configure map menu](../map/configure-map-menu.md)*.


## How to identify if OsmAnd Unlimited is active {#how-to-identify-if-osmand-unlimited-is-active}

Navigate to *<Translate android="true" ids="shared_string_menu,maps_and_resources"/>*. In the free version, the **<Translate android="true" ids="free_version_title"/>** banner shows your free region. If the banner is not displayed, unlimited map downloads are active.


## Can I get the full version of OsmAnd as a separate app for iOS? {#can-i-get-the-full-version-of-osmand-as-a-separate-app-for-ios}

For iOS, there is only one version of OsmAnd available. To access the full version, you need to unlock additional functions through in-app purchases.


## What maps are included in the free version? {#what-maps-are-included-in-the-free-version}

The free version of OsmAnd includes all maps of one region. A region is a country, or a state in the USA, Canada, Russia, Brazil, India, China, and Australia.

- The first map you download sets your free region. Other maps of this region download without limits.
- Updates of maps already on your device are free.
- The world overview map and plugin maps, such as contour lines and Wikipedia, do not count toward the free region.
- If you used the free version before OsmAnd 5.5, your free region is set by your current location or by the region with the most downloaded map data. All maps you downloaded earlier stay on your device and keep updating.

**Note:** In OsmAnd versions earlier than 5.5, the free version includes 5 map downloads on iOS and 7 on Android. Each map update counts as a download in the same way as downloading a new map, so updating maps already on your device also reduces the number of free downloads.


## How can I download maps of another region in the free version? {#how-can-i-download-maps-of-another-region-in-the-free-version}

When you download a map outside your free region, OsmAnd offers two options:

- **<Translate android="true" ids="free_region_delete_and_download"/>** — the region of the new map becomes your free region. Maps of the previous region are deleted, while the world overview map and plugin maps stay on your device.
- **<Translate android="true" ids="get_unlimited_downloads"/>** — opens the purchase of [Maps+](../purchases/index.md) with maps of all regions.

The number of free region replacements is limited. When a replacement is not available, OsmAnd asks for your email to replace your free region once more, or offers Maps+.


## Verification Code for OsmAnd Cloud Not Received {#verification-code-for-osmand-cloud-not-received}

If you do not receive the **verification code** when creating an **OsmAnd Cloud** account, follow these steps to resolve the issue:  

1. Check your email address.  
    Ensure that you have entered the **correct email address**. The email should match the one used for purchasing **OsmAnd Pro** or registering your **OsmAnd Cloud** account.  

2. Check spam folders.  
    Sometimes, the verification email may be filtered as spam. Look for an email from **OsmAnd** in your **Spam**, **Junk**, or **Promotions** folders.  

3. Wait for the code to arrive.  
    In some cases, the activation code email may be **delayed**. Avoid **multiple activation attempts** within a short period, as this can cause additional delays.  

4. Try resending the code.  
    Return to the **OsmAnd Cloud login screen** and select **Resend Code** if available. Wait a few minutes before requesting another code.  

5. Verify email server restrictions.  
    If you are using a **corporate or custom email domain**, check with your **email provider** to ensure the email is not being blocked. Consider using a different email service (e.g., Gmail, Outlook) if issues persist.

<!--
## Purchases & Payments {#purchases--payments}

- Purchase Not Showing
- Purchase Not Restoring
- Payment Issues
- Refund Policy
- Step-by-step solutions to problems with purchases.
- Instructions for clearing the cache of Google Play, Huawei AppGallery.
- What to do if the purchase does not appear or the transaction fails.
- Purchase not showing up - recommendations on how to check your account and restore your purchases.
- Payment issues - instructions for contacting Google Play Support in case of paymentissues.


## FAQ {#faq}

- Can I transfer a purchase between Android and iOS?
- Can I use a purchase on multiple devices?
- Why does the purchase not appear?
- Where can I find payment details?
- Can I transfer OsmAnd+ between Android and iOS?
- How can I restore purchases after reinstalling the app?
- What is OsmAnd Pro and what are its advantages?
- Can I activate my subscription without Google Play?
- Can I share my purchase with my family?
- How do I transfer OsmAnd+ to another phone?
- Why doesn't my purchase appear after reinstalling?
- Why can't I resume my purchase?
- How do I know if my subscription is active?
- Can I use one purchase on multiple devices?
- Can I buy OsmAnd without Google Play?
- Where can I find my payment details?
-->

