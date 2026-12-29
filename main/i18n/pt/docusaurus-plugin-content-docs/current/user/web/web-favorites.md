---
source-hash: 569be238e877b1459090e0a4874d670d25d04a368d9fc2b71e876222031379d9
sidebar_position: 6
sidebar_label: Favoritos
title: Favoritos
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


## Visão Geral {#overview}

Favoritos no Planejador Web permitem que você salve e gerencie lugares importantes diretamente no mapa. Eles podem ser usados para marcar locais aos quais você deseja acesso rápido, organizá-los em pastas e reutilizá-los para navegação ou planejamento de rotas. A interface web fornece ferramentas convenientes para visualizar, editar e trabalhar com favoritos enquanto explora o mapa, com todas as atualizações sincronizadas de forma perfeita em todo o seu [OsmAnd Cloud](../personal/osmand-cloud.md).


## Gerenciar Favoritos {#manage-favorites}

![Edição de favoritos do Cloud no OsmAnd Web](@site/static/img/web/favorites_1_new.png)

Após fazer login em uma conta [**OsmAnd Pro**](../personal/osmand-cloud.md#login) ou [**OsmAnd Start**](../personal/osmand-cloud.md#osmand-start), seus Favoritos no Planejador Web são organizados em pastas. Cada pasta agrupa lugares salvos e fornece um conjunto de ações disponíveis no menu de Favoritos. 
As seguintes ações estão disponíveis:

- *Mostrar no mapa* - mostra os pontos de favoritos da pasta escolhida no mapa.
- *Afixar pasta* - fixa uma pasta no topo da lista de Favoritos para acesso rápido. Pastas fixadas são separadas das outras pastas. Para remover uma pasta da seção superior, selecione *Desafixar pasta*. A pasta Pessoal está fixada por padrão.
- *Renomear* - nome e descrição da pasta de favoritos.
- *Compartilhar* - abre opções de compartilhamento. Você pode escolher quem pode acessar esta pasta.
- *Baixar* - baixa a pasta de favoritos escolhida.
- *Excluir* - exclui a pasta de favoritos escolhida.

Ao selecionar uma pasta de favoritos, o mapa centraliza automaticamente e ajusta o nível de zoom para exibir todos os pontos de favoritos dessa pasta na área visível do mapa.

Você também pode usar o botão **Foco** para ocultar todos os outros favoritos e trilhas no mapa, facilitando a revisão da pasta selecionada. Desative o modo Foco para restaurar a visibilidade de outros objetos do mapa.

### Ordenar Favoritos {#sort-favorites}

Use o botão Ordenar para alterar a ordem das pastas de favoritos na lista de Favoritos e dos pontos de favoritos dentro de uma pasta. A ordenação selecionada é salva separadamente para a lista de Favoritos e para cada pasta.

- *Pastas de favoritos* — Última modificação, Nome: A – Z, Nome: Z – A, Primeiro a data mais recente, Primeiro a data mais antiga.
- *Pontos de favoritos* — Mais próximo da localização atual, Mais próximo do centro do mapa, Última modificação, Nome: A – Z, Nome: Z – A.

Cada ponto de favorito na lista mostra a distância e uma seta de direção. Eles são azuis quando medidos a partir da sua localização atual e laranja quando medidos a partir do centro da área visível do mapa.

- *Mais próximo da localização atual* — ordena os pontos pela distância até sua localização atual. Se sua localização não estiver disponível, por exemplo, quando o acesso à localização estiver bloqueado no navegador, o centro do mapa é usado.
- *Mais próximo do centro do mapa* — ordena os pontos pela distância até o centro da área visível do mapa.

A ordem é calculada quando você abre uma pasta ou seleciona uma opção de ordenação. Quando você move o mapa ou sua localização muda, as distâncias e setas são atualizadas, mas a ordem permanece a mesma. Para ordenar os pontos novamente a partir da nova posição, selecione a mesma opção outra vez.

![Ordenação de favoritos](@site/static/img/web/favorites_sort.webp) ![Ordenação de favoritos](@site/static/img/web/favorites_sort_map_center.webp)

### Compartilhar {#share}

Selecionando **Compartilhar** abre a tela de compartilhamento, onde o acesso a uma pasta de Favoritos pode ser configurado. Um dos seguintes modos de acesso pode ser selecionado:
- *Privado*. Apenas você pode visualizar a pasta. Mudar para Privado revoga o acesso para todos os usuários aprovados anteriormente. Um diálogo de confirmação é exibido antes que a alteração seja aplicada.
- *Somente solicitação*. Qualquer pessoa com o link pode solicitar acesso. As solicitações aparecem na lista Pendente, onde podem ser aprovadas, negadas ou bloqueadas.
- *Qualquer pessoa*. Qualquer pessoa com o link pode visualizar a pasta imediatamente, sem aprovação.  
Dependendo do modo de acesso selecionado, o botão **Copiar link** fica disponível. O link pode ser compartilhado para permitir visualização ou para solicitar acesso.

A tela de compartilhamento inclui três listas de usuários:
- Aprovado — usuários que atualmente têm acesso à pasta.
- Pendente — usuários que solicitaram acesso e estão aguardando aprovação ou rejeição.
- Bloqueado — usuários que não têm permissão para acessar ou solicitar acesso.  
Cada entrada de usuário inclui um menu que permite alterar seu status ou remover o acesso.

Durante a configuração de acesso, os seguintes diálogos podem aparecer:
- *Alterar acesso*. Exibido ao mudar a pasta para Privado. O diálogo avisa que todo o acesso de usuário existente será revogado antes de confirmar a alteração.
- *Solicitações de acesso*. Exibido ao gerenciar usuários na lista Pendente, permitindo que as solicitações de acesso sejam aprovadas ou negadas.

![Edição de favoritos do Cloud no OsmAnd Web](@site/static/img/web/favorites_share.png) ![Edição de favoritos do Cloud no OsmAnd Web](@site/static/img/web/favorites_share_2.png)


## Detalhes dos Favoritos {#favorites-details} 

Selecionar um favorito abre o painel **Detalhes**. Este painel aparece quando você clica em um favorito diretamente no mapa ou o seleciona de uma pasta de favoritos.

A visualização de Detalhes fornece informações associadas ao lugar selecionado e depende dos dados disponíveis para esse favorito específico. No mínimo, inclui a localização no mapa e suas coordenadas geográficas. Para lugares vinculados a objetos do OpenStreetMap ou fontes enriquecidas, metadados adicionais podem ser exibidos, como nomes, categorias, identificadores ou links de referência (por exemplo, Wikipedia ou links do Wikidata). 

![Detalhes dos favoritos no Web](@site/static/img/web/favorites_details.png)


## Ações dos Favoritos {#favorites-actions}

[Para adicionar](../personal/favorites.md#manage-favorites) um novo ponto de favorito, clique com o botão direito na tela. Se o favorito não puder ser salvo, a mensagem de erro inclui o motivo informado pelo servidor, por exemplo, que não há espaço suficiente no [OsmAnd Cloud](../personal/osmand-cloud.md).

Para editar um favorito existente, clique no ponto de favorito diretamente no mapa ou selecione-o de uma pasta de favoritos. Isso abre o painel de Detalhes, onde a ação Editar está disponível. A edição também pode ser iniciada do menu de três pontos (⋮) ao lado do favorito na lista de Favoritos.

O painel de edição de favorito permite alterar as principais propriedades de um favorito, incluindo seu nome, endereço, descrição, pasta, ícone, cor e forma. A aparência selecionada é visualizada tanto no painel de edição quanto diretamente no mapa.

### Editar Favoritos {#edit-favorites}

O campo **Endereço** suporta detecção automática de endereço com base na localização selecionada no mapa. O campo pode aparecer em vários estados:

- Pesquisando... — exibido enquanto o endereço está sendo determinado automaticamente.
- Campo vazio — exibido após limpar o endereço. Neste estado, o botão de localização pode ser usado para detectar o endereço novamente automaticamente.
- Campo preenchido — exibe o endereço detectado automaticamente ou o texto inserido manualmente.

O campo de endereço também inclui ações rápidas para limpar ou restaurar o endereço detectado.

A seção **Descrição** permite adicionar notas ou informações adicionais ao favorito. Selecionar Adicionar notas abre o editor de descrição em um painel secundário. Se uma descrição já tiver sido adicionada, uma prévia curta é exibida no painel principal e é limitada a duas linhas de texto. O editor de descrição suporta formatação de texto rico e preserva automaticamente as alterações ao retornar ao painel anterior.

Os favoritos podem ser organizados em pastas para facilitar o gerenciamento e o acesso rápido. Selecionar o item **Pasta** abre um painel secundário onde as pastas disponíveis podem ser selecionadas. A pasta usada anteriormente é selecionada automaticamente por padrão. Cada pasta também exibe o número de pontos de favoritos armazenados nela.

Novas pastas podem ser criadas diretamente do painel de seleção de pastas. Selecionar o botão Adicionar pasta abre um diálogo onde você pode inserir o nome da pasta e escolher sua localização na lista de Favoritos.

O diálogo também inclui uma seção Avançado, onde as configurações de aparência padrão para a pasta podem ser configuradas. Essas configurações incluem a cor padrão, ícone e forma que serão aplicados automaticamente aos pontos de favoritos adicionados a esta pasta.

![Editar pasta no Web](@site/static/img/web/edit_folder.png)

### Aparência {#appearance}

A seção **Aparência** permite personalizar como o favorito é exibido no mapa. As seguintes propriedades estão disponíveis: ícone, cor e forma. 

Selecionar **Ícone** abre um painel secundário com grupos de ícones categorizados.

- Os ícones são agrupados por categorias.
- Ícones usados recentemente são exibidos primeiro.
- O ícone atualmente selecionado é destacado.
- A visualização usa a forma e a cor selecionadas.

Selecionar **Cor** abre o painel da paleta de cores.

- A paleta contém cores predefinidas e definidas pelo usuário.
- Cores personalizadas podem ser adicionadas usando o seletor de cores.
- Cores podem ser editadas, duplicadas ou removidas através do menu de contexto.
- As cores recém-adicionadas são salvas na paleta do usuário e permanecem disponíveis posteriormente.

A opção **Forma** define o formato de fundo usado para o marcador de favorito.  As seguintes formas estão disponíveis: círculo, quadrado e octógono.

A visualização da aparência é atualizada imediatamente tanto no painel de edição quanto no mapa ao alterar o ícone, a cor ou a forma.

![Editar aparência no Web](@site/static/img/web/edit_icon.png)

### Outras Ações {#other-actions}

Além da edição, cada favorito fornece várias outras ações que podem ser acessadas do painel de Detalhes ou do menu de três pontos (⋮) na lista de Favoritos:
- *Excluir* - remove o favorito selecionado permanentemente. Esta ação está disponível tanto do painel de Detalhes quanto do menu de três pontos. A exclusão afeta o favorito em todos os dispositivos após a sincronização.
- *Compartilhar* - esta ação permite compartilhar um link direto para o lugar.
- *Direções de* - define o favorito selecionado como o ponto de partida para o planejamento de rotas. O painel de Rota abre automaticamente, permitindo que você escolha um destino e perfil de navegação.
- *Navegação* - define o favorito selecionado como o ponto de destino. 


## Artigos Relacionados {#related-articles}

- [Favoritos](../personal/favorites.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)
- [Menu de Contexto do Mapa](../map/map-context-menu.md)
- [Wikipedia](../plugins/wikipedia.md)