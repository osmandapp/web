---
source-hash: 36e97b90c3769611facb2ea509fb7332fc9cfadf389290599e8b1eb4dd90b35a
sidebar_position: 7
title: Mapas Raster (Online / Offline)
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

## Visão geral {#overview}

Os mapas raster são adições significativas e úteis aos mapas vetoriais do OsmAnd. Eles permitem combinar várias fontes de mapa com mapas vetoriais. Por exemplo, informações sobre colinas e encostas são exibidas como uma camada raster. Você pode exibir uma sobreposição de trilhas de caminhada, mapas de chuva, dados de tráfego em tempo real e uma sobreposição de imagens de satélite em um mapa vetorial base translúcido. Você também pode alternar os mapas padrão para blocos raster na web.

Os mapas raster no OsmAnd são tipicamente entregues como um conjunto de pequenas imagens (blocos) organizadas em uma grade. Ao contrário dos mapas vetoriais, que armazenam objetos como estradas, pontos e polígonos como dados, os blocos raster são imagens pré-renderizadas e podem parecer pixelizados em altos níveis de zoom porque cada pixel tem um valor fixo.

**Vantagens:**
- Como os mapas raster são pré-renderizados, eles carregam mais rapidamente, eliminando a necessidade de o dispositivo processar e renderizar dados em tempo real.
- Os mapas raster podem ser carregados dinamicamente durante a navegação.
- Você pode criar um cache offline e baixar apenas os blocos ausentes conforme necessário.
- Você pode usar um número ilimitado de fontes web externas para mapas raster, tornando-o flexível para diferentes tipos de mapas, como visualizações de satélite ou mapas especializados.
- Dados raster, como informações de tráfego, podem ser atualizados regularmente após a expiração (por exemplo, a cada 20-30 minutos, dependendo da configuração).

**Desvantagens:**
- Os mapas raster ocupam significativamente mais espaço do que os mapas vetoriais. Por exemplo, um mapa de cidade pode ter 15 MB como mapa vetorial, mas aumentar para 50 MB no nível de zoom 15, 200 MB no nível de zoom 16 e até 800 MB no nível de zoom 17.
- Você não pode tocar em locais ou objetos específicos em mapas raster para obter mais informações.
- Os mapas raster não podem ser estilizados ou modificados para excluir objetos específicos.
- O zoom excessivo pode fazer com que a imagem pareça pixelizada, especialmente se blocos de alta resolução não estiverem disponíveis.
- Não é possível girar o mapa sem girar o texto, o que pode dificultar a leitura dos rótulos.


## Casos de uso {#use-cases}

Os mapas raster têm uma ampla gama de usos. Aqui estão alguns dos mais populares:

- Imagens de satélite como base.
- Informações de tráfego em tempo real.
- Previsão de chuva como sobreposição.
- Mapas topográficos com o sombreamento de colinas e encostas.
- Rotas ativas de ciclismo e corrida como sobreposição.
- Informações de embarcações em tempo real.
- Blocos OpenStreetMap online para edição OSM.

![Visão geral de mapas online](@site/static/img/plugins/online-maps/online-maps-overview.png)

:::tip
Você também pode alterar [a fonte principal](#main) dos mapas de mapas vetoriais para blocos online.
:::


## Primeiros passos {#getting-started}

**Ativar plugin**.

- **iOS**. Para *iOS*, este recurso funciona por padrão.
- **Android**. Para *Android*, para usar mapas raster no OsmAnd, você precisa ativar o [plugin de mapas online](../plugins/online-map.md). Siga estes passos: *<Translate android="true" ids="shared_string_menu,plugin_settings,shared_string_online_maps"/> → &#8942; → <Translate android="true" ids="shared_string_enable"/>*

**[Alterar parâmetros da camada](#layers)**. Para misturar as camadas do mapa raster, você pode ajustar a visibilidade da camada usando o controle deslizante da tela. Além disso, você pode modificar o estilo do mapa vetorial ocultando polígonos, tornando as camadas de base mais visíveis. Isso é especialmente útil ao visualizar imagens de satélite.


## Camadas {#layers}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Mostrar mapas](@site/static/img/plugins/online-maps/show-maps-andr_new.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Mostrar mapas](@site/static/img/plugins/online-maps/show-maps-ios_new.png)  

</TabItem>

</Tabs>

No OsmAnd, os mapas raster podem servir como uma fonte de mapa adicional ao lado dos mapas vetoriais padrão, que são otimizados para uso offline.  

Você tem a flexibilidade de adicionar uma ou duas camadas de blocos online para complementar seu mapa base. Isso permite que você visualize até três camadas de mapa simultaneamente em sua tela (mais Terreno). Pense nelas como um bolo: [**Base**](#underlay) (base raster abaixo), [**Principal**](#main) (vetorial ou raster central), [**Sobreposição**](#overlay) (raster acima), com [**Terreno**](#terrain) sombreando tudo. Por exemplo, você pode usar imagens de satélite como Base, o mapa vetorial offline do OsmAnd como camada Principal com visibilidade reduzida e um mapa de ciclovias como Sobreposição no topo.

>[Mapas vetoriais](./vector-maps.md) estão disponíveis **apenas** na camada [Principal](#main) (e são o padrão lá). Mapas raster podem ser usados em todas as três camadas: Principal, Base e Sobreposição.



Se você quiser alternar essas camadas mais rapidamente ([fonte do mapa principal](#main), [Sobreposição](#overlay), [Base](#underlay) e [Terreno](#terrain)), você pode adicionar uma [Ação Rápida (botão personalizado)](../widgets/quick-action.md) à tela do mapa e atribuir as ações de mapa correspondentes a ela.

Você também pode ajustar a visibilidade do mapa base para misturá-lo com suas camadas. Se necessário, você pode ativar um controle deslizante na tela principal para ajustes rápidos.

### Principal {#main}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Vá para: *<Translate android="true" ids="shared_string_menu,configure_map,layer_map,gpx_add_track"/>*  

![Mostrar mapas](@site/static/img/plugins/online-maps/map_source_1.png) ![Mostrar mapas](@site/static/img/plugins/online-maps/map_source_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Vá para: *<Translate ios="true" ids="shared_string_menu,configure_map,map_settings_type,shared_string_online_maps,map_settings_install_more"/>*  

![Mostrar mapas](@site/static/img/plugins/online-maps/map_type_new.png)

</TabItem>

</Tabs>

Por padrão, o mapa principal está definido para [Mapas vetoriais offline](./vector-maps.md) (mapas OsmAnd), otimizados para uso offline. Você pode escolher uma fonte de mapa diferente da lista (_Adicionar mais_(Android) ou _Instalar mais_ (iOS)) ou [adicionar](#add-new-online-source) a sua própria.

### Sobreposição {#overlay}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Vá para: *<Translate android="true" ids="shared_string_menu,configure_map,layer_overlay"/>*  

![Configurar base / sobreposição Android](@site/static/img/plugins/online-maps/overlay-andr.webp)  

</TabItem>

<TabItem value="ios" label="iOS">  

Vá para: *<Translate ios="true" ids="shared_string_menu,configure_map,map_settings_overunder,map_settings_over"/>*  

![Configurar base / sobreposição iOS](@site/static/img/plugins/online-maps/overlay-ios.webp)  

</TabItem>

</Tabs>

1. *Ligar/desligar* a camada de mapa de Sobreposição.
2. *<Translate android="true" ids="overlay_transparency"/>* (*Android*) / *<Translate ios="true" ids="visibility"/>* (*iOS*). Em 0%, o mapa de Sobreposição fica oculto; em 100%, fica totalmente visível.
3. *<Translate android="true" ids="show_transparency_seekbar"/>* (*Android*) / *<Translate ios="true" ids="map_settings_show_slider_map"/>* (*iOS*). Acesso rápido à configuração de visibilidade.
4. *Fonte do mapa de sobreposição* (*Android*) / *Camadas disponíveis* (*iOS*). Selecione um mapa de blocos online da lista para adicioná-lo diretamente como sua camada de Sobreposição.
5. *Mostrar símbolos do mapa* - como texto, sinais de trânsito e outros.  
6. *Adicionar fonte online* (*iOS*). [Adicionar nova fonte online](#add-new-online-source).
7. *Importar de documentos* (*iOS*).

### Base {#underlay}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Vá para: *<Translate android="true" ids="shared_string_menu,configure_map,layer_underlay"/>*  

![Configurar base / sobreposição Android](@site/static/img/plugins/online-maps/underlay-andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

Vá para: *<Translate ios="true" ids="shared_string_menu,configure_map,map_settings_overunder,map_settings_under"/>*

![Configurar base / sobreposição iOS](@site/static/img/plugins/online-maps/underlay-ios.webp)  

</TabItem>

</Tabs>

1. *Ligar/desligar* o mapa de Base.
2. *<Translate android="true" ids="map_transparency"/>*. Em 100%, o mapa base fica totalmente visível; em 0%, apenas o mapa de Base é exibido.
3. *<Translate android="true" ids="show_transparency_seekbar"/>* (*Android*) / *<Translate ios="true" ids="map_settings_show_slider_map"/>* (*iOS*). Acesso rápido à configuração de visibilidade.
4. *Fonte do mapa de base* (*Android*) / *Camadas disponíveis* (*iOS*). Selecione um mapa de blocos online da lista para adicioná-lo diretamente como sua camada de Base.
5. *Mostrar/Ocultar polígonos*.
6. *Adicionar fonte online* (*iOS*). [Adicionar nova fonte online](#add-new-online-source).
7. *Importar de documentos* (*iOS*).

### Terreno {#terrain}

![Camadas de terreno](@site/static/img/plugins/online-maps/terrain_two_layers.png)

No contexto de mapas raster, [Terreno](../plugins/topography.md#terrain) refere-se a uma camada de sombreamento de relevo que ajuda a visualizar a forma da paisagem em um mapa plano. Esta camada é baseada em dados de terreno raster e é exibida sobre o mapa base para melhorar a percepção de inclinações e formas do terreno.

O sombreamento de terreno é uma das camadas raster disponíveis no OsmAnd e representa uma visualização de relevo colorido derivada de dados de elevação. 

Para usar a camada de Terreno, você precisa:
1. Adquirir o plugin Topografia:
    - [Compras Android](../purchases/android.md)
    - [Compras iOS](../purchases/ios.md)
2. Ativar o [plugin Topografia](../plugins/topography.md):  
    *Menu → Plugins → ︙ → Ativar*
3. Selecione a região desejada e baixe Hillshades ou Slopes (para Maps+) ou Mapa de Terreno 3D (para Pro).
4. O processo de download pode levar algum tempo, dependendo do tamanho da região selecionada e da velocidade da sua conexão com a Internet.

A visualização de terreno pode ser combinada com outras camadas raster e com o mapa vetorial padrão.

Recursos de terreno mais avançados, incluindo relevo 3D (apenas Pro) e opções adicionais relacionadas ao terreno, são descritos no artigo [Topografia](../plugins/topography.md).


## Preparar/Copiar Mapas {#preparecopy-maps}

Existem várias maneiras de adicionar um novo mapa raster, copiá-lo de outro dispositivo, prepará-lo em um PC e pré-baixar blocos para serem usados offline. Por exemplo, você pode criar seu pacote de mapas em um PC usando software especial como [MOBAC, OsmAndMapCreator, etc](../../technical/map-creation/index.md). Normalmente, os mapas raster são distribuídos como arquivos com extensão `.sqlitedb`.

Aqui estão os principais métodos para adicionar uma nova fonte de mapa raster que ainda não está definida no OsmAnd:

- Abra o arquivo `.sqlitedb` pronto para uso com o OsmAnd.
- Importe o pacote com mapas online preparados de outro aplicativo OsmAnd como um **pacote** `.osf` especial via [funcionalidade de Importar / exportar](../personal/import-export.md).
- Crie uma nova fonte de mapa online no próprio dispositivo móvel.
- Prepare uma URL mágica com parâmetros de fonte de mapa online e abra-a com o OsmAnd.


### Adicionar Nova Fonte Online {#add-new-online-source}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Vá para: *<Translate android="true" ids="shared_string_menu,configure_map,layer_map,shared_string_add_manually"/>*

![Adicionar fonte online](@site/static/img/plugins/online-maps/add-online-source-2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Vá para: *<Translate ios="true" ids="shared_string_menu,configure_map,map_settings_overunder,add_online_source"/>*

![Adicionar fonte online](@site/static/img/plugins/online-maps/add-online-source-2_ios.png)

</TabItem>

</Tabs>

Para criar uma fonte de mapa raster, você precisa saber a **URL de um bloco**, que é uma URL específica que distribui blocos de mapa na Projeção de Mercator. Por exemplo, uma URL de bloco pode ser assim: `https://tile.osmand.net/hd/6/55/25.png`, onde `tile.osmand.net/hd/` é a URL base.

Aqui estão os principais parâmetros a serem configurados ao configurar uma nova fonte de mapa online:

| Parâmetro | Descrição |
|:------------|:---------------|
| *<Translate ios="true" ids="shared_string_name"/>* | Forneça um nome para a nova fonte de mapa online. |
| *<Translate ios="true" ids="edit_tilesource_url_to_load"/>* | Insira ou cole a URL para a fonte de bloco online. Certifique-se de que ela siga o formato de URL de bloco. A URL pode conter certos placeholders, que o OsmAnd substituirá automaticamente com base no bloco específico necessário. Os placeholders mais comumente usados são baseados na [convenção de nomes de blocos do mapa slippy do OpenStreetMap](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames): <ul><li>`{z}` ou `{0}`: Nível de zoom</li><li>`{x}` ou `{1}`: Índice X do bloco</li><li>`{y}` ou `{2}`: Índice Y do bloco</li></ul> Para exemplos de placeholders menos comumente usados, consulte as [fontes de mapas raster online predefinidas](https://github.com/osmandapp/web/blob/main/main/static/tile_sources.xml). |
| *<Translate ios="true" ids="shared_string_zoom_levels"/>* | Este parâmetro afeta como o mapa é exibido. <br/><ul><li>Como um *tipo de mapa*, o mapa será limitado aos níveis de zoom selecionados.</li><li>Como uma *sobreposição/base*, o mapa aparecerá nos níveis de zoom selecionados, com ampliação ou redução aplicada fora desses níveis.</li></ul> |
| *<Translate ios="true" ids="res_expire_time"/>* | Defina a duração (em minutos) após a qual os blocos em cache serão atualizados. Você pode deixar este campo em branco se não quiser que os blocos sejam recarregados automaticamente. <br/><ul><li>1 dia = 1440 minutos</li><li>1 semana = 10.080 minutos</li><li>30 dias = 43.200 minutos</li></ul> |
| *<Translate ios="true" ids="res_mercator"/>* | Escolha entre *projeção Pseudo-Mercator* e *projeção Mercator Elíptica*, dependendo da fonte. |
| *<Translate ios="true" ids="res_source_format"/> / <Translate android="true" ids="storage_format"/>* | Selecione como os blocos devem ser armazenados: em um *arquivo SQLiteDB* ou como *um arquivo de imagem por bloco*. |


### URL Mágica para Instalar Fonte de Mapa {#magic-url-to-install-map-source}

Mapas online podem ser adicionados com um link especial à lista de mapas Raster do OsmAnd. Clique neste link e escolha OsmAnd para abrir:

`https://osmand.net/add-tile-source?name=TEST&min_zoom=9&max_zoom=15&url_template=https://a.tile.opentopomap.org/{0}/{1}/{2}.png`

|Parâmetro do link|Exemplo|
|:--------|:---------------|
| [Parte constante]| `https://osmand.net/add-tile-source` |
|[Separadores]| ?   & |
|[Nome]|name=TEST|
|[URL]|url_template=https://a.tile.opentopomap.org/{0}/{1}/{2}.png|
|[Níveis de zoom]|min_zoom=9 / max_zoom=15|

Você encontrará um mapa online adicionado na lista do menu [Principal / Base / Sobreposição](#layers).


## Gerenciar Dados do Mapa {#manage-map-data}

Os mapas raster podem ocupar uma quantidade significativa de espaço em disco, então você pode precisar verificá-lo regularmente. Para grandes conjuntos de dados, é recomendado usar a *fonte raster SQLite* porque ela armazenará todos os blocos em 1 arquivo grande (banco de dados SQLite).

- [**Formato SQ Lite**](../../technical/osmand-file-formats/osmand-sqlite.md)
- [**Formato Metainfo**](../../technical/osmand-file-formats/osmand-metainfo.md)

Para alterar o formato do bloco, você pode escolher <Translate android="true" ids="storage_format"/> no menu de edição de mapas online:

- **Android**: *<Translate android="true" ids="shared_string_menu,maps_and_resources,download_tab_local,quick_action_map_source_title"/> → escolher mapas online →  
&#8942; → <Translate android="true" ids="shared_string_edit,storage_format,sqlite_db_file"/> / <Translate android="true" ids="one_image_per_tile"/>*
- **iOS**: *<Translate ios="true" ids="shared_string_menu,res_mapsres,download_tab_local,online_raster_maps"/> → i → <Translate ios="true" ids="shared_string_edit,res_source_format,sqlite_db_file"/> / <Translate ios="true" ids="one_image_per_tile"/>*


### Limpar Cache de Blocos {#clear-tile-cache}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Vá para: *<Translate android="true" ids="shared_string_menu,maps_and_resources,download_tab_local,quick_action_map_source_title"/> → escolher mapas online →  
&#8942; → <Translate android="true" ids="clear_tile_data"/>*

![Lista de fontes online](@site/static/img/plugins/online-maps/clear_cache_android.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Vá para: *<Translate ios="true" ids="shared_string_menu,res_mapsres,download_tab_local,online_raster_maps"/> → i → <Translate ios="true" ids="shared_string_clear_cache"/>*

![Lista de fontes online](@site/static/img/plugins/online-maps/clear_cache_ios.png)
</TabItem>

</Tabs>

Os blocos são armazenados em cache ao usar mapas raster online como camada Principal / Sobreposição / Base. Você pode ver o tamanho do seu arquivo SQ Lite sob o nome do seu mapa online na lista. Às vezes, a limpeza regular é necessária para acelerar a exibição dos blocos ou para atualizar os dados.  

### Baixar / Atualizar Blocos {#download--update-tiles}

Se você deseja acessar mapas raster offline, pode ser necessário pré-carregar os blocos. Isso pode ser feito em seu dispositivo móvel, mas esteja ciente de que alguns serviços podem bloquear downloads de pacotes grandes. Você também pode usar o mesmo recurso para atualizar blocos já baixados para áreas selecionadas, caso contrário, o OsmAnd continuará a exibir os blocos que já estão armazenados no cache.  

Para que os mapas atualizem automaticamente os blocos após um tempo, você pode definir um [Tempo de expiração](#add-new-online-source), então o OsmAnd recarregará os blocos assim que forem exibidos.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

<table class="images">
    <tr>
        <td><img src={require('@site/static/img/plugins/online-maps/download-online-maps-1.png').default} alt="mapas-raster"/></td>
        <td><img src={require('@site/static/img/plugins/online-maps/download-online-maps-2.png').default} alt="mapas-raster"/></td>
        <td><img src={require('@site/static/img/plugins/online-maps/download-online-maps-3.png').default} alt="mapas-raster"/></td>
        <td><img src={require('@site/static/img/plugins/online-maps/download-online-maps-4.png').default} alt="mapas-raster"/></td>
    </tr>
</table>  

</TabItem>

<TabItem value="ios" label="iOS">  

![Baixar blocos iOS](@site/static/img/plugins/online-maps/online-maps-download-tiles-ios.png)

</TabItem>

</Tabs>

- Para baixar ou atualizar blocos raster, você precisa selecionar a fonte do mapa online como a [fonte principal do mapa](#layers) (**Android / iOS**). Você também pode selecionar blocos online separadamente para o mapa de [Sobreposição](#overlay) ou para o de [Base](#underlay) (apenas para **Android**).

- Para a versão **Android** do aplicativo OsmAnd, você precisa selecionar uma área de acordo com o tamanho da tela do seu dispositivo e fazer um toque longo no mapa. Em seguida, selecione [*Ações*](../map/map-context-menu.md#update--download-online-maps) no menu de contexto do mapa e a opção *Baixar mapa* ou *Atualizar mapa*. Na tela Baixar Mapa, faça as alterações nas configurações necessárias e toque em Baixar.  

- Na versão **iOS** do aplicativo OsmAnd, você precisa tocar e segurar o mapa, depois selecionar [*Ações*](../map/map-context-menu.md#update--download-online-maps) e a opção *Baixar mapa* ou *Atualizar mapa* no menu de contexto do mapa. Na tela Baixar Mapa, você pode selecionar a área desejada e modificar as configurações necessárias. Depois de definir todos os parâmetros, você pode ver o número de blocos e o tamanho do download.


### Alterar Parâmetros {#change-parameters}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Vá para: *<Translate android="true" ids="shared_string_menu,maps_and_resources,download_tab_local,quick_action_map_source_title"/> → escolher mapas online →  &#8942; → <Translate android="true" ids="shared_string_edit"/>*

</TabItem>

<TabItem value="ios" label="iOS">  

Vá para: *<Translate ios="true" ids="shared_string_menu,res_mapsres,download_tab_local,online_raster_maps"/> → i → <Translate ios="true" ids="shared_string_edit"/>*

</TabItem>

</Tabs>

Os mapas raster podem ser usados como já existem se os blocos já estiverem mapeados. Se os mapas raster forem fornecidos online, sempre há uma URL base que precisa ser configurada. Existem alguns outros parâmetros básicos que podem ser alterados para mapas raster, você pode ler sobre isso nesta [seção](#add-new-online-source) do artigo. Parâmetros mais complexos são codificados nos componentes internos do [formato SQ Lite](../../technical/osmand-file-formats/osmand-sqlite.md).


## Artigos relacionados {#related-articles}

- [Importar / Exportar](../personal/import-export.md)
- [Ação Rápida (botão personalizado)](../widgets/quick-action.md)
- [Mapas Online](../plugins/online-map.md)
- [Topografia](../plugins/topography.md)
- [Criar Mapas Raster & Vetoriais Offline](../../technical/map-creation/create-offline-maps-yourself.md)