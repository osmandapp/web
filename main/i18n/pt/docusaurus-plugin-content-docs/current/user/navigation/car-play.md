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


## Visão Geral {#overview}

Dirigir um veículo e usar o telefone ou tablet ao mesmo tempo é geralmente proibido por lei por razões de segurança. O [***CarPlay***](https://www.apple.com/ios/carplay/) é um software que oferece uma versão adaptada e otimizada do aplicativo OsmAnd para uso seguro durante a condução, tornando mais fácil e seguro acessar as funções de navegação do aplicativo.

Para usar o *CarPlay* na tela do seu veículo, siga estes passos:

1. O *CarPlay* não está disponível em todos os países. Certifique-se de que é suportado no seu [país ou região](https://www.apple.com/uk/ios/feature-availability/#applecarplay-applecarplay) e que o *CarPlay* é suportado no seu [modelo de veículo](https://www.apple.com/ios/carplay/available-models/).
2. [Conecte seu dispositivo](https://support.apple.com/en-gb/HT203412) ao sistema multimídia do seu veículo usando uma porta USB ou sem fio com Wi-Fi ou Bluetooth. Ao conectar pela primeira vez, você pode precisar de permissão para usar o *CarPlay* no seu dispositivo.
3. Uma vez conectado, a *interface do CarPlay* aparecerá automaticamente na tela do seu veículo com todos os aplicativos disponíveis. Se a *tela inicial do CarPlay* não aparecer, selecione o *logotipo do CarPlay* no display do veículo.  

### Interface do CarPlay {#carplay-interface}

O *CarPlay* **não é uma replicação direta** do aplicativo móvel OsmAnd. Ele possui uma interface simplificada, focada em funções essenciais de navegação para garantir uma condução segura. Alguns recursos avançados não são suportados devido a limitações da plataforma.

A posição dos botões e do widget de navegação no *CarPlay* corresponde ao lado da barra de status do CarPlay. Ela depende da configuração de **Posição do Motorista** (mão esquerda ou mão direita) na unidade principal do seu carro, não de qualquer configuração dentro do CarPlay ou do aplicativo OsmAnd.

### Tela de Conexão {#connection-screen}

![CarPlay](@site/static/img/navigation/auto-car/car_play_connect_screen.png)

Enquanto seu dispositivo estiver conectado ao *CarPlay*, o mapa na tela do aplicativo estará bloqueado. Este é um recurso de segurança intencional para garantir que a navegação seja controlada exclusivamente a partir do display do carro, minimizando distrações durante a condução. Verifique as [perguntas comuns](#common-issues-and-solutions) sobre a tela de conexão.


### Interação com o Mapa {#interaction-with-the-map}

![Tela do CarPlay](@site/static/img/navigation/auto-car/car-play-Interaction(1).png)

O *CarPlay* exibe a interface do OsmAnd adaptada à tela do sistema multimídia do veículo. A interação com o mapa é limitada a:  

- [Minha Localização](../widgets/map-buttons.md#my-position-and-zoom). Move a parte visível do mapa para que sua localização atual fique no centro da tela.
- [Zoom](../widgets/map-buttons.md#my-position-and-zoom). Permite aumentar e diminuir o zoom da parte visível do mapa.

Para manter o mapa fluido e responsivo durante viagens longas, o OsmAnd limita automaticamente a taxa de quadros do mapa no *CarPlay* a 20 FPS (15 FPS em telas de veículos com taxa de atualização de 30 Hz). Isso também se aplica ao [Painel Multifuncional](#multifunction-dashboard).


## Parâmetros de Configuração Necessários {#required-setup-parameters}

![Tela do CarPlay](@site/static/img/navigation/auto-car/car-play-select-point-1.png)

- Primeiro, você precisa selecionar e configurar o perfil a ser usado ao conectar ao *CarPlay*. Você pode ler como configurar um perfil no artigo [Perfis (Configurações)](../personal/profiles).  
    - Um perfil conveniente para usar o *CarPlay* pode ser *Dirigir*, e o tipo de roteamento pode ser [Roteamento de Carro](../navigation/routing/car-based-routing.md).
    - O OsmAnd possui um item separado [Perfil do CarPlay](#carplay-profile) para acesso rápido à lista de perfis disponíveis para conexão ao *CarPlay*.
- Para que o OsmAnd funcione, [conecte seu dispositivo iOS](#overview) ao sistema multimídia do veículo. Para saber mais sobre como conectar e configurar seu dispositivo, você pode visitar o site do [**CarPlay**](https://support.apple.com/en-us/HT205634).
- Uma vez conectado, você pode definir um destino e iniciar a navegação do OsmAnd no *CarPlay*.  

:::note
Você pode precisar de uma conexão com a Internet para usar o OsmAnd no *CarPlay*. Se seu dispositivo tiver acesso limitado à Internet, você pode [*pré-carregar ou criar rotas*](../personal/tracks/manage-tracks.md) e usá-las sem a Internet.
:::


### Iniciar Navegação {#start-navigation}

![Tela do CarPlay](@site/static/img/navigation/auto-car/car-play-start(1).png)  

1. Para criar uma rota, você precisa escolher o [ponto final da rota](#select-a-route-endpoint) na *tela do CarPlay* ou no [aplicativo OsmAnd](../navigation/setup/route-navigation.md).
2. Você pode usar [comandos de voz](#voice-prompts) para ouvir as direções ou mensagens sobre problemas na estrada.  
3. Depois de selecionar um local, pressione **Iniciar** para seguir a rota.
4. Enquanto você dirige, a tela do veículo exibirá informações do OsmAnd sobre sua localização atual no mapa, direções de condução, distância até a próxima curva, linhas, hora de chegada e distância até seu destino.
    ![Tela do CarPlay](@site/static/img/navigation/auto-car/car_play_navmode.png)  
5. Se você quiser mudar sua rota ou selecionar um local diferente, você pode pressionar o botão apropriado na tela.
6. Uma vez que você tenha completado sua rota, você pode desativar o *CarPlay* desconectando o dispositivo do sistema multimídia do seu veículo.

:::note
Todas as categorias para seleção de **ponto final da rota**, *[Histórico](#history), [POIs](#poi-categories), [Marcadores](#map-markers), [Pesquisa](#search), [Favoritos](#favorites), e [Trilhas](#tracks)* podem conter não mais itens de lista do que o sistema multimídia do seu veículo oferece. Tipicamente, na maioria dos veículos, as listas são dinamicamente limitadas a 12 ou 24 itens. Isso significa que a lista no *CarPlay* pode não estar completa. O número total de itens e o número real de itens exibidos é indicado sob o nome da pasta.
:::  


### Perfil do CarPlay {#carplay-profile}

*<Translate ios="true" ids="shared_string_menu,shared_string_settings,carplay_profile"/>*  
![Perfil Padrão de Configurações Gerais Android](@site/static/img/personal/profiles/CarPlay_ios.png)

**Perfil do CarPlay** é um perfil específico no aplicativo OsmAnd para uso conveniente do sistema de áudio e vídeo do seu carro para posterior exibição desses dados no seu telefone.  

Este perfil é usado enquanto seu dispositivo estiver conectado ao *CarPlay*. Toque no campo *Perfil do CarPlay* no menu *Configurações do OsmAnd* e, na lista de [perfis habilitados para uso](../personal/profiles.md), selecione o perfil com o qual o *CarPlay* será ativado.  

Você não pode selecionar um perfil diretamente no *CarPlay* na tela do veículo. Primeiro, selecione o perfil desejado no seu dispositivo e anexe o *Perfil do CarPlay* a ele. Você deve selecionar um perfil que corresponda ao tipo de veículo, como *Dirigir*, *Caminhão*, *Carro*, *Motocicleta* ou *Ciclomotor*. **O aplicativo ativará automaticamente** o *Perfil do CarPlay* quando conectado a um veículo.

**Por que é importante selecionar o perfil apropriado para o seu tipo de veículo.**

- **Segurança na condução.** Diferentes tipos de transporte exigem informações e configurações diferentes ao dirigir. Por exemplo, motoristas de caminhão podem ter restrições de altura, peso e largura de seus veículos, então o perfil *Caminhão* fornece a eles as restrições e diretrizes apropriadas. Enquanto ciclistas e motociclistas precisam de informações sobre ciclovias e rotas, sem dados para caminhões.
- **Utilidade e Eficiência.** A navegação deve ser personalizada para atender às necessidades de um modo de transporte específico. Isso permite que os usuários reduzam o tempo necessário para encontrar rotas ideais e evitem restrições de tráfego desnecessárias.


## Selecionar um Ponto Final da Rota {#select-a-route-endpoint}

Você pode selecionar [POIs](../map/point-layers-on-map.md#points-of-interest-pois) previamente definidos e adicionados, ou [Favoritos](../personal/favorites.md), ou [Marcadores](../personal/markers.md) como ponto de destino. Também é possível selecionar uma [Rota](../personal/tracks/index.md) gravada ou baixada para a rota, usar a [Pesquisa](../search/index.md), ou selecionar um destino do [Histórico](../search/search-history.md) da rota.

1. Se você deseja um local específico no mapa como ponto final, selecione a categoria apropriada de pontos na lista, [POIs](#poi-categories), [Favoritos](#favorites), ou [Marcadores de Mapa](#map-markers).  
  
    - Todas as categorias podem conter não mais itens de lista do que os fornecidos pelo sistema multimídia do seu veículo. Isso significa que a lista no *CarPlay* pode estar incompleta, e todas as outras pastas estão disponíveis apenas no aplicativo OsmAnd no seu dispositivo.
    - A pasta [Última modificação](#folder-last-modified) contém uma lista de destinos recentes, classificados por data de adição ou alteração.
    - A lista de todas as outras pastas é classificada pela atualização mais recente, as novas pastas estão no topo da lista. Não é possível alterar sua ordem manualmente.
    - A lista de pontos dentro das pastas é classificada pela distância até eles, começando pelos mais próximos. Cada ponto tem um nome ou coordenadas, um ícone em forma (cor e ícone definidos por padrão ou escolhidos por você no aplicativo OsmAnd), e a distância da localização atual até ele.
2. Selecione a categoria [Histórico](#history) para encontrar um dos destinos recentes que estão armazenados na memória do dispositivo.
3. Selecione [Pesquisar](#search) para inserir um destino das categorias de pesquisa disponíveis.

:::note
Durante a condução, os pontos selecionados podem ser [anunciados](#voice-prompts) quando você se aproxima ou passa por eles. Consulte as configurações de [Comandos de voz](../navigation/guidance/voice-navigation.md) no artigo apropriado para configurar as notificações de voz.
:::


### Histórico {#history}

![Tela do CarPlay](@site/static/img/navigation/auto-car/car_play_history.png)  

Na **categoria Histórico**, você pode selecionar um destino de uma lista de pontos finais.

- Eles são classificados pelo uso mais recente, começando pelos mais novos.
- Isso pode ser conveniente para acesso rápido a rotas frequentemente usadas.
- Para saber como usar ou excluir um destino, leia o artigo [Histórico de Pesquisa](../search/search-history.md).


### Categorias de POI {#poi-categories}

<table class="image">
    <tr>
        <td><img src={require('@site/static/img/navigation/auto-car/car_play_poi_1.png').default} alt="CP"/></td>
        <td><img src={require('@site/static/img/navigation/auto-car/car_play_poi.png').default} alt="CP"/></td>
    </tr>
</table>

*POIs (Pontos de Interesse)* são um tipo de pontos que identificam lugares ou objetos no mapa que são importantes ou de interesse para os usuários. Eles são destacados por ícones especiais fornecidos nas [configurações do OsmAnd](../map/point-layers-on-map.md#poi-types) e classificados em grupos.  

Para construir uma rota para um *POI* no *CarPlay*, siga estes passos:

1. Selecione o *POI* necessário na lista de categorias disponíveis, ou digite o nome do POI usando [Pesquisar](#search).
2. O OsmAnd calcula a rota e a exibe na *tela do CarPlay*. Toque no botão **Iniciar** para começar a navegar para esse local.
3. Dependendo das configurações do seu aplicativo OsmAnd e do seu veículo, você pode receber [comandos de voz](#voice-prompts) para guiá-lo até seu destino.
4. Ao chegar ao local, o aplicativo o notificará de que você chegou ao *POI*.


### Favoritos {#favorites}

![Tela do CarPlay](@site/static/img/navigation/auto-car/car-play-favorites.webp)  

**Favoritos** é um dos recursos do OsmAnd que permite fazer uma espécie de anotações no mapa.

- Ao usar o **CarPlay**, você não pode adicionar ou modificar *Favoritos*, apenas usar os existentes.
- A lista de [Favoritos](../personal/favorites.md#manage-favorites) pode ser encontrada no aplicativo OsmAnd *Menu → Meus Lugares → Favoritos*.
- Se você quiser usá-los para navegação, configure tudo o que precisa antes de conectar o dispositivo ao sistema multimídia do seu veículo.  

A lista de *Favoritos* no *CarPlay* começa com o ponto [<Translate ios="true" ids="favorite_home_category"/>](../personal/favorites.md#special-favorites-personal), se ele estiver definido. Toque nele para criar uma rota até sua casa em um único passo. Abaixo dele estão a pasta [<Translate ios="true" ids="sort_last_modified"/>](#folder-last-modified), a pasta *<Translate ios="true" ids="personal_category_name"/>* e, em seguida, todas as outras pastas em ordem alfabética.


### Marcadores de Mapa {#map-markers}

![Tela do CarPlay](@site/static/img/navigation/auto-car/car-play-markers(1).png)  

- Para definir seu destino final como um *Marcador de Mapa*, você precisa primeiro criar o número necessário de marcadores no aplicativo OsmAnd em seu dispositivo antes de conectá-lo ao sistema multimídia do veículo.
- Os *Marcadores* precisam estar disponíveis na lista *Menu → Marcador de Mapa*.
- Isso é descrito em mais detalhes no artigo [Marcadores](../personal/markers.md).  


### Trilhas {#tracks}

![Tela do CarPlay](@site/static/img/navigation/auto-car/car-play-tracks(1).png)  

Para construir uma rota para um destino, você pode selecionar uma trilha existente disponível no aplicativo OsmAnd. A trilha pode ser [baixada](../personal/tracks/manage-tracks.md#import) com antecedência, usada como [gravada](../plugins/trip-recording.md) ou criada em [Planejar uma rota](../plan-route/create-route.md).  

Na lista de trilhas em *Menu → Meus Lugares → [Trilhas](../personal/tracks/manage-tracks.md)*, selecione a desejada antes de conectar ao sistema multimídia do veículo, e a rota será construída até o início da trilha ou exibirá a direção atual ao longo da trilha.  

As trilhas também podem ser selecionadas diretamente na tela do veículo no *CarPlay*. Elas são organizadas em pastas que você criou, e para acesso fácil e rápido às trilhas abertas recentemente, há uma pasta especial [Última modificação](#folder-last-modified).


### Pesquisar {#search}

![Tela do CarPlay](@site/static/img/navigation/auto-car/car-play-search(1).png)  

Ir para **Pesquisar** oferece acesso rápido a uma lista do [histórico de destinos](#history) recente. Da mesma forma com o [menu de Navegação](../navigation/setup/route-navigation.md#navigation-menu), onde todos os métodos de destino do OsmAnd, como um endereço, POIs ou coordenadas, são coletados.  

Você pode usar a *ferramenta de Pesquisa* para encontrar o local desejado no mapa para planejamento de rota a partir de qualquer categoria de pesquisa disponível.

- [Endereço](../search/search-address.md). Comece a digitar o endereço no campo de pesquisa.
- [POI](../search/search-poi.md) e [POI Personalizado](../search/search-poi.md). A lista de nomes semelhantes próximos também exibirá POIs ou suas categorias.
- [Pesquisa de coordenadas](../search/search-address#coordinates-search). Insira as coordenadas para encontrar o ponto no mapa.

:::note
Você pode selecionar um edifício específico pesquisando por um nome de rua e selecionando-o na caixa de pesquisa no *CarPlay*. Esteja ciente de que a lista de resultados é limitada a 25 itens. Portanto, se o edifício esperado estiver faltando, você precisará digitar o número do edifício.
:::


### Prioridades de Pesquisa de Endereços {#address-search-priorities}

O recurso de pesquisa do CarPlay prioriza ruas e números de edifícios ao **pesquisar endereços**.

- Ruas e números de edifícios são exibidos primeiro quando você pesquisa um endereço. Isso garante que informações de endereço relevantes sejam exibidas antes de outros locais, como estradas ou estações.
- Quando você pesquisa uma cidade, as ruas dentro da cidade são exibidas primeiro, seguidas pelos números dos edifícios nessas ruas.


### Pasta Última Modificação {#folder-last-modified}

![Tela do CarPlay](@site/static/img/navigation/auto-car/car_play_last_modified.png)

As categorias *Favoritos* e *Trilhas* possuem uma pasta especial **Última Modificação**. Como a lista nessas categorias pode ser muito grande, pois contém todos os seus favoritos ou trilhas existentes, esta pasta é necessária para acesso fácil e rápido aos seus destinos mais recentes.


## Recursos Adicionais {#additional-features}

Além dos recursos básicos do aplicativo OsmAnd no *CarPlay* que fornecem navegação conveniente em seu veículo, há uma série de recursos adicionais que aprimoram sua experiência e tornam a navegação mais personalizada, confortável e eficiente.  


### Comandos de Voz {#voice-prompts}

A orientação por voz para o *CarPlay* é um dos recursos de navegação mais úteis do OsmAnd, fornecendo orientação em tempo real e permitindo que o motorista permaneça focado na estrada. Os comandos de voz indicam claramente curvas, direções e outras instruções de navegação, garantindo um uso mais seguro e confortável do sistema de navegação.  

Quando os comandos de voz são reproduzidos, o OsmAnd ajusta o áudio de fundo dependendo do seu tipo. Com *<Translate ios="true" ids="pause_spoken_audio"/>* ativado, o conteúdo de áudio falado, como podcasts e audiolivros, é pausado durante as instruções de navegação, enquanto a reprodução de música continua com volume reduzido. Quando *<Translate ios="true" ids="pause_spoken_audio"/>* está desativado, tanto o áudio falado quanto a música continuam tocando com volume reduzido.  

Para configurar os comandos de voz de acordo com o perfil selecionado, você deve fazer isso antes de iniciar uma rota no aplicativo OsmAnd em seu dispositivo, consulte o artigo [Comandos de voz / Notificações](../navigation/guidance/voice-navigation.md#voice-settings). Por exemplo, para ativar Pausar áudio falado, vá para: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,application_profiles,routing_settings_2,voice_announces,pause_spoken_audio"/>*

### Alertas de Navegação {#navigation-alerts}

![Alerta Ausente](@site/static/img/navigation/auto-car/missing_alert_carplay.webp) ![Alerta Privado](@site/static/img/navigation/auto-car/private_alert_carplay.webp)

Alertas úteis são mostrados automaticamente antes de iniciar a navegação quando é necessária uma ação adicional para calcular a rota. Esses alertas ajudam a resolver problemas de roteamento antes do início da navegação.

**Mapas ausentes ou desatualizados**

Se alguns mapas offline necessários para calcular a rota estiverem ausentes ou desatualizados, um alerta é exibido. Você pode escolher uma das seguintes opções:
- **Usar mapas baixados**. Calcule a rota usando os mapas atualmente disponíveis no seu dispositivo.
- **Ver no telefone**. Abra a tela de download de mapas no seu iPhone para baixar ou atualizar os mapas necessários. Após o download dos mapas, você pode iniciar a navegação novamente.
- **Cancelar**. Feche o alerta sem iniciar a navegação.

**Aviso de acesso privado**

Se a rota exigir o uso de uma estrada privada para chegar ao seu destino, um aviso é exibido: *Permitir o uso de uma estrada privada para chegar ao seu destino?* Você pode escolher:
- **Permitir**. Continue com a rota usando a estrada privada.
- **Cancelar**. Feche o alerta e retorne à tela anterior, onde você pode alterar o destino ou continuar com outra ação.


### Widget de Alerta na Tela {#screen-alert-widget}

![Tela do CarPlay](@site/static/img/navigation/auto-car/car-play-screen-alert(1).png)  

Este widget de informação combina tipos de alerta como **Faixas de pedestres** e **Limite de velocidade**.

- Os tipos de alertas têm aparência diferente, que depende da **<Translate android="true" ids="driving_region"/>**  e podem ser configurados em *<Translate android="true" ids="shared_string_menu,configure_profile,routing_settings_2,screen_alerts"/>*.
- No *CarPlay* não é possível definir a exibição de alertas, você precisa configurar o widget no aplicativo antes de iniciar a navegação e conectar seu dispositivo ao veículo.
- Para uma descrição detalhada dos tipos de alerta, consulte [este artigo](../widgets/nav-widgets.md#alert-types).
- Para configurar alertas de tela para perfis disponíveis, consulte o artigo [Configurações de navegação](../navigation/guidance/navigation-settings.md#screen-alerts).


### Velocímetro {#speedometer}

![Tela do CarPlay](@site/static/img/navigation/auto-car/speedometer_carplay_2_ios.png)

O widget **Velocímetro** é um elemento de interface integrado que exibe a *velocidade atual* usando dados de GPS e o *limite de velocidade* do [banco de dados OSM](https://wiki.openstreetmap.org/wiki/Key:maxspeed) e das [configurações do OsmAnd](../navigation/guidance/voice-navigation.md#speed-limit) na tela do sistema multimídia do veículo. Quando sua velocidade atual se aproxima da tolerância do Limite de velocidade configurada ou excede o limite de velocidade, o widget altera sua aparência (cores) para fornecer um aviso. A alteração de aparência pode ser animada.

- O **widget Velocímetro** é [*dependente do perfil*](../personal/profiles.md), então se você alterar as configurações para um perfil, elas não serão aplicadas a outro.
- Não há opção para definir a exibição do *Velocímetro* diretamente no *CarPlay*. Você precisa configurá-lo para o [perfil de navegação](#carplay-profile) selecionado no aplicativo OsmAnd antes de iniciar a navegação e conectar seu dispositivo ao veículo.
- Para mais informações sobre como adicionar e configurar o widget *Velocímetro* ao display, leia o artigo [Widgets de informação](../widgets/info-widgets.md#speedometer).


### Aparência do Mapa (3D) {#map-appearance-3d}

![CarPlay](@site/static/img/navigation/auto-car/car_play_3.png)

O aplicativo OsmAnd permite que você use a visualização de mapa 3D na *tela do CarPlay* para exibir sua rota e navegação.

- O **botão 3D / 2D** é exibido na *tela do CarPlay*.
- Você pode alternar entre os modos de mapa 3D / 2D tocando neste botão.


### Painel Multifuncional {#multifunction-dashboard}

![CarPlay](@site/static/img/navigation/auto-car/car_play_4.png)

O aplicativo OsmAnd pode ser aberto e usado para navegar no *CarPlay* na tela do sistema multimídia do veículo simultaneamente com aplicativos de música, mensagens ou outras notificações.

- Configurando o painel multifuncional em um telefone conectado ao *CarPlay* ou na tela do sistema do seu veículo.
- Encontre o botão Multi-janela e ative-o.


### Finalizar Navegação {#finish-navigation}

![Finalizar Navegação](@site/static/img/navigation/auto-car/finish_navigation_carplay_new.png)

Quando a navegação é concluída no CarPlay, o OsmAnd exibe um diálogo **“Você chegou”** na tela do veículo. Este diálogo usa a mesma lógica de detecção de chegada que o aplicativo móvel e fornece acesso rápido a ações comuns após chegar ao destino.

Ações disponíveis:
- **<Translate ios="true" ids="context_menu_item_add_parking_point"/>**. Salva sua posição atual como um local de estacionamento e coloca um marcador de estacionamento no mapa.
- **<Translate ios="true" ids="find_parking"/>**. Abre a tela de Pesquisa com a categoria Estacionamento pré-selecionada para ajudá-lo a encontrar opções de estacionamento próximas.
- **<Translate ios="true" ids="recalculate_route"/>**. Constrói uma nova rota para o destino original se você quiser continuar a navegação.
- **<Translate ios="true" ids="finish_navigation"/>**. Encerra a rota atual e retorna o OsmAnd ao estado padrão do mapa.

Se o CarPlay for desconectado enquanto a navegação estiver ativa, o OsmAnd aplica uma lógica adicional no iPhone:
- Se a distância até o destino for inferior a 100 m, a navegação é finalizada automaticamente e o perfil padrão é restaurado. Nesse caso, a notificação “Você chegou” não é exibida na tela do telefone.
- Se a velocidade atual estiver abaixo de 1 m/s (por exemplo, ao parar em um posto de gasolina), a navegação é pausada. A navegação é retomada automaticamente quando o CarPlay for conectado novamente.

## Configurações {#settings}

### Anunciar Mensagens de Texto Recebidas {#announce-incoming-text-messages}

Você pode alterar as configurações de notificação para o aplicativo OsmAnd nas configurações do sistema do seu dispositivo. Toque em *CarPlay*, então selecione um dos seguintes itens:

- *Anunciar Novas Mensagens*
- *Silenciar Novas Mensagens*
- *Lembrar Configuração Anterior*

Você também pode ativar ou desativar o Anúncio de mensagens diretamente no *CarPlay*. Leia sobre como o gerenciamento de notificações é implementado no [iOS](https://support.apple.com/en-us/HT201925#:~:text=Go%20to%20Settings%20and%20tap,in%20the%20scheduled%20notification%20summary.) e no [CarPlay](https://support.apple.com/en-gb/guide/iphone/iph9c8438165/ios).

### Modo do Mapa {#map-mode}

![Modo do Mapa](@site/static/img/navigation/auto-car/map_mode_carplay.webp) ![Modo do Mapa](@site/static/img/navigation/auto-car/map_mode_carplay_2.webp)

O OsmAnd permite configurar a aparência do mapa para o CarPlay independentemente do modo do mapa no seu telefone. Para abrir esta configuração, toque no botão *Configurações* (ícone de engrenagem ao lado do botão de panorâmica) na barra de navegação do CarPlay e selecione *Modo do mapa*. O botão está disponível ao navegar pelo mapa, na pré-visualização da viagem e durante a navegação. O modo selecionado é mostrado ao lado do item *Modo do mapa*.

Você pode escolher um dos seguintes modos de aparência:
- **Aparência do veículo** — A aparência do mapa segue o estilo de exibição do próprio veículo, com base na configuração de Aparência do CarPlay no seu iPhone (*Automático* ou *Sempre Escuro*) e na hora do dia. Quando *Sempre Mostrar Mapas Escuros* está ativado nessa configuração, o mapa permanece sempre no Modo Escuro, independentemente do status dos faróis do veículo ou da hora do dia. Este modo é usado por padrão.
- **Dia** — O mapa sempre usa o tema claro no CarPlay, independentemente das configurações de aparência do veículo.
- **Noite** — O mapa sempre usa o tema escuro no CarPlay, independentemente das configurações de aparência do veículo.
- **Nascer do sol/pôr do sol** — O mapa alterna automaticamente entre temas claro e escuro com base nos horários calculados de nascer e pôr do sol para sua localização atual.

**Observação:** A configuração do Modo do mapa no CarPlay afeta apenas a aparência do mapa no CarPlay. Ela não altera o modo do mapa na tela do seu telefone. O modo do mapa no seu telefone também não altera o mapa do CarPlay. Todos os elementos do mapa na tela do CarPlay, incluindo ícones de POI, a linha da rota e o marcador de posição, seguem o Modo do mapa do CarPlay. A configuração é comum a todos os perfis e é mantida após reconectar o CarPlay ou reiniciar o aplicativo.

### Orientação do Mapa {#map-orientation}

![Orientação do mapa](@site/static/img/navigation/auto-car/map_orientation_carplay.webp)

A configuração *Orientação do mapa* define como o mapa gira na tela do CarPlay. Para abrir esta configuração, toque no botão *Configurações* na barra de navegação do CarPlay e selecione *Orientação do mapa*. A orientação atual é mostrada como o texto de detalhe da linha.

Você pode escolher um dos seguintes modos de orientação:
- **Girado manualmente** — O mapa não gira automaticamente.
- **Direção do movimento** — O mapa gira para seguir a sua direção de deslocamento.
- **Direção da bússola** — O mapa gira para seguir a bússola do iPhone, de modo que o norte do mapa corresponda ao norte real.
- **Norte para cima** — O norte permanece sempre na parte superior da tela.

**Observação:** A orientação do mapa é uma configuração de perfil compartilhada entre o CarPlay e o aplicativo OsmAnd no seu iPhone. Uma alteração feita em uma tela se aplica à outra. Para mais detalhes, consulte o artigo [Modos de Orientação do Mapa](../widgets/map-buttons.md#map-orientation-modes).

### Posição da Localização no CarPlay {#location-position-in-carplay}

O aplicativo OsmAnd para *CarPlay* permite ajustar a posição do indicador de localização atual na tela para evitar sobrepor a rota e outros detalhes importantes do mapa.

**Como alterar a posição do indicador:**

- Vá para *Menu → Configurar tela → Outros → [Posição da localização na tela](../widgets/configure-screen.md#display-position-location-position-on-screen)*.
- Selecione sua preferência de posicionamento:
    - **Automático (padrão)**. O aplicativo desloca automaticamente a posição do indicador para o modo de navegação ou movimento livre.
    - **Centro**. O indicador é colocado no centro da tela, adequado para navegação padrão.
    - **Inferior**. O indicador é posicionado mais próximo da parte inferior da tela, facilitando a observação de objetos ao redor e cruzamentos complexos.


### Problema de Controle de Volume {#volume-control-issue}

Às vezes, o *CarPlay* não conecta, ou você simplesmente não consegue ouvir nada, mesmo que esteja conectado. Outras vezes, o aplicativo OsmAnd não abre corretamente no *CarPlay*. Possíveis soluções:  

1. Na maioria dos casos, todos os **sinais** permanecem em volume máximo constante, separados das configurações de reprodução de áudio ao mesmo tempo. Para alterar o volume dos comandos de navegação do OsmAnd ao usar o *CarPlay*, vá para *Configuração → Voz → Volume da voz* na tela do sistema multimídia do veículo.  
2. Reinicie o dispositivo.
3. Certifique-se de que o *CarPlay* esteja ativado no seu iPhone. Para fazer isso:
   - Vá para as configurações do seu telefone e depois para *Geral*.
   - Vá para *CarPlay* em Configurações Gerais e selecione *Meus Carros*. Aqui você pode personalizar seu carro esquecendo-o ou reconectando-o.
4. Certifique-se de que seu Bluetooth esteja conectado.
5. Verifique o cabo USB.
6. Atualize seu sistema operacional regularmente.
7. Verifique se o *CarPlay* é suportado em sua [região](https://www.apple.com/uk/ios/feature-availability/#applecarplay-applecarplay).
8. Se você usa uma VPN no seu iPhone, ela pode impedir o funcionamento do *CarPlay*. Tente desativar a VPN e veja se isso ajudará o *CarPlay* a funcionar.


## Artigos Relacionados {#related-articles}

- [Perfis (Configurações)](../personal/profiles.md)
- [Importar / Exportar](../personal/import-export.md)

### Problemas Comuns e Soluções {#common-issues-and-solutions}

1. Perguntas comuns sobre a tela de conexão:
    - *Por que não consigo controlar o aplicativo do meu telefone quando conectado ao CarPlay?*  
        Por razões de segurança, a tela do aplicativo OsmAnd no seu telefone é bloqueada enquanto conectada ao CarPlay. Você pode interagir com o aplicativo apenas através do display do carro.
    - *Posso desativar a tela bloqueada e usar o aplicativo no meu telefone?*  
        Não, o CarPlay impõe essa restrição para evitar distrações durante a condução.
    - *O que devo fazer se meu telefone e o display do carro parecerem desconectados?*  
        Certifique-se de que seu dispositivo esteja conectado corretamente via USB ou Bluetooth.  
        Reinicie o sistema de infoentretenimento do seu carro e o aplicativo OsmAnd se a conexão estiver instável.