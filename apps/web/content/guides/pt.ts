import type { GuidesContent } from './types.ts';

export const pt: GuidesContent = {
  ui: {
    title: 'Guias sobre códigos QR',
    description:
      'Guias curtos e práticos: em que tamanho imprimir um código QR, que cores leem bem, estático ou dinâmico, e como compartilhar o Wi-Fi.',
    intro: 'Respostas curtas para as dúvidas de quem vai imprimir um código QR.',
  },
  guides: {
    'print-size': {
      title: 'Em que tamanho imprimir um código QR?',
      description:
        'A regra de 10 para 1: o código QR deve ter pelo menos um décimo da distância de leitura. Tamanhos para cartões, cardápios, cartazes e placas.',
      h1: 'Em que tamanho devo imprimir um código QR?',
      intro:
        'O código deve ter pelo menos um décimo da distância de onde será lido: 2 cm num cartão de visita na mão, 10 cm num cartaz lido a 1 m e 30 cm numa placa a 3 m.',
      sections: [
        {
          title: 'O que é a regra de 10 para 1?',
          paragraphs: [
            'A câmera do celular lê bem um código QR quando a largura dele é cerca de um décimo da distância entre o celular e o código. O dobro da distância pede o dobro do tamanho.',
          ],
          list: [
            'Cartão de visita ou etiqueta, lido na mão (20 cm): 2 cm.',
            'Display de mesa ou cardápio (30 a 50 cm): de 3 a 5 cm.',
            'Folheto ou cartaz à distância do braço (1 m): 10 cm.',
            'Vitrine ou placa (3 m): 30 cm.',
          ],
        },
        {
          title: 'O conteúdo muda o tamanho necessário?',
          paragraphs: [
            'Sim. Quanto mais o código contém, mais pontos ele tem e menor fica cada ponto no mesmo tamanho. Um link curto gera um código simples; um cartão de contato completo, um código denso. Para códigos densos, some de 30 a 50 % aos tamanhos acima.',
          ],
        },
        {
          title: 'Quanta margem branca um código QR precisa?',
          paragraphs: [
            'Deixe uma margem vazia de pelo menos quatro pontos ao redor do código, numa cor clara. Sem ela, a câmera tem dificuldade para achar as bordas. O QRevermore adiciona por padrão: não corte no seu layout.',
          ],
        },
        {
          title: 'PNG ou SVG para imprimir?',
          paragraphs: [
            'O SVG fica nítido em qualquer tamanho e é o que as gráficas preferem. Se usar PNG, baixe em 2048 ou 4096 pixels para formatos grandes e nunca amplie uma imagem pequena.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Criar um código QR' },
    },
    colors: {
      title: 'Cores de código QR que funcionam',
      description:
        'Que cores usar num código QR: pontos escuros em fundo claro, contraste suficiente e cuidado com o logo. Como personalizar sem estragar a leitura.',
      h1: 'Que cores um código QR pode ter?',
      intro:
        'Qualquer cor funciona desde que os pontos sejam bem mais escuros que o fundo. Busque um contraste de pelo menos 4,5 para 1, mantenha o fundo claro e teste o código antes de imprimir.',
      sections: [
        {
          title: 'Por que os pontos precisam ser mais escuros que o fundo?',
          paragraphs: [
            'Os leitores procuram módulos escuros em fundo claro. Muitos celulares leem também códigos invertidos (pontos claros em fundo escuro), mas alguns leitores e apps antigos não: é uma aposta arriscada para impressão.',
          ],
        },
        {
          title: 'Quanto contraste é suficiente?',
          paragraphs: [
            'Uma razão de contraste de 4,5:1 ou mais é segura. Azul-marinho, verde-escuro, vinho ou roxo intenso sobre branco funcionam; pontos amarelos, cinza-claro ou pastel, não. O QRevermore mostra a razão e avisa abaixo do nível seguro.',
          ],
          list: [
            'Bom: #111827 sobre branco (17:1), #064e3b sobre branco (10:1).',
            'Arriscado: #9ca3af sobre branco (2,5:1), cores pastel sobre creme.',
          ],
        },
        {
          title: 'Posso colocar meu logo?',
          paragraphs: [
            'Sim, até cerca de 30 % da largura do código. O logo esconde alguns pontos: use a correção de erros máxima (H), que o QRevermore ativa sozinho quando você adiciona um logo. Uma placa branca atrás do logo ajuda a leitura.',
          ],
        },
        {
          title: 'O que mais estraga um código personalizado?',
          paragraphs: [
            'Imagens de fundo carregadas, degradês que ficam claros demais numa ponta e cantos (os três quadrados grandes) em cor pálida. Confira se o código ainda lê após cada mudança: o QRevermore o lê no seu dispositivo e sugere uma correção se precisar.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Personalizar um código QR' },
    },
    'static-vs-dynamic': {
      title: 'Código QR estático ou dinâmico?',
      description:
        'O código QR estático guarda o conteúdo e nunca expira. O dinâmico passa por um serviço e pode parar de funcionar. A diferença e quando usar cada um.',
      h1: 'Código QR estático ou dinâmico: qual a diferença?',
      intro:
        'Um código QR estático guarda o próprio conteúdo e funciona para sempre. Um dinâmico guarda um link curto para um serviço que redireciona: dá para mudar o destino, mas o código só funciona enquanto o serviço existir.',
      sections: [
        {
          title: 'O que é um código QR estático?',
          paragraphs: [
            'O link, o texto ou os dados do Wi-Fi ficam escritos no desenho. Nenhum servidor participa da leitura: nada pode expirar, ser pausado ou rastrear quem lê. Para mudar o conteúdo, cria-se um código novo.',
          ],
        },
        {
          title: 'O que é um código QR dinâmico?',
          paragraphs: [
            'O código aponta para um endereço curto de um serviço de códigos QR, que encaminha para o seu link real. Dá para editar o destino depois de imprimir e contar as leituras. Mas se a assinatura acabar ou o serviço fechar, todos os códigos impressos param de funcionar.',
          ],
        },
        {
          title: 'Por que alguns códigos QR “grátis” param de funcionar?',
          paragraphs: [
            'Muitos geradores criam códigos dinâmicos por padrão, grátis durante um teste. Quando o teste acaba, o redirecionamento é desligado ou mostra anúncio até você pagar. Restaurantes e lojas costumam descobrir isso depois de imprimir centenas de cópias.',
          ],
        },
        {
          title: 'Qual devo usar?',
          paragraphs: [
            'Escolha estático quando o conteúdo não vai mudar: Wi-Fi, cartão de contato, uma página de cardápio sua, um endereço. Escolha dinâmico só se realmente precisar mudar o destino ou contar leituras, com um serviço que nunca faça seus códigos impressos de refém.',
          ],
          list: [
            'Dica: para ter a flexibilidade de um código dinâmico com um estático, aponte para uma página do seu próprio site e atualize essa página.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Criar um código QR estático' },
    },
    'wifi-security': {
      title: 'Código QR de Wi-Fi é seguro?',
      description:
        'Um código QR de Wi-Fi guarda sua senha sem proteção. Quem pode ler, por que uma rede de convidados é mais segura e o que fazer ao trocar a senha.',
      h1: 'É seguro compartilhar o Wi-Fi com um código QR?',
      intro:
        'Um código QR de Wi-Fi é tão seguro quanto uma senha escrita num cartão: quem ler ou fotografar o código pode entrar. Compartilhe uma rede de convidados, deixe o código onde só os convidados veem e imprima de novo quando a senha mudar.',
      sections: [
        {
          title: 'O que um código QR de Wi-Fi contém?',
          paragraphs: [
            'O nome da rede, o tipo de segurança e a senha, em texto simples. Qualquer leitor de código QR mostra esses dados: trate o código como a própria senha.',
          ],
        },
        {
          title: 'Como compartilhar o Wi-Fi com segurança?',
          paragraphs: ['Alguns hábitos mantêm sua rede principal privada:'],
          list: [
            'Crie uma rede de convidados no roteador e compartilhe só ela.',
            'Use segurança WPA2 ou WPA3 com uma senha longa.',
            'Deixe o código do lado de dentro, não na vitrine nem na internet.',
            'Troque a senha de convidados de vez em quando e imprima um código novo.',
          ],
        },
        {
          title: 'Uma rede oculta é mais segura?',
          paragraphs: [
            'Na verdade, não. Uma rede oculta transmite o bastante para ser achada por quem procura. O código consegue entrar nela mesmo assim: o QRevermore tem a opção “Rede oculta” para isso.',
          ],
        },
        {
          title: 'O QRevermore vê minha senha do Wi-Fi?',
          paragraphs: [
            'Não. O código é criado no seu navegador e nada é enviado a um servidor. O link de design que você pode copiar também deixa a senha de fora: compartilhar um link nunca compartilha seu Wi-Fi.',
          ],
        },
      ],
      cta: { type: 'wifi', label: 'Criar um código QR de Wi-Fi' },
    },
    'qr-code-not-working': {
      title: 'Por que meu QR code parou de funcionar?',
      description:
        'Um QR code que para de funcionar geralmente era dinâmico: o serviço cortou o redirecionamento. Como verificar o seu e trocá-lo por um que nunca expira.',
      h1: 'Por que meu QR code parou de funcionar?',
      intro:
        'Na maioria das vezes o código era dinâmico: passava por um serviço de QR code que redirecionava para sua página, e o redirecionamento parou quando o teste ou a assinatura acabou. Um código estático contém o próprio link: ninguém pode desligá-lo.',
      sections: [
        {
          title: 'Meu código era dinâmico?',
          paragraphs: [
            'Escaneie-o, ou abra uma foto num leitor de QR code, e veja o endereço antes de abrir. Se ele começa pelo domínio de um serviço de QR ou de um encurtador, e não pelo seu site, cada leitura depende desse serviço.',
          ],
          list: [
            'Um código dinâmico mostra um endereço curto no domínio de outra empresa.',
            'Um código estático mostra seu próprio endereço, ou diretamente a rede Wi-Fi, o contato ou o texto.',
          ],
        },
        {
          title: 'O que mais pode impedir o código de funcionar?',
          paragraphs: ['Se o endereço está certo, o problema está na página ou na impressão.'],
          list: [
            'A página mudou ou foi apagada: o código ainda abre o endereço antigo.',
            'O código é pequeno demais para a distância de leitura.',
            'Pouco contraste, margem cortada ou um logo que cobre demais.',
          ],
        },
        {
          title: 'Como resolver sem reimprimir tudo?',
          paragraphs: [
            'Se você ainda controla o endereço do código, redirecione-o para a página certa. Se o código passa por um serviço que você não paga mais, ele não pode ser alterado: crie um código estático com o endereço final e troque as impressões, começando pelas mais escaneadas.',
          ],
        },
        {
          title: 'Como garantir que o novo código dure?',
          paragraphs: [
            'Faça-o estático, para um endereço seu, e teste antes de imprimir: o QRevermore lê cada código no seu dispositivo e pode simular uma leitura de longe, desfocada ou danificada.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Criar um código estático substituto',
      },
    },
    'restaurant-menu-qr-code': {
      title: 'QR code para cardápio de restaurante',
      description:
        'Coloque seu cardápio online, crie um QR code grátis que nunca expira, imprima num display de mesa e teste. Passo a passo, com tamanhos e dicas.',
      h1: 'Como criar um QR code para o cardápio do meu restaurante?',
      intro:
        'Coloque o cardápio online (uma página do seu site ou um PDF que você hospeda), crie um QR code estático com o endereço, imprima num display de mesa com pelo menos 3 cm e escaneie uma vez sentado antes de imprimir o resto.',
      sections: [
        {
          title: 'Onde deve ficar o cardápio?',
          paragraphs: [
            'Num endereço que você controla: uma página do seu site ou um PDF no seu próprio armazenamento com link estável. Assim você muda o cardápio sem mexer no código, que funciona enquanto o endereço existir.',
          ],
        },
        {
          title: 'Como o código deve ficar?',
          paragraphs: [
            'Pontos escuros em fundo claro, suas cores na moldura e uma chamada como “Escaneie para ver o cardápio”. O modelo Restaurante do QRevermore faz tudo isso num clique, e o texto sob o código mostra o endereço para quem não consegue escanear.',
          ],
        },
        {
          title: 'Em que tamanho imprimir?',
          paragraphs: [
            'Na mesa se escaneia de 30 a 50 cm, então o código precisa de 3 a 5 cm. Um display dobrado mostra o código dos dois lados da mesa; um adesivo de vitrine lido da rua precisa de 15 cm ou mais.',
          ],
          list: [
            'Display de mesa ou cardápio: 3–5 cm.',
            'Balcão ou cartaz de parede: 10 cm.',
            'Vitrine: 15–30 cm.',
          ],
        },
        {
          title: 'O que verificar antes de imprimir?',
          paragraphs: [
            'Escaneie uma impressão de teste com dois celulares diferentes, na luz do restaurante. Salão escuro é a armadilha comum: mantenha bom contraste e evite plastificação brilhante, que reflete.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Criar QR code do cardápio',
      },
    },
    'qr-code-with-logo': {
      title: 'Como criar um QR code com logo',
      description:
        'Adicione um logo a um QR code sem estragá-lo: menos de 30 % da largura, correção de erros alta, fundo claro e um teste. Grátis e privado.',
      h1: 'Como adicionar um logo a um QR code?',
      intro:
        'Mantenha o logo abaixo de cerca de 30 % da largura do código, aumente a correção de erros para H, coloque um fundo claro atrás e confira se o código ainda escaneia. O QRevermore ajusta a correção e faz a verificação por você.',
      sections: [
        {
          title: 'Por que um QR code pode perder pontos e ainda funcionar?',
          paragraphs: [
            'QR codes têm dados redundantes, a correção de erros. No nível H, até cerca de 30 % do código pode faltar e o leitor reconstrói o conteúdo. O logo usa parte dessa margem, por isso deve ser pequeno.',
          ],
        },
        {
          title: 'Onde colocar o logo?',
          paragraphs: [
            'No centro. Nunca cubra os três quadrados grandes dos cantos, que o leitor usa para achar o código, e deixe a margem ao redor vazia.',
          ],
        },
        {
          title: 'Qual arquivo de logo funciona melhor?',
          paragraphs: [
            'Uma versão quadrada, simples e legível em tamanho pequeno: um símbolo ou iniciais em vez do nome completo. SVG ou PNG com fundo transparente dá o resultado mais nítido na impressão.',
          ],
        },
        {
          title: 'Como saber se ainda escaneia?',
          paragraphs: [
            'Teste antes de imprimir. O QRevermore lê o código no seu dispositivo após cada mudança, e o teste de robustez simula uma leitura de longe, desfocada, com pouca luz ou danificada. Se tiver dificuldade, diminua o logo ou encurte o conteúdo.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Adicionar logo a um QR code',
      },
    },
    'do-qr-codes-expire': {
      title: 'QR code expira? Veja como conferir o seu',
      description:
        'Um QR code estático nunca expira. Um código de teste ou dinâmico pode parar com a assinatura. Saiba diferenciar os dois antes de imprimir.',
      h1: 'QR code expira?',
      intro:
        'Um QR code não tem data de validade: é só um desenho que guarda texto. O que pode parar é o serviço por trás de alguns códigos. Se o seu passa pelo link curto de uma empresa, ele só funciona enquanto a conta estiver ativa.',
      sections: [
        {
          title: 'Quais códigos podem parar de funcionar?',
          paragraphs: [
            'Os dinâmicos, que muitos geradores “grátis” criam por padrão. O desenho guarda um endereço curto do serviço, que depois leva à sua página. No fim do teste, o serviço pode desligar esse endereço ou mostrar uma página dele.',
            'Um código estático guarda o seu endereço diretamente. Não há nada no meio, então não há nada para desligar.',
          ],
        },
        {
          title: 'Como confiro um código que já tenho?',
          paragraphs: [
            'Escaneie e leia o endereço antes de abrir. Se for o seu próprio site, o código é estático. Se você não reconhece o endereço, ele passa por um serviço.',
            'Nosso leitor faz isso por você: mande uma foto ou uma captura de tela, e ele diz o nome do serviço, se o conhecer.',
          ],
          href: '/qr-code-reader',
        },
        {
          title: 'O que mais pode fazer um código estático falhar?',
          paragraphs: ['O código dura tanto quanto aquilo que ele abre.'],
          list: [
            'A página mudou ou foi apagada: mantenha o endereço ou redirecione o antigo.',
            'O domínio não foi renovado.',
            'A senha do Wi-Fi ou o número de telefone mudou.',
            'A impressão desbotou, riscou ou foi coberta.',
          ],
        },
        {
          title: 'E se o meu código impresso já parou?',
          paragraphs: [
            'Se a conta ainda existe, entre e anote para onde o código levava. Depois crie um código estático para o mesmo endereço e troque as cópias, ou cole um adesivo por cima. Um desenho já impresso não pode ser alterado.',
          ],
          href: '/guides/qr-code-not-working',
        },
      ],
      cta: { type: 'url', label: 'Criar um código que não expira' },
    },
    'track-qr-code-scans': {
      title: 'Como medir scans de QR code de graça',
      description:
        'Conte as visitas que um QR code traz com etiquetas UTM e as suas próprias estatísticas: sem assinatura, sem redirecionamento e sem validade.',
      h1: 'Como medir os scans de um QR code de graça?',
      intro:
        'Adicione etiquetas UTM ao link antes de criar o código. Cada scan aparece nas suas próprias estatísticas como uma visita daquele cartaz, panfleto ou mesa, sem serviço de rastreamento no meio.',
      sections: [
        {
          title: 'O que são etiquetas UTM?',
          paragraphs: [
            'Marcações curtas no fim de um link que o Google Analytics, o Matomo ou o Plausible leem na chegada. Elas não mudam a página que abre.',
          ],
          list: [
            'utm_source: onde está o código, por exemplo “cartaz”.',
            'utm_medium: o tipo de canal. Use “qr” em todos.',
            'utm_campaign: para que serve, por exemplo “cardapio-verao”.',
          ],
        },
        {
          title: 'Como adiciono ao meu código?',
          paragraphs: [
            'Digite o link no gerador, abra “Acompanhe os scans nas suas estatísticas” e escolha onde o código vai ficar. As etiquetas são adicionadas sozinhas. Baixe o código e escaneie uma vez para conferir se a página abre.',
            'Para vários lugares, crie um código por lugar e mude só a origem: assim você vê qual funciona melhor.',
          ],
          href: '/url',
        },
        {
          title: 'Onde vejo o resultado?',
          paragraphs: [
            'No Google Analytics, abra Relatórios, Aquisição, Aquisição de tráfego, e veja “Origem/mídia da sessão”. O seu código aparece, por exemplo, como “cartaz / qr”. Pode levar um dia.',
          ],
        },
        {
          title: 'Quais são os limites?',
          paragraphs: [
            'Você conta visitas, não scans: quem fecha a página antes de carregar, bloqueia as estatísticas ou recusa os cookies não é contado. Só funciona em páginas com as suas estatísticas instaladas, portanto não em um perfil de rede social nem em um código Wi-Fi.',
            'As etiquetas deixam o link mais longo e o código mais denso. Use textos curtos e imprima um pouco maior.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Criar um código com etiquetas' },
    },
    'pdf-qr-code': {
      title: 'Como fazer um QR code para um PDF',
      description:
        'Coloque o PDF online, copie o link e crie um QR code estático. Com Google Drive, Dropbox ou GitHub, e como atualizar o arquivo depois.',
      h1: 'Como fazer um QR code para um PDF que nunca expira?',
      intro:
        'Um PDF não cabe em um QR code, então o código guarda um link para ele. Coloque o arquivo em um lugar que você controla, copie o link público e crie um código estático para esse link.',
      sections: [
        {
          title: 'Onde coloco o PDF?',
          paragraphs: [
            'O melhor é o seu próprio site: o endereço é seu e ninguém pode tirar do ar. Sem site, um armazenamento na nuvem resolve.',
          ],
          list: [
            'Google Drive: compartilhe o arquivo com “Qualquer pessoa com o link”, como leitor, e copie o link.',
            'Dropbox: crie um link de compartilhamento e confira se não há data de validade.',
            'GitHub: coloque o arquivo em um repositório público com o GitHub Pages ativado. Ele precisa ter menos de 100 MB.',
          ],
        },
        {
          title: 'Como crio o código?',
          paragraphs: [
            'Cole o link no gerador e baixe o código. Depois abra o link em uma janela anônima, onde você não está conectado: se ela pedir uma conta, o arquivo ainda não está público.',
          ],
          href: '/url',
        },
        {
          title: 'Posso atualizar o PDF depois de imprimir?',
          paragraphs: [
            'Sim, se o link continuar o mesmo. No Google Drive, pelo computador, use “Gerenciar versões” e envie o novo PDF: não apague o arquivo antigo, porque um arquivo novo recebe outro link. No seu site, troque o arquivo mantendo o nome. No Dropbox, troque o arquivo e teste o link de novo.',
          ],
        },
        {
          title: 'O que ainda pode quebrar o link?',
          paragraphs: [
            'Apagar o arquivo, parar de compartilhar ou perder a conta. O Google pode excluir uma conta que ninguém usa há dois anos. E um PDF é ruim de ler no celular: para um cardápio ou uma tabela de preços, uma página simples costuma ser melhor.',
          ],
          href: '/guides/restaurant-menu-qr-code',
        },
      ],
      cta: { type: 'url', label: 'Criar um código para meu PDF' },
    },
    'swiss-qr-bill': {
      title: 'Como fazer uma QR-fatura suíça',
      description:
        'O que uma QR-fatura suíça precisa ter: IBAN ou QR-IBAN, endereço estruturado, referência e papel perfurado. Crie a sua de graça no navegador.',
      h1: 'Como fazer uma QR-fatura suíça?',
      intro:
        'Você precisa de um IBAN da Suíça ou de Liechtenstein, do seu endereço completo e, se quiser, de um valor e uma referência. O gerador monta o recibo e a seção de pagamento, prontos para o pé da sua fatura.',
      sections: [
        {
          title: 'De quais dados eu preciso?',
          paragraphs: [
            'O endereço deve ser estruturado: rua, número, código postal, cidade e país em campos separados. Os bancos não aceitam mais as antigas linhas de endereço.',
          ],
          list: [
            'Seu IBAN (CH ou LI), seu nome e seu endereço.',
            'A moeda: francos suíços ou euros.',
            'O valor, ou nada se quem paga decide.',
            'O endereço de quem paga, opcional.',
          ],
        },
        {
          title: 'Qual referência devo usar?',
          paragraphs: [
            'Com um QR-IBAN, a referência QR de 27 dígitos é obrigatória. Com um IBAN comum, você pode usar uma referência de credor que começa com RF, ou nenhuma, e escrever uma mensagem como o número da fatura. É pela referência que o programa de contabilidade reconhece o pagamento.',
          ],
        },
        {
          title: 'Como coloco na minha fatura?',
          paragraphs: [
            'O recibo e a seção de pagamento ocupam toda a largura de uma página A4 e os 105 mm de baixo. Se você envia a fatura pelo correio, essa parte deve estar em papel perfurado, para ser destacada. Se envia um PDF, não precisa. Imprima a 100 %, nunca com “ajustar à página”.',
          ],
        },
        {
          title: 'Como confiro antes de enviar?',
          paragraphs: [
            'Abra o app do seu banco e escaneie a fatura como se fosse pagar, sem confirmar. O nome, o IBAN, o valor e a referência precisam estar certos.',
          ],
        },
      ],
      cta: { type: 'swiss-qr-bill', label: 'Criar uma QR-fatura' },
    },
    'gs1-digital-link': {
      title: 'GS1 Digital Link: QR code em produtos',
      description:
        'O GS1 Digital Link coloca o número do produto em um endereço da web: um só QR code para o caixa e para o cliente. Veja como funciona.',
      h1: 'QR code em produtos: o que é GS1 Digital Link?',
      intro:
        'É um endereço da web que contém o número do produto. O mesmo QR code pode abrir uma página no celular do cliente e, em um caixa compatível, identificar o produto como um código de barras.',
      sections: [
        {
          title: 'O que o código contém?',
          paragraphs: [
            'Um endereço como https://id.gs1.org/01/09506000134352. O “01” anuncia o GTIN, o número embaixo do código de barras, escrito com 14 dígitos. Você pode incluir o lote, o número de série e a data de validade.',
          ],
        },
        {
          title: 'Ele substitui o código de barras?',
          paragraphs: [
            'Ainda não. A meta do varejo, conhecida como Sunrise 2027, é que os caixas consigam ler códigos 2D até o fim de 2027. Ninguém é obrigado a tirar o código de barras comum, e muitas lojas ainda precisam dele: por enquanto, imprima os dois.',
          ],
        },
        {
          title: 'Do que preciso para começar?',
          paragraphs: [
            'De um GTIN que pertença à sua empresa, emitido pela organização GS1 do seu país. Depois escolha o domínio: id.gs1.org, ou o seu próprio site se ele puder responder nesses endereços.',
            'Para muitos produtos, coloque os GTINs em um arquivo CSV e crie todos os códigos de uma vez.',
          ],
          href: '/batch',
        },
        {
          title: 'Como devo imprimir?',
          paragraphs: [
            'Escuro no claro, com a margem branca, em uma parte plana da embalagem. Deixe espaço entre o QR code e o código de barras para o leitor não se confundir. Antes de uma grande tiragem, pergunte às lojas as regras delas de tamanho e posição.',
          ],
          href: '/guides/print-size',
        },
      ],
      cta: { type: 'gs1-digital-link', label: 'Criar um código de produto' },
    },
    'qr-code-or-nfc-tag': {
      title: 'QR code ou tag NFC: qual escolher?',
      description:
        'QR code é grátis e funciona em qualquer celular. Tag NFC abre com um toque, mas precisa ser comprada. Qual usar em uma mesa ou adesivo?',
      h1: 'QR code ou tag NFC: qual devo usar?',
      intro:
        'Escolha um QR code se você quer algo grátis que qualquer celular leia. Adicione uma tag NFC onde as pessoas ficam perto o bastante para tocar, como uma mesa ou um balcão. Os dois podem abrir o mesmo link.',
      sections: [
        {
          title: 'Qual é a diferença?',
          paragraphs: [
            'Um QR code é impresso e lido pela câmera. Uma tag NFC é um pequeno chip em um adesivo ou cartão, lido ao encostar o celular.',
          ],
          list: [
            'Preço: o QR code é grátis; a tag é uma pequena compra para cada lugar.',
            'Distância: um QR code pode ser lido do outro lado da sala; uma tag, a poucos centímetros.',
            'Celulares: toda câmera lê QR code; o NFC depende do modelo.',
            'Mudanças: uma tag pode ser regravada; um código impresso, não.',
          ],
        },
        {
          title: 'Quais celulares leem tags NFC?',
          paragraphs: [
            'No iPhone, os modelos XS, XR e mais novos leem uma tag sem abrir nenhum app, com a tela ligada. A maioria dos Android recentes também, com o NFC ativado e o celular desbloqueado. Alguns modelos baratos não têm NFC: imprima sempre um QR code ao lado da tag.',
          ],
        },
        {
          title: 'Qual usar em uma mesa ou adesivo?',
          paragraphs: [
            'Na mesa de um restaurante, use os dois: o código para todos, a tag para ir mais rápido. Em um cartaz, uma vitrine ou uma embalagem, use o QR code, porque ninguém vai encostar ali. Em metal, as tags comuns não funcionam: peça as do tipo “on-metal”.',
          ],
        },
        {
          title: 'Como gravo uma tag?',
          paragraphs: [
            'Com o Chrome em um celular Android, crie o código aqui e toque em “Gravar em uma tag NFC”. No iPhone, use um app de NFC e grave o mesmo link. Depois bloqueie a tag se ela ficar em local público; senão, qualquer pessoa pode trocar o conteúdo.',
          ],
          href: '/url',
        },
      ],
      cta: { type: 'url', label: 'Criar o QR code' },
    },
  },
};
