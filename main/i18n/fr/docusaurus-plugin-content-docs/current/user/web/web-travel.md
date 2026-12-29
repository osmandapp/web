---
source-hash: 26e431e3610f66aa4ec61a74e1ce1e920f6146542cfa39555d64c8a1855707c1
sidebar_position: 11
sidebar_label: Voyages
title: Voyages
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


## Aperçu {#overview}

La section Voyages du Planificateur Web affiche une carte de chaleur des traces GPS publiques téléversées sur OpenStreetMap et vous permet d'ouvrir chaque trace qui la compose. Plus la ligne est lumineuse, plus les traces passant par cet endroit sont nombreuses. Vous pouvez filtrer les traces par activité et par date de téléversement, trouver les traces qui passent par n'importe quel point de la carte, consulter leurs détails et les télécharger sous forme de fichiers GPX.

La section Voyages est gratuite et fonctionne sans compte OsmAnd. La connexion n'est nécessaire que pour enregistrer une trace sur OsmAnd Cloud ou pour signaler une erreur dans une trace.

![Carte de chaleur Voyages](@site/static/img/web/travel_heatmap.webp)


## Comment ouvrir {#how-to-open}

Ouvrez *Menu → Voyages* sur [osmand.net/map](https://osmand.net/map/), ou accédez directement à [osmand.net/map/travel](https://osmand.net/map/travel/).

L'adresse de la page conserve les activités sélectionnées, la période, les filtres, la trace ouverte et la position de la carte, ce qui vous permet de partager un lien vers la même vue.


## Activité et date {#activity-and-date}

- **Activité** — les activités dont les traces sont affichées sur la carte de chaleur. *Toutes les activités*, *À pied + vélo* et *Sans moteur* sélectionnent des ensembles courants en un clic. En dessous se trouvent les groupes d'activités : *Conduite*, *Moto*, *À pied*, *Sports d'hiver*, *Vélo*, *Sports aériens*, *Sports nautiques* et *Autre*. Développez un groupe pour sélectionner des activités individuelles, par exemple *VTT* dans *Vélo*. Les groupes et activités sans traces dans la vue actuelle de la carte sont grisés.
- **Date** — deux curseurs définissent la plage des mois pendant lesquels les traces ont été téléversées sur OpenStreetMap. La carte de chaleur est mise à jour pendant que vous faites glisser un curseur.

Lorsque vous ouvrez Voyages, toutes les activités sur toute la période sont affichées. Le bouton **Réinitialiser par défaut** en haut du panneau sélectionne *À pied + vélo* pour les 10 dernières années.

![Liste des activités Voyages](@site/static/img/web/travel_activity.webp)

### Traces dans cette vue de la carte {#tracks-in-this-map-view}

Sous les filtres, le panneau indique combien de traces se trouvent dans la vue actuelle de la carte, par exemple **3 245 traces sur 5 522 ici**. Le premier nombre compte les traces des activités sélectionnées dans la période sélectionnée. Le second compte les traces des mêmes activités, toutes dates confondues. La ligne en dessous indique les plus grands groupes d'activités, par exemple *Conduite 2 298 · Vélo 471*, et *+3 autres* indique combien d'autres groupes ont des traces dans la vue.

Cliquez sur ce bloc pour ouvrir *Traces dans cette vue de la carte* : chaque groupe d'activités de la vue avec une barre et le nombre de traces. Sélectionnez ou désélectionnez un groupe ici pour modifier le filtre d'activité, ou développez-le pour voir les activités individuelles.

![Traces dans cette vue de la carte](@site/static/img/web/travel_tracks_in_view.webp)


## Apparence {#appearance}

Le bouton **Apparence** (icône de palette) en haut du panneau ouvre les paramètres de la carte de chaleur. Ils sont enregistrés dans votre navigateur, et le bouton de réinitialisation du panneau Apparence les rétablit par défaut.

- **Algorithme** — *Lisse* dessine des lignes douces, *Lignes fines et nettes (zoom faible)* garde des lignes nettes lorsque la carte est dézoomée, *Cellules brutes* montre la grille de cellules de la carte à partir de laquelle la carte de chaleur est construite.
- **Couleurs** — la palette de couleurs de la carte de chaleur : *Turbo* (par défaut), *Vive (carte claire)*, *Chaude (carte sombre)* et *Bleue (carte sombre)*.
- **Échelle** — *Égalisée* répartit les couleurs uniformément sur les traces de la vue, de sorte que les endroits avec 1, 2 et 3 traces ont des couleurs différentes. *Logarithmique* utilise une échelle logarithmique.
- **Carte grise** — affiche un fond de carte gris sous la carte de chaleur.
- **Largeur** et **Lueur** — la largeur et la lueur des lignes. Non disponibles pour *Cellules brutes*.
- **Opacité** — l'opacité de la carte de chaleur.
- **Traces min. par cellule** — le nombre minimal de traces nécessaires pour dessiner un endroit sur la carte de chaleur. Avec *1*, chaque trace est affichée. Des valeurs plus élevées ne laissent que les parcours empruntés par de nombreuses personnes.

![Apparence Voyages](@site/static/img/web/travel_appearance.webp)


## Trouver des traces sur la carte {#find-tracks-on-the-map}

Cliquez n'importe où sur la carte pour voir les traces qui y passent. Un cercle de recherche apparaît à ce point, et le panneau liste les traces qui le traversent, par exemple *16 traces (rayon 443 m)*. Les traces trouvées sont dessinées sur la carte aux couleurs de leurs activités.

- **Déplacer le cercle** — faites-le glisser sur la carte.
- **Modifier le rayon** — faites glisser la poignée sur le bord du cercle. Une info-bulle indique le rayon, de 10 m à 50 km. Lorsque vous relâchez la poignée, la liste est mise à jour.
- **Supprimer le point** — cliquez sur **✕** dans l'en-tête de la liste.

Chaque trace de la liste affiche son nom, sa distance, sa vitesse moyenne, son nombre de points, son activité, la date de son téléversement sur OpenStreetMap et un lien vers son identifiant OSM. Le bouton de tri dans l'en-tête de la liste classe les traces par nom, distance, date ou durée. Les traces les plus récentes sont affichées en premier par défaut.

Si trop de traces passent par le cercle, le panneau vous demande de zoomer et de cliquer à nouveau, ou de sélectionner moins d'activités ou de mois. Avec un grand rayon, seules les traces les plus proches sont listées.

![Cercle de recherche et liste des traces Voyages](@site/static/img/web/travel_search.webp)

### Filtres {#filters}

**Note :** Le bouton **Filtres** (icône d'engrenage) devient disponible après avoir cliqué sur un point de la carte. Un point sur le bouton signifie que certains filtres diffèrent des valeurs par défaut.

Les filtres s'appliquent aux traces trouvées autour du point :

- **Rayon** — *Auto (selon le zoom)* ou un rayon fixe de 100 m à 50 km.
- **Filtres de tags** — affichent uniquement les traces ayant les tags que vous saisissez. *Correspond à n'importe quel tag* conserve les traces ayant au moins un des tags, *Contient tous les tags* conserve les traces qui les ont tous.
- **Filtres avancés** — plages pour *Distance*, *Distance max. entre les points*, *Vitesse*, *Vitesse max.*, *Durée* et *Points de passage*. Les limites des curseurs suivent les traces trouvées autour du point.
- **Afficher les icônes de départ et d'arrivée** — marque le départ et l'arrivée des traces trouvées sur la carte.

Le bouton de réinitialisation du panneau Filtres rétablit les filtres par défaut.

![Filtres Voyages](@site/static/img/web/travel_filters.webp)


## Détails de la trace {#track-details}

Sélectionnez une trace dans la liste pour l'ouvrir. La trace est affichée sur la carte, et le panneau présente ses informations dans les onglets *Aperçu* et *Points* :

- Points, distance, temps, vitesse (min/moy/max), temps en mouvement, montée/descente et altitude (min/moy/max).
- Un graphique de l'altitude, de la vitesse et de la pente.
- Description, activité, identifiant OSM (un lien vers la trace sur OpenStreetMap) et date d'ajout.

Boutons en haut de la fiche de la trace :

- **Télécharger** — télécharge le fichier GPX original.
- **Enregistrer dans le cloud** — enregistre la trace dans votre [OsmAnd Cloud](../personal/osmand-cloud.md). Disponible après connexion.

![Détails d'une trace Voyages](@site/static/img/web/travel_track_details.webp)


## Signaler une erreur {#report-a-mistake}

**Note :** Pour envoyer un avis, connectez-vous à votre compte OsmAnd. Les avis des autres utilisateurs sont visibles sans connexion.

En bas de la fiche de la trace, la section **Vous avez remarqué une erreur ?** affiche les avis déjà envoyés pour cette trace. Pour ajouter le vôtre :

1. Dans **Qu'est-ce qui ne va pas ?**, choisissez *La trace est correcte*, *Mauvaise activité*, *Enregistrement GPS de mauvaise qualité*, *La ligne s'écarte du parcours réel*, *Dessinée ou planifiée, pas enregistrée* ou *Ce n'est pas une vraie trace*.
2. Vous pouvez également choisir l'**Activité réelle** et ajouter un **Commentaire**.
3. Cliquez sur **Ajouter**.

Après l'envoi, vous pouvez modifier votre avis avec **Mettre à jour** ou le retirer avec **Supprimer mon avis**. Les avis aident à améliorer l'attribution des traces aux activités.

![Signaler une erreur dans Voyages](@site/static/img/web/travel_feedback.webp)


## Sources des traces {#track-sources}

La section Voyages affiche uniquement les traces GPS publiques d'OpenStreetMap. Les traces enregistrées dans OsmAnd ne sont pas ajoutées automatiquement. Pour ajouter votre trace, téléversez-la sur OpenStreetMap depuis l'application ([Téléverser une trace GPS](../plugins/osm-editing.md#upload-gps-track)). Le panneau contient aussi un lien vers la page des traces GPS d'OpenStreetMap et vers ces instructions (*Traces GPS d'OpenStreetMap · Comment envoyer*).


## Articles connexes {#related-articles}

- [Introduction au Planificateur Web](./web-overview.md)
- [Traces](./web-tracks.md)
- [Édition OpenStreetMap](../plugins/osm-editing.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)