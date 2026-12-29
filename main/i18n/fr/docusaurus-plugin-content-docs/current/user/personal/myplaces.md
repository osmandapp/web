---
source-hash: d133c22a33fd4d63a08daa811ecf1bf62fb966db490fca41322c51c064862c8f
sidebar_position: 6
title:  Mes lieux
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


## Aperçu {#overview}

**Mes lieux** est le hub central de l'application OsmAnd pour gérer et personnaliser toutes les données personnelles. Vous pouvez utiliser cette section pour organiser les [points favoris](#favorites) marqués comme importants ou fréquemment visités. L'onglet [Traces](#tracks) vous permet de visualiser, importer, enregistrer et créer des fichiers GPX pour vous aider à conserver un historique détaillé de vos itinéraires et voyages. Vous pouvez également gérer vos [Modifications OpenStreetMap](#openstreetmap-edits), ce qui facilite la contribution aux améliorations et mises à jour de la carte. Sur Android, l'onglet [Médias](#media) rassemble toutes vos photos, vidéos et notes audio en un seul endroit, y compris les médias enregistrés sur la carte et les fichiers joints aux favoris. Sur iOS, Mes lieux donne également accès aux [Guides de voyage](#travel-guides) mis en signet, vous permettant d'organiser et d'ouvrir rapidement le contenu de voyage enregistré.

## Menu Mes lieux {#my-places-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Aller à : *<Translate android="true" ids="shared_string_menu,shared_string_my_places"/>*  

![Mes lieux Android](@site/static/img/personal/my_places_android_new.png) ![Menu Mes lieux Android](@site/static/img/personal/my_places_menu_android_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Aller à : *<Translate ios="true" ids="shared_string_menu,shared_string_my_places"/>*  

![Mes lieux iOS](@site/static/img/personal/my_places_ios_2.png)  ![Menu Mes lieux iOS](@site/static/img/personal/my_places_menu_ios.webp)

</TabItem>

</Tabs>

Mes lieux est organisé par catégories. Sélectionnez un onglet pour gérer les données correspondantes.

**Note :** Toutes les données stockées dans le menu *Mes lieux* peuvent être déplacées en utilisant un format spécial `.osf` via les applications de votre appareil. Ce processus simplifie la sauvegarde et le transfert de données entre les appareils et vous permet de les partager avec d'autres utilisateurs d'OsmAnd. 

### Favoris {#favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Allez à : *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Menu Favoris Android](@site/static/img/personal/favorites_menu_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Allez à : *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Menu Favoris iOS](@site/static/img/personal/favorites_menu_tab_ios.webp)

</TabItem>

</Tabs>

**Les favoris** vous permettent de marquer des lieux importants ou fréquemment visités. Ces points favoris sont organisés en dossiers et peuvent être personnalisés avec différentes couleurs, formes et icônes. Vous pouvez naviguer rapidement vers n'importe quel lieu favori via le menu **Mes lieux** sans avoir à le rechercher à plusieurs reprises.

Pour des instructions complètes, consultez l'article [Favoris](../personal/favorites.md).

### Traces {#tracks}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Allez à : *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_files"/>*

![Mes lieux avec les traces sur Android](@site/static/img/personal/tracks/view_all_tracks_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Allez à : *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_tracks"/>*

![Mes lieux avec les traces sur iOS](@site/static/img/personal/tracks/my_places_tracks_menu_ios.webp)

</TabItem>

</Tabs>

**Les traces** offrent des outils puissants pour enregistrer, créer et gérer des itinéraires dans OsmAnd. Elles peuvent être utilisées pour la [navigation](../navigation/setup/gpx-navigation.md), l'[enregistrement de trajets](../plugins/trip-recording.md) ou l'[intégration](../personal/tracks/manage-tracks.md#import) de fichiers GPX externes.

Pour un guide complet, consultez l'article [Gérer les traces](../personal/tracks/manage-tracks.md).

### Modifications OpenStreetMap {#openstreetmap-edits}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Allez à : *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Partager](@site/static/img/plugins/osm-editing/my_places_osm.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Allez à : *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Partager](@site/static/img/plugins/osm-editing/my_places_osm_ios.webp)

</TabItem>

</Tabs>

La fonctionnalité **Modifications OpenStreetMap** d'OsmAnd vous permet de contribuer à la communauté cartographique mondiale en ajoutant, modifiant ou commentant des données cartographiques.

Consultez le [plugin d'édition OSM](../plugins/osm-editing.md) pour des instructions étape par étape.

### Médias {#media}

<InfoAndroidOnly />

Allez à : *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_media"/>*

![Onglet Médias de Mes lieux](@site/static/img/personal/my_places_media_android.webp)

L'onglet **Médias** affiche toutes les photos, vidéos et notes audio d'OsmAnd : les notes enregistrées sur la carte avec le [plugin Médias](../plugins/audio-video-notes.md), les fichiers joints aux [favoris](../personal/favorites.md#media) et les médias joints aux points de cheminement des traces affichées sur la carte.

**Tri et affichage.** Utilisez les puces au-dessus de la liste pour modifier l'affichage des médias :

- **Tri** — <Translate android="true" ids="gallery_sort_nearest"/>, <Translate android="true" ids="gallery_sort_last_modified"/>, <Translate android="true" ids="gallery_sort_name_a_z"/>, <Translate android="true" ids="gallery_sort_name_z_a"/>, <Translate android="true" ids="gallery_sort_newest_first"/>, <Translate android="true" ids="gallery_sort_oldest_first"/>, <Translate android="true" ids="gallery_sort_size_large_small"/>, <Translate android="true" ids="gallery_sort_size_small_large"/>, <Translate android="true" ids="gallery_sort_duration_long_short"/>, <Translate android="true" ids="gallery_sort_duration_short_long"/>.
- **<Translate android="true" ids="shared_string_grid"/>** — Bascule entre la vue en liste et la vue en grille.
- **<Translate android="true" ids="shared_string_group"/>** — Regroupe les médias par type : <Translate android="true" ids="shared_string_photo"/>, <Translate android="true" ids="shared_string_video"/> et <Translate android="true" ids="shared_string_audio"/>.

Chaque élément de la liste affiche un aperçu, le nom du fichier ainsi que la date, la taille et la durée. L'ordre de ces informations suit le tri sélectionné. La durée n'est affichée que pour l'audio et la vidéo. Si le média est joint à un favori ou à une trace, son nom est affiché sur la troisième ligne. Sous la liste, un résumé indique le nombre de photos, de vidéos et de notes audio ainsi que leur taille totale.

**Menu de l'élément.** Appuyez sur **⋮** à côté d'un média pour ouvrir son menu :

- **<Translate android="true" ids="shared_string_view"/>** — Ouvre le média dans une visionneuse plein écran. La lecture audio commence.
- **<Translate android="true" ids="shared_string_show_on_map"/>** — Centre la carte sur l'emplacement du média. Disponible uniquement pour les médias avec des coordonnées.
- **<Translate android="true" ids="shared_string_details"/>** — Ouvre les [détails](#media) du média.
- **<Translate android="true" ids="shared_string_rename"/>** — Change le nom du fichier. Pour les médias capturés dans OsmAnd, le nouveau nom est ajouté avant la partie générée, de sorte que le fichier conserve sa date, son heure et son emplacement, par exemple `Beach Photo_2026-10-06_13-19-50_0jfaIJpQ--.jpg`. Voir le [modèle de nommage des fichiers](../personal/favorites.md#media).
- **<Translate android="true" ids="attach_to_favorite"/>** — Ouvre la liste des favoris auxquels joindre le média.
- **<Translate android="true" ids="shared_string_share"/>** — Ouvre le menu de partage du système avec le fichier.
- **<Translate android="true" ids="shared_string_delete"/>** — Supprime définitivement le fichier de l'appareil et le retire de tous les favoris auxquels il est joint.

**Détails.** L'écran <Translate android="true" ids="shared_string_details"/> affiche un aperçu du média et les sections suivantes :

- **<Translate android="true" ids="shared_string_file"/>** — Nom, format, date et heure de création, taille, résolution (photos et vidéos), durée (audio et vidéo) et emplacement au format de coordonnées sélectionné. Appuyez sur l'icône d'emplacement pour ouvrir le lieu sur la carte.
- **<Translate android="true" ids="shared_string_attached_to"/>** — Favoris auxquels le média est joint. Appuyez sur **⋮** à côté d'un favori et sélectionnez *<Translate android="true" ids="shared_string_detach"/>* pour retirer le média de ce favori, ou *<Translate android="true" ids="shared_string_show"/>* pour ouvrir le menu contextuel du favori.

Pour plus d'informations, visitez la page du [plugin Médias](../plugins/audio-video-notes.md).

### Guides de voyage (iOS) {#travel-guides}

Allez à : *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_travel_guides"/>*

![Guides de voyage iOS](@site/static/img/plan-route/travel_guides_ios.webp)

La section **Voyage** contient les guides de voyage et articles mis en signet enregistrés pour un accès hors ligne. Vous pouvez rapidement ouvrir, organiser et gérer votre contenu de voyage enregistré depuis Mes lieux. La section Voyage n'est affichée que lorsqu'au moins deux guides de voyage ont été mis en signet.

Pour des informations détaillées, consultez l'article [Guides de voyage](../plan-route/travel-guides.md).

## Articles Connexes {#related-articles}

- [Gérer les traces](../personal/tracks/manage-tracks.md#import--export-track)
- [Favoris](../personal/favorites.md)
- [Modification OpenStreetMap](../plugins/osm-editing.md)
- [Médias](../plugins/audio-video-notes.md)
- [Guides de voyage](../plan-route/travel-guides.md)
- [Historique de recherche](../search/search-history.md#export-and-share)
- [Schémas de palette de couleurs](../personal/color-palette-schemes.md)