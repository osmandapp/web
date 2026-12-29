---
source-hash: 9222bd050783de887a3c54574c65c18c918bea05967439b94cda061fbe46e658
sidebar_position: 10
title:  CarPlay
android: false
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

Conduire un véhicule et utiliser son téléphone ou sa tablette en même temps est généralement interdit par la loi pour des raisons de sécurité. [***CarPlay***](https://www.apple.com/ios/carplay/) est un logiciel qui fournit une version adaptée et optimisée de l'application OsmAnd pour une utilisation en toute sécurité au volant, rendant l'accès aux fonctions de navigation de l'application plus facile et plus sûr.

Pour utiliser *CarPlay* sur l'écran de votre véhicule, suivez ces étapes :

1. *CarPlay* n'est pas disponible dans tous les pays. Assurez-vous qu'il est pris en charge dans votre [pays ou région](https://www.apple.com/uk/ios/feature-availability/#applecarplay-applecarplay) et que *CarPlay* est pris en charge par votre [modèle de véhicule](https://www.apple.com/ios/carplay/available-models/).
2. [Connectez votre appareil](https://support.apple.com/en-gb/HT203412) au système multimédia de votre véhicule à l'aide d'un port USB ou sans fil avec le Wi-Fi ou le Bluetooth. Lors de la première connexion, vous devrez peut-être autoriser l'utilisation de *CarPlay* sur votre appareil.
3. Une fois connecté, l'*interface CarPlay* apparaîtra automatiquement sur l'écran de votre véhicule avec toutes les applications disponibles. Si l'*écran d'accueil de CarPlay* n'apparaît pas, sélectionnez le *logo CarPlay* sur l'écran du véhicule.  

### Interface CarPlay {#carplay-interface}

*CarPlay* n'est **pas une réplique directe** de l'application mobile OsmAnd. Il dispose d'une interface simplifiée, axée sur les fonctions de navigation essentielles pour garantir une conduite sûre. Certaines fonctionnalités avancées ne sont pas prises en charge en raison des limitations de la plateforme.

La position des boutons et du widget de navigation dans *CarPlay* correspond au côté de la barre d'état CarPlay. Elle dépend du paramètre **Position du conducteur** (main gauche ou main droite) dans l'unité principale de votre voiture, et non d'un paramètre à l'intérieur de CarPlay ou de l'application OsmAnd.

### Écran de connexion {#connection-screen}

![CarPlay](@site/static/img/navigation/auto-car/car_play_connect_screen.png)

Lorsque votre appareil est connecté à *CarPlay*, la carte sur l'écran de l'application est verrouillée. Il s'agit d'une fonction de sécurité intentionnelle pour garantir que la navigation est contrôlée exclusivement depuis l'écran de la voiture, minimisant ainsi les distractions au volant. Consultez les [questions fréquentes](#common-issues-and-solutions) concernant l'écran de connexion.


### Interaction avec la carte {#interaction-with-the-map}

![Écran CarPlay](@site/static/img/navigation/auto-car/car-play-Interaction(1).png)

*CarPlay* affiche l'interface OsmAnd adaptée à l'écran du système multimédia du véhicule. L'interaction avec la carte est limitée à :

- [Ma position](../widgets/map-buttons.md#my-position-and-zoom). Déplace la partie visible de la carte pour que votre position actuelle soit au centre de l'écran.
- [Zoom](../widgets/map-buttons.md#my-position-and-zoom). Permet de zoomer en avant et en arrière sur la partie visible de la carte.

Pour que la carte reste fluide et réactive pendant les longs trajets, OsmAnd limite automatiquement la fréquence d'images de la carte dans *CarPlay* à 20 FPS (15 FPS sur les écrans de véhicule dont la fréquence de rafraîchissement est de 30 Hz). Cela s'applique également au [Tableau de bord multifonction](#multifunction-dashboard).


## Paramètres de configuration requis {#required-setup-parameters}

![Écran CarPlay](@site/static/img/navigation/auto-car/car-play-select-point-1.png)

- Tout d'abord, vous devez sélectionner et configurer le profil à utiliser lors de la connexion à *CarPlay*. Vous pouvez lire comment configurer un profil dans l'article [Profils (Paramètres)](../personal/profiles).  
    - Un profil pratique pour utiliser *CarPlay* peut être *Conduite*, et le type d'itinéraire peut être [Itinéraire voiture](../navigation/routing/car-based-routing.md).
    - OsmAnd dispose d'un élément distinct [Profil CarPlay](#carplay-profile) pour un accès rapide à la liste des profils disponibles pour la connexion à *CarPlay*.
- Pour qu'OsmAnd fonctionne, [connectez votre appareil iOS](#overview) au système multimédia du véhicule. Pour en savoir plus sur la manière de connecter et de configurer votre appareil, vous pouvez visiter le site web de [**CarPlay**](https://support.apple.com/en-us/HT205634).
- Une fois connecté, vous pouvez définir une destination et démarrer la navigation OsmAnd dans *CarPlay*.  

:::note
Vous pourriez avoir besoin d'une connexion Internet pour utiliser OsmAnd dans *CarPlay*. Si votre appareil a un accès Internet limité, vous pouvez [*précharger ou créer des itinéraires*](../personal/tracks/manage-tracks.md) et les utiliser sans Internet.
:::


### Démarrer la navigation {#start-navigation}

![Écran CarPlay](@site/static/img/navigation/auto-car/car-play-start(1).png)  

1. Pour créer un itinéraire, vous devez choisir le [point d'arrivée de l'itinéraire](#select-a-route-endpoint) sur l'*écran CarPlay* ou dans l'[application OsmAnd](../navigation/setup/route-navigation.md).
2. Vous pouvez utiliser les [instructions vocales](#voice-prompts) pour écouter les directions ou les messages concernant les problèmes sur la route.  
3. Après avoir sélectionné un emplacement, appuyez sur **Démarrer** pour suivre l'itinéraire.
4. Pendant que vous conduisez, l'écran du véhicule affichera les informations OsmAnd sur votre position actuelle sur la carte, les directions de conduite, la distance jusqu'au prochain virage, les voies, l'heure d'arrivée et la distance jusqu'à votre destination.
    ![Écran CarPlay](@site/static/img/navigation/auto-car/car_play_navmode.png)  
5. Si vous souhaitez modifier votre itinéraire ou sélectionner un autre emplacement, vous pouvez appuyer sur le bouton approprié à l'écran.
6. Une fois votre itinéraire terminé, vous pouvez désactiver *CarPlay* en déconnectant l'appareil de votre système multimédia de véhicule.

:::note
Toutes les catégories pour la sélection du **point d'arrivée**, *[Historique](#history), [POI](#poi-categories), [Marqueurs](#map-markers), [Recherche](#search), [Favoris](#favorites), et [Traces](#tracks)* ne peuvent contenir plus d'éléments de liste que ce que votre système multimédia de véhicule permet. Généralement, dans la plupart des véhicules, les listes sont dynamiquement limitées à 12 ou 24 éléments. Cela signifie que la liste dans *CarPlay* peut ne pas être complète. Le nombre total d'éléments et le nombre réel d'éléments affichés sont indiqués sous le nom du dossier.
:::  


### Profil CarPlay {#carplay-profile}

*<Translate ios="true" ids="shared_string_menu,shared_string_settings,carplay_profile"/>*  
![Paramètres généraux Profil par défaut Android](@site/static/img/personal/profiles/CarPlay_ios.png)

Le **profil CarPlay** est un profil spécifique dans l'application OsmAnd pour une utilisation pratique du système audio et vidéo de votre voiture afin d'afficher ces données sur votre téléphone.  

Ce profil est utilisé tant que votre appareil est connecté à *CarPlay*. Appuyez sur le champ *Profil CarPlay* dans le menu *Paramètres OsmAnd* et, dans la liste des [profils activés pour l'utilisation](../personal/profiles.md), sélectionnez le profil avec lequel *CarPlay* sera activé.  

Vous ne pouvez pas sélectionner un profil directement dans *CarPlay* depuis l'écran du véhicule. Sélectionnez d'abord le profil requis sur votre appareil et attachez-y le *Profil CarPlay*. Vous devez sélectionner un profil qui correspond au type de véhicule, tel que *Conduite*, *Camion*, *Voiture*, *Moto* ou *Cyclomoteur*. **L'application activera automatiquement** le *Profil CarPlay* lorsqu'elle sera connectée à un véhicule.

**Pourquoi il est important de sélectionner le profil approprié pour votre type de véhicule.**

- **Sécurité de conduite.** Différents types de transport nécessitent des informations et des paramètres différents lors de la conduite. Par exemple, les chauffeurs de camion peuvent être limités en hauteur, poids et largeur de leurs véhicules, donc le profil *Camion* leur fournit des restrictions et des directives appropriées. Tandis que les cyclistes et les motocyclistes ont besoin d'informations sur les pistes cyclables et les itinéraires, sans les données pour les camions.
- **Utilité et Efficacité.** La navigation doit être personnalisée pour répondre aux besoins d'un mode de transport particulier. Cela permet aux utilisateurs de réduire le temps nécessaire pour trouver des itinéraires optimaux et d'éviter les restrictions de circulation inutiles.


## Sélectionner un point d'arrivée {#select-a-route-endpoint}

Vous pouvez sélectionner des [POI](../map/point-layers-on-map.md#points-of-interest-pois) préalablement définis et ajoutés, ou des [Favoris](../personal/favorites.md), ou des [Marqueurs](../personal/markers.md) comme point de destination. Il est également possible de sélectionner une [Trace](../personal/tracks/index.md) enregistrée ou téléchargée pour l'itinéraire, d'utiliser la [Recherche](../search/index.md), ou de sélectionner une destination à partir de l'[Historique](../search/search-history.md) des itinéraires.

1. Si vous souhaitez qu'un emplacement particulier sur la carte soit un point d'arrivée, sélectionnez la catégorie de points appropriée dans la liste, [POI](#poi-categories), [Favoris](#favorites), ou [Marqueurs sur la carte](#map-markers).  
  
    - Toutes les catégories ne peuvent contenir plus d'éléments de liste que ce que votre système multimédia de véhicule permet. Cela signifie que la liste dans *CarPlay* pourrait être incomplète, et tous les autres dossiers ne sont disponibles que dans l'application OsmAnd sur votre appareil.
    - Le dossier [Dernière modification](#folder-last-modified) contient une liste des destinations récentes, triées par date d'ajout ou de modification.
    - La liste de tous les autres dossiers est triée par la mise à jour la plus récente, les nouveaux dossiers étant en haut de la liste. Il n'est pas possible de changer leur ordre manuellement.
    - La liste des points dans les dossiers est triée par la distance qui les sépare, en commençant par le plus proche. Chaque point a un nom ou des coordonnées, une icône de forme (couleur et icône définies par défaut ou choisies par vous dans l'application OsmAnd), et la distance entre le point de la position actuelle et celui-ci.
2. Sélectionnez la catégorie [Historique](#history) pour trouver l'une des destinations récentes qui sont stockées dans la mémoire de l'appareil.
3. Sélectionnez [Recherche](#search) pour entrer une destination à partir des catégories de recherche disponibles.

:::note
Pendant la conduite, les points sélectionnés peuvent être [annoncés](#voice-prompts) lorsque vous vous en approchez ou les dépassez. Consultez les paramètres des [Instructions vocales](../navigation/guidance/voice-navigation.md) dans l'article approprié pour configurer les notifications vocales.
:::


### Historique {#history}

![Écran CarPlay](@site/static/img/navigation/auto-car/car_play_history.png)  

Dans la **catégorie Historique**, vous pouvez sélectionner une destination dans une liste de points d'arrivée.

- Ils sont triés par utilisation la plus récente, en commençant par les plus récents.
- Cela peut être pratique pour un accès rapide aux itinéraires fréquemment utilisés.
- Pour savoir comment utiliser ou supprimer une destination, lisez l'article [Historique de recherche](../search/search-history.md).


### Catégories de POI {#poi-categories}

<table class="image">
    <tr>
        <td><img src={require('@site/static/img/navigation/auto-car/car_play_poi_1.png').default} alt="CP"/></td>
        <td><img src={require('@site/static/img/navigation/auto-car/car_play_poi.png').default} alt="CP"/></td>
    </tr>
</table>

Les *POI (Points d'Intérêt)* sont un type de points qui identifient des lieux ou des objets sur la carte qui sont importants ou intéressants pour les utilisateurs. Ils sont mis en évidence par des icônes spéciales fournies dans les [paramètres d'OsmAnd](../map/point-layers-on-map.md#poi-types) et triés en groupes.  

Pour construire un itinéraire vers un *POI* dans *CarPlay*, suivez ces étapes :

1. Sélectionnez le *POI* nécessaire dans la liste des catégories disponibles, ou entrez le nom du POI en utilisant la [Recherche](#search).
2. OsmAnd calcule l'itinéraire et l'affiche sur l'*écran CarPlay*. Appuyez sur le bouton **Démarrer** pour commencer la navigation vers cet emplacement.
3. Selon les paramètres de votre application OsmAnd et de votre véhicule, vous pouvez recevoir des [instructions vocales](#voice-prompts) pour vous guider jusqu'à votre destination.
4. Lorsque vous arrivez à l'emplacement, l'application vous notifiera que vous avez atteint le *POI*.


### Favoris {#favorites}

![Écran CarPlay](@site/static/img/navigation/auto-car/car-play-favorites.webp)  

Les **Favoris** sont l'une des fonctionnalités d'OsmAnd qui vous permettent de prendre une sorte de notes sur la carte.

- En utilisant **CarPlay**, vous ne pouvez pas ajouter ou modifier des *Favoris*, seulement utiliser ceux qui existent déjà.
- La liste des [Favoris](../personal/favorites.md#manage-favorites) se trouve dans l'application OsmAnd *Menu → Mes lieux → Favoris*.
- Si vous souhaitez les utiliser pour la navigation, configurez tout ce dont vous avez besoin avant de connecter l'appareil à votre système multimédia de véhicule.  

La liste *Favoris* dans *CarPlay* commence par le point [<Translate ios="true" ids="favorite_home_category"/>](../personal/favorites.md#special-favorites-personal), s'il est défini. Appuyez dessus pour créer un itinéraire vers le domicile en une seule étape. En dessous se trouvent le dossier [<Translate ios="true" ids="sort_last_modified"/>](#folder-last-modified), le dossier *<Translate ios="true" ids="personal_category_name"/>*, puis tous les autres dossiers par ordre alphabétique.


### Marqueurs sur la carte {#map-markers}

![Écran CarPlay](@site/static/img/navigation/auto-car/car-play-markers(1).png)  

- Pour définir votre destination finale comme un *Marqueur sur la carte*, vous devez d'abord créer le nombre requis de marqueurs dans l'application OsmAnd sur votre appareil avant de le connecter au système multimédia du véhicule.
- Les *Marqueurs* doivent être disponibles dans la liste *Menu → Marqueur sur la carte*.
- Ceci est décrit plus en détail dans l'article [Marqueurs](../personal/markers.md).  


### Traces {#tracks}

![Écran CarPlay](@site/static/img/navigation/auto-car/car-play-tracks(1).png)  

Pour construire un itinéraire vers une destination, vous pouvez sélectionner une trace existante disponible dans l'application OsmAnd. La trace peut être [téléchargée](../personal/tracks/manage-tracks.md#import) à l'avance, utilisée comme [enregistrée](../plugins/trip-recording.md) ou créée dans [Planifier un itinéraire](../plan-route/create-route.md).  

Dans la liste des traces du *Menu → Mes lieux → [Traces](../personal/tracks/manage-tracks.md)*, sélectionnez celle requise avant de vous connecter au système multimédia du véhicule, et l'itinéraire se construira jusqu'au début de la trace ou affichera la direction actuelle le long de la trace.  

Les traces peuvent également être sélectionnées directement sur l'écran du véhicule dans *CarPlay*. Elles sont organisées dans les dossiers que vous avez créés, et pour un accès facile et rapide aux traces récemment ouvertes, il existe un dossier spécial [Dernière modification](#folder-last-modified).


### Recherche {#search}

![Écran CarPlay](@site/static/img/navigation/auto-car/car-play-search(1).png)  

Aller à **Recherche** vous donne un accès rapide à une liste de l'[historique des destinations](#history) récentes. De même avec le [Menu de navigation](../navigation/setup/route-navigation.md#navigation-menu), où toutes les méthodes de destination d'OsmAnd telles qu'une adresse, des POI ou des coordonnées sont collectées.  

Vous pouvez utiliser l'*outil de recherche* pour trouver l'endroit requis sur la carte pour la planification d'itinéraire à partir de n'importe quelle catégorie de recherche disponible.

- [Adresse](../search/search-address.md). Commencez à taper l'adresse dans le champ de recherche.
- [POI](../search/search-poi.md) et [POI personnalisés](../search/search-poi.md). La liste des noms similaires à proximité affichera également des POI ou leurs catégories.
- [Recherche par coordonnées](../search/search-address#coordinates-search). Entrez les coordonnées pour trouver le point sur la carte.

:::note
Vous pouvez sélectionner un bâtiment spécifique en recherchant par un nom de rue et en le sélectionnant dans la boîte de recherche de *CarPlay*. Sachez que la liste des résultats est limitée à 25 éléments. Donc, si le bâtiment que vous attendez est manquant, vous devez taper le numéro du bâtiment.
:::


### Priorités de la recherche d'adresse {#address-search-priorities}

La fonction de recherche de CarPlay donne la priorité aux rues et aux numéros de bâtiment lors de la **recherche d'adresses**.

- Les rues et les numéros de bâtiment sont affichés en premier lorsque vous recherchez une adresse. Cela garantit que les informations d'adresse pertinentes sont affichées avant d'autres lieux tels que des routes ou des gares.
- Lorsque vous recherchez une ville, les rues de la ville sont affichées en premier, suivies des numéros de bâtiment de ces rues.


### Dossier Dernière modification {#folder-last-modified}

![Écran CarPlay](@site/static/img/navigation/auto-car/car_play_last_modified.png)

Les catégories *Favoris* et *Traces* ont un dossier spécial **Dernière modification**. Étant donné que la liste dans ces catégories peut être très grande car elle contient tous vos favoris ou traces existants, ce dossier est nécessaire pour un accès facile et rapide à vos destinations les plus récentes.


## Fonctionnalités supplémentaires {#additional-features}

En plus des fonctionnalités de base de l'application OsmAnd dans *CarPlay* qui fournissent une navigation pratique dans votre véhicule, il existe un certain nombre de fonctionnalités supplémentaires qui améliorent votre expérience et rendent la navigation plus personnalisée, confortable et efficace.  


### Instructions vocales {#voice-prompts}

Le guidage vocal pour *CarPlay* est l'une des fonctionnalités de navigation les plus utiles d'OsmAnd, fournissant des indications en temps réel et permettant au conducteur de rester concentré sur la route. Les instructions vocales indiquent clairement les virages, les directions et autres instructions de navigation, garantissant une utilisation plus sûre et plus confortable du système de navigation.  

Lorsque les instructions vocales sont diffusées, OsmAnd ajuste l'audio de fond en fonction de son type. Avec l'option *<Translate ios="true" ids="pause_spoken_audio"/>* activée, le contenu audio parlé, tel que les podcasts et les livres audio, est mis en pause pendant les instructions de navigation, tandis que la lecture de musique se poursuit avec un volume réduit. Lorsque l'option *<Translate ios="true" ids="pause_spoken_audio"/>* est désactivée, le contenu audio parlé et la musique continuent de jouer avec un volume réduit.  

Pour configurer les instructions vocales selon le profil sélectionné, vous devez le faire avant de commencer un itinéraire dans l'application OsmAnd sur votre appareil, voir l'article [Instructions vocales / Notifications](../navigation/guidance/voice-navigation.md#voice-settings). Par exemple, pour activer Mettre en pause l'audio parlé, allez à : *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,routing_settings_2,voice_announces,pause_spoken_audio"/>*


### Alertes de navigation {#navigation-alerts}

![Alerte manquante](@site/static/img/navigation/auto-car/missing_alert_carplay.webp) ![Alerte privée](@site/static/img/navigation/auto-car/private_alert_carplay.webp)

Des alertes utiles sont automatiquement affichées avant le démarrage de la navigation lorsqu'une action supplémentaire est requise pour calculer l'itinéraire. Ces alertes vous aident à résoudre les problèmes d'itinéraire avant le début de la navigation.

**Cartes manquantes ou obsolètes**

Si certaines cartes hors ligne requises pour calculer l'itinéraire sont manquantes ou obsolètes, une alerte s'affiche. Vous pouvez choisir l'une des options suivantes :
- **Utiliser les cartes téléchargées**. Calculez l'itinéraire en utilisant les cartes actuellement disponibles sur votre appareil.
- **Afficher sur le téléphone**. Ouvrez l'écran de téléchargement de cartes sur votre iPhone pour télécharger ou mettre à jour les cartes requises. Une fois les cartes téléchargées, vous pouvez relancer la navigation.
- **Annuler**. Fermez l'alerte sans démarrer la navigation.

**Avertissement d'accès privé**

Si l'itinéraire nécessite l'utilisation d'une route privée pour atteindre votre destination, un avertissement s'affiche : *Autoriser l'utilisation d'une route privée pour atteindre votre destination ?* Vous pouvez choisir :
- **Autoriser**. Poursuivre l'itinéraire en utilisant la route privée.
- **Annuler**. Fermez l'alerte et revenez à l'écran précédent, où vous pouvez modifier la destination ou poursuivre une autre action.


### Widget d'alerte à l'écran {#screen-alert-widget}

![Écran CarPlay](@site/static/img/navigation/auto-car/car-play-screen-alert(1).png)  

Ce widget d'information combine des types d'alertes tels que **Passages piétons** et **Limitation de vitesse**.

- Les types d'alertes ont une apparence différente, qui dépend de la **<Translate android="true" ids="driving_region"/>**  et peuvent être configurés dans *<Translate android="true" ids="shared_string_menu,configure_profile,routing_settings_2,screen_alerts"/>*.
- Dans *CarPlay*, il n'est pas possible de définir l'affichage des alertes, vous devez configurer le widget dans l'application avant de démarrer la navigation et de connecter votre appareil au véhicule.
- Pour une description détaillée des types d'alertes, consultez [cet article](../widgets/nav-widgets.md#alert-types).
- Pour configurer les alertes à l'écran pour les profils disponibles, consultez l'article [Paramètres de navigation](../navigation/guidance/navigation-settings.md#screen-alerts).


### Compteur de vitesse {#speedometer}

![Écran CarPlay](@site/static/img/navigation/auto-car/speedometer_carplay_2_ios.png)

Le widget **Compteur de vitesse** est un élément d'interface intégré qui affiche la *vitesse actuelle* à l'aide des données GPS et la *limitation de vitesse* de la [base de données OSM](https://wiki.openstreetmap.org/wiki/Key:maxspeed) et des [paramètres OsmAnd](../navigation/guidance/voice-navigation.md#speed-limit) sur l'écran du système multimédia du véhicule. Lorsque votre vitesse actuelle approche la tolérance de limitation de vitesse configurée ou dépasse la limitation de vitesse, le widget change d'apparence (couleurs) pour fournir un avertissement. Le changement d'apparence peut être animé.

- Le **widget Compteur de vitesse** est [*dépendant du profil*](../personal/profiles.md), donc si vous modifiez les paramètres pour un profil, ils ne seront pas appliqués à un autre.
- Il n'y a pas d'option pour définir l'affichage du *Compteur de vitesse* directement dans *CarPlay*. Vous devez le configurer pour le [profil de navigation](#carplay-profile) sélectionné dans l'application OsmAnd avant de démarrer la navigation et de connecter votre appareil au véhicule.
- Pour plus d'informations sur la manière d'ajouter et de configurer le widget *Compteur de vitesse* à l'affichage, veuillez lire l'[article sur les widgets d'information](../widgets/info-widgets.md#speedometer).


### Apparence de la carte (3D) {#map-appearance-3d}

![CarPlay](@site/static/img/navigation/auto-car/car_play_3.png)

L'application OsmAnd vous permet d'utiliser la vue de la carte en 3D sur l'*écran CarPlay* pour afficher votre itinéraire et votre navigation.

- Le **bouton 3D / 2D** est affiché sur l'*écran CarPlay*.
- Vous pouvez basculer entre les modes de carte 3D / 2D en appuyant sur ce bouton.


### Tableau de bord multifonction {#multifunction-dashboard}

![CarPlay](@site/static/img/navigation/auto-car/car_play_4.png)

L'application OsmAnd peut être ouverte et utilisée pour naviguer dans *CarPlay* sur l'écran du système multimédia du véhicule simultanément avec des applications de musique, de messagerie ou d'autres notifications.

- Configuration du tableau de bord multifonction sur un téléphone connecté à *CarPlay* ou sur l'écran de votre système de véhicule.
- Trouvez le bouton Multi-fenêtres et activez-le.


### Terminer la navigation {#finish-navigation}

![Terminer la navigation](@site/static/img/navigation/auto-car/finish_navigation_carplay_new.png)

Lorsque la navigation est terminée dans CarPlay, OsmAnd affiche un dialogue **« Vous êtes arrivé »** sur l'écran du véhicule. Ce dialogue utilise la même logique de détection d'arrivée que l'application mobile et fournit un accès rapide aux actions courantes après avoir atteint votre destination.

Actions disponibles :
- **<Translate ios="true" ids="context_menu_item_add_parking_point"/>**. Enregistre votre position actuelle comme emplacement de stationnement et place un marqueur de stationnement sur la carte.
- **<Translate ios="true" ids="find_parking"/>**. Ouvre l'écran de Recherche avec la catégorie Stationnement pré-sélectionnée pour vous aider à trouver des options de stationnement à proximité.
- **<Translate ios="true" ids="recalculate_route"/>**. Construit un nouvel itinéraire vers la destination originale si vous souhaitez continuer la navigation.
- **<Translate ios="true" ids="finish_navigation"/>**. Met fin à l'itinéraire actuel et ramène OsmAnd à l'état par défaut de la carte.

Si CarPlay est déconnecté pendant que la navigation est active, OsmAnd applique une logique supplémentaire sur l'iPhone :
- Si la distance jusqu'à la destination est inférieure à 100 m, la navigation est automatiquement terminée et le profil par défaut est restauré. Dans ce cas, la notification « Vous êtes arrivé » n'est pas affichée sur l'écran du téléphone.
- Si la vitesse actuelle est inférieure à 1 m/s (par exemple, lors d'un arrêt à une station-service), la navigation est mise en pause. La navigation reprend automatiquement lorsque CarPlay est reconnecté.

## Paramètres {#settings}

### Annoncer les messages texte entrants {#announce-incoming-text-messages}

Vous pouvez modifier les paramètres de notification pour l'application OsmAnd dans les paramètres système de votre appareil. Appuyez sur *CarPlay*, puis sélectionnez l'un des éléments suivants :

- *Annoncer les nouveaux messages*
- *Rendre les nouveaux messages silencieux*
- *Mémoriser le réglage précédent*

Vous pouvez également activer ou désactiver l'annonce des messages directement dans *CarPlay*. Lisez comment la gestion des notifications est implémentée sur [iOS](https://support.apple.com/en-us/HT201925#:~:text=Go%20to%20Settings%20and%20tap,in%20the%20scheduled%20notification%20summary.) et [CarPlay](https://support.apple.com/en-gb/guide/iphone/iph9c8438165/ios).

### Mode de la carte {#map-mode}

![Mode de la carte](@site/static/img/navigation/auto-car/map_mode_carplay.webp) ![Mode de la carte](@site/static/img/navigation/auto-car/map_mode_carplay_2.webp)

OsmAnd vous permet de configurer l'apparence de la carte pour *CarPlay* indépendamment du mode de la carte sur votre téléphone. Pour ouvrir ce paramètre, appuyez sur le bouton *Paramètres* (icône d'engrenage à côté du bouton de déplacement) dans la barre de navigation de *CarPlay*, puis sélectionnez *Mode de la carte*. Le bouton est disponible pendant la navigation sur la carte, dans l'aperçu du trajet et pendant la navigation. Le mode sélectionné est affiché à côté de l'élément *Mode de la carte*.

Vous pouvez choisir l'un des modes d'apparence suivants :
- **Apparence du véhicule** — L'apparence de la carte suit le style d'affichage propre au véhicule, selon le réglage Apparence de *CarPlay* sur votre iPhone (*Automatique* ou *Toujours sombre*) et l'heure de la journée. Lorsque *Toujours afficher les cartes sombres* est activé dans ce réglage, la carte reste toujours en mode sombre, quel que soit l'état des phares du véhicule ou l'heure de la journée. Ce mode est utilisé par défaut.
- **Jour** — La carte utilise toujours le thème clair dans *CarPlay*, quels que soient les réglages d'apparence du véhicule.
- **Nuit** — La carte utilise toujours le thème sombre dans *CarPlay*, quels que soient les réglages d'apparence du véhicule.
- **Lever/coucher du soleil** — La carte bascule automatiquement entre les thèmes clair et sombre selon les heures calculées de lever et de coucher du soleil pour votre position actuelle.

**Note :** Le paramètre Mode de la carte dans *CarPlay* n'affecte que l'apparence de la carte dans *CarPlay*. Il ne modifie pas le Mode de la carte sur l'écran de votre téléphone. Le Mode de la carte sur votre téléphone ne modifie pas non plus la carte de *CarPlay*. Tous les éléments de la carte sur l'écran *CarPlay*, y compris les icônes de POI, la ligne d'itinéraire et le marqueur de position, suivent le Mode de la carte de *CarPlay*. Ce paramètre est commun à tous les profils et est conservé après la reconnexion de *CarPlay* ou le redémarrage de l'application.

### Orientation de la carte {#map-orientation}

![Orientation de la carte](@site/static/img/navigation/auto-car/map_orientation_carplay.webp)

Le paramètre *Orientation de la carte* définit comment la carte pivote sur l'écran *CarPlay*. Pour ouvrir ce paramètre, appuyez sur le bouton *Paramètres* dans la barre de navigation de *CarPlay*, puis sélectionnez *Orientation de la carte*. L'orientation actuelle est affichée dans le texte de détail de la ligne.

Vous pouvez choisir l'un des modes d'orientation suivants :
- **Rotation manuelle** — La carte ne pivote pas automatiquement.
- **Direction du mouvement** — La carte pivote pour suivre votre direction de déplacement.
- **Direction de la boussole** — La carte pivote pour suivre la boussole de l'iPhone, de sorte que le nord de la carte corresponde au vrai nord.
- **Nord en haut** — Le nord reste toujours en haut de l'écran.

**Note :** L'orientation de la carte est un paramètre de profil partagé entre *CarPlay* et l'application OsmAnd sur votre iPhone. Une modification effectuée sur un écran s'applique à l'autre. Pour plus de détails, consultez l'article [Modes d'orientation de la carte](../widgets/map-buttons.md#map-orientation-modes).

### Position de la localisation dans CarPlay {#location-position-in-carplay}

L'application OsmAnd pour *CarPlay* vous permet d'ajuster la position de l'indicateur de localisation actuelle sur l'écran pour éviter de superposer l'itinéraire et d'autres détails importants de la carte.

**Comment changer la position de l'indicateur :**

- Allez dans *Menu → Configurer l'écran → Autre → [Position de la localisation à l'écran](../widgets/configure-screen.md#display-position-location-position-on-screen)*.
- Sélectionnez votre placement préféré :
    - **Automatique (par défaut)**. L'application décale automatiquement la position de l'indicateur pour le mode de navigation ou le déplacement libre.
    - **Centre**. L'indicateur est placé au centre de l'écran, adapté à la navigation standard.
    - **Bas**. L'indicateur est positionné plus près du bas de l'écran, ce qui facilite l'observation des objets environnants et des intersections complexes.


### Problème de contrôle du volume {#volume-control-issue}

Parfois, *CarPlay* ne se connecte pas, ou vous n'entendez tout simplement rien même s'il est connecté. D'autres fois, l'application OsmAnd ne s'ouvre pas correctement dans *CarPlay*. Solutions possibles :  

1. Dans la plupart des cas, tous les **signaux** restent à un volume constant et plein, séparément des paramètres de lecture audio en même temps. Pour modifier le volume des instructions de navigation d'OsmAnd lors de l'utilisation de *CarPlay*, allez dans *Configuration → Voix → Volume de la voix* sur l'écran du système multimédia du véhicule.  
2. Redémarrez l'appareil.
3. Assurez-vous que *CarPlay* est activé sur votre iPhone. Pour ce faire :
   - Allez dans les paramètres de votre téléphone, puis dans *Général*.
   - Allez dans *CarPlay* dans les Paramètres généraux et sélectionnez *Mes voitures*. Ici, vous pouvez personnaliser votre voiture en l'oubliant ou en vous y reconnectant.
4. Assurez-vous que votre Bluetooth est connecté.
5. Vérifiez le câble USB.
6. Mettez à jour votre système d'exploitation régulièrement.
7. Vérifiez que *CarPlay* est pris en charge dans votre [région](https://www.apple.com/uk/ios/feature-availability/#applecarplay-applecarplay).
8. Si vous utilisez un VPN sur votre iPhone, cela peut empêcher *CarPlay* de fonctionner. Essayez de désactiver le VPN et voyez si cela aide *CarPlay* à fonctionner.


## Articles connexes {#related-articles}

- [Profils (Paramètres)](../personal/profiles.md)
- [Importer / Exporter](../personal/import-export.md)

### Problèmes courants et solutions {#common-issues-and-solutions}

1. Questions fréquentes sur l'écran de connexion :
    - *Pourquoi ne puis-je pas contrôler l'application depuis mon téléphone lorsqu'il est connecté à CarPlay ?*  
        Pour des raisons de sécurité, l'écran de l'application OsmAnd sur votre téléphone est verrouillé lorsqu'il est connecté à CarPlay. Vous ne pouvez interagir avec l'application que via l'écran de la voiture.
    - *Puis-je désactiver l'écran verrouillé et utiliser l'application sur mon téléphone ?*  
        Non, CarPlay impose cette restriction pour éviter les distractions au volant.
    - *Que dois-je faire si mon téléphone et l'écran de la voiture semblent déconnectés ?*  
        Assurez-vous que votre appareil est correctement connecté via USB ou Bluetooth.  
        Redémarrez le système d'infodivertissement de votre voiture et l'application OsmAnd si la connexion est instable.