---
source-hash: 5817f269d9e628fcc7b7d03378650cc9a52f08177b4b21ca5f933a03a0e887bd
sidebar_position: 5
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

# iOS 5.5 {#ios-55}

## Participar do Beta {#join-beta}

As compilações beta do iOS (TestFlight) geralmente são fornecidas semanalmente (após uma demonstração do Team Sprint). Elas não contêm descrições e podem ter controle de versão contínuo. Presume-se que sejam estáveis e prontas para uso.  

<div>
  <a class="button button--active" href="https://testflight.apple.com/join/7poGNCKy">Participar do TestFlight</a>
</div>

<br/>


## Novidades {#whats-new}

- O **[CarPlay](https://osmand.net/docs/user/navigation/car-play)** é atualmente gratuito para todos os usuários e recebe novas [configurações](https://osmand.net/docs/user/navigation/car-play#settings) de orientação do mapa e taxa de quadros, com o Início disponível com um toque no menu Navegação.
- A **[versão gratuita](https://osmand.net/docs/user/purchases/ios#free-and-paid-features)** inclui todos os mapas de uma região.
- A **[Pesquisa](https://osmand.net/docs/user/search/search-all)** reformulada abre como um painel lateral sobre o mapa, com chips para ordenação, área de pesquisa e tipos de POI, e uma nova aba **[Explorar](https://osmand.net/docs/user/search/search-history)** com lugares populares próximos e o seu histórico.
- Novos **[formatos de coordenadas](https://osmand.net/docs/user/search/search-coordinates#customize-coordinate-format)**, incluindo sistemas EPSG, localizador Maidenhead e Swiss Grid, com um formato primário e uma lista de formatos preferidos.
- **[Layouts de widgets](https://osmand.net/docs/user/widgets/configure-screen#single-and-separate-layouts)** separados para Retrato e Paisagem, além de painéis superior e inferior **[Largos ou Compactos](https://osmand.net/docs/user/widgets/configure-screen#panels-layout)**.
- **[Aparência do painel de widgets](https://osmand.net/docs/user/widgets/configure-screen#widget-panel-appearance)** personalizável, com tamanho dos widgets, ícones e cores de texto e de fundo.
- Nova configuração **[Manter a tela ligada](https://osmand.net/docs/user/personal/profiles#appearance)** para cada perfil: seguir o tempo limite do sistema, manter a tela ligada apenas durante a navegação ou mantê-la sempre ligada.
- Os rótulos das **[curvas de nível](https://osmand.net/docs/user/plugins/topography#contour-lines)** podem ficar voltados para a subida, como nos mapas topográficos em papel.
- Configurações completas de aparência ao **[alterar vários Favoritos](https://osmand.net/docs/user/personal/favorites#bulk-edit--delete)** de uma só vez e nas ações rápidas **[Adicionar favorito e Adicionar ponto de passagem](https://osmand.net/docs/user/widgets/quick-action#my-places)**.
- Os **[destinos intermediários](https://osmand.net/docs/user/navigation/setup/route-details#turn-by-turn-information)** aparecem nos detalhes da rota com seu número, nome e a distância e o tempo desde o início.

## Correções de bugs {#bug-fixes}

- Corrigido um [problema](https://github.com/osmandapp/OsmAnd-iOS/issues/5696) em que esvaziar a lixeira do OsmAnd Cloud restaurava mapas e Favoritos excluídos.
- Corrigida a [elevação caindo para 0](https://github.com/osmandapp/OsmAnd-iOS/issues/5526) em trilhas gravadas em segundo plano.
- Resolvidos os [conflitos de sincronização do OsmAnd Cloud](https://github.com/osmandapp/OsmAnd-iOS/issues/5463) após atualizar mapas em vários dispositivos.
- Evitado que [Favoritos de pastas ocultas](https://github.com/osmandapp/OsmAnd-iOS/issues/5558) aparecessem nos resultados de pesquisa.
- Corrigido o [fechamento do Planejar uma rota](https://github.com/osmandapp/OsmAnd-iOS/issues/5947) ao tocar em uma trilha no mapa.
- Corrigido o [tempo de viagem a pé](https://github.com/osmandapp/OsmAnd-iOS/issues/5787) exibido para rotas de carro após Anexar às estradas.
- Corrigidos os [waypoints adicionados à trilha em gravação](https://github.com/osmandapp/OsmAnd-iOS/issues/5893) que não respondiam a toques.
- Eliminado o [piscar do ícone de waypoint](https://github.com/osmandapp/OsmAnd-iOS/issues/2764) durante a gravação da trilha.

<!--
- Fixed map updates for mappers with Devanagari and Eastern Arabic numerals.
- Fixed the map zooming out when you add a Quick Action while moving.
- Fixed KML import creating an empty track.
-->