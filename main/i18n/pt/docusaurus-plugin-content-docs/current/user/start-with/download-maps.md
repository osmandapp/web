---
source-hash: 560896a055e4a174d8a5e70c8e45a29ab6c2fad5c3a5fc094fb0b235b624583e
sidebar_position: 2
title: Baixar Mapas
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

Carregar mapas para o aplicativo OsmAnd é um passo fundamental para garantir o bom funcionamento e a utilização da navegação offline. Sem mapas offline, o aplicativo não consegue funcionar plenamente. O download de mapas dá a você acesso a mapas de diferentes regiões, permitindo que você navegue sem conexão com a Internet.

Você tem duas formas *principais* de baixar mapas: **1)** começar a partir da [tela de configuração inicial](#initial-setup-screen) ou [ver a lista de regiões no *Menu Principal*](#maps-and-resources), ou **2)** [selecionar a região necessária diretamente no mapa](#select-on-the-map). Isso dá a você a flexibilidade de selecionar as regiões que deseja e garante que os mapas se adequarão aos seus planos.

Embora o OsmAnd suporte tanto [Vetorial](../map/vector-maps.md) como [Raster](../map/raster-maps.md), é recomendado começar a trabalhar com mapas vetoriais offline. Este tipo de mapa (leia mais sobre [tipos de Mapa OsmAnd](../personal/maps-resources.md#map-types) aqui) garante o funcionamento confiável de todas as funções chave do aplicativo, incluindo [Pesquisa](../search/index.md), [Navegação](../navigation/index.md) e [Menu de Contexto](../map/map-context-menu.md). Isso é especialmente importante se as suas viagens incluírem deslocamentos para locais remotos ou locais com acesso limitado à internet.


## Tela de Configuração Inicial {#initial-setup-screen}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Baixar mapa Android](@site/static/img/steps/start_screen_first_screen_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Baixar mapa iOS](@site/static/img/steps/start_screen_first_screen_ios.png)

</TabItem>

</Tabs>

Ao iniciar o aplicativo pela primeira vez, pede-se que você baixe um mapa adaptado à sua localização atual, determinada pela sua conexão com a Internet. Este passo é opcional, permitindo que você ignore o download e prosseguir diretamente para a interface de mapas locais da sua região.

Se você estiver utilizando uma VPN, o OsmAnd pode sugerir um mapa com base na localização virtual da VPN. Nesses casos, você pode selecionar manualmente um mapa que se alinhe melhor com a sua região geográfica real.


### Menu de três pontos {#three-dot-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Baixar mapa Android](@site/static/img/steps/start_screen_first_screen_location_andr.png) ![Baixar mapa iOS](@site/static/img/steps/start_screen_first_screen_other_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Baixar mapa Android](@site/static/img/steps/start_screen_first_screen_location_ios.png) ![Baixar mapa iOS](@site/static/img/steps/start_screen_first_screen_other_ios.png)

</TabItem>

</Tabs>

**Menu de localização:**

- *Selecionar uma região diferente.* Abre o menu [Baixar Mapas](#maps-and-resources).
- *Permitir-nos determinar a sua localização.* [Pede permissão](../start-with/first-steps.md#permission-to-access-the-location) para acessar a localização e encontrar o mapa necessário utilizando esses dados.

**Outro menu:**

- *Restaurar do OsmAnd Cloud.* Abre a tela principal do [OsmAnd Cloud](../personal/osmand-cloud.md) ou a tela de login. Isso é útil se você reinstalou o aplicativo ou quer restaurar a experiência de usuário anterior sem voltar a selecionar regiões e configurações.
- *Restaurar de arquivo.* Abre o gerenciador de arquivos do dispositivo para selecionar e importar um arquivo `.osf`.


## Mapas e Recursos {#maps-and-resources}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Ir para: *<Translate android="true" ids="shared_string_menu,maps_and_resources,downloads"/>*

![Menu de download de mapas geral Android](@site/static/img/personal/maps/download_menu_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Ir para: *<Translate ios="true" ids="shared_string_menu,res_mapsres"/>*

![Menu de download de mapas geral iOS](@site/static/img/personal/maps/download_menu_ios.png)

</TabItem>

</Tabs>

A tela [Mapas e Recursos](../personal/maps-resources.md) dá acesso às seguintes seções:

- [Downloads](../personal/maps-resources.md#downloads-menu). Oferece uma seleção abrangente de [tipos de mapa OsmAnd](../personal/maps-resources.md#map-types).
- [Local](../personal/maps-resources.md#local-menu). Exibe todos os dados do mapa atualmente armazenados no seu dispositivo, incluindo recursos personalizados e importados.
- [Atualizações](../personal/maps-resources.md#updates-menu). Permite que você atualize os mapas mensalmente para manter os seus dados atualizados.

### Baixar Mapas {#downloading-maps}

Para baixar um tipo de mapa específico para um país ou região:

- Navegue para a pasta da região necessária, como África, Europa ou outro continente.
- Selecione o seu país ou região preferido na lista.
- Na tela seguinte, reveja e escolha entre os tipos de mapa disponíveis para essa área.

Você pode encontrar informações sobre outros tipos de mapas na seção [Downloads](../personal/maps-resources.md#downloads-menu) do artigo **Mapas**.

## Opções do Mapa Mundial {#world-map-options}

O OsmAnd inclui duas opções de mapa mundial:

1. **Mini Mapa Mundial** (pré-instalado). Um mapa leve que permite a navegação básica e fornece uma visão geral do mundo.
2. **Mapa Mundial Detalhado** (disponível para baixar). Um mapa global com as principais cidades, estradas, rios e outras características geográficas.

***Notas importantes:***

- O **Mapa Mundial Detalhado não substitui mapas de países ou regiões individuais.** É útil para uma visão geral, mas não contém o mesmo nível de detalhe que os mapas regionais.
- Se precisar de navegação detalhada, **baixe mapas de países ou regiões específicos manualmente** através de *Menu → Mapas e Recursos → Baixar Mapas.*
- Usuários com **OsmAnd Pro ou Maps+** podem baixar um **número ilimitado de mapas**, mas ainda assim devem baixar cada região separadamente.
- **Não existe uma única opção para baixar todos os mapas mundiais de uma só vez.**


## Selecionar no Mapa {#select-on-the-map}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Um toque curto no mapa mundial permite baixar o mapa da região](@site/static/img/map/download_region_map_via_worldmap.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Um toque curto no mapa mundial permite baixar o mapa da região](@site/static/img/settings/download_region_map_via_worldmap_ios.png)

</TabItem>

</Tabs>

Uma forma de baixar um mapa é fazer zoom out no mapa mundial e tocar brevemente para selecionar uma região para baixar. Esta área será destacada em amarelo, e um painel aparecerá na parte inferior com o nome da região e uma sugestão para baixá-la ou selecionar outros mapas.

:::tip Cor do mapa
Na tela pequena, o mapa selecionado para download será destacado em amarelo, os mapas que já foram baixados serão destacados em verde, e os mapas desativados serão destacados em laranja. Os mapas **desativados** são ignorados para acelerar o programa caso tenha muitos mapas carregados.
:::

## Pesquisar {#search}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Função de pesquisa para baixar mapa Android](@site/static/img/settings/search_download_map_3_andr.webp) ![Função de pesquisa para baixar mapa Android](@site/static/img/settings/search_download_map_4_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

![Função de pesquisa para baixar mapa iOS](@site/static/img/settings/search_download_map_1_ios.png) ![Função de pesquisa para baixar mapa iOS](@site/static/img/settings/search_download_map_2_ios.png)

</TabItem>

</Tabs>

A pesquisa facilita a localização de um mapa ou região específica, proporcionando uma forma conveniente e rápida de baixar os dados de que você precisa. Você pode encontrar e baixar o mapa utilizando a [função de pesquisa](../search/index.md).

- Inicie uma pesquisa introduzindo o nome de um país, região ou cidade no campo de pesquisa. Em seguida, selecione o mapa necessário na lista que aparece.
- Os resultados são divididos em *<Translate android="true" ids="regions"/>* e *<Translate android="true" ids="shared_string_maps"/>*. A segunda linha de um resultado mostra o país a que ele pertence.
- Quando você pesquisa uma cidade, os resultados mostram o mapa que a abrange. Por exemplo, `Amsterdam` encontra o mapa *North Holland*. O nome da cidade é exibido acima do nome do mapa.
- Os mapas disponíveis para download são exibidos em cinza com um ícone de download, os mapas baixados têm uma cor verde e um botão de menu.
- Toque em uma região para abrir a lista de seus mapas.
- Selecione [tipos de mapa](../personal/maps-resources.md#map-types): *Mapa padrão, Mapa apenas de estradas, Curvas de nível, Wikipedia*.