---
source-hash: 2e48c3b33b0a1b2f2052d01d162cbc2eea2150966936da2a46c59204f2985986
sidebar_position: 5
title:  Dzienniki awarii
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';


## Przegląd {#overview}

Dzienniki awarii są cennymi narzędziami diagnostycznymi, które pomagają programistom identyfikować i naprawiać problemy oraz błędy powodujące awarię aplikacji lub nieoczekiwane zachowanie. Udostępnianie dzienników z urządzenia zespołowi programistów OsmAnd jest możliwe. Jeśli OsmAnd zamknie się nieoczekiwanie, aplikacja oferuje również wysłanie raportu o awarii przy następnym uruchomieniu.


## Dzienniki awarii i dzienniki aplikacji {#crash-and-app-logs}

OsmAnd umożliwia wysyłanie dwóch typów danych do programistów:

- **Dzienniki awarii**. Generowane, gdy aplikacja OsmAnd napotka krytyczny błąd lub wyjątek powodujący jej awarię. Dzienniki te dostarczają szczegółowych informacji o stanie aplikacji podczas awarii, w tym dane kompilacji, ślady stosu, komunikaty o błędach i inne istotne szczegóły.
- **Dzienniki bieżącej sesji/aplikacji**. Zapis strumienia dzienników OsmAnd przechwytujący różne zdarzenia i komunikaty. Dzienniki te pomagają programistom monitorować zachowanie aplikacji, śledzić przepływ wykonania, śledzić określone działania i badać problemy niezwiązane z awariami. Dzienniki Logcat zazwyczaj zawierają zapisy aktywności od ostatniego uruchomienia aplikacji.

:::caution Twoje prywatne informacje
Zachowaj ostrożność podczas wysyłania dzienników aplikacji, ponieważ mogą one zawierać prywatne informacje, takie jak lokalizacja urządzenia, zapytania wyszukiwania, wyniki budowania tras i dane nawigacyjne.
:::


### Wysyłanie dzienników z aplikacji OsmAnd {#send-logs-from-osmand-app}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Wyślij dzienniki awarii z Androida 1](@site/static/img/troubleshooting/send_logs_andr_5.webp)  ![Wyślij dzienniki awarii z Androida 2](@site/static/img/troubleshooting/send_logs_andr_new_2.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Wyślij dzienniki awarii z iOS](@site/static/img/troubleshooting/send_logs_ios.webp)

</TabItem>

</Tabs>

1. Przejdź do *<Translate android="true" ids="shared_string_menu,shared_string_help,send_crash_log"/>* lub *<Translate android="true" ids="send_logcat_log"/>* (Android)/*Wyślij bieżący dziennik aplikacji* (iOS). W zależności od sytuacji wybierz odpowiedni typ dziennika. Szczegóły dotyczące różnic między typami dzienników można znaleźć w sekcji [Dzienniki awarii i dzienniki aplikacji](#crash-and-app-logs).
2. W wyskakującym menu wybierz, gdzie wysłać lub zapisać dzienniki: aplikację pocztową, aplikację magazynu w chmurze lub menedżer plików, aby zapisać je na urządzeniu. Zalecamy wysłanie dzienników na adres `support@osmand.net`.
3. Jeśli wysyłasz dzienniki e-mailem, stuknij przycisk *Wyślij*.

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

### Wyślij raport o awarii po awarii {#send-crash-report-after-a-crash}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Jeśli OsmAnd zamknął się nieoczekiwanie podczas poprzedniego uruchomienia, przy następnym starcie aplikacji pojawi się okno Awaria. Pojawia się ono po awarii aplikacji, po jej przestaniu odpowiadać (Android 11 i nowszy) lub po awarii w natywnym kodzie aplikacji (Android 12 i nowszy). Okno nie pojawia się, gdy nawigacja jest aktywna.

- *Wyślij* — wysyła raport o awarii bezpośrednio do zespołu programistów OsmAnd, bez użycia aplikacji pocztowej. Komunikat potwierdza, czy raport został wysłany.
- *Odrzuć* — zamyka okno bez wysyłania raportu.

Raport zawiera informacje techniczne o stanie aplikacji i użyciu pamięci przed awarią oraz ostatni dziennik aplikacji.

</TabItem>

<TabItem value="ios" label="iOS">

Jeśli OsmAnd zamknął się nieoczekiwanie podczas poprzedniego uruchomienia, przy następnym starcie aplikacji pojawi się okno Udostępnij dziennik awarii. Pojawia się ono po awarii aplikacji lub po nieoczekiwanym zamknięciu jej przez system.

- *Wyślij* — wysyła raport o awarii bezpośrednio do zespołu programistów OsmAnd, bez użycia aplikacji pocztowej. Komunikat potwierdza, czy raport został wysłany.
- *Anuluj* — zamyka okno bez wysyłania raportu.

Raport zawiera informacje techniczne o stanie aplikacji i użyciu pamięci przed awarią oraz ostatni dziennik aplikacji.

</TabItem>

</Tabs>

## Histogram sterty dla problemów z pamięcią (Android) {#heap-histogram-for-memory-problems-android}

:::caution Tylko Android
:::

*Histogram sterty* to tabela pokazująca, co wypełnia pamięć Java aplikacji: nazwy klas z liczbą obiektów i ich rozmiarami. Pomaga programistom ustalić, co zużywa pamięć, gdy aplikacja zwalnia, zawiesza się lub zamyka po pewnym czasie. Nie zawiera Twoich lokalizacji, nazw śladów ani zapytań wyszukiwania. OsmAnd wykonuje pełny zrzut pamięci na urządzeniu, przekształca go w histogram i natychmiast usuwa zrzut.

Wykonanie zrzutu **zamraża aplikację na 5–10 sekund**. Jeśli w tym czasie dotkniesz ekranu, Android może wyświetlić komunikat *OsmAnd nie odpowiada*. Dlatego automatyczne zbieranie jest **domyślnie wyłączone**.

**Kiedy włączyć:**

- OsmAnd zamyka się samoczynnie lub wielokrotnie wyświetla komunikat *nie odpowiada*, zwłaszcza po pewnym czasie użytkowania lub przy otwieraniu wyszukiwania, mapy z wieloma POI lub *Moich miejsc* z wieloma śladami.
- Aplikacja działa coraz wolniej im dłużej jest uruchomiona, a ponowne uruchomienie pomaga.
- Raport o awarii informuje, że aplikacji zabrakło pamięci (`OutOfMemoryError`).
- Zespół wsparcia OsmAnd poprosił Cię o zebranie histogramu sterty.

**Kiedy pozostawić wyłączone:**

- Codzienne użytkowanie i nawigacja, gdy aplikacja działa prawidłowo.
- Awarię występujące od razu przy każdym uruchomieniu lub przy konkretnej czynności, np. otwarciu jednego pliku. Wystarczy zwykły [dziennik awarii](#send-logs-from-osmand-app).

**Jak zebrać i wysłać:**

1. Włącz [wtyczkę programistyczną OsmAnd](../plugins/development.md) i przejdź do *Menu główne → Wtyczki → Rozwój OsmAnd → Ustawienia → Pamięć → Pamięć Java*.
2. W panelu *Zrzut sterty* wybierz jedną z opcji:
    - **Zbieraj przy wysokim zużyciu**. Histogram jest zbierany automatycznie, gdy pamięć Java jest prawie pełna, maksymalnie raz na 30 minut, i dołączany do następnego raportu o awarii. Kontynuuj normalne korzystanie z aplikacji, aż problem wystąpi ponownie.
    - **Zbierz i przeanalizuj teraz**. Zbiera histogram natychmiast i wyświetla wynik. Użyj tej opcji, gdy aplikacja już działa wolno, a *Pamięć Java* pokazuje wysokie zużycie.
3. Stuknij **Udostępnij raport**, aby wysłać najnowszy raport do programistów, lub wyślij go z okna awarii przy następnym uruchomieniu aplikacji.
4. Wyłącz *Zbieraj przy wysokim zużyciu* po wysłaniu raportu.

![Pamięć Java Android](@site/static/img/troubleshooting/heap_histogram_andr_1.webp)  ![Panel zrzutu sterty Android](@site/static/img/troubleshooting/heap_histogram_andr_2.webp)


## Wysyłanie plików Tombstone (Android) {#send-tombstone-files-android}

:::caution Kluczowe
Tylko dla zaawansowanych użytkowników!
:::

W niektórych złożonych lub nietypowych przypadkach mogą być wymagane *[pliki Tombstone](https://source.android.com/docs/core/tests/debug)*. Pliki te dostarczają szczegółowych śladów stosu dla wszystkich wątków w procesie ulegającym awarii (nie tylko tego, który spowodował błąd), pełną mapę pamięci i listę wszystkich otwartych deskryptorów plików. Pliki Tombstone są kluczowe do debugowania i diagnozowania problemów związanych z kodem natywnym na platformie Android.


### Korzystanie z urządzenia {#using-your-device}

Aby wyeksportować pliki tombstone, należy wygenerować raport o błędach za pomocą ustawień systemowych Androida:

1. Włącz *Opcje programisty* (ten ekran jest domyślnie ukryty).
    - Przejdź do *Ustawienia → Informacje o telefonie → Informacje o oprogramowaniu* (ta ścieżka jest prawidłowa dla urządzeń Samsung).
    - Stuknij *Numer kompilacji* siedem razy, aż pojawi się komunikat potwierdzający aktywację trybu programisty.

2. Przejdź do *Opcji programisty*, zazwyczaj znajdujących się na dole listy ustawień. Możesz również użyć funkcji wyszukiwania.
    - Stuknij opcję *Wykonaj raport o błędach*.
    - Wybierz typ raportu o błędach i stuknij *Raport*.
  
Po przygotowaniu raportu o błędach otrzymasz powiadomienie. Stuknij pole powiadomienia, aby pobrać raport na swoje urządzenie. Rozpakuj plik i wyślij pliki tombstone do zespołu programistów OsmAnd (e-mail: `support@osmand.net`).

![Wyślij dzienniki awarii z Androida 3](@site/static/img/troubleshooting/send_logs_andr_3.png)  ![Wyślij dzienniki awarii z Androida 4](@site/static/img/troubleshooting/send_logs_andr_4.png)

:::note
Należy pamiętać, że raporty o błędach mogą zawierać prywatne dane, w tym dane dotyczące użytkowania aplikacji lub lokalizacji.
:::

### Korzystanie z ADB {#using-adb}

Android Debugging Bridge (ADB) to narzędzie wiersza poleceń, które umożliwia programistom debugowanie ich aplikacji. Aby użyć ADB do eksportowania plików tombstone, należy najpierw pobrać i zainstalować. Postępuj zgodnie z instrukcjami podanymi na [oficjalnej stronie programistów Androida](https://developer.android.com/tools/releases/platform-tools).

#### Przygotuj swoje urządzenie {#prepare-your-device}

Upewnij się, że *Opcje programisty* są włączone (ten ekran jest domyślnie ukryty) i *Debugowanie USB* jest włączone:

- Przejdź do *Ustawienia → Informacje o telefonie → Informacje o oprogramowaniu*.
- Stuknij *Numer kompilacji* siedem razy, aż pojawi się komunikat potwierdzający aktywację trybu programisty.
- W *Opcjach programisty* włącz *Debugowanie USB*.

Następnie podłącz urządzenie do stacji roboczej za pomocą kabla USB. Jeśli jest to pierwsze połączenie, pojawi się wyskakujące okienko z prośbą o zezwolenie na debugowanie.

#### Generowanie raportu o błędach {#generate-bug-report}

1. Otwórz terminal wiersza poleceń. Na Macu lub Linuksie użyj aplikacji *Terminal*, a na Windowsie użyj *Wiersza polecenia*.
2. Przejdź do folderu platform-tools, w którym znajduje się ADB, używając polecenia *cd* (na przykład „cd /Users/NazwaUżytkownika/Pobrane/Narzędzia”).
3. Wygeneruj raport o błędach:
   - Na Macu: ```adb bugreport```
   - Na Windowsie: ```adb.exe bugreport```
4. Poczekaj kilka minut na wygenerowanie raportu. Wynikowy plik zostanie zapisany w folderze narzędzi platformy.
5. Rozpakuj plik.
6. Znajdź folder *tombstones* z plikami takimi jak *tombstone_00*, *tombstone_01* i podobnymi.
7. Wyślij pliki tombstone na adres `support@osmand.net`.

<!--
* Open the terminal and call the command:  
```adb bugreport ./output.zip```  
where output.zip is the name of the result file  

* Unzip the result file:  
```unzip file.zip -d destination_folder```  

* Find tombstones folder:  
```cd FS/data/tombstones```
Where you find files like  -->

### Korzystanie z urządzeń z rootem lub emulatora Android Studio {#using-rooted-devices-or-android-studio-emulator}

- Z dostępem roota do urządzenia możesz bezpośrednio otworzyć folder */data/tombstones*.  

- W Android Studio użyj emulatora, aby przejść do *Eksploratora plików urządzenia* i znaleźć folder /data/tombstones. Wewnątrz znajdziesz pliki o nazwach takich jak *tombstone_00*, *tombstone_01* i inne. Pobierz te pliki i wyślij je na adres `support@osmand.net`.

Więcej szczegółów na temat raportów o błędach można znaleźć w [dokumentacji Androida](https://developer.android.com/studio/debug/bug-report).