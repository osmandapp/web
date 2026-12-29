---
source-hash: 2df0aa40fa745d7bea67d053fadad8f1edc6460aba5fef619aa49fec471a010e
sidebar_position: 1
title:  Configurer l'écran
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

Le menu **Configurer l'écran** dans OsmAnd vous permet de personnaliser l'interface de la carte en ajoutant et en organisant des widgets, des boutons et des actions rapides sur plusieurs panneaux.

Vous pouvez :

- Ajouter des widgets [d'information](../widgets/info-widgets.md), de [navigation](../widgets/nav-widgets.md) et [liés aux marqueurs](../widgets/markers.md).
- Ajouter ou modifier des [Actions rapides](../widgets/quick-action.md), des [Boutons personnalisés](../widgets/quick-action.md#custom-buttons) et des [Boutons par défaut](../widgets/map-buttons.md).
- Organiser les widgets dans des panneaux (supérieur, inférieur, gauche, droit, central).
- Créer plusieurs **pages** dans les panneaux latéraux, choisir la taille des widgets.
- Choisir la hauteur des lignes et activer/désactiver les icônes des widgets.
- Personnaliser [l'apparence du panneau de widgets](#widget-panel-appearance).

Tous les widgets sont [dépendants du profil](../personal/profiles.md) — chaque profil a sa propre disposition, son ordre, sa visibilité et ses paramètres.


<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*  

![Menu Configurer l'écran](@site/static/img/widgets/configure_screen_overview.webp)  ![Menu Configurer l'écran](@site/static/img/widgets/configure_screen_overview_2.webp)  

</TabItem>

<TabItem value="ios" label="iOS">  

Allez à : *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*  

![Menu Configurer l'écran](@site/static/img/widgets/configure_screen_overview_ios.webp)  

</TabItem>

</Tabs>


## Panneaux de widgets {#widget-panels}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_widgets"/>*  

![Configurer l'écran](@site/static/img/widgets/configure_screen_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Allez à : *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_widgets"/>*  

![Configurer l'écran](@site/static/img/widgets/configure_screen_ios.png)

</TabItem>

</Tabs>

OsmAnd vous permet d'organiser l'interface de la carte à l'aide de panneaux de widgets personnalisables.  
Vous pouvez ajouter, réorganiser, grouper et supprimer des widgets dans les panneaux suivants :

- **Panneau supérieur**
- **Panneau inférieur**
- **Panneau gauche**
- **Panneau droit**

Chaque panneau prend en charge différents comportements de mise en page :

- Les **panneaux supérieur et inférieur** affichent les widgets en lignes. Vous pouvez placer un ou deux widgets par ligne et ajouter plusieurs lignes si nécessaire.
- Les **panneaux gauche et droit** prennent en charge plusieurs pages. Vous pouvez regrouper les widgets en pages distinctes et basculer entre elles.


### Catalogue de widgets {#widgets-catalog}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu Configurer l'écran](@site/static/img/widgets/configure_screen_widgets_panels_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu Configurer l'écran](@site/static/img/widgets/configure_screen_widgets_panels_ios.png)

</TabItem>

</Tabs>

***Widgets de navigation :***  

- [Relèvement](../widgets/nav-widgets.md#bearing-widget).  
    Cet ensemble indique le relèvement absolu ou relatif par rapport à une cible en unités angulaires.  
    3 widgets sont inclus : *Relèvement relatif*, *Relèvement magnétique*, *Relèvement vrai*.

- [Profil d'altitude](../widgets/nav-widgets#elevation-widget) (*Haut/Bas uniquement*, *Android uniquement*).  
    Affiche l'altitude et la pente de l'itinéraire.

- [Voies de circulation](../widgets/nav-widgets#lanes) (*Haut/Bas uniquement*).  
    Guidage visuel des voies.

- [Barre des marqueurs de carte](../widgets/markers.md#configure-marker-widgets) (*Haut/Bas uniquement*).  
    Affiche la distance/direction vers les marqueurs enregistrés.  
    Configurable pour 1 ou 2 marqueurs.

- [Point de navigation](../widgets/nav-widgets.md#navigation-points).  
    L'ensemble indique la distance restante jusqu'à une destination, un point intermédiaire, l'heure d'arrivée à un point intermédiaire ou le temps de trajet pour un itinéraire calculé.  
    4 widgets sont inclus : [Distance jusqu'à la destination](../widgets/nav-widgets.md#distance-to-destination), [Distance jusqu'au point intermédiaire](../widgets/nav-widgets.md#distance-to-intermediate), [Temps jusqu'au point intermédiaire](../widgets/nav-widgets.md#time-to-intermediate), [Temps jusqu'à la destination](../widgets/nav-widgets.md#time-to-destination).

- [Manœuvres d'itinéraire](../widgets/nav-widgets.md#next-turn) (*Panneau gauche/droit uniquement*).  
    Cet ensemble est activé pendant la navigation et indique la distance et la flèche vers la prochaine manœuvre.  
    3 widgets sont inclus : *Prochain virage*, *Prochain virage (petit)*, *Deuxième prochain virage*.

- [Limitation de vitesse](../widgets/nav-widgets.md#speed-limit).  
    Affiche la limitation de vitesse actuelle pour la route.

- [Compteur de vitesse](../widgets/info-widgets.md#speedometer).  
    Affiche la vitesse actuelle basée sur les données GPS et la vitesse limitée basée sur les [données OpenStreetMap](https://wiki.openstreetmap.org/wiki/Key:maxspeed).

- [Nom de la rue](../widgets/nav-widgets#street-name) (*Haut/Bas uniquement*).  
    Affiche la rue actuelle ou à venir.

<br/>

***Widgets d'information :***

- [Altitude](../widgets/info-widgets.md#altitude-widgets).  
    L'ensemble affiche l'altitude au-dessus du niveau de la mer pour l'emplacement actuel ou pour le centre actuel de la carte.  
    2 widgets sont inclus : *Altitude : emplacement actuel*, *Élévation : centre de la carte*.

- [Vitesse moyenne](../widgets/info-widgets.md#average-speed).  
    Affiche la vitesse moyenne du trajet en cours.

- [Niveau de la batterie](../widgets/info-widgets.md#battery-level).  
    Affiche le niveau de la batterie de l'appareil.

- [Widgets de coordonnées](../widgets/info-widgets#coordinates-widget) (*Haut/Bas uniquement*).  
    Cet ensemble affiche les coordonnées géographiques de la géolocalisation actuelle.  
    2 widgets sont inclus : *Coordonnées : centre de la carte*, *Coordonnées : emplacement actuel*.

- [Vitesse actuelle](../widgets/info-widgets.md#current-speed).  
    Affiche la vitesse à partir du capteur GPS.

- [Heure actuelle](../widgets/info-widgets.md#current-time).  
    Affiche l'heure système actuelle.

- [Taux de plané](../widgets/info-widgets.md#glide-ratio).  
    Les widgets indiquent le taux de plané jusqu'à la cible et le taux de plané moyen pour le vol en cours.  
    2 widgets sont inclus : *Taux de plané jusqu'à la cible*, *Taux de plané moyen*.

- [Infos GPS](../widgets/info-widgets.md#gps-info) (*Android uniquement*).  
    Affiche le nombre de satellites détectés.

- [Marqueurs de carte](../widgets/markers.md).  
    L'ensemble indique la distance ou l'heure d'arrivée estimée (ETA) pour les deux premiers marqueurs de [la liste](https://osmand.net/docs/user/personal/markers#itinerary-list).  
    2 widgets sont inclus : *Premier marqueur*, *Deuxième marqueur*.

- [Règle de rayon](../widgets/info-widgets.md#radius-ruler).  
    Affiche la distance entre votre position et un point sur la carte, encerclé par l'[outil Règle de rayon](../widgets/radius-ruler.md).

- [Lever, coucher du soleil](../widgets/info-widgets.md#sun-position).  
    Affiche l'heure du prochain lever ou coucher de soleil pour le centre de la carte.  
    2 widgets sont inclus : *Lever du soleil*, *Coucher du soleil*.

<br/>

***Widgets basés sur des plugins :***  

- [Notes audio/vidéo](../widgets/info-widgets.md#audiovideo-notes-widget).  
    Accès rapide pour capturer des médias.  
    4 widgets sont inclus : *Sur demande*, *Enregistrer l'audio*, *Enregistrer la vidéo*, *Prendre une photo*.

- [Widgets de développeur](../widgets/info-widgets.md#developer-widgets).  
    Affiche des informations facultatives.  
    5 widgets sont inclus : *FPS de rendu de la carte*, *Inclinaison de la caméra*, *Élévation de la caméra*, *Niveau de zoom*, *Distance de la caméra à la cible*, *RAM disponible*.  

- [Widgets de capteurs externes](../widgets/info-widgets.md#external-sensors-widgets).  
    L'ensemble aide à suivre les données des capteurs BLE/ANT+ en temps réel.  
    6 widgets sont inclus : *Fréquence cardiaque*, *Puissance du vélo* (*Android uniquement*), *Cadence du vélo*, *Vitesse du vélo*, *Distance du vélo*, *Température*.

- [Mapillary](../widgets/info-widgets.md#mapillary-widget).  
    Ouvre l'application Mapillary pour des images au niveau de la rue.

- [État d'OsmAnd Tracker](../widgets/info-widgets.md#tracker-widget).  
    Accès rapide à l'[application OsmAnd Tracker](https://play.google.com/store/apps/details?id=net.osmand.telegram).

- [Widget de stationnement](../widgets/info-widgets.md#parking-widget).  
    Distance du centre de l'écran à l'emplacement de stationnement enregistré.

- [Enregistrement de trajet](../widgets/info-widgets.md#trip-recording-widgets).  
    Démarre et arrête l'enregistrement de la trace, et affiche les données d'enregistrement de la trace.  
    4 widgets sont inclus : *Distance*, *Durée*, *Montée*, *Descente*.

- [Météo](../widgets/info-widgets.md#weather-widgets).  
    Affiche des informations météorologiques détaillées.  
    5 widgets sont inclus : *Température*, *Pression atmosphérique*, *Vent*, *Nuages*, *Précipitations*.

:::note Widgets dépendants du panneau

- Uniquement disponibles dans les **panneaux supérieur et inférieur** et doivent être placés dans des lignes séparées : *Widgets de coordonnées, Widget de profil d'altitude, Widget de voies de circulation, Barre des marqueurs de carte, Widget de nom de rue*.
- Uniquement disponibles dans les **panneaux gauche et droit** : *Manœuvres d'itinéraire*.

:::


### Lignes {#rows}


<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu Configurer l'écran](@site/static/img/widgets/configure_screen_widgets_rows_1_andr.png)  ![Menu Configurer l'écran](@site/static/img/widgets/configure_screen_widgets_rows_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu Configurer l'écran](@site/static/img/widgets/configure_screen_widgets_rows_1_ios.png)  ![Menu Configurer l'écran](@site/static/img/widgets/configure_screen_widgets_rows_ios.png) 

</TabItem>

</Tabs>



La fonction **Mode Ligne** vous permet d'ajouter autant de lignes que nécessaire aux panneaux supérieur et inférieur. Vous pouvez afficher plusieurs widgets par ligne, augmentant ainsi la quantité d'informations visibles.

***Comment configurer les lignes :***

- **Ajouter des widgets** : Appuyez sur le bouton *Plus* (Android) ou *Ajouter un widget* (iOS), puis sélectionnez parmi la liste des widgets disponibles.
- **Réorganiser les widgets** : Appuyez sur le bouton *Crayon* (Android) ou *Modifier* (iOS) pour réorganiser les widgets.
- **Ajouter des lignes** : Appuyez sur le bouton *Ajouter une ligne* pour créer de nouvelles lignes pour vos widgets.
- **Déplacer les widgets** : Faites glisser les widgets entre différentes lignes.
- **Accéder aux paramètres des widgets** : Appuyez sur l'icône *"i"* (Android) ou la flèche *">"* (iOS) pour ouvrir les paramètres du widget.
- **Enregistrer les modifications** : Appuyez sur *Appliquer* (Android) ou *Terminé* (iOS) pour enregistrer la disposition.


#### Types de widgets et restrictions {#widget-types-and-restrictions}

Le mode vous permet d'ajouter **plus d'un widget dans une seule ligne** sur les panneaux supérieur et inférieur pour afficher autant d'informations que nécessaire.  

- **Widgets complexes**. Un seul widget complexe peut être ajouté par ligne. Ceux-ci incluent :
    - [Barre des marqueurs de carte (*Android uniquement*)](../widgets/markers.md#configure-marker-widgets)
    - [Nom de la rue](../widgets/nav-widgets#street-name)
    - [Widgets de coordonnées](../widgets/info-widgets#coordinates-widget)
    - [Voies de circulation](../widgets/nav-widgets#lanes)
    - [Profil d'altitude (*Android uniquement*)](../widgets/nav-widgets#elevation-widget)
    - [Manœuvres d'itinéraire](../widgets/nav-widgets.md#next-turn)

- **Widgets simples**. Plusieurs widgets simples peuvent être ajoutés à une seule ligne. Ces widgets peuvent afficher *Nom*, *Unités de mesure*, *Valeur* et *Icône*. 

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Contour du widget Android](@site/static/img/widgets/simple_widgets_andr.png) 

</TabItem>

<TabItem value="ios" label="iOS">  

![Contour du widget iOS](@site/static/img/widgets/simple_widgets_ios.png) 

</TabItem>

</Tabs>


### Pages {#pages}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate android="true" ids="map_widget_left"/> → Modifier → Ajouter une page*  

![Page de widgets](@site/static/img/widgets/widget_page_1_andr.png) ![Page de widgets](@site/static/img/widgets/widget_page_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Allez à : *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate ios="true" ids="map_widget_left"/> → Modifier → Ajouter une page*

![Page de widgets](@site/static/img/widgets/widget_page_1_ios.png) ![Page de widgets](@site/static/img/widgets/widget_page_2_ios.png)  

</TabItem>

</Tabs>

Les widgets dans les panneaux droit et gauche peuvent être regroupés en **Pages**. La fonction **Mode Pages** vous permet d'ajouter 5 pages aux panneaux gauche et droit.

***Comment configurer les lignes :***

- **Ajouter une page**. Accédez aux paramètres du panneau gauche/droit et appuyez sur *Modifier → Ajouter une page*.
- **Organiser les widgets par page**. Cette fonction est utile lorsque différents ensembles de widgets sont nécessaires pour différentes tâches, comme la navigation par rapport à la consultation de la carte.
- Les pages vous permettent de créer des **ensembles de widgets** pour des scénarios spécifiques, améliorant le flux de travail et réduisant l'encombrement.


## Paramètres des widgets {#widget-settings}

![Menu Configurer l'écran](@site/static/img/widgets/configure_screen_widgets_settings_1_andr.png)   ![Menu Configurer l'écran](@site/static/img/widgets/configure_screen_widgets_settings_2_andr.png)

Ces paramètres s'appliquent uniquement au widget sélectionné.

1. **Options de taille des widgets** (*pour tous les panneaux*) :  
    Vous pouvez personnaliser la taille des **widgets simples** dans les **panneaux supérieur, inférieur, gauche et droit** :

    - **Petit**. Idéal pour les affichages compacts, économisant plus d'espace d'écran pour les cartes.
    - **Moyen** (*taille de widget par défaut*). Équilibre la visibilité et l'utilisation de l'espace.
    - **Grand**. Fournit des informations de widget plus grandes et plus visibles.  

2. **Masquer les icônes des widgets** (*pour les panneaux supérieur et inférieur*) :

    - Améliore la clarté et maximise l'espace pour les données importantes.
    - Particulièrement utile lors de l'affichage de nombreux widgets sur la même **ligne**.

3. **Visibilité des étiquettes de texte des widgets**

    - La visibilité des étiquettes de texte dépend de la taille du widget et de l'emplacement du panneau. Dans les tailles Moyenne et Grande, les étiquettes sont toujours affichées.
    - Dans la taille Petite, les étiquettes ne sont pas affichées sur les panneaux Gauche et Droit. Sur les panneaux Supérieur et Inférieur, l'étiquette peut être masquée automatiquement (lorsqu'elle est positionnée sur le côté droit) pour garder les valeurs numériques entièrement visibles.
    - Il n'y a pas d'option séparée pour activer ou désactiver les étiquettes de texte.

<!--
3. **Hiding widget text labels**:

    - Automatically hides text labels to keep numeric information fully visible in compact layouts.
    - Helps maintain a clean and readable widget arrangement when space is limited.  
--> 

4. **Taille individuelle pour différentes lignes** (*pour tous les panneaux*) :

    - Les widgets peuvent être dimensionnés individuellement en ajustant la taille de la ligne et de la colonne.
    - **NOTE :** Changer la taille d'un widget dans une ligne/colonne redimensionnera tous les widgets de cette ligne/colonne.

5. **Pour changer la taille du widget et la visibilité de l'icône :**

    - Sélectionnez un widget que vous avez déjà ajouté au panneau.  
    - Appuyez sur l'icône *Paramètres* sur le côté droit du champ du widget.
    - Appuyez sur le paramètre *Taille* et sélectionnez l'une des tailles disponibles.
    - Basculez sur la position Off, dans le champ *Afficher l'icône*.


## Apparence du panneau de widgets {#widget-panel-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Allez à : *<Translate android="true" ids="shared_string_menu,map_widget_config,shared_string_appearance"/>*

![Apparence du panneau de widgets](@site/static/img/widgets/widget_appearance.webp) ![Apparence du panneau de widgets](@site/static/img/widgets/widget_appearance_2.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Allez à : *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_appearance"/>*

![Apparence du panneau de widgets](@site/static/img/widgets/widget_appearance_ios.webp) ![Apparence du panneau de widgets](@site/static/img/widgets/widget_appearance_2_ios.webp)

</TabItem>

</Tabs>

Les paramètres d'apparence vous permettent de personnaliser l'apparence de tous les widgets du panneau sélectionné. Chaque panneau (*Supérieur*, *Inférieur*, *Gauche*, *Droit*) possède ses propres paramètres d'apparence.

1. **Hauteur**. Contrôle la hauteur des widgets dans le panneau sélectionné. Pour les panneaux Gauche et Droit, ce paramètre modifie la **hauteur du widget**. Pour les panneaux Supérieur et Inférieur, il modifie la **hauteur de la ligne**. Options disponibles : *Original (par défaut)*, *Petit*, *Moyen*, *Grand*.

2. **Icône**. Contrôle la visibilité des icônes. Options disponibles : *Original (par défaut)*, *Activé*, *Désactivé*. 

3. **Couleur du texte**. Modifie la couleur du texte principal du widget. Options disponibles : *Par défaut*, *Automatique*, *Personnalisé*. Lorsque **Personnalisé** est sélectionné, vous pouvez configurer des couleurs distinctes pour les modes **Jour** et **Nuit**. Un aperçu en direct affiche les couleurs sélectionnées avant leur application.

4. **Couleur du texte secondaire**. Modifie la couleur des noms et des unités des widgets. Options disponibles : *Par défaut*, *Automatique*, *Personnalisé*.

5. **Couleur d'arrière-plan**. Modifie la couleur d'arrière-plan des widgets dans le panneau sélectionné. Options disponibles : *Par défaut*, *Transparent*, *Personnalisé*.

:::tip Achat
La couleur d'arrière-plan personnalisée est une [fonction payante](../purchases/index.md).  
:::

6. **Aperçu**. La zone d'aperçu affiche l'apparence des widgets avec les paramètres d'apparence actuellement sélectionnés.

7. **Copier les paramètres d'apparence :**

    - Appuyez sur le menu ⋮ dans le coin supérieur droit.
    - Sélectionnez Copier depuis.
    - Choisissez l'une des options suivantes : *Un autre profil* ou *L'un des autres panneaux*.

8. **Réinitialiser par défaut**. Rétablit tous les paramètres d'apparence du panneau sélectionné à leurs valeurs par défaut.

    - *Android*. Appuyez sur l'icône de réinitialisation dans le coin supérieur droit.
    - *iOS*. Appuyez sur *Réinitialiser par défaut* en bas de l'écran et confirmez l'action.


## Personnalisation des panneaux {#panels-customization}

### Menu contextuel du widget {#widget-context-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu contextuel du widget](@site/static/img/widgets/widget_context_menu_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu contextuel du widget](@site/static/img/widgets/widget_context_menu_ios_new.png)

</TabItem>

</Tabs>

Le **menu contextuel du widget** offre un moyen rapide de gérer et de configurer les widgets directement depuis l'écran de la carte. Vous pouvez y accéder en ***appuyant longuement*** sur n'importe quel widget pour personnaliser la disposition des widgets sans quitter la carte.


- **Ajouter un widget à droite/gauche** (uniquement pour les *panneaux supérieur et inférieur*)
    - Sélectionnez une position pour le nouveau widget par rapport à celui en cours.
    - Choisissez le widget dans la liste des [widgets disponibles](#widgets-catalog).

- **Ajouter un widget au-dessus/en dessous** (uniquement pour les *panneaux gauche et droit*)
    - Sélectionnez si vous souhaitez positionner le nouveau widget au-dessus ou en dessous du widget actuel.
    - Appuyez sur le widget requis dans la liste pour l'ajouter à la position spécifiée.

- **Paramètres**
    - Accédez aux paramètres du widget (si disponibles) pour personnaliser son apparence ou son comportement.

- **Supprimer**
    - Supprimez le widget du panneau.
    - Une invite de confirmation garantit que l'action est intentionnelle.

- **Afficher la trace sur la carte** 
    - Disponible pour les widgets [Enregistrement de trajet](../plugins/trip-recording.md).
    - Affiche votre trace actuellement enregistrée sur la carte.

- **Réinitialiser la vitesse moyenne** (exemple d'*Actions spécifiques au widget*)
    - Disponible pour le widget [Vitesse moyenne](../widgets/info-widgets.md#average-speed).
    - Appuyez longuement pour réinitialiser instantanément la valeur de la vitesse pendant un trajet.


### Copies de widgets {#copies-of-widgets}

*Menu OsmAnd → Configurer l'écran → Widgets → Panneau*  

![Duplication de widget](@site/static/img/widgets/widget_dublicate.png)  

OsmAnd vous permet d'ajouter plusieurs instances du même widget à différents panneaux ou pages. Cette fonctionnalité est particulièrement utile lorsque vous avez besoin d'informations cohérentes sur différentes vues ou profils.  

***Comment dupliquer des widgets :***

- **Ajouter le widget**. Accédez à : *Menu OsmAnd → Configurer l'écran → Widgets → Panneau →* **Ajouter** *un widget*.
- **Dupliquer à l'aide du menu contextuel**. Appuyez sur le widget et sélectionnez **Dupliquer** dans la liste des actions.
- **Méthode alternative**. Sélectionnez le même widget dans la liste des *Widgets disponibles* et appuyez sur *Ajouter*.


### Déplacer ou supprimer {#move-or-delete}

*Menu OsmAnd → Configurer l'écran → Widgets → Panneau*  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu Configurer l'écran](@site/static/img/widgets/configure_screen_remove_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu Configurer l'écran](@site/static/img/widgets/configure_screen_remove_ios.png) 

</TabItem>

</Tabs>

Vous pouvez réorganiser ou supprimer des widgets de l'écran de l'application en utilisant le mode **Modifier**.  

***Comment déplacer un widget :***

- Allez à : *Menu OsmAnd → Configurer l'écran → Widgets → Panneau → bouton Modifier*.
- Appuyez longuement sur l'**icône à droite** du widget.
- Faites-le glisser à la position requise dans la liste des widgets.

***Comment supprimer un widget :***  

- Suivez les mêmes étapes que ci-dessus.
- Appuyez sur l'**icône moins** à gauche du nom du widget.
- Confirmez la suppression lorsque vous y êtes invité.


## Mise en page de l'écran de la carte {#map-screen-layout}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*

![Mise en page de l'écran de la carte](@site/static/img/widgets/map_screen_layout_1.png) ![Mise en page de l'écran de la carte](@site/static/img/widgets/map_screen_layout_2.png)

Le paramètre **Mise en page de l'écran de la carte** vous permet de contrôler la disposition des panneaux de widgets sur l'écran de la carte. Il aide à éviter le chevauchement des widgets et des boutons et améliore l'utilisation de l'espace d'écran, en particulier lors du passage entre les orientations portrait et paysage.

Vous pouvez ouvrir les paramètres de mise en page de l'écran de la carte depuis le menu Configurer l'écran, directement depuis les actions de l'écran ou via le menu à trois points.

</TabItem>

<TabItem value="ios" label="iOS"> 

Allez à : *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/>*

![Mise en page de l'écran de la carte](@site/static/img/widgets/map_screen_layout_ios.webp) ![Mise en page de l'écran de la carte](@site/static/img/widgets/map_screen_layout_ios_2.webp) 

Les paramètres de mise en page de l'écran de la carte vous permettent de contrôler la disposition des panneaux de widgets sur l'écran de la carte dans les orientations **<Translate ios="true" ids="map_orientation_portrait"/>** et **<Translate ios="true" ids="map_orientation_landscape"/>**. Pour choisir comment les orientations partagent les éléments de l'écran, appuyez sur **⋮** et sélectionnez **<Translate ios="true" ids="screen_elements"/>**.

</TabItem>

</Tabs>

### Mises en page unique et séparée / Éléments de l'écran {#single-and-separate-layouts}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Allez à : *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → ⋮ → <Translate android="true" ids="map_screen_layout"/>*

![Mise en page de l'écran de la carte](@site/static/img/widgets/screen_layout_single.png) ![Mise en page de l'écran de la carte](@site/static/img/widgets/screen_layout_separate.png)

OsmAnd prend en charge deux modes de mise en page pour l'écran de la carte :
- **<Translate android="true" ids="single_layout"/>** – utilise la même disposition de widgets pour toutes les orientations d'écran. Cette option est sélectionnée par défaut.
- **<Translate android="true" ids="separate_layouts"/>** – vous permet de configurer différentes dispositions de widgets pour les orientations Portrait et Paysage.

Lorsque Mises en page séparées est activé, les modifications apportées dans une orientation n'affectent pas l'autre. Cela est utile si vous souhaitez optimiser l'écran de la carte différemment pour les utilisations portrait et paysage.

</TabItem>

<TabItem value="ios" label="iOS">

Allez à : *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → ⋮ → <Translate ios="true" ids="screen_elements"/>*

![Mise en page de l'écran de la carte](@site/static/img/widgets/screen_shared.webp) ![Mise en page de l'écran de la carte](@site/static/img/widgets/screen_independent.webp)

Le paramètre **<Translate ios="true" ids="screen_elements"/>** définit si les orientations **<Translate ios="true" ids="map_orientation_portrait"/>** et **<Translate ios="true" ids="map_orientation_landscape"/>** utilisent les mêmes éléments d'écran ou des ensembles indépendants :

- **<Translate ios="true" ids="screen_elements_shared"/>** – Paysage utilise les mêmes éléments d'écran que Portrait. Les modifications apportées dans une orientation s'appliquent aux deux. Cette option est sélectionnée par défaut.
- **<Translate ios="true" ids="screen_elements_independent"/>** – Portrait et Paysage ont des ensembles d'éléments d'écran indépendants. Les modifications apportées dans une orientation n'affectent pas l'autre.

Appuyez sur **✓** pour appliquer l'option sélectionnée.

Lorsque **<Translate ios="true" ids="screen_elements_independent"/>** est sélectionné, les panneaux de widgets et l'apparence des panneaux de widgets sont configurés séparément pour chaque orientation.

</TabItem>

</Tabs>


### Onglets Portrait et Paysage {#portrait-and-landscape-tabs}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Mise en page de l'écran de la carte](@site/static/img/widgets/screen_layout_tabs.png)

Lorsque Mises en page séparées est activé, deux onglets deviennent disponibles dans l'écran Configurer l'écran : **Portrait** et **Paysage**. Chaque onglet représente une mise en page indépendante pour l'orientation d'écran correspondante. Vous pouvez basculer entre les onglets en les appuyant.

Vous pouvez copier la mise en page entre les orientations. Pour accéder à ces actions, appuyez sur le menu à trois points pour le panneau de widgets :
- **<Translate android="true" ids="copy_from_portrait_layout"/>** – copie la liste de widgets de la mise en page Portrait vers la mise en page Paysage.
- **<Translate android="true" ids="copy_from_landscape_layout"/>** – copie la liste de widgets de la mise en page Paysage vers la mise en page Portrait.

Seule la liste de widgets est copiée, et l'opération s'applique au sein du même profil.

![Mise en page de l'écran de la carte](@site/static/img/widgets/screen_layout_portrait.png) ![Mise en page de l'écran de la carte](@site/static/img/widgets/screen_layout_landscape.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Mise en page de l'écran de la carte](@site/static/img/widgets/screen_layout_landscape.webp)

Les onglets **<Translate ios="true" ids="map_orientation_portrait"/>** et **<Translate ios="true" ids="map_orientation_landscape"/>** sont toujours disponibles en haut du menu **<Translate ios="true" ids="layer_map_appearance"/>**. Chaque onglet affiche les paramètres de l'orientation d'écran correspondante. Lorsque **<Translate ios="true" ids="screen_elements"/>** est réglé sur **<Translate ios="true" ids="screen_elements_independent"/>**, le menu s'ouvre sur l'onglet correspondant à l'orientation actuelle de l'appareil. Sinon, il s'ouvre sur l'onglet Portrait.

Lorsque **<Translate ios="true" ids="screen_elements"/>** est réglé sur **<Translate ios="true" ids="screen_elements_shared"/>**, l'onglet Paysage affiche :

- La carte **<Translate ios="true" ids="screen_elements"/>** – décrit le mode actuel. Appuyez sur **<Translate ios="true" ids="switch_to_independent"/>** pour ouvrir les paramètres des éléments de l'écran.
- **<Translate ios="true" ids="panels_layout"/>** et **<Translate ios="true" ids="shared_string_appearance"/>** – paramètres pour l'orientation Paysage.

Les panneaux de widgets, les boutons et les autres paramètres sont configurés sur l'onglet Portrait et s'appliquent aux deux orientations.

Lorsque **<Translate ios="true" ids="screen_elements"/>** est réglé sur **<Translate ios="true" ids="screen_elements_independent"/>**, vous pouvez copier la liste de widgets d'un panneau depuis l'autre orientation. Ouvrez le panneau de widgets, appuyez sur **⋮** et sélectionnez :

- **<Translate ios="true" ids="copy_from_landscape_layout"/>** – disponible sur l'onglet Portrait. Copie la liste de widgets du panneau depuis la mise en page Paysage.
- **<Translate ios="true" ids="copy_from_portrait_layout"/>** – disponible sur l'onglet Paysage. Copie la liste de widgets du panneau depuis la mise en page Portrait.

Seule la liste de widgets est copiée, et l'opération s'applique au sein du même profil.

Sur iPhone Duo, le paramètre **<Translate ios="true" ids="unfolded_screen"/>** dans *<Translate ios="true" ids="layer_map_appearance"/>* détermine si la mise en page **<Translate ios="true" ids="map_orientation_portrait"/>** ou **<Translate ios="true" ids="map_orientation_landscape"/>** est utilisée lorsque l'appareil est déplié. Le paramètre est enregistré séparément pour chaque profil. Lorsque l'appareil est plié, la mise en page suit l'orientation de l'écran, comme d'habitude.

- **<Translate ios="true" ids="shared_string_never"/>** – la mise en page Portrait est toujours utilisée sur l'écran déplié.
- **<Translate ios="true" ids="unfolded_screen_held_upright"/>** – la mise en page Paysage est utilisée lorsque l'appareil est tenu à la verticale, et la mise en page Portrait lorsqu'il est tenu à l'horizontale.
- **<Translate ios="true" ids="unfolded_screen_held_sideways"/>** – la mise en page Portrait est utilisée lorsque l'appareil est tenu à la verticale, et la mise en page Paysage lorsqu'il est tenu à l'horizontale.
- **<Translate ios="true" ids="shared_string_always"/>** – la mise en page Paysage est toujours utilisée sur l'écran déplié. Cette option est sélectionnée par défaut.

</TabItem>

</Tabs>

### Mise en page des panneaux {#panels-layout}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Allez à : *<Translate android="true" ids="shared_string_menu,map_widget_config,panels_layout"/>*

![Mise en page de l'écran de la carte](@site/static/img/widgets/screen_layout_wide.png) ![Mise en page de l'écran de la carte](@site/static/img/widgets/screen_layout_compact.png)

Le paramètre **Mise en page des panneaux** contrôle la façon dont les panneaux de widgets supérieur et inférieur sont affichés. 

**Note :** Cette option est disponible uniquement lorsque [Mises en page séparées](#single-and-separate-layouts) est activé.

Vous pouvez choisir entre deux modes :
- **<Translate android="true" ids="panels_layout_wide"/>** – les panneaux supérieur et inférieur s'étendent sur toute la largeur de l'écran.
- **<Translate android="true" ids="panels_layout_compact"/>** – les panneaux supérieur et inférieur s'adaptent entre les panneaux latéraux et les boutons de la carte.

La mise en page des panneaux peut être configurée indépendamment pour les orientations Portrait et Paysage, permettant une meilleure adaptation à différentes tailles et orientations d'écran.

</TabItem>

<TabItem value="ios" label="iOS">

Allez à : *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,panels_layout"/>*

![Mise en page de l'écran de la carte](@site/static/img/widgets/screen_layout_wide.webp) ![Mise en page de l'écran de la carte](@site/static/img/widgets/screen_layout_compact.webp)

Le paramètre **<Translate ios="true" ids="panels_layout"/>** contrôle la façon dont les panneaux de widgets supérieur et inférieur sont affichés. Vous pouvez choisir entre deux modes :

- **<Translate ios="true" ids="panels_layout_wide"/>** – les panneaux supérieur et inférieur s'étendent sur toute la largeur de l'écran. Cette option est sélectionnée par défaut.
- **<Translate ios="true" ids="panels_layout_compact"/>** – les panneaux supérieur et inférieur s'adaptent entre les panneaux latéraux et les boutons de la carte.

L'aperçu affiche le mode sélectionné pour l'orientation actuelle. Appuyez sur **✓** pour appliquer le mode sélectionné.

La mise en page des panneaux est configurée séparément sur les onglets **<Translate ios="true" ids="map_orientation_portrait"/>** et **<Translate ios="true" ids="map_orientation_landscape"/>**, avec les éléments d'écran **<Translate ios="true" ids="screen_elements_shared"/>** comme **<Translate ios="true" ids="screen_elements_independent"/>**.

</TabItem>

</Tabs>


## Boutons {#buttons}

### Boutons personnalisés {#custom-buttons}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Page de widgets](@site/static/img/widgets/conf_screen_buttons_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Allez à : *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Page de widgets](@site/static/img/widgets/conf_screen_buttons_2_ios.png)

</TabItem>

</Tabs>

**Action rapide (Boutons personnalisés)** vous permet d'ajouter une liste d'actions uniques parmi toutes les [actions rapides](../widgets/quick-action.md#custom-buttons) disponibles. Ces actions peuvent être assignées à un ou plusieurs boutons de widget sur l'écran de la carte. Les boutons personnalisés offrent un accès rapide aux actions fréquemment utilisées.

### Boutons par défaut {#default-buttons}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Page de widgets](@site/static/img/widgets/conf_screen_buttons_3_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Allez à : *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons"/>*

![Page de widgets](@site/static/img/widgets/conf_screen_buttons_3_ios.png)

</TabItem>

</Tabs>

Les **Boutons par défaut** vous permettent de personnaliser les boutons de carte prédéfinis qui sont visibles sur l'écran de la carte. Chaque bouton dans la liste a un interrupteur On/Off à côté. Vous pouvez choisir de masquer ou d'afficher les boutons suivants :

    - [Mode 3D](../widgets/map-buttons.md#3d-mode). Pour iOS, le bouton est toujours disponible. Pour Android, il apparaît dans la liste et est disponible pour le réglage si le moteur de rendu de carte [Version 2 (OpenGL)](../personal/global-settings.md#map-rendering-engine) est sélectionné.

    - [Boussole](../widgets/map-buttons.md#display-options). Indique comment la carte est orientée sur l'appareil.  
    3 vues : *Toujours visible*, *Toujours masqué*, *Visible si la carte est tournée*.

    - [Configurer la carte](../map/configure-map-menu.md). Accédez aux options pour modifier le style, les couches et les paramètres supplémentaires de la carte.

    - [Menu](../widgets/map-buttons.md#main-menu). Ouvre le menu principal de l'application pour accéder à toutes les fonctionnalités.

    - [Ma position](../widgets/map-buttons.md#my-position-and-zoom). Centre la carte sur votre position actuelle.

    - [Navigation](../widgets/map-buttons.md#navigation). Essentiel pour la planification d'itinéraire et le démarrage de la navigation.

    - [Rechercher](../widgets/map-buttons.md#search). Ouvre l'outil de recherche pour trouver des lieux.

    - [Zoom avant / arrière](../widgets/map-buttons.md#my-position-and-zoom). Ajuste le niveau de zoom de la carte pour afficher plus ou moins de détails.

Le **menu à trois points** sur l'écran des boutons par défaut contient des actions telles que :

    - *Réinitialiser par défaut*. Vous permet de ramener les paramètres des boutons à leur apparence d'origine.
    - *Copier depuis un autre profil*. Sélectionnez un profil dans la liste pour copier la visibilité et l'apparence des boutons.
    - *Apparence (Android uniquement)*. Offre une variété d'options de personnalisation pour ce type de boutons. Pour modifier l'apparence d'un bouton, appuyez sur le bouton requis dans la liste et sélectionnez l'option [Apparence](#button-appearance).


### Apparence du bouton {#button-appearance}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Apparence du bouton](@site/static/img/widgets/button_appearance_settings_andr.png)

**Accéder à** (pour les Boutons personnalisés) : *<Translate android="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,quick_action_item"/>* → menu à trois points → *<Translate android="true" ids="shared_string_appearance"/>*  
**Accéder à** (pour tous les Boutons par défaut) : *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → menu à trois points → *<Translate android="true" ids="shared_string_appearance"/>*  
**Accéder à** (pour un Bouton par défaut spécifique) : *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → sélectionner un bouton → *<Translate android="true" ids="shared_string_appearance"/>*  

</TabItem>

<TabItem value="ios" label="iOS">  

![Apparence du bouton](@site/static/img/widgets/button_appearance_settings_ios.png)

**Accéder à** (pour les Boutons personnalisés) : *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,custom_buttons,shared_string_quick_actions"/>* → menu à trois points → *<Translate ios="true" ids="shared_string_appearance"/>*
**Accéder à** (pour un Bouton par défaut spécifique) : *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,default_buttons"/>* → sélectionner un bouton → *<Translate ios="true" ids="shared_string_appearance"/>*

</TabItem>

</Tabs>

La fonction *Apparence du bouton* vous permet de personnaliser entièrement l'aspect des boutons sur votre interface de carte. Ces options de personnalisation sont disponibles pour les *Actions rapides (Boutons personnalisés)* et les *Boutons par défaut*, offrant un contrôle complet sur l'apparence de l'interface de la carte et permettant des ajustements précis du design des boutons.

***Options de personnalisation*** :

- **Icône**. Sélectionnez parmi une liste d'icônes qui représentent les actions que vous avez déjà ajoutées, facilitant l'identification des fonctions en un coup d'œil.
- **Rayon des coins**. Ajustez ce paramètre pour changer la forme du bouton, allant de coins carrés et nets à des bords lisses et arrondis.
- **Taille**. Choisissez la taille de bouton qui convient le mieux à votre écran et qui se démarque selon les besoins. 
- **Opacité de l'arrière-plan** (Android) / **Arrière-plan** (iOS) . Contrôlez la visibilité de l'arrière-plan du bouton. Vous pouvez le rendre entièrement visible ou partiellement transparent, ou n'afficher que l'ombre du cadre et l'icône.


## Autre {#other}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_other"/>*

![Page de widgets](@site/static/img/widgets/conf_screen_other_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

Allez à : *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/>* *→ Autre*

![Page de widgets](@site/static/img/widgets/conf_screen_other_ios.png)

</TabItem>

</Tabs>

- [<Translate android="true" ids="display_position"/> / <Translate ios="true" ids="position_on_map"/>](#display-position-location-position-on-screen). [⬇](#display-position-location-position-on-screen)
- [Distance par appui](#distance-by-tap). [⬇](#distance-by-tap)
- [Compteur de vitesse](../widgets/info-widgets.md#speedometer). Affiche la vitesse actuelle basée sur les données GPS et la vitesse limitée basée sur les [données OpenStreetMap](https://wiki.openstreetmap.org/wiki/Key:maxspeed). Les données affichées dépendent également du paramètre de [Tolérance de limitation de vitesse](../navigation/guidance/voice-navigation.md#speed-limit) d'OsmAnd.


### Afficher la position (Position de la localisation sur l'écran) {#display-position-location-position-on-screen}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Page de widgets](@site/static/img/widgets/conf_screen_display_position_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Page de widgets](@site/static/img/widgets/conf_screen_display_position_ios.png)

</TabItem>

</Tabs>

> *Position de la localisation sur l'écran* est le nom de ce paramètre dans la version iOS d'OsmAnd.  

Permet de définir le placement du curseur de *[Ma position](../map/interact-with-map.md#my-position-and-zoom)* sur la carte OsmAnd. Trois options sont disponibles :  

- **<Translate android="true" ids="position_on_map_center"/>**. Le curseur est toujours positionné au centre de l'écran.
- **<Translate android="true" ids="position_on_map_bottom"/>**. *Ma position* est placée légèrement en dessous du centre de l'écran. Ce mode permet de voir plus d'informations sur la carte en avant de votre mouvement, ce qui est utile pendant la navigation.
- **<Translate android="true" ids="shared_string_automatic"/>**. Place *Ma position* en fonction de l'*[Orientation de la carte](../map/interact-with-map.md#map-orientation-modes)* (*Bas* - pour la direction du mouvement, *Centre* - pour toutes les autres).


### Distance par appui {#distance-by-tap}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Distance par appui Android](@site/static/img/widgets/distance_tap_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Distance par appui iOS](@site/static/img/widgets/distance_tap_ios.png)

</TabItem>

</Tabs>

L'outil **Distance par appui** vous permet de mesurer les distances entre des points sur la carte sans utiliser la [Règle de rayon](../widgets/radius-ruler.md#radius-ruler-widget) ou créer un itinéraire.

Il existe deux cas d'utilisation :

- **Distance entre votre position et un point**  
  Appuyez n'importe où sur la carte et une ligne droite apparaîtra depuis votre position actuelle jusqu'au point appuyé, accompagnée d'une étiquette de distance. La ligne reste à l'écran même si vous appuyez ailleurs.

- **Distance entre deux points quelconques**  
  Appuyez simultanément sur deux points de la carte (multi-touch). Une ligne relie les deux points et la distance mesurée est affichée.

Vous pouvez également ajuster la taille du texte de l'étiquette de distance. Allez à : *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_other,map_widget_distance_by_tap,text_size"/>*. Choisissez entre *<Translate android="true" ids="shared_string_normal"/>* (par défaut) et *<Translate android="true" ids="shared_string_large"/>* (1,5× plus grand). Lorsque l'option Grande est sélectionnée, un espacement supplémentaire est automatiquement ajouté entre la ligne et l'étiquette pour une meilleure lisibilité. Les modifications s'appliquent instantanément sans redémarrer l'application.


## Actions {#actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Allez à : *<Translate android="true" ids="shared_string_menu,layer_map_appearance,shared_string_actions"/>*  

![Page de widgets](@site/static/img/widgets/widget_actions_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Allez à : *<Translate ios="true" ids="shared_string_menu,layer_map_appearance"/> → N'importe quel panneau*

![Page de widgets](@site/static/img/widgets/widget_actions_ios.png)  

</TabItem>

</Tabs>

L'accès aux actions supplémentaires dans l'écran Configurer l'écran se fait :

- *Android*. Situé dans l'écran Configurer l'écran en bas de l'écran dans la section *Actions* : *Menu → Configurer l'écran → Actions*.
- *Android / iOS*. Situé sur les écrans de chaque panneau dans le *menu à trois points* dans le coin supérieur droit de l'écran.

Actions disponibles :

- **Réinitialiser par défaut**. Cette fonction vous permet de réinitialiser tous les paramètres aux valeurs par défaut si vous souhaitez recommencer, ou d'utiliser uniquement ceux prédéfinis au démarrage d'OsmAnd.
- **Copier depuis un autre profil**. Cette fonction vous permet d'importer rapidement des paramètres d'un autre profil, de sélectionner ceux requis dans la liste et de copier.


## Changer de profil {#switch-profile}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu Configurer l'écran](@site/static/img/widgets/configure_screen_switch_2_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu Configurer l'écran](@site/static/img/widgets/configure_screen_switch_ios.png)

</TabItem>

</Tabs>

- Pour les appareils **Android**, vous pouvez changer de profil en haut de l'écran d'accueil de Configurer l'écran en utilisant les icônes de profil disponibles.  
- Si vous utilisez un appareil **iOS**, appuyez sur l'icône de profil dans le coin supérieur de l'écran d'accueil de Configurer l'écran et sélectionnez le profil requis dans la liste pour l'activer.  

**À noter** : L'option *Changer de profil* n'affiche pas tous les profils existants, mais seulement ceux qui ont été *activés* dans le menu Paramètres.


## Articles connexes {#related-articles}

- [Boutons de la carte](./map-buttons.md)
- [Widgets d'information](./info-widgets.md)
- [Widgets de navigation](./nav-widgets.md)
- [Règle de rayon et Règle](./radius-ruler.md)
- [Widgets de marqueurs](./markers.md)
- [Action rapide](./quick-action.md)