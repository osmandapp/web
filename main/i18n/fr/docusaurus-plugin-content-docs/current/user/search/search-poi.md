---
source-hash: a7447cd8882de6d02aef7b67d1f8447bdfcc0bbf3bbd7e3ff86e48b6391b7e96
sidebar_position: 4
title:  Recherche de POI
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

<!--
<InfoIncompleteArticle/>
-->


## Aperçu {#overview}

La fonctionnalité [Point d'Intérêt (POI) d'OsmAnd](https://wiki.openstreetmap.org/wiki/Points_of_interest) dans OsmAnd offre précision, visibilité et commodité pour trouver des lieux, des itinéraires et des services intéressants près de votre position actuelle ou d'une zone sélectionnée sur la carte.  

La barre de recherche vous permet de saisir des mots-clés liés aux lieux qui vous intéressent. La recherche de POI présente également une liste pratique triée par [catégorie](#poi-search-by-categories) pour vous aider à trouver rapidement ce que vous cherchez, et le [filtre](#save-new-custom-filters) vous permet de sélectionner des caractéristiques spécifiques de POI pour n'afficher que les résultats pertinents.  

La [Recherche personnalisée](#customize-poi-search) améliore la fonctionnalité de recherche en permettant de choisir plusieurs catégories et sous-catégories. Vous pouvez enregistrer les filtres créés pour une utilisation future, ce qui facilite la localisation rapide des POI répondant à des critères ou préférences spécifiques. Pour plus de détails, consultez la section sur l'enregistrement des filtres personnalisés [ici](#save-new-custom-filters).  

OsmAnd offre plusieurs moyens d'accéder à l'outil de recherche où se trouve la section **Recherche par catégories**.

- Le [bouton Recherche](../widgets/map-buttons.md#search) est toujours affiché sur la carte, et en appuyant dessus, vous accéderez à l'[écran général](#how-to-use) de l'outil, où vous trouverez l'onglet *Catégories*.
- Allez dans le *Menu principal → Recherche → onglet Catégories*.
- Lors de la préparation d'un itinéraire, appuyez sur [*Navigation → Définir la destination → Champ de recherche → onglet Catégories*](../navigation/setup/route-navigation.md#set-target-point).  
- Allez dans le *Menu principal → Configurer la carte → Calque des POI → Recherche*](../map/point-layers-on-map.md#points-of-interest-pois).


## Comment utiliser {#how-to-use}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Recherche POI Android](@site/static/img/search/poi_overlay_android_new.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Recherche POI iOS](@site/static/img/search/poi_overlay_ios_new.png)

</TabItem>

</Tabs>

*Tous les types de POI dans OsmAnd que vous pouvez trouver ici :* [lien github](https://github.com/osmandapp/OsmAnd-resources/blob/dd575efb5aa4ec7e359bb50e8dc6de7c358ff258/poi/poi_types.xml).

- **Recherche de Point d'Intérêt (POI) par type et par nom** :
    - Permet de rechercher :
       - Des points d'intérêt (POI) à proximité ou des catégories spécifiques de POI.
       - Des [itinéraires OSM](../map/routes/types-of-routes.md) par nom, numéro de référence ou identifiant de relation en utilisant le format `O+relation_id` (par exemple : [Les Portes de Paris](https://hiking.waymarkedtrails.org/#route?id=13363916&map=12.0/48.8671/2.3788), GR 75, O13363916).
       - Des objets liés à des identifiants Wikidata (par exemple : [Q3406840](https://www.wikidata.org/wiki/Q3406840)).
       - Des [lieux populaires (Wikipédia)](../map/popular_places.md).
       - Des lieux en combinant un nom de ville avec un nom ou un type de POI (par exemple : aéroport de Berlin, Billa de Bratislava).
    - Le filtrage et le tri des résultats par catégorie, distance ou évaluation sont possibles.

L'icône affichée dans les résultats de recherche correspond à l'icône utilisée sur la carte et dans le menu contextuel de l'objet.

Les résultats de recherche peuvent inclure des informations de localisation supplémentaires, telles que la ville où se trouve le POI. Cela aide à distinguer les lieux ayant le même nom lors de la recherche de marques ou de lieux populaires.
    
- **Rechercher des POI sur la carte** - Afficher sur la carte :
    - Vous pouvez sélectionner les catégories requises dans la [**liste**](../map/point-layers-on-map.md#points-of-interest-pois) dans *Configurer la carte → Afficher le calque des POI...* et rechercher par icônes à l'emplacement prévu.
    - Vous pouvez d'abord saisir une requête de recherche ou commencer à rechercher des POI dans *Menu → Recherche → Catégories*, puis cliquer sur **Afficher sur la carte**.

- **Recherche par marque** :
    - La recherche d'un lieu commercial par nom de marque (comme Audi, Starbucks ou Aldi) est très similaire à la recherche de différents POI par type, la principale différence étant que la liste des marques est fournie à l'intérieur de la carte et sujette à des modifications à chaque mise à jour. 
    - La marque est définie par l'étiquette OSM [***brand*** *name*](https://wiki.openstreetmap.org/wiki/Key:brand) et OsmAnd collecte des types limités de marques par carte avec un maximum de 1000 marques par carte, mais s'assure que la liste des marques est alignée sur les cartes voisines.
    - La recherche par marque n'est pas sensible à la casse. Par exemple, saisir `starbucks`, `Starbucks` ou `STARBUCKS` renverra les mêmes résultats.
    - Seules les marques incluses dans l'index des données de la carte apparaîtront dans les résultats de recherche.

![Recherche POI Android](@site/static/img/search/brand_search_andr.png) ![Recherche POI Android](@site/static/img/search/brand_search_2_andr.png)


:::note
Pour accomplir certaines de ces tâches (localiser des adresses, des POI), vous devrez disposer du fichier de carte vectorielle hors ligne. Initialement, la recherche est basée sur les données situées sur la carte dans la [zone visible de l'écran de l'appareil](./search-all.md#how-to-use).
:::  

### Astuces de recherche {#search-tips}

La recherche de POI dans OsmAnd prend en charge différents formats d'entrée et combinaisons de noms de lieux, de marques et de localisations. Si vous ne trouvez pas le résultat attendu, essayez les approches suivantes.

**1. Rechercher dans une ville sélectionnée**

Si de nombreux lieux ont le même nom, il peut être plus facile de rechercher d'abord la ville et de l'ouvrir sur la carte, puis de rechercher le lieu dans cette zone.

Exemple de flux de travail :  
- Recherchez **Vienne**.
- Ouvrez la ville sur la carte.
- Recherchez **McDonald's**.

Cela limite les résultats à la zone sélectionnée et aux objets à proximité.

**2. Utiliser des requêtes de recherche plus spécifiques**

Des requêtes très courtes ou des abréviations peuvent renvoyer de nombreux résultats car elles correspondent à plusieurs noms d'objets.

Exemple :  
`St.`  
→ de nombreux résultats

`St. Volodymyr's Cathedral`  
→ objet spécifique

**3. Rechercher par noms alternatifs**

Certains lieux dans OpenStreetMap ont des étiquettes de noms supplémentaires telles que :  
- `alt_name`
- `short_name`

La recherche OsmAnd prend en compte ces noms, donc rechercher différentes variantes d'un nom peut renvoyer le même objet.

**4. Un lieu peut apparaître dans plusieurs résultats de recherche**

Certains POI ont plusieurs attributs ou catégories.

Exemple :  
`Sport = soccer; beachvolleyball`

Ce lieu peut apparaître lors de la recherche de :  
- soccer
- beach volleyball
- centre sportif


## Recherche de POI par catégories {#poi-search-by-categories}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Recherche POI Android](@site/static/img/search/search_poi_categoties_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Recherche POI iOS](@site/static/img/search/poi_list_1_ios.webp)

</TabItem>

</Tabs>

L'outil **Recherche par catégories** vous permet de trouver rapidement des objets, des lieux et des itinéraires classés dans différentes catégories. 

Les catégories de POI dans OsmAnd sont basées sur les étiquettes OpenStreetMap. Certains lieux peuvent apparaître sous une catégorie plus générale si un type plus spécifique n'est pas disponible dans les données de la carte (par exemple, une église peut apparaître sous `Place of worship`). Les bureaux d'un type qu'OsmAnd ne reconnaît pas apparaissent sous `Company`.

Chaque catégorie possède un ensemble unique de caractéristiques, et cet outil dispose de filtres qui vous permettent d'affiner les résultats de la recherche en sélectionnant différentes valeurs pour des caractéristiques supplémentaires. Vous pouvez également trouver des lieux par une caractéristique : saisissez son nom dans la barre de recherche, par exemple, `Smoking`, puis sélectionnez la catégorie suggérée pour voir les lieux où cette caractéristique est disponible.

Comment ça marche :

- *Sélection de catégorie* - Vous sélectionnez la catégorie qui vous intéresse, comme les restaurants, les hôtels, les magasins, les itinéraires OSM, les lieux populaires de Wikipédia et autres, à partir d'une liste de catégories suggérées.
- *Filtres de caractéristiques* - Après avoir sélectionné une catégorie, l'application affiche des caractéristiques supplémentaires qui peuvent être utilisées pour affiner la recherche. Par exemple, pour la catégorie Restaurants, vous pouvez sélectionner des filtres tels que le type de cuisine (italienne, chinoise, etc.), la gamme de prix, l'évaluation et la disponibilité du parking.
- *Application des filtres* - Vous sélectionnez les valeurs requises dans les filtres, puis l'application applique ces filtres aux résultats de la recherche pour n'afficher que les propriétés qui correspondent aux caractéristiques spécifiées.
- *Affichage des résultats* - Après l'application des filtres, OsmAnd affiche une liste avec des informations brèves correspondant à la catégorie et aux caractéristiques définies.

Sur iOS, les actions *Ajouter une catégorie personnalisée*, *Réorganiser les catégories* et *Supprimer les catégories personnalisées* se trouvent à la fin de la liste des catégories. *Supprimer les catégories personnalisées* n'apparaît que si vous avez créé des catégories personnalisées.

<!--
Benefits:

- *User Customization* - Feature filters allow you to customize searches to meet their specific needs and preferences.
- *Refined results* - Filters help refine search results, making them more relevant and accurate.
- *Multiple Categories* - The OpenStreetMap database has an extensive set of POI categories, allowing you to find sites of different types and categories.

POI category search allows you to quickly find and select places of interest based on your needs. It is a handy tool for traveling, finding nearby services or places of interest, and planning routes based on selected POI categories.  

OsmAnd starts to find names and categories of POI by entered words. First results will be categories, second resolts will be POI with additional info, full name, categorie name, direction and distance to POI, work time. Pressing to needed categorie opens POI list of this categorie. 

Tapping to chosen POI in the list opens [Map Context menu](../map/map-context-menu.md#select-an-object-single-tap) of POI.   
-->

### Types de filtres {#types-of-filters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Recherche POI Android](@site/static/img/search/search_poi_filter_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Recherche POI iOS](@site/static/img/search/search_poi_filter_ios.webp)

</TabItem>

</Tabs>

Avec la fonction **Filtre**, vous pouvez sélectionner les caractéristiques nécessaires et obtenir en résultat une liste ne contenant que des objets pertinents. Pour utiliser le filtre :

- Sélectionnez la catégorie qui vous intéresse dans la liste des catégories.
- Sur l'écran qui s'ouvre, appuyez sur la puce de filtre située sous le champ de saisie, à côté de la puce *Trier par*. Sur iOS, la puce s'appelle *Filtres* et affiche le nombre de filtres appliqués.
- Dans le filtre, sélectionnez le type de caractéristiques.
- Pour afficher les résultats, appuyez sur *<Translate android="true" ids="apply_filters"/>* en bas de l'écran des filtres sur Android, ou sur le bouton avec la coche dans le coin supérieur droit sur iOS.

![Recherche POI Android](@site/static/img/search/search_poi_filter_icon_andr.webp)  

Les caractéristiques sont présentées dans le filtre de deux façons :

- *Caractéristique à une seule valeur* — un interrupteur, par exemple, *Vélo*. Activez-le pour n'afficher que les lieux qui possèdent cette caractéristique.
- *Caractéristique à plusieurs valeurs* — un groupe dont l'en-tête est le nom de la caractéristique. Développez-le et sélectionnez les valeurs dont vous avez besoin, par exemple, *Accès caravane* → *Désigné*, *Oui*.

Chaque caractéristique indique le nombre de lieux qui la possèdent autour de l'emplacement de recherche, et les groupes et les valeurs sont triés selon ce nombre. Un groupe affiche jusqu'à 5 valeurs ayant des lieux ; appuyez sur *Afficher tout* pour voir le reste. Les groupes qui n'ont aucun lieu à proximité sont repliés sous *Autre*.

Un filtre peut comporter un grand nombre d'éléments, dont la présence dépend de la catégorie sélectionnée. Chaque catégorie dispose d'un certain nombre de filtres qui lui sont propres, organisés en dossiers par type. Il y a un total de *21 catégories par défaut*. Elles sont listées ici :

 1. **<Translate android="true" ids="poi_filter_accomodation"/>**. L'[Hébergement](https://wiki.openstreetmap.org/wiki/Key:building#Accommodation) comprend les établissements qui fournissent un logement temporaire tels que les hôtels, les motels, les auberges de jeunesse, les maisons d'hôtes et les terrains de camping. Ces lieux offrent des équipements et des services pour un séjour confortable en voyage.  
        Comprend *10* types de filtres : **Réfrigérateur** (a *2* valeurs), **Chauffage** (a *7* valeurs), **Frais d'accès Internet** (a *3* valeurs), **Type d'accès à Internet** (a *3* valeurs), **Matelas** (a *2* valeurs), **Type de paiement** (plus de *10* valeurs), **Douche** (a *1* valeur), **Fumeur** (a *6* valeurs), **Classement par étoiles** (a *10* valeurs), **Accessibilité en fauteuil roulant** (a *4* valeurs), Ouvert maintenant / Ouvert 24/7.

 2. **Café et restaurant**. [Café](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Dcafe) et [restaurants](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Drestaurant) représentent des lieux de restauration.  
        Comprend *23* types de filtres : **Climatisation** (a *2* valeurs), **Café** (a *1* valeur), **Table à langer** (a *3* valeurs), **Café** (a *2* valeurs), **Cuisine** (plus de *10* valeurs), **Livraison** (a *1* valeur), **Régime** (a *7* valeurs), **Plat** (plus de *10* valeurs), **Remplissage d'eau potable** (a *1* valeur), **Service au volant** (a *1* valeur), **Frais d'accès Internet** (a *3* valeurs), **Type d'accès à Internet** (a *3* valeurs), **Musique live** (a *1* valeur), **Microbrasserie** (a *1* valeur), **Produits bio** (a *2* valeurs), **Terrasse extérieure** (a *1* valeur), **Type de paiement** (plus de *10* valeurs), **Réservation** (a *5* valeurs), **Fumeur** (a *6* valeurs), **À emporter** (a *1* valeur), **Thème** (plus de *20* valeurs), **Type** (a *3* valeurs), **Accessibilité en fauteuil roulant** (a *4* valeurs), Ouvert maintenant / Ouvert 24/7.

 3. **Station de recharge**. Une [station de recharge](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Dcharging_station) est une installation d'infrastructure où les propriétaires de véhicules électriques peuvent recharger leurs voitures, motos ou autres véhicules électriques. Ces points fournissent des chargeurs et des connexions appropriées pour fournir de l'énergie aux batteries des véhicules.
        Comprend *36* types de filtres : **Authentification par application** (a *1* valeur), **Authentification par carte à puce** (a *1* valeur), **Authentification par clé** (a *1* valeur), **Authentification par appel téléphonique** (a *1* valeur), **Authentification par message court** (a *1* valeur), **Authentification non requise** (a *1* valeur), **Accès vélo** (a *1* valeur), **Accès bus** (a *2* valeurs), **Authentification sans contact** (a *1* valeur), **Frais** (a *2* valeurs), **Accès poids lourds** (a *5* valeurs), **Frais d'accès Internet** (a *3* valeurs), **Type d'accès à Internet** (a *3* valeurs), **Accès voiture** (a *1* valeur), **Frais de stationnement** (a *2* valeurs), **Type de paiement** (plus de *10* valeurs), **Accès scooter** (a *1* valeur), **Prise** (plus de *20* valeurs), **Accessibilité en fauteuil roulant** (a *4* valeurs), **filtres de sortie et de tension du connecteur pour chaque type de connecteur** (*17* filtres, a *3* valeurs chacun), Ouvert maintenant / Ouvert 24/7.  

 4. **Supérette et supermarché**. [Supérette](https://wiki.openstreetmap.org/wiki/Tag:shop%3Dconvenience) et [supermarché](https://wiki.openstreetmap.org/wiki/Tag:shop%3Dsupermarket) représentent des établissements de vente au détail.
        Comprend *17* types de filtres : **Achat en gros** (a *2* valeurs), **Café** (a *1* valeur), **Retrait d'espèces** (a *4* valeurs), **Table à langer** (a *3* valeurs), **Café** (a *2* valeurs), **Livraison** (a *1* valeur), **Régime** (a *7* valeurs), **Drive through** (a *1* valeur), **Glace** (a *1* valeur), **Frais d'accès Internet** (a *3* valeurs), **Adhésion requise** (a *2* valeurs), **Produits bio** (a *2* valeurs), **Type de paiement** (plus de *10* valeurs), **Filtre d'occasion** (a *2* valeurs), **Caisse en libre-service** (a *2* valeurs), **Type** (a *3* valeurs), **Accessibilité en fauteuil roulant** (a *4* valeurs), Ouvert maintenant / Ouvert 24/7.

 5. **<Translate android="true" ids="poi_filter_emergency"/>**. L'[Urgence](https://wiki.openstreetmap.org/wiki/Key:emergency) comprend les installations et les lieux associés aux services d'urgence tels que les hôpitaux, les postes de police, les casernes de pompiers et les centres de premiers secours.  
        Ne contient aucun filtre.

 6. **Station-service**. Une [station-service](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Dfuel), également connue sous le nom de station-essence ou garage-station. C'est l'établissement de type commercial où les véhicules à moteur peuvent être ravitaillés.  
        Comprend *17* types de filtres : **Distributeurs automatiques de carburant** (a *1* valeur), **Café** (a *1* valeur), **Lavage auto** (a *2* valeurs), **Retrait d'espèces** (a *4* valeurs), **Air comprimé** (a *1* valeur), **Cartes carburant** (a *6* valeurs), **Type de carburant** (plus de *20* valeurs), **Type de carburant (avia)** (a *4* valeurs), **Frais d'accès Internet** (a *3* valeurs), **Type de paiement** (plus de *20* valeurs), **Toilettes** (a *1* valeur), **Caisse en libre-service** (a *2* valeurs), **Libre-service** (a *2* valeurs), **Accès motoneige** (a *3* valeurs), **Type** (a *3* valeurs), **Aspirateur** (a *1* valeur), **Accessibilité en fauteuil roulant** (a *4* valeurs), Ouvert maintenant / Ouvert 24/7.  

 7. **Finance**. [Finance](https://wiki.openstreetmap.org/wiki/Tag:office%3Dfinancial) est utilisé pour les bureaux d'entreprises du secteur financier.  
        Comprend *5* types de filtres.  

 8. **Alimentation**. L'[Alimentation](https://wiki.openstreetmap.org/wiki/Category:Food_and_beverages) comprend tous les lieux proposant de la nourriture et des boissons.  
        Comprend *24* types de filtres.

 9. **Santé**. La [Santé](https://wiki.openstreetmap.org/wiki/Healthcare)  comprend les services fournis par différents professionnels dans différents types d'établissements.  
        Comprend *13* types de filtres.

 10. **Loisirs**. Les [Loisirs](https://wiki.openstreetmap.org/wiki/Category:Leisure) comprennent divers types de lieux et d'installations de divertissement.  
        Comprend *15* types de filtres.

 11. **Nautique**. Comprend les POI liés aux types nautiques.  
        Ne contient aucun filtre.

 12. **<Translate android="true" ids="poi_filter_closest_poi"/>**. Inclut les POI qui sont proches de vous.  
        Comprend *216* types de filtres.

 13. **<Translate android="true" ids="poi_filter_parking"/>**. Le [Parking](https://wiki.openstreetmap.org/wiki/Tag:amenity%3Dparking) comprend les installations utilisées par le public, les clients ou d'autres utilisateurs autorisés pour garer des véhicules tels que des voitures et des camions, communément appelé parking.  
        Comprend *34* types de filtres.

 14. **Transport personnel**. Tous les [types de véhicules](https://wiki.openstreetmap.org/wiki/Pl:Key:amenity#Transport) que vous pouvez posséder.  
        Comprend *38* types de filtres.

 15. **Lieux populaires (Wikipédia)**. Pour rechercher dans cette catégorie, vous devez télécharger la [carte Wikipédia](../plugins/wikipedia.md#overview) de la région qui vous intéresse.  
        Ne contient aucun filtre.

 16. **<Translate android="true" ids="poi_filter_public_transport"/>**. C'est un système de transport conçu pour transporter des personnes à des fins publiques, accessible à tous les résidents et visiteurs d'une ville ou d'une région.  
        Comprend *9* types de filtres.

 17. **Itinéraires**. Comprend les [itinéraires OSM](../map/routes/types-of-routes.md) pour divers types d'activités.  
        Comprend *14* types de filtres : **Checkpoint**, **Cycling network node**, **Hiking network node**, **Routes network (cycling)**, **Routes network (hiking)**, **Route point category**, **Air Sports**, **Cycling**, **Driving**, **Foot**, **Motorcycling**, **Other routes**, **Water sports**, **Winter sports**.

 18. **Sites touristiques**. C'est une activité au cours de laquelle les gens visitent des lieux ou des sites intéressants pour se familiariser avec eux et apprécier leur beauté, leur histoire ou leur importance.  
        Comprend *8* types de filtres.

 19. **Sport**. Comprend des zones pour les activités sportives.  
        Comprend *11* types de filtres.

 20. **Magasin**. [Magasin](https://wiki.openstreetmap.org/wiki/Key:shop) fait référence à une variété d'établissements et d'entreprises qui proposent divers biens ou services à la vente, tels que les épiceries, les magasins de vêtements, les magasins d'électronique, et autres.  
        Comprend *36* types de filtres.

 21. **Tourisme**. Le [Tourisme](https://wiki.openstreetmap.org/wiki/Key:tourism) comprend les lieux et les choses d'intérêt spécifique pour les touristes, y compris les lieux à voir, les lieux où séjourner, et les choses et lieux fournissant des informations et un soutien aux touristes.  
        Comprend *32* types de filtres.


### Réorganiser les catégories {#rearrange-categories}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Recherche POI Android](@site/static/img/search/search_poi_rearrange_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Recherche POI iOS](@site/static/img/search/search_poi_rearrange_ios.png)

</TabItem>

</Tabs>

La fonction Réorganiser les catégories vous permet de lister uniquement les catégories dont vous avez besoin et de les organiser dans l'ordre qui vous convient le mieux.

Description et comment l'utiliser :

- Initialement, *la liste est triée par ordre alphabétique.* Les catégories créées sont également ajoutées par ordre alphabétique.
- Les modifications dans la liste des catégories sont effectuées pour chaque profil séparément.
- Déplacez les catégories par glisser-déposer à la bonne position dans la liste.
- *Pour masquer* les catégories inutiles, appuyez sur l'icône **moins**.
- **Disponable**. Les catégories précédemment *Masquées* peuvent être remises dans la liste affichée en appuyant sur l'icône **plus**.
- Utilisez le bouton **Réinitialiser** pour ramener la liste à son état prédéfini.
- Les catégories créées avec la [Recherche personnalisée](#customize-poi-search) ou les [Filtres](#save-new-custom-filters) peuvent être supprimées à l'aide de l'icône **Supprimer**.  

![Recherche POI Android](@site/static/img/search/search_poi_rearrange_del_andr.png)  


### Recherche en ligne {#online-search}

<InfoAndroidOnly/>

![Recherche POI Android](@site/static/img/search/search_online_2_andr_new.png)  

La **Recherche en ligne** permet de trouver des lieux, des adresses et des points d'intérêt en temps réel. OsmAnd utilise [Nominatim](https://nominatim.openstreetmap.org/ui/search.html), un géocodeur en ligne développé par OpenStreetMap qui traduit les requêtes textuelles des utilisateurs en coordonnées géographiques et vice-versa.  

La recherche en ligne comprend les fonctionnalités suivantes :

1. **Recherche par lieu** - Vous pouvez saisir le nom d'une ville, d'une rue, d'un quartier ou d'un autre lieu et OsmAnd fournira des résultats correspondant à la requête.
2. **Géocodage** - La recherche en ligne convertit vos requêtes textuelles en coordonnées géographiques, permettant une localisation précise.
3. **Géocodage inversé** - Vous pouvez saisir des coordonnées géographiques et la recherche renverra l'emplacement correspondant sous forme de nom de ville, de nom de rue ou de lieu sur la carte.
4. **Recherche par points d'intérêt** - Permet de rechercher différents points par nom ou par catégorie.

Utilisation de la recherche en ligne :

- La recherche en ligne garantit que les données sont à jour et que les mises à jour sont disponibles, car le service est constamment mis à jour et utilise des sources de données ouvertes.
- Elle offre une large couverture de lieux et d'objets, vous permettant de trouver des lieux d'intérêt dans différentes régions du monde.
- Les recherches en ligne sont en temps réel, offrant un accès rapide aux résultats de recherche.
- Utile dans les villes et sur les autoroutes avec une bonne couverture Internet.
- La recherche en ligne est pratique à utiliser s'il n'y a pas de cartes de la région et s'il est impossible de les télécharger.
- *Nécessite une connexion Internet constante et stable.*  

Pour améliorer les résultats, avant d'utiliser l'outil de recherche, zoomez sur la carte pour vous rapprocher de l'endroit où vous devez trouver un lieu spécifique. Si rien n'est trouvé à proximité, vous pouvez [augmenter le rayon de recherche](./search-all.md#how-to-use). Lors d'une recherche hors ligne, si les résultats requis ne sont pas disponibles, OsmAnd suggère d'utiliser la recherche en ligne.  

Vous pouvez trouver des informations sur la Navigation en ligne dans l'article [Routage en ligne](../navigation/routing/online-routing.md).


## Personnaliser la recherche de POI {#customize-poi-search}

La personnalisation de la recherche de POI est une fonction de recherche avancée qui vous permet de trouver des POI de différentes catégories et de les combiner pour une recherche plus précise et personnalisée. Contrairement à la recherche de POI standard, qui est limitée à certaines catégories prédéfinies, la recherche de POI personnalisée offre la flexibilité de sélectionner et de combiner différents types de POI.  

Par exemple, vous pouvez rechercher simultanément des restaurants et des pharmacies pour trouver l'endroit le plus proche pour dîner, puis prendre vos médicaments. Ou rechercher la station-service et le garage les plus proches lorsque vous avez un problème avec votre voiture.  

Cette fonctionnalité est particulièrement utile dans divers cas :  

- *Voyage*. En voyage, l'utilisation de la recherche personnalisée vous permet de trouver rapidement différents lieux d'intérêt et de les combiner pour créer un itinéraire optimal.
- *Urgences*. Si vous avez besoin de trouver rapidement plusieurs types de services, vous pouvez utiliser une recherche de POI personnalisée pour obtenir toutes les informations dont vous avez besoin.
- *Recherche de services à proximité*. La recherche personnalisée vous permet de combiner différentes catégories de POI pour une recherche facile si vous avez besoin de trouver plusieurs types de services dans un certain quartier ou sur une certaine section de l'itinéraire.

### Filtre de POI personnalisé {#custom-poi-filter}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Recherche personnalisée Android](@site/static/img/search/search_custom_filter_andr.png)   ![Recherche personnalisée Android](@site/static/img/search/search_custom_filter_second_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

<!--
![Custom POI iOS](@site/static/img/search/custom_poi_ios.png)   ![Custom POI types iOS](@site/static/img/search/custom_poi_types_ios.png)
-->

![POI personnalisé iOS](@site/static/img/search/custom_poi_filter_1_ios.png)   ![Types de POI personnalisés iOS](@site/static/img/search/custom_poi_filter_2_ios.png)

</TabItem>

</Tabs>  

Le *filtre de POI personnalisé* comprend des ensembles de catégories de commodités constitués de valeurs pertinentes. OsmAnd vous permet de collecter et de combiner les types de POI requis à partir d'une ou plusieurs catégories suggérées.  

Pour créer des filtres personnalisés pour trouver des lieux sur la carte, sélectionnez les catégories et sous-catégories d'intérêt pertinentes. Vous pouvez [enregistrer](#save-new-custom-filters) ces filtres pour une utilisation ultérieure ou les [modifier](#edit-an-existing-filter) si nécessaire. Alternativement, vous pouvez afficher les données filtrées sans les enregistrer en appuyant sur le bouton *Afficher*. Cependant, notez que si vous n'enregistrez pas les filtres, toutes les sélections seront annulées une fois que vous changerez de recherche ou quitterez l'outil de recherche.

- Chaque catégorie de commodité contient une liste de valeurs génériques disponibles pour les types de POI.
- Vous avez la possibilité de les sélectionner ou de les désélectionner individuellement en appuyant sur le champ du type qui vous intéresse.
- *Tout sélectionner* - Pour ce faire, sélectionnez le bouton à bascule.
- Affinez la liste en excluant ceux qui ne sont pas nécessaires - Commencez à taper le nom suggéré dans le champ *Rechercher des types de POI*.  

### Catégories et leurs filtres {#categories-and-their-filters}

1. **<Translate android="true" ids="amenity_type_administrative"/>**. Comprend 25 types : *Jardins familiaux, Atoll, Arrondissement, Ville, Pâté de maisons, Pays, Palais de justice, Douanes, Bureau diplomatique, Ferme, Gouvernement, Hameau, Île, Îlot, Habitation isolée, Localité, Quartier, Police, Prison, Quartier, Zone résidentielle, Banlieue, Ville, Mairie, Village*.  

2. **Noël**. Comprend 5 types de filtres : *Événement de Noël, Marché de Noël, Pyramide de Noël, Boutique de Noël, Sapin de Noël*.

3. **<Translate android="true" ids="amenity_type_education"/>**. Comprend 18 types : *Dressage d'animaux, Garde d'enfants, Collège, École de danse, Dojo, Terrain d'entraînement à la conduite, Auto-école, Établissement d'enseignement, Maternelle, École de langues, Bibliothèque, Arrêt de bibliobus, École de musique, École, Logement étudiant, Centre de formation, École de soutien, Université*.  

4. **<Translate android="true" ids="amenity_type_emergency"/>**. Comprend 26 types de filtres.  

<!--
5. **Emergency infrastructure**. Includes 12 types of filters.  
-->

5. **<Translate android="true" ids="amenity_type_finance"/>**. Comprend 12 types de filtres.

6. **Alimentation**. Comprend 12 types de filtres.  

7. **Danger**. Comprend 5 types : *Risque d'avalanche, Risque d'érosion, Risque d'inondage, Risque nucléaire, Route glissante*. La catégorie Danger inclut à la fois les POI avec des étiquettes hazard=* sur les nœuds et les segments de route ou de chemin (ways) marqués avec la même étiquette, s'ils sont exportés en tant qu'objets recherchables. Pour un aperçu visuel de toutes les icônes de danger utilisées sur la carte, consultez la section [Danger](https://osmand.net/docs/user/map-legend/osmand/#hazard1).

8. **<Translate android="true" ids="amenity_type_healthcare"/>**. Comprend 31 types de filtres.

9. **<Translate android="true" ids="amenity_type_leisure"/>**. Comprend 148 types de filtres.  

10. **<Translate android="true" ids="amenity_type_man_made"/>**. Comprend 121 types de filtres.  

11. **<Translate android="true" ids="amenity_type_military"/>**. Comprend 7 types : *Zone de danger, Bunker militaire, Base navale militaire, Bureau militaire, Champ de tir militaire, Zone militaire, Site d'explosion nucléaire*.  

12. **<Translate android="true" ids="amenity_type_natural"/>**. Comprend 50 types de filtres.  

13. **Nautique**. Comprend 41 types de filtres.  

14. **<Translate android="true" ids="amenity_type_office"/>**. Comprend 39 types de filtres.

15. **Lieux populaires (Wikipédia)**. Comprend 1 type : *Wikipédia*.

<!--
17. **Private access**. Does not include any filters.
-->

16. **Itinéraires**. Comprend 15 types de filtres.  

17. **Service**. Comprend 111 types de filtres.

18. **<Translate android="true" ids="amenity_type_sport"/>**. Comprend 119 types de filtres.  

19. **Magasin**. Comprend 156 types de filtres.  

20. **<Translate android="true" ids="amenity_type_tourism"/>**. Comprend 103 types de filtres.

21. **Transport**. Comprend 97 types de filtres. 

22. **Voyage**. Comprend 2 types de filtres.

23. **Défini par l'utilisateur**. Comprend 1 type : *Autre code postal défini par l'utilisateur*.

<!--
:::note since OsmAnd 5.0 for Android
Available for search:

- Religious POIs based on the `amenity=place_of_worship` tag are divided into religious-specific locations such as churches, mosques, or synagogues.
- Minor amenities such as “bench”, "youth bench" (`amenity=bench`) are available in the category list.
:::
-->

### Enregistrer de nouveaux filtres personnalisés {#save-new-custom-filters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">


![Enregistrement POI personnalisé Android](@site/static/img/search/custom_poi_save_android.png) ![Enregistrement POI personnalisé Android](@site/static/img/search/custom_poi_save_1_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Enregistrement POI personnalisé iOS](@site/static/img/search/custom_poi_save_2_ios.png)

</TabItem>

</Tabs>

Pour **enregistrer** un filtre personnalisé, sélectionnez les types de filtres, puis :

- Appuyez sur le bouton *Afficher* et sélectionnez le bouton *Enregistrer* pour iOS ou le bouton avec l'*icône indiquant l'action d'enregistrement* pour Android.
- Saisissez un nom pour la nouvelle catégorie.
- Votre filtre apparaîtra dans la liste de l'onglet *Catégories* de l'outil de recherche.  

Autre façon d'**enregistrer** :

- Sélectionnez *[catégorie](#poi-search-by-categories) → [icône de filtre](#types-of-filters) →* sélectionnez les *types* de caractéristiques *→ menu à trois points → Enregistrer le filtre*.


### Modifier un filtre existant {#edit-an-existing-filter}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Suppression POI personnalisé Android](@site/static/img/search/custom_poi_delete_5_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Suppression POI personnalisé iOS](@site/static/img/search/custom_poi_delete_4_ios.webp)

</TabItem>

</Tabs>

Depuis l'écran principal :

- Appuyez sur le bouton *Loupe* dans le coin supérieur gauche de l'écran de l'appareil pour ouvrir le menu *Recherche*.
- Sélectionnez l'onglet *Catégories*.
- Sélectionnez une catégorie personnalisée enregistrée, et l'écran des résultats de recherche apparaît.
- Appuyez sur la puce de filtre à côté de la puce *Trier par* pour ouvrir l'écran *Filtres*.
- Appuyez sur le *menu à trois points*.
- Dans le menu déroulant, sélectionnez **Modifier le filtre**.
- Pour enregistrer une recherche de POI personnalisée après modification :  
    - Sélectionnez les catégories de POI et les types de filtres pour celles-ci *→* appuyez sur *Afficher → menu à trois points → Enregistrer sous →* saisissez un nouveau nom de filtre ou *enregistrez* les modifications dans le filtre actuel.


### Supprimer un filtre de POI personnalisé {#delete-custom-poi-filter}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Suppression POI personnalisé Android](@site/static/img/search/custom_poi_delete_4_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Suppression POI personnalisé iOS](@site/static/img/search/custom_poi_delete_2_ios.webp)

</TabItem>

</Tabs>

Vous ne pouvez supprimer que les catégories qui ont été créées à l'aide de filtres ou de la recherche personnalisée.

- Allez dans l'onglet [Catégories](#poi-search-by-categories) et sélectionnez celle requise.
- Appuyez sur la puce de filtre à côté de la puce *Trier par*.
- Dans le menu *Filtres*, appuyez sur le *menu à trois points* ( &#8285; ) situé dans le coin supérieur droit de l'écran.
- Sélectionnez **Supprimer le filtre**.
- ***Vous ne pouvez pas annuler la suppression.***


### Supprimer des catégories personnalisées (iOS) {#delete-custom-categories-ios}

![Suppression POI personnalisé iOS](@site/static/img/search/custom_poi_delete_3_ios.png)  

Une option supplémentaire uniquement pour l'application iOS est **Supprimer les catégories personnalisées**.

- Cet élément se trouve à la fin de la liste de l'onglet *Catégories*.
- Sélectionnez les catégories inutiles une par une ou *Tout sélectionner*.
- Appuyez sur le bouton **Supprimer**.  


## Articles connexes {#related-articles}

- [Rechercher tout](./search-all.md)
- [Rechercher une adresse](./search-address.md)
- [Historique de recherche](./search-history.md)
- [Rechercher des coordonnées](./search-coordinates.md)