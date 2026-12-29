---
source-hash: 26e431e3610f66aa4ec61a74e1ce1e920f6146542cfa39555d64c8a1855707c1
sidebar_position: 11
sidebar_label: Viagens
title: Viagens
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


## Visão Geral {#overview}

Viagens no Planejador Web mostra um mapa de calor de traços GPS públicos enviados ao OpenStreetMap e permite abrir cada trilha por trás dele. Quanto mais brilhante a linha, mais trilhas passam por aquele lugar. Você pode filtrar as trilhas por atividade e data de envio, encontrar as trilhas que passam por qualquer ponto do mapa, ver seus detalhes e baixá-las como arquivos GPX.

Viagens é gratuito e funciona sem uma conta OsmAnd. O login é necessário apenas para salvar uma trilha no OsmAnd Cloud ou para informar um erro em uma trilha.

![Mapa de calor de Viagens](@site/static/img/web/travel_heatmap.webp)


## Como Abrir {#how-to-open}

Abra *Menu → Viagens* em [osmand.net/map](https://osmand.net/map/), ou acesse diretamente [osmand.net/map/travel](https://osmand.net/map/travel/).

O endereço da página mantém as atividades selecionadas, o período, os filtros, a trilha aberta e a posição do mapa, para que você possa compartilhar um link para a mesma visualização.


## Atividade e Data {#activity-and-date}

- **Atividade** — as atividades cujas trilhas são mostradas no mapa de calor. *Todas as atividades*, *A pé + ciclismo* e *Sem motor* selecionam conjuntos típicos com um clique. Abaixo deles estão os grupos de atividades: *Direção*, *Motociclismo*, *A pé*, *Esportes de inverno*, *Ciclismo*, *Esportes aéreos*, *Esportes aquáticos* e *Outros*. Expanda um grupo para selecionar atividades individuais, por exemplo, *Mountain bike* em *Ciclismo*. Grupos e atividades sem trilhas na visualização atual do mapa ficam esmaecidos.
- **Data** — dois controles deslizantes definem o intervalo de meses em que as trilhas foram enviadas ao OpenStreetMap. O mapa de calor é atualizado enquanto você arrasta um controle.

Quando você abre Viagens, todas as atividades de todo o período são mostradas. O botão **Redefinir para o padrão** na parte superior do painel seleciona *A pé + ciclismo* nos últimos 10 anos.

![Lista de atividades de Viagens](@site/static/img/web/travel_activity.webp)

### Trilhas Nesta Visualização do Mapa {#tracks-in-this-map-view}

Abaixo dos filtros, o painel mostra quantas trilhas há na visualização atual do mapa, por exemplo, **3 245 de 5 522 trilhas aqui**. O primeiro número conta as trilhas das atividades selecionadas no período selecionado. O segundo conta as trilhas das mesmas atividades em todas as datas. A linha abaixo lista os maiores grupos de atividades, por exemplo, *Direção 2 298 · Ciclismo 471*, e *+3 mais* mostra quantos outros grupos têm trilhas na visualização.

Clique neste bloco para abrir *Trilhas nesta visualização do mapa*: cada grupo de atividades na visualização, com uma barra e o número de trilhas. Selecione ou desmarque um grupo aqui para alterar o filtro de atividade, ou expanda-o para ver atividades individuais.

![Trilhas nesta visualização do mapa](@site/static/img/web/travel_tracks_in_view.webp)


## Aparência {#appearance}

O botão **Aparência** (ícone de paleta) na parte superior do painel abre as configurações do mapa de calor. Elas são salvas no seu navegador, e o botão de redefinição no painel Aparência as retorna ao padrão.

- **Algoritmo** — *Suave* desenha linhas suaves, *Linhas finas e nítidas (zoom baixo)* mantém as linhas nítidas quando o mapa está afastado, *Células brutas* mostra a grade de células do mapa a partir da qual o mapa de calor é construído.
- **Cores** — a paleta de cores do mapa de calor: *Turbo* (padrão), *Vívida (mapa claro)*, *Quente (mapa escuro)* e *Azul (mapa escuro)*.
- **Escala** — *Equalizada* distribui as cores uniformemente entre as trilhas na visualização, de modo que lugares com 1, 2 e 3 trilhas recebem cores diferentes. *Logarítmica* usa uma escala logarítmica.
- **Mapa cinza** — mostra um mapa base cinza sob o mapa de calor.
- **Largura** e **Brilho** — a largura e o brilho das linhas. Não disponíveis para *Células brutas*.
- **Opacidade** — a opacidade do mapa de calor.
- **Mín. de trilhas por célula** — o número mínimo de trilhas necessário para desenhar um lugar no mapa de calor. Com *1*, todas as trilhas são mostradas. Valores maiores deixam apenas os percursos usados por muitas pessoas.

![Aparência de Viagens](@site/static/img/web/travel_appearance.webp)


## Encontrar Trilhas no Mapa {#find-tracks-on-the-map}

Clique em qualquer lugar do mapa para ver as trilhas que passam ali. Um círculo de busca aparece nesse ponto, e o painel lista as trilhas que o cruzam, por exemplo, *16 trilhas (raio 443 m)*. As trilhas encontradas são desenhadas no mapa nas cores de suas atividades.

- **Mover o círculo** — arraste-o pelo mapa.
- **Alterar o raio** — arraste a alça na borda do círculo. Uma dica mostra o raio, de 10 m a 50 km. Quando você solta a alça, a lista é atualizada.
- **Remover o ponto** — clique em **✕** no cabeçalho da lista.

Cada trilha da lista mostra seu nome, distância, velocidade média, número de pontos, atividade, a data em que foi enviada ao OpenStreetMap e um link para seu ID OSM. O botão de ordenação no cabeçalho da lista ordena as trilhas por nome, distância, data ou duração. Por padrão, as trilhas mais recentes são mostradas primeiro.

Se muitas trilhas passarem pelo círculo, o painel pede que você aproxime o mapa e clique novamente, ou que selecione menos atividades ou meses. Com um raio grande, apenas as trilhas mais próximas são listadas.

![Círculo de busca e lista de trilhas de Viagens](@site/static/img/web/travel_search.webp)

### Filtros {#filters}

**Nota:** O botão **Filtros** (ícone de engrenagem) fica disponível depois que você clica em um ponto no mapa. Um ponto no botão significa que alguns filtros diferem do padrão.

Os filtros se aplicam às trilhas encontradas ao redor do ponto:

- **Raio** — *Automático (pelo zoom)* ou um raio fixo de 100 m a 50 km.
- **Filtros de tags** — mostram apenas trilhas com as tags que você inserir. *Corresponde a qualquer tag* mantém as trilhas com pelo menos uma das tags, *Contém todas as tags* mantém as trilhas com todas elas.
- **Filtros avançados** — intervalos para *Distância*, *Distância máx. entre pontos*, *Velocidade*, *Velocidade máxima*, *Intervalo de tempo* e *Pontos de passagem*. Os limites dos controles deslizantes seguem as trilhas encontradas ao redor do ponto.
- **Mostrar ícones de início e fim** — marca o início e o fim das trilhas encontradas no mapa.

O botão de redefinição no painel Filtros retorna os filtros ao padrão.

![Filtros de Viagens](@site/static/img/web/travel_filters.webp)


## Detalhes da Trilha {#track-details}

Selecione uma trilha na lista para abri-la. A trilha é mostrada no mapa, e o painel exibe suas informações nas abas *Visão geral* e *Pontos*:

- Pontos, distância, tempo, velocidade (mín/média/máx), tempo em movimento, subida/descida e elevação (mín/média/máx).
- Um gráfico de elevação, velocidade e inclinação.
- Descrição, atividade, ID OSM (um link para a trilha no OpenStreetMap) e a data em que foi adicionada.

Botões na parte superior do cartão da trilha:

- **Baixar** — baixa o arquivo GPX original.
- **Salvar na Nuvem** — salva a trilha no seu [OsmAnd Cloud](../personal/osmand-cloud.md). Disponível após o login.

![Detalhes da trilha em Viagens](@site/static/img/web/travel_track_details.webp)


## Informar um Erro {#report-a-mistake}

**Nota:** Para enviar uma avaliação, faça login na sua conta OsmAnd. As avaliações de outros usuários são visíveis sem login.

Na parte inferior do cartão da trilha, a seção **Notou um erro?** mostra as avaliações já enviadas sobre essa trilha. Para adicionar a sua:

1. Em **O que está errado?**, escolha *A trilha está correta*, *Atividade errada*, *Gravação de GPS ruim*, *A linha se desvia do percurso real*, *Desenhada ou planejada, não gravada* ou *Não é uma trilha real*.
2. Opcionalmente, escolha a **Atividade real** e adicione um **Comentário**.
3. Clique em **Adicionar**.

Após o envio, você pode alterar sua avaliação com **Atualizar** ou removê-la com **Excluir minha avaliação**. As avaliações ajudam a melhorar a forma como as trilhas são atribuídas às atividades.

![Informar um erro em Viagens](@site/static/img/web/travel_feedback.webp)


## Fontes das Trilhas {#track-sources}

Viagens mostra apenas traços GPS públicos do OpenStreetMap. As trilhas gravadas no OsmAnd não são adicionadas automaticamente. Para adicionar sua trilha, envie-a ao OpenStreetMap a partir do aplicativo ([Enviar trilha GPS](../plugins/osm-editing.md#upload-gps-track)). O painel também contém links para a página de traços GPS do OpenStreetMap e para estas instruções (*Traços GPS do OpenStreetMap · Como enviar*).


## Artigos Relacionados {#related-articles}

- [Introdução ao Planejador Web](./web-overview.md)
- [Trilhas](./web-tracks.md)
- [Edição no OpenStreetMap](../plugins/osm-editing.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)