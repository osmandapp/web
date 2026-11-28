---
source-hash: 2a64e0aeff55cd96db9ba2213903853f49b98bb5accbd0b25bd10e61fe1c29aa
sidebar_position: 1
title:  Planejar uma Rota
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


## Visão Geral {#overview}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Planejar uma rota android](@site/static/img/plan-route/plan_route_overview_andr.png)

A ferramenta **Planejar uma rota** (*Menu → Planejar uma rota*) é um recurso poderoso do aplicativo OsmAnd que permite [criar novas rotas](#create-new-route) como trilhas GPX, [editar e adicionar novos segmentos](#segments) a trilhas já salvas, [medir distâncias](#distance-measurement) no mapa e [anexar segmentos de trilha](#attach-track-to-roads) à estrada mais próxima disponível usando diferentes perfis de navegação. O recurso foi projetado para funcionar no *modo offline*.

Uma rota consiste em um conjunto de segmentos entre pontos especificados. Os segmentos podem ser linhas retas ou rotas adaptadas ao perfil selecionado. A rota pode ser salva como GPX para posterior importação, edição e [navegação](../navigation/setup/gpx-navigation.md).

</TabItem>

<TabItem value="ios" label="iOS">

![Planejar uma rota ios](@site/static/img/plan-route/plan_route_overview_ios.webp)

A ferramenta **Planejar uma rota** (*Menu → Planejar uma rota*) é um recurso poderoso do aplicativo OsmAnd que permite [criar novas rotas](#create-new-route) como trilhas GPX, [editar e adicionar novos segmentos](#segments) a trilhas já salvas, [medir distâncias](#distance-measurement) no mapa e [anexar segmentos de trilha](#attach-track-to-roads) à estrada mais próxima disponível usando diferentes perfis de navegação. O recurso foi projetado para funcionar no *modo offline*.

Uma rota consiste em um conjunto de segmentos entre pontos especificados. Os segmentos podem ser linhas retas ou rotas adaptadas ao perfil selecionado. A rota pode ser salva como GPX para posterior importação, edição e [navegação](../navigation/setup/gpx-navigation.md).

**Nota:** No iPad e no Mac, e no iPhone na orientação paisagem, o painel *Planejar uma rota* abre no lado esquerdo da tela, em altura total, e os botões *+ POI*, *Desfazer*, *Refazer* e *Route +* ficam no mapa. No iPhone na orientação retrato e em janelas estreitas do iPad, como Split View ou Slide Over, o painel abre na parte inferior da tela.

</TabItem>

</Tabs>


## Principais Casos de Uso {#main-use-cases}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Vá para: *<Translate android="true" ids="shared_string_menu,plan_a_route"/>*  

![Planejar uma rota android](@site/static/img/plan-route/plan-route-menu-andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Vá para: *<Translate ios="true" ids="shared_string_menu,plan_route"/>*  

![Planejar uma rota ios](@site/static/img/plan-route/plan-route-menu-ios.png)

</TabItem>

</Tabs>


### Criar Nova Rota {#create-new-route}

Para criar uma nova trilha no formato GPX, use a função principal da ferramenta *Planejar uma rota*. A pré-criação de uma rota tem muitas vantagens, ao contrário da gravação da trilha atual com o *[plugin de gravação de viagem](../plugins/trip-recording.md)*. Você pode [adicionar](#adding-points) quantos pontos quiser à rota, [excluí-los e movê-los](#point-context-menu), alterar os tipos de rota por [segmentos](#route-between-points), e obter [informações detalhadas sobre a rota](#graph--analyze).  

Por padrão, o tipo de roteamento corresponderá ao perfil selecionado anteriormente, toque no ícone de roteamento para selecionar como o aplicativo deve calcular o segmento para conectar os pontos. O perfil disponível deve ser configurado [separadamente](../navigation/routing/osmand-routing.md#routing-types).  

Você pode **aumentar e diminuir o zoom** para facilitar a colocação de pontos ao criar ou editar uma trilha. Ao **diminuir o zoom**, os pontos na trilha ficam invisíveis para uma melhor visualização de todo o comprimento da trilha e do mapa como um todo. Apenas o último ponto adicionado e o ponteiro para adicionar o próximo ponto permanecem visíveis.


### Modificar Trilha GPX Existente {#modify-existing-gpx-track}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Vá para: *<Translate android="true" ids="shared_string_menu,plan_a_route,plan_route_open_existing_track"/> / <Translate android="true" ids="plan_route_import_track"/>*

</TabItem>

<TabItem value="ios" label="iOS">

Vá para: *<Translate ios="true" ids="shared_string_menu,plan_route,plan_route_open_existing_track"/>*

</TabItem>

</Tabs>  

A ferramenta *Planejar uma rota* permite modificar trilhas GPX existentes, bem como uma [trilha importada](../personal/tracks/manage-tracks.md#import). No entanto, caso você precise excluir uma grande quantidade de pontos com base em critérios genéricos, o [<Translate android="true" ids="shared_string_gps_filter"/>](../map/tracks/track-context-menu.md#gps-filter) pode ser uma ferramenta mais adequada.


### Medição de Distância {#distance-measurement}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Planejar uma rota android](@site/static/img/plan-route/plan_route_lines_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Planejar uma rota iOS](@site/static/img/plan-route/plan_route_lines_ios.webp)

</TabItem>

</Tabs>  

*Planejar uma rota* é uma maneira rápida e fácil de medir a distância entre pontos.

- Selecione o método *Linha reta* de planejamento de rota. Uma linha tracejada será desenhada entre os pontos.
- [Adicione](#adding-points) o primeiro ponto no mapa a partir do qual a linha será desenhada.
- Mova o mapa para determinar a distância e o azimute. As informações serão exibidas em um campo com uma lista de pontos abaixo do mapa.

:::note
A *Linha Reta* é necessária e será usada para áreas não cobertas por dados de roteamento, como áreas fora da estrada e fora da trilha.
:::


### Obter Dados de Elevação {#get-elevation-data}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Planejar uma rota android](@site/static/img/plan-route/plan_route_graph_4_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Planejar uma rota iOS](@site/static/img/plan-route/plan_route_graph_ios.webp)

</TabItem>

</Tabs> 

Se os [dados de elevação](../map/tracks/track-context-menu.md#calculate-missing-elevation) estiverem ausentes em uma trilha existente, é possível adicioná-los usando as seguintes ferramentas:

- [Usar estradas próximas](#attach-track-to-roads). Este modo usa mapas offline para encontrar as estradas mais próximas para construir uma trilha, então os dados de elevação serão recuperados das estradas anexadas. A geometria da trilha pode ser ajustada.  
- [Usar mapas de terreno](../map/tracks/track-context-menu.md#calculate-missing-elevation). ([OsmAnd Pro](../purchases/android.md#pro-features)) O modo calcula a altitude com base nos dados do mapa de terreno (3D). A diferença entre as altitudes registradas pelo seu dispositivo pode ser usada para correção de elevação.  A geometria da trilha permanece inalterada.

:::note

**Correção de elevação online** (baseada em servidor) foi removida nas versões recentes do OsmAnd e está indisponível.  
Para versões mais antigas, ela estava obsoleta e não confiável.  
Use opções offline em vez disso: anexar a estradas ou mapas de terreno (Pro).  

:::

### Anexar Trilha a Estradas {#attach-track-to-roads}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Planejar uma rota anexar a estradas android](@site/static/img/plan-route/plan_route-snap_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Planejar uma rota anexar a estradas ios](@site/static/img/plan-route/plan_route-snap_ios.webp) ![Planejar uma rota anexar a estradas-ios](@site/static/img/plan-route/plan_route-snap_ios_2.webp)

</TabItem>

</Tabs>  

A configuração **Anexar às estradas** permite anexar uma trilha gravada ou importada às estradas dos mapas offline do OsmAnd para obter informações adicionais:

- Informações de curva corretas para [Navegar por trilha](../navigation/setup/gpx-navigation.md#follow-track-options) (especialmente em rotatórias).
- Nomes de ruas e informações de faixa.
- Dados de elevação.
- [Atributos da estrada](../navigation/setup/route-details.md#road-attributes).
- Perfil de elevação atualizado com base na geometria da estrada.
- Recálculo possível da geometria da trilha (simplificando ou ajustando pontos à rede de estradas).

Quando uma trilha é anexada a estradas, os seguintes parâmetros podem mudar porque a geometria e a elevação da trilha são recalculadas: *Distância, Subida / Descida, Velocidade média (e o gráfico de velocidade), Velocidade máxima, Tempo em movimento* e *Duração*. Esses valores podem diferir da trilha GPX original se a elevação ou geometria baseada em estradas recalculada se desviar significativamente dos dados GPS gravados.

Você pode selecionar um [valor limite](../navigation/setup/gpx-navigation.md#attach-to-the-roads) para a distância que os pontos da trilha simplificada podem estar dos pontos da trilha original.

:::note Ícone de perfil não especificado
Se você selecionar uma trilha e o ícone de perfil ***não especificado*** ("?") for exibido ao lado do ícone *Configurações*, toque nele para escolher se deseja anexar a trilha às estradas ou apenas conectar os pontos com uma linha reta e tratá-la como uma trilha gravada.
:::


## Pontos e Segmentos {#points--segments}

### Adicionando Pontos {#adding-points}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Planejar uma rota android](@site/static/img/plan-route/plan_route_points_list_andr.png) ![Planejar uma rota Favoritos android](@site/static/img/plan-route/plan_route_favorites_and.png)

Para medir uma distância ou planejar uma viagem, adicione pontos na localização do *Ponteiro* um por um e toque no botão *Adicionar*. Ao acessar a **lista de pontos** abaixo, você pode reordenar pontos, excluir ou acessar um [menu de contexto de ponto](#point-context-menu) específico.

Você também pode adicionar um ponto diretamente do mapa tocando em um POI ou Favorito para abrir seu menu de contexto e depois tocando em *ADICIONAR PONTO*. Nesse modo, menus de contexto para objetos não pontos não são exibidos. Ao adicionar um POI/Favorito, seu nome é preservado como o nome do ponto da rota; se você mover este ponto no mapa mais tarde, o nome é redefinido.

</TabItem>

<TabItem value="ios" label="iOS">

![Planejar uma rota ios](@site/static/img/plan-route/plan_route_points_list_ios.webp)

Para medir uma distância ou planejar uma viagem, adicione pontos na localização do *Ponteiro* um por um e toque no botão *Route +*. Ao acessar a **lista de pontos** no painel *Planejar uma rota*, você pode reordenar pontos, excluir ou acessar um [menu de contexto de ponto](#point-context-menu) específico. Um ponto só pode ser arrastado dentro da sua [seção](#multimodal-routes), ou seja, entre os pontos alcançados com o mesmo tipo de rota.

</TabItem>

</Tabs>  

:::note
Você também pode **Desfazer**/**Refazer** cada ação que você fez no planejamento da rota.
:::

### Adicionando Waypoints (somente iOS) {#adding-waypoints}

![Planejar uma rota ios](@site/static/img/plan-route/adding_poi_ios.webp) ![Planejar uma rota ios](@site/static/img/plan-route/adding_poi_2_ios.webp)

A aba POI permite adicionar e gerenciar waypoints enquanto planeja uma rota.

Para adicionar um waypoint, selecione uma localização no mapa e toque no botão *+ POI*. A tela Waypoint é aberta, onde você pode inserir um nome, descrição e endereço, selecionar um grupo e personalizar o ícone, cor e forma. Você pode selecionar um grupo existente ou tocar em *Adicionar um grupo* para criar um novo.

A aba POI exibe os pontos adicionados agrupados por pastas. Cada grupo mostra seu nome e o número de pontos que contém. Para cada grupo, toque no menu de três pontos para acessar ações do grupo:
- **Renomear** — altera o nome do grupo.
- **Alterar aparência** — altera a aparência do grupo.
- **Ordenar** — altera a ordem dos pontos no grupo.
- **Excluir** — exclui o grupo.

O menu Ordenar fornece as seguintes opções: *Última modificação*, *Nome A–Z*, *Nome Z–A*, *Data mais recente primeiro* e *Data mais antiga primeiro*.

Toque em um ponto em um grupo para abrir seu menu de contexto. Você pode:
- **Editar** — abre a tela Editar Waypoint.
- **Excluir** — remove o ponto do grupo.
  
### Rota Entre Pontos {#route-between-points}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Planejar uma rota android](@site/static/img/plan-route/plan_route_between_points_andr.png) ![Planejar uma rota android](@site/static/img/plan-route/plan_route_change-route-type_andr.png)

Os pontos adicionados no editor podem ser conectados como uma linha reta ou como uma rota entre pontos de um perfil selecionado. *Rota entre pontos* pode ser acessada de várias maneiras:

1. No menu *Opções* *→* *Rota entre pontos*.
2. Toque no *ícone de perfil* no canto inferior esquerdo da tela do mapa. Não no ícone superior, que abrirá o menu Configurar Mapa.
3. No *[menu de contexto do ponto](#point-context-menu) → Alterar tipo de rota antes/depois*.  

Você pode alterar a rota entre 2 pontos específicos ou entre vários pontos:

- *Trilha inteira*. A trilha inteira será recalculada usando o perfil selecionado.
- *Próximo segmento*. Apenas o próximo segmento será recalculado usando o perfil selecionado.  
- *Alterar o Tipo de Rota Antes/Depois do Ponto*. No *menu de contexto do ponto*, você pode alterar a forma como a rota é calculada para a seção deste ponto até o mais próximo ou até o ponto de borda. A configuração fornece informações sobre a distância deste ponto até o início ou o fim da rota, ou até o próximo/anterior ponto.
- *Recalcular rotas*. Você pode usar o recálculo de rota sem alterar o tipo de perfil. O ícone de perfil mostrado na rota planejada na ferramenta não mudará, mas o tipo de rota corresponderá ao selecionado. Você pode precisar disso para encontrar rotas alternativas.  

</TabItem>

<TabItem value="ios" label="iOS">

![Planejar uma rota ios](@site/static/img/plan-route/route_between_points_ios_1.webp) ![Planejar uma rota ios](@site/static/img/plan-route/route_between_points_complex_ios.webp)

Os pontos adicionados podem ser conectados com uma linha reta ou uma rota calculada usando um perfil de roteamento selecionado. O menu Rota entre pontos permite visualizar e alterar o tipo de roteamento e as configurações para segmentos e seções da rota.

Você pode abrir Rota entre pontos tocando no botão *Rota entre pontos*, que exibe o ícone do perfil de roteamento atualmente selecionado, ou a partir de um [Segmento](#segments) ou menu de Seção.

Na aba Rota, você pode selecionar um perfil de roteamento para o segmento ou seção selecionado. Linha reta está disponível como a primeira opção, seguida pelos perfis de roteamento disponíveis.

Quando a rota tem um único segmento com um tipo de roteamento, a visualização simples de Rota entre pontos é exibida. Quando a rota tem vários segmentos ou um segmento com vários tipos de roteamento, a visualização complexa mostra todos os segmentos e seções, permitindo selecionar qual parte da rota modificar.

Você também pode:
- **Continuar com um tipo de rota diferente** — seleciona um tipo de roteamento para a próxima seção do segmento atual e, em seguida, continua adicionando pontos no mapa. Na visualização complexa, esta opção é chamada de Continuar com um tipo diferente e é exibida abaixo do último segmento.
- **Iniciar novo segmento** — cria um novo segmento que não está conectado à parte anterior da trilha. Selecione um tipo de roteamento para o novo segmento e continue adicionando pontos no mapa.
- **Alterar tipo para toda a trilha** — disponível na visualização complexa. Selecione um tipo de roteamento para aplicar a toda a trilha.

Na aba Configurações, você pode selecionar configurações de roteamento predefinidas para o tipo de rota selecionado.

</TabItem>

</Tabs>


### Segmentos {#segments}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Um segmento de trilha é uma coleção de pontos conectados sem **lacunas**. Em uma ferramenta de planejamento de rota, é possível:

- Mesclar segmentos: a opção [Unir segmentos](#point-context-menu) remove a lacuna para segmentos previamente separados.
- Dividir ou criar novas seções desconectadas de uma trilha. Para criar uma, use a opção [Iniciar novo segmento](#point-context-menu) ou selecione o recurso [Dividir](#point-context-menu) no menu de contexto do ponto.

</TabItem>

<TabItem value="ios" label="iOS">

![Planejar uma rota ios](@site/static/img/plan-route/segment_menu_1.webp) ![Planejar uma rota ios](@site/static/img/plan-route/section_menu.webp)

Uma rota pode conter um ou mais segmentos. Um segmento pode usar um único tipo de rota ou conter várias seções com tipos de rota diferentes.

Na aba Rota, cada segmento é exibido com seu tipo de rota e distância. Quando um segmento contém várias seções, cada seção exibe seu tipo de rota e distância.

Você pode gerenciar um segmento usando seu menu de três pontos:
- **Alterar tipo de rota** — disponível para um segmento com um único tipo de rota. Abre Rota entre pontos, onde você pode selecionar um tipo de rota diferente.
- **Definir tipo de rota único** — disponível quando um segmento contém várias seções com tipos de rota diferentes. Abre Rota entre pontos, onde você pode aplicar um tipo de rota ao segmento. Todo o segmento é recalculado usando o tipo de roteamento selecionado.
- **Ordenar** — reordena os pontos de rota manualmente ou usa Ordenar porta a porta para reordená-los minimizando a distância total de viagem. Em um segmento com várias seções, os pontos são ordenados dentro de cada seção.
- **Salvar como…** — salva o segmento como um arquivo separado.
- **Excluir segmento** — exclui o segmento.

Para criar um novo segmento desconectado, toque em *Iniciar novo segmento* na parte inferior da aba Rota. Para continuar o segmento atual com um tipo de roteamento diferente, toque em *Continuar com um tipo diferente* abaixo do último segmento e, em seguida, selecione um tipo de roteamento para a próxima seção. O tipo selecionado é exibido nesta linha como *Next: …*, e a nova seção começa com o próximo ponto que você adicionar.

Um segmento pode ser dividido em [seções](#multimodal-routes) quando tipos de rota diferentes são usados para diferentes partes do segmento. Cada seção exibe seu tipo de rota e distância.

Toque no menu de três pontos de uma seção para:
- **Alterar tipo de rota** — abre Rota entre pontos e seleciona outro tipo de rota.
- **Ordenar** — acessa as opções de ordenação disponíveis.
- **Excluir seção** — remove a seção.

</TabItem>

</Tabs>


### Menu de Contexto do Ponto {#point-context-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Planejar uma rota android](@site/static/img/plan-route/plan_route_points_menu_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Planejar uma rota ios](@site/static/img/plan-route/plan_route_points_menu_ios.webp)

</TabItem>

</Tabs>

Cada ponto em sua rota tem seu menu de contexto. Ele mostra o *número de sequência* do ponto, a *distância do início da rota*, a função para movê-lo no mapa e removê-lo, e um conjunto de ações com seções da rota antes e depois deste ponto. Para editar, toque no ponto desejado na [lista de pontos](#adding-points) ou diretamente no mapa.

- ***Informações sobre o ponto***. O número de pontos na lista. A distância até o primeiro ponto é baseada no tipo de roteamento definido, a distância pode mudar quando recalculada para o novo tipo se o parâmetro *Rota entre pontos* for alterado.  

- ***<Translate ios="true" ids="move_point"/>***. Permite alterar a posição de um ponto no mapa. Mova o mapa usando gestos para alterar a localização do ponto. O indicador de ponto estará no centro da parte visível do mapa.  

- ***<Translate ios="true" ids="add_point_after"/>***. Mova o mapa para adicionar um ponto após o ponto selecionado. Você pode adicionar quantos pontos precisar até tocar em cancelar ou aplicar.  

- ***<Translate ios="true" ids="add_point_before"/>***. Mova o mapa para adicionar quantos pontos forem necessários após o ponto selecionado no segmento entre este ponto e o próximo.  

- ***<Translate ios="true" ids="trim_before"/>***. Você pode cortar toda a seção da rota, pontos e segmentos, desde o início até o ponto selecionado. A distância a ser cortada é indicada sob o nome da opção.  

- ***<Translate ios="true" ids="trim_after"/>***. Você pode cortar uma rota, pontos e segmentos, do último ponto adicionado ao ponto selecionado. A distância a ser cortada é indicada sob o nome da opção.  

- ***<Translate ios="true" ids="plan_route_split_before"/>***. Permite dividir a rota antes do ponto selecionado em segmentos separados e desconectados.

- ***<Translate ios="true" ids="plan_route_split_after"/>***. Permite dividir a rota após o ponto selecionado em segmentos separados e desconectados.  

- ***<Translate ios="true" ids="join_segments"/>***. O último ponto em um dos segmentos divididos e o próximo na lista de pontos no outro segmento têm essa configuração de conexão.  

- ***<Translate ios="true" ids="change_route_type_before"/>***. Você pode alterar o tipo de roteamento configurado para um perfil disponível, entre pontos no segmento anterior, ou para todos os segmentos desde o início da rota até o ponto selecionado.  

- ***<Translate ios="true" ids="change_route_type_after"/>***. Você pode alterar o tipo de roteamento entre pontos no próximo segmento, ou para todos os segmentos desde o ponto selecionado até o último ponto adicionado.  

- ***<Translate ios="true" ids="delete_point"/>***. Remova o ponto selecionado da rota. Semelhante a excluir um ponto em uma lista.

### Rotas Multimodais {#multimodal-routes}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Planejar uma rota android linha de rota](@site/static/img/plan-route/plan-route-routeline-android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Planejar uma rota iOS (tela)](@site/static/img/plan-route/plan-route-routeline-ios.webp)

</TabItem>

</Tabs>

Usando a ferramenta *Planejar uma Rota* e a opção [Rota entre pontos](#route-between-points), você pode criar rotas multimodais onde, por exemplo, a primeira parte pode ser uma rota de *ciclismo*, a segunda parte uma rota de *linha reta* e depois uma rota *pedestre*. Observe que a navegação em rotas multimodais não está disponível, então você precisa selecionar um dos perfis mais adequados para poder seguir as instruções passo a passo.


## Editor {#editor}

### Salvar Rota {#save-route}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Planejar uma rota android](@site/static/img/plan-route/plan_route_save_changes_andr.png)

Depois de [adicionar](#adding-points) pelo menos um ponto ao mapa, você pode usar a opção de salvar. Todas as trilhas salvas em *Planejar uma rota* podem ser encontradas no *<Translate android="true" ids="shared_string_menu"/> → <Translate android="true" ids="shared_string_my_places"/> →* *[<Translate android="true" ids="show_gpx"/>](../personal/tracks/manage-tracks.md)*.  

Existem quatro maneiras de salvar:

- ***Salvamento rápido***. O botão superior direito ***Concluído*** (para trilhas existentes) permite salvar rapidamente as alterações e sair da ferramenta *Planejar uma Rota*. O nome é gerado com base na data atual.
- ***Salvar alterações*** no [Menu de opções](#options) permite salvar as alterações em um arquivo e continuar planejando a rota.
- ***Salvar como nova trilha*** no [Menu de opções](#options) abre uma caixa de diálogo onde você especifica o nome da trilha e a pasta onde a rota será salva.
- ***Adicionar alterações a uma trilha***. Anexa uma trilha criada como um [segmento separado](#segments) a outra trilha existente. As alterações em uma trilha selecionada *não podem ser desfeitas*.

Ao salvar, a trilha herda o tipo de atividade do perfil de roteamento usado para o planejamento. A atividade é salva nos metadados da trilha e é preservada após a exportação ou importação do arquivo GPX.

:::note Opção de trilha simplificada
Ao salvar uma nova trilha, você pode selecionar a opção de trilha ***Simplificada*** para tornar a trilha compatível com outros aplicativos de terceiros. Tecnicamente, a trilha será salva sem instruções de rota como uma trilha puramente geométrica.
:::

</TabItem>

<TabItem value="ios" label="iOS">

![Planejar uma rota ios](@site/static/img/plan-route/plan_route_save_changes_ios.webp)

Depois de [adicionar](#adding-points) pelo menos um ponto ao mapa, você pode usar a opção de salvar. Todas as trilhas salvas em *Planejar uma rota* podem ser encontradas no *<Translate ios="true" ids="shared_string_menu"/> → <Translate ios="true" ids="shared_string_my_places"/> →* *[<Translate ios="true" ids="shared_string_gpx_tracks"/>](../personal/tracks/manage-tracks.md)*.

Para uma nova rota, toque em *Salvar* na barra de ferramentas superior para salvar a trilha atual. Você também pode usar *Salvar como…* no menu Opções para inserir um nome de arquivo e salvar a rota.

Ao editar uma trilha existente, *Salvar* salva as alterações atuais. Você também pode usar as seguintes opções:
- **Salvar como…** — salva a trilha com um novo nome de arquivo.
- **Salvar como cópia** — salva um duplicado da trilha.
- **Anexar a trilha existente** — adiciona a trilha planejada como um segmento separado a uma trilha existente.

Ao salvar, a trilha herda o tipo de atividade do perfil de roteamento usado para o planejamento. A atividade é salva nos metadados da trilha e é preservada após a exportação ou importação do arquivo GPX.

</TabItem>

</Tabs>  


### Opções {#options}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Planejar uma rota android (opções)](@site/static/img/plan-route/plan_route_menu_options_3_andr.png)

- [<Translate android="true" ids="route_between_points"/>](#route-between-points). Mostra o perfil de aplicativo selecionado (o padrão é uma linha reta). Tocar nesta ação é o mesmo que tocar no botão *Perfil*, que abre o [menu de perfil](../personal/profiles.md) do aplicativo.
- **<Translate ios="true" ids="gpx_start_new_segment"/>** (*iOS*) ou **<Translate android="true" ids="plan_route_add_new_segment"/>** (*Android*). Desenha novos segmentos de rota que não se conectam ao segmento anterior.
- [<Translate android="true" ids="shared_string_save_changes"/>](#save-route). Se for uma nova trilha sem vínculo com a existente, o menu *Salvar como nova trilha* é aberto. Ao adicionar novos segmentos a uma trilha aberta ou importada, a notificação sobre o salvamento do arquivo GPS no armazenamento aparece, após o que você pode continuar a criar o próximo segmento.
- [<Translate android="true" ids="save_as_new_track"/>](#save-route). Salva sua rota como uma trilha GPX.
- [<Translate android="true" ids="add_to_a_track"/>](#save-route). Adicione sua rota a uma trilha de sua pasta de trilhas e salve a nova trilha.
- [<Translate android="true" ids="shared_string_navigation"/>](../navigation/setup/gpx-navigation.md). Inicia a navegação de sua posição até o ponto final usando uma rota desenhada.
- **<Translate android="true" ids="reverse_route"/>**. Você troca o ponto de *Início* da rota e o último ponto adicionado. As configurações do segmento de rota não mudam quando o Inverter é aplicado.
- [<Translate android="true" ids="attach_to_the_roads"/>](#attach-track-to-roads). Cria uma rota aproximada. Cada ponto na trilha é correspondido à estrada permitida mais próxima no mapa de acordo com o perfil selecionado e a distância limite.
- [<Translate android="true" ids="shared_string_gps_filter"/>](../map/tracks/track-context-menu.md#gps-filter) (somente Android). Você pode filtrar pontos de rota que não correspondem ao tipo de roteamento selecionado, excluir dados desnecessários ou corrigir dados imprecisos. O filtro GPS só funcionará se o tipo de roteamento for especificado como *Linha Reta*. <!-- Android only(No!!!) with Straight line routing. **?How to use?** **When are additional details needed to calculate a route when switching to another type of routing?** -->
- [<Translate android="true" ids="get_altitude_data"/>](#get-elevation-data) (*somente Android*). Esta opção é exibida no menu apenas se não houver dados de elevação disponíveis. Com esta [opção](#get-elevation-data), você pode calcular a altitude usando *dados do mapa de terreno* ou usar dados de mapas baixados para encontrar as *estradas próximas*.
- ***<Translate android="true" ids="shared_string_clear_all"/>***. Arquiva completamente todas as suas ações. Um "artefato" permanece no mapa - as linhas pontilhadas da rota recém-limpa. Ele desaparece na próxima, adicionando novos pontos. Você pode cancelar a função Limpar Tudo com o botão Desfazer Ação. O recurso não afeta as partes inalteradas das rotas abertas na ferramenta.

</TabItem>

<TabItem value="ios" label="iOS">

![Planejar uma rota iOS (opções)](@site/static/img/plan-route/plan_route_menu_options_ios.webp)

Toque no menu de três pontos na barra de ferramentas superior para abrir o menu *Opções*. As ações disponíveis dependem se você está criando uma nova rota ou editando uma trilha existente.

- **Salvar como…** — salva a rota com um novo nome de arquivo. Disponível para ambas as novas rotas e trilhas editadas.
- **Salvar como cópia** — salva um duplicado de uma trilha existente. Disponível ao editar uma trilha existente.
- **Anexar a trilha existente** — adiciona a rota planejada como um segmento separado a uma trilha existente.
- **Alterar ordem dos segmentos** — altera a ordem dos segmentos da rota.
- **Inverter rota** — inverte a direção da rota.
- **Navegação** — fecha Planejar uma rota e inicia a navegação usando a rota planejada.
- **Limpar todos os pontos** — remove todos os pontos da rota planejada.

</TabItem>

</Tabs>


### Gráfico / Analisar {#graph--analyze}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Planejar uma rota android](@site/static/img/plan-route/plan_route_graph_5_new_andr.png)

Durante o planejamento da rota, o [gráfico](../navigation/setup/route-details.md#elevation-graph) exibe informações de altitude e porcentagem de inclinação da rota, além de você poder tocar em qualquer lugar do gráfico para exibir um ponteiro com dados específicos.  

O gráfico é exibido na guia *Gráfico* ao criar ou abrir uma trilha, e ao [Navegar](../navigation/setup/gpx-navigation.md) usando *Planejar uma rota*.

Ao calcular uma rota para navegação em *Planejar uma rota*, você pode encontrar informações adicionais da trilha, como [Informações de elevação](../navigation/setup/route-details.md#elevation-info) e [Atributos da estrada](../navigation/setup/route-details.md#road-attributes), e usar a ferramenta [Analisar no mapa](../navigation/setup/route-details.md#analyze-on-map). Toque no botão *Detalhes* abaixo do gráfico.  

</TabItem>

<TabItem value="ios" label="iOS">

![Planejar uma rota anexar a estradas ios](@site/static/img/plan-route/plan_route_analyze_ios.webp) ![Planejar uma rota anexar a estradas-ios](@site/static/img/plan-route/plan_route_analyze_ios_2.webp)

A seção Visão geral exibe um gráfico baseado no eixo selecionado. Use os controles de seleção de eixo para escolher os dados exibidos no gráfico. *Recalcular elevação* permite recalcular os dados de elevação quando necessário. Se os dados de elevação não estiverem disponíveis, a aba Analisar exibe Sem dados de elevação. A mensagem explica que o OsmAnd pode recuperar dados de elevação de estradas próximas ou mapas de terreno. Toque em *Obter dados de elevação* para calcular os dados de elevação. Para mais informações, consulte a seção [Obter Dados de Elevação](#get-elevation-data).

A seção Estatísticas da Visão geral exibe *Subida*, *Descida*, *Faixa de altitude*, *Velocidade média*, *Velocidade máx.* e *Tempo em movimento*. Um traço `–` é exibido quando os dados não estão disponíveis. Por exemplo, velocidade e tempo em movimento podem não estar disponíveis para rotas planejadas.

As seções Tipos de estrada, Declividade, Superfície e Suavidade mostram as características correspondentes da rota. Toque em uma seção para expandi-la e visualizar informações detalhadas na legenda.

</TabItem>

</Tabs>


## Artigos Relacionados {#related-articles}

- [Mostrar trilha no Mapa](../map/tracks/index.md)
- [Analisar no Mapa](../map/tracks/index.md#analyze-track-on-map)
- [Menu de contexto da trilha](../map/tracks/track-context-menu.md)
- [Navegação por trilha](../navigation/setup/gpx-navigation.md)
- [Gravação de viagem](../plugins/trip-recording.md)