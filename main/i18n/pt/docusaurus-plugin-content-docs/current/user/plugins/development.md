---
source-hash: 5acc7ffd79cb3364603ff9f8ce25067b6d406eb2b290e4de032c76fe8c9fb856
sidebar_position: 11
title: Desenvolvimento do OsmAnd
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

As funções de teste do aplicativo são coletadas no plugin de desenvolvimento do OsmAnd. Use-as por sua conta e risco.

O plugin de desenvolvimento do OsmAnd permite que você experimente novos recursos do aplicativo ou configure o OsmAnd para testes: simular rotas de navegação, verificar o desempenho de renderização da tela, etc. O plugin foi projetado para *desenvolvedores e usuários experientes* e não é necessário para o uso diário do aplicativo.  


## Parâmetros de configuração necessários {#required-setup-parameters}

Para ativar recursos especiais para desenvolvedores e testadores:

1. [Ative](../plugins/index.md#enable--disable) o plugin de desenvolvimento do OsmAnd na seção Plugins do *Menu Principal*.
2. Faça as configurações necessárias no [menu de configurações](#plugin-settings) do plugin.  
3. Ative os **widgets de desenvolvedor**, se necessário.  


## Configurações do plugin {#plugin-settings}

:::info Informação  
As configurações do plugin de desenvolvimento do OsmAnd são globais e se aplicam a todos os perfis.  
:::  

Use um dos seguintes caminhos para abrir as configurações do plugin:  

- *Menu Principal → Plugins → Desenvolvimento do OsmAnd → Configurações*.
- *Menu Principal → [Configurações Globais](../personal/global-settings.md) → Perfil → Configurações do plugin de desenvolvimento do OsmAnd*.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Configurações de Desenvolvimento Android](@site/static/img/plugins/development/development_settings_1_andr.webp) ![Configurações de Desenvolvimento 2 Android](@site/static/img/plugins/development/development_settings_2_andr.webp)

</TabItem>

<TabItem value="ios" label="iOS">  

![Configurações de Desenvolvimento iOS](@site/static/img/plugins/development/development_ios_3_new.png)

</TabItem>

</Tabs>  


### Terreno {#terrain}

- **Usar [formato SQLite](../../technical/osmand-file-formats/osmand-sqlite) raster para sombreamento e declividade** (*Android*). Ao usar o mecanismo de renderização V2, em vez de calcular o sombreamento ou as declividades a partir do mapa de Terreno 3D, use mapas raster no formato antigo para essa finalidade. Pode acelerar significativamente a renderização.


### Solução de problemas {#troubleshooting}

- **Simular sua posição** (*Android* / *iOS*). [Simule](#gpx-track-simulation) a localização e o movimento usando uma trilha GPX.
- **<Translate ios="true" ids="battery_saving_mode"/>** (*iOS*). Esta configuração limita [a taxa de atualização do mapa](#map-rendering-fps-widget) a 20 quadros por segundo para reduzir o consumo de bateria e o aquecimento do dispositivo. O movimento do mapa fica menos fluido. Ela também desativa o esmaecimento suave de entrada e saída dos ícones e rótulos do mapa. No Android, essa configuração fica nas [Configurações globais](../personal/global-settings.md#battery-saving-mode).
- **Usar ícones 3D de posição de localização** (*iOS*). Permite selecionar um ícone 3D para o [ícone de Minha localização](../personal/profiles.md#my-location-appearance).
- **Simular dados OBD** (*Android* / *iOS*). Permite a simulação do uso do [scanner OBD](./vehicle-metrics.md).
- **<Translate android="true" ids="trace_rendering"/>** (*Android* / *iOS*). Exibe o desempenho de renderização e navegação.
- **<Translate android="true" ids="show_debug_tile"/>** (*Android* / *iOS*). Exibe informações de depuração da rasterização de tiles.
- **Desativar camadas do mapa** (*Android*). Desativa todas as camadas do mapa sobre o mapa vetorial (requer reinício).
- **Buffer do Logcat** (*Android*). Verifique e compartilhe registros detalhados do aplicativo.  
- **Mostrar aviso sobre a tecla pressionada** (*Android*). Exibe uma mensagem sobre a tecla.
- **<Translate android="true" ids="write_bearing"/>** (*Android*). <Translate android="true" ids="write_bearing_description"/>. O rumo é a direção da bússola da sua posição atual até o destino pretendido. Afeta a *[gravação de trilhas](../plugins/trip-recording.md)*.  
- **<Translate android="true" ids="write_heading"/>** (*Android*). <Translate android="true" ids="write_heading_description"/>. A orientação é a direção da bússola da sua posição atual em relação ao norte verdadeiro. Esta opção é ativada por padrão. Afeta a *[gravação de trilhas](../plugins/trip-recording.md)*.
- **<Translate android="true" ids="enable_msaa"/>** (*Android*) / **<Translate ios="true" ids="enable_msaa_carplay"/>** (*iOS*). Ativa o antisserrilhamento multiamostra para suavizar a renderização do mapa. Melhora a qualidade visual do [ícone de Minha localização](../personal/profiles.md#my-location-appearance) e da linha da rota, reduzindo bordas pixeladas. No Android, esta opção afeta a renderização do mapa no dispositivo e ao usar o [Android Auto](../navigation/auto-car.md). No iOS, aplica-se apenas ao [CarPlay](../navigation/car-play.md).


### Teste de aplicativo {#application-testing}

- **Simular primeira inicialização do aplicativo** (*Android*). Define o indicador de primeira inicialização do aplicativo, mantendo todas as outras configurações inalteradas.  
- **Testar avisos de voz** (*Android*). Selecione uma voz e teste reproduzindo os anúncios.
- **<Translate ios="true" ids="show_touches"/>** (*iOS*). Destaca os toques na tela com indicadores visuais.
- **Barra de status transparente** (*Android*). O mapa fica visível sob a barra de status.  
- **Mostrar banner da versão gratuita** (*Android*). Exibe o banner da versão gratuita mesmo na versão paga.  
- **Mostrar informações de depuração** (*Android*). Exibe informações gráficas sobre o posicionamento de cada texto no mapa.
- **Permitir exibição por cima** (*Android*). Permite que os textos do mapa sejam exibidos uns sobre os outros.


### Algoritmos Internos {#internal-algorithms}

- **Modo seguro** (*Android*). Executa o OsmAnd sem a biblioteca nativa em C++, usando implementações em Java para a renderização do mapa e o cálculo de rotas. O aplicativo muda para este modo automaticamente se a biblioteca nativa falhar durante a inicialização, permitindo que ele inicie e continue utilizável. A renderização do mapa e o cálculo de rotas ficam visivelmente mais lentos enquanto o modo seguro estiver ativo.
- **<Translate android="true" ids="use_spatial_search"/>** (*Android* / *iOS*). Usa a [Pesquisa Espacial](../search/search-all.md#spatial-search) para consultas de POI e endereços. Esta opção é ativada por padrão. Desative-a para usar o mecanismo de pesquisa padrão. No iOS, esta opção fica na seção *<Translate ios="true" ids="shared_string_search"/>*.


### Configurações de memória {#memory-settings}

:::caution Somente Android
:::  

- A opção **Memória alocada para roteamento** permite determinar a quantidade de memória alocada para o cálculo de rotas longas. Você pode usar esta opção se o [Roteamento padrão A*](../navigation/guidance/navigation-settings.md#development-settings) estiver selecionado nas *Configurações de navegação*.

***Cálculo de rotas extralongas:***

- Uma alocação de memória maior pode afetar o desempenho de outros aplicativos.
- [Cálculo de rotas de 50 km para pedestres](../troubleshooting/navigation.md#calculation-of-50-km-routes-for-pedestrians)

- **Memória Java** mostra quanta memória Java o aplicativo usa e abre as ferramentas de histograma de heap: *Coletar e analisar agora*, *Compartilhar relatório* e *Coletar com uso elevado* (desativado por padrão). Consulte [Histograma de Heap para Problemas de Memória](../troubleshooting/crash-logs.md#heap-histogram-for-memory-problems-android) para saber quando usá-las.


### Informações e Estatísticas {#info-and-statistics}

:::caution Somente Android
:::  

- **Memória alocada**. Exibe a memória do sistema alocada para o aplicativo OsmAnd.  
- **Memória nativa total**. Exibe a quantidade total de memória nativa alocada para o aplicativo, incluindo a memória proporcional.  
- **Informações de A-GPS**. Indica quando os dados de A-GPS foram baixados pela última vez.  
- **Informações de dia/noite**.  Indica os horários de nascer e pôr do sol de hoje.  
- **Estatísticas de energia (média de 1 / 5 / 15 minutos)**. Exibe o nível da bateria por minuto (%) e o consumo médio de energia (mAh) em intervalos de 1, 5 e 15 minutos.  
- **Estatísticas de renderização (média de 1 / 5 / 15 minutos)**. Mostra estatísticas de renderização, incluindo FPS nos últimos 1 mil quadros, e médias de CPU (tiles), CPU (tempo ocioso) e CPU (espera) em intervalos de 1, 5 e 15 minutos.  

**Botão:**

- **Redefinir configurações do plugin para o padrão**. Redefine todas as configurações do plugin para seus valores padrão.

    ![Configurações de Desenvolvimento Android](@site/static/img/plugins/development/devplugin_stat_and.png)


## Widget FPS de Renderização do Mapa {#map-rendering-fps-widget}

:::info  Importante
Os widgets de desenvolvedor do OsmAnd só podem ser adicionados à tela quando o plugin de desenvolvimento do OsmAnd está ativado.  
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Ir para: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate android="true" ids="map_widget_left,developer_widgets,map_widget_rendering_fps"/>*

![Widget de FPS de desenvolvimento 1](@site/static/img/plugins/development/dev_widgets_fps_1.png) ![Widget de FPS de desenvolvimento 2](@site/static/img/plugins/development/dev_widgets_fps_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Ir para: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate ios="true" ids="map_widget_left,developer_widgets,map_widget_rendering_fps"/>*  

![Widget de desenvolvimento iOS 2](@site/static/img/plugins/development/dev_widgets_ios_fps_2.png)

</TabItem>

</Tabs>  

O [Widget de FPS](../widgets/info-widgets.md#map-rendering-fps) mostra a rapidez com que o mapa e seus elementos são exibidos e atualizados. O valor numérico é indicado em quadros por segundo (FPS).


## Widgets de Posição da Câmera {#camera-position-widgets}

:::info  Importante
Os widgets de desenvolvedor do OsmAnd só podem ser adicionados à tela quando o plugin de desenvolvimento do OsmAnd está ativado.  
:::

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

Ir para: *<Translate android="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate android="true" ids="map_widget_left,developer_widgets"/>*  

![Widgets de posição da câmera 1](@site/static/img/plugins/development/dev_widgets_camera.png) ![Widgets de posição da câmera 2](@site/static/img/plugins/development/dev_widgets_camera_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

Ir para: *<Translate ios="true" ids="shared_string_menu,layer_map_appearance,map_widget_right"/> / <Translate ios="true" ids="map_widget_left,developer_widgets"/>*

![Widgets de posição da câmera 1](@site/static/img/plugins/development/dev_widgets_camera_ios.png) ![Widgets de posição da câmera 2](@site/static/img/plugins/development/dev_widgets_camera_2_ios.png)

</TabItem>

</Tabs>  

Você pode usar os [widgets de posição da câmera](../widgets/info-widgets.md#camera-widgets) para dar ao mapa do OsmAnd uma aparência realista e corresponder a fotos da Terra tiradas tanto de cima quanto do espaço.  


### Inclinação da câmera {#camera-tilt}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Widget de inclinação da câmera Android 1](@site/static/img/plugins/development/developer_widg_cam_tilt_1.png) ![Widget de inclinação da câmera Android 2](@site/static/img/plugins/development/developer_widg_cam_tilt_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Widget de inclinação da câmera ios 1](@site/static/img/plugins/development/developer_widg_cam_tilt_ios_1.png) ![Widget de inclinação da câmera ios 2](@site/static/img/plugins/development/developer_widg_cam_tilt_ios_2.png)  

</TabItem>

</Tabs>  

O widget de Inclinação da câmera exibe a inclinação entre o vetor central de visão da câmera (observador) e um solo plano imaginário da Terra. O valor padrão é 90 graus (sem inclinação).  

:::note  
A inclinação da câmera é alterada movendo a câmera (observador), enquanto o ponto central no mapa (para o qual estamos olhando) permanece o mesmo. A distância até ele (na prática, o zoom) não muda.
Ao mesmo tempo, devido ao movimento imaginário do observador, a distância da câmera até a superfície muda.
:::


### Elevação da Câmera {#camera-elevation}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Widget de elevação da câmera Android 1](@site/static/img/plugins/development/developer_widg_cam_elevation_1.png) ![Widget de elevação da câmera Android 2](@site/static/img/plugins/development/developer_widg_cam_elevation_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Widget de elevação da câmera ios 1](@site/static/img/plugins/development/developer_widg_cam_elevation_ios_1.png) ![Widget de elevação da câmera ios 2](@site/static/img/plugins/development/developer_widg_cam_elevation_ios_2.png)  

</TabItem>

</Tabs>  

O widget de Elevação da câmera mostra a elevação da câmera acima do nível da superfície. A elevação da câmera é indicada em metros / quilômetros.  


### Nível de Zoom {#zoom-level}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Widget de nível de zoom Android 1](@site/static/img/plugins/development/developer_widget_zoom_2_andr.png) ![Widget de nível de zoom Android 2](@site/static/img/plugins/development/developer_widg_zoom_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Widget de nível de zoom ios 1](@site/static/img/plugins/development/developer_widget_zoom_ios_1_ios.png) ![Widget de nível de zoom ios 2](@site/static/img/plugins/development/developer_widget_zoom_ios_2_ios.png)  

</TabItem>

</Tabs>  

O widget tem duas visualizações que são alternadas ao tocar nele:  

- **<Translate android="true" ids="map_widget_zoom_level"/>**. Mostra o nível de zoom atual do mapa.
- **<Translate android="true" ids="map_widget_map_scale"/>**. Mostra a proporção atual entre uma distância no mapa e a distância correspondente na Terra. Exemplos: "1 : 3 000", "1 : 3,3 M" "1: 340 K".  

:::note

- O nível de zoom inicial (0) é o nível em que toda a superfície da Terra (o mapa completo) é exibida na tela, e seu tamanho é de 256 por 256 pixels.  
- Cada nível de zoom seguinte reduz a distância imaginária até o solo em cerca de 2 vezes.

:::

### Distância até o Alvo {#distance-to-target}

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Widget de distância até o alvo 1 Android](@site/static/img/plugins/development/developer_widg_distance_to_target_1.png) ![Widget de distância até o alvo 2 Android](@site/static/img/plugins/development/developer_widg_distance_to_target_2.png)  

</TabItem>

<TabItem value="ios" label="iOS">  

![Widget de distância até o alvo 1 iOS](@site/static/img/plugins/development/developer_widg_distance_to_target_ios_1.png) ![Widget de distância até o alvo 2 iOS](@site/static/img/plugins/development/developer_widg_distance_to_target_ios_2.png)  
</TabItem>

</Tabs>  

O widget de Distância da câmera até o alvo mostra a distância entre a câmera (observador) e o centro do mapa. Essa distância é exibida em metros / quilômetros.  


### Comparação com uma Imagem de Satélite {#comparison-with-a-satellite-imagery}

![Comparação](@site/static/img/plugins/development/comparison.png)

Uma comparação do mapa do OsmAnd com a superfície da Terra revela os seguintes padrões:  

- A distorção máxima é observada em zooms grandes (zoom 6-7 para inclinação da câmera de 90 graus).  
- À medida que a inclinação da câmera diminui (de 90 para 10 graus), a distorção do mapa aumenta.  
- As distorções começam a ser observadas mais cedo em latitudes altas.

A tabela abaixo contém informações sobre a inclinação da câmera, a distância até o alvo e o nível de zoom em que as distorções do mapa do OsmAnd se tornam visíveis. Se a câmera continuar a se afastar do alvo, a distorção observada do mapa do OsmAnd aumentará.  

|Inclinação (90) |Latitude |Zoom máx. |Altura, km |Distorção|  
|-----|-----|-----|-----|-----|
|90|26|6|5500|5%|
|90|50|6|2500|5%|
|90|66|7|1300|5%|
|**Inclinação (60)** |**Latitude** |**Zoom máx.** |**Altura, km** |**Distorção**|
|65|26|8|1100|6.5%|
|65|50|8|800|6.5%|
|65|66|9|630|6.5%|
|**Inclinação (45)** |**Latitude** |**Zoom máx.** |**Altura, km** |**Distorção**|
|45|26|9|350|7.5%|
|45|50|9|320|7.5%|
|45|66|8|210|7.5%|
|**Inclinação (20)** |**Latitude** |**Zoom máx.** |**Altura, km** |**Distorção**|
|20| 26|12|30|10%|
|20| 50|11|30|10%|
|20| 66|11|30|10%|


## Widget de Informações de Memória {#memory-info-widget}

Este widget foi projetado especialmente para você ao usar o OsmAnd, para oferecer uma interação mais conveniente e informativa com o uso de memória do dispositivo. Ele permite monitorar de forma fácil e rápida os diferentes tipos de memória usados pelo aplicativo, o que é especialmente útil ao usar o OsmAnd para navegação. Leia mais sobre o widget no artigo [Widgets de informação](../widgets/info-widgets.md#memory-info).


## Simulação de Trilha GPX {#gpx-track-simulation}

O OsmAnd oferece a possibilidade de simular a localização e o movimento do seu dispositivo usando uma trilha GPX. Para isso, use a opção *<Translate android="true" ids="simulate_location_by_gpx"/>* nas [configurações](#plugin-settings) do plugin de desenvolvimento do OsmAnd:  

- Toque em *<Translate android="true" ids="simulate_location_by_gpx"/>*.  
- Selecione uma trilha para simular a localização e o movimento do dispositivo.
- Selecione a velocidade de simulação do movimento.
- Toque no botão Iniciar.  

<Tabs groupId="operating-systems" queryString="current-os">

<TabItem value="android" label="Android">  

![Configurações de Desenvolvimento Android](@site/static/img/plugins/development/simulate_position_andr_1.png) ![Configurações de Desenvolvimento Android](@site/static/img/plugins/development/simulate_position_andr_2.png)

</TabItem>

<TabItem value="ios" label="iOS">  

![Configurações de Desenvolvimento iOS](@site/static/img/plugins/development/development_plugin_choose_track_1_ios.png) ![Configurações de Desenvolvimento iOS](@site/static/img/plugins/development/development_plugin_choose_track_ios.png)  

</TabItem>

</Tabs>  

Após executar a simulação, você verá na tela principal do aplicativo que a marca de navegação se move de acordo com a trilha GPX. Toque no [botão de minha posição](../map/interact-with-map.md#my-position-and-zoom) para sincronizar *Minha localização* (geolocalização simulada do dispositivo) com o centro do mapa.  
Para interromper a simulação do movimento do seu dispositivo, volte às [configurações](#plugin-settings) de desenvolvimento do OsmAnd e toque em **parar** na opção **simular sua posição**.

- *<Translate android="true" ids="simulate_location_by_gpx"/>* também pode ser acessado pelo **[menu de Ações rápidas](../widgets/quick-action.md#navigation)**.
- A velocidade do movimento da localização durante a simulação pode ser definida igual à velocidade gravada (1), ou mais rápida (x2, x3, x4).
- Você também pode simular o movimento ao longo de uma trilha GPX a partir do [menu de navegação](../navigation/setup/route-navigation.md#simulated-navigation) sem ativar o plugin de desenvolvimento do OsmAnd. Nesse caso, sua localização não será sincronizada com a trilha.


## Artigos Relacionados {#related-articles}

- [Interagir com o Mapa](../../user/map/interact-with-map.md)
- [Configurações Globais](../../user/personal/global-settings.md)
- [Mapas Vetoriais (Estilos de Mapa)](../../user/map/vector-maps.md)