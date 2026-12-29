---
source-hash: 7cb20b27542cf8325a4ae1b3e67f747b555de3b32ae25fb9b353bd02150d9280
sidebar_position: 8
title:  Points sur la carte
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';


## Aperçu {#overview}

La carte peut afficher des points tels que les [Favoris](#favorites), les [Points d'intérêt](#points-of-interest-pois), les [Marqueurs](#markers), [Wikipédia](#-wikipedia), les [Résultats de recherche](#search-results-poi), les [Notes média](#-media-points-android) et les [Modifications OSM](#-osm-edit-points).


## Favoris {#favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Allez à : *<Translate android="true" ids="shared_string_menu,configure_map,shared_string_favorites"/>*

![Couche des favoris Android](@site/static/img/map/favorites_layer.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Allez à : *<Translate ios="true" ids="shared_string_menu,configure_map,shared_string_favorites"/>*

![Couche des favoris iOS](@site/static/img/map/favorites_layer_ios.png)  

</TabItem>

</Tabs>

Les [Favoris](../personal/favorites.md) sont des points spéciaux marqués par les utilisateurs. Par défaut, ils apparaissent comme des étoiles jaunes sur la carte, bien qu'ils puissent être personnalisés avec n'importe quelle couleur, forme et icône. Ils deviennent visibles sur la carte à partir du niveau de zoom 6.

:::info
Dans la version Android d'OsmAnd, vous pouvez afficher uniquement certains groupes de favoris sur la carte et pendant la recherche. Allez dans *Menu → Mes lieux → Favoris*, appuyez sur &#8942; et choisissez *Afficher sur la carte* ou non.
:::


## Noms des favoris et des POI {#favorite-and-poi-names}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Allez à : *<Translate android="true" ids="shared_string_menu,configure_map,layer_amenity_label"/>*

![Couche des étiquettes de favoris](@site/static/img/map/favorite_labels_layer.png)  

</TabItem>

<TabItem value="ios" label="iOS">

Allez à : *<Translate ios="true" ids="shared_string_menu,configure_map,layer_amenity_label"/>*

![Couche des étiquettes de favoris](@site/static/img/map/favorite_labels_layer.png)  

</TabItem>

</Tabs>

Par défaut, les favoris et les points d'intérêt (POI) sont affichés sans nom, afin de ne pas encombrer la carte avec du texte. Vous pouvez activer les noms dans le menu Configurer la carte.  


## Points d'intérêt (POI) {#points-of-interest-pois}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,configure_map,layer_poi"/>*

![Superposition des POI Android](@site/static/img/map/poi_overlay_android.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Allez à : *<Translate ios="true" ids="shared_string_menu,configure_map,poi_overlay"/>*

![Superposition des POI iOS](@site/static/img/map/poi_overlay_ios.png)  

</TabItem>

</Tabs>

Les [Points d'intérêt (POI)](https://wiki.openstreetmap.org/wiki/Points_of_interest) sont des lieux spécifiques marqués par un symbole sur la carte. Ils indiquent des lieux et des objets intéressants ou utiles et font partie des [Cartes vectorielles](../map/vector-maps.md).  

Les POI les plus remarquables sont affichés automatiquement sur la carte. Cependant, vous pouvez sélectionner un type spécifique de POI (par ex. *Restaurants*) et tous seront mis en évidence sur la carte par un **cercle orange** (à partir du niveau de zoom 9).  

Des informations détaillées sur un point d'intérêt peuvent être trouvées dans le [menu contextuel](../map/map-context-menu.md) qui apparaît lorsque vous [appuyez](../map/map-context-menu.md#select-an-object-single-tap) sur le point.  


### Types de POI {#poi-types}

![Sélection d'un seul POI](@site/static/img/map/single_selection_android.png) ![Sélection de plusieurs POI](@site/static/img/map/multiple_selection_android.png)

Vous pouvez sélectionner un ou plusieurs types de POI OsmAnd standard, ou créer votre propre [filtre de POI](../search/search-poi.md) et le sélectionner pour afficher les POI sur la carte.

**Android**. Appuyez sur le bouton en bas à gauche pour basculer entre la sélection d'un ou de plusieurs points d'intérêt.

**iOS**. Appuyez sur une catégorie pour l'afficher sur la carte. Vous pouvez sélectionner plusieurs catégories, et elles sont déplacées vers le groupe *<Translate ios="true" ids="shared_string_visible_on_map"/>* en haut de la liste. Appuyez à nouveau sur une catégorie sélectionnée pour la masquer, ou appuyez sur *<Translate ios="true" ids="shared_string_clear_all"/>* pour toutes les masquer. Pour trouver un type de POI, saisissez son nom dans le champ de recherche.


### POI du style de carte {#map-style-poi}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,configure_map,map_widget_map_rendering,shared_string_hide"/>*

![POI sur le style de carte](@site/static/img/map/poi_layer.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Allez à : *<Translate ios="true" ids="shared_string_menu,configure_map,configure_map,rendering_category_hide"/>*

![POI sur le style topo](@site/static/img/map/poi_layer_topo_style.png)  

</TabItem>

</Tabs>

À chaque type de POI dans OsmAnd est assigné une icône et une couleur spécifiques. Le [niveau de zoom](../map/vector-maps.md#details) et le design des POI peuvent être différents dans certains [styles de carte](../map/map-styles.md).  

Dans le [style de carte](../map/map-styles.md) OsmAnd, les lieux de culte (églises, mosquées, synagogues, temples et autres) sont affichés de manière sélective. Aux niveaux de zoom inférieurs, seuls les plus remarquables sont affichés, et les autres apparaissent au fur et à mesure que vous zoomez. Avec le paramètre [*<Translate android="true" ids="rendering_attr_moreDetailed_name"/>*](../map/vector-maps.md#details) activé, tous les lieux de culte apparaissent à un niveau de zoom inférieur. En [mode nuit](../map/vector-maps.md#map-mode), leurs icônes sont affichées sans cercle de fond, comme en mode jour.

[En savoir plus](../map/vector-maps.md#hide).


## Marqueurs {#markers}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,map_markers_item"/>*

![Marqueurs de carte Android](@site/static/img/map/map_markers_android.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Allez à : *<Translate ios="true" ids="shared_string_menu,map_markers"/>*

![Marqueurs de carte iOS](@site/static/img/map/map_markers_ios.png)  

</TabItem>

</Tabs>

Les [marqueurs de carte](../personal/markers.md) sont des points temporaires marqués sur la carte sous forme de drapeaux. Leur apparence peut être personnalisée à l'aide de **flèches** (Flèches sur la carte) et d'une **indication de distance** (Lignes de direction).  

Vous pouvez en savoir plus sur l'apparence des marqueurs dans cet [article](../personal/markers#appearance-on-the-map).


## Points de cheminement de la trace {#track-waypoints}

![Trace sur la carte](@site/static/img/map/track_point_on_map.png)

Les points de trace (points de cheminement) font partie des fichiers de trace (GPX). Ces points sont affichés automatiquement si la trace est sur la carte. Ils apparaissent et peuvent être configurés de manière similaire aux [Favoris](#favorites) - icône, noms, couleur, forme. Pour savoir comment créer et ajouter un point de cheminement, lisez l'[article](../map/tracks/track-context-menu.md#add-waypoint-to-a-track).  

[En savoir plus](../map/tracks/index.md) sur les traces sur la carte.


## Résultats de recherche (POI) {#search-results-poi}

![Recherche de POI](@site/static/img/map/poi_search.png) ![Résultat de la recherche de POI](@site/static/img/map/poi_search_result.png)

Les résultats de la recherche peuvent être affichés sur la carte sous la forme d'une couche spéciale de POI. Pendant la recherche, appuyez sur une ligne spéciale (**<Translate android="true" ids="shared_string_show_on_map"/>**) pour afficher les POI sur la carte.  

Pour désactiver les POI, appuyez sur le **X** dans le coin supérieur droit.  

En savoir plus sur la [recherche](../search/index.md).


## * Imagerie au niveau de la rue {#-street-level-imagery}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,configure_map,street_level_imagery"/>*

![Filtre Mapillary](@site/static/img/map/mapillary_filter.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Allez à : *<Translate ios="true" ids="shared_string_menu,configure_map,street_level_imagery"/>*

![Vue de rue Mapillary](@site/static/img/map/mapillary_street-view.png)

</TabItem>

</Tabs>

L'[imagerie au niveau de la rue (Mapillary)](../plugins/mapillary.md) est affichée sous forme de points verts sur la carte. Des photos de la vue de la rue sont attachées à ces points. Vous pouvez créer un [filtre](../plugins/mapillary.md#data-filtering) et sélectionner les photos que vous souhaitez afficher sur la carte. Pour ouvrir une photo de vue de rue, appuyez sur le point vert.  

Nécessite le [plugin Mapillary](../plugins/mapillary.md).

Sur Android, l'imagerie au niveau de la rue de [Panoramax](../plugins/panoramax.md) est affichée sous forme de lignes violettes et de points photo. Vous pouvez [filtrer](../plugins/panoramax.md#data-filtering) les photos par contributeur, date ou type. Pour ouvrir une photo, appuyez sur un point photo.

Allez à : *<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/>*

Nécessite le [plugin Panoramax](../plugins/panoramax.md).


## * Point de stationnement {#-parking-point}

![Stationnement limité](@site/static/img/map/context_menu_limited_parking.png) ![Stationnement illimité](@site/static/img/map/context_menu_unlimited_parking.png)

Un [point de stationnement](../plugins/parking.md) est un point marqué par les utilisateurs sur la carte pour stocker des informations sur l'emplacement exact du véhicule. Il peut être divisé en zones de stationnement illimitées et limitées.  

Nécessite le [plugin Position de stationnement](../plugins/parking.md).


## * Wikipédia {#-wikipedia}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*

![Wikipédia sur la carte](@site/static/img/map/map-wikipedia-on-map.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Allez à : *<Translate ios="true" ids="shared_string_menu,configure_map,download_wikipedia_maps"/>*

![Langue de Wikipédia - iOS](@site/static/img/map/map-wikipedia-language-ios.png)

</TabItem>

</Tabs>

OsmAnd a des points d'intérêt spéciaux marqués d'un logo "W" et liés à des articles Wikipédia. Ces points peuvent être affichés comme n'importe quel autre type de POI, via la recherche ou en allant dans <Translate android="true" ids="configure_map"/> → <Translate android="true" ids="layer_poi"/>. Cependant, il existe un moyen spécial de filtrer les articles Wikipédia par **langues disponibles**.  

[En savoir plus](../plugins/wikipedia.md) sur la façon de télécharger et d'utiliser la fonctionnalité Wikipédia dans OsmAnd.


## * Points média (Android) {#-media-points-android}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,configure_map,shared_string_media"/>*

![POI AV](@site/static/img/map/av_poi.png)

</TabItem>

</Tabs>

Les points média sont des notes audio, vidéo et photo créées par les utilisateurs et affichées sur la carte.  

Nécessite le [plugin Médias](../plugins/audio-video-notes.md).


## * Points de modification OSM {#-osm-edit-points}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,configure_map,layer_osm_edits"/>*

![POI de modification OSM](@site/static/img/map/osm_edit_poi.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Allez à : *<Translate ios="true" ids="shared_string_menu,configure_map,configure_map,osm_edits_title"/>*

![POI de modification OSM](@site/static/img/map/osm_edit_poi.png)

</TabItem>

</Tabs>

Les points de modification OSM sont des POI créés par les utilisateurs pour être ajoutés au [projet OpenStreetMap](https://www.openstreetmap.org/).  

Nécessite le [plugin de modification OSM](../plugins/osm-editing.md).


## * Notes OSM {#-osm-notes}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,configure_map,layer_osm_bugs"/>*

![Notes OSM](@site/static/img/map/osm_note.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Allez à : *<Translate ios="true" ids="shared_string_menu,configure_map,configure_map,osm_notes_online_layer"/>*

![Notes OSM](@site/static/img/map/osm_note.png)

</TabItem>

</Tabs>

Les notes OSM sont des POI créés par les utilisateurs pour signaler des problèmes avec les données cartographiques dans [OpenStreetMap](https://www.openstreetmap.org/). Les nouvelles notes (pas encore téléchargées sur OpenStreetMap) sont marquées en vert avec un **+**, les notes fermées sont marquées en vert avec un « V », et les notes ouvertes sont marquées en rouge. Vous pouvez personnaliser le niveau de zoom pour l'affichage des notes et choisir d'afficher ou de masquer les notes fermées.  

Nécessite le [plugin de modification OSM](../plugins/osm-editing.md).


## Points le long de l'itinéraire {#points-along-the-route}

Les points de cheminement, les POI, les points favoris et les notes audio/vidéo font tous référence au concept de sauvegarde d'emplacements et d'itinéraires au format [GPX (GPS Exchange Format)](https://en.wikipedia.org/wiki/GPS_Exchange_Format). Vous pouvez utiliser [les mêmes balises](../map/tracks/track-context-menu.md#display-custom-gpx-tags) pour les décrire et les modifier.  

Les [points de cheminement](#track-waypoints) sont des points individuels sur une carte ou un itinéraire. Ils peuvent être utilisés pour marquer certains endroits qui peuvent être importants pour la navigation ou l'enregistrement de vos voyages. Par exemple, vous pouvez créer un point de cheminement sur la carte pour indiquer une intersection importante ou un changement de direction.  

Les [points d'intérêt (POI)](#points-of-interest-pois) sont des lieux d'un intérêt particulier pour les utilisateurs. Il peut s'agir de points de repère, de restaurants, d'hôtels, de stations-service et d'autres lieux d'intérêt que vous pourriez vouloir noter ou visiter.  

Les [points favoris](#favorites) sont des lieux que les utilisateurs trouvent particulièrement importants ou intéressants et qu'ils enregistrent dans leur liste de lieux favoris. Les lieux peuvent inclure n'importe quel emplacement que vous pourriez vouloir retrouver et auquel vous pourriez vouloir retourner plus tard.

Les [notes média](#-media-points-android). Au format GPX, vous pouvez enregistrer des enregistrements audio et vidéo en tant que points de cheminement. Cela vous permet d'associer des fichiers multimédias à des emplacements spécifiques sur la carte ou l'itinéraire.  

Tous ces types de points peuvent être enregistrés au format GPX pour vous fournir des informations de localisation et vous aider dans la navigation et la planification d'itinéraires. Ils servent à des fins différentes, mais l'idée générale est de stocker et de transmettre des informations géographiques afin que vous puissiez les utiliser dans leurs tâches de navigation.


## Articles connexes {#related-articles}

- [Menu Configurer la carte](../map/configure-map-menu.md)
- [Cartes vectorielles (Styles de carte)](./vector-maps.md)
- [Cartes raster (En ligne / Hors ligne)](./raster-maps.md)