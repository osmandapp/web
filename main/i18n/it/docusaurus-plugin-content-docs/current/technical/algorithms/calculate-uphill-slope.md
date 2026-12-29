---
source-hash: d793188a0617dee4c181a2021483255f3e56c64b9e25db7249b0fb0d19923b4d
sidebar_position: 5
---

# Calcolo di salita / discesa / pendenza {#calculation-of-uphill--downhill--slope}

OsmAnd utilizza diversi algoritmi per calcolare la **pendenza** e la **salita** basandosi sui dati satellitari SRTM incorporati nelle mappe offline e sulle tracce GPX registrate.

L'obiettivo principale del calcolo della **salita** è fornire informazioni rilevanti su quanta **energia extra** viene spesa per salire, ovviamente dipende da
molteplici fattori come il veicolo o il mezzo di trasporto, la superficie, il peso della persona e altri.
Quindi, alla fine, la **salita** dovrebbe essere un parametro preso in considerazione dal routing basato sull'altitudine, per produrre un routing efficiente dal punto di vista energetico.

L'obiettivo principale del calcolo della **pendenza** è avere un'indicazione visiva delle strade ripide da evitare.


## Salita / Discesa {#uphill--downhill}

Ci sono molti problemi nel calcolare la **salita** perché non esiste uno standard e perché dipende dal mezzo di trasporto e da molti altri parametri, è difficile fornire un controllo ragionevole all'utente in modo che non sia troppo complicato. Di solito la salita viene confrontata con altri programmi, ma non esiste un programma che abbia uno standard aureo.

OsmAnd utilizza un algoritmo in 3 passaggi:

- Filtrare i dati rumorosi. 
- Trovare gli estremi locali (minimi e massimi).
- Calcolare la somma delle differenze tra min e max.

Alcune tracce contengono molti dati rumorosi che devono essere filtrati per primi. Per ora applichiamo il filtraggio a tutte le tracce ma le tracce preparate come quelle costruite da 
Strumento Pianifica percorso, strumento Navigazione o dopo la correzione SRTM, il filtraggio non dovrebbe avere alcun effetto.


### Filtra pendenza 70% {#filter-70-slope}

Il filtraggio si basa sulla ricerca di **punti estremi** che sono significativamente più alti o più bassi di 1 punto vicino a sinistra e 1 punto vicino a destra sul grafico. 
Quei **punti estremi** vengono esclusi da ulteriori calcoli. La ```threshold``` è [70% slope](https://github.com/osmandapp/OsmAnd/blob/master/OsmAnd-java/src/main/java/net/osmand/gpx/ElevationApproximator.java#L11) -  [code](https://github.com/osmandapp/OsmAnd/blob/master/OsmAnd-java/src/main/java/net/osmand/gpx/ElevationApproximator.java#L72).

**Esempio 1**. (tutti i punti distribuiti ogni 10 m), altitudine - [5, 3, 10, 3, 5]. 10 è un punto estremo: perché 10 > 3 (pendenza del 70%).

**Esempio 2**. (tutti i punti distribuiti ogni 10 m), altitudine - [5, 3, 10, 13, 15]. 10 non è un punto estremo: perché 10 > 3 ma 10 < 13, quindi è un picco locale.

### Filtra punti saltellanti {#filter-jumping-points}

I punti che rappresentano alture locali ```/\``` vengono filtrati. Questo comporta che il punto più alto e quello più basso vengano sempre esclusi, ma permette di gestire tracce rumorose in cui la registrazione non era frequente e quindi il primo controllo sulla pendenza estrema non funziona. Riferimento al [codice](https://github.com/osmandapp/OsmAnd/blob/master/OsmAnd-java/src/main/java/net/osmand/gpx/ElevationApproximator.java#L49).

**Esempio 1**. Altitudine - [5, 3, 10, 3, 5] -> [5, 5].

**Esempio 2**. Altitudine - [5, 6, 10, 7, 5] -> [5, 6, 7, 5].

**Esempio 3**. Altitudine - [5, 2, 3, 4, 5] -> [5, 3, 4, 5].


### Ricerca degli estremi {#finding-extremums}

Per trovare gli estremi si utilizza l'algoritmo [Rames-Dougals-Peucker](https://en.wikipedia.org/wiki/Ramer%E2%80%93Douglas%E2%80%93Peucker_algorithm). Non è del tutto adatto a trovare esattamente gli estremi su un grafico casuale, ma nel calcolo dell'altitudine evita molti piccoli picchi casuali che potrebbero verificarsi durante 1 lunga salita e alcune brevi discese intermedie impercettibili.

Lo scopo principale dell'algoritmo è trovare il numero minimo di linee rette che possano rappresentare il grafico dell'altitudine. La ```threshold``` è di **[7 metri](https://github.com/osmandapp/OsmAnd/blob/master/OsmAnd-java/src/main/java/net/osmand/gpx/ElevationDiffsCalculator.java#L13)**. Quindi tutti i picchi con una differenza superiore a 7 metri verranno rilevati su superfici pianeggianti, mentre quelli inferiori non verranno rilevati.

Gli estremi vengono visualizzati sul grafico come punti blu quando è abilitato il plugin di sviluppo di OsmAnd.

**Esempio 1**. Altitudine - [0, 0, 10, 0, 0]. L'**estremo** è 10.

**Esempio 2**. Altitudine - [0, 1, 5, 4, -3, -2, -1, 0]. **Nessun estremo**: tutte le differenze sono inferiori a 7 metri.


### Calcolare salita / discesa tra gli estremi {#calculate-uphill--downhill-between-extremums}

Ad esempio, se hai una traccia semplice che sale e scende, hai un solo massimo sul percorso, quindi 
  ``` 
  Start ele diff = <start elevation> - <Extremum elevation>    : 
  End   ele diff = <Extremum elevation> - <end elevation>      : if positive - **uphill**, if negative - **downhill**
  ```

1. Se *Start ele diff* > 0
  - **salita** = *start ele diff*  
  - **discesa** = *end ele diff*  

2. Se *End ele diff* > 0
  - **salita** = *end ele diff*   
  - **discesa** = *start ele diff*  


Verranno aggiunti altri esempi.


## Correzione dell'altitudine {#elevation-correction}

La Correzione dell'altitudine regola i valori di altitudine di una traccia GPX utilizzando fonti di elevazione esterne. Sono disponibili due fonti di dati di elevazione:

1. Usa le mappe di Elevazione (dati DEM / SRTM / di elevazione 3D)
- Sostituisce i valori di altitudine con i dati delle mappe del terreno scaricate (file DEM/SRTM o GeoTIFF 3D).
- Funziona localmente sul dispositivo se i riquadri di elevazione sono installati.
- Questo metodo mantiene la geometria originale della traccia.

2. Usa strade vicine (Blocca sulle strade)
- Regola la geometria della traccia per farla corrispondere alla rete stradale.
- Utilizza i dati di elevazione delle strade per la correzione dell'altitudine.
- Questo metodo può modificare la forma della traccia a causa dell'aggancio alle strade.

Dati che possono cambiare dopo l'applicazione della Correzione dell'altitudine:
- Distanza
- Dimensione
- Salita
- Discesa
- Velocità media
- Velocità massima
- Durata
- Tempo in movimento

I timestamp GPX (data/ora) vengono conservati con entrambe le fonti di elevazione.


## Pendenza {#slope}

Il grafico verde viene calcolato in modo diverso rispetto a salita / discesa e potrebbe presentare lievi variazioni. In teoria in tutti gli **estremi** il grafico verde dovrebbe **attraversare la linea 0**, anche se tutti i punti con pendenza 0 sono estremi.

Per calcolare la pendenza, l'intero dato viene suddiviso in passi uguali di 20 metri. Per ogni punto di quella griglia viene calcolata l'altitudine media intorno al punto (raggio di 10 metri). Quindi viene calcolata la derivata discreta utilizzando [Finite central difference](https://en.wikipedia.org/wiki/Finite_difference).