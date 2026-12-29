---
source-hash: 08b7dc41984ceb8233706355b4691209c15d17a0430de1562a11cb1adcc40045
sidebar_position: 3
sidebar_label: Carte
title: Carte globale sur le site web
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


:::info
The *[osmand.net/map](https://osmand.net/map/)* site is currently being developed and tested.  
**Therefore, the layout and operation of some functions on the site may be different from those described in this article.**

We created the [Discussion theme](https://github.com/osmandapp/OsmAnd/discussions/16567) on our GitHub so you can leave feedback there.
:::
-->


## Aperçu {#overview}

La carte web d'OsmAnd est une carte mondiale basée sur les données d'[OpenStreetMap (OSM)](https://www.openstreetmap.org/). Elle permet aux utilisateurs de visualiser leurs propres données, telles que les traces et les favoris, de créer des itinéraires de navigation pour n'importe quel profil, et d'accéder à des fonctionnalités supplémentaires comme la météo, les traces GPX publiques, les POI et les images Wikimedia. Explorez et personnalisez votre expérience des données directement dans votre navigateur.

![OsmAnd Web complet](@site/static/img/web/web_map_all.png)


## Menu contextuel de la carte {#map-context-menu}

Pour l'ouvrir, faites un clic droit n'importe où sur la carte. Ce menu comprend les actions suivantes :

<!--
- **Where am I** – Quickly find your current location on the map. This feature displays the nearest addresses to the selected point on the map.
-->

- **Ouvrir la météo** – Accédez au [Menu Météo](../web/web-weather.md) pour voir les détails météorologiques.
- **Créer un nouvel itinéraire** – Ouvre l'outil [*Planifier un itinéraire*](../web/web-navigation.md) avec l'emplacement sélectionné comme point de départ ou de destination.
- **Ajouter un favori** – Permet de créer et d'enregistrer un [favori](../web/web-favorites.md#favorites-actions) à n'importe quel point de la carte pour un accès facile.
- **Itinéraire depuis** – Définit le point sélectionné comme [lieu de départ](../web/web-navigation.md#start-a-route) pour la navigation.
- **Itinéraire vers** – Définit le point sélectionné comme [destination pour la navigation](../web/web-navigation.md#start-a-route).
- **Copier les coordonnées** – Copie les coordonnées du point sélectionné pour une utilisation externe.
- **Afficher les régions** – Affiche les régions associées à l'emplacement sélectionné.

<!--
- **Add pin** – Places a pin to mark a location on the map. ([Example](https://osmand.net/map/?pin=37.546483,-77.446446#15/37.5458/-77.4470))

![Map Context menu](@site/static/img/web/map_context_menu.png)

Add pin option will be added back once it becomes available again.
-->

![Menu contextuel de la carte](@site/static/img/web/map_context_menu_2_new.png)


## Objet sélectionné {#selected-object}

Lorsqu'un objet sur la carte (tel qu'un POI, un favori ou un point de navigation) est sélectionné, il est mis en évidence avec une épingle plus grande. Un seul objet peut être sélectionné à la fois.

Si l'objet sélectionné est déjà visible à l'écran, la carte ne se déplace pas. S'il est en dehors de la vue actuelle, la carte se centre sur lui sans changer le niveau de zoom.

Le marqueur sélectionné reste visible lors du zoom sur la carte.

Les marqueurs à proximité peuvent être masqués pour rendre l'objet sélectionné plus facile à voir.

Lorsque le type de carte [OsmAnd vector (interactif)](#map-type) est activé, vous pouvez sélectionner des objets directement sur la carte, y compris les POI, les bâtiments, les numéros de maison et les arrêts de transport public. Lorsque vous passez la souris sur un objet sélectionnable, le pointeur se transforme en main pointée. Les objets sans nom ni icône, tels que les routes et les sentiers sans nom, ne peuvent pas être sélectionnés.

La sélection d'un objet ouvre son panneau de détails :

- **POI** — le panneau affiche les mêmes informations et actions rapides que dans les résultats de [Recherche](web-search.md) et la [superposition de POI](#poi-overlay).
- **Objet sans données POI** — par exemple, un bâtiment ou un numéro de maison. Le panneau affiche le type d'objet, l'adresse et les coordonnées.
- **Arrêt de transport public** — le panneau peut également inclure la section Itinéraires avec le filtre de type de transport, comme décrit dans [Arrêts de transport](#transport-stops).

Si plusieurs objets sont situés au point sélectionné, le panneau les affiche un par un. Utilisez les flèches à côté du bouton de fermeture pour basculer entre eux. La flèche de retour apparaît à partir du deuxième objet, et la flèche avant est inactive sur le dernier.

![Objet sélectionné](@site/static/img/web/selected_object_favorite.png) ![Objet sélectionné](@site/static/img/web/several_objects.webp)



## Menu Configurer la carte {#configure-map-menu}

Le menu Configurer la carte vous permet de gérer les paramètres d'affichage des données cartographiques, telles que les couches de POI, les favoris, les traces, les courbes de niveau, le terrain et le type de carte. Ce menu est disponible après vous être connecté à votre compte OsmAnd. Pour l'ouvrir, cliquez sur le bouton dans le **coin supérieur gauche** ou accédez-y via le **Menu**.

- [Superposition de POI...](#poi-overlay). Permet de choisir et d'afficher les catégories de POI nécessaires sur la carte.
- [Favoris](#favorites). Active ou désactive l'affichage des favoris sur la carte.
- [Traces](#tracks). Contient les traces GPX visibles sur la carte.
- [Arrêts de transport](#transport-stops). Active ou désactive l'affichage des arrêts de transport public sur la carte. 
- [Courbes de niveau](#contour-lines). Active ou désactive l'affichage des courbes de niveau sur la carte.
- [Terrain](#terrain). Active ou désactive le schéma de couleurs du terrain sur la carte.
- [OsmAnd vector (interactif) / OsmAnd raster (tuiles)](#map-type). Affiche le type de carte actuellement utilisé et permet de basculer entre la carte vectorielle et raster.

![Menu Configurer la carte](@site/static/img/web/configure_map_web_new_2.webp)


### Superposition de POI {#poi-overlay}

La fonctionnalité de superposition de POI vous permet d'afficher les points d'intérêt (POI) sur la carte par catégories sélectionnées. Cela est utile lorsque vous souhaitez parcourir des lieux directement sur la carte.

Pour ouvrir la superposition : *Menu Configurer la carte → Superposition de POI*... La liste de superposition contient 18 catégories. Vous pouvez activer une catégorie ou activer plusieurs catégories dans n'importe quelle combinaison. Lorsque au moins une catégorie est activée, la superposition fournit une action **Désélectionner tout** pour effacer la sélection d'un coup.

**Note :** Si vous recherchez un lieu spécifique, vous pouvez également utiliser la [**section Rechercher**](web-search.md) sur la carte.

Une fois les POI affichés, la sélection d'un marqueur POI sur la carte ouvre son panneau de détails qui montre les informations disponibles pour cet objet. Selon le POI, cela peut inclure : nom du lieu et type, adresse, champs de contact, identifiants liés à OSM et coordonnées, liens de référence (Wikipedia, Wikidata), lorsqu'ils sont présents. 

Pour les POI qui ont des photos en ligne, le panneau de détails affiche un bloc Photos en ligne avec des miniatures. Afficher tout ouvre une vue galerie avec la liste complète des photos. Dans le visualiseur de photos, OsmAnd Web affiche les métadonnées des photos lorsqu'elles sont disponibles, y compris : date, auteur, licence et description.

Dans le panneau de détails du POI, des actions rapides sont disponibles à partir des boutons d'action :
- *Ajouter aux favoris* — enregistre le POI dans vos favoris.
- *Partager* — génère un lien partageable qui ouvre directement le POI dans OsmAnd Web. Le lien inclut le nom du POI, le type et les coordonnées (épingle).
- *Itinéraire depuis* — définit le POI sélectionné comme point de départ et ouvre le panneau Itinéraire pour que vous puissiez choisir une destination et un profil.
- *Navigation* — définit le POI sélectionné comme point de destination pour la navigation.

![Menu des POI](@site/static/img/web/poi_categories.png) ![Menu des POI](@site/static/img/web/poi_photo_new.png)


### Favoris {#favorites}

En un clic, vous pouvez activer ou désactiver les favoris sur la carte. Cependant, seuls les favoris avec l'option [**Afficher sur la carte activée**](../web/web-favorites.md#manage-favorites) seront affichés.


### Traces {#tracks}

Cette section contient une liste de vos [**traces GPX visibles sur la carte**](../web/web-tracks.md#visible-on-the-map) et des traces **Récemment visible**.

- Vous pouvez activer ou désactiver les traces directement.  
- Activez ou désactivez les traces depuis la liste **Récemment visible**.  

Chaque trace a un menu (⋮) avec les commandes suivantes :

- **Masquer la trace** : Masque la trace actuellement visible de la carte.  
- **Rendre la trace visible** : Affiche une trace de la liste Récemment visible sur la carte.  
- **Apparence** : Ouvre le panneau Apparence pour une trace d'OsmAnd Cloud. Sous cet élément, le menu affiche les couleurs récemment utilisées. Cliquez sur une couleur pour l'appliquer à la trace.
- **Renommer** : Vous permet de renommer la trace pour une identification plus facile.  
- **Dupliquer** : Crée une copie de la trace.
- **Partager** : Ouvre l'écran de partage (identique à celui pour les [Favoris](../web/web-favorites.md#share)).
- **Télécharger** : Enregistre la trace sur votre appareil local.  
- **Supprimer** : Supprime définitivement la trace de la liste.

Lorsque vous ouvrez une trace, un panneau avec une barre d'actions supérieure est affichée. La barre montre le nom de la trace et fournit un accès rapide aux actions. En plus des commandes du menu à trois points, la barre supérieure inclut **Modifier** et **Apparence**. Pour les traces d'OsmAnd Cloud, Apparence ouvre un panneau où vous pouvez modifier la couleur et la largeur de la trace (*Fine*, *Moyenne*, *Épaisse* ou *Personnalisée* de 1 à 24) et activer ou désactiver les *Flèches de direction* et les *Icônes de départ et d'arrivée*. La carte affiche un aperçu des changements. Cliquez sur **Appliquer** pour les enregistrer. **Réinitialiser par défaut** rétablit les valeurs du fichier GPX ; cliquez sur **Appliquer** pour les enregistrer.

Le panneau de la trace inclut les onglets suivants :

- Aperçu — affiche les informations générales sur la trace.
- Trace — actuellement non implémenté.
- Points — affiche les points de passage et les points de route regroupés par type.

![Menu Configurer la carte, Traces](@site/static/img/web/configure_map_track_new.webp) ![Menu Configurer la carte, Traces](@site/static/img/web/configure_map_track_2_new.webp)

### Arrêts de transport {#transport-stops}

L'option **Arrêts de transport** vous permet d'afficher les arrêts de transport public directement sur la carte. Lorsque activée, les marqueurs d'arrêt apparaissent sur la carte, représentant les emplacements où s'arrêtent les itinéraires de transport public. La sélection d'un arrêt de transport ouvre un panneau contextuel avec des informations sur cet arrêt et les itinéraires de transport qui y passent. Le panneau d'arrêt contient plusieurs sections.

**1. Informations sur l'arrêt**

La section supérieure affiche les informations de base sur l'arrêt sélectionné, y compris son nom et son emplacement. Des boutons d'action rapide permettent de : *Ajouter l'arrêt aux favoris, Partager un lien vers l'arrêt, Démarrer la navigation depuis l'arrêt, Définir l'arrêt comme destination*.

**2. Itinéraires**

La section Itinéraires liste tous les itinéraires de transport public qui passent par l'arrêt sélectionné. Chaque élément affiche : le type de transport, le numéro de l'itinéraire et le nom de l'itinéraire.

La sélection d'un itinéraire ouvre un panneau de détails sur l'itinéraire montrant des informations supplémentaires sur cet itinéraire, y compris le nombre d'arrêts et l'intervalle moyen entre les véhicules (lorsqu'il est disponible).

Le panneau de détails de l'itinéraire affiche également la liste complète des arrêts le long de l'itinéraire. L'arrêt actuellement sélectionné est mis en évidence, et vous pouvez sélectionner un autre arrêt pour voir son emplacement sur la carte. Les arrêts avant l'arrêt sélectionné peuvent être repliés en un seul élément (par exemple « 15 arrêts avant »).

Des boutons de navigation permettent de se déplacer entre les arrêts le long de l'itinéraire en utilisant les contrôles *Précédent* et *Suivant*. Lorsqu'un arrêt est sélectionné, son emplacement est mis en évidence sur la carte. L'itinéraire sélectionné et ses arrêts sont également affichés sur la carte pour aider à visualiser la direction de l'itinéraire.

**3. Filtre par type de transport**

Un filtre par type de transport permet de filtrer les itinéraires affichés dans la liste. Par défaut, le filtre est défini sur *Tous* et affiche tous les itinéraires disponibles. Vous pouvez sélectionner un type de transport spécifique (par exemple Bus, Tram ou Métro) pour n'afficher que les itinéraires de ce type. Le filtre se réinitialise sur *Tous* chaque fois que le panneau d'arrêt est ouvert.

**4. Itinéraires à proximité**

La section Itinéraires à proximité peut afficher des itinéraires supplémentaires situés près de l'arrêt sélectionné. Cela vous aide à découvrir rapidement des options de transport alternatives dans la zone environnante.

![Arrêts de transport](@site/static/img/web/configure_map_transport_stops.png)

### Courbes de niveau {#contour-lines}

Les **courbes de niveau** montrent la forme du relief et son altitude. Il s'agit d'une fonctionnalité payante, disponible avec [Maps+ ou OsmAnd Pro](https://osmand.net/docs/user/purchases/).

Pour les afficher, activez l'interrupteur **Courbes de niveau** dans le menu Configurer la carte. L'interrupteur est désactivé par défaut.

Les courbes de niveau sont disponibles sur la carte [OsmAnd vector (interactif)](#map-type). Si la carte raster est sélectionnée, l'élément affiche l'indication *Disponible avec les cartes vectorielles*. Cliquez dessus pour passer au type de carte vectoriel, puis activez l'interrupteur.

Le niveau de détail dépend du zoom de la carte, qui est indiqué dans l'URL de la page après `#` :

- **Zoom 13** — les courbes de niveau apparaissent sur la carte.
- **Zoom 14** — les étiquettes d'altitude apparaissent, à partir d'intervalles de 20 m ou 200 ft.
- **Zoom 15 et plus** — des étiquettes plus détaillées apparaissent, à partir d'intervalles de 10 m ou 40 ft.

L'altitude est affichée en pieds si l'option [Unités de longueur](#units) sélectionnée utilise les pieds, et en mètres pour toutes les autres options.

![Menu Configurer la carte, Courbes de niveau](@site/static/img/web/configure_map_contour_lines.webp)

### Terrain {#terrain}

La section **Terrain** est une fonctionnalité payante, disponible avec [Maps+ ou OsmAnd Pro](https://osmand.net/docs/user/purchases/). Pour utiliser cette fonctionnalité, vous devez d'abord vous connecter à votre compte OsmAnd.

Dans cette section, vous pouvez :

- Choisir un **schéma de couleurs** pour le terrain :
  - **Ombrage**
  - **Pente**
  - **Altitude**
- Ajuster la visibilité de la couche de terrain sélectionnée de **0 % à 100 %**.

![Menu Configurer la carte, Relief](@site/static/img/web/configure_map_terrain.png)

### Type de carte {#map-type}

Sélectionnez l'élément Type de carte dans le menu Configurer la carte pour choisir l'une des options suivantes :

- **OsmAnd vector (interactif)** — le type de carte par défaut. Il affiche des données cartographiques détaillées dans un style similaire à celui de l'application OsmAnd. Sur ce type de carte, vous pouvez [sélectionner des objets directement sur la carte](#selected-object).
- **OsmAnd raster (tuiles)** — la carte affichée sous forme d'images prêtes à l'emploi. Sur ce type de carte, vous ne pouvez sélectionner que les marqueurs affichés sur la carte, tels que les résultats de [Recherche](web-search.md), les marqueurs de [superposition de POI](#poi-overlay), les [favoris](#favorites) et les [arrêts de transport](#transport-stops).

Le type de carte sélectionné est enregistré et appliqué la prochaine fois que vous ouvrez la carte. **Réinitialiser par défaut** dans l'en-tête Configurer la carte ramène la carte à **OsmAnd vector (interactif)**.

Pendant le chargement de la carte vectorielle, un anneau de progression s'affiche sur le bouton Configurer la carte.

La carte vectorielle nécessite un navigateur prenant en charge WebGL. Si WebGL n'est pas disponible, la carte passe automatiquement à **OsmAnd raster (tuiles)**.


## Paramètres {#settings}

Dans le Planificateur Web, les *Paramètres généraux* (Langue d'affichage, Unités de longueur, Unité de vitesse) sont disponibles pour tous les utilisateurs, que vous soyez connecté ou non. Une fois connecté avec votre compte OsmAnd, une section supplémentaire OsmAnd Cloud apparaît dans le panneau Paramètres. Vous pouvez en lire plus sur OsmAnd Cloud [ici](./web-cloud.md).

### Langue {#language}

Pour changer la langue de l'interface :

*Allez à : Menu → ⚙ Paramètres → Langue d'affichage*

![Langue web](@site/static/img/web/web_language.png)

### Unités {#units}

*Allez à : Menu → ⚙ Paramètres → Unités de longueur*  
*Allez à : Menu → ⚙ Paramètres → Unité de vitesse*

Vous pouvez choisir quelles unités sont utilisées pour afficher la distance, l'altitude et la vitesse sur la carte, dans les détails de l'itinéraire et dans les outils de mesure. Cela vous aide à garder OsmAnd cohérent avec vos habitudes habituelles ou les normes régionales.

L'option **Unités de longueur** définit comment la distance horizontale et l'altitude sont affichées :
- Kilomètres/mètres.
- Miles/pieds.
- Miles/mètres.
- Miles/yards.
- Milles nautiques/mètres.
- Milles nautiques/pieds. 

Par exemple, une distance de 10 km sera affichée comme environ 6,21 mi si vous choisissez l'une des options Miles/..., ou comme environ 5,40 nmi lorsque Milles nautiques/... est sélectionné.

L'option **Unité de vitesse** contrôle comment la vitesse actuelle et les limitations de vitesse sont affichées :
- Kilomètres par heure.
- Miles par heure.
- Mètres par seconde.
- Minutes par mile.
- Minutes par kilomètre.
- Milles nautiques par heure (nœuds). 

Par exemple, une vitesse de 90 km/h correspond à 25 m/s ou environ 55,92 mph.

![Unités web](@site/static/img/web/web_units_len.png) ![Unités web](@site/static/img/web/web_units_spe.png)


<!--
## Map style {#map-style}

In this section of the menu, you can change the map style. You can read more about how to do this in the article [Vector Maps (Map Styles)](../map/vector-maps.md) for the OsmAnd app. The settings in the web version are no different.  
**Some examples:**

- Nautical map style

![OsmAnd Web Map Style](@site/static/img/web/web_map_style_nautical.png)

- Topo map style

![OsmAnd Web Favorites add](@site/static/img/web/web_map_style_topo.png)
-->


## Schémas d'URL {#url-schemes}

Pour une utilisation facile du service web (et de l'application) OsmAnd, vous pouvez profiter des liens directs. Ce sont des URL spéciales qui vous permettent de transférer des données de localisation et d'inclure des détails sur les épingles, les traces, la météo, et plus encore.

Ces URL peuvent être copiées et partagées via n'importe quel support pris en charge par votre appareil et sont compatibles avec les versions Android et iOS d'OsmAnd.

1. **URL avec une épingle sur la carte :**

  https://osmand.net/map/?pin=52.491143,7.116394#9/52.3924/6.3116

  ![Création de trace OsmAnd Web](@site/static/img/plan-route/web_url_pin.png)

  La carte s'ouvre centrée sur l'épingle. Le niveau de zoom est tiré de la partie de l'URL après `#`. Si l'URL n'a pas de telle partie, la carte s'ouvre au niveau de zoom 9. Cela s'applique également aux liens créés avec le bouton *Partager* dans le [menu contextuel des POI](../web/web-search.md#poi-actions).

2. **URL sans épingle sur la carte :**

  https://osmand.net/map/#9/52.3924/6.3116

  ![Création de trace OsmAnd Web](@site/static/img/plan-route/web_url_without.png)

3. **URL avec navigation :** `osmand.net/map/navigate`

  https://osmand.net/map/navigate/?start=52.236210,5.119629&finish=52.412472,4.855957&type=osmand&profile=car&pin=52.491143,7.116394#9/52.3873/5.2570

  ![Création de trace OsmAnd Web](@site/static/img/plan-route/web_url_track.png)

Selon les paramètres spécifiés, les chaînes d'URL peuvent contenir :

- **latitude** : valeur de la latitude sous forme de nombre.  
- **longitude** : valeur de la longitude sous forme de nombre.  
- **start-finish** : coordonnées pour la navigation.  
- **profile** : profil de navigation (par ex., voiture, vélo).  
- **zoom** : niveau de zoom.

4. **Météo**&nbsp; – &nbsp;`osmand.net/map/weather`

***Par exemple***, vous pouvez accéder directement à la page météo avec des coordonnées spécifiées :  
    [`https://osmand.net/map/weather/#9/52.2394/21.0362`](https://osmand.net/map/weather/#9/52.2394/21.0362)

5. **Compte**&nbsp; – &nbsp;`osmand.net/map/account`

6. **Configurer la carte**&nbsp; – &nbsp;`osmand.net/map/configure/`

7. **Traces**&nbsp; – &nbsp;`osmand.net/map/mydata/tracks`

8. **Favoris**&nbsp; – &nbsp;`osmand.net/map/mydata/favorites`

9. **Paramètres**&nbsp; – &nbsp;`osmand.net/map/settings`

10. **Planifier l'itinéraire**&nbsp; - &nbsp;`osmand.net/map/plan`

11. Lien direct vers la page [**Explorer**](https://osmand.net/docs/user/web/web-search#explore) actuelle&nbsp; - &nbsp;`osmand.net/map/search`

12. **Détails POI**&nbsp; – &nbsp;`osmand.net/map/poi/`

13. **Objet cartographique sans données POI** (par exemple, un bâtiment)&nbsp; – &nbsp;`osmand.net/map/obj/`


## Articles associés {#related-articles}

- [Menu contextuel de la carte](../map/map-context-menu.md)
- [Compte OsmAnd](./web-cloud.md)
- [Traces](./web-tracks.md)
- [Favoris](./web-favorites.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)