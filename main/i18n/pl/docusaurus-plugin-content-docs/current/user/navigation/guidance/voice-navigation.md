---
source-hash: 3a3e397983919d4a4906bec9ffc71168f21e67a6bce1fa88f43b1a3226243d17
sidebar_position: 3
title:  Komunikaty głosowe / Powiadomienia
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


## Przegląd {#overview}

Funkcja nawigacji głosowej OsmAnd dostarcza w czasie rzeczywistym mówione instrukcje i alerty, które pomagają być na bieżąco i bezpiecznie podczas podróży. Wskazówki można dostosować do własnych preferencji i potrzeb. W tym celu należy wybrać odpowiedni profil głosowy, albo [silnik Text-to-Speech (TTS)](#tts-text-to-speech), który może dynamicznie ogłaszać nazwy ulic, odległości i ograniczenia prędkości, albo [nagranym głosem](#recorded-voice-prompts) oferującym zwięzłe instrukcje.  

Oprócz wskazówek zakręt po zakręcie, nawigacja głosowa OsmAnd może powiadamiać o zbliżających się użytecznych miejscach, zmianach w warunkach drogowych oraz o przekroczeniu ustawionego limitu prędkości. Aby dowiedzieć się więcej o dostosowywaniu tych alertów, zobacz [Ustawienia czasu ogłoszeń](#announcement-time) i [Ostrzeżenia o ograniczeniu prędkości](#speed-limit).  

Dzięki odpowiedniej kombinacji opcji głosowych, ustawień alertów i regulacji dźwięku urządzenia, będziesz otrzymywać na czas i wyraźne informacje nawigacyjne na całej trasie.

:::note

- <Translate android="true" ids="voice_announces_info"/>
- Powiadomienia tekstowe w pełni odzwierciedlają czas wyzwalania i komunikaty komunikatów głosowych.

:::  


## Konfiguracja komunikatów głosowych {#setting-up-voice-prompts}

OsmAnd oferuje różne opcje sterowania komunikatami głosowymi, dzięki czemu można wygodnie podążać trasą. Aby skonfigurować te ustawienia, zacznij w odpowiednich sekcjach aplikacji.  

- Aktywuj komunikaty głosowe z sekcji [Nawigacja](../guidance/navigation-settings.md), dotykając **Ustawienia**. Możesz również włączyć i skonfigurować komunikaty głosowe poprzez *Konfiguruj profil* i *Ustawienia nawigacji*.
- Włącz lub wyłącz komunikaty głosowe za pomocą *Menu → Nawigacja →* dotknij przycisku *Dźwięk*,
    lub *Menu → Nawigacja →* przycisk Ustawienia *→ Dźwięk →* włącz/wyłącz.

Więcej informacji o tym, jak i kiedy wyzwalane są komunikaty głosowe, można znaleźć w dokumentacji [Wyzwalanie komunikatów głosowych nawigacji](../../../technical/algorithms/voice-prompt-triggering.md).  


### Ustawienia głosowe {#voice-settings}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

- *<Translate android="true" ids="shared_string_menu,configure_profile,routing_settings_2,voice_announces"/>*
- *<Translate android="true" ids="shared_string_menu,shared_string_navigation,shared_string_settings,shared_string_sound,shared_string_settings"/>*

![Ustawienia nawigacji głosowej Android](@site/static/img/navigation/voice/voice_promt_android.png) ![Ustawienia nawigacji głosowej Android](@site/static/img/navigation/voice/voice_promt_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

- *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,routing_settings_2,voice_announces"/>*
- *przycisk <Translate ios="true" ids="routing_settings"/>* *(lub <Translate ios="true" ids="shared_string_menu,shared_string_navigation"/>) → Wybierz profil → <Translate ios="true" ids="shared_string_settings,routing_settings_2,voice_announces"/>*

![Ustawienia nawigacji głosowej iOS](@site/static/img/navigation/voice/voice_promt-settings-ios.webp) ![Ustawienia nawigacji głosowej iOS](@site/static/img/navigation/voice/voice_promt-settings-ios_2.webp)

</TabItem>

</Tabs>  

**[Język](#voice-prompt-language)**. Wybierz preferowany język i typ.

**Komunikaty**. Umożliwia skonfigurowanie następujących [typów komunikatów](https://osmand.net/docs/user/navigation/guidance/navigation-settings#voice-prompts):

- *Wskazówki zakręt po zakręcie, Nazwy ulic (TTS), Numery zjazdów, Ostrzeżenia o ruchu drogowym, Przejścia dla pieszych* i *Tunele.*
- *[Fotoradary](#speed-cameras)*.
- Skonfiguruj również **[Widżet alertów](../../widgets/nav-widgets.md#alert-widget)** do użycia z komunikatami.

**Punkty użytkownika**:

- Włącz komunikaty głosowe dla wstępnie ustawionych i dodanych [Punktów trasy](../../map/tracks/track-context-menu.md#add-waypoint-to-a-track), [Ulubionych](../../personal/favorites.md) lub [Użytecznych miejsc (POI)](../../map/point-layers-on-map.md#points-of-interest-pois). Podczas jazdy wybrane punkty będą ogłaszane, gdy będziesz się do nich zbliżać lub je mijać.

| Typ komunikatu | Czas wyprzedzenia [s]:<br/>Odpowiadająca<br/>odległość @ domyślna prędkość [m] | Limit |
| :- | :- | :- |
| Zbliżanie się  | **60 s:**<br/>Jazda samochodem: 750 m<br/>Jazda rowerem: 167 m<br/>Chodzenie: 67 m  |  Nie więcej niż 1 punkt na raz |
| Mijanie | **15 s:**<br/>Jazda samochodem: 188 m<br/>Jazda rowerem: 42 m<br/>Chodzenie: 17 m | Nie więcej niż 3 punkty na raz |

[**Ograniczenie prędkości**](#speed-limit):

- *Ogłaszaj po przekroczeniu*.
- *Tolerancja ograniczenia prędkości*.

**Inne**:

- *Ogłaszaj utratę i odzyskanie sygnału GPS*. OsmAnd ogłasza, jeśli sygnał GPS na urządzeniu zostanie utracony.  
- *Ogłaszaj ponowne przeliczenie trasy*. OsmAnd informuje o ponownym przeliczeniu trasy w przypadku [odchylenia lub ruchu w przeciwnym kierunku](./navigation-settings.md#recalculate-route).
- *Ogłaszaj odchylenie od trasy*. Otrzymujesz informacje o odchyleniach od trasy zgodnie z [ustawionymi parametrami](./navigation-settings.md#recalculate-route).

**Opcje**:

- *Powtarzaj instrukcje nawigacyjne*. Umożliwia powtarzanie instrukcji nawigacyjnych w regularnych odstępach czasu od 1 min do 30 min. Lub ręcznie - jeśli przegapisz komunikat głosowy, możesz go ponownie odsłuchać, dotykając [strzałkę bieżącego zakrętu](../../widgets/nav-widgets.md#next-turn) na ekranie aplikacji.
- *[Czas ogłoszenia](#announcement-time)*.
- *Wstrzymaj odtwarzany dźwięk* (*tylko iOS, w tym CarPlay*). Po włączeniu podcasty, audiobooki i inne odtwarzane dźwięki są wstrzymywane podczas odtwarzania komunikatów głosowych, niezależnie od tego, czy są odtwarzane przez urządzenie, czy przez CarPlay. Odtwarzanie muzyki jest kontynuowane z zmniejszoną głośnością. Po wyłączeniu zarówno dźwięk, jak i muzyka są odtwarzane z zmniejszoną głośnością.

**Wyjście** (*Tylko Android*):

- *[Wyjście wskazówek głosowych](#voice-guidance-output)*.
- *Wstrzymaj muzykę*. Komunikaty głosowe na chwilę zatrzymują odtwarzanie muzyki.


### Fotoradary {#speed-cameras}

![Czas ogłoszeń nawigacji głosowej Android](@site/static/img/navigation/voice/voice_promt-speed-cameras.png)

[Alerty o fotoradarach](../../personal/global-settings.md#uninstall-speed-cameras) pozwalają aktywować lub dezaktywować POI z fotoradarami. Będziesz musiał ponownie uruchomić aplikację OsmAnd, aby zastosować zmiany.
  
W niektórych krajach lub regionach używanie aplikacji ostrzegających o fotoradarach jest nielegalne. Musisz dokonać wyboru w zależności od przepisów obowiązujących w Twoim kraju. Wybierz **Pozostaw aktywne**, a będziesz otrzymywać alerty i powiadomienia o fotoradarach. Wybierz **Odinstaluj**, a wszystkie dane związane z fotoradarami, takie jak ostrzeżenia, powiadomienia i POI, zostaną usunięte, dopóki całkowicie nie zainstalujesz ponownie OsmAnd.  


### Ograniczenie prędkości {#speed-limit}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Nawigacja głosowa](@site/static/img/navigation/voice/voice_promt_speed_limit_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Nawigacja głosowa](@site/static/img/navigation/voice/voice_promt_speed_limit_ios.webp)

</TabItem>

</Tabs>  

Opcja **Ograniczenie prędkości** pozwala OsmAnd informować Cię, gdy Twoja aktualna prędkość przekroczy określony próg. Dane o maksymalnych legalnych ograniczeniach prędkości pochodzą z OpenStreetMap.

**Ogłaszaj po przekroczeniu**  
*Tolerancja ograniczenia prędkości* pozwala wybrać za pomocą suwaka dopuszczalne odchylenie od [legalnego maksymalnego ograniczenia prędkości](https://wiki.openstreetmap.org/wiki/Key:maxspeed) na bieżącej drodze. Gdy Twoja prędkość przekroczy tę tolerancję, OsmAnd wyda komunikat głosowy.  

Zakres suwaka zależy od ustawienia [<Translate android="true" ids="default_speed_setting_title" />](./vehicle-parameters.md#default-speed) w profilu i wynosi maksymalnie od -10 km/h do +20 km/h. Dla wolniejszych profili, takich jak *<Translate android="true" ids="app_mode_pedestrian" />*, zakres jest węższy, a wartość zmienia się co 0.1. Wartość jest wyświetlana w jednostkach prędkości wybranych dla profilu.  

*Zasady aktywacji komunikatów głosowych* po przekroczeniu ograniczenia prędkości:

- *Początkowe ostrzeżenie*. Wykrywając, że przekraczasz ograniczenie prędkości, OsmAnd czeka 5 sekund przed wydaniem pierwszego ostrzeżenia głosowego.
- *Opóźnienie powtórzenia komunikatu*. Jeśli nadal przekraczasz prędkość, następne ostrzeżenie jest opóźnione o 120 sekund, aby zapobiec zbyt częstym powiadomieniom.
- *Resetowanie licznika*. Licznik resetuje się, jeśli utrzymujesz się w legalnym limicie przez 30 sekund. Każde kolejne przekroczenie prędkości ponownie poczeka 5 sekund przed następnym ostrzeżeniem.

To ustawienie **Tolerancja ograniczenia prędkości** wpływa na prędkość wyświetlaną w części *ostrzegawczej* [widżetu Prędkościomierz](../../widgets/info-widgets.md#speedometer) w aplikacji OsmAnd, [Android Auto](../../navigation/auto-car.md#speedometer) i [CarPlay](../../navigation/car-play.md#speedometer).


### Czas ogłoszenia {#announcement-time}

![Czas ogłoszeń nawigacji głosowej Android](@site/static/img/navigation/voice/voice_promt-announ-time.png)  

Czas ogłoszenia różnych komunikatów głosowych zależy od wybranego profilu, typu komunikatu, bieżącej prędkości nawigacji i domyślnej prędkości nawigacji. Za pomocą tego ustawienia można zmienić odległość, przed którą aktywowane są komunikaty głosowe, stosując mnożnik odległości: *<Translate android="true" ids="arrival_distance_factor_normally" />* - 1.0, *<Translate android="true" ids="arrival_distance_factor_early" />* - 1.5, *<Translate android="true" ids="arrival_distance_factor_late" />* - 0.5, *<Translate android="true" ids="arrival_distance_factor_at_last" />* - 0.25.  

Na liście rozwijanej *Przedziały czasowe i odległości* można wyświetlić szczegółowe informacje o aktywacji komunikatów dla różnych mnożników odległości. Więcej informacji można znaleźć w [Wyzwalanie komunikatów głosowych nawigacji](../../../technical/algorithms/voice-prompt-triggering.md).


### Wyjście wskazówek głosowych {#voice-guidance-output}

<InfoAndroidOnly/>

![Nawigacja głosowa Android](@site/static/img/navigation/voice/voice_promt-1.png)

Aby uniknąć jednoczesnego odtwarzania dźwięku w tym samym strumieniu wyjściowym, w systemie Android zaimplementowano fokus audio. OsmAnd użyje głośnika wybranego z listy w tym ustawieniu do wyjścia audio. Inne aplikacje wstrzymają odtwarzanie lub zmniejszą głośność, aby ułatwić usłyszenie komunikatów głosowych OsmAnd.  

- Dźwięk multimediów/nawigacji.
- Dźwięk powiadomień.
- Dźwięk połączenia telefonicznego (aby przerwać działanie [radioodtwarzaczy samochodowych](../auto-car.md) z Bluetooth).


### Testowanie komunikatów głosowych {#testing-of-voice-prompts}

Możesz przetestować komunikaty głosowe za pomocą:

- [Symuluj nawigację](../../navigation//setup/route-navigation.md#simulated-navigation). Ustaw trasę i rozpocznij symulację: *Menu nawigacji → Ustawienia → Symuluj nawigację*.

- [Testuj komunikaty głosowe](../../plugins/development.md#application-testing) (*Tylko Android*). Użyj *wtyczki deweloperskiej* do testowania komunikatów głosowych:
    - Przejdź do *Menu → Wtyczki → Włącz OsmAnd Development*.
    - Przejdź do *Ustawienia → Testuj komunikaty głosowe*.
    - Wybierz język i sprawdź, czy system poprawnie odtwarza komunikaty.


### Rozwiązywanie problemów z dźwiękiem {#solving-audio-issues}

Jeśli nie słyszysz **komunikatów głosowych** lub [ostrzeżeń o ograniczeniu prędkości](#speed-limit):

- Upewnij się, że głośność urządzenia jest włączona i podkręcona.
- Sprawdź, czy dźwięk jest włączony podczas nawigacji: *Menu → Nawigacja → Przycisk włącz/wyłącz dźwięk* lub *Menu → Nawigacja → Przycisk Ustawienia → Dźwięk* w celu szczegółowej konfiguracji audio.  
- Wybierz, które [głośniki](#voice-guidance-output) mają być używane.
- Sprawdź, które [wskazówki głosowe](#voice-prompt-language) są wybrane i upewnij się, że masz TTS lub nagrany głos zdolny do ogłaszania ostrzeżeń o ograniczeniu prędkości.
- Sprawdź, czy dźwięk nie jest kierowany do niezamierzonego urządzenia wyjściowego (np. odłączonego zestawu słuchawkowego Bluetooth).  

Dodatkowe kroki rozwiązywania problemów można znaleźć w [przewodniku rozwiązywania problemów z nawigacją](../../troubleshooting/navigation.md#voice-navigation).


## TTS (Text-to-Speech) {#tts-text-to-speech}

OsmAnd obsługuje głosy **Text-to-Speech (TTS)**, które zapewniają dynamiczne i szczegółowe wskazówki głosowe, w tym instrukcje dotyczące zakrętów, nazwy ulic i komunikaty o POI. Głosy TTS są zawarte w aplikacji, ale wymagają zainstalowanego na urządzeniu [silnika syntezy mowy](https://en.wikipedia.org/wiki/Speech_synthesis).  

Większość nowoczesnych urządzeń z systemem Android i iOS zawiera domyślny silnik TTS, ale dodatkowe silniki i języki można zainstalować osobno.  

Listę **dostępnych silników TTS i obsługiwanych języków** na Androida można znaleźć pod adresem:
[Lista języków z dostępnymi silnikami TTS na Androida](https://accessibleandroid.com/list-of-languages-with-available-tts-engines-on-android/).

***Konfiguracja TTS na urządzeniu:***

**Android:**

1. Otwórz Ustawienia.
2. Przejdź do *Dostępność → Wyjście Text-to-Speech*.
3. Wybierz **silnik TTS** (Google TTS lub inny zainstalowany silnik).
4. Wybierz **preferowany język** (niektóre mogą wymagać dodatkowego pobrania).
5. W razie potrzeby dostosuj szybkość mowy, ton i szybkość odtwarzania.
6. Dotknij **Posłuchaj przykładu**, aby przetestować wyjście głosowe.

Więcej szczegółów można znaleźć pod adresem:  
[Wsparcie Google – Ustawienia zamiany tekstu na mowę w Androidzie](https://support.google.com/accessibility/android/answer/6006983).

**iOS:**

1. Otwórz Ustawienia.
2. Przejdź do *Dostępność → Treści mówione*.
3. Dotknij **Głosy**, aby wybrać preferowany głos.
4. Dostosuj **Szybkość mówienia**, **Wymowę** i inne ustawienia.
5. Przetestuj głos za pomocą **Mów zaznaczone** lub **Mów ekran**.

Więcej szczegółów można znaleźć pod adresem:  
[Wsparcie Apple – Ustawienia mowy na iPhonie](https://support.apple.com/en-gb/guide/iphone/iph96b214f0/ios#:~:text=Go%20to%20Settings%20%3E%20Accessibility%20%3E%20Spoken,the%20top%20of%20the%20screen).

***Testowanie komunikatów głosowych:***

Aby sprawdzić, czy TTS działa poprawnie w OsmAnd:

- Włącz **wtyczkę deweloperską**: *Menu → Ustawienia → Wtyczki → OsmAnd Development*.
- Otwórz [Testuj komunikaty głosowe](../../plugins/development.md#application-testing): *Menu → Ustawienia → Wtyczki → OsmAnd Development → Testuj komunikaty głosowe*.

W celu rozwiązania problemów, zobacz:  
[Rozwiązywanie problemów z nawigacją głosową](../../troubleshooting/navigation.md#voice-navigation).


### Język komunikatów głosowych {#voice-prompt-language}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Przejdź do: *<Translate android="true" ids="shared_string_menu,configure_profile,routing_settings_2,voice_announces,shared_string_language"/>*

![Nawigacja głosowa Android](@site/static/img/navigation/voice/voice_promt-tts.png)  ![Nawigacja głosowa Android](@site/static/img/navigation/voice/voice_promt-recorded.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Przejdź do: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,routing_settings_2,voice_announces,shared_string_language"/>*

![Ustawienia nawigacji głosowej iOS](@site/static/img/navigation/voice/voice_promt-tts-ios.png)

</TabItem>

</Tabs>

OsmAnd oferuje dwa rodzaje komunikatów głosowych:

- **<Translate android="true" ids="tts_title"/>**
    - Używa silnika TTS urządzenia do dynamicznego generowania komunikatów głosowych.
    - Odczytuje nazwy ulic, instrukcje dotyczące zakrętów, nazwy POI i inne szczegóły.
    - Obsługuje wiele języków i ustawień wymowy.
    - Można dostosować szybkość mowy, ton i ustawienia wymowy.

- **<Translate android="true" ids="shared_string_recorded"/>** (*Tylko Android*)
    - Używa nagranych komunikatów głosowych do nawigacji.
    - Brzmi bardziej naturalnie niż TTS, ale ma ograniczenia.
    - Nie odczytuje nazw ulic ani nazw POI
    - Dostarcza tylko podstawowe instrukcje dotyczące zakrętów.

> *TTS jest zalecany do szczegółowych wskazówek nawigacyjnych.*


### Ustawienia komunikatów głosowych na poziomie systemu {#system-level-voice-prompt-settings}

Zachowanie komunikatów głosowych, w tym *szybkość odtwarzania, ton i pauzy*, można dostosować tylko w ustawieniach systemowych urządzenia.

**Android:**

1. Otwórz *Ustawienia → Dostępność → Wyjście Text-to-speech*.
2. Wybierz preferowany silnik TTS i język.
3. Dostosuj szybkość mowy, ton i szybkość odtwarzania.

**iOS:**

1. Otwórz *Ustawienia → Dostępność → Treści mówione*.
2. Dostosuj: język, głosy, szybkość mówienia, wymowę.

> *Aby uzyskać dodatkowe głosy, pobierz pakiety językowe z ustawień systemowych.*


### Dostępne języki TTS {#available-tts-languages}

Obecnie dostępnych jest łącznie 45 języków. Nie wszystkie języki wymienione poniżej mogą być obsługiwane przez każdy silnik TTS. Zobacz [tutaj](https://accessibleandroid.com/list-of-languages-with-available-tts-engines-on-android/).

| | |
| :--- | :--- |
| **А** | Arabski |
| **B** | Białoruski, Bułgarski |
| **C** | Kataloński, Chiński, Chiński(Hongkong), Chiński(tradycyjny), Chorwacki, Czeski |  
| **D** | Duński, Holenderski |
| **E** | Angielski, Angielski(Wielka Brytania), Estoński |
| **F** | Fiński, Francuski |
| **G** | Niemiecki, Niemiecki(potoczny), Grecki, Guarani |
| **H** | Hindi, Węgierski, Węgierski(formalny), Hebrajski |
| **I** | Indonezyjski, Włoski |
| **J** | Japoński |
| **K** | Koreański  |
| **L** | Łotewski |
| **N** | Norweski Bokmål  |
| **P** | Perski, Polski, Portugalski, Portugalski(Brazylia) |  
| **R** | Rumuński, Rosyjski  |
| **S** | Sardyński, Serbski (cyrylica), Słowacki, Słoweński, Hiszpański, Hiszpański (Argentyna), Suahili, Szwedzki  |
| **T** | Turecki  |
| **U** | Ukraiński  |
| **V** | Wietnamski  |


## Nagrane komunikaty głosowe {#recorded-voice-prompts}

### Pobierz pakiety głosowe {#download-voice-packages}

<InfoAndroidOnly />

Używanie nagranych głosów w OsmAnd powinno być tylko opcją zapasową. Są one dość ograniczone i nie mogą wymawiać nazw ulic, nazw miejsc itp. Możesz pobrać komunikaty głosowe z dwóch różnych zestawów z listy.

- Pierwszy typ, to są zalecane:

    *<Translate android="true" ids="shared_string_menu,maps_and_resources,other_location,index_name_tts_voice"/>*

    ![Ustawienia nawigacji głosowej Android](@site/static/img/navigation/voice/TTS-preferred-1.png)  ![Ustawienia nawigacji głosowej Android](@site/static/img/navigation/voice/TTS-preferred-2.png)  

- Drugi typ to nagrane komunikaty głosowe, z niekompletnym zestawem funkcji:

    *<Translate android="true" ids="shared_string_menu,maps_and_resources,index_name_voice"/>*  

    ![Ustawienia nawigacji głosowej Android](@site/static/img/navigation/voice/TTS-recorded.png)  


### Tryby sygnałów dźwiękowych {#beep-modes}

<InfoAndroidOnly />

Możesz skonfigurować profil OsmAnd tak, aby wydawał sygnały dźwiękowe zamiast mówić, podobnie jak komputer rowerowy. Istnieją trzy podstawowe wzorce: *minimalny*, *prosty* i *złożony*. Prosty i złożony wzorzec mają warianty *głośne*, które będą znacznie łatwiejsze do usłyszenia w głośnym otoczeniu, ale mogą brzmieć nieprzyjemnie ostro.
  
*<Translate android="true" ids="shared_string_menu,maps_and_resources,index_name_voice"/>*  

- **Minimalny**. Odpowiedni do podążania znaną trasą pieszo z minimalnymi rozproszeniami, ten wzorzec powiadomi Cię o mijaniu pośrednich celów, ulubionych i POI, a także o zboczeniu z trasy lub powrocie na nią. Nie będzie dostarczał żadnych ostrzeżeń dźwiękowych dotyczących zakrętów.
- **Prosty**. Oprócz alertów dotyczących celów, ulubionych, POI i innych, prosty wzorzec ostrzega dłuższym sygnałem dźwiękowym, gdy trzeba skręcić.
- **Złożony**. Odpowiedni do kolarstwa szosowego, złożony wzorzec używa sygnałów dźwiękowych o różnej długości i tonie, aby poinformować o nadchodzących zakrętach.
    - Niski sygnał dźwiękowy oznacza skręt w lewo, a wysoki sygnał dźwiękowy oznacza skręt w prawo. Seria sygnałów o średnim tonie reprezentuje zjazd z ronda. Wszystkie trzy tony w sekwencji oznaczają zawracanie. We wszystkich tych przypadkach krótkie sygnały oznaczają przygotowanie się do czegoś, a długie sygnały oznaczają wykonanie czegoś teraz.


## Powiadomienia tekstowe {#text-notifications}

Po rozpoczęciu trasy możesz podążać nią bez otwierania aplikacji. OsmAnd pokazuje informacje nawigacyjne w powiadomieniu systemowym na Androidzie i w *Live Activity* na iOS.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Możesz wyświetlić informacje w rozwijanym menu systemowym na liście powiadomień. Ciche powiadomienia OsmAnd zawierają informacje takie jak instrukcje zakręt po zakręcie, strzałki kierunku skrętu, czas przybycia i czas do celu, aktualną prędkość i odległość do celu.

![Powiadomienie o trasie nawigacji Android](@site/static/img/navigation/route/navigation_notifications_android.png)

Aktywne przyciski w rozwijanym menu systemowym dla Twojej nawigacji:

- *<Translate android="true" ids="stop_navigation_service"/>*. Pozwala zatrzymać nawigację.
- *<Translate android="true" ids="shared_string_pause"/>*. Pozwala wstrzymać nawigację.
- *<Translate android="true" ids="shared_string_resume"/>*. Pozwala wznowić nawigację.  

</TabItem>

<TabItem value="ios" label="iOS">

*Live Activity* jest wyświetlana na ekranie blokady i w [Dynamic Island](https://support.apple.com/guide/iphone/iph28f50d10d/ios). Pokazuje następny zakręt z nazwą ulicy i odległością do niego oraz pozostałą odległość i czas do celu.

![Live Activity nawigacji iOS](@site/static/img/navigation/route/navigation_live_activity_ios.webp)

*Live Activity* jest domyślnie włączona. Aby wyłączyć ją dla wybranego profilu, przejdź do *Menu → Ustawienia*, wybierz odpowiedni *Profil*, stuknij *Nawigacja* i wyłącz *Live Activity*. Jeśli *Live Activities* są wyłączone dla OsmAnd w [Ustawieniach iOS](https://support.apple.com/en-us/120684) (*Ustawienia → Aplikacje → OsmAnd → Live Activities*), przełącznik jest nieaktywny, a pod nim pojawia się wiersz *Otwórz ustawienia*.

</TabItem>

</Tabs>

### Konfiguruj powiadomienia {#configure-notifications}

Możesz zmienić ustawienia powiadomień dla aplikacji OsmAnd w ustawieniach systemowych swojego urządzenia. Powiadomienia mogą być wyświetlane na ekranie blokady, ekranie głównym, w menu rozwijanym lub na górze aplikacji.  

Przeczytaj o tym, jak kontrola powiadomień jest zaimplementowana na Androidzie w tym [artykule](https://support.google.com/android/answer/9079661?hl=en#zippy=%2Cturn-notifications-on-or-off-for-certain-apps%2Cclear-notifications). Dla iOS - [tutaj](https://support.apple.com/en-us/HT201925#:~:text=Go%20to%20Settings%20and%20tap,in%20the%20scheduled%20notification%20summary.).


## Kontrola ekranu {#screen-control}

<InfoAndroidOnly/>

*<Translate android="true" ids="shared_string_menu,configure_profile,general_settings_2,screen_control"/>*

![Menu kontroli ekranu Android](@site/static/img/navigation/route/screen_control_android.png)

Możesz kontrolować ekran swojego urządzenia, aby oszczędzać energię. Ten tryb ma dwa ogólne ustawienia: *<Translate android="true" ids="screen_timeout"/>* i *<Translate android="true" ids="turn_screen_on"/>*.

### Wygaszanie ekranu {#screen-timeout}

1. **<Translate android="true" ids="system_screen_timeout"/>**. Ekran wyłącza się w zależności od ustawień systemowych Twojego urządzenia. Przycisk *Zmień ustawienia* zapewnia szybki dostęp do menu systemowego, takiego jak *Wyświetlacz i jasność*, gdzie można dostosować czas wygaszania ekranu.

    ![Systemowe wygaszanie ekranu Android](@site/static/img/navigation/route/system_timeout_android.png)

2. **<Translate android="true" ids="wake_time"/>**. Jeśli opcja *Utrzymaj ekran włączony* jest włączona, ekran urządzenia nie stosuje limitu czasu po wybudzeniu. Jeśli jest wyłączona, możesz ustawić czas, po którym ekran urządzenia wyłączy się, jeśli nie będziesz z nim wchodzić w interakcję, od 5 do 60 sekund. Limit czasu liczy się od ostatniej interakcji z mapą, a każde dotknięcie uruchamia go od nowa. Po jego upływie ekran wyłącza się zgodnie z systemowym limitem czasu ekranu urządzenia, więc OsmAnd może utrzymać ekran włączony dłużej niż ustawienie systemowe, ale nigdy krócej.   

    ![Wygaszanie po wybudzeniu Android](@site/static/img/navigation/route/timeout_after_wakeup_android.png) ![Wygaszanie po wybudzeniu Android](@site/static/img/navigation/route/timeout_after_wakeup_1_android.png)

### Włączanie ekranu {#turn-screen-on}

![Włączanie ekranu Android](@site/static/img/navigation/voice/voice_navigation_Turnscreenon.png)

Wybierz opcje wybudzania ekranu i upewnij się, że OsmAnd pozostaje na pierwszym planie, gdy urządzenie jest zablokowane. Gdy opcja wybudzania włącza ekran, mapa pojawia się na wierzchu ekranu blokady, a urządzenie pozostaje zablokowane. Jeśli żadna opcja wybudzania nie jest włączona, wyświetlany jest zwykły ekran blokady.

- *<Translate android="true" ids="turn_screen_on_proximity_sensor"/>*. <Translate android="true" ids="turn_screen_on_sensor_descr"/> Czujnik reaguje niezawodnie podczas nawigacji lub nagrywania trasy. W innych przypadkach Android przestaje wysyłać do OsmAnd zdarzenia czujnika około minuty po przejściu aplikacji w tło.
- *<Translate android="true" ids="turn_screen_on_navigation_instructions"/>*. <Translate android="true" ids="turn_screen_on_navigation_instructions_descr"/>
- *<Translate android="true" ids="turn_screen_on_power_button"/>*. <Translate android="true" ids="turn_screen_on_power_button_descr"/> Jeśli opcja *Systemowe wygaszanie ekranu* jest wyłączona, ta opcja wymaga ustawienia *Wygaszanie po wybudzeniu* na *Utrzymaj ekran włączony*.

Po wybudzeniu przez czujnik zbliżeniowy lub instrukcję nawigacji mapa pozostaje na wierzchu ekranu blokady przez czas ustawiony w *Wygaszanie po wybudzeniu*, a następnie urządzenie ponownie się blokuje. Przy *Utrzymaj ekran włączony* mapa pozostaje widoczna, dopóki nie naciśniesz przycisku zasilania.

**Uwaga:** Na urządzeniach Xiaomi zezwól OsmAnd na uprawnienie *Pokaż na ekranie blokady* (*Informacje o aplikacji → Inne uprawnienia*). Bez niego ekran się włączy, ale mapa nie pojawi się na wierzchu ekranu blokady. OsmAnd nie może samodzielnie nadać tego uprawnienia.


## Powiązane artykuły {#related-articles}

- [Parametry trasy](../routing/osmand-routing.md#routing-types)
- [Przygotowanie trasy](../setup/route-navigation.md)
- [Nawigacja po śladzie](../setup/gpx-navigation.md)
- [Nawigacja według znaczników](../setup/markers-navigation.md)
- [Szczegóły trasy](../setup/route-details.md)
- [Ustawienia nawigacji](./navigation-settings.md)
- [Ekran mapy podczas nawigacji](./map-during-navigation.md)
- [Android Auto](../auto-car.md)
- [CarPlay](../car-play.md)

### Częste problemy i rozwiązania {#common-issues-and-solutions}

1. [Problemy z dźwiękiem.](#solving-audio-issues)
2. [Testowanie komunikatów głosowych.](#testing-of-voice-prompts)
3. [Dlaczego powinienem używać głosu TTS zamiast nagranego głosu?](../../troubleshooting/navigation.md#why-should-i-use-a-tts-voice-instead-of-a-recorded-voice)
4. [TTS nie działa poprawnie? Wykonaj te kroki, aby to naprawić.](../../troubleshooting/navigation.md#tts-does-not-function-properly-follow-these-steps-to-fix-it)