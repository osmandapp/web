---
source-hash: 9fba3febb3976b4f66fedc9a6c2d4e8c305fe11e72aa3f7b02a2f5cf993505aa
sidebar_position: 3
---

# Personnaliser le moteur de routage {#customize-routing-engine}

Dans certains cas, vous pourriez vouloir étendre ou ajuster l'expérience de routage d'OsmAnd, afin de pouvoir ajouter des paramètres supplémentaires, ajouter des barrières supplémentaires ou modifier certaines pénalités. Veuillez jeter un œil à [routing.xml](https://github.com/osmandapp/OsmAnd-resources/blob/master/routing/routing.xml). Le routage d'OsmAnd utilise un algorithme A* bidirectionnel basé sur le temps le plus rapide (= distance/(speed*priority) + penalties) . C'est un format assez simple. Il est divisé en 7 sections (groupes d'évaluation) :

* access (1 autoriser, -1 ne pas autoriser)
* speed (nombre représentant la vitesse en km/h)
* priority (nombre entre 0 et 1) - un multiplicateur de la vitesse, qui reste limité par maxSpeed ; c'est donc le minimum (speed * multiplier, maxSpeed) qui sera utilisé pour A*
* oneway (1, -1 ou 0) - sert à préciser l'accès en fonction du sens du déplacement
* penalty_transition (pénalité en secondes) - sert à définir la pénalité lorsque l'utilisateur passe d'une route de classe supérieure à une route de classe inférieure. Par exemple, motorway - 10, trunk - 15 : si l'utilisateur passe de motorway à trunk, la pénalité sera de 5 secondes (=10 - 15). Cette pénalité sera utilisée par l'algorithme A*. Il n'y a pas de pénalité si l'utilisateur passe de motorway à trunk et il n'y a pas de pénalité si l'itinéraire continue de motorway à motorway.
* obstacle (pénalité en secondes) - définit la pénalité ajoutée au temps de routage
* obstacle_time (pénalité en secondes) - définit la pénalité affichée à l'utilisateur mais non prise en compte par le moteur de routage, c'est-à-dire : avec obstacle_time - 2 heures et obstacle - 1 minute, le moteur trouvera l'itinéraire le plus court en utilisant un obstacle de 1 minute, mais l'utilisateur verra que la durée de l'itinéraire est de 2 heures.

Pour tester [routing.xml](https://github.com/osmandapp/OsmAnd-resources/blob/master/routing/routing.xml), vous pouvez utiliser [OsmAndMapCreator](https://download.osmand.net/latest-night-build/OsmAndMapCreator-main.zip). Pour tester routing.xml sur l'appareil, vous pouvez simplement remplacer le fichier routing.xml par défaut dans le dossier racine d'OsmAnd avec la carte SD.