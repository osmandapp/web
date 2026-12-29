---
source-hash: 08b7dc41984ceb8233706355b4691209c15d17a0430de1562a11cb1adcc40045
sidebar_position: 3
sidebar_label: Mapa
title: Mapa Global no Site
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

<!--
<InfoIncompleteArticle/>


:::info
The *[osmand.net/map](https://osmand.net/map/)* site is currently being developed and tested.  
**Therefore, the layout and operation of some functions on the site may be different from those described in this article.**

We created the [Discussion theme](https://github.com/osmandapp/OsmAnd/discussions/16567) on our GitHub so you can leave feedback there.
:::
-->


## Visão Geral {#overview}

O mapa web do OsmAnd é um mapa global baseado em dados do [OpenStreetMap (OSM)](https://www.openstreetmap.org/). Ele permite que os usuários visualizem seus próprios dados, como trilhas e favoritos, criem rotas de navegação para qualquer perfil e acessem recursos adicionais como clima, trilhas GPX públicas, POIs e imagens da Wikimedia. Explore e personalize sua experiência de dados diretamente no seu navegador.

![OsmAnd Web completo](@site/static/img/web/web_map_all.png)


## Menu de Contexto do Mapa {#map-context-menu}

Para abri-lo, clique com o botão direito em qualquer lugar do mapa. Este menu inclui as seguintes ações:

<!--
- **Where am I** – Quickly find your current location on the map. This feature displays the nearest addresses to the selected point on the map.
-->

- **Abrir clima** – Acesse o [menu Clima](../web/web-weather.md) para ver os detalhes do clima.
- **Criar nova rota** – Abre a ferramenta [*Planejar uma rota*](../web/web-navigation.md) com o local selecionado como ponto de partida ou destino.
- **Adicionar favorito** –  Permite criar e salvar um [favorito](../web/web-favorites.md#favorites-actions) em qualquer ponto do mapa para fácil acesso.
- **Rotas de** –  Define o ponto selecionado como o [local de partida](../web/web-navigation.md#start-a-route) para navegação.
- **Rotas para** – Define o ponto selecionado como o [destino para navegação](../web/web-navigation.md#start-a-route).
- **Copiar coordenadas** – Copia as coordenadas do ponto selecionado para uso externo.
- **Mostrar regiões** – Exibe as regiões associadas ao local selecionado.

<!--
- **Add pin** – Places a pin to mark a location on the map. ([Example](https://osmand.net/map/?pin=37.546483,-77.446446#15/37.5458/-77.4470))

![Map Context menu](@site/static/img/web/map_context_menu.png)

Add pin option will be added back once it becomes available again.
-->

![Menu de contexto do mapa](@site/static/img/web/map_context_menu_2_new.png)


## Objeto Selecionado {#selected-object}

Quando um objeto no mapa (como um POI, favorito ou ponto de navegação) é selecionado, ele é destacado com um pino maior. Apenas um objeto pode ser selecionado por vez.

Se o objeto selecionado já estiver visível na tela, o mapa não se move. Se ele estiver fora da visão atual, o mapa centraliza nele sem alterar o nível de zoom.

O marcador selecionado permanece visível ao fazer zoom no mapa.

Marcadores próximos podem ser ocultados para facilitar a visualização do objeto selecionado.

Quando o tipo de mapa [OsmAnd vector (interactive)](#map-type) está ativado, você pode selecionar objetos diretamente no mapa, incluindo POIs, edifícios, números de casas e paradas de transporte público. Ao passar o cursor sobre um objeto selecionável, o ponteiro muda para uma mão com o dedo apontando. Objetos sem nome ou ícone, como ruas e caminhos sem nome, não podem ser selecionados.

Selecionar um objeto abre seu painel de detalhes:

- **POI** — o painel mostra as mesmas informações e ações rápidas que nos resultados da [Pesquisa](web-search.md) e na [sobreposição de POI](#poi-overlay).
- **Objeto sem dados de POI** — por exemplo, um edifício ou um número de casa. O painel mostra o tipo do objeto, o endereço e as coordenadas.
- **Parada de transporte público** — o painel também pode incluir a seção Rotas com o filtro de tipo de transporte, conforme descrito em [Paradas de transporte](#transport-stops).

Se vários objetos estiverem localizados no ponto selecionado, o painel os mostra um de cada vez. Use as setas ao lado do botão de fechar para alternar entre eles. A seta para voltar aparece a partir do segundo objeto, e a seta para avançar fica inativa no último.

![Objeto selecionado](@site/static/img/web/selected_object_favorite.png) ![Objeto selecionado](@site/static/img/web/several_objects.webp)



## Menu Configurar Mapa {#configure-map-menu}

O menu Configurar Mapa permite gerenciar as configurações de exibição para dados do mapa, como camadas de POI, Favoritos, trilhas, curvas de nível, terreno e tipo de mapa. Este menu está disponível após você fazer login na sua conta OsmAnd. Para abri-lo, clique no botão no **canto superior esquerdo** ou acesse-o através do **Menu**.

- [Sobreposição de POI...](#poi-overlay). Permite escolher e mostrar as categorias de POI necessárias no mapa.
- [Favoritos](#favorites). Alterna a exibição de favoritos no mapa.
- [Trilhas](#tracks). Contém trilhas GPX visíveis no mapa.
- [Paradas de transporte](#transport-stops). Alterna a exibição de paradas de transporte público no mapa. 
- [Curvas de nível](#contour-lines). Alterna a exibição de curvas de nível no mapa.
- [Terreno](#terrain). Ativa ou desativa o esquema de cores do terreno no mapa.
- [OsmAnd vector (interactive) / OsmAnd raster (tiles)](#map-type). Mostra o tipo de mapa em uso no momento e permite alternar entre o mapa vetorial e o mapa raster.

![Menu Configurar mapa](@site/static/img/web/configure_map_web_new_2.webp)


### Sobreposição de POI {#poi-overlay}

O recurso de sobreposição de POI permite exibir Pontos de Interesse (POIs) no mapa por categorias selecionadas. Isso é útil quando você deseja navegar por lugares diretamente no mapa.

Para abrir a sobreposição: *Menu Configurar mapa → Sobreposição de POI*...A lista de sobreposição contém 18 categorias. Você pode ativar uma categoria ou ativar várias categorias em qualquer combinação. Quando pelo menos uma categoria estiver ativada, a sobreposição fornece uma ação **Desselecionar tudo** para limpar a seleção de uma vez.

**Nota:** Se você estiver procurando por um lugar específico, também pode usar a [**seção de Pesquisa**](web-search.md) no mapa.

Uma vez que os POIs sejam exibidos, selecionar um marcador de POI no mapa abre seu painel de detalhes que mostra as informações disponíveis para esse objeto. Dependendo do POI, pode incluir: nome do lugar e tipo, endereço, campos de contato, identificadores relacionados ao OSM e coordenadas, links de referência (Wikipedia, Wikidata), quando presentes. 

Para POIs que têm fotos online, o painel de detalhes mostra um bloco Fotos Online com miniaturas. Mostrar tudo abre uma visualização de galeria com a lista completa de fotos. No visualizador de fotos, o OsmAnd Web exibe metadados de fotos quando disponíveis, incluindo: data, autor, licença e descrição.

No painel de detalhes do POI, ações rápidas estão disponíveis a partir dos botões de ação:
- *Adicionar aos Favoritos* — salva o POI nos seus Favoritos.
- *Compartilhar* — gera um link compartilhável que abre o POI diretamente no OsmAnd Web. O link inclui o nome do POI, tipo e coordenadas (pino).
- *Rotas de* — define o POI selecionado como o ponto de partida e abre o painel de Rota para que você possa escolher um destino e perfil.
- *Navegação* — define o POI selecionado como o ponto de destino para navegação.

![Menu de POIs](@site/static/img/web/poi_categories.png) ![Menu de POIs](@site/static/img/web/poi_photo_new.png)


### Favoritos {#favorites}

Com um clique, você pode ativar ou desativar os favoritos no mapa. No entanto, apenas os favoritos com [**Mostrar no mapa ativado**](../web/web-favorites.md#manage-favorites) serão exibidos.


### Trilhas {#tracks}

Esta seção contém uma lista das suas [**trilhas GPX visíveis no mapa**](../web/web-tracks.md#visible-on-the-map) e a lista **Recentemente visível**.

- Você pode ativar ou desativar as trilhas diretamente.  
- Ativar ou desativar trilhas da lista **Recentemente visível**.  

Cada trilha possui um menu (⋮) com os seguintes comandos:

- **Ocultar trilha**: Oculta a trilha atualmente visível do mapa.  
- **Tornar trilha visível**: Exibe uma trilha da lista Recentemente visível no mapa.  
- **Aparência**: Abre o painel Aparência de uma trilha do OsmAnd Cloud. Abaixo deste item, o menu mostra as cores usadas recentemente. Clique em uma cor para aplicá-la à trilha.
- **Renomear**: Permite renomear a trilha para facilitar a identificação.  
- **Duplicar**: Cria uma cópia da trilha.
- **Compartilhar**: Abre a tela de compartilhamento (mesmo que para [Favoritos](../web/web-favorites.md#share)).
- **Baixar**: Salva a trilha no seu dispositivo local.  
- **Excluir**: Remove a trilha permanentemente da lista.

Quando você abre uma trilha, um painel com uma barra de ações superior é exibido. A barra mostra o nome da trilha e fornece acesso rápido a ações. Além dos comandos do menu de três pontos, a barra superior inclui **Editar** e **Aparência**. Para trilhas do OsmAnd Cloud, Aparência abre um painel onde você pode alterar a cor e a largura da trilha (*Fina*, *Média*, *Grossa* ou *Personalizada* de 1 a 24) e ativar ou desativar *Setas de direção* e *Ícones de início e fim*. O mapa mostra uma prévia das alterações. Clique em **Aplicar** para salvá-las. **Redefinir para o padrão** retorna os valores do arquivo GPX; clique em **Aplicar** para salvá-los.

O painel da trilha inclui as seguintes abas:

- Visão Geral — mostra informações gerais da trilha.
- Trilha — atualmente não implementado.
- Pontos — mostra waypoints e pontos de rota agrupados por tipo.

![Menu Configurar mapa, Trilhas](@site/static/img/web/configure_map_track_new.webp) ![Menu Configurar mapa, Trilhas](@site/static/img/web/configure_map_track_2_new.webp)

### Paradas de transporte {#transport-stops}

A opção **Paradas de transporte** permite exibir paradas de transporte público diretamente no mapa. Quando ativada, os marcadores de paradas aparecem em todo o mapa, representando locais onde as rotas de transporte público param. Selecionar uma parada de transporte abre um painel de contexto com informações sobre essa parada e as rotas de transporte que passam por ela. O painel da parada contém várias seções.

**1. Informações da parada**

A seção superior mostra informações básicas sobre a parada selecionada, incluindo seu nome e localização. Botões de ação rápida permitem: *Adicionar a parada aos Favoritos, Compartilhar um link para a parada, Iniciar navegação a partir da parada, Definir a parada como destino*.

**2. Rotas**

A seção Rotas lista todas as rotas de transporte público que passam pela parada selecionada. Cada item exibe: o tipo de transporte, o número da rota e o nome da rota.

Selecionar uma rota abre um painel de detalhes da rota mostrando informações adicionais sobre essa rota, incluindo o número de paradas e o intervalo médio entre veículos (quando disponível).

O painel de detalhes da rota também exibe a lista completa de paradas ao longo da rota. A parada atualmente selecionada é destacada, e você pode selecionar outra parada para visualizar sua localização no mapa. Paradas antes da parada selecionada podem ser colapsadas em um único item (por exemplo, “15 paradas antes”).

Botões de navegação permitem mover-se entre paradas ao longo da rota usando os controles *Anterior* e *Próxima*. Quando uma parada é selecionada, sua localização é destacada no mapa. A rota selecionada e suas paradas também são exibidas no mapa para ajudar a visualizar a direção da rota.

**3. Filtro de tipo de transporte**

Um filtro de tipo de transporte permite filtrar as rotas mostradas na lista. Por padrão, o filtro está definido como *Todos* e exibe todas as rotas disponíveis. Você pode selecionar um tipo de transporte específico (por exemplo, Ônibus, Bonde ou Metrô) para mostrar apenas rotas desse tipo. O filtro é redefinido para *Todos* toda vez que o painel da parada é aberto.

**4. Rotas próximas**

A seção Rotas próximas pode exibir rotas adicionais localizadas próximas à parada selecionada. Isso ajuda você a descobrir rapidamente opções alternativas de transporte na área ao redor.

![Paradas de transporte](@site/static/img/web/configure_map_transport_stops.png)

### Curvas de nível {#contour-lines}

As **Curvas de nível** mostram o formato do terreno e sua elevação. Este é um recurso pago, disponível com [Maps+ ou OsmAnd Pro](https://osmand.net/docs/user/purchases/).

Para exibi-las, ative o interruptor **Curvas de nível** no menu Configurar Mapa. O interruptor está desativado por padrão.

As curvas de nível estão disponíveis no mapa [OsmAnd vector (interactive)](#map-type). Se o mapa raster estiver selecionado, o item mostra a dica *Disponível com mapas vetoriais*. Clique nela para mudar o tipo de mapa para vetorial e depois ative o interruptor.

O nível de detalhe depende do zoom do mapa, que é mostrado no URL da página após `#`:

- **Zoom 13** — as curvas de nível aparecem no mapa.
- **Zoom 14** — aparecem os rótulos de elevação, começando em intervalos de 20 m ou 200 pés.
- **Zoom 15 e superior** — aparecem rótulos mais detalhados, começando em intervalos de 10 m ou 40 pés.

A elevação é mostrada em pés se a opção de [Unidades de comprimento](#units) selecionada usar pés, e em metros para todas as outras opções.

![Menu Configurar mapa, Curvas de nível](@site/static/img/web/configure_map_contour_lines.webp)

### Terreno {#terrain}

A seção **Terreno** é um recurso pago, disponível com [Maps+ ou OsmAnd Pro](https://osmand.net/docs/user/purchases/). Para usar este recurso, você deve primeiro fazer login na sua conta OsmAnd.

Nesta seção, você pode:

- Escolher um **Esquema de cores** para o terreno:
  - **Relevo Sombreado**
  - **Inclinação**
  - **Altura**
- Ajustar a visibilidade da camada de terreno selecionada de **0% a 100%**.

![Menu Configurar mapa, Terreno](@site/static/img/web/configure_map_terrain.png)

### Tipo de mapa {#map-type}

Selecione o item de tipo de mapa no menu Configurar Mapa para escolher uma das seguintes opções:

- **OsmAnd vector (interactive)** — o tipo de mapa padrão. Ele mostra dados de mapa detalhados em um estilo semelhante ao do aplicativo OsmAnd. Neste tipo de mapa, você pode [selecionar objetos diretamente no mapa](#selected-object).
- **OsmAnd raster (tiles)** — o mapa exibido como imagens prontas. Neste tipo de mapa, você pode selecionar apenas marcadores exibidos sobre o mapa, como resultados da [Pesquisa](web-search.md), marcadores da [sobreposição de POI](#poi-overlay), [favoritos](#favorites) e [paradas de transporte](#transport-stops).

O tipo de mapa selecionado é salvo e aplicado na próxima vez que você abrir o mapa. **Redefinir para o padrão** no cabeçalho de Configurar Mapa volta o mapa para **OsmAnd vector (interactive)**.

Enquanto o mapa vetorial está carregando, um anel de progresso é exibido no botão Configurar Mapa.

O mapa vetorial requer um navegador com suporte a WebGL. Se o WebGL não estiver disponível, o mapa muda automaticamente para **OsmAnd raster (tiles)**.


## Configurações {#settings}

No Planejador Web, as *configurações gerais* (Idioma de exibição, Unidades de comprimento, Unidade de velocidade) estão disponíveis para todos os usuários, independentemente de você estar logado ou não. Uma vez que você faça login com sua conta OsmAnd, uma seção adicional do OsmAnd Cloud aparece no painel de Configurações. Você pode ler sobre o OsmAnd Cloud [aqui](./web-cloud.md).

### Idioma {#language}

Para alternar o idioma da interface:

*Vá para: Menu → ⚙ Configurações → Idioma de exibição*

![Idioma do Web](@site/static/img/web/web_language.png)

### Unidades {#units}

*Vá para: Menu → ⚙ Configurações → Unidades de comprimento*  
*Vá para: Menu → ⚙ Configurações → Unidade de velocidade*

Você pode escolher quais unidades são usadas para exibir distância, elevação e velocidade no mapa, nos detalhes da rota e nas ferramentas de medição. Isso ajuda a manter o OsmAnd consistente com seus hábitos habituais ou padrões regionais.

A opção **Unidades de comprimento** define como a distância horizontal e a elevação são mostradas:
- Quilômetros/metros.
- Milhas/pés.
- Milhas/metros.
- Milhas/jardas.
- Milhas náuticas/metros.
- Milhas náuticas/pés. 

Por exemplo, uma distância de 10 km será mostrada como cerca de 6,21 mi se você escolher uma das opções Milhas/..., ou como cerca de 5,40 nmi quando Milhas náuticas/... for selecionado.

A opção **Unidade de velocidade** controla como a velocidade atual e os limites de velocidade são exibidos:
- Quilômetros por hora.
- Milhas por hora.
- Metros por segundo.
- Minutos por milha.
- Minutos por quilômetro.
- Milhas náuticas por hora (nós). 

Por exemplo, uma velocidade de 90 km/h corresponde a 25 m/s ou cerca de 55,92 mph.

![Unidades do Web](@site/static/img/web/web_units_len.png) ![Unidades do Web](@site/static/img/web/web_units_spe.png)


<!--
## Map style {#map-style}

In this section of the menu, you can change the map style. You can read more about how to do this in the article [Vector Maps (Map Styles)](../map/vector-maps.md) for the OsmAnd app. The settings in the web version are no different.  
**Some examples:**

- Nautical map style

![OsmAnd Web Map Style](@site/static/img/web/web_map_style_nautical.png)

- Topo map style

![OsmAnd Web Favorites add](@site/static/img/web/web_map_style_topo.png)
-->


## Esquemas de URL {#url-schemes}

Para facilitar o uso do serviço web (e aplicativo) OsmAnd, você pode aproveitar os links diretos. São URLs especiais que permitem transferir dados de localização e incluir detalhes sobre pinos, trilhas, clima e muito mais.

Esses URLs podem ser copiados e compartilhados usando qualquer meio suportado pelo seu dispositivo e são compatíveis com as versões Android e iOS do OsmAnd.

1. **URL com um pino no mapa:**

  https://osmand.net/map/?pin=52.491143,7.116394#9/52.3924/6.3116

  ![OsmAnd Web, URL com pino](@site/static/img/plan-route/web_url_pin.png)

  O mapa abre centralizado no pino. O nível de zoom é tirado da parte do URL após `#`. Se o URL não tiver essa parte, o mapa abre no nível de zoom 9. Isso também se aplica a links criados com o botão *Compartilhar* no [Menu de Contexto de POI](../web/web-search.md#poi-actions).

2. **URL sem um pino no mapa:**

  https://osmand.net/map/#9/52.3924/6.3116

  ![OsmAnd Web, URL sem pino](@site/static/img/plan-route/web_url_without.png)

3. **URL com navegação:** `osmand.net/map/navigate`

  https://osmand.net/map/navigate/?start=52.236210,5.119629&finish=52.412472,4.855957&type=osmand&profile=car&pin=52.491143,7.116394#9/52.3873/5.2570

  ![OsmAnd Web, URL com navegação](@site/static/img/plan-route/web_url_track.png)

Dependendo dos parâmetros especificados, as strings de URL podem conter:

- **latitude**: valor da latitude como um número.  
- **longitude**: valor da longitude como um número.  
- **start-finish**: coordenadas para navegação.  
- **profile**: perfil de navegação (por exemplo, carro, bicicleta).  
- **zoom**: nível de zoom.

4. **Clima**&nbsp; – &nbsp;`osmand.net/map/weather`

***Por exemplo***, você pode acessar diretamente a página do clima com coordenadas especificadas:  
    [`https://osmand.net/map/weather/#9/52.2394/21.0362`](https://osmand.net/map/weather/#9/52.2394/21.0362)

5. **Conta**&nbsp; – &nbsp;`osmand.net/map/account`

6. **Configurar Mapa**&nbsp; – &nbsp;`osmand.net/map/configure/`

7. **Trilhas**&nbsp; – &nbsp;`osmand.net/map/mydata/tracks`

8. **Favoritos**&nbsp; – &nbsp;`osmand.net/map/mydata/favorites`

9. **Configurações**&nbsp; – &nbsp;`osmand.net/map/settings`

10. **Planejar uma Rota**&nbsp; - &nbsp;`osmand.net/map/plan`

11. Link direto para a página [**Explorar**](https://osmand.net/docs/user/web/web-search#explore) atual&nbsp; - &nbsp;`osmand.net/map/search`

12. **Detalhes do POI**&nbsp; – &nbsp;`osmand.net/map/poi/`

13. **Objeto do mapa sem dados de POI** (por exemplo, um edifício)&nbsp; – &nbsp;`osmand.net/map/obj/`


## Artigos Relacionados {#related-articles}

- [Menu de Contexto do Mapa](../map/map-context-menu.md)
- [Conta OsmAnd](./web-cloud.md)
- [Trilhas](./web-tracks.md)
- [Favoritos](./web-favorites.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)