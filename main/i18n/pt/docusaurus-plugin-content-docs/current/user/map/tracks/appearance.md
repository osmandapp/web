---
source-hash: 826b12381bc895622c88f7a76f874d0b5b9e02a1050b38fab5ed095a14ceb753
sidebar_position: 5
title:  Aparência da Trilha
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

O recurso **Aparência da Trilha** permite aos usuários personalizar como as trilhas são exibidas no mapa. Isso inclui ajustar cor, largura, estilo da linha (somente Android), indicadores de direção e outros elementos visuais. A personalização da aparência da trilha ajuda a diferenciar várias trilhas, destacar rotas específicas e melhorar a legibilidade do mapa.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Visão geral da Aparência da Trilha Android](@site/static/img/map/track-appear-and-1.png)  ![Menu de Aparência da Trilha Android](@site/static/img/map/track_appearence_1_andr.png)  

</TabItem>

<TabItem value="ios" label="iOS">

![Menu de Aparência da Trilha iOS](@site/static/img/map/track_appearence_1_ios.png) ![Menu de Aparência da Trilha iOS](@site/static/img/map/track_appearence_2_ios.png)  

</TabItem>

</Tabs>


## Acesso ao menu {#access-to-the-menu}

Você pode modificar a aparência da trilha usando um dos seguintes métodos:

- **De Meus Lugares**. Abra *Menu → Meus Lugares → Trilhas*, selecione uma trilha, toque no *ícone de Aparência* no [menu de contexto da trilha](../../map/tracks/track-context-menu.md#overview).
- **Do mapa**. Toque em uma trilha diretamente no mapa e, em seguida, toque no *ícone de Aparência* na seção *Visão Geral*.
- **Da gravação de trilha**. Modifique a aparência da trilha atualmente gravada através do [menu de contexto de gravação de trilha](../../plugins/trip-recording.md#current-track-recording).  
- **Do menu Configurar Mapa**. Vá para *<Translate android="true" ids="shared_string_menu,configure_map,show_gpx"/> →* **&#8942;** *→ <Translate android="true" ids="change_appearance"/>* para as trilhas exibidas.


## Configurações de Aparência da Trilha {#track-appearance-settings}

### Cor {#color}

:::tip Compra
Algumas configurações você pode usar apenas com *OsmAnd Pro*. <a href="https://osmand.net/docs/user/purchases/android#free-and-paid-features">Android</a> e <a href="https://osmand.net/docs/user/purchases/ios#free-and-paid-features">iOS</a> Recursos Gratuitos e Pagos.
:::

![Aparência](@site/static/img/map/appearance_color_andr.png) ![Menu de Contexto de Coloração iOS](@site/static/img/map/colorisation_ios.png)

Você pode definir a cor da trilha manualmente ou usar a **visualização de dados baseada em cores** (por exemplo, velocidade, altitude, inclinação). Se uma trilha não tiver certos dados, o OsmAnd exibirá as seções ausentes em cinza.

**Opções de Cores Disponíveis:**

- Configurações gratuitas: *<Translate android="true" ids="track_coloring_solid"/> cor*, *<Translate android="true" ids="shared_string_speed"/>* (se gravado) e *<Translate android="true" ids="altitude"/>* (se gravado).   
- [Recurso Pro](../../purchases/index.md): *<Translate android="true" ids="shared_string_slope"/>*, *<Translate android="true" ids="routeInfo_roadClass_name"/>*, *<Translate android="true" ids="routeInfo_surface_name"/>*, *<Translate android="true" ids="routeInfo_smoothness_name"/>*, *<Translate android="true" ids="routeInfo_winter_ice_road_name"/>*, *<Translate android="true" ids="routeInfo_surface_name"/>*, *<Translate android="true" ids="routeInfo_horse_scale_name"/>*.  

No iOS, a **lista de Coloração** abre como um menu de contexto. Os itens podem aparecer em três estados: 
1. <Translate ios="true" ids="shared_string_enabled"/>. Pode ser aplicado à trilha atual.
2. <Translate ios="true" ids="weather_update_disabled"/>. A trilha não possui os dados necessários.
3. PRO. Disponível para a trilha atual, mas requer uma assinatura; ao tocar, abre a tela [<Translate ios="true" ids="purchase_dialog_title"/>](https://osmand.net/docs/user/purchases/ios).

Para mais detalhes sobre a personalização da aparência da linha da rota, consulte [Tela do mapa durante a navegação](../../navigation/guidance/map-during-navigation.md#color) e sobre a seleção e criação de uma cor personalizada, consulte [Esquemas de cores](../../personal/color-palette-schemes.md#tracks-routes).

### Editor de Paleta de Cores {#color-palette-editor}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android"> 

![Editor de Paletas de Cores](@site/static/img/map/gradient_palettes_1.png) ![Editor de Paletas de Cores ](@site/static/img/map/gradient_palettes_2.png) 

</TabItem>

<TabItem value="ios" label="iOS">

![Editor de Paletas de Cores](@site/static/img/map/gradient_palettes_1_ios.png) ![Editor de Paletas de Cores ](@site/static/img/map/gradient_palettes_2_ios.png)  

</TabItem>

</Tabs>

Ao colorir uma trilha por Velocidade, Altitude ou Inclinação, você pode usar paletas próprias para definir como as cores são aplicadas ao longo da trilha.

A tela *Todas as cores* exibe as paletas disponíveis. Toque no menu de três pontos ao lado de uma paleta para:
- Renomear.
- Editar.
- Duplicar.
- Remover. A remoção de uma paleta requer confirmação.

Toque no botão + na tela Todas as cores. Dois tipos de paletas estão disponíveis:
- **<Translate android="true" ids="gradient_range_type_relative"/>** — as cores escalam automaticamente com base nos valores mínimo, médio e máximo da trilha.
- **<Translate android="true" ids="gradient_range_type_fixed"/>** — as cores são atribuídas a números absolutos específicos (por exemplo, 50 km/h). Os valores podem ser editados manualmente. As unidades seguem as [configurações do sistema](../../personal/profiles.md#units--formats). A escala de cores não é redimensionada automaticamente quando aplicada a diferentes trilhas.

:::info Recurso Pro
Criar paletas personalizadas é um recurso pago do [**OsmAnd Pro**](../../purchases/index.md) <ProFeature />.
:::

Para saber mais sobre esquemas de paleta de cores como formato de dados e seu uso em trilhas e rotas, consulte o artigo [Esquemas de paleta de cores](../../personal/color-palette-schemes.md#tracks-routes).

Ao criar ou editar uma paleta, a tela do editor inclui:
- Uma pré-visualização da escala de cores no topo da tela.
- Botões de valores selecionáveis abaixo da escala de cores (por exemplo, 50, 100, 150, Sem dados).
- Um botão + para adicionar um novo passo.
- Um campo Valor.
- Opções de seleção de cor. Para mais informações sobre arquivos de paleta.
- Uma opção Remover passo para o valor selecionado.
- Um botão Salvar.

Use o ícone de desfazer na barra do aplicativo para reverter a última ação. Toque em Fechar para sair do editor. Se alterações foram feitas, uma caixa de diálogo de confirmação aparece antes de fechar.


### Largura {#width}

![Menu de Aparência da Trilha Espessura da Trilha Android](@site/static/img/map/track_appearance_menu_track_thickness_android.png)   ![Aparência da Trilha](@site/static/img/map/track_appearance_width_andr.png)  

Você pode personalizar a aparência da trilha em vários menus do aplicativo:

- [*Trilha → Aparência*](../../personal/tracks/manage-tracks.md#track-folder).
- [*Configurações de navegação → Personalizar linha de rota*](../../navigation/guidance/navigation-settings.md#customize-route-line).
- [*Meus Lugares → Aba Trilhas → qualquer pasta → Aparência padrão*](../../personal/tracks/manage-tracks.md#track-folder).

Ajuste a largura da trilha para melhorar a visibilidade no mapa.

- **Opções predefinidas**: **Fina, Média** e **Grossa**.

- **Largura personalizada**: Ajustável de 1 a 24 px usando um controle deslizante.

- **Largura baseada em perfil**: Pode ser definida via *Configurações de navegação → [Personalizar Linha de Rota](../../navigation/guidance/navigation-settings.md#customize-route-line)*.


### Estilo da Linha {#line-style}

<InfoAndroidOnly />

![Aparência da Trilha estilo da linha Android](@site/static/img/map/line_style_map.webp) ![Aparência da Trilha estilo da linha Android](@site/static/img/map/line_style_andr.webp)  

O estilo da linha define como a linha da trilha é desenhada no mapa.

- **<Translate android="true" ids="gpx_line_style_solid"/>** — uma linha contínua. Usado por padrão.
- **<Translate android="true" ids="gpx_line_style_dashed"/>** — uma linha formada por traços.
- **<Translate android="true" ids="gpx_line_style_dotted"/>** — uma linha formada por pontos.

O comprimento dos traços e pontos se ajusta à largura de trilha selecionada. O estilo de linha selecionado é salvo no arquivo GPX, portanto a trilha o mantém após o compartilhamento ou a importação.

*<Translate android="true" ids="gpx_line_style"/>* também está disponível quando você [altera a aparência de várias trilhas](#change-appearance-for-multiple-tracks) e em *<Translate android="true" ids="default_appearance"/>* da pasta.

**Nota:** *<Translate android="true" ids="gpx_line_style_dashed"/>* e *<Translate android="true" ids="gpx_line_style_dotted"/>* estão disponíveis apenas para uma trilha com cor sólida e sem a visualização de [Trilha 3D](#3d-track). Quando a trilha é colorida por dados (por exemplo, Velocidade, Altitude ou Inclinação) ou a Trilha 3D está ativada, a trilha é desenhada como uma linha sólida. Depois que você volta para uma cor sólida ou desativa a Trilha 3D, o estilo de linha selecionado é aplicado novamente. Enquanto *<Translate android="true" ids="gpx_line_style_dashed"/>* ou *<Translate android="true" ids="gpx_line_style_dotted"/>* estiver aplicado, apenas cores sólidas ficam disponíveis na lista *Cor*.


### Intervalo de Divisão {#split-interval}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Menu de Aparência da Trilha Intervalo de Divisão Android](@site/static/img/map/split_interval_android.png)  ![Intervalo de Divisão Android](@site/static/img/map/split_interval_2_android.png)
</TabItem>

<TabItem value="ios" label="iOS">

![Menu de Aparência da Trilha Intervalo de Divisão](@site/static/img/map/track_appearance_menu_split_interval_android.png)  ![Intervalo de Divisão](@site/static/img/map/track_appearance_menu_split_interval_ios.png)

</TabItem>

</Tabs>

Selecione se deseja dividir a trilha em intervalos por **distância**, **tempo** ou **subida/descida** (Android), ou por **distância** ou **tempo** (iOS). Para visualizar estatísticas detalhadas por intervalo, consulte [Analisar por Intervalos](../../map/tracks/track-context-menu.md#analyze-by-intervals) (apenas Android).


### Setas de Direção {#direction-arrows}

![Menu de Aparência da Trilha setas de direção Android](@site/static/img/map/track_appearance_menu_direction_arrows_android.png)  

Adiciona **marcadores de seta** ao longo da trilha para indicar a direção do movimento.

### Ícones de Início e Fim {#start-and-finish-icons}

![Menu de Aparência da Trilha ícones de início e fim Android](@site/static/img/map/track_appearance_menu_sf_icons_android.png)  

Permite selecionar se deseja mostrar os **ícones de início e fim** para os segmentos da trilha. Para trilhas com um grande número de segmentos, esses ícones podem ser desativados automaticamente para melhorar o desempenho de renderização do mapa. Nesse caso, você pode ativá-los manualmente, se necessário.

### Juntar Lacunas {#join-gaps}

Conecta **segmentos de trilha** que foram interrompidos devido à perda de GPS ou uma pausa na gravação. O recurso **<Translate android="true" ids="join_segments"/>** (*Android*) ou **<Translate ios="true" ids="gpx_join_gaps"/>** (*iOS*) permite conectar essas lacunas na trilha GPX selecionada usando linhas retas.

### Redefinir para o Original {#reset-to-original}

Restaura todas as **configurações de aparência da trilha** para seus valores padrão.


## Trilha 3D {#3d-track}

:::tip Compra
A Visualização de Trilha 3D é um [recurso pago](../../purchases/index.md).  
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Menu de Aparência da Trilha visualização 3D](@site/static/img/map/3d_track_appearance_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Menu de Aparência da Trilha visualização 3D](@site/static/img/map/3d_track_appearance_ios.png)

</TabItem>

</Tabs>

O recurso **Trilha 3D** gera uma visualização tridimensional integrando dados de elevação em trilhas 2D padrão. Essa funcionalidade cria uma representação com profundidade aprimorada, permitindo uma análise precisa da trilha em relação ao terreno. Ao incorporar detalhes de elevação, a trilha 3D oferece uma visão mais abrangente da topografia e do contexto geográfico da rota.

### Configurações da Trilha 3D {#3d-track-settings}

**Altura da parede**  
Você pode visualizar uma trilha 3D por altitude e outros dados disponíveis dentro da trilha, ou por altitude fixa.

- **<Translate android="true" ids="visualized_by"/>**: &nbsp;*Altitude*, &nbsp;*Velocidade*, &nbsp;*Altura Fixa*. Dados do sensor 3D: &nbsp;*Frequência Cardíaca*, &nbsp;*Cadência da Bicicleta*, &nbsp;*Potência da Bicicleta*, &nbsp;*Temperatura*, &nbsp;*Velocidade da Bicicleta*.

- **<Translate android="true" ids="vertical_exaggeration"/>**. Se visualizado por *Altitude* ou *Velocidade*, você pode escalar os dados 3D para obter uma visualização mais proeminente para a trilha 3D no intervalo de *Nenhum* a *x3.0*.

- **<Translate android="true" ids="wall_height"/>**. Se visualizado por *Altura Fixa*, defina a altura fixa para a trilha 3D definindo sua elevação no mapa no intervalo de *Nenhum* a *2000 m*.

- Você pode combiná-lo com [Relevo 3D](../../plugins/topography.md#3d-relief). Se a fonte dos dados 3D não for altitude, a representação 3D será uma combinação da altitude do relevo e dos dados selecionados, como velocidade ou frequência cardíaca.

**<Translate android="true" ids="wall_color"/>**  
Personaliza a **cor da trilha 3D** usando gradientes ou visualização baseada em dados.  
As opções incluem: *Nenhum*, &nbsp;*Sólido*, &nbsp;*Gradiente para baixo*, &nbsp;*Gradiente para cima*, &nbsp;*Altitude*, &nbsp;*Inclinação*, &nbsp;*Velocidade*.

**<Translate android="true" ids="track_line"/>**  
Adiciona uma [linha destacada](#color) na parte superior ou inferior da trilha 3D.  
As opções incluem: *Superior*, &nbsp;*Inferior*, &nbsp;*Superior e inferior*.

> **NOTA**: *A **versão Android** do aplicativo requer que o motor de renderização do mapa [Versão 2 (OpenGL)](../../personal/global-settings.md#map-rendering-engine) esteja ativado para usar a visualização de trilha 3D.*


### Casos de Uso {#use-cases}

O recurso de trilha 3D é altamente benéfico para atividades como parapente, onde a visualização do seu caminho de voo pode oferecer insights mais profundos. Ao renderizar a trilha em 3D, você pode aproveitar recursos como **Altura da Parela** e **Cor da Parede** para extrair informações visuais valiosas para análise.

1. **Visualizar por Velocidade com 3D**.  
    Um caso de uso comum é utilizar trilhas 3D para visualizar variações de velocidade. Isso permite identificar seções específicas da trilha onde você diminuiu ou aumentou a velocidade.  

    Com a Cor da Parede baseada na Inclinação, você pode observar como o terreno, particularmente colinas e inclinações, impactou sua velocidade. Essa combinação de visualização de velocidade e inclinação fornece uma compreensão detalhada do desempenho ao longo da atividade.

2. **Visualizar por sensor de Coração com Relevo 3D**.  
    Outra aplicação perspicaz é combinar dados do sensor de frequência cardíaca com mapas de relevo 3D. Isso permite mapear as flutuações da frequência cardíaca diretamente no terreno, dando uma visão abrangente de como as mudanças de altitude podem ter influenciado seu esforço físico.  

    O recurso de relevo 3D, que exagera a altitude, funciona independentemente da visualização da trilha 3D. Dois parâmetros de exagero vertical podem ser ajustados para melhor entender a correlação entre a frequência cardíaca e a elevação do terreno.

3. **Visualizar a altura da trilha e a linha de cor da inclinação em uma vista de terra plana.**  
    Ao visualizar dados de altitude, é recomendado usar uma vista de terra plana para evitar problemas como erros de GPS, que podem fazer com que seções da trilha apareçam subterrâneas.  

    Nesse cenário, as mudanças de inclinação podem ser visualizadas separadamente ao longo da linha da trilha, enquanto a Cor da Parede é utilizada para representar a altitude. Esse método garante que, mesmo com possíveis imprecisões nos dados, você ainda receba uma visualização clara e precisa da inclinação e elevação.

## Alterar Aparência para Múltiplas Trilhas {#change-appearance-for-multiple-tracks}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Aparência Android](@site/static/img/personal/tracks/my_places_tracks_change_appear_1_andr.webp)  ![Aparência Android](@site/static/img/personal/tracks/my_places_tracks_change_appear_2_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Alterar Aparência](@site/static/img/map/tracks_change_appear_3_ios_new.png)  ![Alterar Aparência](@site/static/img/map/tracks_change_appear_default.png)

</TabItem>

</Tabs>  

A aba [Trilhas](../../personal/tracks/manage-tracks.md) exibe automaticamente todas as trilhas já gravadas, criadas ou importadas. Elas são organizadas por pasta ou exibidas como uma lista abaixo delas.  

Modifique a aparência de várias trilhas em *Meus Lugares → Trilhas*:

- **Alterar aparência padrão** - Permite configurar configurações padrão que serão aplicadas quando a trilha for adicionada à [pasta](../../personal/tracks/manage-tracks.md#track-folder).
- **Redefinir para o original** - Restaura as configurações de trilhas individuais.

- [Modo de seleção](../../personal/tracks/manage-tracks.md#selection-mode) - Altera a aparência de trilhas específicas na pasta selecionada ou na lista inteira na aba Trilhas.
    - Selecione o *menu de três pontos* no canto superior direito da aba Trilhas e toque em *Selecionar*.
    - Em seguida, toque no *menu de três pontos* na parte superior da tela e selecione *Alterar Aparência*.  

Opções de personalização de aparência em massa:

- **Setas de direção** - Adiciona [indicadores de movimento](#direction-arrows).  
    Estados: *Inalterado*, &nbsp;*Original*, &nbsp;*Ligado*, &nbsp;*Desligado*.

- **Mostrar ícones de início e fim** - [Exibe marcadores](#start-and-finish-icons) para os pontos de início e fim da trilha.  
    Estados: *Inalterado*, &nbsp;*Original*, &nbsp;*Ligado*, &nbsp;*Desligado*.

- **Cor** – Aplica [coloração](#color) manual ou baseada em dados.

- **Largura** – Ajusta a [largura da linha da trilha](#width) usando predefinições ou manualmente.

- **<Translate android="true" ids="gpx_line_style"/>** – Define o [estilo da linha](#line-style) da trilha (somente Android).  
    Estados: *<Translate android="true" ids="shared_string_unchanged"/>*, &nbsp;*<Translate android="true" ids="shared_string_original"/>*, &nbsp;*<Translate android="true" ids="gpx_line_style_solid"/>*, &nbsp;*<Translate android="true" ids="gpx_line_style_dashed"/>*, &nbsp;*<Translate android="true" ids="gpx_line_style_dotted"/>*.

- **Intervalo de divisão** – [Define o intervalo](#split-interval) para marcadores de distância / tempo.  
    Estados: *Inalterado*, &nbsp;*Original*, &nbsp;*Selecionar*: *Tempo* ou *Distância*.

Original e inalterado:

- **Original** - Restaura os parâmetros originais do arquivo da trilha.

- **Inalterado** - Mantém as configurações atuais durante a sessão de edição.


## Cores da Trilha em Arquivos GPX {#track-colors-in-gpx-files}

O OsmAnd suporta **cores de trilha personalizadas** em arquivos GPX usando a tag `<osmand:color>` dentro da seção `<extensions>` de um elemento `<trk>`. Isso permite que os usuários definam cores para trilhas individuais, aprimorando a diferenciação visual quando várias trilhas são exibidas no mapa.

Para especificar uma cor para uma trilha, use o seguinte formato:  

```xml
<trk>
  <name>Example Track</name>
  <extensions>
    <osmand:color>#FF0000</osmand:color>
  </extensions>
</trk>
```

- A tag `<osmand:color>` aceita **códigos de cores hexadecimais** (por exemplo, `#FF0000` para vermelho).
- Se existirem várias trilhas em um arquivo GPX, cada trilha pode ter sua própria tag `<osmand:color>`.


**Comportamento no OsmAnd:**

1. **Atribuição de cor padrão**:  

    - Quando uma **trilha GPX é importada como uma única trilha** (opção ***Importar como uma trilha***), a trilha inteira recebe a **cor GPX padrão** (vermelho).  
    - No OsmAnd **4.9.10 e posterior**, esse problema foi resolvido — as cores individuais das trilhas agora são preservadas na importação.

2. **Exibição de cor única para trilhas mescladas:**  

    - Se as trilhas forem **mescladas** usando ***Juntar Segmentos***, a trilha resultante é tratada como **uma trilha contínua com um único segmento**.
    - A representação multicolorida **não é suportada** para trilhas mescladas.
    - A trilha mesclada será exibida usando a **cor GPX principal** (padrão: vermelho), mesmo que os segmentos de trilha individuais tivessem cores diferentes originalmente.

3. **Prioridade das configurações de aparência:**  

    - O OsmAnd atualmente suporta **configurações de cor e largura apenas para a trilha inteira**.
    - Essas configurações de aparência são armazenadas nas **extensões GPX de nível superior**.
    - Se uma cor ou largura for **definida no nível superior** (seja no arquivo GPX ou manualmente no OsmAnd), essa configuração terá precedência sobre as cores atribuídas a segmentos de trilha individuais.

**Solução alternativa para Trilhas Multicoloridas:**

- Para preservar **cores individuais para várias trilhas**, **importe as trilhas separadamente** em vez de mesclá-las.

- Ajuste as cores da trilha manualmente nas **Configurações de Aparência da Trilha**:

  - Abra a trilha no OsmAnd.
  - Toque na trilha para abrir o **Menu de Contexto**.
  - Selecione **Aparência**.
  - Escolha a cor preferida.

- Isso garante que cada trilha mantenha sua **representação de cor pretendida**, mesmo que o arquivo GPX originalmente contivesse vários segmentos com cores diferentes.


## Artigos Relacionados {#related-articles}

- [Menu de Contexto do Mapa](../map-context-menu.md)
- [Configurar Mapa](../configure-map-menu.md)
- [Pontos no mapa](../point-layers-on-map.md)
- [Trilhas](../tracks/index.md)
- [Menu de Contexto das Trilhas](../tracks/track-context-menu.md)
- [Gravação de Viagem](../../plugins/trip-recording.md)