---
source-hash: 18ab7cd88e1b301db254b1847eff3a240a537517c7ce80a1a3b0c3940f2efdf4
sidebar_position: 7
title: Mídia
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

## Visão Geral {#overview}

Suas gravações de áudio e vídeo podem ser úteis no futuro, como lembranças de onde você esteve. Elas estão disponíveis no menu [Meus Lugares](../personal/myplaces.md) e são visíveis quando o plugin Mídia está ativado.

O plugin Mídia estende a funcionalidade do OsmAnd, permitindo que você crie suas próprias notas em vários formatos, como fotos, vídeo ou áudio, e as associe à sua localização geográfica ou localização atual. Você pode fazer gravações apenas quando o plugin estiver ativado, usando o [widget Notas de Áudio/Vídeo](../widgets/info-widgets.md#audiovideo-notes-widget) e/ou o [menu de contexto do mapa](../map/map-context-menu.md#-audiovideo-note). Os dados recebidos são salvos automaticamente na [aba Mídia](../personal/myplaces.md#media) de Meus Lugares, de onde podem ser convenientemente gerenciados e compartilhados.  

Todas as notas de áudio e vídeo criadas compõem a camada Mídia. Quando ativada no mapa, ela altera a visualização dos dados gravados e há mais configurações para gerenciar as gravações. Na camada Mídia, as notas de áudio e vídeo são colocadas como POIs no mapa, criando assim uma narrativa do usuário visível apenas para o proprietário do dispositivo.

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Introdução às notas de áudio e vídeo](@site/static/img/plugins/audio-video-notes/widgets_view.png)

</TabItem>

</Tabs>


## Parâmetros de Configuração Necessários {#required-setup-parameters}

As notas de áudio/vídeo são fornecidas com o plugin Mídia e exigem a seguinte configuração:

1. Ative o [plugin Mídia](../plugins/index.md#enable--disable) na seção Plugins do *Menu Principal*. 
2. Adicione um [widget](../widgets/info-widgets.md#audiovideo-notes-widget) à tela do mapa para o uso mais conveniente.
3. Personalize as [configurações de gravação](#plugin-settings) para cada perfil, se necessário.  


## Configurações do Plugin {#plugin-settings}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

*<Translate android="true" ids="shared_string_menu,plugins_menu_group,shared_string_media,shared_string_settings"/>* 

![Configurações do plugin de áudio e vídeo Foto Android](@site/static/img/plugins/audio-video-notes/settings_av_plugin.webp)

</TabItem>

</Tabs>

Para cada perfil, você pode configurar as *opções de gravação de áudio e vídeo*.  

| Parâmetro | Descrição |
| --- | --- |
| **<Translate android="true" ids="camera_app"/>**  | Você pode escolher se deseja usar o aplicativo do sistema ou a câmera do OsmAnd para tirar <Translate android="true" ids="photo_notes"/>.|
| **<Translate android="true" ids="av_camera_pic_size"/>** | Define o tamanho das fotos a serem tiradas. As capacidades da câmera do dispositivo determinam o número de opções disponíveis. Se nenhuma opção for selecionada, o aplicativo usa o tamanho das configurações do sistema da câmera do dispositivo. |
| **<Translate android="true" ids="av_camera_focus"/>** | Estabelece o método de como o foco da câmera é definido. O número de opções disponíveis é determinado pelas capacidades da câmera do dispositivo. Basicamente, existem as três opções a seguir: *<Translate android="true" ids="av_camera_focus_auto"/>*; *<Translate android="true" ids="av_camera_focus_continuous"/>*; e *<Translate android="true" ids="av_camera_focus_infinity"/>*. O **Autofoco** é o mais popular e estabelece o modo automático para a câmera; o **contínuo** faz com que a câmera detecte movimentos e refoque de acordo; e a opção **infinito** faz com que a lente foque em uma distância e, assim, mantenha os objetos em foco, não importa o quão longe estejam. |
| **<Translate android="true" ids="multimedia_photo_play_sound"/>** | Se ativado, um som é produzido quando a câmera tira uma foto. Observe que, conforme exigido pela lei de privacidade, **em alguns países os dispositivos não terão um botão de mudo do obturador da câmera**. Se você usar o aplicativo do sistema, o som deve ser desativado no aplicativo da câmera. |
| **<Translate android="true" ids="av_audio_format"/>** | Fornece uma escolha de formatos para um arquivo de áudio. O número de opções disponíveis, e qual é usada por padrão, é determinado pelos parâmetros de um dispositivo específico. |
| **<Translate android="true" ids="av_audio_bitrate"/>** | Esta opção fornece uma escolha de opções de taxa de bits para um arquivo de áudio a ser criado. As opções de taxa de bits disponíveis variam de 16kbps a 128 kbps, ou a opção Padrão. O parâmetro Padrão é determinado pelas configurações de microfone "padrão" do seu dispositivo. |
| **<Translate android="true" ids="multimedia_use_system_camera"/>** | Se ativado, o OsmAnd usa o aplicativo do sistema para gravar vídeo em <Translate android="true" ids="video_notes"/>. |
| **<Translate android="true" ids="av_video_quality"/>** | Isso fornece uma escolha de opções que determinam o formato da imagem de saída. O intervalo de opções disponíveis é determinado pelos parâmetros de um dispositivo específico. A opção padrão é a opção *Qualidade mais alta*.  |
| **<Translate android="true" ids="multimedia_rec_split_title"/>** | Se ativado, as gravações de vídeo antigas serão automaticamente reescritas e substituídas por novas gravações de vídeo se o tamanho do armazenamento atingir o limite de tamanho.  |
| **<Translate android="true" ids="rec_split_clip_length"/>** | Isso determina o limite de tempo superior para clipes de vídeo gravados. Existem opções com um intervalo de 1 minuto a 30 minutos.|
| **<Translate android="true" ids="rec_split_storage_size"/>** | Isso estabelece o tamanho do armazenamento destinado a vídeos gravados. Existem opções com um intervalo de 1024 MB a 62 GB. Um intervalo específico de opções, e a opção padrão, é determinado pelos parâmetros de um dispositivo específico. Uma mensagem do sistema o lembrará de que o tamanho do armazenamento está atingindo o limite estabelecido. |
| **<Translate android="true" ids="shared_string_media"/>** | Abre a [aba Mídia](../personal/myplaces.md#media) em Meus Lugares, o armazenamento central de todas as fotos, vídeos e notas de áudio no aplicativo. |
| **<Translate android="true" ids="reset_plugin_to_default"/>** | Você pode estabelecer os valores padrão para todas as configurações do plugin Mídia.  |
| **<Translate android="true" ids="copy_from_other_profile"/>** | Abre uma caixa de diálogo para selecionar um perfil para copiar as configurações do plugin Mídia e estabelecê-las para o perfil atual. |


## Criar uma Única Nota {#create-a-single-note}

Você pode criar uma nota de foto, vídeo e áudio de qualquer uma das seguintes maneiras:

- Com o [Widget](../widgets/info-widgets.md#audiovideo-notes-widget). Se a nota deve ser vinculada à sua posição geográfica atual.
- Com o [Menu de contexto](../map/map-context-menu.md#overview) de um ponto no mapa. Se a nota deve ser vinculada ao ponto selecionado no mapa.


### Criar e Fixar Posição Atual {#create-&-pin-current-position}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Widget do plugin de áudio e vídeo Android](@site/static/img/plugins/audio-video-notes/audio_video_plugin_widget_choice_android.png)

</TabItem>

</Tabs>

O widget <Translate android="true" ids="map_widget_av_notes"/> é usado para criar uma nota vinculada à sua posição atual e, assim, evitar qualquer busca por um ponto adequado para uma nota no mapa. Basta tocar no widget e fazer a nota.  

As funções fornecidas pelo widget <Translate android="true" ids="map_widget_av_notes"/> dependem de como ele está configurado no menu [Configurar tela](../widgets/info-widgets.md#audiovideo-notes-widget). O widget abre imediatamente a câmera para fazer uma nota, de acordo com as configurações estabelecidas, ou pergunta primeiro em qual formato criar uma nota e, em seguida, abre a caixa de diálogo do gravador respectivo.


### Criar e Fixar Localização Selecionada {#create-&-pin-selected-location}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Plugin de áudio e vídeo Menu de contexto tirar uma nota](@site/static/img/plugins/audio-video-notes/context-menu-take-note.png)

</TabItem>

</Tabs>

Para criar uma nota vinculada a um ponto selecionado no mapa, use o [Menu de contexto](../map/map-context-menu.md#-record-av-note) do ponto:

1. Toque e segure um ponto no mapa, e o [Menu de contexto](../map/map-context-menu.md) será aberto.
2. Toque em **Ações** e selecione uma das opções disponíveis na lista:

    - **<Translate android="true" ids="recording_context_menu_arecord"/>** - para fazer uma nota de áudio e vinculá-la ao ponto selecionado no mapa;
    - **<Translate android="true" ids="recording_context_menu_vrecord"/>** - para fazer uma nota de vídeo e vinculá-la ao ponto selecionado no mapa;
    - **<Translate android="true" ids="recording_context_menu_precord"/>** - para fazer uma nota de foto e vinculá-la ao ponto selecionado no mapa.

3. Dependendo do formato selecionado da nota, a caixa de diálogo do gravador respectivo é aberta.


### Diálogo do Gravador {#recorder-dialog}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Gravador de notas de vídeo](@site/static/img/plugins/audio-video-notes/take_a_video_note_widget.png)

</TabItem>

</Tabs>

Para *notas de áudio e vídeo*, o gravador de áudio ou vídeo é exibido, respectivamente. Você pode:

- Parar a gravação com o ícone *Parar*.
- Visualizar a duração da gravação.
- Mostrar ou ocultar a tela de vídeo.

É possível parar a gravação com um toque no widget <Translate android="true" ids="map_widget_av_notes"/>, independentemente de o Menu de Contexto ou o widget terem iniciado a gravação. Para *uma nota de foto*, a funcionalidade da câmera aparece, e você pode tirar uma foto, visualizar o resultado, aceitar e salvá-la, ou tirar uma nova foto.

:::info Nota
Automaticamente, todos os registros de foto, áudio e vídeo são salvos em: <Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_media"/> guia. Cada nota também é salva como favorito na pasta **media**. Consulte [Notas como Favoritos](#notes-as-favorites).
:::


## Gerenciar uma Única Nota {#manage-a-single-note}

Você pode gerenciar suas informações, pensamentos, ideias, etc. vinculados a um local geográfico, da seguinte forma:

- Visualizar todas as notas como uma lista em [Meus Lugares](../personal/myplaces.md).
- Mostrar a nota específica no mapa.
- Renomear uma nota em Meus Lugares.
- Mostrar todas as notas [no mapa](../map/configure-map-menu.md#map-data-layers).
- Reproduzir a nota.
- Criar pontos de passagem em uma [trilha](../plugins/trip-recording.md#new-track-recording).
- Exportar para [JOSM](https://josm.openstreetmap.de/).


### Visualizar em Meus Lugares {#view-in-my-places}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

*<Translate android="true" ids="shared_string_menu,shared_string_my_places,shared_string_media"/>*

![Menu Meus Lugares do plugin de áudio e vídeo](@site/static/img/personal/my_places_media_android.webp)

</TabItem>

</Tabs>

[Meus Lugares](../personal/myplaces.md) é um repositório central para todas as suas notas. A aba Mídia permite que você visualize todas as suas notas em uma lista ordenada ou em grade, exiba uma nota específica em um mapa e gerencie toda a sua lista de notas. Para uma descrição completa da aba, consulte [Meus Lugares](../personal/myplaces.md#media).


### Mostrar no Mapa {#show-on-the-map}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Menu de contexto do plugin de áudio e vídeo Meus Lugares](@site/static/img/plugins/audio-video-notes/audio_video_notes_myplaces_menu_context.png)

</TabItem>

</Tabs>

Para mostrar uma nota específica no mapa, encontre-a na aba Mídia de Meus Lugares, toque em **⋮** ao lado dela e selecione **<Translate android="true" ids="shared_string_show_on_map"/>**. Como resultado, o mapa aparece, destaca a localização da nota e abre o Menu de Contexto. É possível trabalhar com a nota selecionando as opções no menu de contexto.


### Reproduzir {#play}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Plugin de áudio e vídeo Menu de contexto](@site/static/img/plugins/audio-video-notes/audio_video_notes_map_context_menu_1.png) ![Plugin de áudio e vídeo Ações do menu Meus Lugares](@site/static/img/plugins/audio-video-notes/audio_video_notes_myplaces_menu_actions.webp)

</TabItem>

</Tabs>

Para reproduzir uma nota, use uma das seguintes opções:

- a opção **<Translate android="true" ids="recording_context_menu_play"/>** no [Menu de Contexto](../map/map-context-menu#overview) da nota no mapa;
- toque na nota na aba Mídia de Meus Lugares. Ela é aberta em um visualizador de tela cheia e começa a ser reproduzida.

A seção [Detalhes](../map/map-context-menu#details) fornece mais dados sobre as notas, como latitude e longitude, data e hora da nota e fotos.


### Renomear, Excluir, Compartilhar {#rename-delete-share}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Plugin de áudio e vídeo Ações do menu Meus Lugares](@site/static/img/plugins/audio-video-notes/audio_video_notes_myplaces_menu_actions.webp)

</TabItem>

</Tabs>

Para gerenciar uma nota na aba Mídia de Meus Lugares, toque em **⋮** ao lado da nota na lista, e as opções disponíveis aparecerão, da seguinte forma:

- **<Translate android="true" ids="shared_string_view"/>**. Abre a nota em um visualizador de tela cheia. O áudio começa a ser reproduzido.
- **<Translate android="true" ids="shared_string_share"/>**. Compartilhe facilmente a nota selecionada com outras pessoas por meio de várias plataformas.
- **<Translate android="true" ids="shared_string_show_on_map"/>**. Mostra a localização exata e o Menu de Contexto da nota no mapa.
- **<Translate android="true" ids="shared_string_rename"/>**. Altere o nome da nota para facilitar a identificação. O novo nome é adicionado antes da parte gerada do nome do arquivo, de modo que a nota mantém sua data, hora e localização.
- **<Translate android="true" ids="shared_string_delete"/>**. Remove notas permanentemente do dispositivo.

Para todas as opções do menu, consulte [Meus Lugares](../personal/myplaces.md#media).


## Widget de Gravação {#recording-widget}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![O widget](@site/static/img/plugins/audio-video-notes/audio_video_notes_widget.png) ![O widget](@site/static/img/plugins/audio-video-notes/widget.webp) 

</TabItem>

</Tabs>

O [widget Notas de Áudio/Vídeo](../widgets/info-widgets.md#audiovideo-notes-widget) cria notas, fotos, arquivos de áudio e vídeo e os vincula à sua posição atual. O widget possui várias opções que podem ser definidas como a ação padrão executada pelo widget quando a tela é tocada.  

Adicionar um widget à tela é necessário se você preferir evitar a busca por geolocalização no mapa e vincular notas à sua localização padrão atual. Para adicionar ou personalizar um widget, siga os passos abaixo:  

1. Vá para:  
    *<Translate android="true" ids="shared_string_menu,map_widget_config"/>*

2. Selecione  **<Translate android="true" ids="map_widget_left"/>** ou **<Translate android="true" ids="map_widget_right"/>**.

3. Toque em **<Translate android="true" ids="map_widget_av_notes"/>**, e o menu de contexto do widget será aberto.

4. Selecione a opção que você prefere usar por padrão tocando no widget:

    - **<Translate android="true" ids="av_def_action_choose"/>** - abrir uma seleção de opções.

    - **<Translate android="true" ids="av_def_action_audio"/>** - iniciar a gravação de uma mensagem de áudio.

    - **<Translate android="true" ids="av_def_action_video"/>** - iniciar a gravação de vídeo.

    - **<Translate android="true" ids="av_def_action_picture"/>** - começar a tirar fotos.

### Dispositivos de Entrada Externos {#external-input-devices}   

Se você usar um [dispositivo de entrada externo](https://osmand.net/docs/user/map/interact-with-map#external-input-devices) (*Android*), você pode iniciar e parar Notas de Áudio/Vídeo sem tocar na tela. Para fazer isso, atribua a ação “Adicionar nota de áudio” ou “Adicionar nota de vídeo” a uma tecla:<br/>
*<Translate android="true" ids="shared_string_menu,shared_string_settings,shared_string_profiles,general_settings_2,other_menu_group,external_input_device"/>*

Uma vez atribuída, a tecla funciona como um alternador:
- A primeira pressão inicia a gravação de uma nota de áudio ou vídeo (dependendo da ação selecionada).
- A segunda pressão da mesma tecla para a gravação.

Quando uma gravação é parada por meio de um dispositivo de entrada externo, o Menu de Contexto não é exibido, o que facilita o uso do OsmAnd em cenários totalmente livres de mãos (por exemplo, ao pilotar uma motocicleta ou dirigir).


## Gerenciar Múltiplas Notas {#manage-multiple-notes}

### Gerenciar em Meus Lugares {#manage-in-my-places}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Plugin de áudio e vídeo Menu Meus Lugares Três ações](@site/static/img/plugins/audio-video-notes/audio_video_notes_myplaces_menu_three_actions.webp)

</TabItem>

</Tabs>

Para gerenciar várias notas de uma vez na aba Mídia de [Meus Lugares](../personal/myplaces.md#media), toque e segure uma nota para entrar no modo de seleção. Selecione as notas ou toque em **<Translate android="true" ids="shared_string_select_all"/>**, depois toque em **⋮** e escolha **<Translate android="true" ids="shared_string_share"/>** ou **<Translate android="true" ids="shared_string_delete"/>**.


### Mostrar Tudo no Mapa {#show-all-on-the-map}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

*<Translate android="true" ids="shared_string_menu,configure_map,shared_string_media"/>*

![Mostrar notas no mapa](@site/static/img/plugins/audio-video-notes/media_layer.webp)

</TabItem>

</Tabs>

As notas exibidas no mapa podem contar sua história, onde você avistou sinais, qual porta precisava abrir, onde fica a saída, o caminho ideal e muito mais. Você pode mostrar as notas [uma de cada vez](#show-on-the-map) ou todas de uma vez.

Use a camada de mapa [Mídia](../map/point-layers-on-map#-media-points-android) para mostrar ou ocultar todas as notas. Se você ativá-la no menu [Configurar mapa](../map/configure-map-menu), a camada Mídia mostrará todas as notas no mapa.

![Nenhuma nota no mapa](@site/static/img/plugins/audio-video-notes/no_notes_on_map.webp) ![Notas no mapa](@site/static/img/plugins/audio-video-notes/notes_on_map.webp)


## Notas como Favoritos {#notes-as-favorites}

Notas de áudio, vídeo e foto estão vinculadas aos Favoritos. Cada nota tem um ponto favorito correspondente na pasta **media** em *Meus Lugares → Favoritos*, posicionado no local da nota e nomeado de acordo com o tipo da nota e a hora de criação, por exemplo *Photo Oct 1, 2026 09:45*. O arquivo da nota é anexado a esse favorito e aparece em seu [cartão Mídia](../personal/favorites.md#media). A própria nota também continua disponível na aba [Mídia](../personal/myplaces.md#media).

- Quando o OsmAnd é atualizado para a versão 5.4 a partir de uma versão anterior, um favorito é criado automaticamente para cada nota existente.
- As novas notas gravadas com o widget ou com o menu de contexto do mapa são adicionadas automaticamente à pasta **media**.


## Pontos de Passagem Criados a Partir de Notas {#waypoints-created-from-notes}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Notas e pontos de passagem no mapa](@site/static/img/plugins/audio-video-notes/note_waypoint_on_map.png) ![Pontos de passagem na trilha](@site/static/img/plugins/audio-video-notes/waypoint_auto_manual.png)

</TabItem>

</Tabs>

Um ponto de passagem é criado quando uma nota de áudio, vídeo ou foto é adicionada a uma trilha. Os pontos de passagem existem dentro de uma trilha. Se uma trilha estiver visível, seus pontos de passagem também estarão visíveis. Assim, essas notas podem ser visíveis no mapa todas de uma vez ou apenas em uma trilha visível específica. Neste último caso, as notas são exibidas como pontos de passagem da trilha.

:::note
Se uma trilha for exportada, os pontos de passagem não podem ser visualizados ou reproduzidos, porque as notas de áudio/vídeo/foto são armazenadas apenas no dispositivo e disponíveis apenas para você nesse dispositivo.
:::


### Criar Pontos de Passagem {#create-waypoints}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Adicionando manualmente um ponto de passagem à trilha](@site/static/img/plugins/audio-video-notes/waypoint_manually_created.png)

</TabItem>

</Tabs>

Existem duas maneiras de criar um ponto de passagem: automaticamente e manualmente.

1. **Automaticamente**, um ponto de passagem é criado, caso você faça uma nota de áudio/vídeo/foto quando a [Gravação de viagem](../plugins/trip-recording) estiver em andamento, independentemente da geolocalização, se estiver vinculada à posição atual ou a qualquer lugar, e, portanto, independentemente dos meios usados para isso: se for o [Widget](../widgets/info-widgets#audiovideo-notes-widget) ou o [Menu de Contexto](../map/map-context-menu#-audiovideo-note).

    Todos os pontos de passagem adicionados automaticamente recebem um nome atribuído automaticamente. O nome é criado de acordo com o formato especificado abaixo para um arquivo de áudio/vídeo/foto e possui um [shortlink](https://wiki.openstreetmap.org/wiki/Shortlink). O exemplo dos pontos de passagem na figura acima mostra pontos de passagem criados automaticamente e manualmente, onde os quatro primeiros foram criados automaticamente e o último - manualmente.

2. **Manualmente**, um ponto de passagem é criado através do [Menu de Contexto](../map/map-context-menu#-audiovideo-note), da seguinte forma:

    - Selecione a nota de áudio/vídeo/foto necessária no mapa.
    - Toque em **Ações** e, em seguida, toque em **Adicionar trilha**.
    - Selecione a trilha à qual você pretende adicionar um ponto de passagem.
    - A caixa de diálogo *<Translate android="true" ids="quick_action_add_gpx"/>* é aberta e permite que você defina algumas propriedades, como o nome do ponto de passagem, um ícone, cor e outros. Depois de feito, toque em **Salvar**.

:::info Nota
Você pode especificar nomes para cada ponto de passagem criado manualmente.
:::


### Visualizar Pontos de Passagem {#view-waypoints}

- Um ponto de passagem está disponível para visualização como um ponto de passagem no mapa e na lista de [pontos de passagem de uma trilha específica](../map/tracks/track-context-menu.md#points--waypoints). A exclusão do ponto de passagem não exclui a nota de áudio/vídeo/foto respectiva.

- Uma nota de áudio, vídeo ou foto está disponível para visualização no mapa e na [aba Mídia](../personal/myplaces.md#media) em Meus Lugares. A exclusão da nota de áudio, vídeo ou foto não exclui o ponto de passagem respectivo.

- No mapa, um ponto de passagem e uma nota de áudio, vídeo ou foto podem ou não estar visíveis no mapa. Isso é determinado pela camada que está atualmente ativada para o perfil.

- Quando nem a camada de Trilhas nem a camada Mídia estão ativadas, ambos os pontos de passagem e as notas podem ser mostrados tocando neles em Meus Lugares. Neste caso, o mapa mostra as localizações da nota tocada, ou, respectivamente, as localizações de todos os pontos de passagem da trilha tocada.

| Visível | Camada ativada |
| --- | --- |
| Apenas pontos de passagem | Camada de trilhas |
| Pontos de passagem e notas | Camada de trilhas e Mídia |
| Apenas notas | Camada Mídia |
| Nenhum | Nem a camada de trilhas, nem a camada Mídia. |


### Arquivo GPX com Pontos de Passagem {#gpx-file-with-waypoints}

![Ponto de passagem em um arquivo GPX](@site/static/img/plugins/audio-video-notes/waypoint_in_GPX_file.png)  

Se você visualizar o arquivo GPX da trilha adicionada com um ponto de passagem de uma nota de áudio/vídeo/foto, o ponto de passagem será como no exemplo abaixo, contendo as coordenadas, o carimbo de data/hora, o nome da nota respectiva e o link curto.


## Diversos {#miscellaneous}

### Detalhes do Nome do Arquivo {#file-name-details}

O plugin <Translate android="true" ids="shared_string_media"/> nomeia os arquivos de áudio, vídeo e foto usando o padrão `Type_YYYY-MM-DD_HH-mm-ss_location.ext`, por exemplo `Photo_2026-10-01_15-58-12_0hZTCM5Q--.jpg`. A parte `location` contém a latitude e a longitude da nota, codificadas de acordo com a especificação do [Shortlink](https://wiki.openstreetmap.org/wiki/Shortlink).


### Exportar para JOSM {#export-to-josm}

![Notas de áudio e vídeo no Josm](@site/static/img/plugins/audio-video-notes/josm-track-points.png)  

Para visualizar tudo mais tarde, você pode exportar a trilha junto com todos os arquivos de mídia e visualizá-los no [editor JOSM](https://josm.openstreetmap.de/). Observe que os arquivos de mídia devem ser colocados na pasta apropriada. Você pode descobrir qual é clicando no vídeo. Uma notificação aparecerá mostrando que não há arquivo disponível, coloque o arquivo correto na pasta especificada.  


## Artigos Relacionados {#related-articles}

- [Interagir com o Mapa](../../user/map/interact-with-map.md)
- [Configurações Globais](../../user/personal/global-settings.md)
- [Mapas Vetoriais (Estilos de Mapa)](../../user/map/vector-maps.md)