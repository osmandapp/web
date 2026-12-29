---
source-hash: 18ab7cd88e1b301db254b1847eff3a240a537517c7ce80a1a3b0c3940f2efdf4
sidebar_position: 7
title:  Médias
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

Vos enregistrements audio et vidéo peuvent être utiles à l'avenir, comme des souvenirs des endroits où vous êtes allé. Ils sont disponibles dans le menu [Mes lieux](../personal/myplaces.md) et sont visibles lorsque le plugin Médias est activé.

Le plugin Médias étend les fonctionnalités d'OsmAnd en vous permettant de créer vos propres notes dans divers formats, tels que des photos, des vidéos ou de l'audio, et de les associer à leur emplacement géographique ou à votre position actuelle. Vous ne pouvez effectuer des enregistrements que lorsque le plugin est activé, en utilisant le [widget Notes audio/vidéo](../widgets/info-widgets.md#audiovideo-notes-widget) et/ou le [menu contextuel de la carte](../map/map-context-menu.md#-audiovideo-note). Les données reçues sont automatiquement sauvegardées dans l'[onglet Médias](../personal/myplaces.md#media) de Mes lieux, d'où elles peuvent être gérées et partagées facilement.

Toutes les notes audio et vidéo créées composent la couche Médias. Lorsqu'elle est activée sur la carte, elle modifie l'affichage des données enregistrées et offre davantage de paramètres pour gérer les enregistrements. Dans la couche Médias, les notes audio et vidéo sont placées comme des POI sur la carte, créant ainsi un récit utilisateur visible uniquement par le propriétaire de l'appareil.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Introduction aux notes audio/vidéo](@site/static/img/plugins/audio-video-notes/widgets_view.png)

</TabItem>

</Tabs>


## Paramètres de configuration requis {#required-setup-parameters}

Les notes audio/vidéo sont fournies avec le plugin Médias et nécessitent la configuration suivante :

1. Activez le [plugin Médias](../plugins/index.md#enable--disable) dans la section Plugins du *Menu principal*.
2. Ajoutez un [widget](../widgets/info-widgets.md#audiovideo-notes-widget) à l'écran de la carte pour une utilisation plus pratique.
3. Personnalisez les [paramètres d'enregistrement](#plugin-settings) pour chaque profil, si nécessaire.


## Paramètres du plugin {#plugin-settings}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

*<Translate android="true" ids="shared_string_menu,plugins_menu_group,shared_string_media,shared_string_settings"/>*

![Paramètres du plugin audio/vidéo Photo Android](@site/static/img/plugins/audio-video-notes/settings_av_plugin.webp)

</TabItem>

</Tabs>

Pour chaque profil, vous pouvez configurer les *options d'enregistrement audio et vidéo*.

| Paramètre | Description |
| --- | --- |
| **<Translate android="true" ids="camera_app"/>** | Vous pouvez choisir d'utiliser l'application système ou l'appareil photo OsmAnd pour prendre des <Translate android="true" ids="photo_notes"/>. |
| **<Translate android="true" ids="av_camera_pic_size"/>** | Définit la taille des photos à prendre. Les capacités de l'appareil photo de l'appareil déterminent le nombre d'options disponibles. Si aucune option n'est sélectionnée, l'application utilise la taille des paramètres système de l'appareil photo de l'appareil. |
| **<Translate android="true" ids="av_camera_focus"/>** | Établit la méthode de mise au point de l'appareil photo. Le nombre d'options disponibles est déterminé par les capacités de l'appareil photo de l'appareil. Fondamentalement, il existe trois options suivantes : *<Translate android="true" ids="av_camera_focus_auto"/>* ; *<Translate android="true" ids="av_camera_focus_continuous"/>* ; et *<Translate android="true" ids="av_camera_focus_infinity"/>*. L'**autofocus** est le plus populaire et établit le mode automatique pour l'appareil photo ; le mode **continu** permet à l'appareil photo de détecter les mouvements et de refaire la mise au point en conséquence ; et l'option **infini** fait en sorte que l'objectif se concentre sur une distance et maintient ainsi les objets nets, quelle que soit leur distance. |
| **<Translate android="true" ids="multimedia_photo_play_sound"/>** | Si cette option est activée, un son est produit lorsque l'appareil photo prend une photo. Veuillez noter que, comme l'exige la loi sur la protection de la vie privée, **dans certains pays, les appareils n'auront pas de commutateur pour désactiver le son de l'obturateur de l'appareil photo**. Si vous utilisez l'application système, le son doit être désactivé dans l'application de l'appareil photo. |
| **<Translate android="true" ids="av_audio_format"/>** | Offre un choix de formats pour un fichier audio. Le nombre d'options disponibles, et celle utilisée par défaut, est déterminé par les paramètres d'un appareil spécifique. |
| **<Translate android="true" ids="av_audio_bitrate"/>** | Cette option offre un choix de débits binaires pour un fichier audio à créer. Les options de débit binaire disponibles vont de 16 kbps à 128 kbps, ou l'option par défaut. Le paramètre par défaut est déterminé par les réglages du microphone « par défaut » de votre appareil. |
| **<Translate android="true" ids="multimedia_use_system_camera"/>** | Si cette option est activée, OsmAnd utilise l'application système pour enregistrer des vidéos dans <Translate android="true" ids="video_notes"/>. |
| **<Translate android="true" ids="av_video_quality"/>** | Ceci offre un choix d'options qui déterminent le format de l'image de sortie. La gamme d'options disponibles est déterminée par les paramètres d'un appareil spécifique. L'option par défaut est l'option *Qualité la plus élevée*. |
| **<Translate android="true" ids="multimedia_rec_split_title"/>** | Si cette option est activée, les anciens enregistrements vidéo seront automatiquement réécrits et remplacés par de nouveaux enregistrements vidéo si la taille de stockage atteint la limite. |
| **<Translate android="true" ids="rec_split_clip_length"/>** | Ceci détermine la limite de temps supérieure pour les clips vidéo enregistrés. Il existe des options allant de 1 minute à 30 minutes. |
| **<Translate android="true" ids="rec_split_storage_size"/>** | Ceci établit la taille de l'espace de stockage destiné aux vidéos enregistrées. Il existe des options allant de 1024 Mo à 62 Go. Une plage spécifique d'options, ainsi que l'option par défaut, est déterminée par les paramètres d'un appareil spécifique. Un message système vous rappellera que la taille de stockage atteint la limite établie. |
| **<Translate android="true" ids="shared_string_media"/>** | Ouvre l'[onglet Médias](../personal/myplaces.md#media) dans Mes lieux, le stockage central de toutes les notes photo, vidéo et audio de l'application. |
| **<Translate android="true" ids="reset_plugin_to_default"/>** | Vous pouvez établir les valeurs par défaut pour tous les paramètres du plugin Médias. |
| **<Translate android="true" ids="copy_from_other_profile"/>** | Ouvre une boîte de dialogue pour sélectionner un profil à partir duquel copier les paramètres du plugin Médias, et les établir pour le profil actuel. |


## Créer une note unique {#create-a-single-note}

Vous pouvez créer une note photo, vidéo et audio de l'une des manières suivantes :

- Avec le [Widget](../widgets/info-widgets.md#audiovideo-notes-widget). Si la note doit être liée à votre position géographique actuelle.
- Avec le [Menu contextuel](../map/map-context-menu.md#overview) d'un point sur la carte. Si la note doit être liée au point sélectionné sur la carte.


### Créer et épingler la position actuelle {#create-&-pin-current-position}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Widget du plugin audio/vidéo Android](@site/static/img/plugins/audio-video-notes/audio_video_plugin_widget_choice_android.png)

</TabItem>

</Tabs>

Le widget <Translate android="true" ids="map_widget_av_notes"/> est utilisé pour créer une note liée à votre position actuelle, et ainsi, éviter toute recherche d'un point approprié pour une note sur la carte. Appuyez simplement sur le widget et créez la note.

Les fonctions fournies par le widget <Translate android="true" ids="map_widget_av_notes"/> dépendent de sa configuration dans le menu [Configurer l'écran](../widgets/info-widgets.md#audiovideo-notes-widget). Le widget ouvre soit immédiatement l'appareil photo pour prendre une note, selon les paramètres établis, soit demande d'abord dans quel format créer une note, puis ouvre la boîte de dialogue d'enregistrement correspondante.


### Créer et épingler un emplacement sélectionné {#create-&-pin-selected-location}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Plugin audio/vidéo Menu contextuel prendre une note](@site/static/img/plugins/audio-video-notes/context-menu-take-note.png)

</TabItem>

</Tabs>

Pour créer une note liée à un point sélectionné sur la carte, utilisez le [Menu contextuel](../map/map-context-menu.md#-record-av-note) du point :

1. Appuyez longuement sur un point de la carte pour ouvrir le [Menu contextuel](../map/map-context-menu.md).
2. Appuyez sur **Actions**, et sélectionnez l'une des options disponibles dans la liste :

    - **<Translate android="true" ids="recording_context_menu_arecord"/>** - pour prendre une note audio et la lier au point sélectionné sur la carte ;
    - **<Translate android="true" ids="recording_context_menu_vrecord"/>** - pour prendre une note vidéo et la lier au point sélectionné sur la carte ;
    - **<Translate android="true" ids="recording_context_menu_precord"/>** - pour prendre une note photo et la lier au point sélectionné sur la carte.

3. Selon le format de la note sélectionné, la boîte de dialogue d'enregistrement correspondante s'ouvre.


### Boîte de dialogue de l'enregistreur {#recorder-dialog}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Enregistreur de note vidéo](@site/static/img/plugins/audio-video-notes/take_a_video_note_widget.png)

</TabItem>

</Tabs>

Pour les *notes audio et vidéo*, l'enregistreur audio ou vidéo s'affiche respectivement. Vous pouvez :

- Arrêter l'enregistrement avec l'icône *Stop*.
- Voir la durée de l'enregistrement.
- Afficher ou masquer l'écran vidéo.

Il est possible d'arrêter l'enregistrement en appuyant sur le widget <Translate android="true" ids="map_widget_av_notes"/>, que l'enregistrement ait été démarré par le menu contextuel ou par le widget. Pour *une note photo*, la fonctionnalité de l'appareil photo apparaît, et vous pouvez prendre une photo, voir le résultat, l'accepter et l'enregistrer, ou prendre une nouvelle photo.

:::info Remarque
Automatiquement, tous les enregistrements photo, audio et vidéo sont sauvegardés dans l'onglet : <Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_media"/>. Chaque note est également enregistrée comme un favori dans le dossier **media**. Voir [Notes en tant que favoris](#notes-as-favorites).
:::


## Gérer une note unique {#manage-a-single-note}

Vous pouvez gérer vos informations, pensées, idées, etc. liées à un lieu géographique, comme suit :

- Voir toutes les notes sous forme de liste dans [Mes lieux](../personal/myplaces.md).
- Afficher la note spécifique sur la carte.
- Renommer une note dans Mes lieux.
- Afficher toutes les notes [sur la carte](../map/configure-map-menu.md#map-data-layers).
- Lire la note.
- Créer des points de cheminement dans une [trace](../plugins/trip-recording.md#new-track-recording).
- Exporter vers [JOSM](https://josm.openstreetmap.de/).


### Afficher dans Mes lieux {#view-in-my-places}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

*<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_media"/>*

![Plugin audio/vidéo menu Mes lieux](@site/static/img/personal/my_places_media_android.webp)

</TabItem>

</Tabs>

[Mes lieux](../personal/myplaces.md) est un référentiel central pour toutes vos notes. L'onglet Médias vous permet de voir toutes vos notes dans une liste ou une grille triée, d'afficher une note spécifique sur une carte et de gérer l'ensemble de votre liste de notes. Pour une description complète de l'onglet, voir [Mes lieux](../personal/myplaces.md#media).


### Afficher sur la carte {#show-on-the-map}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Plugin audio/vidéo menu Mes lieux Contexte](@site/static/img/plugins/audio-video-notes/audio_video_notes_myplaces_menu_context.png)

</TabItem>

</Tabs>

Pour afficher une note spécifique sur la carte, trouvez-la dans l'onglet Médias de Mes lieux, appuyez sur **⋮** à côté d'elle et sélectionnez **<Translate android="true" ids="shared_string_show_on_map"/>**. En conséquence, la carte s'affiche, met en évidence l'emplacement de la note et ouvre le menu contextuel. Il est possible de travailler avec la note en sélectionnant les options dans le menu contextuel.


### Lire {#play}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Plugin audio/vidéo Menu contextuel](@site/static/img/plugins/audio-video-notes/audio_video_notes_map_context_menu_1.png) ![Plugin audio/vidéo menu Mes lieux actions](@site/static/img/plugins/audio-video-notes/audio_video_notes_myplaces_menu_actions.webp)

</TabItem>

</Tabs>

Pour lire une note, utilisez l'une des options suivantes :

- l'option **<Translate android="true" ids="recording_context_menu_play"/>** dans le [Menu contextuel](../map/map-context-menu#overview) de la note sur la carte ;
- appuyez sur la note dans l'onglet Médias de Mes lieux. Elle s'ouvre dans une visionneuse plein écran et la lecture commence.

La section [Détails](../map/map-context-menu#details) fournit plus de données sur les notes, telles que la latitude et la longitude, la date et l'heure de la note, et les photos.


### Renommer, Supprimer, Partager {#rename-delete-share}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Plugin audio/vidéo menu Mes lieux actions](@site/static/img/plugins/audio-video-notes/audio_video_notes_myplaces_menu_actions.webp)

</TabItem>

</Tabs>

Pour gérer une note dans l'onglet Médias de Mes lieux, appuyez sur **⋮** à côté de la note dans la liste, et les options disponibles s'affichent, comme suit :

- **<Translate android="true" ids="shared_string_view"/>**. Ouvre la note dans une visionneuse plein écran. La lecture audio commence.
- **<Translate android="true" ids="shared_string_share"/>**. Partagez facilement la note sélectionnée avec d'autres via diverses plateformes.
- **<Translate android="true" ids="shared_string_show_on_map"/>**. Affiche l'emplacement exact et le menu contextuel de la note sur la carte.
- **<Translate android="true" ids="shared_string_rename"/>**. Changez le nom de la note pour une identification plus facile. Le nouveau nom est ajouté avant la partie générée du nom de fichier, de sorte que la note conserve sa date, son heure et son emplacement.
- **<Translate android="true" ids="shared_string_delete"/>**. Supprime définitivement les notes de l'appareil.

Pour toutes les options du menu, voir [Mes lieux](../personal/myplaces.md#media).


## Widget d'enregistrement {#recording-widget}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Le widget](@site/static/img/plugins/audio-video-notes/audio_video_notes_widget.png) ![Le widget](@site/static/img/plugins/audio-video-notes/widget.webp) 

</TabItem>

</Tabs>

Le [widget Notes audio/vidéo](../widgets/info-widgets.md#audiovideo-notes-widget) crée des notes, des photos, des fichiers audio et vidéo et les lie à votre position actuelle. Le widget dispose de plusieurs options qui peuvent être définies comme l'action par défaut effectuée par le widget lorsque l'écran est touché.

L'ajout d'un widget à l'écran est nécessaire si vous préférez éviter de rechercher une géolocalisation sur la carte et lier les notes à votre emplacement actuel par défaut. Pour ajouter ou personnaliser un widget, suivez les étapes ci-dessous :

1. Allez à :
    *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*

2. Sélectionnez **<Translate android="true" ids="map_widget_left"/>** ou **<Translate android="true" ids="map_widget_right"/>**.

3. Appuyez sur **<Translate android="true" ids="map_widget_av_notes"/>**, et le menu contextuel du widget s'ouvre.

4. Sélectionnez l'option que vous préférez utiliser par défaut en appuyant sur le widget :

    - **<Translate android="true" ids="av_def_action_choose"/>** - ouvrir une sélection d'options.

    - **<Translate android="true" ids="av_def_action_audio"/>** - commencer l'enregistrement d'un message audio.

    - **<Translate android="true" ids="av_def_action_video"/>** - commencer l'enregistrement vidéo.

    - **<Translate android="true" ids="av_def_action_picture"/>** - commencer à prendre des photos.

### Appareils d'entrée externes {#external-input-devices}   

Si vous utilisez un [appareil d'entrée externe](https://osmand.net/docs/user/map/interact-with-map#external-input-devices) (*Android*), vous pouvez démarrer et arrêter les Notes audio/vidéo sans toucher l'écran. Pour ce faire, assignez l'action « Ajouter une note audio » ou « Ajouter une note vidéo » à une touche :<br/>
*<Translate android="true" ids="shared_string_menu,shared_string_settings,shared_string_profiles,general_settings_2,other_menu_group,external_input_device"/>*

Une fois assignée, la touche fonctionne comme un basculement :
- La première pression démarre l'enregistrement d'une note audio ou vidéo (selon l'action sélectionnée).
- La seconde pression de la même touche arrête l'enregistrement.

Lorsqu'un enregistrement est arrêté via un appareil d'entrée externe, le menu contextuel n'est pas affiché, ce qui facilite l'utilisation d'OsmAnd dans des scénarios entièrement sans les mains (par exemple, en conduisant une moto ou une voiture).


## Gérer plusieurs notes {#manage-multiple-notes}

### Gérer dans Mes lieux {#manage-in-my-places}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Plugin audio/vidéo menu Mes lieux Trois actions](@site/static/img/plugins/audio-video-notes/audio_video_notes_myplaces_menu_three_actions.webp)

</TabItem>

</Tabs>

Pour gérer plusieurs notes à la fois dans l'onglet Médias de [Mes lieux](../personal/myplaces.md#media), appuyez longuement sur une note pour passer en mode de sélection. Sélectionnez les notes ou appuyez sur **<Translate android="true" ids="shared_string_select_all"/>**, puis appuyez sur **⋮** et choisissez **<Translate android="true" ids="shared_string_share"/>** ou **<Translate android="true" ids="shared_string_delete"/>**.


### Afficher tout sur la carte {#show-all-on-the-map}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

*<Translate android="true" ids="shared_string_menu,configure_map,shared_string_media"/>*

![Afficher les notes sur la carte](@site/static/img/plugins/audio-video-notes/media_layer.webp)

</TabItem>

</Tabs>

Les notes affichées sur la carte peuvent raconter votre histoire, où vous avez repéré des panneaux, quelle porte vous deviez ouvrir, où se trouve la sortie, le chemin optimal, et plus encore. Vous pouvez afficher les notes [une par une](#show-on-the-map) ou toutes en même temps.

Utilisez la couche de carte [Médias](../map/point-layers-on-map#-media-points-android) pour afficher ou masquer toutes les notes. Si vous l'activez dans le menu [Configurer la carte](../map/configure-map-menu), la couche Médias affiche toutes les notes sur la carte.

![Aucune note sur la carte](@site/static/img/plugins/audio-video-notes/no_notes_on_map.webp) ![Les notes sont sur la carte](@site/static/img/plugins/audio-video-notes/notes_on_map.webp)


## Notes en tant que favoris {#notes-as-favorites}

Les notes audio, vidéo et photo sont liées aux favoris. Chaque note possède un point favori correspondant dans le dossier **media** de *Mes lieux → Favoris*, placé à l'emplacement de la note et nommé d'après le type de note et l'heure de création, par exemple *Photo 1 oct. 2026 09:45*. Le fichier de la note est joint à ce favori et apparaît dans sa [carte Média](../personal/favorites.md#media). La note elle-même reste également disponible dans l'onglet [Médias](../personal/myplaces.md#media).

- Lorsque OsmAnd est mis à jour vers la version 5.4 à partir d'une version antérieure, un favori est créé automatiquement pour chaque note existante.
- Les nouvelles notes enregistrées avec le widget ou le menu contextuel de la carte sont ajoutées automatiquement au dossier **media**.


## Points de cheminement créés à partir de notes {#waypoints-created-from-notes}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Notes et points de cheminement sur la carte](@site/static/img/plugins/audio-video-notes/note_waypoint_on_map.png) ![Points de cheminement sur la trace](@site/static/img/plugins/audio-video-notes/waypoint_auto_manual.png)

</TabItem>

</Tabs>

Un point de cheminement est créé lorsqu'une note audio, vidéo ou photo est ajoutée à une trace. Les points de cheminement existent au sein d'une trace. Si une trace est visible, ses points de cheminement le sont également. Ainsi, ces notes peuvent être visibles sur la carte toutes en même temps ou seulement sur une trace visible spécifique. Dans ce dernier cas, les notes sont affichées comme des points de cheminement de la trace.

:::note
Si une trace est exportée, les points de cheminement ne peuvent pas être visualisés ou lus, car les notes audio/vidéo/photo sont stockées uniquement sur l'appareil et ne sont disponibles que pour vous sur cet appareil.
:::


### Créer des points de cheminement {#create-waypoints}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Ajout manuel d'un point de cheminement à la trace](@site/static/img/plugins/audio-video-notes/waypoint_manually_created.png)

</TabItem>

</Tabs>

Il y a deux façons de créer un point de cheminement : automatiquement et manuellement.

1. **Automatiquement**, un point de cheminement est créé si vous prenez une note audio/vidéo/photo pendant que l'[enregistrement de trajet](../plugins/trip-recording) est en cours, quelle que soit la géolocalisation si elle est liée à la position actuelle ou à n'importe quel endroit, et donc, quel que soit le moyen utilisé pour cela : que ce soit le [Widget](../widgets/info-widgets#audiovideo-notes-widget), ou le [Menu contextuel](../map/map-context-menu#-audiovideo-note).

    Tous les points de cheminement ajoutés automatiquement reçoivent un nom attribué automatiquement. Le nom est créé selon le format spécifié ci-dessous pour un fichier audio/vidéo/photo, et possède un [lien court](https://wiki.openstreetmap.org/wiki/Shortlink). L'exemple des points de cheminement dans la figure ci-dessus montre des points de cheminement créés automatiquement et manuellement, où les quatre premiers ont été créés automatiquement, et le dernier - manuellement.

2. **Manuellement**, un point de cheminement est créé via le [Menu contextuel](../map/map-context-menu#-audiovideo-note), comme suit :

    - Sélectionnez la note audio/vidéo/photo requise sur la carte.
    - Appuyez sur **Actions**, puis sur **Ajouter une trace**.
    - Sélectionnez la trace à laquelle vous souhaitez ajouter un point de cheminement.
    - La boîte de dialogue *<Translate android="true" ids="quick_action_add_gpx"/>* s'ouvre et vous permet de définir certaines propriétés, telles que le nom du point de cheminement, une icône, une couleur, et autres. Une fois terminé, appuyez sur **Enregistrer**.

:::info Remarque
Vous pouvez spécifier des noms pour chaque point de cheminement créé manuellement.
:::


### Afficher les points de cheminement {#view-waypoints}

- Un point de cheminement est disponible pour être visualisé comme un point de cheminement sur la carte et dans la liste des [points de cheminement d'une trace spécifique](../map/tracks/track-context-menu.md#points--waypoints). La suppression du point de cheminement ne supprime pas la note audio/vidéo/photo correspondante.

- Une note audio, vidéo ou photo est disponible pour être visualisée sur la carte et dans l'[onglet Médias](../personal/myplaces.md#media) de Mes lieux. La suppression de la note audio, vidéo ou photo ne supprime pas le point de cheminement correspondant.

- Sur la carte, un point de cheminement et une note audio, vidéo ou photo peuvent être visibles ou non. Cela dépend de la couche actuellement activée pour le profil.

- Lorsque ni la couche Traces ni la couche Médias ne sont activées, les points de cheminement et les notes peuvent être affichés en appuyant dessus dans Mes lieux. Dans ce cas, la carte affiche les emplacements de la note touchée, ou respectivement, les emplacements de tous les points de cheminement de la trace touchée.

| Visible | Couche activée |
| --- | --- |
| Seulement les points de cheminement | Couche Traces |
| Points de cheminement et notes | Couches Traces et Médias |
| Seulement les notes | Couche Médias |
| Aucun | Ni la couche Traces, ni la couche Médias. |


### Fichier GPX avec points de cheminement {#gpx-file-with-waypoints}

![Point de cheminement dans un fichier GPX](@site/static/img/plugins/audio-video-notes/waypoint_in_GPX_file.png)  

Si vous visualisez le fichier GPX de la trace ajoutée avec un point de cheminement à partir d'une note audio/vidéo/photo, le point de cheminement sera comme dans l'exemple ci-dessous, avec les coordonnées, l'horodatage, le nom de la note respective et le lien court.


## Divers {#miscellaneous}

### Détails du nom de fichier {#file-name-details}

Le plugin <Translate android="true" ids="shared_string_media"/> nomme les fichiers audio, vidéo et photo selon le modèle `Type_YYYY-MM-DD_HH-mm-ss_location.ext`, par exemple `Photo_2026-10-01_15-58-12_0hZTCM5Q--.jpg`. La partie `location` contient la latitude et la longitude de la note, encodées conformément à la spécification du [Lien court](https://wiki.openstreetmap.org/wiki/Shortlink).


### Exporter vers JOSM {#export-to-josm}

![Notes audio/vidéo dans Josm](@site/static/img/plugins/audio-video-notes/josm-track-points.png)  

Pour tout visualiser plus tard, vous pouvez exporter la trace avec tous les fichiers multimédias et les visualiser dans l'[éditeur JOSM](https://josm.openstreetmap.de/). Notez que les fichiers multimédias doivent être placés dans le dossier approprié. Vous pouvez savoir lequel en cliquant sur la vidéo. Une notification apparaîtra indiquant qu'aucun fichier n'est disponible, placez le fichier correct dans le dossier spécifié.


## Articles connexes {#related-articles}

- [Interagir avec la carte](../../user/map/interact-with-map.md)
- [Paramètres généraux](../../user/personal/global-settings.md)
- [Cartes vectorielles (Styles de carte)](../../user/map/vector-maps.md)