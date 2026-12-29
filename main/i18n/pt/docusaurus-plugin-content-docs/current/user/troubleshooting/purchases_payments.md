---
source-hash: 2de1a95647b95326adc6ad32c4251c7cca63455f50e494ea96cde19fdee60782
sidebar_position: 2
title: Compras e Pagamentos
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import AndroidStore from '@site/src/components/buttons/AndroidStore.mdx';
import AppleStore from '@site/src/components/buttons/AppleStore.mdx';
import LinksTelegram from '@site/src/components/_linksTelegram.mdx';
import LinksSocial from '@site/src/components/_linksSocialNetworks.mdx';
import Translate from '@site/src/components/Translate.js';


## Compras entre plataformas {#cross-platform-purchases}

**OsmAnd Pro** e **Maps+** (*Todos os Mapas do Mundo* para iOS) são **assinaturas entre plataformas** disponíveis para Android e iOS a partir do OsmAnd 5.0. Entre plataformas significa que, se você comprar uma assinatura, por exemplo, em uma das lojas Android (Google Play, Huawei AppGallery), você também poderá usá-la no iOS e na versão web.

- A assinatura entre plataformas pode ser usada em vários dispositivos e plataformas **se vinculada à mesma conta OsmAnd Cloud**.

- Compras únicas, como **OsmAnd+** (Android) e compras específicas da loja, não são transferíveis entre plataformas.

- Você pode usar o OsmAnd Pro em até 6 dispositivos, mesmo que eles executem sistemas operacionais diferentes.

- Sempre certifique-se de usar a mesma conta OsmAnd Cloud em todos os dispositivos para acessar suas compras.

- Para mais detalhes, consulte: [Compras Android](../purchases/android.md), [Compras iOS](../purchases/ios.md), [Compras entre plataformas](../purchases/cross.md) e [Portal de Mapas OsmAnd](../purchases/web.md).


### Como vincular sua compra à conta OsmAnd Cloud {#how-to-link-your-purchase-to-osmand-cloud-account}

1. Se você **não tem** uma conta OsmAnd Cloud:

    - Abra o aplicativo OsmAnd no dispositivo onde você fez a compra.
    - Vá para *Menu → Configurações → OsmAnd Cloud*.
    - Toque em **Criar nova conta**.
    - Após criar a conta, vá para *Menu OsmAnd → Configurações → Compras*.
    - Toque em **Restaurar compras** para vincular sua compra a uma nova conta.

2. Se você **já tem** uma conta OsmAnd Cloud:

    - Certifique-se de estar logado na conta OsmAnd Cloud no dispositivo onde você fez a compra.  
    - Navegue até *Menu OsmAnd → Configurações → OsmAnd Cloud → Já tenho uma conta*.
    - Após fazer login em sua conta, vá para *Menu OsmAnd → Configurações → Compras*.
    - Toque em **Restaurar compras** para sincronizar a compra com sua conta.


> Para mais informações, leia os artigos [OsmAnd Cloud](../personal/osmand-cloud.md#cross-platform), [Compras entre plataformas](../purchases/cross.md).


### Associação de compra com várias contas OsmAnd Cloud {#purchase-association-with-multiple-osmand-cloud-accounts}


Uma compra entre plataformas, como _Maps+_ e _Pro_, é vinculada à conta OsmAnd Cloud que foi ativada por último no dispositivo que possui o recibo de compra original (da App Store ou Google Play). Se um usuário neste dispositivo sair de sua conta principal (`OsmAnd Cloud account A`) e entrar em uma nova (`OsmAnd Cloud account B`), o sistema OsmAnd transfere automaticamente a licença para a nova `OsmAnd Cloud account B`. Como resultado, sua conta OsmAnd Cloud original perde seu status de compras em outras plataformas, pois a licença só pode estar ativa em uma conta OsmAnd Cloud por vez.

Tecnicamente, isso funciona da seguinte forma: a compra em si pertence ao seu ID Apple ou Conta Google, não a uma conta OsmAnd. O aplicativo OsmAnd no dispositivo com a compra simplesmente informa ao nosso servidor qual conta OsmAnd Cloud está ativa no momento. O servidor, por sua vez, concede acesso entre plataformas a essa conta. Portanto, a última conta a fazer login no dispositivo "principal" sempre se torna a detentora da licença.

Para restaurar a compra para a conta correta (`OsmAnd Cloud account A`), você deve realizar a ação inversa. No mesmo dispositivo onde a compra foi feita, você precisa sair da `OsmAnd Cloud account B` incorreta e fazer login novamente na `OsmAnd Cloud account A`. Este processo forçará o sistema a verificar novamente o recibo de compra e a vincular novamente a licença à `OsmAnd Cloud account A` correta, restaurando seu status entre plataformas.

> Para mais informações, leia os artigos [Compras entre plataformas](../purchases/cross.md).

## Como comprar e restaurar o OsmAnd na Huawei AppGallery sem os Serviços Móveis da Huawei {#how-to-buy-and-restore-osmand-in-the-huawei-appgallery-without-huawei-mobile-services}

1. **Comprar OsmAnd**:
   - Primeiro, ative *Instalar de Fontes Desconhecidas* nas configurações do seu dispositivo. Você geralmente pode encontrar esta opção em **Configurações → Segurança**.
   - Instale o [Huawei Mobile Services (HMS Core)](https://consumer.huawei.com/za/community/details/Download-the-latest-Huawei-HMS-Core-APK-5-3-0-312/topicId-142217/), que é essencial para a compatibilidade do aplicativo.
   - Em seguida, abra a *Huawei AppGallery* na página do [OsmAnd](https://appgallery.huawei.com/#/app/C101486545) e baixe o aplicativo.
   - Apenas a versão gratuita está disponível para download inicialmente. Para fazer uma compra, vá para *Menu OsmAnd → Configurações → Compras* e selecione o tipo desejado.
   - Para mais detalhes, visite [esta página](https://osmand.net/docs/user/purchases/android#install-application).

2. **Restaurar compra**:
   - Para restaurar sua compra, faça login na *Huawei AppGallery* usando a mesma conta associada à sua compra do OsmAnd.
   - Verifique seu histórico de transações no [histórico de pedidos da Huawei App Gallery](https://consumer.huawei.com/en/support/content/en-us00694318/).
   - Pode ser necessário atualizar a *Huawei AppGallery* e limpar o cache para evitar problemas.
   - Para restaurar suas compras, siga *Menu → Configurações → Compras → Restaurar Compras* no OsmAnd.
   - Para mais informações, consulte o artigo [Compras Android](https://osmand.net/docs/user/purchases/android#restore-subscription--in-app).

<!--
- Instructions for setting up Huawei Mobile Services.
- How to buy OsmAnd without HMS Core.
- Restore purchases in the Huawei AppGallery.
-->

## A loja Amazon está fechando - o que fazer {#amazon-store-is-closing---what-to-do}

Em **20 de agosto de 2025**, a Amazon encerrará a Amazon Appstore para dispositivos Android. Você pode ler o anúncio oficial [aqui](https://developer.amazon.com/apps-and-games/blogs/2025/02/upcoming-changes-to-amazon-appstore-for-android-devices-and-coins-program).

Se você fez compras via Amazon, precisará **transferir suas assinaturas (Pro, Maps+) ou compras no aplicativo (Maps+)** para outra plataforma.

➡️ Atualmente, [a transferência entre plataformas é possível para assinaturas e compras no aplicativo](../purchases/cross.md).  
❗ **OsmAnd+** (aplicativo autônomo) não pode ser transferido entre plataformas via conta OsmAnd Cloud. Para assistência, entre em contato com **support@osmand.net**.

Se sua compra na Amazon não puder ser ativada automaticamente por meio do OsmAnd Cloud, entre em contato com o Suporte OsmAnd — **support@osmand.net** — para transferência manual. Forneça o número da transação da Amazon que começa com D01-. Também é recomendável enviar uma captura de tela mostrando o produto adquirido.

Compras feitas há mais de 10 anos não podem ser transferidas.

## Como restaurar a compra do plugin Topografia (anteriormente Curvas de Nível) {#how-to-restore-the-topography-formerly-contour-lines-plugin-purchase}

Para restaurar o [plugin Topografia](https://play.google.com/store/apps/details?id=net.osmand.srtmPlugin.paid):

1. Faça login na mesma conta do Google Play usada para comprar o plugin Topografia e instale [o aplicativo](https://play.google.com/store/apps/details?id=net.osmand.srtmPlugin.paid).
2. Se o botão *Instalar* estiver inativo, certifique-se de que os aplicativos Google Play e OsmAnd estejam atualizados. Limpe o cache, reinicie o dispositivo e tente instalar o plugin novamente.
3. Após a instalação, ative o plugin Topografia no *[Menu OsmAnd → Plugins](../plugins/topography.md)*, baixe os arquivos necessários em *[Mapas e Recursos](../start-with/download-maps.md#maps-and-resources)* e ative-o através do *[Menu Configurar mapa](../map/configure-map-menu.md)*.


## Como identificar se o OsmAnd Unlimited está ativo {#how-to-identify-if-osmand-unlimited-is-active}

Navegue até *<Translate android="true" ids="shared_string_menu,maps_and_resources"/>*. Na versão gratuita, o banner **<Translate android="true" ids="free_version_title"/>** mostra a sua região gratuita. Se o banner não for exibido, os downloads ilimitados de mapas estão ativos.


## Posso obter a versão completa do OsmAnd como um aplicativo separado para iOS? {#can-i-get-the-full-version-of-osmand-as-a-separate-app-for-ios}

Para iOS, existe apenas uma versão do OsmAnd disponível. Para acessar a versão completa, você precisa desbloquear funções adicionais por meio de compras no aplicativo.


## Quais mapas estão incluídos na versão gratuita? {#what-maps-are-included-in-the-free-version}

A versão gratuita do OsmAnd inclui todos os mapas de uma região. Uma região é um país ou um estado nos EUA, Canadá, Rússia, Brasil, Índia, China e Austrália.

- O primeiro mapa que você baixa define a sua região gratuita. Os outros mapas dessa região são baixados sem limites.
- As atualizações dos mapas que já estão no seu dispositivo são gratuitas.
- O mapa de visão geral do mundo e os mapas de plugins, como curvas de nível e Wikipedia, não contam para a região gratuita.
- Se você usava a versão gratuita antes do OsmAnd 5.5, sua região gratuita é definida pela sua localização atual ou pela região com mais dados de mapas baixados. Todos os mapas que você baixou antes permanecem no seu dispositivo e continuam sendo atualizados.

**Observação:** nas versões do OsmAnd anteriores à 5.5, a versão gratuita inclui 5 downloads de mapas no iOS e 7 no Android. Cada atualização de mapa conta como um download, da mesma forma que baixar um novo mapa; portanto, atualizar mapas que já estão no seu dispositivo também reduz o número de downloads gratuitos.


## Como posso baixar mapas de outra região na versão gratuita? {#how-can-i-download-maps-of-another-region-in-the-free-version}

Quando você baixa um mapa fora da sua região gratuita, o OsmAnd oferece duas opções:

- **<Translate android="true" ids="free_region_delete_and_download"/>** — a região do novo mapa passa a ser a sua região gratuita. Os mapas da região anterior são excluídos, enquanto o mapa de visão geral do mundo e os mapas de plugins permanecem no seu dispositivo.
- **<Translate android="true" ids="get_unlimited_downloads"/>** — abre a compra do [Maps+](../purchases/index.md) com mapas de todas as regiões.

É possível substituir a sua região gratuita, mas o número de substituições pode ser limitado.


## Código de verificação para OsmAnd Cloud não recebido {#verification-code-for-osmand-cloud-not-received}

Se você não receber o **código de verificação** ao criar uma conta **OsmAnd Cloud**, siga estas etapas para resolver o problema:

1. Verifique seu endereço de e-mail.  
    Certifique-se de ter digitado o **endereço de e-mail correto**. O e-mail deve corresponder ao usado para comprar o **OsmAnd Pro** ou registrar sua conta **OsmAnd Cloud**.  

2. Verifique as pastas de spam.  
    Às vezes, o e-mail de verificação pode ser filtrado como spam. Procure um e-mail do **OsmAnd** em suas pastas de **Spam**, **Lixo Eletrônico** ou **Promoções**.  

3. Aguarde a chegada do código.  
    Em alguns casos, o e-mail do código de ativação pode estar **atrasado**. Evite **múltiplas tentativas de ativação** em um curto período, pois isso pode causar atrasos adicionais.  

4. Tente reenviar o código.  
    Retorne à **tela de login do OsmAnd Cloud** e selecione **Reenviar Código**, se disponível. Aguarde alguns minutos antes de solicitar outro código.  

5. Verifique as restrições do servidor de e-mail.  
    Se você estiver usando um **domínio de e-mail corporativo ou personalizado**, verifique com seu **provedor de e-mail** para garantir que o e-mail não esteja sendo bloqueado. Considere usar um serviço de e-mail diferente (por exemplo, Gmail, Outlook) se os problemas persistirem.

<!--
## Purchases & Payments {#purchases--payments}

- Purchase Not Showing
- Purchase Not Restoring
- Payment Issues
- Refund Policy
- Step-by-step solutions to problems with purchases.
- Instructions for clearing the cache of Google Play, Huawei AppGallery.
- What to do if the purchase does not appear or the transaction fails.
- Purchase not showing up - recommendations on how to check your account and restore your purchases.
- Payment issues - instructions for contacting Google Play Support in case of paymentissues.


## FAQ {#faq}

- Can I transfer a purchase between Android and iOS?
- Can I use a purchase on multiple devices?
- Why does the purchase not appear?
- Where can I find payment details?
- Can I transfer OsmAnd+ between Android and iOS?
- How can I restore purchases after reinstalling the app?
- What is OsmAnd Pro and what are its advantages?
- Can I activate my subscription without Google Play?
- Can I share my purchase with my family?
- How do I transfer OsmAnd+ to another phone?
- Why doesn't my purchase appear after reinstalling?
- Why can't I resume my purchase?
- How do I know if my subscription is active?
- Can I use one purchase on multiple devices?
- Can I buy OsmAnd without Google Play?
- Where can I find my payment details?
-->