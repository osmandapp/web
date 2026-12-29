---
source-hash: 262c9b3c37c9ae20469d501e59f631d954932ce86abb6ee05d9ff3fad6b73d1e
sidebar_position: 9
sidebar_label: Planifier l'itinéraire
title: Planifier l'itinéraire sur le site web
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

<!--
<InfoIncompleteArticle/>
-->


## Aperçu {#overview}

Le planificateur d'itinéraires web d'OsmAnd vous permet de créer des itinéraires de navigation, de planifier des traces et de gérer des fichiers locaux directement depuis votre navigateur. Cet outil web est utile pour créer des itinéraires de voyage détaillés que vous pouvez synchroniser avec votre application ou partager avec d'autres.


<!--
## Itinéraire de navigation {#navigation-route}

To create a navigation route, follow these steps :

- **Clic droit** sur la carte pour ajouter des points de cheminement :

  - *Naviguer depuis*. Définir le point de départ.
  - *Naviguer vers*. Définir la destination.
  - *Naviguer via*. Ajouter des points intermédiaires si nécessaire.

- After setting the start and end points, the route will be displayed on the map.

- In the **Route** block :

  - Move the start and end points if needed.
  - Edit the waypoints and choose the desired route type (e.g., car, bicycle, walking).

  ![OsmAnd Web Create Route](@site/static/img/web/navigation.png)

- Select the appropriate **Route Profile** for different navigation options.

  ![OsmAnd Web Create Route](@site/static/img/web/profile_type.png)

- Click on the orange circles along the route to view detailed navigation instructions.

  ![OsmAnd Web Create Route](@site/static/img/web/nav_instr.png)

- To share the route, copy the URL. Example : [https://osmand.net/map/?start=43.792163,11.215324&finish=43.852850,11.121941&via=43.812605,11.134644&type=osmand&profile=bicycle#13/43.8200/11.1352](https://osmand.net/map/?start=43.792163,11.215324&finish=43.852850,11.121941&via=43.812605,11.134644&type=osmand&profile=bicycle#13/43.8200/11.1352)

-->


## Créer un nouvel itinéraire {#create-new-route}

Il existe deux façons de démarrer un nouvel itinéraire dans Planifier l'itinéraire. La première option consiste à le faire directement depuis la carte : clic droit n'importe où sur la carte et sélectionnez **Créer un nouvel itinéraire**. La seconde option est depuis le panneau de gauche : cliquez sur le bouton **Créer une trace**.

Une fois l'itinéraire créé, ajoutez des points directement sur la carte. Chaque clic place le point suivant, et le planificateur construit l'itinéraire entre les points.

![OsmAnd Web Création d'un nouvel itinéraire](@site/static/img/web/create_new_route_1.png)

### Importer une trace {#import-track}

Si vous avez déjà un fichier de trace, vous pouvez l'importer dans Planifier l'itinéraire et continuer à y travailler dans le Planificateur Web. Cliquez sur le bouton **Importer une trace** et sélectionnez un fichier GPX depuis votre ordinateur. Après le téléchargement, la trace apparaît dans votre liste locale et s'ouvre dans le planificateur, afin que vous puissiez la consulter sur la carte et procéder à l'édition et à la gestion dans les panneaux de trace.

### Fichiers locaux {#local-files}

Tous les itinéraires et traces que vous créez ou importez dans Planifier l'itinéraire sont ajoutés à la liste Local dans le panneau de gauche. Cela facilite la gestion de plusieurs fichiers GPX en un seul endroit et le passage d'un à l'autre lors de la planification.

Chaque élément de la liste dispose d'un interrupteur qui vous permet d'afficher ou de masquer rapidement la trace sur la carte. Sélectionnez une trace dans la liste pour l'ouvrir dans le planificateur et continuer à y travailler. 

![OsmAnd Web Création d'un nouvel itinéraire](@site/static/img/web/local_files.png)


## Gérer une trace {#manage-track}

Lorsque vous créez ou importez un itinéraire dans Planifier l'itinéraire, un panneau de trace vertical s'ouvre. Ce panneau vous permet de changer le profil de routage et de gérer l'itinéraire.

Cliquez sur le contrôle de profil pour ouvrir la boîte de dialogue **Changer de profil**. Sélectionnez le profil requis (par exemple, Voiture, Vélo ou Piéton), puis choisissez comment l'appliquer : *Segments suivants* applique le profil uniquement aux nouvelles parties ajoutées à partir de ce point, tandis que *Tous les segments* recalcule l'ensemble de l'itinéraire avec le profil sélectionné.

Depuis le panneau de trace, vous pouvez également **Supprimer** la trace de votre liste locale. Utilisez **Annuler** pour annuler la dernière modification de la trace, comme l'ajout de points, l'effacement des points ou des points de passage, le rognage ou la division, et **Rétablir** pour la répéter. Le panneau Aperçu affiche les valeurs de l'étape précédente. Après *Annuler* ou *Rétablir*, utilisez à nouveau *Altitude (Satellite) → recalculer* pour mettre à jour les données d'altitude satellite.

Dans le [panneau Aperçu](#overview-panel), vous pouvez **Enregistrer dans le cloud** pour conserver l'itinéraire pour une utilisation ultérieure et **Télécharger** en tant que fichier GPX.

![OsmAnd Web Gestion de la trace](@site/static/img/web/manage_track_2_new.png) ![OsmAnd Web Gestion de la trace](@site/static/img/web/change_profile.png)


### Modifier les points de trace {#edit-track-points}

Pour modifier un seul point, faites un clic droit dessus sur la carte. Le menu n'affiche que les actions disponibles pour ce point :

- **Supprimer le point** — retire le point de la trace.
- **Rogner avant / Rogner après** — supprime tous les points avant ou après le point sélectionné.
- **Diviser avant / Diviser après** — sépare la trace en parties distinctes au point sélectionné. La liaison entre les parties est supprimée.
- **Joindre avant / Joindre après** — relie à nouveau les parties divisées. Disponible aux extrémités des parties divisées.
- **Profil avant / Profil après** — ouvre la boîte de dialogue *Changer de profil* pour les segments avant ou après le point. *Segment précédent* ou *Segment suivant* modifie uniquement le segment le plus proche, tandis que *Tous les segments précédents* ou *Tous les segments suivants* modifie tous les segments de ce côté du point.

Lorsque vous ajoutez un point avec un profil de routage à une trace enregistrée importée, la boîte de dialogue *Ajouter un segment avec routage* apparaît. Après confirmation, les points enregistrés deviennent un seul segment, dont la géométrie ne peut pas être modifiée. *Diviser* et *Profil avant / Profil après* ne sont pas disponibles pour ce segment.

![OsmAnd Web Modifier les points de trace](@site/static/img/web/edit_track_points.webp)


## Panneaux de détails de trace {#track-details-panels}

Le menu de trace locale comprend trois panneaux : **Aperçu**, **Trace** et **Points**. Utilisez-les pour afficher les informations de la trace et gérer les points d'itinéraire et les points de passage.

### Panneau Aperçu {#overview-panel}

Le panneau Aperçu résume la trace sélectionnée et affiche les données clés sur l'itinéraire et l'altitude. Il inclut un aperçu rapide des statistiques de l'itinéraire, ainsi que des graphiques et une analyse supplémentaire de la trace basée sur les données de carte disponibles.

La section de résumé affiche :

- Points — le nombre de points d'itinéraire utilisés pour construire l'itinéraire.
- Distance — la longueur totale de l'itinéraire.
- Montée / descente — la montée totale et la descente totale le long de l'itinéraire.
- Altitude (min/moy/max) — les statistiques d'altitude pour l'itinéraire.
- Si les données d'altitude sont manquantes ou doivent être mises à jour, utilisez Altitude (Satellite) → recalculer pour reconstruire l'altitude en utilisant les données satellite (lorsqu'elles sont disponibles).

Sous le résumé, le panneau fournit des graphiques :

- Altitude — un profil d'altitude de l'itinéraire.
- Pente — un graphique de pente montrant les changements de gradient le long de la trace.
- Vitesse — un graphique de vitesse le long de la trace.

Vous pouvez activer ou désactiver les options suivantes :

- Afficher les points de trace — affiche les points de trace sur la carte.
- Afficher les points de passage — affiche les points de passage sur la carte.

Pour des détails supplémentaires sur la trace, ouvrez les sections d'analyse :

- Type de route — divise la trace en segments par classification de route.
- Surface — affiche les types de surface le long de l'itinéraire basés sur les données OSM.
- Régularité — affiche la régularité des segments basée sur les étiquettes OSM.

![OsmAnd Web Panneau Aperçu](@site/static/img/web/overview_panel.png) 

### Panneau Trace {#track-panel}

Le panneau Trace affiche la liste des points d'itinéraire utilisés pour construire la trace. Utilisez-le pour examiner et modifier la structure de l'itinéraire : glissez les points pour les réorganiser, supprimez des points à l'aide de l'icône de suppression, ou utilisez Effacer les points pour supprimer tous les points et recommencer.

![OsmAnd Web Panneau Trace](@site/static/img/web/track_panel_new.png)

### Panneau Points {#points-panel}

Le panneau Points est utilisé pour afficher et gérer les points de passage pour la trace sélectionnée. Les points de passage peuvent être ajoutés depuis le menu contextuel de la carte — clic droit sur la carte et choisissez l'option pour **Ajouter un point de passage**, puis remplissez les détails du point de passage (tels que le nom, l'icône et la couleur) et enregistrez-le.

L'édition des points de passage utilise la même interface que [l'édition des favoris](../web/web-favorites.md#edit-favorites). Vous pouvez modifier les propriétés des points de passage telles que le nom, l'adresse, la description, l'icône, la couleur et la forme à l'aide du panneau d'édition unifié. L'apparence sélectionnée est prévisualisée à la fois dans le panneau d'édition et directement sur la carte.

Dans la liste des Points de passage, vous pouvez contrôler si les points de passage sont affichés sur la carte et supprimer des points de passage individuels si nécessaire. Pour supprimer tous les points de passage de la trace en une seule fois, utilisez *Effacer tous les points de passage*.

![OsmAnd Web Panneau Points de passage](@site/static/img/web/points_panel_new.png)


## Articles connexes {#related-articles}

- [Planifier un itinéraire](../plan-route/create-route.md)
- [Guides de voyage](../plan-route/travel-guides.md)
- [Navigation](../web/web-navigation.md)