---
source-hash: 89b0308bdd98cc705da7d02015eb2f5c89e762c0c7d022da2740f234bb12eb33
sidebar_position: 1
title:  Ułatwienia dostępu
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

:::caution Uwaga
Wtyczka Ułatwienia dostępu jest dostępna tylko w **wersji na Androida** OsmAnd. [Wersja na iOS](#how-to-use-ios) opiera się na domyślnych ustawieniach ułatwień dostępu systemu.
:::

## Przegląd {#overview}

Ułatwienia dostępu poprawiają użyteczność dla niewidomych i niedowidzących użytkowników dzięki integracji z narzędziami [Ułatwienia dostępu Androida](https://www.android.com/accessibility/). Wtyczka oferuje **zamianę tekstu na mowę, sterowanie gestami, automatyczne komunikaty** i **informacje zwrotne haptyczne**, aby nawigacja była bardziej dostępna. W systemie iOS OsmAnd wykorzystuje wbudowane funkcje ułatwień dostępu firmy Apple, takie jak VoiceOver.


### Jak używać (Android) {#how-to-use-android}

![Ułatwienia dostępu](@site/static/img/plugins/Accessibility/access_turned_off.png)

***Włącz wtyczkę Ułatwienia dostępu:***  

1. **Aktywuj wtyczkę**: *Menu → Wtyczki → Ułatwienia dostępu → Włącz*.

2. **Włącz tryb ułatwień dostępu**:  
   - Przejdź do *Ustawienia systemowe → Ułatwienia dostępu* na swoim urządzeniu z Androidem.
   - Włącz TalkBack lub inny czytnik ekranu.

3. **Dostosuj ustawienia wtyczki**:  
   - Otwórz [Ustawienia ułatwień dostępu](#plugin-settings) w aplikacji OsmAnd.
   - Skonfiguruj funkcje, takie jak szybkość mowy, automatyczne komunikaty i informacje zwrotne haptyczne.

<br/>

***Funkcje i funkcjonalność:***

- **Sterowanie gestami**:
   - Obsługuje wszystkie standardowe [gesty OsmAnd](../map/interact-with-map.md#gestures).
   - Dostosowuje gesty do instrukcji **TalkBack** systemu Android.

- **Integracja z TalkBack**:
   - Czytnik ekranu TalkBack oferuje wskazówki dźwiękowe dotyczące nawigacji i interakcji z menu.
   - Dowiedz się więcej o gestach TalkBack [tutaj](https://support.google.com/accessibility/android/answer/6151827?hl=en&ref_topic=10601570#zippy=%2Cother%2Cbasic-navigation).

- **Działanie w tle**. Dźwięki i informacje zwrotne haptyczne działają nawet wtedy, gdy ekran jest wyłączony lub zablokowany.

- **Działania przycisku Kompas**:

| Gest | Akcja | Odpowiednik w TalkBack |
|-----|-----|-----|
| **Pojedyncze dotknięcie** | Obraca mapę na **Północ** | **Podwójne dotknięcie** |
| **Długie dotknięcie** | Otwiera listę [orientacji mapy](../map/interact-with-map.md#map-orientation-modes) | **Podwójne dotknięcie i przytrzymanie** |
| **Podwójne dotknięcie** | *Niedostępne w trybie ułatwień dostępu* | *Nieobsługiwane* |


### Jak używać (iOS) {#how-to-use-ios}

Wersja OsmAnd na iOS wykorzystuje **wbudowane w system narzędzia ułatwień dostępu**.

1. **Włącz VoiceOver**:
   - Przejdź do *Ustawienia → Dostępność → VoiceOver*.
   - Skonfiguruj **gesty VoiceOver** do użytku z OsmAnd.

2. **Obsługiwane funkcje**:
   - **Obsługa czytnika ekranu** dla interakcji z mapą.
   - **Palety kolorów**. VoiceOver odczytuje nazwę koloru, jego przezroczystość (jeśli kolor jest półprzezroczysty) oraz to, czy kolor jest wybrany. Opcja *<Translate ios="true" ids="shared_string_duplicate_color"/>* jest dostępna dla każdego koloru jako akcja VoiceOver. Dla własnych kolorów dostępne są również opcje *<Translate ios="true" ids="shared_string_edit_color"/>* i *<Translate ios="true" ids="shared_string_delete_color"/>*.
   - **Konfigurowalne gesty** poprzez ustawienia iOS.
   - Dostępne są wszystkie standardowe [gesty OsmAnd](../map/interact-with-map.md#gestures).

3. **Dowiedz się więcej**:
   - Przeczytaj o funkcjach ułatwień dostępu dla wzroku w iOS [tutaj](https://www.apple.com/accessibility/vision/).
   - Poznaj gesty VoiceOver dla iPhone'a [tutaj](https://support.apple.com/en-gb/guide/iphone/iph3e2e2281/ios).


## Wymagane parametry konfiguracyjne {#required-setup-parameters}

Aby aktywować funkcje ułatwień dostępu urządzenia w OsmAnd, należy wprowadzić następujące ustawienia:

1. **Włącz** [wtyczkę Ułatwienia dostępu](../plugins/index.md#enable--disable):  *Menu → Wtyczki → Ułatwienia dostępu → Włącz*.  
2. **Włącz tryb ułatwień dostępu** na swoim urządzeniu.
3. Skonfiguruj [ustawienia](#plugin-settings) wtyczki Ułatwienia dostępu.


## Automatyczne komunikaty {#autoannounce}

Aby włączyć:
*Moja lokalizacja* (Długie dotknięcie) → *Pokaż szczegóły* → *Rozpocznij/Zatrzymaj automatyczne komunikaty*

- Długie dotknięcie na **Moja lokalizacja** otwiera menu z opcjami ***Pokaż swoją pozycję*** i ***Pokaż szczegóły***. Wybranie Pokaż szczegóły wyświetla dodatkowe informacje o trasie i udostępnia przycisk ***Rozpocznij/Zatrzymaj automatyczne komunikaty***.
- Ustaw **Okres automatycznych komunikatów** (np. *10 sekund*), aby kontrolować częstotliwość komunikatów.
- Gdy **TalkBack** jest włączony, te powiadomienia są odczytywane na głos. Jeśli **TalkBack** nie jest włączony w ustawieniach systemowych urządzenia, OsmAnd nie zapewni *powiadomień głosowych* i wyświetli tylko *powiadomienia tekstowe* na ekranie.  

### Inteligentne automatyczne komunikaty {#smart-autoannounce}

Aby włączyć:
*Wtyczki* → *Ułatwienia dostępu* → *Ustawienia* → *Inteligentne automatyczne komunikaty*

Funkcja **Inteligentne automatyczne komunikaty** działa na bazie Automatycznych komunikatów. Najpierw uruchom Automatyczne komunikaty, a następnie włącz Inteligentne automatyczne komunikaty w ustawieniach wtyczki.

Gdy Inteligentne automatyczne komunikaty są włączone, komunikaty są wyzwalane, gdy aktualny cel nawigacji zmienia swój sektor. Dzieje się to zazwyczaj, gdy Twój ruch zmienia kierunek do następnego skrętu lub celu. Gdy Inteligentne automatyczne komunikaty są wyłączone, OsmAnd wyświetla okresowe powiadomienia zgodnie z Okresem automatycznych komunikatów.

**Uwaga:** Można dostosować tylko Okres automatycznych komunikatów. Wyzwalacz „zmiana sektora” nie jest konfigurowalny w ustawieniach aplikacji. 


## Ustawienia wtyczki {#plugin-settings}

*<Translate android="true" ids="shared_string_menu,plugins_menu_group,shared_string_accessibility,shared_string_settings"/>*

![Ułatwienia dostępu](@site/static/img/plugins/accessibility/access_new.png)  

Wtyczka Ułatwienia dostępu oferuje różne ustawienia personalizacji nawigacji i interakcji dla użytkowników z niepełnosprawnościami. Ustawienia te są stosowane dla każdego [profilu](../personal/profiles.md) w OsmAnd.

| Ustawienie                   | Opis |  
|---------------------------|-------------|  
| **Tryb ułatwień dostępu**    | Włącza *wbudowane funkcje OsmAnd* lub używa **ustawień systemowych**. |  
| **Szybkość mowy**           | Kontroluje *szybkość zamiany tekstu na mowę*, w zakresie od **50% do 200%**. |  
| **Powiększenie przy szczypaniu**    | Tymczasowo powiększa mapę podczas szczypania i trzymania palców na ekranie, powiększając tekst i ikony bez zmiany rzeczywistego poziomu powiększenia. |
| [Inteligentne automatyczne komunikaty](#smart-autoannounce)    | Zapewnia *wskazówki głosowe* w przypadku zboczenia z trasy. |  
| **Okres automatycznych komunikatów**   | Ustawia minimalny czas między komunikatami, od **5 sekund do 5 minut**. |  
| [Styl kierunku](#direction-style)       | Wybierz pomiędzy *Na boki (8 kierunków)* lub *Zegarowe (12 kierunków)*. |  
| **Kierunki dźwiękowe**      | Odtwarza *wskazówki dźwiękowe* wskazujące kierunek. |  
| **Kierunki haptyczne**     | Zapewnia *informacje zwrotne w postaci wibracji* przy skrętach i odchyleniach od trasy.|  

***Wskazówki dotyczące zoptymalizowanych ułatwień dostępu:***

- **Czytnik ekranu** - Użyj TalkBack (*Android*) lub VoiceOver (*iOS*) dla lepszej interakcji z mapą.
- **Nawigacja dźwiękowa** - Włącz automatyczne komunikaty, aby otrzymywać wskazówki głosowe, gdy ekran jest wyłączony.
- **Informacje zwrotne haptyczne** - Idealne w warunkach słabej widoczności lub gdy wskazówki dźwiękowe są niepraktyczne.


### Styl kierunku {#direction-style}

Ustawienie **Styl kierunku** określa, jak są prezentowane instrukcje nawigacyjne:

- Na boki (8 kierunków) – używa klasycznych kierunków lewo/prawo lub kierunków kardynalnych/kardynalnych pośrednich.
- Zegarowe (12 kierunków) – używa wskazówek opartych na tarczy zegara, takich jak „na godzinie 3” lub „na godzinie 10”.

Ta funkcja jest zaprojektowana do poprawy świadomości przestrzennej, zwłaszcza dla niedowidzących użytkowników, którzy preferują orientację opartą na zegarze.

Aby włączyć:
*Menu* → *Wtyczki* → *Ułatwienia dostępu* → *Ustawienia* → *Styl kierunku* → wybierz **Na boki** lub **Zegarowe**.

:::info Uwaga
Styl kierunku jest niezależną opcją. Nie jest powiązany z Inteligentnymi automatycznymi komunikatami i działa niezależnie od tego, czy Inteligentne automatyczne komunikaty są włączone.
:::

## Powiązane artykuły {#related-articles}

- [Interakcja z mapą](../../user/map/interact-with-map.md)
- [Ustawienia globalne](../../user/personal/global-settings.md)
- [Mapy wektorowe (Style mapy)](../../user/map/vector-maps.md)