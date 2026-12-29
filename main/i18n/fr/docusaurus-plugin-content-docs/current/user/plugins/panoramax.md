---
source-hash: 0777f7978057e45db06348c7727c8588a1deffed11152e596787dc4b192770c9
sidebar_position: 13.5
title:  Panoramax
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

<InfoAndroidOnly />

## Aperçu {#overview}

Le plugin Panoramax affiche l'imagerie au niveau de la rue de [Panoramax](https://panoramax.xyz/) sous forme de couche sur la carte OsmAnd. Panoramax est une plateforme fédérée où les contributeurs partagent des photos au niveau de la rue sous licence libre. La couche montre où des photos ont déjà été prises, ce qui vous permet d'avoir un aperçu d'un lieu avant de vous y rendre ou de prévoir où de nouvelles images doivent encore être enregistrées.

Une connexion Internet est requise pour afficher la couche et les photos.

Les photos liées à un POI dans OpenStreetMap avec la balise [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax) sont affichées dans la section [Photos en ligne](../map/popular_places.md#online-photos) du menu contextuel du POI, même lorsque le plugin Panoramax est désactivé.


## Paramètres de configuration requis {#required-setup-parameters}

Pour afficher l'imagerie au niveau de la rue de Panoramax sur la carte OsmAnd :

1. Activez le [plugin Panoramax](../plugins/index.md#enable--disable) dans la section *Plugins* du *Menu principal*.
2. Activez la [couche Panoramax](#enable-layer) pour le profil requis dans le menu *Configurer la carte*.


## Couche de la carte {#map-layer}

![Couche Panoramax sur la carte Android](@site/static/img/plugins/panoramax/panoramax_map_layer_andr.webp)

La couche Panoramax apparaît sur la carte lorsque vous zoomez au niveau de la rue :

- **Lignes violettes** — les séquences, c'est-à-dire les itinéraires le long desquels une série de photos a été prise.
- **Points** — les photos individuelles. Ils apparaissent sur les lignes lorsque vous zoomez davantage.

Appuyez sur un point pour ouvrir la photo dans la [visionneuse de photos Panoramax](#photo-viewer). Si un point photo chevauche un autre objet sur la carte, sélectionnez *<Translate android="true" ids="panoramax_image"/>* dans la liste des objets à cet emplacement.


### Activer la couche {#enable-layer}

![Couche Panoramax dans Configurer la carte Android](@site/static/img/plugins/panoramax/panoramax_configure_map_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/>*

Pour afficher la couche, activez la ligne **<Translate android="true" ids="panoramax"/>** dans la section *Afficher* du menu [Configurer la carte](../map/configure-map-menu.md). La couche est activée ou désactivée séparément pour chaque profil.

Appuyez sur le bouton à trois points (&#8285;) à côté de la ligne pour ouvrir les [paramètres de la couche](#data-filtering).


### Filtrage des données {#data-filtering}

![Filtres Panoramax Android](@site/static/img/plugins/panoramax/panoramax_filters_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/> → &#8285;*

Vous pouvez filtrer la couche pour n'afficher que les photos dont vous avez besoin :

- **<Translate android="true" ids="street_level_imagery"/>** — affiche ou masque la couche Panoramax sur la carte.
- **<Translate android="true" ids="mapillary_menu_title_username"/>** — affiche uniquement les photos prises par le contributeur sélectionné. Commencez à saisir un nom d'utilisateur et choisissez-le parmi les suggestions. Si aucun contributeur portant ce nom n'est trouvé, le message *<Translate android="true" ids="wrong_user_name"/>* apparaît.
- **<Translate android="true" ids="shared_string_date"/>** — affiche uniquement les photos prises pendant la période sélectionnée. Définissez les dates *<Translate android="true" ids="mapillary_menu_date_from"/>* et *<Translate android="true" ids="shared_string_to"/>*.
- **<Translate android="true" ids="mapillary_menu_title_pano"/>** — affiche uniquement les photos à 360°.
- **<Translate android="true" ids="mapillary_menu_title_tile_cache"/>** — appuyez sur **<Translate android="true" ids="shared_string_reload"/>** pour charger les données à jour de la couche. Les filtres sélectionnés sont conservés.

Appuyez sur **<Translate android="true" ids="shared_string_apply"/>** pour afficher les photos filtrées sur la carte, ou sur **<Translate android="true" ids="shared_string_reset"/>** pour effacer tous les filtres. Les filtres sont les mêmes pour tous les profils et sont conservés après le redémarrage de l'application.


## Visionneuse de photos {#photo-viewer}

![Visionneuse de photos Panoramax Android](@site/static/img/plugins/panoramax/panoramax_photo_viewer_andr.webp)

Lorsque vous appuyez sur un point photo sur la carte, la photo s'ouvre au-dessus de la carte. Dans la visionneuse de photos, vous pouvez :

- Passer à la photo précédente ou suivante de la séquence, ou lire la séquence.
- Voir l'auteur, la date à laquelle la photo a été prise et sa licence.
- Faire glisser une photo à 360° pour regarder autour de vous.

La photo sélectionnée est signalée sur la carte. Le marqueur indique où la photo a été prise, et son cône indique la direction de la vue. Lorsque vous passez d'une photo à l'autre ou que vous faites pivoter une photo à 360°, le marqueur suit la vue.

Pour ouvrir la photo sur le site web de Panoramax, appuyez sur le bouton à trois points (&#8285;) et sélectionnez **<Translate android="true" ids="open_panoramax"/>**.

**Note :** Sans connexion Internet, la visionneuse affiche le message *<Translate android="true" ids="panoramax_no_internet_desc"/>* Appuyez sur **<Translate android="true" ids="retry"/>** une fois la connexion rétablie.


## Action rapide {#quick-action}

L'[Action rapide](../widgets/quick-action.md) **Afficher / Masquer Panoramax** active ou désactive la couche Panoramax d'un seul appui. Vous la trouverez dans la catégorie *Configurer la carte* des actions rapides.


## Articles connexes {#related-articles}

- [Photos en ligne](../map/popular_places.md#online-photos)
- [Mapillary](./mapillary.md)
- [Configurer la carte](../map/configure-map-menu.md)
- [Action rapide](../widgets/quick-action.md)