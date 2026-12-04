---
title: OsmAnd Heatmap — là où les gens roulent, marchent et conduisent vraiment
---

import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';

![Logo](@site/static/img/promo/logo_osmand_black.png)

# OsmAnd Heatmap : explorez des millions de traces GPS réelles

**OsmAnd Heatmap** montre où les gens se déplacent réellement — à pied, à vélo, en voiture et plus encore. Elle est construite à partir des **[traces GPS publiques d'OpenStreetMap](https://www.openstreetmap.org/traces)** : chaque trace envoyée par les contributeurs OSM est comptée par cellule de carte, par activité et par mois d'envoi, puis dessinée sous forme de carte de chaleur. Plus la ligne est lumineuse, plus il y a de traces qui passent par cet endroit.

Elle repose entièrement sur des données ouvertes — et elle vous permet de voir chaque trace derrière l'image.

La carte de chaleur fait partie d'**[OsmAnd Web](https://osmand.net/docs/user/web/)** : ouvrez [osmand.net/map/travel](https://osmand.net/map/travel/) ou choisissez **Menu → [Travel](https://osmand.net/docs/user/web/)** sur [osmand.net/map](https://osmand.net/map/). Elle est gratuite et fonctionne sans compte.

À la fin de cet article, vous trouverez un court sondage. Vos retours façonnent la suite.

![OsmAnd Heatmap autour de Cracovie](@site/static/img/promo/heatmap/overview.webp)

:::note Ce qu'il contient
Plus de **8,3 millions** de traces GPX OSM sont indexées. Environ **6,7 millions** d'entre elles sont affichées sur la carte ; le reste sont des traces très courtes, clairsemées ou illisibles. Les traces sont regroupées par activité : voiture, vélo (route, VTT, gravel, VAE…), à pied (randonnée, course, marche…), moto, sports d'hiver, sports nautiques, sports aériens et autres.
:::

_________________

## L'interface

Le panneau **Travel** à gauche contient les filtres principaux, la carte occupe le reste de l'écran. Chaque modification s'applique immédiatement, et la position de la carte ainsi que les filtres sont conservés dans l'URL de la page.

### Activité et date

- **Activity** — les choix rapides **All activities**, **Foot + cycling** et **No motor** basculent les combinaisons habituelles en un clic. En dessous, chaque groupe d'activités a une case à cocher ; dépliez un groupe pour choisir des activités précises — par exemple uniquement *Mountain biking* dans *Cycling*. Les groupes sans traces dans la vue actuelle de la carte sont grisés.
- **Date** — deux curseurs limitent le mois d'envoi sur OSM : seules les traces envoyées sur OpenStreetMap pendant cette période sont dessinées.

Par défaut, la carte de chaleur affiche **Foot + cycling** pour les **10 dernières années**.

![Activités](@site/static/img/promo/heatmap/activities.webp)

### Traces dans cette vue de la carte

Sous les filtres, une ligne comme **781 of 1,507 tracks here** indique combien de traces de la vue actuelle de la carte correspondent à vos activités pour la période choisie, sur l'ensemble des traces de ces activités. La deuxième ligne montre les groupes les plus importants, par exemple *Cycling 439 · Foot 342*. Touchez-la pour voir toutes les activités de la vue de la carte avec une barre et un nombre, et pour modifier le filtre d'activités directement à cet endroit.

### Apparence

Le bouton palette en haut du panneau ouvre l'apparence de la carte de chaleur.

![Apparence](@site/static/img/promo/heatmap/appearance.webp)

- **Algorithm** — *Smooth* dessine des rubans doux, *Sharp thin lines* garde les lignes nettes à faible zoom, *Raw cells* montre la grille sous-jacente.
- **Colors** — quatre palettes : *Turbo* (par défaut), *Vivid* pour la carte claire, *Hot* et *Blue* pour la carte sombre.
- **Scale** — *Equalized* répartit les couleurs uniformément sur les traces visibles (1, 2 et 3 traces ont ainsi des couleurs distinctes), *Logarithmic* est l'échelle logarithmique classique.
- **Grey map** — une carte de fond grise et discrète sous la couche de chaleur.
- **Width**, **Glow** et **Opacity** des lignes.
- **Min tracks per cell** — le nombre minimum de traces nécessaire pour dessiner une ligne. Avec **1**, chaque trace est visible ; avec **5**, seuls les endroits où au moins cinq traces se superposent apparaissent — les itinéraires populaires ressortent, le bruit disparaît.

Les réglages d'apparence sont mémorisés dans votre navigateur.

<a id="color-palettes"></a>**Palettes de couleurs.** Les mêmes rues de Cracovie dans les quatre palettes : *Turbo* et *Vivid* sur la carte habituelle (en haut), *Hot* et *Blue* avec **Grey map** activé (en bas).

<table class="blogimage">
  <tr>
    <td><img src={require('@site/static/img/promo/heatmap/palette-turbo.webp').default} alt="Palette Turbo"/></td>
    <td><img src={require('@site/static/img/promo/heatmap/palette-vivid.webp').default} alt="Palette Vivid"/></td>
  </tr>
  <tr>
    <td><img src={require('@site/static/img/promo/heatmap/palette-hot.webp').default} alt="Palette Hot sur la carte grise"/></td>
    <td><img src={require('@site/static/img/promo/heatmap/palette-blue.webp').default} alt="Palette Blue sur la carte grise"/></td>
  </tr>
</table>

### Traces sous un clic

La carte de chaleur n'est pas qu'une image — vous pouvez accéder aux traces qui la composent. **Cliquez n'importe où sur la carte** : un cercle de recherche apparaît, et le panneau liste les traces qui le traversent, avec leur nom, leur longueur, leur vitesse moyenne, leur activité et leur date d'envoi. Le rayon suit le niveau de zoom ; faites glisser le cercle pour le déplacer, ou supprimez le point avec **✕**. Le bouton de tri ordonne la liste, par exemple par date.

**Redimensionnez le cercle directement sur la carte.** Faites glisser la petite poignée sur son bord : une info-bulle affiche le nouveau rayon, de 10 m à 50 km. Dès que vous relâchez, la liste est mise à jour avec toutes les traces qui croisent le cercle, qu'elles s'y trouvent entièrement ou seulement en partie. Vous choisissez ainsi exactement la zone dont vous voulez voir les traces.

![Redimensionner le cercle de recherche](@site/static/img/promo/heatmap/search-radius.gif)

Une fois un point choisi, le bouton en forme d'engrenage ouvre **Filters** :

![Filtres](@site/static/img/promo/heatmap/filters.webp)

- **Radius** — *Auto (by zoom)* ou un rayon fixe de 100 m à 50 km.
- **Tag filters** — ne garder que les traces ayant les tags que vous saisissez (l'un d'eux ou tous).
- **Advanced filters** — distance, distance maximale entre les points, vitesse moyenne et maximale.

### Détails de la trace et retours

Choisissez une trace dans la liste pour ouvrir sa fiche : la trace est dessinée sur la carte, et le panneau affiche sa distance, sa durée, sa vitesse, son profil d'altitude, sa description, son activité, son OSM ID (un lien vers la trace OSM d'origine), ses tags et sa date d'envoi. **Download** vous donne le fichier GPX d'origine d'OpenStreetMap avec l'heure et l'altitude ; **Save to OsmAnd Cloud** le conserve dans votre compte.

En bas de la fiche, **Noticed a mistake?** montre ce que les autres ont dit de la trace. Les utilisateurs connectés peuvent envoyer leur propre retour — c'est ainsi que vous aidez à nettoyer les données (voir l'exemple ci-dessous).

_________________

## Exemple : sentiers VTT en Haute-Autriche

Cherchons les itinéraires VTT autour de Kallham, en Autriche (48,34° N, 13,66° E), parcourus ces cinq dernières années.

**1. Choisissez l'activité.** Ouvrez la liste **Activity** et cochez uniquement **Mountain biking** dans **Cycling**.

**2. Définissez la période.** Déplacez le curseur de date de gauche sur déc. 2021 — les traces plus anciennes ne sont pas nécessaires.

**3. Définissez la densité.** Dans **Appearance**, réglez **Min tracks per cell** sur **3** : il ne reste que les sentiers parcourus par au moins trois personnes.

Ou ouvrez simplement [ce lien](https://osmand.net/map/travel/?activity=mountain_biking&dateFrom=2021-12&dateTo=2026-12#13/48.3388/13.6612) — il contient déjà l'activité, la période et la position de la carte (le réglage de densité reste dans votre navigateur, réglez-le donc une fois dans Appearance).

La carte montre maintenant le réseau de sentiers que les vététistes utilisent vraiment :

![Carte de chaleur VTT près de Kallham](@site/static/img/promo/heatmap/example-filter-map.webp)

**4. Cliquez sur un sentier.** Cliquez sur l'une des lignes lumineuses. Le cercle apparaît sur la carte, les traces qui le traversent sont dessinées, et le panneau les liste :

![Traces sous le clic](@site/static/img/promo/heatmap/example-tracks-list.webp)

**5. Sélectionnez une trace.** Cliquez sur un élément de la liste : la trace s'affiche sur la carte et sa fiche s'ouvre. **Download** vous donne le fichier GPX d'origine.

![Trace sélectionnée](@site/static/img/promo/heatmap/example-track-selected.webp)

**6. Laissez un retour.** Faites défiler la fiche jusqu'à **Noticed a mistake?**.

<table class="blogimage">
  <tr>
    <td><img src={require('@site/static/img/promo/heatmap/review.webp').default} alt="Noticed a mistake?"/></td>
    <td><img src={require('@site/static/img/promo/heatmap/review-verdicts.webp').default} alt="What's wrong?"/></td>
  </tr>
</table>

Connectez-vous avec votre **compte OsmAnd** (celui que vous utilisez pour OsmAnd Cloud) sur [osmand.net/map/account](https://osmand.net/map/account/), puis choisissez dans **What's wrong?** — *Track is correct*, *Wrong activity*, *Poor GPS recording*, *Line is off the real route*, *Drawn or planned, not recorded* ou *Not a real track* —, indiquez éventuellement l'**Actual activity** et ajoutez un commentaire, puis appuyez sur **Add**.

Votre retour est enregistré et affiché sous la trace pour tout le monde. Il nous aide à améliorer la classification des activités et à nettoyer les données.

_________________

## Astuces

- L'URL conserve la position de la carte, les activités et la période : vous pouvez donc partager un lien vers n'importe quel endroit avec vos filtres.
- Pour le look classique de carte de chaleur, utilisez la *Grey map* avec la palette *Hot* ou *Blue*.
- Dans une rue très fréquentée, des centaines de traces peuvent traverser le cercle — zoomez, choisissez un rayon plus petit ou restreignez les activités et les dates.
- Le bouton **Reset to default** en haut du panneau rétablit Foot + cycling et les 10 dernières années.

## Ajoutez vos propres traces

La carte de chaleur est construite uniquement à partir des traces GPS publiques d'[OpenStreetMap](https://www.openstreetmap.org/traces). Les traces enregistrées dans OsmAnd n'y sont pas ajoutées automatiquement : si vous voulez voir vos sorties à vélo et vos randonnées sur la carte de chaleur, envoyez-les sur OpenStreetMap. Il vous faut pour cela un [compte OpenStreetMap](https://www.openstreetmap.org/user/new) gratuit.

**Depuis OsmAnd** (Android et iOS) :

1. Activez le plugin **OpenStreetMap editing** : *Menu → Plugins*. Voir [comment activer un plugin](https://osmand.net/docs/user/plugins/#enable--disable).
2. Dans les paramètres du plugin, appuyez sur **Login to OpenStreetMap** et connectez-vous avec votre compte OSM. Voir [Authorization](https://osmand.net/docs/user/plugins/osm-editing#authorization).
3. Ouvrez une trace enregistrée dans *Menu → My Places → Tracks* et choisissez **Upload to OpenStreetMap** : sur Android, la commande se trouve dans l'onglet *Options* du menu de la trace, sur iOS dans l'onglet *Actions*. Pour envoyer plusieurs traces à la fois, sélectionnez-les dans la liste des traces et utilisez la même commande.
4. Ajoutez si vous le souhaitez une description et des tags, et réglez la visibilité sur **Identifiable** pour que la trace soit publique.

Tous les paramètres sont expliqués dans [Upload GPS track](https://osmand.net/docs/user/plugins/osm-editing#upload-gps-track).

:::tip Pourquoi envoyer depuis OsmAnd
Vous n'avez pas à indiquer l'activité à la main. OsmAnd la définit automatiquement selon le profil avec lequel vous avez enregistré — vélo, randonnée, voiture, etc. — et l'envoie à OpenStreetMap sous forme de tag. La carte de chaleur utilise la même liste d'activités qu'OsmAnd : votre trace arrive donc dans le bon groupe. Si l'activité est incorrecte, il est facile de la modifier avant l'envoi : dans le menu de la trace ([Track activity type](https://osmand.net/docs/user/map/tracks/track-context-menu#track-activity-type)) ou pour plusieurs traces à la fois dans *My Places → Tracks* ([mode sélection](https://osmand.net/docs/user/personal/tracks/manage-tracks#selection-mode)). Sur le site web, vous saisissez vous-même les tags d'activité.
:::

**Depuis le site OpenStreetMap :** connectez-vous sur [openstreetmap.org](https://www.openstreetmap.org/), ouvrez [Upload a trace](https://www.openstreetmap.org/traces/new), choisissez votre fichier GPX, ajoutez une description et des tags qui indiquent l'activité (par exemple *hiking* ou *mtb*), réglez la visibilité sur **Identifiable** et appuyez sur **Upload**.

Une nouvelle trace apparaît dans les [traces GPS d'OSM](https://www.openstreetmap.org/traces) en une heure environ, et sur la carte de chaleur après la prochaine mise à jour des données.

## Donnez-nous votre avis

Vos retours décident de l'évolution de la carte de chaleur.

- **Sondage de 2 minutes** — comment vous l'utilisez et ce qui manque : [formulaire d'avis sur la Heatmap](https://docs.google.com/forms/d/e/1FAIpQLSfbHBe5QjrL4EuKmh5ARN0w3KH8eNC9Cqy3j_sSk03rLiU-SA/viewform)
- **Évaluez les traces** — cliquez sur un sentier que vous connaissez, ouvrez une trace et dites-nous si quelque chose ne va pas. Cela prend quelques secondes et améliore directement les données (connectez-vous d'abord avec votre compte OsmAnd).

_________________

<LinksSocial/>
<LinksTelegram/>
