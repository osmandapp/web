---
source-hash: 2da53a8aa242bb195e58636b6ecf74b3bda942f80025c592da823faa4061ce50
sidebar_position: 4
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


# Android 5.5 {#android-55}



## Participar do Beta {#join-beta}

O OsmAnd lança várias compilações Prontas para Uso diariamente, permitindo que você acompanhe novos recursos e participe do processo de tradução do OsmAnd. Você pode participar dos testes da versão beta do OsmAnd usando o Google Play.

<div class="button-row">
  <a class="button button--active" href="https://play.google.com/apps/testing/net.osmand.plus">OsmAnd+</a>
  <a class="button button--active" href="https://play.google.com/apps/testing/net.osmand">OsmAnd</a>
</div>  

<br/>


## O que há de novo {#whats-new}

- A **[Pesquisa Espacial](https://osmand.net/blog/offline-search-video)** vem ativada por padrão, com classificação mais precisa, sinônimos e sugestões de correção para palavras escritas incorretamente.
- O **[Android Auto](https://osmand.net/docs/user/navigation/auto-car)** é gratuito para todos os usuários e recebe [sugestões a partir de destinos recentes](https://osmand.net/docs/user/navigation/auto-car#dashboard-suggestions), [Deslocamento livre](https://osmand.net/docs/user/navigation/auto-car#destination-points) automático durante a condução e suporte ao [Google Assistente e ao Gemini](https://osmand.net/docs/user/navigation/auto-car#voice-control).
- A **[versão gratuita](https://osmand.net/docs/user/purchases/android#free-and-paid-features)** inclui todos os mapas de uma região.
- Novo **plugin Panoramax** com imagens em nível de rua como camada do mapa, filtradas por colaborador, data e tipo.
- **[Sombras do sol](https://osmand.net/docs/user/plugins/topography#sun-position)** realistas projetadas por edifícios 3D e pelo terreno, e **[Sombras do terreno](https://osmand.net/docs/user/plugins/topography#terrain-shadows-android)** ajustáveis para o Relevo 3D.
- Biblioteca de mídia em **[Meus Lugares](https://osmand.net/docs/user/personal/myplaces)** que reúne suas fotos, vídeos e notas de áudio em um só lugar.
- Linhas tracejadas e pontilhadas na **[aparência da trilha](https://osmand.net/docs/user/map/tracks/appearance#track-appearance-settings)**, também disponíveis como aparência padrão de uma pasta.
- Novas configurações de Velocidade de viagem com uma faixa de velocidade para o cálculo da rota e um horário de chegada baseado na sua velocidade real nos **[parâmetros do veículo](https://osmand.net/docs/user/navigation/guidance/vehicle-parameters#default-speed)**.
- Nova **[Ação rápida](https://osmand.net/docs/user/widgets/quick-action#my-places)** para mostrar ou ocultar uma ou várias trilhas com um único toque.
- Os rótulos das **[curvas de nível](https://osmand.net/docs/user/plugins/topography#contour-lines)** podem ficar voltados para a subida, como nos mapas topográficos em papel.
- Suporte a medidores de potência BLE em **[Sensores externos](https://osmand.net/docs/user/plugins/external-sensors#pair-new-sensor)**.

<!--
- Navigation settings included in route links.
- The trip recording "Notification" option is renamed to "Start from notification" to make clear it only adds a start button.
-->


## Correções de bugs {#bug-fixes}

- Corrigido um [problema](https://github.com/osmandapp/OsmAnd/issues/24228) em que esvaziar a lixeira do OsmAnd Cloud restaurava dados excluídos.
- Corrigidos os [anúncios de recálculo de rota](https://github.com/osmandapp/OsmAnd/issues/25544) que não correspondiam ao desvio real da rota.
- Corrigida a [bússola apontando 180° errado](https://github.com/osmandapp/OsmAnd/issues/26147) na orientação retrato invertida.
- Restauradas as [paradas com velocidade zero](https://github.com/osmandapp/OsmAnd/issues/26351) nos gráficos de velocidade.
- Resolvido o [desaparecimento do botão Iniciar](https://github.com/osmandapp/OsmAnd/issues/26305) da gravação de viagem com fonte ou tamanho de tela grandes.
- Evitado que a [aparência da trilha](https://github.com/osmandapp/OsmAnd/issues/25686) ficasse sem ser aplicada após a sincronização com o Cloud.
- Recuperados os [símbolos OSMC](https://github.com/osmandapp/OsmAnd/issues/26148) na lista O que há aqui que abre ao tocar em escudos de rotas sobrepostos.
- Atualizados os [horários de eclipses solares](https://github.com/osmandapp/OsmAnd/issues/25830) para mostrar horários locais em vez de mundiais.

<!--
- Fixed the parking position marker not showing when Favorites are hidden.
- Fixed imported Favorites going to the wrong folder.
-->