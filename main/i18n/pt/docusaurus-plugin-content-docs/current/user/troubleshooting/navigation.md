---
source-hash: 4c58d782e15692dfeecf9d5e40d30dd5b5184e21f753e45ac1e269bc61bfd510
sidebar_position: 3
title: Navegação
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';
import InfoIncompleteArticle from '@site/src/components/_infoIncompleteArticle.mdx';

## Cálculo de rota {#route-calculation}

### O cálculo da rota é lento {#route-calculation-is-slow}

*Android*. O OsmAnd usa dois **mecanismos de roteamento offline** diferentes: um *mecanismo baseado em Java* e um *mecanismo Nativo (C++)*.

- O *mecanismo baseado em Java* é usado no [Modo seguro](../plugins/development.md#overview), mas é aproximadamente 10 vezes mais lento que o mecanismo nativo. Ele também tem limitações rigorosas de memória, o que pode causar erros como *Memória insuficiente para calcular*. Se você encontrar esse problema, acesse *Plugins → Desenvolvimento OsmAnd → Configurações →* [*Modo seguro*](../plugins/development.md#overview) e verifique se essa opção está desativada.
- O *mecanismo Nativo (C++)* oferece melhor desempenho, mas sua eficiência depende da memória e da capacidade do processador do seu dispositivo. Em geral, o roteamento nativo funciona bem para rotas com menos de 300 km, com tempos de cálculo que variam de 15 segundos a 4 minutos. Se o processo demorar mais de 4 minutos, é aconselhável interrompê-lo, pois o aplicativo pode travar.


### Rotas incorretas ou quebradas {#incorrect-or-broken-routes}

Às vezes, o OsmAnd pode exibir resultados de navegação inesperados. Em vez de seguir a rede viária, a rota pode aparecer como uma linha reta pontilhada até um ponto sem relação, ou a navegação pode falhar completamente. Isso geralmente indica que não é possível calcular uma rota até o local selecionado com a configuração atual. Problemas semelhantes foram relatados por usuários no [Reddit](https://www.reddit.com/r/OsmAnd/comments/1lu45u2/navigation_problems/) e em [outros tópicos](https://www.reddit.com/r/OsmAnd/comments/1l9233e/navigation_bug_in_certain_countries/).

**Causas:**

- Mapas desatualizados ou duplicados. Mapas com datas de atualização diferentes ou duplicados podem interromper a conectividade (especialmente entre regiões/fronteiras).
- Configurações de perfil danificadas. Perfis personalizados/modificados (por exemplo, Bicicleta) podem causar um comportamento inconsistente.
- Incompatibilidade entre mecanismos de roteamento: mecanismos diferentes (HH × Java vs. HH × C++) podem processar os mesmos mapas de maneiras diferentes.

**Soluções:**

1. Redefina seu perfil.
- Abra *Menu* → *Configurações* → *Perfil do aplicativo (perfil de navegação)*.
- Selecione *Restaurar para o padrão*.

2. Remova e reinstale os mapas.
- Abra *Menu* → *Mapas e recursos* → *Local* e exclua todos os mapas das regiões afetadas.
- Em seguida, acesse *Menu* → *Mapas e recursos* → *Downloads* e baixe os mapas novamente.
- Opcionalmente, verifique *Menu* → *Mapas e recursos* → *Atualizações* para garantir que todas as regiões tenham a mesma data de atualização.

3. Troque o mecanismo de roteamento.
- Ative o plugin: *Menu* → *Plugins* → *Desenvolvimento OsmAnd*.
- Em seguida, abra *Menu* → *Configurações* → *Perfil do aplicativo* → *Configurações de navegação* → *Parâmetros de rota* → *Desenvolvimento* → *Tipo de roteamento* e alterne *HH × C++* ↔ *HH × Java* (você também pode experimentar A* clássico ou A* 2 fases).

4. Como último recurso.
- Reinstale o aplicativo e baixe os mapas novamente (ajuda quando conflitos ocultos persistem).


### Como calcular rotas com mais de 250 km? {#how-to-calculate-routes-longer-than-250km}

1. Se o aplicativo não mostrar uma rota após 7 a 8 minutos de cálculo, considere [adicionar pontos intermediários](../navigation/setup/route-navigation.md#route-recalculation) (escolha, por exemplo, locais em autoestradas). De 3 a 4 pontos intermediários serão suficientes para calcular até mesmo rotas de 1000 km.

2. Em dispositivos topo de linha, você pode aumentar a memória para 512 MB ou 1024 MB - [Memória alocada no dispositivo](../plugins/development.md#memory-settings).

3. Na versão para Android, você pode criar um Perfil de navegação com roteamento online ou de terceiros (BRouter). Leia mais sobre isso [aqui](../navigation/routing/brouter.md).

### Cálculo de rotas de 50 km para pedestres {#calculation-of-50-km-routes-for-pedestrians}

Se você estiver usando o perfil **A pé** no OsmAnd, o aplicativo pode travar ao calcular rotas com mais de 50 km. Esse problema ocorre especificamente quando o [**Roteamento padrão A***](../navigation/guidance/navigation-settings.md#development-settings) está selecionado nas configurações de navegação. Vários fatores podem contribuir para esse problema:

- O comprimento da rota excede 50 km.
- O número de pontos diretos na rota é superior a 1 milhão.
- Você está usando um dispositivo móvel para calcular a rota, o que não é recomendado para rotas desse comprimento. Considere usar a versão web para obter melhor desempenho.

Para evitar travamentos com rotas de distâncias semelhantes, você pode mudar para outros tipos de perfil, como **Bicicleta**.


## A rota calculada não parece correta {#the-calculated-route-does-not-seem-correct}

Para investigar problemas com rotas erradas ou não ideais, abra uma nova publicação nas [discussões do GitHub](https://github.com/osmandapp/OsmAnd/discussions) ou um [issue no GitHub](https://github.com/osmandapp/Osmand/issues) e informe, da forma mais detalhada possível, o seguinte:

- Qual versão do OsmAnd você está usando e em qual dispositivo?
- Você usa os mapas offline disponíveis para download no aplicativo OsmAnd ou mapas online (tiles / raster)?
- Se você usa mapas offline, informe o nome exato do arquivo de mapa em que o problema de roteamento ocorre e a data da edição dele.
- Informe se você usou o roteamento offline integrado do OsmAnd ou algum provedor de roteamento online, como YOURS, OpenRouteService ou OSRM.
- Qual perfil de roteamento está selecionado no aplicativo OsmAnd (carro, bicicleta ou pedestre)?
- Especifique com a maior precisão possível os pontos de partida e de chegada da sua rota. Se possível, informe o nome da cidade e da rua de cada um. Um [Permalink](https://wiki.openstreetmap.org/wiki/Permalink) do openstreetmap.org também pode ajudar.
- Informe qual rota você esperava e como o OsmAnd a traça.

## Informações da estrada {#road-information}

### Por que alguns avisos de radar de velocidade podem não ser acionados {#why-some-speed-camera-warnings-may-not-be-triggered}

Por causa dos geodados obtidos do projeto OpenStreetMap, atualmente há dois métodos de integração dos radares de velocidade nos dados brutos do OSM:

- Um ponto (chamado de "node" na terminologia do OSM) de uma via é marcado com `highway=speed_camera`; veja o wiki do OSM em [highway=speed_camera](https://wiki.openstreetmap.org/wiki/Tag%3Ahighway%3Dspeed_camera)
- Um grupo de elementos de dados do OSM é reunido em uma chamada "relation" (relação), que contém mais elementos do que um único node para descrever a direção coberta pelo radar. Veja [Relation:enforcement](https://wiki.openstreetmap.org/wiki/Relation:enforcement).

O OsmAnd é compatível com os dois métodos. Os avisos de radar de velocidade podem ser acionados tanto para câmeras mapeadas com `highway=speed_camera` quanto para câmeras definidas por meio de uma relação `enforcement`.

Se o node de um radar de velocidade estiver posicionado diretamente sobre a estrada, a tag `highway=speed_camera` é suficiente para que o OsmAnd o detecte e exiba avisos.

Se a câmera estiver mapeada ao lado da estrada, e não sobre ela, deve estar conectada à estrada por meio de uma relação `enforcement`. Caso contrário, o OsmAnd pode não associar a câmera à estrada, e o aviso não será acionado.


## Navegação por voz {#voice-navigation}

### Por que devo usar uma voz TTS em vez de uma voz gravada? {#why-should-i-use-a-tts-voice-instead-of-a-recorded-voice}

As vozes **Text-to-Speech (TTS)** geram instruções faladas dinamicamente, o que permite pronunciar nomes de ruas, nomes de lugares e números de rodovias. Já as **vozes gravadas** são limitadas a frases pré-gravadas e não conseguem pronunciar nomes ou números específicos.

*Vantagens do TTS sobre vozes gravadas:*

- Pronuncia nomes de ruas e informações dinâmicas.
- É atualizado regularmente com novos recursos.
- Oferece mais flexibilidade para a navegação.

Para usar o TTS no OsmAnd, seu dispositivo precisa ter um **mecanismo TTS** instalado. Muitos dispositivos já vêm com um mecanismo TTS pré-instalado, mas outros podem ser instalados manualmente, se necessário. [Lista de mecanismos TTS e idiomas compatíveis para Android](https://accessibleandroid.com/list-of-languages-with-available-tts-engines-on-android/).

Para instruções detalhadas sobre como configurar e ajustar as Instruções de voz, consulte: [Guia de configuração da navegação por voz](../navigation/guidance/voice-navigation.md).

### O TTS não funciona corretamente? Siga estas etapas para corrigi-lo {#tts-does-not-function-properly-follow-these-steps-to-fix-it}

Os problemas com o **Text-to-Speech (TTS)** geralmente estão relacionados às **configurações do sistema Android**, e não ao aplicativo OsmAnd em si.  

1. Verifique se há um mecanismo TTS instalado.

    - Abra no dispositivo *Configurações → Acessibilidade → Saída de conversão de texto em voz*. Para mais informações, consulte o [guia oficial do Google](https://support.google.com/accessibility/android/answer/6006983).
    - Verifique se há um **mecanismo TTS** instalado (por exemplo, Google TTS, Samsung TTS, Pico).
    - Se nenhum mecanismo TTS estiver disponível, instale um pela Google Play Store ou pelos serviços do fabricante do seu dispositivo.
    - Escolha o mecanismo TTS de sua preferência e verifique se ele está ativado.
    - [Lista de mecanismos TTS e idiomas compatíveis.](https://accessibleandroid.com/list-of-languages-with-available-tts-engines-on-android/)

2. Verifique as configurações de idioma do TTS.

    - Selecione o idioma que você deseja usar em *Configurações do Android → Saída de conversão de texto em voz*.
    - Toque em *Tocar* (ou *Ouvir um exemplo*, dependendo do seu dispositivo) para testar se o mecanismo TTS está funcionando.
    - Se você não ouvir nada, atualize ou reinstale o mecanismo TTS.

3. Ajuste as configurações de navegação por voz do OsmAnd.

    - Abra *OsmAnd → Menu → Configurar perfil → Configurações de navegação → Instruções de voz*.
    - Selecione um *Idioma → TTS* compatível.
    - Teste as instruções de voz acessando *Menu → Plugins → Ativar Desenvolvimento OsmAnd → Configurações → Testar comandos de voz*.

#### Etapas adicionais {#additional-steps}

- *Atualize o Google TTS*. Abra a Google Play Store, pesquise **Google Text-to-Speech** e atualize-o.  
- *Simule a navegação*. Toque em *Botão Navegação → Configurações → Simular navegação* para verificar se as instruções de voz são reproduzidas.  
- *Reinstalar OsmAnd*:  
   - **Faça backup das configurações:** *Menu → Configurações → Exportar para o arquivo*.  
   - Desinstale o OsmAnd e reinstale-o pela loja de aplicativos.  
   - Restaure as configurações: *Menu → Configurações → Importar arquivo*.

Para mais soluções de problemas, visite:

- [Guia de navegação por voz](../navigation/guidance/voice-navigation.md)  
- [Importar/Exportar configurações](../personal/import-export.md)  


## Outros {#other}

### A navegação para quando a tela está desligada {#navigation-stops-while-screen-is-off}

- [O mesmo problema](../troubleshooting/track-recording-issues.md#overview) ocorre com a gravação de trilhas em segundo plano.