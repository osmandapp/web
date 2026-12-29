---
source-hash: d43da7ec67660145b04965d60d0c3de99861b40e2580df01e41f994efe7f173f
sidebar_position: 9
title: Recursos e Personalizações
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AllStores from '@site/src/components/buttons/AllStores.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';


## Explorar o OsmAnd {#explore-osmand}

O OsmAnd é um aplicativo poderoso com uma vasta base de usuários e, além da sua documentação oficial, existem inúmeros recursos criados pela comunidade.  

Este artigo reúne links para manuais de usuário personalizados, grupos de redes sociais, plugins, estilos de mapa e muito mais. Explore estes recursos para expandir o seu conhecimento, personalizar a sua experiência OsmAnd e conectar-se com outros usuários.


## Grupos de Redes Sociais {#social-media-groups}

Para se conectar com outros usuários do OsmAnd, fazer perguntas e compartilhar a sua experiência, junte-se a um dos muitos grupos de redes sociais dedicados ao aplicativo. Estes grupos são comunidades vibrantes onde os usuários podem trocar dicas, discutir funcionalidades e procurar aconselhamento.

| Plataforma | Nome do Grupo | Descrição | Link |
| :-- | :-- | :-- | :-- |
| Facebook | OsmAnd users community (*Inglês*)  |  Este é um grupo onde usuários do OsmAnd podem ajudar outros usuários.  |  [Facebook](https://www.facebook.com/groups/osmandusers/) |
|  Facebook | Osmand-gebruikers (*Holandês*)  |  Wil je op de hoogte blijven van updates en/of wijzigingen in de app "Osmand", dan lees je deze hier. Ook tips, vragen, opmerkingen zijn welkom.  |  [Facebook](https://www.facebook.com/groups/1734792863427411) |
|  Facebook | OSMAND+ Aide Partage et Astuces (*Francês*)  |  Aide Partage et Astuces |  [Facebook](https://www.facebook.com/groups/584042065963135) |
|  Facebook | LC8 Rally OsmAnd user group (*Inglês*)  |  Para trocar experiências sobre o uso do OsmAnd. |  [Facebook](https://www.facebook.com/groups/1848734328597008) |
|  Facebook | Osmand Italian's friends (*Italiano*)  |  Para trocar experiências sobre o uso do OsmAnd. |  [Facebook](https://www.facebook.com/groups/231397842534959/) |
|  Google Groups | Osmand (*Inglês*)  | Um grupo onde os usuários compartilham dicas, respondem perguntas e discutem as funcionalidades do OsmAnd. | [Google Groups](https://groups.google.com/g/osmand)  |
|  Reddit | OsmAnd - discussion and support  | A comunidade do Reddit para usuários do OsmAnd. Faça perguntas, compartilhe experiências ou mostre seus estilos de mapa personalizados. |  [Reddit OsmAnd](https://www.reddit.com/r/osmand/) |
|  Telegram | OsmAnd News channel (*Inglês*)  | O grupo oficial do OsmAnd para anúncios e atualizações diretamente dos desenvolvedores. |  [Telegram OsmAnd](https://t.me/OsmAnd_News) |
|  X (Twitter) | OsmAnd news channel  | Grupo oficial do OsmAnd para discussões ao vivo, anúncios e atualizações. | [X (Twitter) OsmAnd](https://x.com/osmandapp/) |
|  Instagram | OsmAnd news channel | Uma comunidade onde você pode conversar, compartilhar dicas e obter ajuda com as funcionalidades do OsmAnd. | [Instagram OsmAnd](https://www.instagram.com/osmand.map/) |


## Conversores {#converters}

A lista abaixo fornece conversores para vários tipos de dados suportados pelo OsmAnd, permitindo aos usuários transferir, modificar e integrar diferentes formatos de dados.

| Tipo | Descrição | Link |
|-- | -- | --|
| GoogleMap To OSMAnd GPX | Cria uma pasta de arquivos GPX no estilo OsmAnd a partir de um mapa do Google My Maps (GMap) | [GitHub](https://github.com/tmusolf/GoogleMapToOSMAndGPX) |
| KML to OsmAnd GPX | Script Python para converter arquivos *KML* para o formato *GPX* do OsmAnd com ícones. Outras ferramentas disponíveis. |[GitHub](https://github.com/tmusolf/KMLtoOSMAndGPX) |
| KMZ to GPX | Script Python para converter arquivos *KMZ* para o formato *GPX*, incluindo ícones. | [GitHub](https://github.com/mariush444/gmapIcons2osmand) |
| Garmin | Ferramenta para converter arquivos Garmin Basecamp para OsmAnd. | [GitHub](https://github.com/maurizioandreotti/GPX-Basecamp-2-OsmAnd)|
| GeoPDF/Tiff, ozi to OsmAnd | Conversão de formatos de mapa geoPDF, geoTiff e ozi para OsmAnd. | [GitHub](https://github.com/mariush444/raster2osmand) |
| GPX to KML | Ferramenta para converter arquivos *GPX* do OsmAnd para o formato *KML*, preservando os ícones. | [GitHub](https://github.com/mariush444/osmand2kml) |
| iOverlander GPX to OsmAnd | Script Python para converter arquivos *GPX* do iOverlander exportados para OsmAnd com ícones. | [GitHub](https://github.com/mariush444/Osmand-tools/blob/main/iOver.zip) |
| Topo map into printable| Esta é [uma ferramenta](https://github.com/acui/osmand_topo_map_generator) para gerar um mapa topográfico imprimível usando capturas de tela do OsmAnd (https://osmand.net). O mapa usa a grade UTM e tem informações de declinação. Deve ser usado com uma bússola ou um dispositivo GPS com coordenadas UTM.| [GitHub](https://github.com/acui/osmand_topo_map_generator)|
| GPX Solar | O GPXsolar projeta um raio em direção ao sol a partir de cada ponto de uma trilha GPX e testa-o contra o terreno e a vegetação (0,5 m HD LiDAR / IGN), para uma data e hora específicas. Ele informa, metro a metro, se é sol ou sombra. | [GPX Solar](https://github.com/nico579/gpxsolar)|
| lidar2map | Uma ferramenta autônoma que baixa dados LiDAR públicos de portais nacionais em 22 países | [lidar2map](https://github.com/nico579/lidar2map)|
| GPX slope colors | Colore uma trilha GPX de acordo com a inclinação: subidas, descidas e trechos planos tornam-se trilhas separadas, cada uma com sua própria cor, gravada no arquivo para que o OsmAnd as exiba. O gradiente tem sinal, portanto segue o sentido do deslocamento. | [GitHub](https://github.com/xdanielex/gpx-slope-colors) |

## Recursos Personalizados {#custom-resources}

### Manuais {#manuals}

A documentação oficial do OsmAnd é completa, mas a comunidade também produziu uma série de manuais personalizados para ajudar os usuários com funcionalidades e casos de uso específicos.  

Estes manuais, disponíveis em vários idiomas, muitas vezes fornecem informações únicas, dicas e truques que podem não estar cobertos nos guias oficiais. Estes recursos são adições convenientes ao [Guia do Usuário do OsmAnd](https://osmand.net/docs/user/), oferecendo mais informações sobre as funcionalidades do aplicativo.

| Idioma | Descrição | Link |
| :-- | :-- | :-- |
| Espanhol  |  ¿Qué es OsmAnd y para qué sirve?  |  [Goiena](https://www.goiena.org/osmand) |
| Espanhol  |  Este manual tiene el fin de explicar detalladamente todas las funciones que tiene esta app, entre ellas explicar de qué manera funciona el waypoint, los tracks y el Go to. Todo ello con la intención de obtener más herramientas para la navegación virtual y que sirva como herramienta para los trabajos geodésicos. |  [Geodesia](https://www.studocu.com/pe/document/universidad-nacional-de-ingenieria/geodesia/manual-de-uso-aplicativo-osmand-gps-trabajo-de-campo/18722995) |
| Espanhol  |  OSMAnd, alternativa libre a Google Maps con muchas funciones.  |  [Mapcolabora](https://mapcolabora.org/post/2024/2024-05-21-intro_osmand/) |
| Tcheco   | OsmAnd CZ je český web podporující navigaci OsmAnd. Najdete zde návody, testy, tipy, aktuality a recenze.   | [OsmAnd CZ](https://osmand.cz/) |
| Francês  | Ces tutoriels sont désormais disponible sur cette chaîne YouTube.  | [RandoVélo](https://randovelo.touteslatitudes.fr/osmand/)  |
| Italiano | Guida non ufficiale a OsmAnd, l'app di cartografia e navigazione per Android e iOS -- In Italiano!  | [GuidaOsmAnd](https://github.com/Max1234-Ita/GuidaOsmand)   |
| Holandês | OsmAnd Handleiding 2021. | [OsmAnd Handleiding 2021](https://compostelagenootschap.be/wp-content/uploads/2021/09/OsmAnd_handleiding_v2.pdf)   |
| Holandês | OsmAnd Nederlandse instructie. | [Nederlandse instructie](https://docs.google.com/document/d/1JdyVswTcfrpVmflLZ_WBKEhmndlJBl57qPuAWFv5Pqg/edit?usp=drivesdk)   |
| Holandês | Filmpjes zijn door mij gemaakt met korte en duidelijke uitleg over de werking van Osmand. | [Janiek.de](https://www.janiek.be/?fbclid=IwZXh0bgNhZW0CMTAAAR2zi1q2NqTAc14Y_7W129qapWYQLVxW1e8CuY19_KtplyV6z613q3W6nWo_aem_xWMmPwTXqmVA43tIxhB-VA)   |
| Alemão | Osmand Anleitung: Kostenlose Karten- und Navigations App  |  [Rudis Smartphone Tipps](https://www.smartphone-tipp.de/apps/anleitung-osmand/) |
| Russo  | Навигация для бездорожья, экспедиций, воды (и не только)! OsmAnd! – пора сменить олдскульный Ozi-к, не теряя генштаба, спутника, openstreetmap, и прочих прелестей! Инструкция, Руководство и Фишки!  |  [Drive2](https://www.drive2.ru/l/533880791202005393/) |


### Plugins {#plugins}

A seguir, uma lista de [plugins personalizados](../plugins/custom.md) desenvolvidos pela equipe OsmAnd e pela sua comunidade de usuários, oferecendo funcionalidades aprimoradas para casos de uso específicos.

| Nome | Descrição | Link do Plugin |
|--|--|--|
| Advanced Profiles & Maps  | Dados do [OsmAnd Rendering Github](https://github.com/OsmAnd-Rendering). O plugin adiciona estilos de mapa Enduro, CycloRoute e Caminhada (mais informações [aqui](../map/map-styles.md#default-map-styles)) e 5 novos [perfis](https://osmand.net/docs/user/personal/profiles) (Pedestre, Bicicleta e três perfis de Motocicleta). Também fornece mapas online para Espanha, França, Noruega, Suíça, Áustria, Bélgica e Argentina através do menu [Mapas e Recursos](../personal/maps-resources.md#extra-maps) na pasta *Advanced Online Maps*. | [Advanced Profiles & Maps](https://osmand.net/uploads/plugins/osmand.rendering.plugin/1/osmand.rendering.plugin-1.osf)  |
| Saudi Arabia Desert Maps by Rahal Team  | Um mapa offline profissional do Reino da Arábia Saudita, incluindo características topográficas, estradas, cidades, aldeias e fontes de água. Perfeito para viagens no deserto. Visite [Rahal Maps](https://rahalteam.com) para mais informações. | [🇸🇦 Saudi Arabia Desert Maps by Rahal Team](https://osmand.net/uploads/plugins/desert.saudi.plugin/1/desert.saudi.plugin-1.osf)  |
| 3D Position Icons  | Este pacote adiciona uma opção de modelo 3D para perfis (É um exemplo de como adicionar o seu próprio ícone 3D ao OsmAnd). Personalize a aparência através do menu: [*Menu OsmAnd → Configurações → Perfil → Aparência do perfil → escolha o 4º-5º ícone do ícone de Posição*](../personal/profiles.md#profile-appearance). | [3D Position Icons](https://osmand.net/uploads/plugins/model.plugin/1/model.plugin-1.osf)  |
| AnyGIS Online Maps Collection | Dados da [página web AnyGIS](https://anygis.ru/index_en). Uma coleção de várias fontes de mapas online, incluindo mapas de satélite, turísticos e históricos, entre outros.  | [AnyGIS Online Maps Collection](https://osmand.net/uploads/plugins/ru.anygis.plugin/2/ru.anygis.plugin-2.osf)  |
| Offline Map Legend | Este pacote adiciona uma legenda de mapa offline (versão 1.01; 03-04-2024), acessível via *Menu → Meus Lugares → Favoritos → Legenda do mapa*. A legenda do mapa também está disponível [neste local](https://osmand.net/map/?pin=45.738777,36.493324#12/45.7340/36.5059)  | [Offline Map Legend](https://osmand.net/uploads/plugins/legend.plugin/1/legend.plugin-1.osf)  |
| 🇺🇸US Lands & Trails | Uma coleção de mapas especializados dos EUA, convertidos para o formato OBF do OsmAnd, apresentando<ul><li>[Terras públicas e áreas protegidas do USGS (PAD-US 3.0), por estado](https://www.usgs.gov/programs/gap-analysis-project/science/pad-us-data-overview),</li><li>[Trilhas e Estradas do USFS, em todo o país](https://www.fs.usda.gov/visit/maps),</li><li>[Estradas e Trilhas do BLM, em todo o país](https://www.blm.gov/maps),</li><li>[POIs de Atividades Recreativas do BLM, em todo o país](https://www.blm.gov/maps),</li><li>[Terras privadas (dados de parcelas), para alguns estados](https://www.usgs.gov/core-science-systems/ngp/tnm-corps/authoritative-source-parcel-viewer)</li></ul>Mais informações no [Reddit](https://www.reddit.com/r/OsmAnd/comments/19erp5z/padus_usgs_topo_usgs_national_map_arcgis_world/). | [🇺🇸US Lands & Trails](https://osmand.net/uploads/plugins/us.maps/2/us.maps-2.osf)  |
| 🇵🇱Poland UMP Map | [UMP](https://ump.waw.pl/) cobre a maior parte da Polônia com um esforço de desenvolvimento contínuo. Por muito tempo, o nome UMP-pcPL (mapą prawie toda a Polônia) foi usado. | [🇵🇱Poland UMP Map](https://osmand.net/uploads/plugins/UMP_map.plugin/1/UMP_map.plugin-1.osf)  |
| Outdoor Explorer  |  Este plugin inclui um estilo de mapa leve que melhora a visibilidade de estradas e trilhas não pavimentadas no OsmAnd.  | [Outdoor Explorer](https://osmand.net/uploads/plugins/outdoor-explorer.plugin/1/outdoor-explorer.plugin-1.osf)  |
| 🇺🇸GeOsm Colorado Geology | Um mapa geológico offline do Colorado: unidades de rocha que podem ser tocadas, com descrições, falhas, resumos de fósseis, minas e símbolos de direção e mergulho, com um estilo de mapa "GeOsm geology" e pontos de referência opcionais com fotos. Dados de [Macrostrat](https://macrostrat.org), USGS, National Park Service e Paleobiology Database. [Notas de instalação e código-fonte](https://github.com/Ogrueb/GeOsmAnd). | [🇺🇸GeOsm Colorado Geology](https://github.com/Ogrueb/GeOsmAnd/releases/latest/download/GeOsm_Colorado.osf) |


### Estilos de Mapa {#map-styles}

O arquivo [render.xml](https://github.com/osmandapp/OsmAnd-resources/blob/master/rendering_styles/default.render.xml) (Estilo de Mapa) padrão [pode ser modificado](../../technical/osmand-file-formats/osmand-rendering-style.md) para se adequar às preferências individuais. A seguir, uma tabela de estilos de mapa sugeridos pelos usuários.

| Nome da Fonte | Descrição | Link |
| -- | -- | --|
| Gravel Roads Seeker | Estilo de mapa que oferece uma melhor visualização da superfície da estrada, distinguindo entre estradas pavimentadas e não pavimentadas (página web em *Francês*). | [Gravel Roads Seeker](https://sites.google.com/view/gravel-roads-seeker/planification-navigation/osmand) |
| OsmAnd Rendering GitHUB | Uma coleção de acesso a mapas online, mapas topográficos, ortofotos e outros recursos geográficos disponíveis em algumas das principais instituições geográficas de diferentes países. As atualizações são contínuas, mas se algum arquivo estiver desatualizado, os usuários são encorajados a notificar. | [Online Maps: ARG, AT, BE, CH, ES, FR, NO](https://github.com/OsmAnd-Rendering/Online-Maps) |
| TopoHAWater | Um mapa topográfico com uma opção *Ocultar Toda a Água*, contribuído por [mariush444](https://github.com/mariush444/Osmand-tools). |[TopoHAWater.osf](https://github.com/mariush444/Osmand-tools/raw/main/TopoHAWater.osf)|
| UniMap | O repositório foi projetado para fornecer estilos de mapa personalizados criados por usuários para outros usuários. |[UniMap from GitHub](https://github.com/basings/OsmAnd-custom-map-styles)|
| OsmAndRailwayStyles | Estilos de mapa offline focados em ferrovias, usando um esquema de cores semelhante ao [OpenRailwayMap](https://www.openrailwaymap.org/). |[OsmAndRailwayStyles GitHub](https://github.com/fuzzysolutions/OsmAndRailwayStyles)|
| Highlighted Admin Boundaries | O estilo de renderização do mapa é baseado no padrão do OsmAnd, com Limites Administrativos mais destacados para melhor visibilidade. |[Highlighted Admin Boundaries](https://github.com/Max1234-Ita/GuidaOsmand/blob/main/risorse/rendering/en_highlighted_boundaries.md)|
| Open Fiets map | [The Openfietsmap](https://sites.google.com/site/openfietsmap/home?authuser=0) é um estilo de mapa focado em ciclismo, destacando ciclovias (em vermelho), rotas de ciclismo (tracejado azul), ciclovias (tracejado vermelho) e estradas com tráfego de veículos limitado, como ruas de bicicletas (bordas vermelhas sólidas).  |[OpenFietsMap-style GitHub](https://github.com/ligfietser/OFM_Osmand)|
| Selection Map Style | ["Selection" Map Style](https://groups.google.com/g/osmand/c/DS7WywdgsDA) é um estilo de mapa de Holder Tamm que permite escolher se deseja ocultar certos objetos ou não.  |["Selection" Map Style](https://groups.google.com/g/osmand/c/DS7WywdgsDA)|
| Slate coast | Uma versão recolorida do estilo padrão, inspirada nos mapas de jogos de mundo aberto: quarteirões cinzentos e água azul-esverdeada durante o dia, uma paleta neon à noite. Feito pela equipe OsmAnd e descrito no [artigo do blog](https://osmand.net/blog/slate-coast-style). |[slate-coast.osf](https://osmand.net/uploads/osf/slate-coast.osf?utm_source=docs&utm_medium=website&utm_campaign=slate_coast_style)|
| ExplorerRS | [O estilo de renderização ExplorerRS](https://github.com/sykoram/OsmAnd-ExplorerRS) é principalmente baseado no UniMap e routes.addon.render.xml  |["ExplorerRS" Map Style](https://github.com/sykoram/OsmAnd-ExplorerRS/blob/main/README.md)|
| Storm Chasing | [Este é um estilo de renderização OsmAnd otimizado para caça a tempestades](https://github.com/pqo/stormchasing-rendering-style)  |[Stormchasing rendering style](https://github.com/pqo/stormchasing-rendering-style/blob/main/stormchasing.render.xml)|
| Forest and Wildlife Sanctuaries | Destaca as áreas de santuários florestais e de vida selvagem nos Alpes da Baviera, com limites coloridos ou polígonos sombreados. | [ProtectedAreasRendering](https://github.com/Chefche/OsmandProtectedAreasRendering) |


### Roteamento

O arquivo `routing.xml` predefinido pode ser personalizado para ajustar algoritmos e parâmetros de roteamento para condições específicas.

| Nome da Fonte | Descrição | Link |
| -- | -- | --|
| Weather-aware Routing (Gh0stz0x) | Modificação personalizada de `routing.xml` que ajusta o cálculo de rotas para condições de chuva, tendo em conta o tipo de superfície (por exemplo, rocha nua), inclinação e classificações oficiais de dificuldade de trilhas (escalas CAI/SAC), além de uma lógica melhorada de "Evitar Túneis". | [Gh0stz0x/OsmAnd-resources](https://github.com/Gh0stz0x/OsmAnd-resources) |


### Mapas Offline {#offline-maps}

Mapas vetoriais personalizados (arquivos OBF) gerados por usuários.

| Nome da Fonte | Descrição | Link|
| -- | -- | --|
| OpenSuperMaps | Mapas gerados por [pnoll1](https://github.com/pnoll1), oferecendo mapas vetoriais detalhados. |[OpenSuperMap](https://opensupermaps.com/)|
| UMP PL | [UMP-pcPL](https://ump.waw.pl/) - um mapa alternativo da Polônia. |[UMP-PL plugin](https://github.com/mariush444/Osmand-tools/blob/main/UMP-PL-OsmAnd_v4_plugin.osf)|


### Coleção de Mapas Online {#online-maps-collection}

A tabela a seguir lista várias fontes de mapas online preparadas por usuários, oferecendo acesso a dados de mapas especializados de diferentes regiões geográficas e serviços.

| Nome | Descrição | Link|
| -- | -- | --|
| Gravel Roads Seeker | Mapa de estradas de gravilha (página web em *Francês*). Um mapa online gerado em tempo real a partir de servidores de mosaicos, como WMTS (Web Map Tile Service) ou WMS (Web Map Service). | [Gravel Roads Seeker](https://sites.google.com/view/gravel-roads-seeker/cartes-hors-route/cartes-online?authuser=0) |
| OsmAnd Rendering GitHUB | Uma coleção de mapas online, incluindo topográficos, ortofotos e outros, disponíveis em alguns dos principais institutos geográficos de diferentes países. | [OsmAnd Rendering GitHub](https://osmand-rendering.github.io/Online-Maps/index_EN.html) |
| RainViewer | Mapa [RainViewer](https://www.rainviewer.com/api/weather-maps-api.html) com vários [esquemas de cores](https://www.rainviewer.com/api/color-schemes.html) |[RainViewer-osf data](https://github.com/mariush444/Osmand-tools/raw/main/RainViewer.osf) |
| Basemap AT WMTS | O conjunto de mapas da Áustria baseado em [basemap.at WMTS](https://basemap.at/en/) criado por mariush444 |[Austria-basemap.osf](https://github.com/mariush444/Osmand-tools/raw/main/%F0%9F%87%A6%F0%9F%87%B9%20Austria-basemap.osf)|
| OsmAnd maps IGN (FR) | O conjunto de mapas fornecidos pelo instituto geográfico francês IGN. | [OsmAnd maps IGN (FR) - GitHub](https://github.com/OSM-Plein-Air/OsmAnd-maps-IGN/releases)|
| AnyGis maps collection | O site fornece uma coleção de mapas para férias no campo, incluindo mapas turísticos, de montanha, náuticos e muitos outros. | [AnyGis](http://anygis.ru/Web/Html/Osmand_en)|
| PREVIFOC Wildfire Risk (ES) | Sobreposição independente do OsmAnd que mostra os níveis de risco de incêndio florestal de hoje e de amanhã para a Comunitat Valenciana, Espanha, usando dados públicos oficiais. | [Projeto e instalação](https://previfoc.davidramosweb.com) · [GitHub](https://github.com/davidramosweb/OsmAnd-incendios) · [Pacote `.osf` direto](https://previfoc.davidramosweb.com/previfoc.osf) |





<!-- Hardware

| hardware|	!!! there are commercial companies but the links are NOT affiliated !!!	|
|--|--|
| barbuttons|	[JaxeADV](https://jaxeadv.com/barbuttons) </br> [ARN Rally](https://www.arnrally.com/arn-rally/en/products/remotes)</br>[SilverFox](https://www.silverfoxcontrollers.com/)</br>[Remotek](https://www.remotek.no/)</br>[7SOLID](https://7solid.myshopify.com/en)</br>[THORK RACING](https://www.thorkracing.com/produto/dmd-remote1/)</br>[summiot](https://summiot.com/en/)</br>[URSAE system](https://ursaesystem.com/)</br>[Carpe Iter](https://carpe-iter.eu/)</br>[HEASA PARTS](https://hesaparts.com/en/categoria-producto/remote-12v-en-en/) |

-->

## Envolva-se com o OsmAnd: Compartilhe, Sugira e Conecte-se {#engage-with-osmand-share-suggest-and-connect}

Se tiver alguma sugestão para novos estilos de mapa, plugins, ou talvez queira contribuir com as suas próprias criações para expandir os recursos da comunidade OsmAnd, por favor entre em contato conosco. Agradecemos e damos as boas-vindas às suas contribuições para desenvolver ainda mais a base de dados do OsmAnd.

- **Siga**: <LinksSocial/>  

- **Junte-se**: <LinksTelegram/>  

- **Obtenha**: <AllStores/>