---
source-hash: 0777f7978057e45db06348c7727c8588a1deffed11152e596787dc4b192770c9
sidebar_position: 13.5
title:  Panoramax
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

<InfoAndroidOnly />

## Visão geral {#overview}

O plugin Panoramax mostra imagens em nível de rua do [Panoramax](https://panoramax.xyz/) como uma camada no mapa do OsmAnd. O Panoramax é uma plataforma federada onde os colaboradores compartilham fotos em nível de rua com licença aberta. A camada mostra onde já foram tiradas fotos, para que você possa visualizar um lugar antes de ir até lá ou planejar onde ainda é preciso registrar novas imagens.

É necessária uma conexão com a internet para ver a camada e as fotos.

As fotos vinculadas a um POI no OpenStreetMap com a tag [`panoramax`](https://wiki.openstreetmap.org/wiki/Key:panoramax) são exibidas na seção [Fotos Online](../map/popular_places.md#online-photos) do menu de contexto do POI, mesmo quando o plugin Panoramax está desativado.


## Parâmetros de configuração necessários {#required-setup-parameters}

Para exibir imagens em nível de rua do Panoramax no mapa do OsmAnd:

1. Ative o [plugin Panoramax](../plugins/index.md#enable--disable) na seção *Plugins* do *Menu principal*.
2. Ative a [camada Panoramax](#enable-layer) para o perfil desejado no menu *Configurar mapa*.


## Camada do mapa {#map-layer}

![Camada Panoramax no mapa Android](@site/static/img/plugins/panoramax/panoramax_map_layer_andr.webp)

A camada Panoramax aparece no mapa quando você aproxima o zoom até o nível da rua:

- **Linhas roxas** — sequências, os trajetos ao longo dos quais uma série de fotos foi tirada.
- **Pontos** — fotos individuais. Eles aparecem sobre as linhas quando você aproxima mais o zoom.

Toque em um ponto para abrir a foto no [visualizador de fotos do Panoramax](#photo-viewer). Se um ponto de foto se sobrepuser a outro objeto no mapa, selecione *<Translate android="true" ids="panoramax_image"/>* na lista de objetos desse local.


### Ativar camada {#enable-layer}

![Camada Panoramax em Configurar mapa Android](@site/static/img/plugins/panoramax/panoramax_configure_map_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/>*

Para exibir a camada, ative a linha **<Translate android="true" ids="panoramax"/>** na seção *Mostrar* do menu [Configurar mapa](../map/configure-map-menu.md). A camada é ativada ou desativada separadamente para cada perfil.

Toque no botão de três pontos (&#8285;) ao lado da linha para abrir as [configurações da camada](#data-filtering).


### Filtragem de dados {#data-filtering}

![Filtros do Panoramax Android](@site/static/img/plugins/panoramax/panoramax_filters_andr.webp)

*<Translate android="true" ids="shared_string_menu,configure_map,panoramax"/> → &#8285;*

Você pode filtrar a camada para mostrar apenas as fotos de que precisa:

- **<Translate android="true" ids="street_level_imagery"/>** — mostra ou oculta a camada Panoramax no mapa.
- **<Translate android="true" ids="mapillary_menu_title_username"/>** — mostra apenas as fotos tiradas pelo colaborador selecionado. Comece a digitar um nome de usuário e escolha-o nas sugestões. Se nenhum colaborador com esse nome for encontrado, a mensagem *<Translate android="true" ids="wrong_user_name"/>* será exibida.
- **<Translate android="true" ids="shared_string_date"/>** — mostra apenas as fotos tiradas no período selecionado. Defina as datas *<Translate android="true" ids="mapillary_menu_date_from"/>* e *<Translate android="true" ids="shared_string_to"/>*.
- **<Translate android="true" ids="mapillary_menu_title_pano"/>** — mostra apenas fotos 360°.
- **<Translate android="true" ids="mapillary_menu_title_tile_cache"/>** — toque em **<Translate android="true" ids="shared_string_reload"/>** para carregar dados atualizados da camada. Os filtros selecionados são mantidos.

Toque em **<Translate android="true" ids="shared_string_apply"/>** para mostrar as fotos filtradas no mapa ou em **<Translate android="true" ids="shared_string_reset"/>** para limpar todos os filtros. Os filtros são os mesmos para todos os perfis e são mantidos depois que o aplicativo é reiniciado.


## Visualizador de fotos {#photo-viewer}

![Visualizador de fotos do Panoramax Android](@site/static/img/plugins/panoramax/panoramax_photo_viewer_andr.webp)

Quando você toca em um ponto de foto no mapa, a foto é aberta acima do mapa. No visualizador de fotos, você pode:

- Ir para a foto anterior ou seguinte da sequência, ou reproduzir a sequência.
- Ver o autor, a data em que a foto foi tirada e sua licença.
- Arrastar uma foto 360° para olhar ao redor.

A foto selecionada é marcada no mapa. O marcador mostra onde a foto foi tirada, e seu cone mostra a direção de visualização. Quando você passa de uma foto para outra ou gira uma foto 360°, o marcador acompanha a visão.

Para abrir a foto no site do Panoramax, toque no botão de três pontos (&#8285;) e selecione **<Translate android="true" ids="open_panoramax"/>**.

**Observação:** sem conexão com a internet, o visualizador mostra a mensagem *<Translate android="true" ids="panoramax_no_internet_desc"/>* Toque em **<Translate android="true" ids="retry"/>** depois que a conexão for restabelecida.


## Ação rápida {#quick-action}

A [Ação rápida](../widgets/quick-action.md) **Mostrar / Ocultar Panoramax** ativa ou desativa a camada Panoramax com um toque. Você pode encontrá-la na categoria *Configurar mapa* das ações rápidas.


## Artigos relacionados {#related-articles}

- [Fotos Online](../map/popular_places.md#online-photos)
- [Mapillary](./mapillary.md)
- [Configurar mapa](../map/configure-map-menu.md)
- [Ação rápida](../widgets/quick-action.md)