---
source-hash: 96dacd903b1f3400d83cc24b2b897b0bca4791a7db35c266bdc4a3bec19ee1ee
sidebar_position: 2
title:  Cartes et ressources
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

Dans la section **Cartes et ressources**, vous pouvez gérer les cartes *en ligne* et *hors ligne*, ainsi que d'autres ressources utilisées dans OsmAnd. Par exemple, vous pouvez télécharger, supprimer, renommer, vider le cache, mettre à jour et vérifier la taille, et effectuer différentes actions.

OsmAnd fonctionne avec deux types de cartes : les [cartes vectorielles](../map/vector-maps.md) et les [cartes matricielles](../map/raster-maps.md). L'onglet [Local](#local-menu) stocke toutes les cartes et ressources. Les types de cartes disponibles peuvent être téléchargés depuis l'onglet [Téléchargements](#downloads-menu). Dans l'onglet [Mises à jour](#updates-menu), vous pouvez télécharger les cartes disponibles pour une mise à jour et utiliser les [mises à jour en direct](#live-updates). Vous pouvez également accéder à la fonctionnalité [Carte supplémentaire](#extra-maps) pour créer vos propres types de cartes.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Allez à : *<Translate android="true" ids="shared_string_menu,maps_and_resources"/>*

![Menu Cartes Android](@site/static/img/personal/maps/maps_overview_1_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Allez à : *<Translate ios="true" ids="shared_string_menu,res_mapsres"/>*

![Menu Cartes iOS](@site/static/img/personal/maps/maps_overview_ios.png)

</TabItem>

</Tabs>


## Types de cartes {#map-types}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Menu de téléchargement de carte Android](@site/static/img/personal/maps/map_type_1_andr.png) ![Cartes régionales Android](@site/static/img/personal/maps/map_type_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Menu de téléchargement de carte iOS](@site/static/img/personal/maps/map_type_1_ios.png) ![Cartes régionales Android](@site/static/img/personal/maps/map_type_2_ios_new.png)  

</TabItem>

</Tabs>

Le téléchargement de cartes dans l'application OsmAnd est une étape importante qui détermine la fonctionnalité et l'efficacité de la navigation.

### Contenu cartographique gratuit {#free-map-content}

- **Carte standard**. Fournit un aperçu de la zone basé sur la source [OpenStreetMap](https://www.openstreetmap.org/) et contient une carte, des itinéraires, des adresses, des POI et des informations sur les transports en commun. En appuyant dessus, un écran s'ouvre avec une liste des régions du pays sélectionné et des informations sur l'espace que ces cartes occuperont sur votre appareil.  
- **Routes seules**. Une alternative plus petite à la carte standard, axée sur les itinéraires et l'infrastructure routière. Elle contient le réseau routier avec les noms de rues, ainsi que des zones plus vastes telles que l'eau, les forêts et les parcs, tandis que des détails tels que les bâtiments et les points d'intérêt sont omis. En appuyant dessus, un écran s'ouvre avec une liste des régions du pays sélectionné et des informations sur l'espace que ces cartes occuperont sur votre appareil.
- **Carte générale du monde**. Les versions d'OsmAnd jusqu'à la 3.8 proposent de télécharger une carte du monde pour pouvoir la visualiser à l'échelle planétaire. Dans les versions plus récentes d'OsmAnd, une *mini-carte du monde* légère est intégrée à l'application. L'application vous permet de télécharger une carte générale du monde plus grande avec des informations plus détaillées. 

:::info mises à jour mensuelles des cartes
Veuillez noter que les mises à jour mensuelles des cartes sont considérées comme un autre téléchargement de carte et sont déduites du nombre de téléchargements de cartes gratuits disponibles.
:::

### Contenu cartographique payant {#paid-map-content}

- [Lignes de contour](../plugins/topography.md#contour-lines). Une carte contenant des lignes de contour d'altitude pour visualiser le relief.
- [Carte du relief (Ombrage et Pente)](../plugins/topography.md#hillshade-slope-and-altitude-layers). Les cartes avec ombrage ou pentes fournissent des informations supplémentaires sur le relief.
- [Carte du relief (3D)](../plugins/topography.md#3d-relief). Représentation tridimensionnelle du terrain pour une meilleure compréhension de votre environnement. Le [moteur de rendu de carte Version 2 (OpenGL)](../personal/global-settings.md#map-rendering-engine) doit être activé.
- [Profondeurs et contours nautiques](../plugins/nautical-charts.md). Cartes marines montrant les lignes de côte, les profondeurs, les aides à la navigation, les ports et les dangers pour une navigation et une voile en toute sécurité.
- [Wikipédia](../plugins/wikipedia.md). Carte vectorielle avec des articles [Wikipédia](https://wikipedia.org/) géolocalisés sur des points de repère ou des informations supplémentaires sur des lieux.
- [Wikivoyage](../plan-route/travel-guides.md). Fournit des cartes vectorielles avec des guides de voyage virtuels, offrant aux utilisateurs des informations, des recommandations et des conseils précieux.
- [Prévisions météo](../plugins/weather.md). Informations météorologiques sur une carte pour faciliter la planification d'itinéraires.

Sans abonnement actif, ces types de cartes affichent un bouton *Obtenir* au lieu de Télécharger. Appuyez sur *Obtenir* pour ouvrir l'écran d'abonnement et choisir un plan.


## Menu Téléchargements {#downloads-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Allez à : *<Translate android="true" ids="shared_string_menu,maps_and_resources,downloads"/>*

![Menu de téléchargement de carte général Android](@site/static/img/personal/maps/download_menu_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Allez à : *<Translate ios="true" ids="shared_string_menu,res_mapsres"/>*

![Menu de téléchargement de carte général iOS](@site/static/img/personal/maps/download_menu_ios.png)

</TabItem>

</Tabs>

L'onglet **Télécharger** vous permet de télécharger divers types de cartes depuis les serveurs OsmAnd, ce qui nécessite une connexion Internet active.

***Pour télécharger une carte :***

- **Ouvrez l'onglet Télécharger**, localisez la section requise et appuyez sur le dossier correspondant pour voir les cartes disponibles.

- Les **cartes disponibles** affichent des icônes de téléchargement, pour une seule carte ou pour [plusieurs cartes](#multiple-map-loading).

- Les **cartes téléchargées** affichent une icône verte avec un bouton de menu :  
    - *Android* : Menu à trois points.  
    - *iOS* : Icône Info (i).

- Les **cartes en cours de chargement** ont une icône qui le visualise. Pour annuler le téléchargement, appuyez sur l'icône. Pour voir la liste des cartes dans la file d'attente de téléchargement et annuler les téléchargements, appuyez sur la barre de téléchargement dans la zone d'information sur la mémoire de l'appareil des onglets Téléchargements et Mises à jour.

- **Dans la version gratuite**, les cartes non disponibles au téléchargement affichent une icône [OBTENIR](../purchases/index.md), menant à la page d'achat.

***L'onglet Téléchargements se compose de groupes de cartes :***

- **Infos mémoire appareil**. Visualisez la quantité d'espace occupé et libre sur votre appareil.
- **Bannière <Translate android="true" ids="free_version_title"/>** (*version gratuite uniquement*). Affiche votre région gratuite et le bouton *<Translate android="true" ids="get_unlimited_downloads"/>*. [En savoir plus](../troubleshooting/purchases_payments.md#what-maps-are-included-in-the-free-version).
- [Cartes supplémentaires](#extra-maps). Affiche les données cartographiques pour le [paquetage personnalisé](../plugins/custom.md).
- **Régions**. Liste par continent et région du monde : *Afrique, Antarctique, Asie, Australie et Océanie, Amérique centrale, Europe, Amérique du Nord, Russie et Amérique du Sud.*
- [Cartes du monde](#world-maps). Une liste de cartes du monde entier : *Correction d'altitude mondiale (Android uniquement)*, *Carte générale du monde*, *Carte météo mondiale*
- [Cartes marines](../plugins/nautical-charts.md) ([*fonctionnalité payante*](../purchases/index.md)). Cartes vectorielles avec des altitudes sous forme de points ou de lignes.
- [Guides de voyage (Wikivoyage)](../plan-route/travel-guides.md) ([*fonctionnalité payante*](../purchases/index.md)). Cartes vectorielles avec une collection d'articles au format HTML et des fichiers GPX supplémentaires.
- **Autres cartes**. Cartes qui ne peuvent pas être assignées à la hiérarchie de cartes actuelle car elles ne sont pas prises en charge ou seront disponibles dans les versions futures.
- [Instructions vocales](../navigation/guidance/voice-navigation.md) (*Android uniquement*). Paquets de voix pour les instructions de navigation vocale.
- [Polices de carte](../map/vector-maps.md#map-fonts-android) (*Android uniquement*). Fichiers de polices supplémentaires pour afficher du texte sur la carte.
- **Rechercher une ville ou une région**. Un outil de recherche rapide dans l'onglet des téléchargements pour trouver la ville ou la région souhaitée.

### Cartes du monde {#world-maps}

Dans le menu Télécharger les cartes, il y a une section **Cartes du monde** qui donne accès au téléchargement de diverses cartes du monde, complétant ainsi les fonctionnalités de l'application.  

- **<Translate android="true" ids="index_item_world_altitude_correction"/>** (*Android uniquement*). Ce fichier contient des corrections d'altitude utilisées pour améliorer la précision de l'altitude sur les appareils qui ne fournissent pas l'altitude au-dessus du niveau moyen de la mer (MSL), y compris lorsque l'API Android est utilisée comme [source de localisation](../personal/global-settings.md#location-source) au lieu de Google Play Services.
- **<Translate android="true" ids="index_item_world_basemap"/>**. Fournit un aperçu étendu de la surface de la Terre, utile pour la planification d'itinéraires à long terme et l'exploration occasionnelle.
- **Carte météo mondiale**. Permet de télécharger une carte avec des informations météorologiques.


### Cartes supplémentaires {#extra-maps}

OsmAnd prend en charge le transfert de paramètres et de données spécifiques au profil, y compris les fichiers de rendu, les polices, les itinéraires, les cartes et les plugins personnalisés. Créez un dossier de cartes personnalisé à l'aide d'un fichier de plugin `.osf` (un format `.zip` compressé).

Pour importer un fichier :

1. Localisez le fichier `.osf` dans le stockage de votre appareil, une messagerie ou un e-mail.
2. Appuyez pour l'ouvrir avec OsmAnd.
3. Le plugin apparaîtra dans la section **Liste des plugins**, où il pourra être activé.
4. Un dossier correspondant apparaîtra alors dans la section **Cartes supplémentaires** de l'onglet [Téléchargements](#downloads-menu).

Pour en savoir plus, consultez l'article [**Paquetage personnalisé**](../plugins/custom).


### Chargement de plusieurs cartes {#multiple-map-loading}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Menu de téléchargement de carte général Android](@site/static/img/personal/maps/multiple_maps_andr.png) ![Menu de désélection Android](@site/static/img/personal/maps/multiple_maps_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Menu de téléchargement de carte général iOS](@site/static/img/personal/maps/multiple_maps_ios.png) ![Menu de désélection iOS](@site/static/img/personal/maps/multiple_maps_2_ios.png)

</TabItem>

</Tabs>

Pour les pays composés de **plusieurs cartes régionales**, vous pouvez utiliser le chargement en masse de plusieurs cartes. Les cartes disponibles pour ce type de téléchargement sont affichées avec des icônes de double flèche de téléchargement et une étiquette avec le nombre de régions à l'intérieur (par exemple, Lignes de contour / Toutes les régions : 10). Vous pouvez choisir le nombre de cartes à télécharger. Le chargement en masse prend en charge plusieurs types de cartes, y compris Standard, Lignes de contour, Wikipédia et Relief. Si une région se trouve entièrement à l'intérieur d'une autre région du même pays, par exemple une capitale au sein de sa région environnante, sa carte n'est pas incluse dans le téléchargement en masse ni dans le nombre de régions, car la carte de la région plus grande contient déjà ses données. Vous pouvez télécharger cette carte séparément depuis la page du pays.

Lorsque l'élément de pays groupé est ouvert, une feuille inférieure s'affiche avec la liste complète des cartes pour ce pays, permettant de sélectionner des cartes individuelles ou de toutes les télécharger en une fois.


## Menu Local {#local-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,maps_and_resources,download_tab_local"/>*

![Onglet Local Android 1](@site/static/img/settings/new_map_and_resourses_andr_1.png) ![Onglet Local Android 2](@site/static/img/settings/new_map_and_resourses_andr_2.png)

L'onglet Local fournit un aperçu de l'utilisation du stockage pour toutes les données OsmAnd sur votre appareil. Les données sont divisées en trois sections codées par couleur pour plus de clarté, avec les éléments triés par taille du plus grand au plus petit. Chaque section n'affiche que les éléments avec des données téléchargées :

- ***Ressources*** (*bleu*).  
    Inclut les cartes ([Standard](../map/vector-maps.md), &nbsp;[Nautique](../plugins/nautical-charts.md), &nbsp;[Topographie](../plugins/topography.md), &nbsp;[Météo](../plugins/weather.md)), &nbsp;[Wikipedia](../plugins/wikipedia.md) et [Guides de voyage](../plan-route/travel-guides.md), &nbsp;[Mises à jour en direct](../personal/maps-resources.md#live-updates), &nbsp;**Routes uniquement**,  &nbsp;[Sources de cartes](../map/raster-maps.md), &nbsp;[Styles de rendu](../map/map-styles.md#default-map-styles), &nbsp;**Polices de carte, &nbsp;Instructions vocales (enregistrées et TTS), &nbsp;Cache**.  

- ***Mes lieux*** (*jaune*).  
    Inclut les [Favoris](../personal/favorites.md), &nbsp;[Traces](../personal/tracks/manage-tracks.md), &nbsp;[Notes OSM](../plugins/osm-editing.md#create--modify-osm-note), &nbsp;[Modifications OSM](../plugins/osm-editing.md#osm-editing-layer), &nbsp;[Notes A/V](../plugins/audio-video-notes.md), &nbsp;[Marqueurs de carte](../personal/markers.md), &nbsp;[Historique](../personal/global-settings.md#history), &nbsp;*Itinéraire*.  

- ***Paramètres*** (*vert*).  
    Inclut les [Profils](../personal/profiles.md), &nbsp;[Couleurs](../personal/color-palette-schemes.md) et **d'autres** configurations de l'application.

</TabItem>

<TabItem value="ios" label="iOS">  

Allez à : *<Translate ios="true" ids="shared_string_menu,res_mapsres,download_tab_local"/>*

![Menu de l'onglet Local iOS](@site/static/img/personal/maps/local_tab_ios.png)

L'onglet Local fournit un aperçu de l'utilisation du stockage pour les données de cartes et de ressources sur votre appareil. La barre de mémoire en haut affiche trois catégories :

- ***Vert***. Stockage total utilisé sur l'appareil.
- ***Orange***. Partie du stockage utilisé occupée par les téléchargements OsmAnd.
- ***Gris***. Stockage libre disponible sur l'appareil.

Sous la barre de mémoire, une liste de toutes les cartes et ressources OsmAnd téléchargées est affichée, y compris leur type et la taille du fichier. Les cartes en ligne ne sont pas comptées dans la barre de mémoire, car elles sont diffusées en continu et ne sont mises en cache que temporairement.

</TabItem>

</Tabs>


### Affichage des données {#viewing-data}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Aperçu de la catégorie locale Android 1](@site/static/img/personal/maps/local_category_options_1_andr.png) ![Options de la catégorie locale Android 2](@site/static/img/personal/maps/local_category_options_2_andr.png)


Appuyez sur n'importe quel élément de l'onglet **Local** pour ouvrir sa liste détaillée. En haut de cette liste, un panneau visuel affiche l'espace occupé par le type de données sélectionné par rapport au stockage total d'OsmAnd.

***Actions disponibles :***

- **Rechercher**. Trouver des données spécifiques par nom dans le dossier sélectionné.
- **Menu à trois points** :  
    ***Sélectionner***. Choisir plusieurs éléments pour des actions comme *Supprimer*, *Désactiver* ou *Activer*.  
    ***Importer***. Accéder au stockage de l'appareil pour importer des fichiers.
- **Option de tri**. Trier les éléments par nom, pays, date ou taille (la disponibilité dépend du type de données).  

Pour les cartes standard, certains éléments peuvent être regroupés par région. Dans ces cas, chaque entrée de carte affiche à la fois la sous-région et sa région parente. L'ordre de ces noms dépend de la méthode de tri sélectionnée : lors du tri par nom, la sous-région est affichée en premier, suivie de la région ; lors du tri par pays, la région est affichée en premier, suivie de la sous-région.

Chaque élément de la liste propose un *menu à trois points* avec des options :

- **Info**. Afficher des informations détaillées sur les *[actions](#actions)*.
- **Exporter**. Enregistrer les données dans un fichier via *Paramètres → Exporter vers un fichier*.

***Options supplémentaires pour les cartes :***

- **Désactiver**. Désactiver les cartes vectorielles sans les supprimer. Elles restent stockées mais ne sont pas utilisées pour la navigation, la recherche ou le calcul d'itinéraire. Réduit la charge sur l'appareil et accélère OsmAnd.
- **Mettre à jour**. Télécharger la dernière version de la carte.
- **Renommer**. Personnaliser le nom de la carte pour une meilleure identification.
- **Supprimer**. Supprimer la carte de votre appareil.
- **Modifier** (pour les cartes en ligne). Modifier la configuration de la carte en ligne.

</TabItem>

<TabItem value="ios" label="iOS">  

![Affichage des données](@site/static/img/personal/maps/viewing_data_ios.png)

Appuyez sur n'importe quel élément hors ligne dans l'onglet **Local** pour ouvrir ses données détaillées, comme suit :

- **Type**. Le type de l'élément de données comme **Carte standard**, **Wikipédia**, **Lignes de contour**, etc.
- **Taille**. La taille de l'élément en Mo.
- **Créé le**. La date à laquelle l'élément a été ajouté.

Pour les cartes en ligne, seuls le type et la taille des données mises en cache sont affichés.

</TabItem>

</Tabs>


### Actions {#actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu des éléments de la source de carte](@site/static/img/personal/maps/map_source_items_menu_andr.png)

Chaque élément de la liste [Source de carte](../map/raster-maps.md) fournit des paramètres pour gérer la carte matricielle en ligne stockée sur votre appareil. Ouvrez le *menu à trois points* pour accéder aux actions disponibles :

- **Info**. Affiche des détails généraux sur la source de carte sélectionnée, y compris le format et la date de la dernière mise à jour.  
- **Calculer la taille**. Estime le stockage occupé par les tuiles mises en cache de cette source de carte. Si le cache dépasse *50 Mo*, la taille peut être affichée comme *≥50 Mo* au lieu d'un nombre exact.
- **Vider toutes les tuiles**. Supprime toutes les tuiles mises en cache pour la source de carte sélectionnée, libérant de l'espace de stockage tout en gardant la source de carte disponible pour une utilisation future.  
- **Exporter**. Enregistre la configuration de la source de carte sélectionnée pour une sauvegarde ou un partage.  
- **Supprimer**. Supprime la source de carte sélectionnée. Cette action n'affecte pas les cartes hors ligne téléchargées mais vide le cache associé.

Lorsque vous consultez un élément de données local, vous voyez :

- **Type**. Le type de données de la liste **Local**.
- **Créé**. La date à laquelle l'élément a été ajouté.
- **Taille**. La taille de l'élément en Mo.

Les **Actions** disponibles dépendent du type de données et peuvent inclure **Désactiver**, **Mettre à jour**, **Renommer**, **Exporter** et **Supprimer**.

</TabItem>

<TabItem value="ios" label="iOS">  

![Actions iOS](@site/static/img/personal/maps/local_actions_ios.png)

Les **Actions** disponibles dépendent du type de données :

- Pour les **éléments hors ligne**, seule l'option **Supprimer** est disponible.
- Pour les **cartes en ligne**, les actions peuvent inclure **Vider le cache**, **Modifier** et **Supprimer**.

</TabItem>

</Tabs>


## Menu Mises à jour {#updates-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Allez à : *<Translate android="true" ids="shared_string_menu,maps_and_resources,download_tab_updates"/>*

![Menu Cartes Mettre à jour les cartes Android](@site/static/img/personal/maps/maps_update_andr.webp) ![Onglet Mettre à jour les cartes Android](@site/static/img/personal/maps/maps_update_tab_andr.webp)

L'onglet **Mises à jour** vous permet de rafraîchir les cartes et les ressources d'OsmAnd. Les cartes standard et les cartes de routes seules sont publiées une fois par mois, généralement entre le 2 et le 5 du mois, et incluent les données OpenStreetMap jusqu'au dernier jour du mois précédent (par exemple, la version d'octobre contient les données jusqu'au 30 septembre). D'autres données telles que Wikipédia, le relief ou les cartes marines peuvent suivre des calendriers de mise à jour différents et non réguliers. Les prévisions météorologiques ont leur propre cycle de mise à jour régulier. Pour plus de détails, consultez la section [Télécharger les prévisions](../plugins/weather.md#download-forecast). 

Si plusieurs cartes du même pays nécessitent une mise à jour, OsmAnd les regroupe en un seul élément dans la liste des Mises à jour. L'élément groupé affiche le nom du pays et le nombre de cartes incluses. Lorsque vous appuyez dessus, une feuille inférieure *Mettre à jour les cartes* s'ouvre, affichant toutes les cartes qui doivent être mises à jour. 

Utilisez le bouton *Tout mettre à jour* pour mettre à jour toutes les cartes simultanément, ou mettez à jour les cartes individuelles selon vos besoins. Pour les mises à jour horaires, vérifiez l'état de votre abonnement aux [Mises à jour en direct](#live-updates). Si cette option est activée, la section **Mises à jour en direct** apparaîtra en haut de l'onglet, sous l'indicateur de mémoire de l'appareil.

L'onglet **Mises à jour** peut également afficher un élément **<Translate android="true" ids="unsupported_maps"/>**. Il apparaît lorsque vous avez des cartes qui ne sont plus prises en charge et qui ont été remplacées par des régions plus petites. Appuyez sur Cartes non prises en charge pour consulter la liste, supprimer les cartes obsolètes et télécharger à la place les nouvelles versions de régions. Sur l'écran des cartes non prises en charge, vous pouvez voir toutes les cartes non prises en charge et utiliser Tout supprimer pour les supprimer en une seule fois (une invite de confirmation est affichée avant la suppression).

Vous pouvez également gérer les cartes directement depuis l'onglet Mises à jour en utilisant un geste d'appui long sur n'importe quelle carte listée. Cela ouvre un menu contextuel qui fournit plusieurs options :
- **Info** — afficher les détails sur la carte sélectionnée
- **Mettre à jour** — télécharger la dernière version disponible
- **Désactiver** — désactiver temporairement une carte sans supprimer ses données
- **Supprimer** — supprimer complètement les données de la carte de l'appareil

Lorsque une carte est désactivée, elle peut disparaître temporairement de l'onglet Local. Si une mise à jour devient disponible pour une carte désactivée, elle apparaîtra toujours dans la liste des Mises à jour et sera affichée avec une icône grise. Mettre à jour une telle carte la réactivera automatiquement.

</TabItem>

<TabItem value="ios" label="iOS">

Allez à : *<Translate ios="true" ids="shared_string_menu,res_mapsres,download_tab_updates"/>*

![Menu Cartes Mettre à jour les cartes iOS](@site/static/img/personal/maps/maps_update_ios_new.png) ![Prévisions météo Mettre à jour les cartes iOS](@site/static/img/personal/maps/maps_update_2_ios.png)

L'onglet **Mises à jour** vous permet de rafraîchir les cartes et les ressources d'OsmAnd. Les cartes standard et les cartes de routes seules sont publiées une fois par mois, généralement entre le 2 et le 5 du mois, et incluent les données OpenStreetMap jusqu'au dernier jour du mois précédent (par exemple, la version d'octobre contient les données jusqu'au 30 septembre). D'autres données telles que Wikipédia, le relief ou les cartes marines peuvent suivre des calendriers de mise à jour différents et non réguliers. 

Utilisez le bouton *Tout mettre à jour* pour mettre à jour toutes les cartes simultanément, ou mettez à jour les cartes individuelles selon vos besoins. Pour les mises à jour horaires, vérifiez l'état de votre abonnement aux [Mises à jour en direct](#live-updates). Si cette option est activée, la section **Mises à jour en direct** apparaîtra en haut de l'onglet, sous l'indicateur de mémoire de l'appareil.

L'onglet **Mises à jour** peut également afficher un élément **<Translate ios="true" ids="unsupported_maps"/>**. Il apparaît lorsque vous avez des cartes qui ne sont plus prises en charge et qui ont été remplacées par des régions plus petites. Appuyez sur Cartes non prises en charge pour examiner la liste, supprimer les cartes obsolètes et télécharger les nouvelles versions de régions à la place. Sur l'écran des cartes non prises en charge, vous pouvez visualiser toutes les cartes non prises en charge et utiliser Supprimer tout pour les supprimer en une fois (un invite de confirmation est affiché avant la suppression).

L'onglet **Mises à jour** comprend également une section Prévisions météo. Elle est conçue pour gérer vos prévisions hors ligne pour les pays sélectionnés :

- Si aucune prévision n'a encore été téléchargée, vous serez invité à sélectionner des pays. Les données de prévision sont disponibles jusqu'à 7 jours.
- Une fois qu'une prévision est téléchargée, l'écran ***Prévisions hors ligne*** affiche la liste des pays avec des informations sur l'état, y compris la dernière heure de mise à jour, la période de validité et la taille totale des données.
- En appuyant sur un pays, vous ouvrez des informations détaillées telles que la dernière heure de mise à jour, la prochaine mise à jour, la taille des données et la précision. Les options incluent ***Mettre à jour maintenant***, l'activation ou la désactivation de la ***Mise à jour automatique*** (Les prévisions météorologiques ont leur propre cycle de mise à jour régulier. Pour plus de détails, consultez la section [Télécharger les prévisions](../plugins/weather.md#download-forecast).), et ***Supprimer les prévisions***.


</TabItem>

</Tabs>

## Mises à jour en direct {#live-updates}

:::info Fonctionnalité Pro
Les mises à jour en direct sont une fonctionnalité payante [**OsmAnd Pro**](../purchases/index.md) <ProFeature />.
:::
<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Allez à : *<Translate android="true" ids="shared_string_menu,maps_and_resources,download_tab_updates,live_updates"/>*  

![Menu Cartes OsmAnd live Android](@site/static/img/personal/maps/maps_menu_osmand_live_android.png) ![Menu Cartes OsmAnd live modifier Android](@site/static/img/personal/maps/maps_menu_osmand_live_edit_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

Allez à : *<Translate ios="true" ids="shared_string_menu,res_mapsres,download_tab_updates,live_updates"/>*

![Menu Cartes OsmAnd live iOS](@site/static/img/personal/maps/maps_menu_live_updates_ios.png) ![Menu Cartes OsmAnd live modifier iOS](@site/static/img/personal/maps/maps_menu_live_updates_edit_ios.png)

</TabItem>

</Tabs>

Les **Mises à jour en direct** fournissent des mises à jour de carte incrémentielles et fréquentes via un [abonnement](../purchases/index.md) ou sont gratuites pour les [contributeurs OSM](#free-for-osm-mappers). Les mises à jour ont lieu toutes les 15 minutes sur les serveurs OsmAnd et sont téléchargeables toutes les heures, tous les jours ou toutes les semaines. Ces mises à jour consomment un minimum de stockage — environ 2 à 4 % de la taille totale de la carte par mois.

Les mises à jour en direct sont appliquées par-dessus la carte téléchargée et ne remplacent pas le fichier cartographique complet. Par conséquent, la date affichée pour une carte dans l'onglet Local ne reflète pas les mises à jour en direct et peut rester inchangée après leur application. Pour télécharger une version plus récente de la carte complète, utilisez Mettre à jour la carte ou Tout mettre à jour dans le [Menu Mises à jour](#updates-menu).

Fonctionnalités clés :

- **<Translate android="true" ids="shared_string_enabled"/> / <Translate android="true" ids="shared_string_disabled"/> Mises à jour en direct**. Gérez via un interrupteur dans les paramètres.
- Bouton **&#8230; &#124;** (*Android*) / Bouton **&#62;** (*iOS*). Ouvre les paramètres des *Mises à jour en direct*.
- **Interrupteur**(*Android*) / Bouton **&#43;** (*iOS*). Ajoute des cartes pour les *mises à jour en direct*.
- **<Translate android="true" ids="update_frequency"/>**. Sélectionnez la fréquence de mise à jour de la carte (horaire, quotidienne ou hebdomadaire).
- **<Translate android="true" ids="update_now"/>**. Démarre les *mises à jour en direct* pour la carte.
- **<Translate android="true" ids="updates_size"/>**(*Android*) / **<Translate ios="true" ids="osmand_live_updates_size"/>**(*iOS*). Taille des *mises à jour en direct*.
- **Bouton Corbeille**(*Android*). Supprime toutes les *mises à jour en direct* reçues pour la carte actuelle.
- **<Translate android="true" ids="only_download_over_wifi"/>**. Gère le téléchargement des *mises à jour en direct* via une connexion Wi-Fi.


### Horodatages des mises à jour {#update-timestamps}

- **Dernière mise à jour OSM.**  
    Indique les dernières modifications OpenStreetMap traitées.
- **Région mise à jour.**  
    Montre quand les mises à jour de la région spécifique ont été traitées pour la dernière fois.
- **Prochaine mise à jour.**  
    Affiche l'heure prévue pour la prochaine vérification de mise à jour.


### Limitations des mises à jour en direct {#limitations-of-live-updates}

Les changements d'adresse ne sont pris en charge que par les mises à jour mensuelles.
Les routes mises à jour manquent de détails d'altitude, ce qui affecte les graphiques de pente.
Les références d'itinéraire supprimées ou modifiées peuvent toujours apparaître de manière incorrecte.


### Gratuit pour les contributeurs OSM {#free-for-osm-mappers}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![OsmAnd live pour les contributeurs](@site/static/img/personal/maps/map_updates_mappers.png)

</TabItem>

<TabItem value="ios" label="iOS">

![OsmAnd live pour les contributeurs](@site/static/img/personal/maps/map_updates_mappers_ios.png)

</TabItem>

</Tabs>

Les contributeurs à [OpenStreetMap](https://openstreetmap.org/) ont droit à des téléchargements de cartes illimités et à des mises à jour en direct gratuites. Pour être éligible :
Activez le [plugin d'édition OpenStreetMap](../plugins/osm-editing.md).
[Connectez-vous](../plugins/osm-editing.md#settings) avec votre nom d'utilisateur OSM.
Maintenez au moins [**30 modifications**](https://github.com/osmandapp/OsmAnd/blob/master/OsmAnd/src/net/osmand/plus/plugins/osmedit/fragments/MappersFragment.java#L65) au cours des deux derniers mois.

## Articles connexes {#related-articles}

- [Profils (Paramètres)](./profiles.md)
- [Importer / Exporter](../personal/import-export.md)

### Problèmes courants et solutions {#common-issues-and-solutions}

- Navigation vocale. [(vérifier)](../troubleshooting/navigation.md#voice-navigation)
- Comment supprimer l'historique de recherche. [(vérifier)](../troubleshooting/general.md#how-to-delete-search-history)
- Pour un dépannage supplémentaire, visitez : [Cartes et données](../troubleshooting/maps-data.md)