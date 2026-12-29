---
source-hash: d87b1741585c35fa39f8bc1e8d1cc99637b5755bd9068e0f5c28a2f2409f8270
sidebar_position: 1
title: Pesquisar Tudo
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

## Visão geral {#overview}

A **Pesquisa** é uma ferramenta útil para encontrar rapidamente locais. Você pode usar a Pesquisa para encontrar um local por endereço, coordenadas, pontos de interesse (POI) ou pesquisas anteriores. A [Pesquisa de Endereço](#search-address) permite que você insira o endereço para obter um local exato. A pesquisa de [Coordenadas](#search-coordinates) funciona com coordenadas geográficas, como latitude e longitude. Com a pesquisa de [POI](#search-poi), você pode pesquisar locais próximos em categorias específicas, como cafés, hotéis ou postos de gasolina. A aba [Explorar](#search-explore) destaca lugares populares próximos e fornece acesso rápido a locais visitados recentemente. O recurso de pesquisa facilita o planejamento de viagens, a navegação em terrenos desconhecidos e a localização de POIs próximos.


## Como usar {#how-to-use}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Lista de POIs de pesquisa Android](@site/static/img/search/search_online_2_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Lista de POIs de pesquisa iOS](@site/static/img/search/poi_list_1_ios.webp)  

</TabItem>

</Tabs>

Você precisa seguir um dos passos para iniciar sua pesquisa:

- Toque no [botão Pesquisar](../widgets/map-buttons.md#search) na tela do aplicativo de mapa e insira sua consulta.

- Vá para o *Menu principal → Pesquisar → insira sua consulta de pesquisa*.

- Ao se preparar para iniciar uma rota, toque em [*Navegação → Definir destino → Campo de pesquisa*](../navigation/setup/route-navigation.md#set-target-point) *→ consulta de pesquisa*.  


Informações importantes:

- ***Mapas vetoriais offline baixados são necessários para pesquisar com o OsmAnd***.

- Inicialmente, **a pesquisa é baseada nos dados localizados no mapa na área visível da tela do dispositivo**, mas se nada for encontrado lá, o OsmAnd oferece para aumentar o raio de pesquisa.  

### Consultas básicas {#basic-queries}

***Lista de consultas*:**

- Coordenadas em todos os formatos disponíveis.
- Endereço:
    - Rua, Número da Casa;
    - Cidade, Rua;
    - Cruzamentos de Ruas;
    - Cidade;
    - Dados do Tiger;
    - Código Postal, Número da Casa;
    - Código Postal, Rua, Número da Casa.
- Pesquisar POI por nome e por categoria com filtros adicionais.
- Pesquisar rotas OSM por nome e por categoria com filtros adicionais.
- Pesquisar pelos picos e vulcões mais proeminentes.
- Pesquisar por artigos do Guia de viagem (requer o download do arquivo correspondente dos guias de viagem).
- Pesquisar por Favoritos e Pontos de Referência.
- Pesquisar ícones por nomes de subcategorias de POI.
- Pesquisar por trilhas.
- Pesquisar por estabelecimentos comerciais e nomes de marcas.
- Pesquisa online (Nominatim).
- Pesquisa de URL (Google e OsmAnd). O OsmAnd pode reconhecer muitos links compartilhados do Google Maps, incluindo links curtos de `maps.app.goo.gl`.
- Histórico de Pesquisa.

<!--
***Formatos suportados*:**  

***Tags*** podem ser usadas como uma consulta de pesquisa. Elas consistem em ***uma chave e um valor***, por exemplo:
*addr:street=StreetName*.  
Para evitar confusão, às vezes a chave ou o valor são cercados por aspas: **key="value" or "key"="value"**. As aspas e o sinal de igual não fazem parte do conteúdo da tag.
-->

### Classificando os resultados da pesquisa {#sorting-search-results}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Lista de POIs de pesquisa Android](@site/static/img/search/search_sort_by.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Lista de POIs de pesquisa iOS](@site/static/img/search/search_sort_by_ios.webp)

</TabItem>

</Tabs>

O OsmAnd classifica automaticamente os resultados da pesquisa por vários critérios:

1. **Consultas correspondentes** — Resultados que contêm correspondências exatas ou parciais com as palavras que você digitou são exibidos mais acima.

2. **Relevância** — Objetos cujos nomes correspondem de perto à consulta de pesquisa são geralmente exibidos mais acima nos resultados.

3. **Tipo de objeto** — Dependendo da consulta, os resultados podem incluir diferentes tipos de objetos, como cidades, ruas, endereços ou POIs.

4. **Distância** — Quando os resultados têm critérios de correspondência semelhantes e tipos de objeto, os resultados mais próximos da localização atual do usuário são mostrados primeiro.

5. **Importância** — Marcos bem conhecidos ou locais frequentemente referenciados podem aparecer mais acima nos resultados quando correspondem de perto à consulta de pesquisa.

Você também pode alterar manualmente a ordem de classificação dos resultados da pesquisa usando o chip de classificação no topo da lista de resultados da pesquisa. O chip mostra a opção selecionada. Toque nele e escolha uma das seguintes opções no menu *Classificar por*:
- **Relevância** — Classifica os resultados da pesquisa por relevância à consulta de pesquisa.
- **Mais próximo** — Classifica os resultados da pesquisa por distância, mostrando primeiro os resultados mais próximos.


### Pesquisa de texto completo {#full-text-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Pesquisa de favoritos Android](@site/static/img/search/favorite_search_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Pesquisa de favoritos iOS](@site/static/img/search/favorite_search_ios.webp)  

</TabItem>

</Tabs>

Você pode encontrar o local desejado no mapa a partir da lista de pontos que aparecem ao digitar uma consulta.

1. Comece a digitar o nome ou endereço na barra de pesquisa.

2. Enquanto você digita, a lista exibe os resultados que correspondem à sua consulta. Os resultados são classificados conforme descrito na seção [Classificando os resultados da pesquisa](#sorting-search-results).

3. Ao pesquisar por nome, o OsmAnd exibe chips de tipo de POI com base nos tipos representados nos resultados da pesquisa. Toque em um chip para filtrar os resultados pelo tipo de POI selecionado. Você pode selecionar vários tipos de POI. Uma vez selecionado, um chip move-se para a primeira posição na lista. Toque novamente em um chip selecionado para desmarcá-lo e retornar aos resultados completos da pesquisa.

4. Se você inserir um [nome de marca](../search/search-poi.md#how-to-use), a lista começará com os resultados por esse nome, classificados pela distância mais próxima.

5. Os resultados da pesquisa também podem incluir um [artigo do Guia de viagem](../plan-route/travel-guides.md#travel-article). Tocar nele abre o artigo diretamente, em vez de mostrar uma localização no mapa.

Se nada for encontrado, os resultados da pesquisa mostram a mensagem *Nenhum resultado para* com a sua consulta e o raio de pesquisa. Toque em *Aumentar raio* para pesquisar em uma área maior. Se houver filtros aplicados a uma categoria de POI, toque em *Limpar filtros* para redefini-los.

:::note Limitações dos dados TIGER na pesquisa de endereços
O OsmAnd integrou os [**dados TIGER**](../../technical/algorithms/trace-address-search-issues.md#us-address-search-and-tiger-data) nos mapas dos EUA para fornecer informações sobre endereços dos EUA. O conjunto de dados TIGER é **baseado em intervalos** e não contém números de casas precisos, portanto, alguns endereços podem estar ausentes ou imprecisos.
:::

### Pesquisa Espacial {#spatial-search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Pesquisa Espacial Android](@site/static/img/search/spatial_search.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Pesquisa Espacial iOS](@site/static/img/search/spatial_search_ios.webp)

</TabItem>

</Tabs>

A Pesquisa Espacial é um mecanismo de pesquisa que leva em conta onde os objetos estão localizados uns em relação aos outros, e não apenas o quanto seus nomes correspondem à sua consulta. Ela ajuda o OsmAnd a interpretar corretamente consultas que combinam várias partes, como o nome de um lugar e uma categoria de POI.

A Pesquisa Espacial está ativada por padrão e é usada para consultas de POI e de endereço. Para usar o mecanismo de pesquisa padrão, vá para as configurações do [plugin OsmAnd Development](../plugins/development.md#internal-algorithms) e desative *<Translate android="true" ids="use_spatial_search"/>*. No iOS, essa opção fica na seção *<Translate ios="true" ids="shared_string_search"/>*.

**Nota:** A Pesquisa Espacial funciona com mapas da edição de julho de 2026 ou mais recentes. Se você tiver mapas mais antigos depois de atualizar o OsmAnd de uma versão anterior à 5.5, a mensagem *<Translate android="true" ids="outdated_maps_warning_title"/>* é exibida uma vez. Toque em *<Translate android="true" ids="shared_string_update"/>* para abrir a lista de atualizações de mapas. Se um mapa de uma edição mais antiga estiver baixado a até 100 km do local de pesquisa, o mecanismo de pesquisa padrão é usado, e uma linha no topo dos resultados da pesquisa sugere atualizar seus mapas. Toque nela para abrir *<Translate android="true" ids="maps_and_resources,download_tab_updates"/>*. Após a atualização, a Pesquisa Espacial é usada a partir da sua próxima consulta.

Com a Pesquisa Espacial, você pode:
- Pesquisar um POI em um lugar específico. Insira uma categoria e o nome de um lugar em uma única consulta, por exemplo, Hotel Berlim. O nome do lugar é usado como área de pesquisa, e a categoria é pesquisada dentro dela.
- Pesquisar lugares que correspondam a duas condições. Insira duas categorias ou uma categoria e uma propriedade, por exemplo, Combustível Diesel ou Café Vegano, para encontrar lugares que correspondam a ambas. Uma consulta como Combustível McDonald's encontra postos de combustível localizados perto de um McDonald's. A ordem das palavras importa. A primeira palavra define o que você procura, e a segunda define perto do que deve estar. Por exemplo, McDonald’s Combustível encontra restaurantes McDonald’s localizados perto de postos de combustível.
- Pesquisar ao redor de um lugar encontrado. Insira uma categoria e o nome de um lugar, por exemplo, *Hotel Berlim*, e depois toque em *Hotel perto de Berlim* no topo dos resultados da pesquisa. O nome desse lugar é adicionado ao chip [Pesquisar ao redor](#search-around).
- Usar diferentes formatos de nomes de ruas e nomes de categorias traduzidos em suas consultas. As categorias são encontradas pelos seus nomes no idioma do aplicativo, em inglês, no [idioma do mapa](../map/vector-maps.md#map-language) e no idioma principal da região onde você pesquisa. Por exemplo, com o aplicativo em ucraniano, `schule` em Leipzig encontra a categoria Escola.
- Encontrar uma categoria por outras palavras que as pessoas costumam usar para ela. Por exemplo, `RV park` encontra Área de camping para caravanas.
- Obter resultados mais rápidos ao pesquisar por categorias de POI populares, como farmácia, estacionamento ou restaurante.
- Ver os resultados de endereço em duas linhas. A primeira linha mostra o número da casa e a rua, e a segunda mostra a cidade. Toque em uma rua nos resultados para ver a lista de seus edifícios.
- Encontrar áreas, como limites administrativos. Elas aparecem nos resultados com o tipo *<Translate android="true" ids="city_type_boundary"/>*.
- Ver artigos da Wikipédia e endereços com o mesmo nome como resultados separados.
- Encontrar lugares por uma propriedade que vários tipos de POI compartilham, como uma especialidade médica. Por exemplo, a linha `Paediatrics` lista os tipos que têm essa especialidade (*Hospital, Médicos…*). Toque nela para ver todos os lugares com essa especialidade, incluindo médicos, clínicas e hospitais.
- Encontrar lojas que oferecem serviços postais. Insira `Post partner` para vê-las nos resultados. A categoria `Post office` mostra apenas agências dos correios.
- Obter uma consulta corrigida quando uma palavra tem um erro de digitação. Se uma palavra de quatro ou mais letras tiver uma letra faltando, sobrando, errada ou trocada, uma linha com a consulta corrigida e um ícone de pesquisa laranja aparece nos resultados. Toque nela para pesquisar a consulta corrigida. Por exemplo, `dersden` sugere `dresden`.

Enquanto você digita uma palavra, os resultados da pesquisa mostram categorias de POI correspondentes como linhas e lugares com nomes correspondentes. Os lugares de uma categoria aparecem nos resultados depois que você digita uma palavra do nome da categoria por completo. Por exemplo, `ca` mostra linhas de categorias e nomes correspondentes, e `cafe` lista cafés.

Se o lugar que você procura estiver longe do local de pesquisa, toque em *<Translate android="true" ids="show_more"/>* até que todos os resultados sejam exibidos e, em seguida, toque em *<Translate android="true" ids="increase_search_radius"/>* abaixo da lista. Você pode aumentar o raio duas vezes, até 700 km. Depois disso, o botão não é mais exibido.

**Nota:** Se uma palavra curta corresponder a um número muito grande de objetos nos seus mapas baixados, ela será correspondida apenas como palavra inteira. Digite mais letras para ver resultados que começam com ela.

### Pesquisar ao redor {#search-around}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Pesquisar ao redor](@site/static/img/search/search_around_berlin.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Pesquisa de favoritos iOS](@site/static/img/search/search_around_ios.webp)  

</TabItem>

</Tabs>

Quando o centro do mapa está a mais de 50 m da sua localização e o mapa não segue a sua posição, a pesquisa é feita ao redor do centro do mapa, e o campo de pesquisa mostra *Pesquisar a N km de distância*. Um chip com a área de pesquisa aparece ao lado do chip de classificação. No Android, ele aparece quando o centro do mapa está a mais de 70 km da sua localização. No iOS, ele aparece sempre que a pesquisa é feita ao redor do centro do mapa. O chip mostra a opção selecionada. Toque nele e escolha uma das seguintes opções:
- **Centro do mapa** — Pesquisa ao redor do centro atual do mapa. Esta opção é selecionada por padrão. No iOS, a opção mostra a distância do centro do mapa até a sua localização.
- **Minha localização** (*Android*) / **Perto de mim** (*iOS*) — Pesquisa ao redor da sua localização atual.
- **Nome do lugar** — Pesquisa ao redor de um lugar que você encontrou com a [Pesquisa Espacial](#spatial-search). Por exemplo, insira *Hotel Berlim*, depois toque em *Hotel perto de Berlim* no topo dos resultados da pesquisa. *Berlim* aparece no chip, e os hotéis ao redor de Berlim são exibidos. Esta opção não está disponível quando o mecanismo de pesquisa padrão é usado. 

### Pesquisar no mapa {#search-on-the-map}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![POI de pesquisa Android](@site/static/img/search/poi_overlay_android_new.png) ![POI de pesquisa Android](@site/static/img/search/poi_overlay_android_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

![POI de pesquisa iOS](@site/static/img/search/poi_overlay_ios_new.png) ![POI de pesquisa iOS](@site/static/img/search/poi_overlay_ios_new.webp)

</TabItem>

</Tabs>

O OsmAnd permite que você pesquise pontos exibidos em um mapa na tela do seu dispositivo. Para fazer isso:

- Use [uma das maneiras](#how-to-use) de acessar a ferramenta de Pesquisa. No iOS, a Pesquisa abre como um painel lateral, e você pode mover e ampliar o mapa enquanto ele está aberto.
- Comece a digitar o nome ou endereço na caixa de pesquisa.
- O botão *Exibir no mapa* aparece quando os resultados incluem pelo menos uma rua, um POI ou outro objeto do mapa. É um Botão de Ação Flutuante (FAB) na parte inferior da tela de resultados da pesquisa. Se os resultados contiverem apenas categorias, coordenadas, Favoritos ou sugestões de pesquisa, o botão fica oculto.
- Toque neste botão para ir para o mapa. Os lugares encontrados são exibidos no mapa. Toque em um lugar para abrir seu [menu de contexto](../map/map-context-menu.md).
- Você pode continuar digitando sua consulta na parte superior da tela.
- Para ver os lugares encontrados em uma lista, toque no botão *Lista* na barra de ferramentas de pesquisa. A lista abre em um painel sobre o mapa.
- No iOS, toque no ícone *<Translate ios="true" ids="poi_filter_keep_on_map"/>* na barra de ferramentas de pesquisa para manter a categoria encontrada no mapa como uma [sobreposição de POI](../map/point-layers-on-map.md#points-of-interest-pois) depois de fechar a pesquisa. O ícone aparece para categorias de POI e filtros personalizados salvos que ainda não estão na sobreposição.

Quando você volta do mapa, a tela de pesquisa anterior é aberta novamente.


### Pesquisar nas proximidades {#search-nearby}

![Pesquisar Android](@site/static/img/search/search_all_near_location_andr_new.png)

Você pode usar a pesquisa nas proximidades de um local específico. Para fazer isso, selecione o ponto desejado [na lista no menu de pesquisa](#full-text-search) ou selecione-o diretamente no mapa. No [menu de contexto do mapa](../map/map-context-menu.md#actions), selecione *Ações → Pesquisar nas proximidades*.


## Pesquisar endereço {#search-address}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Pesquisar Android](@site/static/img/search/search_address_2_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Pesquisar iOS](@site/static/img/search/street_search_ios_2.webp)  

</TabItem>

</Tabs>

A **Pesquisa de Endereço** usa dados do OpenStreetMap. Este tipo de pesquisa permite que você encontre a localização e a direção para um endereço específico a partir de uma lista já classificada. Leia mais no artigo [Pesquisar Endereço](./search-address.md).


## Explorar na Pesquisa {#search-explore}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Pesquisa Explorar](@site/static/img/search/explore_search_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Pesquisa de histórico](@site/static/img/search/history_search_ios.webp)

</TabItem>

</Tabs>

A aba **Explorar** na ferramenta de Pesquisa ajuda você a descobrir rapidamente locais perto da sua localização atual e acessar o seu histórico. Para mais informações, consulte o artigo [Explorar na Pesquisa](./search-history.md).


## Pesquisar POI {#search-poi}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Pesquisar POI Android](@site/static/img/search/search_poi_categoties_andr_new.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Pesquisar POI iOS](@site/static/img/search/poi_list_1_ios.webp)

</TabItem>

</Tabs>

A **Pesquisa de POI** é uma lista, classificada por categoria, com a qual você pode facilmente encontrar lugares e serviços perto de sua localização atual ou de uma área selecionada no mapa.

- A [pesquisa de POI personalizada](./search-poi.md#customize-poi-search) permite combinar diferentes categorias de POI para simplificar e personalizar sua pesquisa.  
Por exemplo, se você precisar encontrar vários tipos de serviços em uma determinada área ou em uma determinada seção de uma rota.

- O OsmAnd oferece uma [pesquisa online](./search-poi.md#online-search) que funciona em tempo real, dando a você acesso rápido aos resultados da pesquisa.  
É conveniente usar quando os mapas da região não estão disponíveis, mas é necessária uma conexão constante e estável com a Internet.

- Leia o artigo [Pesquisar POI](./search-poi.md) para obter mais informações.


## Pesquisar coordenadas {#search-coordinates}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Pesquisar coordenadas Android](@site/static/img/search/coordinates_search_android.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Pesquisar coordenadas iOS](@site/static/img/search/coordinates_search_ios.png)

</TabItem>

</Tabs>

A pesquisa de coordenadas fornece uma localização precisa. Você pode inserir coordenadas precisas obtidas, por exemplo, de outras fontes, como um mapa, dispositivo GPS ou serviços online, o que é particularmente útil quando se trata de lugares que não têm um endereço exato. Para obter mais informações, consulte o artigo [Pesquisar Coordenadas](./search-coordinates.md).


## Artigos relacionados {#related-articles}

- [Pesquisar Endereço](./search-address.md)
- [Explorar na Pesquisa](./search-history.md)
- [Pesquisar POI](./search-poi.md)
- [Pesquisar Coordenadas](./search-coordinates.md)
- [Lugares Populares](../map/popular_places.md)