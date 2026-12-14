---
title: OsmAnd Heatmap — dove le persone pedalano, camminano e guidano davvero
---

import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';

![Logo](@site/static/img/promo/logo_osmand_black.png)

# OsmAnd Heatmap: esplora milioni di tracce GPS reali

**OsmAnd Heatmap** mostra dove le persone si muovono davvero — a piedi, in bici, in auto e non solo. È costruita sulle **[tracce GPS pubbliche di OpenStreetMap](https://www.openstreetmap.org/traces)**: ogni traccia caricata dai contributori OSM viene contata per cella della mappa, per attività e per mese di caricamento, e disegnata come heatmap. Più la linea è luminosa, più tracce passano da quel punto.

È costruita interamente su dati aperti — e ti permette di vedere ogni singola traccia dietro l'immagine.

La heatmap fa parte di **[OsmAnd Web](https://osmand.net/docs/user/web/)**: apri [osmand.net/map/travel](https://osmand.net/map/travel/) oppure scegli **Menu → [Travel](https://osmand.net/docs/user/web/)** su [osmand.net/map](https://osmand.net/map/). È gratuita e funziona senza account.

Alla fine di questo articolo trovi un breve sondaggio. Il tuo feedback decide cosa verrà dopo.

![OsmAnd Heatmap intorno a Cracovia](@site/static/img/promo/heatmap/overview.webp)

:::note Cosa c'è dentro
Sono indicizzate più di **8,3 milioni** di tracce GPX di OSM. Circa **6,7 milioni** vengono mostrate sulla mappa; le altre sono tracce molto corte, rade o illeggibili. Le tracce sono raggruppate per attività: auto, ciclismo (strada, MTB, gravel, e-bike…), a piedi (escursionismo, corsa, camminata…), moto, sport invernali, sport acquatici, sport aerei e altro.
:::

_________________

## L'interfaccia

Il pannello **Travel** a sinistra contiene i filtri principali, la mappa occupa il resto dello schermo. Ogni modifica si applica subito, e la posizione della mappa e i filtri vengono conservati nell'URL della pagina.

### Attività e data

- **Activity** — le scelte rapide **All activities**, **Foot + cycling** e **No motor** cambiano le combinazioni tipiche con un clic. Sotto, ogni gruppo di attività ha una casella; espandi un gruppo per scegliere le singole attività — ad esempio solo *Mountain biking* dentro *Cycling*. I gruppi senza tracce nella vista attuale della mappa appaiono in grigio.
- **Date** — due cursori limitano il mese di caricamento su OSM: vengono disegnate solo le tracce caricate su OpenStreetMap in quel periodo.

Di default la heatmap mostra **Foot + cycling** degli **ultimi 10 anni**.

![Attività](@site/static/img/promo/heatmap/activities.webp)

### Tracce in questa vista della mappa

Sotto i filtri, una riga come **781 of 1,507 tracks here** ti dice quante tracce della vista attuale corrispondono alle tue attività nel periodo scelto, sul totale delle tracce di queste attività. La seconda riga mostra i gruppi più grandi, ad esempio *Cycling 439 · Foot 342*. Toccala per vedere tutte le attività della vista con una barra e un conteggio, e per cambiare il filtro delle attività direttamente lì.

### Aspetto

Il pulsante con la tavolozza in cima al pannello apre l'aspetto della heatmap (**Appearance**).

![Aspetto](@site/static/img/promo/heatmap/appearance.webp)

- **Algorithm** — *Smooth* disegna nastri morbidi, *Sharp thin lines* mantiene le linee nitide a zoom bassi, *Raw cells* mostra la griglia sottostante.
- **Colors** — quattro palette: *Turbo* (predefinita), *Vivid* per la mappa chiara, *Hot* e *Blue* per la mappa scura.
- **Scale** — *Equalized* distribuisce i colori in modo uniforme sulle tracce visibili (così 1, 2 e 3 tracce hanno colori distinti), *Logarithmic* è la classica scala logaritmica.
- **Grey map** — una tranquilla mappa di base grigia sotto il livello heat.
- **Width**, **Glow** e **Opacity** delle linee.
- **Min tracks per cell** — il numero minimo di tracce necessario per disegnare una linea. Con **1** ogni singola traccia è visibile; con **5** compaiono solo i punti in cui si sovrappongono almeno cinque tracce — i percorsi popolari risaltano, il rumore sparisce.

Le impostazioni di aspetto restano salvate nel browser.

<a id="color-palettes"></a>**Palette di colori.** Le stesse strade di Cracovia in tutte e quattro le palette: *Turbo* e *Vivid* sulla mappa normale (in alto), *Hot* e *Blue* con **Grey map** attivata (in basso).

<table class="blogimage">
  <tr>
    <td><img src={require('@site/static/img/promo/heatmap/palette-turbo.webp').default} alt="Palette Turbo"/></td>
    <td><img src={require('@site/static/img/promo/heatmap/palette-vivid.webp').default} alt="Palette Vivid"/></td>
  </tr>
  <tr>
    <td><img src={require('@site/static/img/promo/heatmap/palette-hot.webp').default} alt="Palette Hot sulla mappa grigia"/></td>
    <td><img src={require('@site/static/img/promo/heatmap/palette-blue.webp').default} alt="Palette Blue sulla mappa grigia"/></td>
  </tr>
</table>

### Tracce sotto il clic

La heatmap non è solo un'immagine — puoi arrivare alle tracce che ci stanno dietro. **Clicca in qualsiasi punto della mappa**: compare un cerchio di ricerca, e il pannello elenca le tracce che lo attraversano, con nome, lunghezza, velocità media, attività e data di caricamento. Il raggio segue il livello di zoom; trascina il cerchio per spostarlo, oppure rimuovi il punto con **✕**. Il pulsante di ordinamento ordina l'elenco, ad esempio per data.

**Ridimensiona il cerchio direttamente sulla mappa.** Trascina la piccola maniglia sul suo bordo: un'etichetta mostra il nuovo raggio, da 10 m fino a 50 km. Quando la rilasci, l'elenco si aggiorna con tutte le tracce che attraversano il cerchio, che vi stiano dentro del tutto o solo in parte. Così scegli esattamente la zona di cui vuoi vedere le tracce.

![Ridimensionare il cerchio di ricerca](@site/static/img/promo/heatmap/search-radius.gif)

Una volta scelto un punto, il pulsante con l'ingranaggio apre **Filters**:

![Filtri](@site/static/img/promo/heatmap/filters.webp)

- **Radius** — *Auto (by zoom)* oppure un raggio fisso da 100 m fino a 50 km.
- **Tag filters** — mantiene solo le tracce con i tag che digiti (almeno uno o tutti).
- **Advanced filters** — distanza, distanza massima tra i punti, velocità media e massima.

### Dettagli della traccia e feedback

Scegli una traccia nell'elenco per aprirne la scheda: la traccia viene disegnata sulla mappa, e il pannello mostra distanza, tempo, velocità, profilo altimetrico, descrizione, attività, ID OSM (un link alla traccia OSM originale), tag e data di caricamento. **Download** ti dà il file GPX originale da OpenStreetMap con tempo e quota; **Save to OsmAnd Cloud** lo conserva nel tuo account.

In fondo alla scheda, **Noticed a mistake?** mostra cosa hanno detto gli altri sulla traccia. Gli utenti che hanno effettuato l'accesso possono inviare il proprio feedback — è così che aiuti a ripulire i dati (vedi l'esempio qui sotto).

_________________

## Esempio: sentieri per mountain bike in Alta Austria

Cerchiamo i percorsi MTB intorno a Kallham, Austria (48,34° N, 13,66° E) percorsi negli ultimi cinque anni.

**1. Scegli l'attività.** Apri l'elenco **Activity** e spunta solo **Mountain biking** dentro **Cycling**.

**2. Imposta il periodo.** Sposta il cursore sinistro della data su Dec 2021 — le tracce più vecchie non servono.

**3. Imposta la densità.** In **Appearance**, imposta **Min tracks per cell** su **3**: restano solo i sentieri percorsi da almeno tre persone.

Oppure apri semplicemente [questo link](https://osmand.net/map/travel/?activity=mountain_biking&dateFrom=2021-12&dateTo=2026-12#13/48.3388/13.6612) — contiene già l'attività, il periodo e la posizione della mappa (l'impostazione della densità resta nel tuo browser, quindi impostala una volta in Appearance).

La mappa ora mostra la rete di sentieri che i biker usano davvero:

![Heatmap MTB vicino a Kallham](@site/static/img/promo/heatmap/example-filter-map.webp)

**4. Clicca un sentiero.** Clicca una delle linee luminose. Il cerchio compare sulla mappa, le tracce che lo attraversano vengono disegnate e il pannello le elenca:

![Tracce sotto il clic](@site/static/img/promo/heatmap/example-tracks-list.webp)

**5. Seleziona una traccia.** Clicca una voce dell'elenco: la traccia viene mostrata sulla mappa e si apre la sua scheda. **Download** ti dà il file GPX originale.

![Traccia selezionata](@site/static/img/promo/heatmap/example-track-selected.webp)

**6. Lascia un feedback.** Scorri la scheda fino a **Noticed a mistake?**.

<table class="blogimage">
  <tr>
    <td><img src={require('@site/static/img/promo/heatmap/review.webp').default} alt="Noticed a mistake?"/></td>
    <td><img src={require('@site/static/img/promo/heatmap/review-verdicts.webp').default} alt="What's wrong?"/></td>
  </tr>
</table>

Accedi con il tuo **account OsmAnd** (quello che usi per OsmAnd Cloud) su [osmand.net/map/account](https://osmand.net/map/account/), poi scegli in **What's wrong?** — *Track is correct*, *Wrong activity*, *Poor GPS recording*, *Line is off the real route*, *Drawn or planned, not recorded* o *Not a real track* —, indica facoltativamente l'**Actual activity** e un commento, e premi **Add**.

Il tuo feedback viene salvato e mostrato sotto la traccia per tutti. Ci aiuta a migliorare la classificazione delle attività e a ripulire i dati.

_________________

## Suggerimenti

- L'URL conserva la posizione della mappa, le attività e il periodo, così puoi condividere il link di qualsiasi luogo con i tuoi filtri.
- Per il classico look da heatmap usa la *Grey map* con la palette *Hot* o *Blue*.
- In una strada trafficata centinaia di tracce possono attraversare il cerchio — zooma, scegli un raggio più piccolo o restringi attività e date.
- Il pulsante **Reset to default** in cima al pannello ripristina Foot + cycling e gli ultimi 10 anni.

## Aggiungi le tue tracce

La heatmap è costruita soltanto sulle tracce GPS pubbliche di [OpenStreetMap](https://www.openstreetmap.org/traces). Le tracce registrate in OsmAnd non vi vengono aggiunte automaticamente: se vuoi le tue uscite in bici e le tue escursioni sulla heatmap, caricale su OpenStreetMap. Per farlo ti serve un [account OpenStreetMap](https://www.openstreetmap.org/user/new) gratuito.

**Da OsmAnd** (Android e iOS):

1. Attiva il plugin **OpenStreetMap editing**: *Menu → Plugins*. Vedi [come attivare un plugin](https://osmand.net/docs/user/plugins/#enable--disable).
2. Nelle impostazioni del plugin tocca **Login to OpenStreetMap** e accedi con il tuo account OSM. Vedi [Authorization](https://osmand.net/docs/user/plugins/osm-editing#authorization).
3. Apri una traccia registrata in *Menu → My Places → Tracks* e scegli **Upload to OpenStreetMap**: su Android si trova nella scheda *Options* del menu della traccia, su iOS nella scheda *Actions*. Per caricare più tracce insieme, selezionale nell'elenco delle tracce e usa lo stesso comando.
4. Aggiungi se vuoi una descrizione e dei tag, e imposta la visibilità su **Identifiable**, così la traccia è pubblica.

Tutte le impostazioni sono spiegate in [Upload GPS track](https://osmand.net/docs/user/plugins/osm-editing#upload-gps-track).

:::tip Perché caricare da OsmAnd
Non devi indicare l'attività a mano. OsmAnd la imposta automaticamente in base al profilo con cui hai registrato — bici, escursionismo, auto e così via — e la invia a OpenStreetMap come tag. La heatmap usa lo stesso elenco di attività di OsmAnd, quindi la tua traccia finisce nel gruppo giusto. Se l'attività è sbagliata, è facile cambiarla prima del caricamento: nel menu della traccia ([Track activity type](https://osmand.net/docs/user/map/tracks/track-context-menu#track-activity-type)) o per molte tracce insieme in *My Places → Tracks* ([modalità selezione](https://osmand.net/docs/user/personal/tracks/manage-tracks#selection-mode)). Sul sito web i tag dell'attività li scrivi tu.
:::

**Dal sito di OpenStreetMap:** accedi su [openstreetmap.org](https://www.openstreetmap.org/), apri [Upload a trace](https://www.openstreetmap.org/traces/new), scegli il tuo file GPX, aggiungi una descrizione e dei tag che indicano l'attività (per esempio *hiking* o *mtb*), imposta la visibilità su **Identifiable** e premi **Upload**.

Una nuova traccia compare tra le [tracce GPS di OSM](https://www.openstreetmap.org/traces) entro circa un'ora, e sulla heatmap dopo il successivo aggiornamento dei dati.

## Dicci cosa ne pensi

Il tuo feedback decide come si evolverà la heatmap.

- **Sondaggio di 2 minuti** — come la usi e cosa manca: [modulo di feedback sulla Heatmap](https://docs.google.com/forms/d/e/1FAIpQLSfIb8eml7Fzu12BanlZo5229gURGgtUyuhcftAxisaAe6AALg/viewform)
- **Valuta le tracce** — clicca un sentiero che conosci, apri una traccia e dicci se qualcosa non va. Bastano pochi secondi e migliora direttamente i dati (prima accedi con il tuo account OsmAnd).

_________________

<LinksSocial/>
<LinksTelegram/>
