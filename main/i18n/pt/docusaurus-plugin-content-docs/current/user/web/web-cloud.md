---
source-hash: d42f7501a0b6bab8d26355d55d1445bb8085360cd004088dfb22a56389cce3b0
sidebar_position: 2
sidebar_label: Conta
title: Conta OsmAnd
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

Fazer login com uma conta OsmAnd transforma o [OsmAnd Web Planner](https://osmand.net/map) de um simples visualizador de mapas em seu espaço de trabalho pessoal. A mesma conta que você usa no aplicativo móvel conecta o site aos seus dados e compras do **OsmAnd Cloud**, para que você possa acessar seu conteúdo salvo e assinaturas em um único lugar na web.


## Autorização {#authorization}

### Inscrever-se {#sign-up}

Para acessar os recursos do OsmAnd Web, você precisa criar uma conta. Use o fluxo de Inscrição:

- Vá para o [**OsmAnd Map Portal**](https://osmand.net/map).
- Abra o menu **Conta**.
- Selecione **Criar nova conta**. A caixa de diálogo Criar nova conta é aberta.
- No campo **E-mail**, insira o endereço de e-mail que você deseja usar para sua conta OsmAnd e clique em **Continuar**.
- Um código de verificação é enviado para este endereço de e-mail. Verifique sua caixa de entrada (e a pasta de spam, se necessário).
- Na próxima caixa de diálogo, insira o Código de verificação e clique em **Continuar** para confirmar seu e-mail. Se você não recebeu o código, use o link **Não recebi o código de verificação** e siga as instruções.

Após o código ser verificado, sua conta web é criada e você é logado automaticamente.

![Cadastro na web](@site/static/img/web/web_sign_up.png) ![Cadastro na web](@site/static/img/web/web_ver_code.png)


### Login {#login}

Se você já tem uma conta OsmAnd, você pode fazer login no [**OsmAnd Map Portal**](https://osmand.net/map) com o mesmo e-mail e senha. Vá para o **menu Conta** e escolha a opção **Entrar**. Na caixa de diálogo que se abre, insira o endereço de e-mail vinculado à sua conta OsmAnd, digite sua senha e selecione **Continuar**. Após um login bem-sucedido, o painel Conta OsmAnd é aberto e você pode trabalhar com seus dados, compras e configurações.


## Gerenciando a Conta {#managing-account}

### Meus Dados {#my-data}

Você pode baixar backups que foram criados e sincronizados do seu dispositivo móvel via **OsmAnd Cloud**.  
Vá para: *Menu geral → Conta → Meus dados (OsmAnd Cloud) → Baixar tudo*

Esta seção exibe:

- O número de arquivos armazenados na sua nuvem.
- Volume total de armazenamento usado.
- Espaço de armazenamento em nuvem disponível.

> 💡 Apenas backups criados em dispositivos onde o **OsmAnd Cloud** está ativado aparecerão aqui.

Se você quiser salvar uma cópia de todos os seus dados, use **Baixar tudo**. Isso abre uma caixa de diálogo onde você pode:

- Selecionar quais dados exportar (por exemplo, *Meus lugares, Configurações, Recursos, Mapas*),
- Escolher o formato de exportação (*ZIP ou OSF*).
- Ver uma estimativa do tamanho e tempo de download.

Clique em **Baixar backup** para iniciar a exportação e salvar o arquivo no seu computador.

![Conta Web](@site/static/img/web/web_download_all.png)

### Pagamentos e Compras {#payments-and-purchases}

Esta seção mostra todos os produtos e assinaturas vinculados à sua conta OsmAnd. Para abri-la,  
Vá para: *Menu geral → Conta → Pagamentos e Compras*

Aqui você pode ver uma lista de todas as compras associadas ao seu e-mail:
- Planos gratuitos e pagos (como OsmAnd Start ou **OsmAnd Pro**).
- Produtos de compra única (por exemplo, **Maps+** ou edições especiais).
- Assinaturas que são renovadas mensal ou anualmente.

Produtos de compra única que não são mais válidos, por exemplo, compras reembolsadas, e assinaturas que expiraram há mais de um mês não são mostrados na lista.

Para cada item, a lista mostra:
- Nome e ícone do produto.
- Tipo – assinatura mensal, assinatura anual ou pagamento único.
- Status – *Ativo, Expirado ou Cancelado*.
- Informações de data.

Se você clicar em um produto na lista, a página de detalhes é aberta. Lá você pode ver onde o produto foi comprado (*Google Play, Apple App Store, Huawei AppGallery, Amazon* ou *OsmAnd Web*) e encontrar um link ou instruções sobre como gerenciar ou cancelar a assinatura na loja correspondente. Se o produto foi comprado no OsmAnd Web (FastSpring), a página de detalhes mostra o link **Gerenciar assinatura**, que abre o portal de gerenciamento de conta da FastSpring, onde você pode atualizar a forma de pagamento, cancelar ou reativar a assinatura, alterar o plano ou baixar faturas.

Se não houver compras vinculadas à sua conta ainda, esta seção mostra um estado vazio com a mensagem **Você não tem nenhuma compra** e um botão **Saiba mais** que leva a uma página com planos disponíveis do OsmAnd e opções de upgrade.

Para mais detalhes sobre o uso de suas compras em diferentes plataformas, leia sobre [acesso multiplataforma](../purchases/cross.md).

![Conta Web](@site/static/img/web/web_purchases.png)

### Sincronização do Cloud {#cloud-sync}

A Sincronização do Cloud permite que você acesse os dados que você sincronizou para o **OsmAnd Cloud** diretamente no [Web Map Portal](https://osmand.net/map/). Assim que você fizer login com sua conta OsmAnd Start ou **OsmAnd Pro**, o site exibe os Favoritos, Trilhas e arquivos de backup que você sincronizou anteriormente do seu aplicativo móvel. É uma maneira simples de visualizar seu conteúdo em nuvem em uma tela maior e baixar seus backups sempre que precisar.

Esses itens ficam visíveis no menu logo após você fazer login no site. Para atualizar essas informações, você precisa sincronizar seus dados dos seus dispositivos usando a [ação Sincronizar agora](https://osmand.net/docs/user/personal/osmand-cloud#last-sync) no aplicativo móvel.

A disponibilidade da Sincronização do Cloud depende do tipo da sua conta:
- [OsmAnd Start](https://osmand.net/docs/user/personal/osmand-cloud#osmand-start) – sincroniza [Favoritos](../web/web-favorites.md) e os exibe na web. Os backups dos outros [tipos de dados compatíveis](../personal/osmand-cloud.md#osmand-start), incluindo histórico, marcadores, grupos de itinerário (Android) e Ações rápidas, podem ser baixados em [Meus Dados](#my-data).
- **OsmAnd Pro** – sincroniza [Trilhas](../web/web-tracks.md), Favoritos e [Backups](#my-data), e desbloqueia acesso completo na web aos dados em nuvem.

![Trilha na web](@site/static/img/web/web_track_start.png) ![Trilha na web](@site/static/img/web/web_track_pro.png)

### OsmAnd Cloud {#osmand-cloud}

Quando você está logado, a seção **OsmAnd Cloud** aparece em Menu → Configurações e inclui Alterações e Lixeira.

A opção **Alterações** mostra uma lista cronológica de arquivos armazenados na sua conta **OsmAnd Cloud**. Os itens são agrupados por mês e incluem o nome do arquivo, o tipo de alteração (por exemplo, adicionado, modificado ou excluído), o horário da última atualização e o dispositivo que o criou. Para cada entrada, você pode abrir o menu de três pontos e escolher *Baixar* para salvar o arquivo selecionado no seu computador, ou *Excluir*.

A opção **Lixeira** contém arquivos que foram excluídos do **OsmAnd Cloud**. A lista também é agrupada por mês e mostra quando cada arquivo foi removido e de qual dispositivo. Use o menu de três pontos ao lado de um arquivo para *Baixar* uma cópia, *Restaurar da lixeira* (retornar o arquivo para o **OsmAnd Cloud** para que fique disponível novamente nos seus dados), ou *Excluir imediatamente* para removê-lo permanentemente. Isso ajuda a prevenir perda acidental de dados, enquanto ainda permite liberar espaço de armazenamento em nuvem quando você tem certeza de que um arquivo não é mais necessário. Você também pode limpar todos os itens excluídos de uma vez clicando no ícone da Lixeira no cabeçalho do painel Lixeira. Isso abre a caixa de diálogo **Esvaziar lixeira**, onde você confirma a exclusão para remover permanentemente todos os arquivos da Lixeira.

![Cloud na web](@site/static/img/web/web_changes.png) ![Cloud na web](@site/static/img/web/web_trash.png)

### Aplicativos Conectados — Garmin Connect {#connected-apps}

A seção **Aplicativos conectados** permite vincular serviços externos à sua conta OsmAnd. A integração com [Garmin Connect™](https://connect.garmin.com/app/) fornece a sincronização automática de atividades Garmin. Para abri-la, vá para: *OsmAnd Web Map → Conta → Aplicativos conectados*.

A integração com o Garmin Connect está disponível apenas para usuários do [OsmAnd Pro](https://osmand.net/docs/user/purchases/). Se você não tiver uma assinatura Pro ativa, selecionar o item Garmin Connect abrirá a página de Preços.

Para conectar sua conta Garmin Connect™, clique em **Conectar**. Você será redirecionado para a página de autorização da Garmin, onde precisará fazer login e conceder acesso aos seus dados do Garmin Connect™. Durante a autorização, você pode ativar a sincronização de atividades recentes para importar dados dos últimos 30 dias. Atividades com mais de 30 dias não podem ser importadas automaticamente.

Após a conexão, o OsmAnd cria uma pasta dedicada do Garmin Connect na [seção Trilhas](./web-tracks.md) e começa a importar atividades automaticamente. Novas atividades registradas no Garmin Connect™ são adicionadas a esta pasta sem importação manual. A pasta também é sincronizada com os aplicativos móveis do OsmAnd quando o [OsmAnd Cloud](../personal/osmand-cloud.md) está ativado.

O menu do Garmin Connect contém duas seções: **Meus dados** e **Configurações**. Em Meus dados, você pode visualizar o número de atividades sincronizadas, abrir a última atividade recuperada ou abrir a página de Atividades do Garmin Connect™ usando o botão **Ver no Garmin Connect™**. Em Configurações, você pode configurar quais tipos de atividade devem ser sincronizados usando a opção Atividades para sincronizar.

As atividades são agrupadas em categorias como Ciclismo, Caminhada e Corrida, Esportes Aquáticos e Esportes de Inverno e Outros. Tipos de atividade individuais podem ser ativados ou desativados. Por padrão, todos os tipos de atividade suportados são selecionados após a conexão.

Para desconectar sua conta Garmin Connect™, vá para *Configurações → Desconectar* e confirme a ação. As trilhas importadas anteriormente permanecem na pasta Garmin Connect, mas novas atividades não serão mais sincronizadas.

![Garmin Connect](@site/static/img/web/garmin_connect_new.webp) ![Garmin Connect](@site/static/img/web/garmin_connect_2_new.png)


### Aplicativos Conectados — Assistentes de IA {#ai-assistants}

Assistentes de IA, como o Claude, podem trabalhar com seus dados do OsmAnd Cloud quando solicitados. Por exemplo, um assistente pode encontrar um favorito, analisar uma trilha gravada, construir uma rota entre pontos ou salvar uma nova trilha no OsmAnd Cloud. O assistente nunca recebe sua senha do OsmAnd.

Os assistentes de IA estão disponíveis apenas para usuários do [OsmAnd Pro](https://osmand.net/docs/user/purchases/). Se você não tiver uma assinatura Pro ativa, o item **Assistentes de IA** mostra o botão Pro.

O acesso é desativado por padrão. Para permiti-lo, vá para *OsmAnd Web Map → Conta → Aplicativos conectados* e ative o interruptor **Assistentes de IA**.

Para conectar um assistente:

1. No assistente, adicione um conector personalizado com o URL do servidor `https://osmand.net/mcp`.
2. Faça login na sua conta OsmAnd quando o assistente abrir a página do OsmAnd.
3. Na página de permissões, escolha **Visualizar** ou **Editar** para cada grupo de dados e aprove o acesso. Editar inclui Visualizar e fica sempre desativado no início.

Grupos de dados:

- **Conta** — e-mail e status do OsmAnd Pro (somente visualização).
- **Favoritos** — lugares salvos e seus grupos.
- **Trilhas** — trilhas GPX e pastas de trilhas.
- **Marcadores do mapa** — marcadores e itinerários.
- **Edições do OSM** — suas edições e notas do OpenStreetMap.
- **Histórico** — histórico de pesquisa e navegação.
- **Configurações** — perfis, plugins, ações rápidas, fontes de mapas.
- **Outros arquivos** — estilos de mapa, arquivos de roteamento, notas de mídia, mapas.

Trilhas e outros arquivos salvos por um assistente aparecem no OsmAnd Cloud e são sincronizados com os aplicativos móveis do OsmAnd.

Os assistentes conectados são listados abaixo do interruptor **Assistentes de IA**, cada um com um resumo de suas permissões. Selecione um assistente para abrir a caixa de diálogo **Permissões**, onde você pode alterar Visualizar e Editar para cada grupo e selecionar **Salvar**. As alterações se aplicam à próxima solicitação do assistente. Para remover o acesso de um assistente, selecione **Desconectar**. Desativar o interruptor **Assistentes de IA** desconecta todos os assistentes.

![Permissões dos assistentes de IA](@site/static/img/web/ai_assistants_permissions.webp)


## Solução de Problemas {#troubleshooting}

### Redefinir Senha {#reset-password}

Se você não se lembrar da sua senha, use o link **Não tenho ou esqueci a senha** na caixa de diálogo de login. Isso abre o painel **Alterar ou redefinir senha**. Insira o endereço de e-mail que você usou para criar sua conta e clique em **Continuar**. Uma mensagem com um código de verificação é enviada para este e-mail. Na próxima tela, digite o código de verificação e sua nova senha, depois selecione **Continuar** para confirmar. Quando o código for aceito, sua senha é atualizada e você pode fazer login no OsmAnd Web com as novas credenciais.

![Conta Web](@site/static/img/web/web_password.png)

### Alterar Endereço de E-mail {#change-email-address}

Para atualizar seu endereço de e-mail,  
Vá para *Menu geral → Conta → E-mail → ⋮ → Alterar e-mail*

A caixa de diálogo Alterar e-mail aparece. Um código de verificação é enviado para o endereço de e-mail atual. Insira este código no campo **Código do e-mail antigo**, especifique o novo endereço em **Novo e-mail**, depois selecione **Avançar**. Um segundo código de verificação é enviado para o novo endereço de e-mail. Insira-o no campo **Código do novo e-mail** e selecione **Concluir**. Quando o código for aceito, aparece a mensagem *E-mail alterado com sucesso*. Por razões de segurança, uma notificação também é enviada para seu endereço de e-mail anterior.

![Conta Web](@site/static/img/web/web_email_new.png)

### Sair e Excluir Conta {#logout-and-delete}

![Conta Web](@site/static/img/web/web_logout_new.png)

O painel Conta OsmAnd contém controles para encerrar a sessão web atual e remover permanentemente a conta.

Para sair, abra a Conta OsmAnd e use o botão **Sair** no canto superior direito do painel (ícone com uma seta saindo de um quadrado). Selecionar Sair fecha o painel da conta e encerra a sessão ativa no site.

Para excluir uma conta, selecione **Excluir conta** na parte inferior do painel Conta OsmAnd. Uma caixa de diálogo de confirmação aparece com a mensagem *“Tem certeza de que deseja fazer isso?”* e uma breve explicação de que todos os dados e detalhes da conta serão removidos do **OsmAnd Cloud** e dispositivos secundários perderão acesso a recursos pagos. Um código de verificação é enviado para o endereço de e-mail da conta. Insira o endereço de e-mail da sua conta no campo **Seu endereço de e-mail**. Se o campo estiver vazio ou o endereço não corresponder à conta com a qual você fez login, aparece um erro abaixo do campo e nada é enviado. Insira o código no campo **Código do e-mail**. Se o código estiver incorreto, aparece um erro abaixo deste campo. Escolha **EXCLUIR CONTA** para completar o processo. Esta operação é permanente e não pode ser desfeita.

![Conta Web](@site/static/img/web/web_delete.webp)


## Artigos Relacionados {#related-articles}

- [Introdução](./web-overview.md)
- [Compras Multiplataforma](../purchases/cross.md)
- [OsmAnd Cloud](../personal/osmand-cloud.md)
- [Trilhas](./web-tracks.md)