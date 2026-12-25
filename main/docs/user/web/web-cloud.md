---
sidebar_position: 2
sidebar_label:  Account
title: OsmAnd Account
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


## Overview {#overview}

Signing in with an OsmAnd account turns the [OsmAnd Web Planner](https://osmand.net/map) from a simple map viewer into your personal workspace. The same account that you use in the mobile app connects the website to your OsmAnd Cloud data and purchases, so you can access your saved content and subscriptions in a single place on the web.


## Authorization {#authorization}

### Sign Up {#sign-up}

To access OsmAnd Web features, you need to create an account. Use the Sign Up flow:

- Go to the [**OsmAnd Map Portal**](https://osmand.net/map).
- Open the **Account** menu.
- Select **Create new account**. The Create new account dialog opens.
- In the **Email** field, enter the email address you want to use for your OsmAnd account and click **Continue**.
- A verification code is sent to this email address. Check your inbox (and spam folder if needed).
- In the next dialog, enter the Verification code and click **Continue** to confirm your email. If you did not receive the code, use the **I didn't receive verification code** link and follow the instructions.

After the code is verified, your web account is created and you are signed in automatically.

![Web Sign Up](@site/static/img/web/web_sign_up.png) ![Web Sign Up](@site/static/img/web/web_ver_code.png)


### Login {#login}

If you already have an OsmAnd account, you can sign in on the [**OsmAnd Map Portal**](https://osmand.net/map) with the same email and password. Go to the **Account menu** and choose the **Log in option**. In the dialog that opens, enter the email address linked to your OsmAnd account, type your password, and select **Continue**. After a successful login, the OsmAnd Account panel opens and you can work with your data, purchases and settings.


## Managing Account {#managing-account}

### My Data {#my-data}

You can download backups that were created and synced from your mobile device via **OsmAnd Cloud**.  
Go to: *General Menu → Account → My data (OsmAnd Cloud) → Download all*

This section displays:

- The number of files stored in your cloud.
- Total storage volume used.
- Available cloud storage space.

> 💡 Only backups created on devices where **OsmAnd Cloud** is enabled will appear here.

If you want to save a copy of all your data, use **Download all**. This opens a dialog where you can:

- Select which data to export (for example, *My places, Settings, Resources, Maps*),
- Choose the export format (*ZIP or OSF*).
- See an estimate of the download size and time.

Click **Download Backup** to start the export and save the archive to your computer.

![Web Account](@site/static/img/web/web_download_all.png)

### Payments and Purchases {#payments-and-purchases}

This section shows all products and subscriptions linked to your OsmAnd account. To open it,  
Go to: *General Menu → Account → Payments and Purchases*

Here you can see a list of all purchases associated with your email:
- Free and paid plans (such as OsmAnd Start or OsmAnd Pro).
- One-time products (e.g. Maps+ or special editions).
- Subscriptions that renew monthly or annually.

One-time products that are no longer valid, for example refunded purchases, and subscriptions that expired more than a month ago are not shown in the list.

For each item the list shows:
- Product name and icon.
- Type – monthly subscription, annual subscription or one-time payment.
- Status – *Active, Expired or Canceled*.
- Date information.

If you click a product in the list, the details page opens. There you can see where the product was purchased (*Google Play, Apple App Store, Huawei AppGallery, Amazon* or *OsmAnd Web*) and find a link or instructions on how to manage or cancel the subscription in the corresponding store. If the product was purchased on OsmAnd Web (FastSpring), the details page shows a **Manage subscription** link that opens the FastSpring account management portal, where you can update your payment method, cancel or re-activate the subscription, change the plan, or download invoices.

If there are no purchases linked to your account yet, this section shows an empty state with the message **You don’t have any purchases** and a **Learn more** button that leads to a page with available OsmAnd plans and upgrade options.

For more details on using your purchases across different platforms, read about [cross-platform access](../purchases/cross.md).

![Web Account](@site/static/img/web/web_purchases.png)

### Cloud Sync {#cloud-sync}

Cloud Sync lets you access the data you synced to OsmAnd Cloud directly on the [Web Map Portal](https://osmand.net/map/). Once you sign in with your OsmAnd Start or OsmAnd Pro account, the website displays the Favorites, Tracks, and backup files that you previously synced from your mobile app. It’s a simple way to view your cloud content on a larger screen and download your backups whenever you need.

These items become visible in the menu right after you sign in on the website. To update this information, you need to sync your data from your devices using the [Sync now action](https://osmand.net/docs/user/personal/osmand-cloud#last-sync) in the mobile app.

Cloud Sync availability depends on your account type:
- [OsmAnd Start](https://osmand.net/docs/user/personal/osmand-cloud#osmand-start) – syncs [Favorites](../web/web-favorites.md) and displays them on the web. Backups of the other [supported data types](../personal/osmand-cloud.md#osmand-start), including history, markers, itinerary groups (Android), and Quick Actions, can be downloaded through [My Data](#my-data).
- OsmAnd Pro – syncs [Tracks](../web/web-tracks.md), Favorites, and [Backups](#my-data), and unlocks full web access to cloud data.

![Web Track](@site/static/img/web/web_track_start.png) ![Web Track](@site/static/img/web/web_track_pro.png)

### OsmAnd Cloud {#osmand-cloud}

When you are signed in, the OsmAnd Cloud section appears in Menu → Settings and includes Changes and Trash.

**Changes** option shows a chronological list of files stored in your OsmAnd Cloud account. Items are grouped by month and include the file name, the type of change (for example, added, modified or deleted), the time of the last update and the device that created it. For each entry, you can open the three-dot menu and choose *Download* to save the selected file to your computer, or *Delete*.

**Trash** option contains files that were deleted from OsmAnd Cloud. The list is also grouped by month and shows when each file was removed and from which device. Use the three-dot menu next to a file to *Download* a copy, *Restore from trash* (return the file to OsmAnd Cloud so it becomes available again in your data), or *Delete immediately* to remove it permanently. This helps prevent accidental data loss while still letting you free up cloud storage when you are sure a file is no longer needed. You can also clear all deleted items at once by clicking the Trash icon in the Trash panel header. This opens the **Empty trash** dialog, where you confirm deletion to permanently remove all files from Trash.

![Web Cloud](@site/static/img/web/web_changes.png) ![Web Cloud](@site/static/img/web/web_trash.png)

### Connected Apps — Garmin Connect {#connected-apps}

The **Connected Apps** section allows you to link external services to your OsmAnd account. [Garmin Connect™](https://connect.garmin.com/app/) integration provides automatic synchronization of Garmin activities. To open it, go to: *OsmAnd Web Map → Account → Connected apps*.

Garmin Connect integration is available only for [OsmAnd Pro](https://osmand.net/docs/user/purchases/) users. If you do not have an active Pro subscription, selecting the Garmin Connect item opens the Pricing page.

To connect your Garmin Connect™ account, click **Connect**. You will be redirected to the Garmin authorization page, where you need to sign in and grant access to your Garmin Connect™ data. During authorization, you can enable synchronization of recent activities to import data from the past 30 days. Activities older than 30 days cannot be imported automatically.

After connection, OsmAnd creates a dedicated Garmin Connect folder in the [Tracks section](./web-tracks.md) and begins importing activities automatically. New activities recorded in Garmin Connect™ are added to this folder without manual import. The folder is also synchronized with OsmAnd mobile apps when [OsmAnd Cloud](../personal/osmand-cloud.md) is enabled.

The Garmin Connect menu contains two sections: **My data** and **Settings**. In My data, you can view the number of synchronized activities, open the last retrieved activity, or open the Garmin Connect™ Activities page using the **View on Garmin Connect™** button. In Settings, you can configure which activity types should be synchronized using the Activities to sync option.

Activities are grouped into categories such as Cycling, Walking & Running, Water Sports, and Winter & Other Sports. Individual activity types can be enabled or disabled. By default, all supported activity types are selected after connection.

To disconnect your Garmin Connect™ account, go to *Settings → Disconnect* and confirm the action. Previously imported tracks remain in the Garmin Connect folder, but new activities will no longer be synchronized.

![Garmin Connect](@site/static/img/web/garmin_connect_new.webp) ![Garmin Connect](@site/static/img/web/garmin_connect_2_new.png)


### Connected Apps — AI Assistants {#ai-assistants}

AI assistants, such as Claude, can work with your OsmAnd Cloud data on request. For example, an assistant can find a favorite, analyze a recorded track, build a route between points, or save a new track to OsmAnd Cloud. The assistant never receives your OsmAnd password.

AI assistants are available only for [OsmAnd Pro](https://osmand.net/docs/user/purchases/) users. If you do not have an active Pro subscription, the **AI assistants** item shows the Pro button.

Access is off by default. To allow it, go to *OsmAnd Web Map → Account → Connected apps* and turn on the **AI assistants** switch.

To connect an assistant:

1. In the assistant, add a custom connector with the server URL `https://osmand.net/mcp`.
2. Log in to your OsmAnd account when the assistant opens the OsmAnd page.
3. On the permission page, choose **View** or **Edit** for each data group, and approve access. Edit includes View and is always off at first.

Data groups:

- **Account** — email and OsmAnd Pro status (view only).
- **Favorites** — saved places and their groups.
- **Tracks** — GPX tracks and track folders.
- **Map markers** — markers and itineraries.
- **OSM edits** — your OpenStreetMap edits and notes.
- **History** — search and navigation history.
- **Settings** — profiles, plugins, quick actions, map sources.
- **Other files** — map styles, routing files, media notes, maps.

Tracks and other files saved by an assistant appear in OsmAnd Cloud and are synchronized with the OsmAnd mobile apps.

Connected assistants are listed under the **AI assistants** switch, each with a summary of its permissions. Select an assistant to open the **Permissions** dialog, where you can change View and Edit for each group and select **Save**. Changes apply to the assistant's next request. To remove an assistant's access, select **Disconnect**. Turning off the **AI assistants** switch disconnects all assistants.

![AI assistants permissions](@site/static/img/web/ai_assistants_permissions.webp)


## Troubleshooting {#troubleshooting}

### Reset Password {#reset-password}

If you do not remember your password, use the **I don’t have or forgot password** link in the login dialog. This opens the **Change or reset password** panel. Enter the email address you used to create your account and click **Continue**. A message with a verification code is sent to this email. On the next screen, type the verification code and your new password, then select **Continue** to confirm. When the code is accepted, your password is updated and you can log in to OsmAnd Web with the new credentials.

![Web Account](@site/static/img/web/web_password.png)

### Change Email Address {#change-email-address}

To update your email address,  
Go to *General Menu → Account → Email → ⋮ → Change email*

The Change email dialog appears. A verification code is sent to the current email address. Enter this code in the **Code from Old Email** field, specify the new address in **New Email**, then select **Next**. A second verification code is sent to the new email address. Enter it in the **Code from New Email** field and select **Finish**. When the code is accepted, the *Email changed successfully* message appears and you are logged out of your account. Select **Login using new credentials** to open the login form with your new email address already filled in. For security reasons, a notification is also sent to your previous email address.

![Web Account](@site/static/img/web/web_email_new.png)

### Logout and Delete Account {#logout-and-delete}

![Web Account](@site/static/img/web/web_logout_new.png)

The OsmAnd Account panel contains controls for ending the current web session and permanently removing the account.

To log out, open OsmAnd Account and use the **Logout** button in the top-right corner of the panel (icon with an arrow leaving a square). Selecting Logout closes the account panel and ends the active session on the website.

To delete an account, select **Delete account** at the bottom of the OsmAnd Account panel. A confirmation dialog appears with the message *“Are you sure you want to do this?”* and a short explanation that all data and account details will be removed from OsmAnd Cloud and secondary devices will lose access to paid features. A verification code is sent to the account email address. Enter the email address of your account in the **Your email address** field. If the field is empty or the address does not match the account you are logged in with, an error appears under the field and nothing is sent. Enter the code in the **Code from Email** field. If the code is incorrect, an error appears under this field. Choose **DELETE ACCOUNT** to complete the process. This operation is permanent and cannot be undone.

![Web Account](@site/static/img/web/web_delete.webp)


## Related Articles {#related-articles}

- [Introduction](./web-overview.md)
- [Cross-Platform Purchases](../purchases/cross.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)
- [Tracks](./web-tracks.md)


