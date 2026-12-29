---
source-hash: d133c22a33fd4d63a08daa811ecf1bf62fb966db490fca41322c51c064862c8f
sidebar_position: 6
title: Meus Lugares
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

## Visão geral {#overview}

**Meus Lugares** é o centro no aplicativo OsmAnd para gerenciar e personalizar todos os dados pessoais. Você pode usar esta seção para organizar [Pontos Favoritos](#favorites) marcados como importantes ou frequentemente visitados. A aba [Trilhas](#tracks) permite visualizar, importar, gravar e criar arquivos GPX para ajudar a manter um histórico detalhado de suas rotas e viagens. Você também pode gerenciar suas [Edições do OpenStreetMap](#openstreetmap-edits), facilitando a contribuição para melhorias e atualizações do mapa. No Android, a aba [Mídia](#media) reúne todas as suas fotos, vídeos e notas de áudio em um só lugar, incluindo a mídia gravada no mapa e os arquivos anexados aos favoritos. No iOS, Meus Lugares também fornece acesso aos [Guias de Viagem](#travel-guides) marcados como favoritos, permitindo que você organize e abra rapidamente o conteúdo de viagem salvo.

## Menu Meus Lugares {#my-places-menu}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Vá para: *<Translate android="true" ids="shared_string_menu,shared_string_my_places"/>*  

![Meus Lugares no Android](@site/static/img/personal/my_places_android_new.png) ![Menu Meus Lugares no Android](@site/static/img/personal/my_places_menu_android_new.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Vá para: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places"/>*  

![Meus Lugares no iOS](@site/static/img/personal/my_places_ios_2.png)  ![Menu Meus Lugares no iOS](@site/static/img/personal/my_places_menu_ios.webp)

</TabItem>

</Tabs>

Meus Lugares é organizado por categorias. Selecione uma aba para gerenciar os dados correspondentes.

**Nota:** Todos os dados armazenados no menu *Meus Lugares* podem ser movidos usando um formato `.osf` especial através de aplicativos em seu dispositivo. Este processo simplifica o salvamento e a transferência de dados entre dispositivos e permite que você os compartilhe com outros usuários do OsmAnd. 

### Favoritos {#favorites}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Vá para: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Menu Favoritos no Android](@site/static/img/personal/favorites_menu_android.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Vá para: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,favorites_item"/>*

![Menu Favoritos no iOS](@site/static/img/personal/favorites_menu_tab_ios.webp)

</TabItem>

</Tabs>

**Favoritos** permitem que você marque locais importantes ou frequentemente visitados. Esses pontos favoritos são organizados em pastas e podem ser personalizados com diferentes cores, formas e ícones. Você pode navegar rapidamente para qualquer lugar favorito através do menu **Meus Lugares** sem precisar procurá-lo repetidamente.

Para instruções completas, consulte o artigo [Favoritos](../personal/favorites.md).

### Trilhas {#tracks}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Vá para: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_files"/>*

![Meus Lugares com trilhas no Android](@site/static/img/personal/tracks/view_all_tracks_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Vá para: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_gpx_tracks"/>*

![Meus Lugares com trilhas no iOS](@site/static/img/personal/tracks/my_places_tracks_menu_ios.webp)

</TabItem>

</Tabs>

**Trilhas** oferecem ferramentas poderosas para gravar, criar e gerenciar rotas dentro do OsmAnd. Elas podem ser usadas para [navegação](../navigation/setup/gpx-navigation.md), [gravação de viagem](../plugins/trip-recording.md) ou [integração](../personal/tracks/manage-tracks.md#import) de arquivos GPX externos.

Para orientação abrangente, consulte o artigo [Gerenciar Trilhas](../personal/tracks/manage-tracks.md).

### Edições do OpenStreetMap {#openstreetmap-edits}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Vá para: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Compartilhar](@site/static/img/plugins/osm-editing/my_places_osm.webp)

</TabItem>

<TabItem value="ios" label="iOS">

Vá para: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,osm_edits"/>*

![Compartilhar](@site/static/img/plugins/osm-editing/my_places_osm_ios.webp)

</TabItem>

</Tabs>

O recurso **Edições do OpenStreetMap** do OsmAnd permite que você contribua para a comunidade global de mapeamento adicionando, modificando ou comentando dados do mapa.

Consulte o [plugin de Edição OSM](../plugins/osm-editing.md) para obter instruções passo a passo.

### Mídia {#media}

<InfoAndroidOnly />

Vá para: *<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_media"/>*

![Aba Mídia em Meus Lugares](@site/static/img/personal/my_places_media_android.webp)

A aba **Mídia** mostra todas as fotos, vídeos e notas de áudio no OsmAnd: notas gravadas no mapa com o [plugin Mídia](../plugins/audio-video-notes.md), arquivos anexados a [favoritos](../personal/favorites.md#media) e mídia anexada a waypoints de trilhas exibidas no mapa.

**Ordenação e visualização.** Use os chips acima da lista para alterar a forma como a mídia é exibida:

- **Ordenação** — <Translate android="true" ids="gallery_sort_nearest"/>, <Translate android="true" ids="gallery_sort_last_modified"/>, <Translate android="true" ids="gallery_sort_name_a_z"/>, <Translate android="true" ids="gallery_sort_name_z_a"/>, <Translate android="true" ids="gallery_sort_newest_first"/>, <Translate android="true" ids="gallery_sort_oldest_first"/>, <Translate android="true" ids="gallery_sort_size_large_small"/>, <Translate android="true" ids="gallery_sort_size_small_large"/>, <Translate android="true" ids="gallery_sort_duration_long_short"/>, <Translate android="true" ids="gallery_sort_duration_short_long"/>.
- **<Translate android="true" ids="shared_string_grid"/>** — Alterna entre as visualizações em lista e em grade.
- **<Translate android="true" ids="shared_string_group"/>** — Agrupa a mídia por tipo: <Translate android="true" ids="shared_string_photo"/>, <Translate android="true" ids="shared_string_video"/> e <Translate android="true" ids="shared_string_audio"/>.

Cada item da lista mostra uma pré-visualização, o nome do arquivo e a data, o tamanho e a duração. A ordem desses detalhes segue a ordenação selecionada. A duração é mostrada apenas para áudio e vídeo. Se a mídia estiver anexada a um favorito ou a uma trilha, o nome correspondente é mostrado na terceira linha. Abaixo da lista, um resumo mostra o número de fotos, vídeos e notas de áudio e seu tamanho total.

**Menu do item.** Toque em **⋮** ao lado de um item de mídia para abrir seu menu:

- **<Translate android="true" ids="shared_string_view"/>** — Abre a mídia em um visualizador de tela cheia. O áudio começa a ser reproduzido.
- **<Translate android="true" ids="shared_string_show_on_map"/>** — Centraliza o mapa na localização da mídia. Disponível apenas para mídia com coordenadas.
- **<Translate android="true" ids="shared_string_details"/>** — Abre os [detalhes](#media) da mídia.
- **<Translate android="true" ids="shared_string_rename"/>** — Altera o nome do arquivo. Para mídia capturada no OsmAnd, o novo nome é adicionado antes da parte gerada, de modo que o arquivo mantém sua data, hora e localização, por exemplo `Beach Photo_2026-10-06_13-19-50_0jfaIJpQ--.jpg`. Consulte o [padrão de nomenclatura de arquivos](../personal/favorites.md#media).
- **<Translate android="true" ids="attach_to_favorite"/>** — Abre a lista de favoritos aos quais anexar a mídia.
- **<Translate android="true" ids="shared_string_share"/>** — Abre o menu de compartilhamento do sistema com o arquivo.
- **<Translate android="true" ids="shared_string_delete"/>** — Exclui permanentemente o arquivo do dispositivo e o remove de todos os favoritos aos quais está anexado.

**Detalhes.** A tela <Translate android="true" ids="shared_string_details"/> mostra uma pré-visualização da mídia e as seguintes seções:

- **<Translate android="true" ids="shared_string_file"/>** — Nome, formato, data e hora de criação, tamanho, resolução (fotos e vídeos), duração (áudio e vídeo) e localização no formato de coordenadas selecionado. Toque no ícone de localização para abrir o local no mapa.
- **<Translate android="true" ids="shared_string_attached_to"/>** — Favoritos aos quais a mídia está anexada. Toque em **⋮** ao lado de um favorito e selecione *<Translate android="true" ids="shared_string_detach"/>* para remover a mídia desse favorito, ou *<Translate android="true" ids="shared_string_show"/>* para abrir o menu de contexto do favorito.

Para obter mais informações, visite a página do [plugin Mídia](../plugins/audio-video-notes.md).

### Guias de Viagem (iOS) {#travel-guides}

Vá para: *<Translate ios="true" ids="shared_string_menu,shared_string_my_places,shared_string_travel_guides"/>*

![Guias de Viagem no iOS](@site/static/img/plan-route/travel_guides_ios.webp)

A seção **Viagem** contém guias de viagem e artigos marcados como favoritos salvos para acesso offline. Você pode abrir, organizar e gerenciar rapidamente seu conteúdo de viagem salvo a partir de Meus Lugares. A seção Viagem é exibida apenas quando mais de um guia de viagem foi marcado como favorito.

Para informações detalhadas, consulte o artigo [Guias de Viagem](../plan-route/travel-guides.md).

## Artigos Relacionados {#related-articles}

- [Gerenciar Trilhas](../personal/tracks/manage-tracks.md#import--export-track)
- [Favoritos](../personal/favorites.md)
- [Edição do OpenStreetMap](../plugins/osm-editing.md)
- [Mídia](../plugins/audio-video-notes.md)
- [Guias de Viagem](../plan-route/travel-guides.md)
- [Histórico de Pesquisa](../search/search-history.md#export-and-share)
- [Esquemas de Paleta de Cores](../personal/color-palette-schemes.md)