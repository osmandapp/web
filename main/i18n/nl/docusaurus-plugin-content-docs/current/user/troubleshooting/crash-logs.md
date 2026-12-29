---
source-hash: 2e48c3b33b0a1b2f2052d01d162cbc2eea2150966936da2a46c59204f2985986
sidebar_position: 5
title: Crashlogs
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';

## Overzicht {#overview}

Crash logs zijn waardevolle diagnostische hulpmiddelen die ontwikkelaars helpen bij het identificeren en oplossen van problemen en bugs die ervoor zorgen dat de applicatie crasht of zich onverwacht gedraagt. Het is mogelijk om logs van uw apparaat te delen met het OsmAnd-ontwikkelteam. Als OsmAnd onverwacht wordt afgesloten, biedt de app ook aan om bij de volgende start een crashrapport te verzenden.


## Crash- en App-logs {#crash-and-app-logs}

Met OsmAnd kunt u twee soorten gegevens naar ontwikkelaars sturen:

- **Crash logs**. Worden gegenereerd wanneer de OsmAnd-app een kritieke fout of uitzondering tegenkomt die ervoor zorgt dat deze crasht. Deze logs bieden gedetailleerde informatie over de status van de applicatie tijdens de storing, inclusief buildgegevens, stack traces, foutmeldingen en andere relevante details.
- **Logs van de huidige sessie/app-logs**. Een registratie van de OsmAnd-logstroom die verschillende gebeurtenissen en berichten vastlegt. Deze logs helpen ontwikkelaars het gedrag van de app te monitoren, de uitvoeringsstroom te volgen, specifieke acties te traceren en niet-crashgerelateerde problemen te onderzoeken. Logcat logs bevatten meestal registraties van activiteit vanaf het moment dat de app voor het laatst is gestart.

:::caution Uw privé-informatie
Wees voorzichtig bij het verzenden van app-logs, aangezien deze privé-informatie kunnen bevatten, zoals apparaatlocatie, zoekopdrachten, routebouwresultaten en navigatiegegevens.
:::


### Logs verzenden vanuit de OsmAnd-app {#send-logs-from-osmand-app}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Crashlogs verzenden vanaf Android 1](@site/static/img/troubleshooting/send_logs_andr_5.webp)  ![Crashlogs verzenden vanaf Android 2](@site/static/img/troubleshooting/send_logs_andr_new_2.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Crashlogs verzenden vanaf iOS](@site/static/img/troubleshooting/send_logs_ios.webp)

</TabItem>

</Tabs>

1. Ga naar *<Translate android="true" ids="shared_string_menu,shared_string_help,send_crash_log"/>* of *<Translate android="true" ids="send_logcat_log"/>* (Android)/*Huidig app-log verzenden* (iOS). Afhankelijk van uw situatie, selecteert u het juiste type log. U kunt de sectie [Crash- en App-logs](#crash-and-app-logs) raadplegen voor details over de verschillen tussen de logtypen.
2. Kies in het pop-upmenu waar u de logs naartoe wilt sturen of waar u ze wilt opslaan: een e-mailapp, een cloudopslagapp of een bestandsbeheerder om ze op uw apparaat op te slaan. We raden aan de logs naar `support@osmand.net` te verzenden.
3. Als u de logs per e-mail verstuurt, tik dan op de knop *Verzenden*.

<!--
### Send Logs from iOS Devices {#send-logs-from-ios-devices}

1. Logs from iOS devices can be sent:

    - Automatically.
        - Navigate to OsmAnd app *<Translate ios="true" ids="shared_string_menu,shared_string_help,report_an_issues"/> (<Translate ios="true" ids="send_log"/>)*.  
        - Then, using your email app, we recommend sending the logs to `support@osmand.net`.

    - Manually.
        - Navigate to the iOS system app *Files → On my iPhone (or On my iPad) → OsmAnd Maps → Logs*.

    ![Send crash logs iOS 1](@site/static/img/troubleshooting/send_logs_ios_1.png)  ![Send crash logs iOS 2](@site/static/img/troubleshooting/send_logs_ios_2.png)

2. Send [IPS-format](https://docs.fileformat.com/misc/ips/#formats-for-ios-analytics-data) of logs and authorization data:
    - On iOS 15 or older: *Settings → Analytics → Analytics Data → OsmAnd Maps ips-format file*.
    - On iOS 16 or newer:  *Settings → Privacy & Security → Analytics & Improvements → Analytics Data → OsmAnd Maps ips-format file*.
    - Then, using your email app, we recommend sending the logs to `support@osmand.net`.

    ![Send crash logs iOS 1](@site/static/img/troubleshooting/send_log_ios.png)  ![Send crash logs iOS 2](@site/static/img/troubleshooting/log_1_ios.png)
-->

### Crashrapport verzenden na een crash {#send-crash-report-after-a-crash}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Als OsmAnd tijdens de vorige keer onverwacht is afgesloten, verschijnt het Crash-dialoogvenster de volgende keer dat u de app start. Het verschijnt nadat de app is gecrasht, nadat deze niet meer reageert (Android 11 en later), of na een crash in de native code van de app (Android 12 en later). Het dialoogvenster verschijnt niet terwijl navigatie actief is.

- *Verzenden* — verstuurt het crashrapport rechtstreeks naar het OsmAnd-ontwikkelteam, zonder een e-mailapp te gebruiken. Een bericht bevestigt of het rapport is verzonden.
- *Negeren* — sluit het dialoogvenster zonder het rapport te verzenden.

Het rapport bevat technische informatie over de status van de app en het geheugengebruik vóór de crash, samen met het recente log van de app.

</TabItem>

<TabItem value="ios" label="iOS">

Als OsmAnd tijdens de vorige keer onverwacht is afgesloten, verschijnt het dialoogvenster Crashlog delen de volgende keer dat u de app start. Het verschijnt nadat de app is gecrasht of nadat het systeem de app onverwacht heeft afgesloten.

- *Verzenden* — verstuurt het crashrapport rechtstreeks naar het OsmAnd-ontwikkelteam, zonder een e-mailapp te gebruiken. Een bericht bevestigt of het rapport is verzonden.
- *Annuleren* — sluit het dialoogvenster zonder het rapport te verzenden.

Het rapport bevat technische informatie over de status van de app en het geheugengebruik vóór de crash, samen met het recente log van de app.

</TabItem>

</Tabs>

## Heap-histogram voor geheugenproblemen (Android) {#heap-histogram-for-memory-problems-android}

:::caution Alleen Android
:::

Een *heap-histogram* is een tabel met wat het Java-geheugen van de app vult: klassennamen met objectaantallen en -groottes. Het helpt ontwikkelaars te achterhalen wat geheugen gebruikt wanneer de app traag wordt, vastloopt of na een tijdje sluit. Het bevat uw locaties, tracknamen of zoekopdrachten niet. OsmAnd maakt een volledige geheugendump op het apparaat, zet deze om in het histogram en verwijdert de dump direct.

Het maken van de dump **bevriest de app 5–10 seconden**. Als u het scherm aanraakt tijdens die tijd, kan Android *OsmAnd reageert niet* tonen. Daarom is automatische verzameling **standaard uitgeschakeld**.

**Wanneer inschakelen:**

- OsmAnd sluit zichzelf of toont herhaaldelijk *reageert niet*, vooral na enige tijd gebruik of wanneer u zoeken opent, de kaart met veel POI's of *Mijn plaatsen* met veel tracks.
- De app wordt trager naarmate hij langer draait en opnieuw starten helpt.
- Het crashrapport meldt dat de app geen geheugen meer heeft (`OutOfMemoryError`).
- OsmAnd-ondersteuning heeft u gevraagd een heap-histogram te verzamelen.

**Wanneer uitlaten:**

- Dagelijks gebruik en navigatie, wanneer de app goed werkt.
- Crashes die direct bij elke start optreden of bij een specifieke actie zoals het openen van één bestand. Een normaal [crashlog](#send-logs-from-osmand-app) is daar voldoende.

**Hoe verzamelen en verzenden:**

1. Schakel de [OsmAnd-ontwikkelplugin](../plugins/development.md) in en ga naar *Hoofdmenu → Plugins → OsmAnd-ontwikkeling → Instellingen → Geheugen → Java-geheugen*.
2. Kies in het paneel *Heap-dump* een van de volgende opties:
    - **Verzamel bij hoog gebruik**. Het histogram wordt automatisch verzameld wanneer Java-geheugen bijna vol is, maximaal één keer per 30 minuten, en wordt bijgevoegd bij het volgende crashrapport. Blijf de app normaal gebruiken totdat het probleem zich opnieuw voordoet.
    - **Nu verzamelen & analyseren**. Verzamelt het histogram direct en toont het resultaat. Gebruik dit wanneer de app al traag is en *Java-geheugen* hoog gebruik toont.
3. Tik op **Rapport delen** om het laatste rapport naar de ontwikkelaars te sturen, of verstuur het vanuit het crashdialoogvenster de volgende keer dat de app start.
4. Schakel *Verzamel bij hoog gebruik* uit zodra het rapport is verzonden.

![Java-geheugen Android](@site/static/img/troubleshooting/heap_histogram_andr_1.webp)  ![Heap-dumppaneel Android](@site/static/img/troubleshooting/heap_histogram_andr_2.webp)


## Tombstone-bestanden verzenden (Android) {#send-tombstone-files-android}

:::caution Cruciaal
Alleen voor gevorderde gebruikers!
:::

In bepaalde complexe of ongebruikelijke gevallen kunnen *[Tombstone-bestanden](https://source.android.com/docs/core/tests/debug)* vereist zijn. Deze bestanden bieden gedetailleerde stack traces voor alle threads in een crashend proces (niet alleen degene die de fout heeft veroorzaakt), een complete geheugenkaart en een lijst van alle open bestandsdescriptors. Tombstone-bestanden zijn essentieel voor het debuggen en diagnosticeren van problemen met native code op het Android-platform.


### Uw apparaat gebruiken {#using-your-device}

Om tombstone-bestanden te exporteren, moet u een bugrapport genereren met behulp van de Android-systeeminstellingen:

1. Schakel *Ontwikkelaarsopties* in (dit scherm is standaard verborgen).
    - Ga naar *Instellingen → Over de telefoon → Software-informatie* (dit pad is geldig voor Samsung-apparaten).
    - Tik zeven keer op *Buildnummer* totdat een pop-up bevestigt dat de ontwikkelaarsmodus actief is.

2. Ga naar *Ontwikkelaarsopties*, meestal onderaan de lijst met instellingen. U kunt ook de zoekfunctie gebruiken.
    - Tik op de optie *Bugrapport maken*.
    - Selecteer het type bugrapport en tik op *Rapporteren*.
  
Nadat het bugrapport klaar is, ontvangt u een melding. Tik op het meldingsvak om het rapport naar uw apparaat te downloaden. Pak het bestand uit en stuur de tombstone-bestanden naar het OsmAnd-ontwikkelaarsteam (e-mail: `support@osmand.net`).

![Crashlogs verzenden vanaf Android 3](@site/static/img/troubleshooting/send_logs_andr_3.png)  ![Crashlogs verzenden vanaf Android 4](@site/static/img/troubleshooting/send_logs_andr_4.png)

:::note
Houd er rekening mee dat bugrapporten privé-gegevens kunnen bevatten, inclusief app-gebruik of locatie.
:::

### ADB gebruiken {#using-adb}

De Android Debugging Bridge (ADB) is een opdrachtregelprogramma waarmee ontwikkelaars hun applicaties kunnen debuggen. Om ADB te gebruiken voor het exporteren van tombstone-bestanden, moet u het eerst downloaden en installeren. Volg de instructies op de [officiële Android-ontwikkelaarssite](https://developer.android.com/tools/releases/platform-tools).

#### Uw apparaat voorbereiden {#prepare-your-device}

Zorg ervoor dat *Ontwikkelaarsopties* zijn ingeschakeld (dit scherm is standaard verborgen) en *USB-foutopsporing* is ingeschakeld:

- Navigeer naar *Instellingen → Over de telefoon → Software-informatie*.
- Tik zeven keer op *Buildnummer* totdat een pop-up bevestigt dat de ontwikkelaarsmodus actief is.
- Schakel in de *Ontwikkelaarsopties* *USB-foutopsporing* in.

Verbind vervolgens uw apparaat via USB met uw werkstation. Als het de eerste keer is dat u verbinding maakt, verschijnt er een pop-up met de vraag om toestemming voor foutopsporing.

#### Bugrapport genereren {#generate-bug-report}

1. Open een opdrachtregelterminal. Gebruik op Mac of Linux de *Terminal*-app en op Windows de *Opdrachtregel*.
2. Navigeer naar de platform-tools-map waar ADB zich bevindt met behulp van de *cd*-opdracht (bijvoorbeeld 'cd /Users/Gebruikersnaam/Downloads/Tools').
3. Genereer het bugrapport:
   - Op Mac: ```adb bugreport```
   - Op Windows: ```adb.exe bugreport```
4. Wacht een paar minuten totdat het rapport is gegenereerd. Het resulterende bestand wordt opgeslagen in de platform-tools-map.
5. Pak het bestand uit.
6. Zoek de map *tombstones* met bestanden zoals *tombstone_00*, *tombstone_01* en dergelijke.
7. Stuur de tombstone-bestanden naar `support@osmand.net`.

<!--
* Open the terminal and call the command:  
```adb bugreport ./output.zip```  
where output.zip is the name of the result file  

* Unzip the result file:  
```unzip file.zip -d destination_folder```  

* Find tombstones folder:  
```cd FS/data/tombstones```
Where you find files like  -->

### Geroote apparaten of Android Studio Emulator gebruiken {#using-rooted-devices-or-android-studio-emulator}

- Met roottoegang tot uw apparaat kunt u de map */data/tombstones* direct openen.  

- Gebruik in Android Studio de emulator om naar *Device File Explorer* te navigeren en de map /data/tombstones te vinden. Binnenin vindt u bestanden met namen zoals *tombstone_00*, *tombstone_01* en andere. Download deze bestanden en stuur ze naar `support@osmand.net`.

Voor meer details over bugrapporten, raadpleeg de [Android-documentatie](https://developer.android.com/studio/debug/bug-report).