---
source-hash: f068bb5dc323d7b7970101a3c90698cfceebd7d73937c5a17768ba1d34afd5bf
sidebar_position: 8
title: Lieux populaires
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

:::tip Achat
Les Lieux populaires est une [fonctionnalité payante](../purchases/index.md).  
:::

La fonctionnalité **Lieux populaires** d'OsmAnd met en évidence les points d'intérêt et attractions notables en utilisant des données structurées ouvertes de [Wikidata](https://www.wikidata.org) et [Wikipedia](https://www.wikipedia.org/). Elle aide les utilisateurs à explorer des destinations bien connues avec des descriptions multilingues et des photos.

Chaque lieu inclus dans cette fonctionnalité est lié à un **ID Wikidata**, ce qui permet à OsmAnd d'afficher des noms vérifiés, des aperçus d'images et des liens vers des articles Wikipedia. Cet outil n'affiche **pas** tous les points OpenStreetMap (OSM). Il est limité aux POI avec des références Wikidata.

Actuellement, la base de données organisée comprend environ **50 000 à 150 000 lieux les mieux notés** dans le monde, sélectionnés parmi plus de **1 million** d'objets Wikidata + OSM.

:::note
*Ceci est la première version de la fonctionnalité Lieux populaires. Vos commentaires sont les bienvenus sur [GitHub](https://github.com/osmandapp/OsmAnd)*.
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Lieux populaires](@site/static/img/map/popular_places/popular_places.png) ![Lieux populaires](@site/static/img/map/popular_places/popular_places_1.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Lieux populaires](@site/static/img/map/popular_places/popular_places.webp) ![Lieux populaires](@site/static/img/map/popular_places/popular_places_1.webp)

</TabItem>

</Tabs>


## Sources des données {#data-sources}

Les **Lieux populaires** sont basés sur du contenu structuré de [Wikidata](https://www.wikidata.org) et [Wikipedia](https://www.wikipedia.org/).

Seuls les POI avec un **ID Wikidata** lié sont affichés. Ces ID connectent les objets de la carte à des noms, descriptions et images vérifiés.

Vous pouvez voir le lien Wikidata directement dans le [Menu contextuel de la carte](../map/map-context-menu.md). Appuyer sur l'étiquette Wikidata ouvre la page complète de l'objet sur le site web de Wikidata.

Les images et autres contenus basés sur Wikidata dans les Lieux populaires sont actualisés selon un calendrier et peuvent ne pas apparaître immédiatement après les modifications dans Wikidata ou Wikimedia Commons. Fréquence d'actualisation actuelle : deux fois par mois — les **10** et **20**.

Apprenez à trouver un ID Wikidata : [Wikipedia: Finding a Wikidata ID](https://en.wikipedia.org/wiki/Wikipedia:Finding_a_Wikidata_ID)


## Comment l'utiliser {#how-to-use}

La fonctionnalité **Lieux populaires** comprend à la fois une liste organisée de points d'intérêt à proximité et une couche de POI basés sur Wikipedia sur la carte.

Il y a deux manières principales d'accéder à cette fonctionnalité :

- **Version gratuite**  
  Accès via [Recherche](#explore-in-search) pour explorer les lieux à proximité en vue de liste.  
  Allez à : *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>* 
  
  Cette liste Explorer affiche des lieux Wikipedia/Wikidata classés par popularité près de vous et fonctionne en ligne. Sur Android, elle affiche jusqu'à 50 lieux. Comme les résultats Explorer/Wikipedia sont classés par notation, l'ordre dans ces résultats peut différer de la recherche POI régulière.

- **Versions payantes** *(Maps+ et OsmAnd Pro)*  
  Activez la surcouche visuelle dans [Configurer la carte](#enable-layer).  
  Allez à : *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*

  Dans ce mode, les POI populaires apparaissent directement sur la carte avec des aperçus miniatures et du contenu Wikipedia.

  Vous pouvez basculer entre les sources Wikipedia **en ligne** et **hors ligne** dans les paramètres de la surcouche. En savoir plus dans [Activer la couche](#enable-layer).


## Explorer dans la recherche {#explore-in-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Allez à : *<Translate android="true" ids="map_widget_search,shared_string_explore,popular_places_nearby"/>*

![Mode Explorer](@site/static/img/map/popular_places/popular_places_search.webp) ![Mode Explorer](@site/static/img/map/popular_places/popular_places_search_2.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Allez à : *<Translate ios="true" ids="shared_string_search,shared_string_explore,popular_places_nearby"/>*

![Mode Explorer iOS](@site/static/img/search/history_search_new_ios.webp) ![Mode Explorer iOS](@site/static/img/search/popular_places_ios.webp)

</TabItem>

</Tabs>

La section **<Translate android="true" ids="popular_places_nearby"/>** affiche les points d'intérêt les mieux notés près de votre position actuelle. Chaque élément inclut :

- Nom du lieu.
- Brève description.
- Étiquette de catégorie de POI.
- Distance et direction.
- Image miniature (si disponible).

Sur Android, la section affiche une liste déroulante. Appuyez sur **Afficher tout** pour voir la liste complète, ou sur **Afficher sur la carte** pour afficher tous les POI listés sur la carte.

Sur iOS, la section affiche 3 lieux. Appuyez sur *Afficher tout* pour ouvrir l'écran *Lieux populaires*. Vous pouvez y rechercher dans la liste par nom, trier les lieux par *Pertinence* ou *Le plus proche*, et appuyer sur *Afficher sur la carte* pour afficher les lieux sur la carte. Les fiches de cet écran affichent également l'adresse, les horaires d'ouverture et une description.

Appuyer sur n'importe quel lieu ouvre le [menu contextuel du POI](./map-context-menu.md), où vous pouvez prévisualiser des photos et accéder au [contenu Wikipedia](../plugins/wikipedia.md) associé.

:::tip
Le mode Explorer basé sur la recherche fonctionne **uniquement en ligne** dans la version gratuite.  
Pour l'utiliser **hors ligne**, vous avez besoin d'un abonnement [Maps+ ou OsmAnd Pro](../purchases/index.md) et d'avoir téléchargé les [cartes Wikipedia](../plugins/wikipedia.md).
:::


## Activer la couche {#enable-layer}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Allez à : *<Translate android="true" ids="shared_string_menu,configure_map,poi_osmwiki"/>*

![Menu des lieux populaires](@site/static/img/map/popular_places/popular_places_menu.png)

</TabItem>

<TabItem value="ios" label="iOS">

Allez à : *<Translate ios="true" ids="shared_string_menu,configure_map"/> → Lieux populaires (Wikipedia)*

![Menu des lieux populaires](@site/static/img/map/popular_places/popular_places_menu_ios.png)

</TabItem>

</Tabs>

La fonctionnalité **Lieux populaires (Wikipedia)** est disponible dans le menu [Configurer la carte](./configure-map-menu.md). Pour afficher les lieux populaires directement sur la carte, activez la couche de POI avec les données de Wikipedia en utilisant les images de Wikidata.

Avant d'utiliser cette fonctionnalité :

- Assurez-vous que le [Plugin Wikipedia](../plugins/wikipedia.md) est activé.
- Téléchargez les données Wikipedia pour votre région si vous souhaitez l'utiliser hors ligne.

### Options de la couche {#layer-options}

Une fois activées, les options suivantes deviennent disponibles :

- **<Translate android="true" ids="poi_osmwiki"/>** – Active/désactive les POI Wikipedia sur la carte.

- **Source des POI** – Basculer entre :
  - *Mode hors ligne uniquement* — utilise les données de carte Wikipedia téléchargées pour votre région. 
  - *Mode en ligne uniquement* — charge les lieux et aperçus d'images en ligne. Les résultats en ligne peuvent dépendre de vos paramètres de langue sélectionnés.

- **<Translate android="true" ids="shared_string_language"/>** – Sélectionnez la langue pour les descriptions Wikipedia.

- **<Translate android="true" ids="show_image_previews"/>** – Affichez les miniatures d'images de Wikidata à côté des POI. Si les aperçus d'images sont désactivés, les Lieux populaires sont affichés avec des icônes au lieu de miniatures sur la carte. Les aperçus d'images utilisent des images liées à Wikidata/Wikipedia : en *mode hors ligne uniquement*, les aperçus dépendent des données Wikipedia téléchargées, tandis qu'en *mode en ligne uniquement*, les aperçus sont récupérés en ligne.

Appuyer sur un POI sur la carte ouvre le [menu contextuel du POI](./map-context-menu.md), où vous pouvez voir les [photos en ligne](#online-photos) et accéder aux [articles Wikipedia](../plugins/wikipedia.md) liés.


## Photos en ligne {#online-photos}

*<Translate android="true" ids="help_article_map_map_context_menu_name,online_photos"/>*

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu contextuel Photos en ligne Android](@site/static/img/map/popular_places/online_photos_android.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu contextuel Photos en ligne iOS](@site/static/img/map/popular_places/online_photos_ios.png)

</TabItem>

</Tabs>

Ceci est une section dans le [menu contextuel du POI](./map-context-menu.md) qui affiche un aperçu photo du Lieu populaire (Wikipedia) sélectionné et les photos liées au POI dans OpenStreetMap. Une photo issue de la balise [`mapillary`](https://wiki.openstreetmap.org/wiki/Key:mapillary) du POI est affichée en premier, même lorsque le [plugin Mapillary](../plugins/mapillary.md) est désactivé. Sur Android, les photos issues de la balise [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax) viennent ensuite, l'ordre étant donc Mapillary, Panoramax, Wikimedia. Si la balise `panoramax` répertorie plusieurs photos, chacune d'elles est affichée. Vous pouvez faire défiler horizontalement pour parcourir les photos disponibles, ou appuyer sur n'importe quelle image pour l'ouvrir en [mode plein écran](#gallery).

Les images consultées en ligne sont mises en cache automatiquement pour un accès hors ligne. Les photos mises en cache affichent un petit badge hors ligne dans le coin. La grille d'aperçu s'adapte à la taille de l'écran sur iPadOS et macOS, garantissant une mise en page confortable des images sur les écrans plus grands. OsmAnd évite également de déclencher des requêtes réseau répétées lorsque la section Photos en ligne est fermée, et annule les requêtes précédentes lors d'un basculement rapide entre différents POI.

### Galerie {#gallery}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Menu Galerie – Android](@site/static/img/map/gallery_menu_android.png)
![Menu Galerie – Android](@site/static/img/map/gallery_menu_android_1_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Menu Galerie – iOS](@site/static/img/map/gallery_menu_ios.png)
![Menu Galerie – iOS](@site/static/img/map/gallery_menu_ios_1.png)

</TabItem>

</Tabs>

Le **Menu Galerie** peut afficher jusqu'à **100 images** relatives au point d'intérêt sélectionné. Pour voir ces images, appuyez sur **Afficher tout** (Android) / **Voir tout** (iOS). Vous pouvez faire défiler toutes les photos disponibles. Un appui bref sur une photo ouvre une vue détaillée affichant : *Description (jusqu'à deux lignes sur Android)*, *Nom*, *Date d'ajout*, *Auteur*, *Licence*.  

Sur iOS, iPadOS et macOS, vous pouvez naviguer dans les photos à l'aide des touches du clavier (←/→ pour passer d'une image à l'autre, Entrée/Espace pour ouvrir).

Vous pouvez également effectuer les actions suivantes sur chaque photo :

- **Partager**  
  Partagez l'image sélectionnée en utilisant n'importe quelle application compatible installée sur votre appareil (par ex., messagerie, e-mail ou réseaux sociaux). Le contenu partagé inclut l'image et son lien source (si disponible).

- **Détails**  
  Ouvrez une vue détaillée affichant les métadonnées de l'image, y compris : *Description (texte complet)*, *Nom*, *Date d'ajout*, *Auteur*, *Licence*, *Source*, et *Lien direct*. Sur Android, les photos Mapillary et Panoramax affichent *Auteur*, *Ajoutée* (la date de prise de vue), *Source*, *Licence* et un *Lien* vers la page de la photo sur [Mapillary](https://www.mapillary.com/) ou [Panoramax](https://panoramax.xyz/). Les photos à 360° de Panoramax sont affichées à plat dans OsmAnd. Pour les faire pivoter, ouvrez la page de la photo avec le *Lien*.

  **Note :** La langue de la description dépend de la langue d'affichage de l'application. Si la description dans la langue sélectionnée n'est pas disponible, OsmAnd affiche la version anglaise ou la première traduction disponible.

- **Ouvrir dans le navigateur**  
  Lancez la page source de l'image (généralement sur [Wikimedia Commons](https://commons.wikimedia.org/), ou la page de visionneuse pour les photos Mapillary et Panoramax) dans votre navigateur par défaut. Cela vous permet de voir l'image complète, les informations de licence et le contenu associé.

- **Télécharger**  
  Enregistrez l'image dans le stockage de votre appareil. L'image téléchargée se trouve dans le dossier Téléchargements par défaut de votre appareil et est accessible hors ligne.

**Note :** Le téléchargement enregistre l'image dans le stockage de l'appareil pour une utilisation hors ligne permanente, tandis que les photos mises en cache sont stockées automatiquement et disponibles hors ligne uniquement dans l'application.


## Articles connexes {#related-articles}

- [Menu contextuel de la carte](./map-context-menu.md)
- [Configurer la carte](./configure-map-menu.md)
- [Rechercher un POI](../search/search-poi.md)
- [Plugin Wikipedia](../plugins/wikipedia.md)