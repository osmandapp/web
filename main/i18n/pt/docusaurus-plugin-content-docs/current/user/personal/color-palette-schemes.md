---
source-hash: 91b3fc79e7f46347f28f33c9cff2ea7076efea72fe581a2fb0449136f979aece
sidebar_position: 5
title: Esquemas de Cores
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

:::info Recurso pago

Os esquemas de cores são usados como parte dos recursos pagos [Maps+](../purchases/index.md) e Pro <ProFeature />.  

:::

Os esquemas de cores são usados na [colorização de rotas](#tracks-routes), [terreno do mapa](#terrain) e [mapa meteorológico](#weather), e são representados como uma parte separada das informações que podem ser exportadas, importadas e editadas para alterar o esquema de cores do mapa e a visualização de dados.

Os dados da paleta de cores estão disponíveis no menu [*Mapas e Recursos*](../personal/maps-resources.md#local-menu).

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Vá para: *Menu → Mapas e Recursos → Local → Cores*

![Paletas](@site/static/img/personal/color-schemes/colors.png)

</TabItem>

<TabItem value="ios" label="iOS">

Vá para: *Menu → Mapas e Recursos → Local → Cores*

![Paleta de cores](@site/static/img/personal/color-schemes/color_palette_ios.png)

</TabItem>

</Tabs>


## Tipos de Esquema {#scheme-types}

### Terreno {#terrain}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Paletas](@site/static/img/personal/color-schemes/palette_new.webp) ![Paletas](@site/static/img/personal/color-schemes/palette_new_2.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Paleta de cores](@site/static/img/personal/color-schemes/palette_ios_new.png) ![Paleta de cores](@site/static/img/personal/color-schemes/palette_ios_2.png)

</TabItem>

</Tabs>

Os arquivos de terreno (`height_altitude_<type_name>.txt`, `hillshade_color_<type_name>.txt`, `slope_<type_name>.txt`) definem 3 [visualizações de terreno](../plugins/topography.md#hillshade-slope-and-altitude-layers): *Relevo Sombreado, Inclinação* e *Altitude*. Para cada tipo, você pode ter várias paletas, por exemplo, *inclinação de avalanche* é fornecida por padrão. Veja o artigo [Topografia](../plugins/topography.md#default-color-scheme) para mais detalhes.

No Android, as paletas para esquemas de cores de *Inclinação* e *Altitude* também podem ser criadas ou editadas diretamente no aplicativo usando o [editor de Paleta de Cores](../plugins/topography.md#modify-color-scheme). Este é um recurso pago <ProFeature />.

### Trilhas e Rotas {#tracks-routes}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Paletas](@site/static/img/personal/color-schemes/track_palette_android.png) 

</TabItem>

<TabItem value="ios" label="iOS">

![Paleta de cores](@site/static/img/personal/color-schemes/track_palette_ios.png) 

</TabItem>

</Tabs>

As visualizações de gradiente de linha usam arquivos de paleta (`route_<type_name>_<palette_name>.txt`) para colorir trilhas GPX e Rotas:

- Para [Rotas](../navigation/guidance/map-during-navigation.md#color): *Velocidade (`route_speed_default.txt`), Inclinação (`route_slope_default.txt`)* e *Elevação (Altitude) (`route_elevation_default.txt`)*.
- Para [Trilhas GPX](../map/tracks/appearance#track-colors-in-gpx-files): *Velocidade, Inclinação, Velocidade Máxima (`route_maxspeed_default.txt`)* e *Elevação (Altitude)*, ou informações de *sensores externos*.

No Android, as paletas também podem ser criadas ou editadas diretamente no aplicativo usando o [editor de Paleta de Cores](../map/tracks/appearance.md#color-palette-editor). Este é um recurso pago <ProFeature />.

### Favoritos e Pontos de Referência {#favorites-waypoints}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

![Paletas](@site/static/img/personal/color-schemes/favorites_palette_android.png) ![Paletas](@site/static/img/personal/color-schemes/favorites_palette_android_2.png)

</TabItem>

<TabItem value="ios" label="iOS">

![Paleta de cores](@site/static/img/personal/color-schemes/favorites_palette_ios.png) 

</TabItem>

</Tabs>

A paleta `user_palette_default.txt` é usada para cores predefinidas atribuídas a [Favoritos](./favorites.md#edit--replace--delete) e [Pontos de Referência](https://osmand.net/docs/user/navigation/setup/gpx-navigation#waypoints).

### Clima {#weather}

Os arquivos de paleta de clima (`weather_cloud.txt`, `weather_precip.txt`, `weather_pressure.txt`, `weather_temperature.txt`, `weather_wind.txt`) definem a visualização para [camadas de clima](../plugins/weather.md#weather-layers).


## Configurações {#settings}

### Modificar Paleta {#palette-modify}

Você pode editar paletas para personalizar a aparência de mapas e rotas. Seus próprios arquivos de paleta de cores podem ser adicionados ao OsmAnd usando a [ferramenta de importação/exportação](./import-export.md).

- *Trilhas e Rotas*: `route_speed_<type_name>.txt`, `route_slope_<type_name>.txt`, `route_maxspeed_default.txt`, `route_elevation_default.txt`.
- *Terreno*: `height_altitude_<type_name>.txt`, `hillshade_color_<type_name>.txt`, `slope_<type_name>.txt`.
- *Clima*: `weather_<type_name>.txt`.
- *Favoritos e Pontos de Referência*: `user_palette_default.txt`.

Cada linha representa um valor numérico (para a paleta de cores, é um índice) e a cor RGB. Por exemplo:

```xml
# TXT file named *height_altitude_0-200.txt* {#txt-file-named-heightaltitude0-200txt}
# 0 - 90 degree RGBA {#0---90-degree-rgba}
0,46,185,0,191
# yellow  {#yellow-}
100,255,222,2,227
# red {#red}
200,255,1,1,255
# violet {#violet}
220,130,1,255,255

```

Após mover este arquivo TXT para *..Android/data/net.osmand/files/color-palette/height_altitude_0-200.txt*, uma nova paleta aparecerá no menu Esquema de Cores.

Se você precisar alterar um arquivo de paleta existente dentro do OsmAnd (em vez de adicionar um novo arquivo TXT), pode editá-lo por meio de um backup exportado (.osf).
- Exporte os dados da paleta como um backup .osf (veja a seção [Importar / Exportar](#import--export) abaixo).
- Descompacte o .osf exportado. O arquivo .osf é um arquivo .zip renomeado. Faça uma cópia do arquivo .osf original, depois descompacte-o usando qualquer ferramenta de arquivo.
- Encontre e edite o arquivo TXT da paleta. Dentro das pastas extraídas, localize o arquivo de paleta necessário (por exemplo: height_altitude_&lt;type_name&gt;.txt ou route_speed_&lt;type_name&gt;.txt) e edite seus valores em um editor de texto.
- Compacte de volta e renomeie para .osf. Compacte o conteúdo extraído de volta em um arquivo .zip, depois renomeie-o para .osf. Mantenha a mesma estrutura de pastas.
- Importe o .osf atualizado para o OsmAnd (veja a seção **Importar / Exportar** abaixo) e reinicie o aplicativo para aplicar as alterações.

### Importar / Exportar {#import--export}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Vá para: *<Translate android="true" ids="shared_string_menu,shared_string_settings,import_export,export_to_file"/>*  

![Ações de Exportar Perfis Android](@site/static/img/personal/profiles/profile_actions_export_1_andr.png)   ![Backup local no Android](@site/static/img/personal/profiles/profile_actions_export_3_andr.png)

</TabItem>

<TabItem value="ios" label="iOS">

Vá para: *<Translate ios="true" ids="shared_string_menu,shared_string_settings,local_backup,backup_into_file"/>*

![Ações de Exportar Perfis iOS](@site/static/img/personal/profiles/profile_actions_export_1_ios.png)    ![Ações de Exportar Perfis iOS](@site/static/img/personal/profiles/profile_actions_export_3_ios.png)

</TabItem>

</Tabs>

Você pode importar e exportar todas as paletas de cores padrão e personalizadas disponíveis usando a ferramenta de restauração e backup de arquivos do OsmAnd.

- Abra o *Menu* principal, *Configurações*, role para baixo até a seção **Importar/exportar** (*Android*) ou **Backup Local** (*iOS*) e selecione a ação necessária.
- Selecione um ou mais itens da lista *Cor* ou a opção *Selecionar Tudo*.
- Todos os arquivos exportados são salvos no formato `.osf`.
- Se o tamanho dos dados selecionados for significativo, levará algum tempo para o aplicativo preparar o arquivo `.osf`.
- Consulte o artigo [*Importar / Exportar*](../personal/import-export.md) para obter informações mais detalhadas.

### Legenda {#palette}

<table class="image">
    <tr>
        <td><img src={require('@site/static/img/personal/color-schemes/legend.png').default} alt="cor"/></td>
        <td><img src={require('@site/static/img/personal/color-schemes/legend_1.png').default} alt="cor"/></td>
        <td><img src={require('@site/static/img/personal/color-schemes/legend_2.png').default} alt="cor"/></td>
    </tr>
</table>


A legenda oferece uma maneira fácil de visualizar e entender as diferentes marcações no mapa. Novas paletas de cores foram adicionadas para exibir a [**velocidade** para trilhas](../map/tracks/appearance#track-colors-in-gpx-files), o [**tipo de linha** para rotas](../navigation/guidance/map-during-navigation.md#color), a [**altitude e inclinação** para terreno](../plugins/topography.md#default-color-scheme) e todas as paletas de cores da [**camada de clima**](../plugins/weather.md#weather-layers).

A legenda é gerada automaticamente com base na paleta selecionada e mostra os passos de gradiente com unidades apropriadas (por exemplo, km/h para velocidade, % para inclinação ou metros para altitude).

### Ações rápidas {#quick-actions}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">

Vá para: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,custom_buttons"/> →*&nbsp;  "**＋**"  &nbsp;*→ <Translate ios="true" ids="add_button"/>*  *→ Adicionar ação → <Translate ios="true" ids="configure_map"/> → Alterar esquema de cores do Terreno*

![Esquema de Cores](@site/static/img/personal/color-schemes/color_scheme_new.png) ![Esquema de Cores](@site/static/img/personal/color-schemes/color_scheme_new_2.png)

</TabItem>

<TabItem value="ios" label="iOS">

Vá para: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,shared_string_buttons,custom_buttons"/> → &nbsp;  "**＋**"  &nbsp; → <Translate ios="true" ids="add_button"/> → Adicionar ação → <Translate ios="true" ids="configure_map"/> → Alterar esquema de cores do Terreno*

![Paleta de cores](@site/static/img/personal/color-schemes/color_scheme_qa_ios_new.png) ![Paleta de cores](@site/static/img/personal/color-schemes/color_scheme_qa_ios_new_2.png)

</TabItem>

</Tabs>

**Ação Rápida** para alterar a paleta do [Terreno](../../user/plugins/topography.md#modify-color-scheme). Adicionada a capacidade de alternar entre esquemas de cores de terreno, semelhante a alternar entre camadas. Isso pode ser feito usando a ferramenta [Ações Rápidas](../widgets/quick-action.md#configure-map).  

Ao configurar esta ação, você pode selecionar uma ou várias paletas de cores de terreno. Se várias paletas forem selecionadas, cada toque no botão ciclará pelas paletas escolhidas. Você também pode ativar ou desativar o diálogo intermediário para mostrar a lista completa de paletas ou alternar entre elas silenciosamente em uma ordem predefinida.


## Artigos Relacionados {#related-articles}

- [Interagir com o Mapa](../../user/map/interact-with-map.md)
- [Configurações Globais](../../user/personal/global-settings.md)
- [Mapas Vetoriais (Estilos de Mapa)](../../user/map/vector-maps.md)