---
source-hash: 5f0c40dafc071f723cf3e409a25e2160e91c3a7a655a401e44f1a51a32852653
sidebar_position: 7
title:  Favoris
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


## Aperçu {#overview}

**Favoris** est une fonctionnalité d'OsmAnd qui vous permet de créer des marque-pages (notes) sur la carte. Ces points favoris sont affichés par défaut sous forme d'étoiles jaunes, mais vous pouvez les personnaliser entièrement avec différentes couleurs, formes et icônes. Les favoris sont regroupés dans une couche de carte dédiée, qui devient visible à partir du *6ème niveau de zoom*.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Introduction aux favoris Android](@site/static/img/personal/favorites_intro_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Introduction aux favoris iOS](@site/static/img/personal/favorites_intro_ios.png)

</TabItem>

</Tabs>


## Point de favori {#favorite-point}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Couche des favoris Android](@site/static/img/map/favorites_layer.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Couche des favoris iOS](@site/static/img/map/favorites_layer_ios.png)

</TabItem>

</Tabs>

Les favoris font partie d'une couche de carte spéciale, et vous pouvez les [afficher ou les masquer](../map/point-layers-on-map.md#favorites) ainsi que leurs [noms](../map/point-layers-on-map.md#favorite-and-poi-names) sur la carte. Appuyer sur un point favori ouvre le [menu contextuel](../map/map-context-menu.md#favorites--track-points-from-the-group), vous permettant de voir les détails et de [modifier ou supprimer](../map/map-context-menu.md#add--edit-favorite) le point.


### Créer {#create}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ajouter une description au favori Android](@site/static/img/personal/favorite_add_descr_android.png)  ![Groupe de favori Android](@site/static/img/personal/favorite_group_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Ajouter une description au favori iOS](@site/static/img/personal/favorite_add_descr_ios.png)  ![Groupe de favori iOS](@site/static/img/personal/favorite_group_ios.png)

</TabItem>

</Tabs>

Pour ajouter un point favori :

1. Sélectionnez un [POI](../map/point-layers-on-map.md#points-of-interest-pois) ou une structure sur la carte.  
    Appui court pour un POI ou appui long pour un point général de la carte.
2. Sélectionnez [Ajouter (☆)](../map/map-context-menu.md#add--edit-favorite) dans le menu contextuel de la carte.

Lors de l'ajout d'un point à partir des données OSM, les informations pertinentes du POI sont automatiquement incluses. Vous pouvez également créer un favori en effectuant un [appui long](../map/map-context-menu.md#select-any-point-long-tap) sur n'importe quel emplacement de la carte.

***Champs pour un point favori :***

- **Nom** — Un nom unique au sein du groupe (*Requis*).
- **Adresse** et **Description** (*Optionnel*).
- **Groupe** — Sélectionnez un [groupe de favoris](#manage-favorites) existant ou créez-en un nouveau. Sur Android, vous pouvez également sélectionner un sous-dossier dans un groupe ou créer un nouveau. Les dossiers imbriqués sont affichés avec leur chemin complet (par exemple, *Voyage* / *Italie* / *Rome*).
- **Personnalisation visuelle** — L'icône, la couleur et la forme peuvent soit correspondre à l'[apparence par défaut du groupe](#change-group-appearance), soit être personnalisées individuellement.
- **Média** (*Android uniquement*) — Joignez des photos, des vidéos, des enregistrements audio ou des images depuis votre Galerie ou vos Fichiers.

**NOTE :** Si la couche Favoris est désactivée dans [Configurer la carte](../map/configure-map-menu), l'ajout d'un nouveau point favori active automatiquement la couche pour rendre le favori nouvellement ajouté visible sur la carte.


### Modifier / Remplacer / Supprimer {#edit--replace--delete}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Modifier un favori Android](@site/static/img/personal/favorite_edit_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Modifier un favori iOS](@site/static/img/personal/favorite_edit_ios.png)

</TabItem>

</Tabs>

Pour modifier un point favori :

1. [Appuyez](../map/map-context-menu.md#select-an-object-single-tap) sur le favori sur la carte ou allez dans [Mes favoris](#manage-favorites).
2. Choisissez **Modifier le favori** dans le [*menu contextuel de la carte*](../map/map-context-menu.md#add--edit-favorite).

***Options disponibles :***

- **Modifier les détails** — Nom, icône, groupe, adresse, description et médias joints.
- **Remplacer l'emplacement** — Remplacez un autre point par celui-ci. Utile pour mettre à jour un point spécifique (par ex. *Ma voiture garée*) ou en créer un nouveau.
- **Supprimer** — Supprimez le favori en utilisant l'option de suppression, accessible via le menu Modifier ou via le bouton de suppression sur Android.


### Icônes de favoris {#favorite-icons}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Aller à : *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>* → *Choisir un favori* → *<Translate android="true" ids="favourites_context_menu_edit,select_icon_profile_dialog_title"/>*

![Mes lieux favoris Android](@site/static/img/personal/favorite_icon_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Aller à : *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>* → *Choisir un favori* → *<Translate ios="true" ids="ctx_mnu_edit_fav,select_icon_profile_dialog_title"/>*

![Mes lieux iOS](@site/static/img/personal/favorite_icon_3_ios.png)

</TabItem>

</Tabs>

L'écran **Sélectionner une icône** regroupe les icônes par [catégorie](../search/search-poi.md#categories-and-their-filters). Une rangée de puces de catégories en haut vous permet d'accéder directement à la section d'une catégorie dans la liste ci-dessous. Appuyez sur l'icône de loupe pour trouver une icône par nom ou par mot-clé.

- *Dernières utilisées* — Les icônes récemment sélectionnées apparaissent dans leur propre section pour être facilement réutilisées.
- *Spéciales* — Un ensemble d'icônes à usage général (étoile, drapeau, marqueur, cœur, appareil photo, et autres) qui ne sont pas liées à une catégorie spécifique.


### Favoris spéciaux (Personnel) {#special-favorites-personal}

Le *dossier Personnel* contient des points spéciaux comme **<Translate android="true" ids="favorite_home_category"/>** et **<Translate android="true" ids="work_button"/>**, souvent utilisés pour la [navigation](../navigation/setup/route-navigation.md#select-start-point). Ce dossier n'a pas de *menu à trois points*, et ses paramètres ne peuvent pas être modifiés.


### Médias (Android uniquement) {#media}

![Médias](@site/static/img/personal/media_actions.webp) ![Médias](@site/static/img/personal/media_menu.webp)

La section Médias vous permet de joindre des photos, des vidéos, des enregistrements audio et des images à un point favori. Les médias peuvent être ajoutés lors de la création d'un favori ou ultérieurement depuis l'écran Modifier le favori, ou directement depuis le menu contextuel du favori. Pour joindre des médias, appuyez sur le bouton *+* sur l'écran Modifier le favori ou sur *Ajouter* dans le menu contextuel et choisissez l'une des options disponibles :
- **Prendre une photo** — Capturez une nouvelle photo avec l'appareil photo de l'appareil.
- **Prendre une note vidéo** — Enregistrez une nouvelle vidéo.
- **Prendre une note audio** — Enregistrez une note audio. Si OsmAnd n'a pas l'autorisation d'enregistrer de l'audio, votre appareil vous demande de l'autoriser.
- **Choisir dans la Galerie** — Sélectionnez une image existante sur votre appareil.
- **Choisir dans les Fichiers** — Sélectionnez une image dans le système de fichiers.

Une fois le média joint, il apparaît dans la carte Médias du menu contextuel du favori. Si aucun média n'est joint, la carte affiche *Aucun média* et un bouton *Ajouter*. La même carte Médias est également disponible pour les [Points de cheminement](../map/tracks/track-context-menu.md#points--waypoints).

Les notes audio, vidéo et photo créées avec le [plugin Médias](../plugins/audio-video-notes.md) sont également enregistrées comme favoris avec des médias joints. Tous les médias joints aux favoris sont également disponibles dans l'[onglet Médias](../personal/myplaces.md#media) de Mes lieux.

La carte Médias affiche les aperçus des éléments joints. Les éléments affichés suivent l'ordre de tri sélectionné. Appuyez sur *Afficher tout* pour ouvrir la galerie complète. La galerie affiche tous les médias joints au favori sélectionné.

Appuyez sur n'importe quel élément pour l'ouvrir en vue plein écran. Les photos et vidéos peuvent être visualisées directement, tandis que les enregistrements audio incluent des commandes de lecture.

La galerie comprend les options suivantes :
- **Tri** — Appuyez sur la barre de tri en haut pour choisir l'ordre : Le plus proche, Dernière modification, Nom A - Z, Nom Z - A, Date la plus récente en premier, Date la plus ancienne en premier, Durée la plus longue en premier ou Durée la plus courte en premier.
- **Résumé** — Sous les éléments, la galerie affiche le nombre de photos, de vidéos et de notes audio ainsi que leur taille totale.
- **Bouton +** — Ajouter un nouveau média.
- **Modifier** (icône crayon) — Entrer en mode sélection. Vous pouvez également appuyer longuement sur n'importe quel élément.

En mode sélection, appuyez sur les éléments pour les sélectionner ou utilisez Sélectionner tout. Le menu à trois points propose :
- **Exporter** — Exporter les fichiers médias sélectionnés.
- **Supprimer** — Supprimer les médias sélectionnés du favori. Les médias stockés par OsmAnd et non joints à un autre élément sont également supprimés de l'appareil.

Les médias capturés dans OsmAnd sont nommés selon le modèle `Type_YYYY-MM-DD_HH-mm-ss_location.ext`, par exemple `Photo_2026-10-01_09-36-45_0hZTCM5Q--.jpg`. Le nom contient le type de média, la date et l'heure de création, ainsi que l'emplacement où le média a été capturé, encodé sous forme de [lien court OSM](https://wiki.openstreetmap.org/wiki/Shortlink).

## Gérer les favoris {#manage-favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Aller à : *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Mes lieux favoris Android](@site/static/img/personal/my_places_android_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

Aller à : *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>*

![Mes lieux iOS](@site/static/img/personal/my_places_ios_new.png)

</TabItem>

</Tabs>

La section **Favoris** vous permet de :

- [Rechercher](#order--sorting--search) des favoris ou des groupes spécifiques. Sur iOS, les groupes de favoris (dossiers) sont organisés en trois sections : **Épinglés**, **Visibles** et **Masqués**. Les sections vides ne sont pas affichées.
- [Opérations en masse](#bulk-edit--delete) — Partager, déplacer ou supprimer plusieurs favoris à la fois.

### Ordre / Tri / Recherche {#order--sorting--search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Favoris Android](@site/static/img/personal/favorites_points_sorting.webp) ![Favoris Android](@site/static/img/personal/favorites_folders_sorting.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Favoris iOS](@site/static/img/personal/favorites_points_sorting_ios.webp) ![Favoris iOS](@site/static/img/personal/favorites_folders_sorting.webp)
</TabItem>

</Tabs>

- **Tri** — Les dossiers et points favoris peuvent être triés en utilisant les options de tri disponibles dans le menu de la liste. Pour les points favoris, les options suivantes sont disponibles : *Nom A – Z*, *Nom Z – A*, *Dernière modification*, *Le plus proche de l'emplacement actuel*, *Le plus proche du centre de la carte*, *Date la plus récente en premier* et *Date la plus ancienne en premier*. Pour les dossiers de favoris, les options suivantes sont disponibles : *Nom A – Z*, *Nom Z – A*, *Dernière modification*, *Date la plus récente en premier* et *Date la plus ancienne en premier*. Par défaut, les éléments sont triés par Nom A – Z. Les dossiers épinglés sont toujours affichés en haut de la liste. Ils sont visuellement séparés du reste des dossiers par un séparateur. 
- **Recherche** — Vous pouvez utiliser la [recherche globale](../search/search-all.md) pour trouver des favoris par nom. Pour rechercher uniquement dans la liste des Favoris dans l'onglet Mes lieux, appuyez sur l'icône *Rechercher* (loupe).


### Modification / Suppression en masse {#bulk-edit--delete}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Actions sur les favoris Android](@site/static/img/personal/favorites_group_actions.png) ![Action de suppression de favoris Android](@site/static/img/personal/favorites_actions.png)

Pour gérer plusieurs favoris ou dossiers, entrez en *Mode de sélection*. Vous pouvez ouvrir le mode de sélection de deux façons :
- Appuyez sur le *menu à trois points* dans le coin supérieur droit et choisissez *Sélectionner*.
- Faites un appui long sur un point favori ou un dossier.

Lorsque le mode de sélection est activé, des cases à cocher apparaissent à côté des éléments de la liste. Sélectionnez les favoris ou dossiers requis en appuyant sur les cases à cocher. Pour sélectionner tous les éléments de la liste, appuyez sur l'icône Sélectionner tout dans le coin supérieur droit.

Les actions disponibles dépendent du type d'élément sélectionné. Lorsque des dossiers sont sélectionnés, les actions suivantes sont disponibles :
- **Partager** — Exporter les dossiers sélectionnés sous forme de fichier GPX de favoris.
- **Supprimer** — Supprimer les dossiers sélectionnés.

Lorsque des points favoris sont sélectionnés, les actions suivantes sont disponibles :
- **Déplacer** — Déplacer les favoris sélectionnés vers un autre dossier.
- **Ajouter aux marqueurs de carte** — Ajouter les points sélectionnés à la liste des marqueurs de carte.
- **Ajouter à une trace** — Ajouter les points sélectionnés à une trace.
- **Ajouter à la navigation** — Démarrer la navigation vers le point sélectionné.
- **Supprimer** — Supprimer les favoris sélectionnés.

</TabItem>

<TabItem value="ios" label="iOS">

![Actions sur les favoris iOS](@site/static/img/personal/favorites_actions_folders.webp) ![Actions sur les favoris iOS](@site/static/img/personal/favorites_actions_points.webp)

Pour gérer plusieurs points favoris ou dossiers, entrez en *Mode de sélection* en appuyant sur le *menu à trois points* dans le coin supérieur droit et en choisissant *Sélectionner*. Lorsque le mode de sélection est activé, des cases à cocher apparaissent à côté des éléments de la liste. Sélectionnez les points favoris ou dossiers requis en appuyant sur les cases à cocher. Pour sélectionner tous les éléments de la liste, appuyez sur l'icône Sélectionner tout dans le coin supérieur droit.

Les actions disponibles pour les points favoris sélectionnés sont les suivantes :

- **Partager** — Exporter les points sélectionnés sous forme de fichier Favorites.gpx.
- **Déplacer** — Déplacer les points favoris sélectionnés vers un autre dossier.
- **Changer l'apparence** — Modifiez la couleur, l'icône et la forme des points favoris sélectionnés. Sélectionnez *<Translate ios="true" ids="shared_string_unchanged"/>* pour conserver le style individuel de chaque point.
- **Ajouter aux marqueurs de carte** — Ajouter les points sélectionnés à la liste des marqueurs de carte.
- **Ajouter à une trace** — Ajouter les points sélectionnés à une trace.
- **Ajouter à la navigation** — Ajouter les points sélectionnés à la navigation.
- **Supprimer** — Supprimer les points favoris sélectionnés.

Pour les dossiers sélectionnés, les mêmes actions sont disponibles, avec les options supplémentaires suivantes :

- **Afficher sur la carte** / **Masquer sur la carte** — Afficher ou masquer les points favoris des dossiers sélectionnés sur la carte.
- **Épingler** / **Désépingler le dossier** — Épingler ou désépingler les dossiers sélectionnés.

</TabItem>

</Tabs>


### Actions sur les groupes de favoris {#favorite-group-actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Fonctions du dossier de favoris Android](@site/static/img/personal/favorites_folder_functions.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Actions sur les favoris iOS](@site/static/img/personal/favorite_add_new_group_2_ios.webp)

</TabItem>

</Tabs>

Sur Android, utilisez le ***menu à trois points*** à côté de chaque dossier pour gérer les groupes de favoris. Sur iOS, utilisez l'***appui long*** sur le dossier pour gérer les groupes de favoris : 

- **<Translate android="true" ids="shared_string_show_on_map"/>** / **Masquer sur la carte** — Activez ou désactivez cette option pour afficher ou masquer les points favoris du dossier sur la carte.
- **<Translate android="true" ids="pin_folder"/>** — Épinglez le dossier sélectionné pour le garder en haut de la liste des favoris pour un accès plus rapide.
- **<Translate android="true" ids="shared_string_rename"/>** — Utilisez cette option pour changer le nom du dossier sélectionné.
- [<Translate android="true" ids="change_default_appearance"/>](#change-group-appearance) — Personnalisez l'apparence des points favoris du dossier sur la carte en modifiant leurs icônes, couleurs ou étiquettes.
- **<Translate android="true" ids="shared_string_share"/>** — Partagez les points favoris du dossier en les exportant sous forme de fichier *Favorites.gpx*, ce qui facilite le transfert ou la sauvegarde de vos données.
- **<Translate android="true" ids="shared_string_move"/>** — Déplacez le dossier sélectionné, y compris tous les points favoris et les sous-dossiers imbriqués, vers un autre dossier. Le dossier actuel et ses sous-dossiers ne peuvent pas être sélectionnés comme destination.
- **<Translate android="true" ids="shared_string_add_to_map_markers"/>** / **Retirer des marqueurs de carte** — Ajoutez tous les points favoris du dossier à la *liste des marqueurs de carte* ou retirez-les selon vos besoins pour une référence facile.
- **<Translate android="true" ids="add_to_a_track"/>** — Ajoutez tous les points favoris du dossier sélectionné à une trace. Cela ouvre l'écran de sélection de trace où vous pouvez choisir ou créer une trace.
- **<Translate android="true" ids="add_to_navigation"/>** — Ajoutez tous les points favoris du dossier sélectionné, y compris ceux des sous-dossiers, à la navigation.
- **<Translate android="true" ids="shared_string_delete"/>** — Supprimez définitivement le dossier de favoris sélectionné et tous les points qu'il contient.

### Modifier l'apparence du groupe {#change-group-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Aller à : *Menu à trois points → Modifier l'apparence par défaut*

![Fonctions du dossier de favoris Android](@site/static/img/personal/favorite_change_appearance_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

Aller à : *Appui long sur le dossier → Apparence par défaut*

![Actions sur les favoris iOS](@site/static/img/personal/favorite_add_new_group_3_ios.webp)

</TabItem>

</Tabs>

L'option **Modifier l'apparence du groupe** vous permet de définir un style par défaut pour tous les favoris d'un dossier. Vous pouvez ajuster les paramètres suivants :

- **Icône** — Choisissez une icône parmi les catégories disponibles.
- **Couleur** — Sélectionnez une couleur unie pour mettre en évidence les favoris.
- **Forme** — Choisissez une forme de marqueur (cercle, carré, octogone).

Si les favoris d'un dossier ont déjà des icônes, couleurs ou formes différentes, l'*État original* est affiché. Cela signifie que chaque favori conserve son style actuel sauf si vous en sélectionnez un nouveau. Lors de la sauvegarde, vous serez également invité à choisir comment appliquer les modifications :

- **Appliquer uniquement aux nouveaux points** — Les favoris existants restent inchangés ; les nouveaux favoris hériteront de l'apparence par défaut.
- **<Translate android="true" ids="apply_to_existing"/>** (*Android uniquement*) — Mettez à jour uniquement les favoris déjà présents dans le dossier.
- **Appliquer à tous les points** — Appliquez le nouveau style aux favoris existants et futurs.

Sur iOS, pour mettre à jour uniquement les favoris déjà présents dans le dossier, appuyez sur *<Translate ios="true" ids="apply_to_existing"/>* en bas de l'écran *<Translate ios="true" ids="default_appearance"/>*. Les modifications sont appliquées immédiatement.

Cette flexibilité vous permet de standardiser l'apparence d'un dossier ou de conserver des personnalisations uniques tout en définissant des valeurs par défaut pour les nouveaux points.


## Exporter / Importer {#export--import}

OsmAnd propose plusieurs méthodes pour [sauvegarder](./import-export.md) et [restaurer](./import-export.md#import) les favoris :

- **Emplacements de sauvegarde** — Stockage local, [OsmAnd Cloud](../personal/osmand-cloud.md) (uniquement avec un [abonnement OsmAnd Pro ou OsmAnd Start](../purchases/index.md)), ou applications de messagerie instantanée.

- **Format de fichier** — Les favoris sont enregistrés sous forme de fichiers `.gpx` (favorites.gpx). Utilisez le format `.osf` pour sauvegarder les favoris avec leurs médias joints. L'importation de la sauvegarde restaure à la fois les points favoris et leurs médias associés.


### Sauvegarde gratuite sur le cloud {#free-cloud-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Aller à : *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Fonctions du dossier de favoris Android](@site/static/img/personal/favorites_free_backup_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Aller à : *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>*

![Actions sur les favoris iOS](@site/static/img/personal/favorites_free_backup_2_ios.webp)

</TabItem>

</Tabs>

La [Sauvegarde gratuite des favoris](../personal/osmand-cloud.md#osmand-start) est un plan d'achat spécial qui vous permet de sauvegarder vos points favoris (emplacements) pour les versions **Android, iOS**, ou **Web** de l'application OsmAnd et de les restaurer depuis OsmAnd Cloud. Ce plan est disponible pour les utilisateurs de [OsmAnd Free ou Maps+](../purchases/index.md).  

*La sauvegarde gratuite des favoris* offre ces avantages :

- **Aucun paiement n'est requis**. Utilisez la fonction de sauvegarde sans acheter d'abonnements payants.
- **Sauvegarder les points favoris**. Sauvegardez régulièrement vos points favoris dans OsmAnd pour éviter de les perdre en cas de panne de votre appareil ou de suppression de l'application.
- **Transférer les points favoris**. Importez vos points favoris sur un nouvel appareil avec la fonction *Sauvegarde gratuite des favoris* si vous utilisez OsmAnd sur plusieurs appareils.  


### Comment créer une sauvegarde {#how-to-create-a-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Aller à : *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favourites"/>*

![Fonctions du dossier de favoris Android](@site/static/img/personal/favorites_free_backup_purch_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Aller à : *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_favorites"/>*

![Actions sur les favoris iOS](@site/static/img/personal/favorites_free_backup_purch_ios.png)

</TabItem>

</Tabs>

Vous avez besoin d'un compte OsmAnd Cloud pour utiliser la fonction *Sauvegarde gratuite des favoris*. Si vous avez un compte *OsmAnd Pro* ou un compte actif *OsmAnd Cloud*, vous ne verrez pas la bannière promotionnelle.  

- *Bannière de sauvegarde gratuite des favoris*. Appuyez sur cette bannière pour démarrer le processus de sauvegarde.
- *Terminez l'étape d'inscription* si vous n'avez pas de compte OsmAnd Cloud en suivant les instructions du [guide d'inscription](../personal/osmand-cloud.md#login).
- *Accédez au menu Achats OsmAnd* (*Menu → Paramètres → Achats*).
- *[Forfait OsmAnd Start](../personal/osmand-cloud.md#osmand-start)*. Sélectionnez cette option pour accéder à la fonction de sauvegarde gratuite des favoris.
- *Créez une sauvegarde* de vos favoris.


### Groupe de favoris {#favorite-group}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Fonctions du dossier de favoris Android](@site/static/img/personal/favorites_folder_functions_2_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Actions sur les favoris iOS](@site/static/img/personal/favorites_actions_1_ios.webp) 
</TabItem>

</Tabs>

- Pour partager plusieurs dossiers de favoris, consultez la section [Modification / Suppression en masse](#bulk-edit--delete).
- Pour partager un seul dossier de favoris, consultez la section [Actions sur les groupes de favoris](#favorite-group-actions). Sur Android, si le dossier contient des médias joints, une feuille de partage apparaît. Vous pouvez choisir :
    - *Points uniquement* — Partagez les points favoris du dossier sous forme de fichier GPX.
    - *Points et médias* — Partagez les points favoris et les médias joints sous forme d'archive OSF.


### Sauvegarde automatique des favoris {#automatic-favorites-backup}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Aller à : *Android → data → net.osmand → files → backup*

![Exportation de la sauvegarde des favoris Android](@site/static/img/personal/favorites_backup_export_andr.png)  ![Sauvegarde automatique des favoris Android](@site/static/img/personal/favorites_autobackup_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Aller à : *Fichiers → Sur mon iPhone → OsmAnd Maps → favourites_backup*

![Sauvegarde automatique des favoris iOS](@site/static/img/personal/favorites_autobackup.png)  

</TabItem>

</Tabs>

OsmAnd crée automatiquement un **fichier de sauvegarde** chaque fois que les favoris sont modifiés, en conservant jusqu'à 10 fichiers de sauvegarde au total, avec au maximum 2 nouvelles sauvegardes par jour.

- **Android** : Les sauvegardes sont stockées dans *Android → data → net.osmand → files → backup*. Utilisez un gestionnaire de fichiers tiers pour y accéder.

- **iOS** : Les fichiers se trouvent dans *Fichiers → Sur mon iPhone → OsmAnd Maps → favourites_backup*.

**Exportation manuelle de la sauvegarde**  

- Aller à *<Translate android="true" ids="shared_string_menu,shared_string_settings,export_to_file,shared_string_resources,favorites_backup"/>*.
- Exportez le fichier `.osf` vers un stockage local, des services cloud, ou partagez-le directement.

:::caution
Dans les dernières versions d'***Android***, l'accès aux répertoires système est limité. Cependant, après avoir extrait le fichier de favoris de l'archive, il reste possible de le transférer vers des messageries ou des services cloud, etc.  
:::


### Favoris dans un fichier GPX {#favorites-in-gpx-file}

Toutes les informations sur un favori sont stockées et décrites à l'aide de balises. Lors de la création d'un point favori, vous pouvez écrire votre propre [description](#favorite-point) ou utiliser les informations des données du [point d'intérêt (POI)](../map/point-layers-on-map.md#points-of-interest-pois) OSM à partir duquel votre point a été créé. Les points favoris, les POI et les points de cheminement utilisent les mêmes **balises** pour stocker les informations et sont enregistrés au **format de fichier GPX**.  

Si le [plugin Édition OSM](../plugins/osm-editing.md) est activé, un favori créé à partir d'un objet OpenStreetMap stocke également un lien vers cet objet dans la balise `osm_url`, par exemple `https://www.openstreetmap.org/node/7235345886`. Le lien est conservé dans les fichiers de favoris exportés et partagés ainsi que dans les sauvegardes.

Les favoris peuvent également contenir des références aux médias joints à l'aide d'éléments GPX `<link>` standard. 


```xml
<gpx version="1.1" creator="OsmAnd" xmlns="http://www.topografix.com/GPX/1/1" xmlns:osmand="https://osmand.net" xmlns:test="https://test.net" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">
    <wpt lat="37.5460870" lon="-77.4532843">
        <time>2023-06-07T12:31:35Z</time>
        <name>Test</name>
        <type>SOTM</type>
        <extensions>
            <osmand:address>Floyd Avenue (The Fan) 907, Richmond</osmand:address>
            <osmand:icon>place_town</osmand:icon>
            <osmand:background>circle</osmand:background>
            <osmand:color>#ff4e4eff</osmand:color>
            <osmand:osm_url>https://www.openstreetmap.org/node/7235345886</osmand:osm_url>
            <test:country>United States</test:country>
            <test:state>Virginia</test:state>
            <test:telephone>(804) 828-0100</test:telephone>
            <test:postcode>23284</test:postcode>
            <test:start_date>Thursday, June 8, 2023</test:start_date>
        </extensions>
    </wpt>
</gpx>
```  


## Articles connexes {#related-articles}

- [Gérer les traces](../personal/tracks/manage-tracks.md#import--export-track)
- [Historique de recherche](../search/search-history.md#export-and-share)
- [Schémas de palette de couleurs](../personal/color-palette-schemes.md)