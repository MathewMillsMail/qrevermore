import type { TypePagesContent } from './types.ts';

export const pt: TypePagesContent = {
  ui: {
    home: 'Gerador de código QR',
    faqTitle: 'Perguntas frequentes',
    otherTypes: 'Outros códigos QR que você pode criar',
  },
  pages: {
    url: {
      title: 'Código QR grátis para um link ou site',
      description:
        'Transforme qualquer link em um código QR que nunca expira: cardápio, site, formulário, vídeo. Grátis, sem cadastro, feito no seu dispositivo.',
      h1: 'Código QR para um link',
      name: 'Código QR de link',
      card: 'Abre um site, um cardápio ou um formulário.',
      intro:
        'Um código QR de link abre uma página da web quando alguém aponta a câmera do celular para ele. O link fica dentro do próprio código e funciona enquanto a página existir.',
      how: {
        title: 'Como faço um código QR para um link?',
        steps: [
          'Cole ou digite o endereço da página. Se faltar https://, nós adicionamos.',
          'Confira a prévia e, se quiser, mude as cores ou adicione seu logo.',
          'Baixe em PNG ou SVG e depois imprima ou coloque no seu layout.',
        ],
      },
      tips: {
        title: 'Dicas para um link que lê bem',
        items: [
          'Links curtos geram códigos mais simples: tire parâmetros de rastreamento desnecessários.',
          'Teste o link no seu celular antes de imprimir centenas de cópias.',
          'Se o endereço puder mudar, aponte para uma página sua e atualize essa página.',
        ],
      },
      faq: [
        {
          q: 'Meu código QR de link vai expirar?',
          a: 'Não. O link está escrito no código, sem redirecionamento no meio. Ele funciona enquanto a página de destino existir.',
        },
        {
          q: 'Posso mudar o link depois de imprimir?',
          a: 'Não com um código estático: o link faz parte do desenho. Para mudar depois, aponte para uma página sua e atualize essa página.',
        },
        {
          q: 'O código QR rastreia quem o lê?',
          a: 'Não. Um código estático é lido pelo celular, que abre o link diretamente. Ninguém, nem nós, vê quem o lê.',
        },
      ],
    },
    text: {
      title: 'Código QR grátis para texto',
      description:
        'Coloque um texto em um código QR: mensagem, número de série, instruções. Ele aparece no celular mesmo sem internet. Grátis, privado, PNG ou SVG.',
      h1: 'Código QR para texto',
      name: 'Código QR de texto',
      card: 'Mostra uma mensagem curta, mesmo offline.',
      intro:
        'Um código QR de texto mostra um texto no celular que o lê, sem precisar de internet. Bom para mensagens curtas, códigos, instruções ou etiquetas.',
      how: {
        title: 'Como coloco texto em um código QR?',
        steps: [
          'Digite ou cole seu texto. As quebras de linha são mantidas.',
          'Veja a prévia: quanto mais texto, mais denso fica o código.',
          'Baixe em PNG ou SVG e imprima onde for preciso.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de texto',
        items: [
          'Fique abaixo de algumas centenas de caracteres para o código continuar fácil de ler.',
          'Para textos longos, publique numa página e faça um código de link.',
          'Acentos, árabe e emoji funcionam: o texto é salvo em UTF-8.',
        ],
      },
      faq: [
        {
          q: 'É preciso internet para ler um código QR de texto?',
          a: 'Não. O texto está dentro do código, então o celular mostra mesmo offline.',
        },
        {
          q: 'Quanto texto cabe em um código QR?',
          a: 'Cerca de 2.900 letras em teoria, mas o código fica difícil de ler bem antes disso. Algumas centenas de caracteres é um bom limite para impressão.',
        },
        {
          q: 'Meu texto é enviado para o servidor de vocês?',
          a: 'Não. O código é criado no seu navegador e o texto nunca sai do seu dispositivo.',
        },
      ],
    },
    wifi: {
      title: 'Gerador grátis de código QR de Wi-Fi',
      description:
        'Seus convidados entram no Wi-Fi lendo um código QR, sem digitar a senha. iPhone e Android. Grátis, e a senha nunca sai do seu dispositivo.',
      h1: 'Código QR de Wi-Fi',
      name: 'Código QR de Wi-Fi',
      card: 'Conecta à rede sem digitar a senha.',
      intro:
        'Um código QR de Wi-Fi deixa seus convidados entrarem na rede apontando a câmera, sem soletrar a senha. As câmeras do iPhone e do Android leem esse código.',
      how: {
        title: 'Como faço um código QR de Wi-Fi?',
        steps: [
          'Digite o nome da rede exatamente como aparece, e a senha.',
          'Escolha a segurança: WPA para quase todas as redes de casa e escritório.',
          'Baixe o código e imprima para a geladeira, a recepção ou a mesa.',
        ],
      },
      tips: {
        title: 'Dicas para um código de Wi-Fi que funciona',
        items: [
          'Nome da rede e senha diferenciam maiúsculas: copie exatamente.',
          'Em um negócio, crie uma rede de convidados e compartilhe essa.',
          'Se mudar a senha, imprima um código novo: o antigo para de funcionar.',
        ],
      },
      faq: [
        {
          q: 'É seguro compartilhar o Wi-Fi com um código QR?',
          a: 'Tão seguro quanto escrever a senha num cartão: quem ler o código pode entrar. Compartilhe uma rede de convidados para manter a principal privada.',
        },
        {
          q: 'Funciona no iPhone e no Android?',
          a: 'Sim. A câmera nativa do iPhone e do Android reconhece códigos de Wi-Fi e oferece entrar na rede.',
        },
        {
          q: 'O QRevermore vê minha senha do Wi-Fi?',
          a: 'Não. O código é criado no seu navegador: sua senha nunca sai do seu dispositivo nem é enviada para nós.',
        },
      ],
    },
    vcard: {
      title: 'Código QR vCard grátis para seu contato',
      description:
        'Compartilhe seus contatos com um código QR: telefone, e-mail, empresa, endereço. O celular salva com um toque. Grátis e privado.',
      h1: 'Código QR de cartão de contato (vCard)',
      name: 'Código QR de contato',
      card: 'Salva seus dados de contato em um scan.',
      intro:
        'Um código QR de contato guarda um cartão de visita digital (vCard). Ao ler, o celular oferece salvar seu nome, telefone, e-mail e endereço nos contatos.',
      how: {
        title: 'Como faço um código QR com meus contatos?',
        steps: [
          'Preencha seu nome e os dados que quer compartilhar. Campos vazios ficam de fora.',
          'Adicione seu logo ou suas cores se o código for para um cartão de visita.',
          'Baixe em SVG para a gráfica ou em PNG para a assinatura de e-mail.',
        ],
      },
      tips: {
        title: 'Dicas para cartões de visita',
        items: [
          'Menos campos geram um código menor: deixe o que as pessoas realmente precisam.',
          'Imprima com pelo menos 2 cm de largura num cartão de visita.',
          'Use o formato internacional nos telefones, como +55 11 91234-5678.',
        ],
      },
      faq: [
        {
          q: 'O que acontece quando alguém lê meu código QR de contato?',
          a: 'O celular mostra seu cartão e oferece adicioná-lo aos contatos, sem digitar nada.',
        },
        {
          q: 'Posso atualizar meus dados depois?',
          a: 'Os dados ficam no código, então uma versão nova é um código novo. É também por isso que ele funciona para sempre.',
        },
        {
          q: 'Acentos e nomes não latinos funcionam?',
          a: 'Sim. Nomes em árabe, com acentos ou em qualquer escrita são salvos em UTF-8 e aparecem corretamente.',
        },
      ],
    },
    email: {
      title: 'Gerador grátis de código QR de e-mail',
      description:
        'Crie um código QR que abre um e-mail novo com endereço, assunto e mensagem prontos para enviar. Grátis, sem cadastro, feito no seu dispositivo.',
      h1: 'Código QR de e-mail',
      name: 'Código QR de e-mail',
      card: 'Começa um e-mail já endereçado a você.',
      intro:
        'Um código QR de e-mail abre o app de e-mail do celular com uma mensagem nova já endereçada e, se quiser, com assunto e texto. É só tocar em enviar.',
      how: {
        title: 'Como faço um código QR de e-mail?',
        steps: [
          'Digite o endereço que vai receber as mensagens.',
          'Adicione um assunto e uma mensagem para poupar digitação (opcional).',
          'Baixe o código e coloque no seu folheto, cartaz ou embalagem.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de e-mail',
        items: [
          'Um assunto claro como “Reserva de mesa” ajuda a organizar as respostas.',
          'Deixe a mensagem pronta curta: a pessoa ainda pode editar.',
          'Use um endereço que você olha sempre, ou um só para a campanha.',
        ],
      },
      faq: [
        {
          q: 'Qual app de e-mail abre ao ler o código?',
          a: 'O app de e-mail padrão do celular, como o Mail no iPhone ou o Gmail no Android.',
        },
        {
          q: 'O e-mail é enviado sozinho?',
          a: 'Não. A mensagem só fica pronta: a pessoa decide se envia.',
        },
        {
          q: 'Posso colocar vários destinatários?',
          a: 'Este gerador usa um endereço, que é o que os celulares tratam com mais confiabilidade.',
        },
      ],
    },
    sms: {
      title: 'Gerador grátis de código QR de SMS',
      description:
        'Crie um código QR que abre um SMS para o seu número com a mensagem pronta. Ótimo para inscrições e pedidos. Grátis e privado.',
      h1: 'Código QR de SMS',
      name: 'Código QR de SMS',
      card: 'Envia um SMS já escrito.',
      intro:
        'Um código QR de SMS abre o app de mensagens do celular com seu número e um texto pronto. Basta tocar em enviar para falar com você.',
      how: {
        title: 'Como faço um código QR de SMS?',
        steps: [
          'Digite o número que vai receber as mensagens.',
          'Escreva a mensagem que as pessoas vão enviar, como “Reservar mesa para 2”.',
          'Baixe o código e imprima onde for preciso.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de SMS',
        items: [
          'Use o formato internacional para funcionar também com visitantes de fora.',
          'Uma palavra-chave na mensagem (“MENU”, “INFO”) facilita organizar as respostas.',
          'A tarifa normal de SMS pode valer para quem envia.',
        ],
      },
      faq: [
        {
          q: 'O SMS é enviado automaticamente?',
          a: 'Não. O celular abre a mensagem pronta, e a pessoa escolhe se envia.',
        },
        {
          q: 'Funciona no iPhone e no Android?',
          a: 'Sim. As duas câmeras reconhecem códigos de SMS e abrem o app de mensagens.',
        },
        {
          q: 'Posso deixar a mensagem vazia?',
          a: 'Sim. O código então só abre uma mensagem nova para o seu número.',
        },
      ],
    },
    phone: {
      title: 'Código QR grátis para ligar para um número',
      description:
        'Crie um código QR que liga para o seu número com um toque: loja, táxi, atendimento, cartaz. Grátis, sem cadastro, PNG ou SVG.',
      h1: 'Código QR para ligar',
      name: 'Código QR de telefone',
      card: 'Liga para o seu número em um toque.',
      intro:
        'Um código QR de telefone mostra seu número na tela de quem o lê, pronto para ligar com um toque. Sem digitar, sem errar número.',
      how: {
        title: 'Como faço um código QR que liga para um número?',
        steps: [
          'Digite o número, de preferência com o código do país.',
          'Personalize as cores para combinar com seu cartaz ou vitrine.',
          'Baixe o código e imprima ao lado do número.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de ligação',
        items: [
          'Escreva o número também ao lado do código, para quem não usa a câmera.',
          'Use uma moldura com “Escaneie para nos ligar” para mostrar o que o código faz.',
          'Use o formato internacional se visitantes de fora puderem ligar.',
        ],
      },
      faq: [
        {
          q: 'Ler o código já começa a ligação?',
          a: 'Não. O celular mostra o número e pergunta antes de ligar.',
        },
        {
          q: 'Posso usar um telefone fixo?',
          a: 'Sim. Qualquer número que possa ser discado funciona, fixo ou celular.',
        },
        {
          q: 'O código continua funcionando se eu mudar de número?',
          a: 'O número está no código: um número novo pede um código novo.',
        },
      ],
    },
    whatsapp: {
      title: 'Gerador grátis de código QR de WhatsApp',
      description:
        'Crie um código QR que abre uma conversa no WhatsApp com você, com a mensagem pronta. Para lojas, restaurantes e autônomos. Grátis.',
      h1: 'Código QR de WhatsApp',
      name: 'Código QR de WhatsApp',
      card: 'Abre uma conversa com você no WhatsApp.',
      intro:
        'Um código QR de WhatsApp abre uma conversa com seu número no WhatsApp, com uma primeira mensagem já escrita. Seus clientes falam com você sem salvar seu número.',
      how: {
        title: 'Como faço um código QR de WhatsApp?',
        steps: [
          'Digite seu número de WhatsApp com o código do país, como +55 11 91234-5678.',
          'Escreva uma primeira mensagem, como “Olá, quero fazer um pedido”.',
          'Baixe o código para o balcão, os folhetos ou as sacolas de entrega.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de WhatsApp',
        items: [
          'O número precisa ter o código do país: números locais sem ele não funcionam.',
          'Uma mensagem pronta mostra onde o cliente encontrou o código.',
          'Use um número do WhatsApp Business para separar trabalho e vida pessoal.',
        ],
      },
      faq: [
        {
          q: 'A pessoa precisa salvar meu número?',
          a: 'Não. O código abre a conversa direto, sem adicionar você aos contatos.',
        },
        {
          q: 'E se o WhatsApp não estiver instalado?',
          a: 'O link abre uma página do WhatsApp que oferece instalar o app ou continuar no navegador.',
        },
        {
          q: 'É uma ferramenta oficial do WhatsApp?',
          a: 'Não. Ela usa o formato de link público wa.me que o WhatsApp oferece para iniciar conversas.',
        },
      ],
    },
    location: {
      title: 'Código QR grátis para um local no mapa',
      description:
        'Crie um código QR que abre um endereço ou coordenadas GPS no app de mapas, pronto para a rota. Grátis, funciona no iPhone e no Android.',
      h1: 'Código QR de localização',
      name: 'Código QR de local',
      card: 'Mostra o caminho até o seu endereço.',
      intro:
        'Um código QR de local abre um lugar no app de mapas do celular, pronto para a rota. Use um endereço ou coordenadas GPS.',
      how: {
        title: 'Como faço um código QR para um local?',
        steps: [
          'Digite um endereço, o nome de um lugar ou coordenadas como “-23.5613, -46.6565”.',
          'Mantenha o link de mapas (iPhone e Android) ou escolha um link geo: para Android.',
          'Baixe o código para convites, placas ou notas de entrega.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de local',
        items: [
          'As coordenadas são o mais preciso: copie do seu app de mapas.',
          'Para um estabelecimento, junte o nome ao endereço para o mapa achar o lugar certo.',
          'Teste o código uma vez: veja se o marcador cai na entrada e não atrás do prédio.',
        ],
      },
      faq: [
        {
          q: 'Qual app de mapas abre?',
          a: 'O link de mapas abre o Google Maps ou o app de mapas padrão no iPhone e no Android.',
        },
        {
          q: 'O que é a opção geo:?',
          a: 'Um link de localização padrão que o Android abre no app de mapas que a pessoa escolher. A câmera do iPhone não aceita.',
        },
        {
          q: 'Como acho as coordenadas de um lugar?',
          a: 'Na maioria dos apps de mapas, toque e segure no ponto: a latitude e a longitude aparecem e podem ser copiadas.',
        },
      ],
    },
    event: {
      title: 'Código QR grátis para adicionar um evento',
      description:
        'Crie um código QR que adiciona seu evento à agenda do celular: título, data, hora, local. Para cartazes, convites e ingressos. Grátis.',
      h1: 'Código QR de evento na agenda',
      name: 'Código QR de evento',
      card: 'Adiciona seu evento à agenda.',
      intro:
        'Um código QR de evento oferece adicionar seu evento à agenda de quem o lê, com data, hora, local e detalhes. Ninguém esquece a data.',
      how: {
        title: 'Como faço um código QR para um evento?',
        steps: [
          'Dê um nome ao evento, uma data e hora de início e, se quiser, um fim.',
          'Adicione o local e uma descrição curta.',
          'Baixe o código para seu cartaz, convite ou ingresso.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de evento',
        items: [
          'Os horários são locais: o evento aparece no horário impresso em cada celular.',
          'Use “Dia inteiro” para feiras, feriados e festivais.',
          'Deixe a descrição curta: os detalhes ficam no seu site.',
        ],
      },
      faq: [
        {
          q: 'Funciona com o Calendário da Apple e o Google Agenda?',
          a: 'Sim. O código usa o formato padrão iCalendar, que os dois entendem.',
        },
        {
          q: 'E os fusos horários?',
          a: 'O horário é “flutuante”: o evento aparece no horário impresso onde quer que o celular esteja, que é o que um cartaz quer dizer.',
        },
        {
          q: 'Posso mudar o evento depois de imprimir?',
          a: 'Não, os dados ficam no código. Imprima um código novo se a data mudar.',
        },
      ],
    },
    social: {
      title: 'QR code grátis para Instagram, TikTok e mais',
      description:
        'Crie um QR code que abre o seu perfil no Instagram, TikTok, Facebook, YouTube, LinkedIn, X ou Telegram. Grátis, sem cadastro e sem expiração.',
      h1: 'QR code para redes sociais',
      name: 'QR code de redes sociais',
      card: 'Abre seu perfil em uma rede social.',
      intro:
        'Um QR code de redes sociais abre o seu perfil no app do Instagram, TikTok, Facebook, YouTube, LinkedIn, X ou Telegram: as pessoas seguem você com um scan, sem procurar o seu nome.',
      how: {
        title: 'Como criar um QR code para as minhas redes sociais?',
        steps: [
          'Escolha a rede e digite o seu nome de usuário, com ou sem @.',
          'Confira a prévia e adicione o logo da rede ou uma moldura “Siga-nos” se quiser.',
          'Baixe em PNG, SVG ou PDF para a vitrine, os folhetos ou as embalagens.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de redes sociais',
        items: [
          'Escaneie o código com o celular antes de imprimir: ele deve abrir o seu próprio perfil.',
          'Se mudar o nome de usuário, o código antigo deixa de encontrar você: crie um novo.',
          'Um código por rede é mais simples. Para vários perfis, use um link para uma página que reúna todos.',
        ],
      },
      faq: [
        {
          q: 'Um QR code de redes sociais expira?',
          a: 'Não. O código guarda o link do seu perfil, sem nenhum serviço no meio. Funciona enquanto o seu perfil existir com esse nome de usuário.',
        },
        {
          q: 'Ele abre o app ou o site?',
          a: 'Num celular com o app instalado, Instagram, TikTok, YouTube e os outros abrem o perfil no próprio app. Se não, o perfil abre no navegador.',
        },
        {
          q: 'Serve para uma página, um canal ou um grupo?',
          a: 'Sim. Cole o link da página, do canal ou do grupo no lugar do nome de usuário, e o código vai abri-lo.',
        },
      ],
    },
    review: {
      title: 'QR code grátis para avaliações no Google',
      description:
        'Receba mais avaliações no Google: um QR code que abre a janela de avaliação do seu negócio. Grátis, sem cadastro nem assinatura, sem expiração.',
      h1: 'QR code para avaliações no Google',
      name: 'QR code de avaliação Google',
      card: 'Pede uma avaliação aos clientes satisfeitos.',
      intro:
        'Um QR code de avaliação Google abre a janela “Escrever uma avaliação” do seu negócio no Google, com as estrelas prontas para tocar. Os clientes avaliam em segundos, sem precisar procurar você.',
      how: {
        title: 'Como criar um QR code para avaliações no Google?',
        steps: [
          'Encontre o ID do local (Place ID) do seu negócio com a ferramenta do Google, ou copie o link de avaliações do seu Perfil da Empresa.',
          'Cole aqui: a prévia mostra o código na hora.',
          'Adicione uma moldura “Escaneie para avaliar”, baixe e coloque no balcão, no recibo ou na mesa.',
        ],
      },
      tips: {
        title: 'Dicas para receber mais avaliações',
        items: [
          'Peça na hora certa: na conta, no recibo ou na sacola no caixa.',
          'Escaneie o código você mesmo uma vez: ele deve abrir a janela de avaliação do seu negócio.',
          'O Google proíbe recompensar avaliações: só peça, e responda às avaliações que receber.',
        ],
      },
      faq: [
        {
          q: 'Onde encontro o ID do meu local?',
          a: 'Procure o seu negócio no Place ID Finder do Google: o ID começa com ChIJ. Você também pode usar o link “Pedir avaliações” do seu Perfil da Empresa no Google.',
        },
        {
          q: 'O código de avaliação pode parar de funcionar?',
          a: 'Não. Ele guarda o link oficial de avaliação do Google, sem redirecionamento nosso nem de ninguém. Funciona enquanto o seu negócio estiver no Google.',
        },
        {
          q: 'Os clientes precisam de uma conta Google?',
          a: 'Sim, o Google pede login para deixar uma avaliação. A maioria dos celulares Android e muitos iPhones já estão conectados.',
        },
      ],
    },
    sepa: {
      title: 'QR code de pagamento SEPA grátis (EPC)',
      description:
        'Crie um QR code EPC para transferências SEPA: o app do banco preenche o IBAN, o nome, o valor e a referência. Grátis, privado e sem expiração.',
      h1: 'QR code para pagamento SEPA',
      name: 'QR code de pagamento SEPA',
      card: 'Preenche uma transferência em euros.',
      intro:
        'Um QR code de pagamento SEPA (padrão EPC, também chamado GiroCode) preenche uma transferência no app do banco de quem paga: o seu nome, o seu IBAN, o valor e a referência. Ninguém digita um IBAN à mão.',
      how: {
        title: 'Como criar um QR code para uma transferência?',
        steps: [
          'Digite o nome do beneficiário e o IBAN. O IBAN é verificado enquanto você digita.',
          'Adicione o valor e uma referência se souber, ou deixe para quem paga.',
          'Baixe o código e coloque na sua fatura, no pedido de doação ou na porta.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de pagamento',
        items: [
          'Teste com o app do seu banco antes de imprimir nas faturas.',
          'Muitos apps de banco na Alemanha, Áustria, Holanda e Bélgica leem o código; em outros países, depende do banco.',
          'Deixe o valor vazio para doações, assim cada pessoa escolhe quanto dar.',
        ],
      },
      faq: [
        {
          q: 'Um QR code SEPA é seguro?',
          a: 'Escanear não paga nada: só preenche a transferência, que quem paga confere e confirma no app do banco. O seu IBAN fica no seu dispositivo enquanto você cria o código.',
        },
        {
          q: 'Quais bancos leem o QR code EPC?',
          a: 'É um padrão do Conselho Europeu de Pagamentos. A maioria dos apps de banco na Alemanha, Áustria, Holanda, Bélgica e Finlândia lê o código, e mais bancos aderem a cada ano.',
        },
        {
          q: 'Serve para pagamentos em outra moeda?',
          a: 'Não. O QR code EPC é para transferências SEPA em euros. Para outros pagamentos, um código com o link da sua página de pagamento funciona melhor.',
        },
      ],
    },
    'swiss-qr-bill': {
      title: 'QR-fatura suíça grátis, sem cadastro',
      description:
        'Crie uma QR-fatura suíça sem cadastro: IBAN ou QR-IBAN verificado, seção de pagamento e recibo em PDF. Grátis, privado, feito no seu aparelho.',
      h1: 'Gerador de QR-fatura suíça',
      name: 'QR-fatura suíça',
      card: 'Pagar uma fatura suíça em francos ou euros.',
      intro:
        'Uma QR-fatura suíça traz um QR code com tudo o que é preciso para pagar: a conta, o nome e o endereço, o valor e a referência. Quem paga escaneia com o app de um banco suíço ou paga no balcão dos correios. Esta página cria o código e a seção de pagamento com o recibo.',
      how: {
        title: 'Como criar uma QR-fatura suíça?',
        steps: [
          'Digite o seu IBAN ou QR-IBAN, o seu nome e o endereço completo. A conta é verificada enquanto você digita.',
          'Adicione o valor, a referência e quem paga, ou deixe vazio para quem paga preencher.',
          'Baixe a seção de pagamento e o recibo em PDF, ou só o QR code no tamanho oficial.',
        ],
      },
      tips: {
        title: 'Dicas para QR-faturas',
        items: [
          'Imprima a 100 %: o código deve ter exatamente 46 mm de largura, sem ajustar à página.',
          'Escaneie a fatura com o app do seu banco antes de enviar e confira cada linha.',
          'Use papel branco, perfurado se a fatura puder ser paga no balcão dos correios.',
        ],
      },
      faq: [
        {
          q: 'Qual é a diferença entre IBAN e QR-IBAN?',
          a: 'O QR-IBAN é um segundo número que o banco fornece para faturas com uma referência QR de 27 dígitos, só em francos. Com o seu IBAN normal, a referência é opcional e começa com RF.',
        },
        {
          q: 'Segue as regras de novembro de 2025?',
          a: 'Sim. Só são usados endereços estruturados: rua, número, código postal, cidade e país têm cada um o seu campo, como os bancos suíços exigem agora. O layout segue a versão 2.4 das diretrizes da SIX.',
        },
        {
          q: 'Posso usar o meu logo ou as minhas cores?',
          a: 'Não. O padrão pede um código preto no branco com a cruz suíça no centro, por isso essas opções ficam desativadas aqui. O seu logo pode ir no resto da fatura.',
        },
      ],
    },
    pix: {
      title: 'Gerador de QR code Pix grátis',
      description:
        'Crie um QR code Pix estático com a sua chave, valor e descrição. A chave é verificada, nada é enviado e o código não expira. Grátis, sem cadastro.',
      h1: 'Gerador de QR code Pix',
      name: 'QR code Pix',
      card: 'Receber um Pix com a sua chave.',
      intro:
        'Um QR code Pix estático contém a sua chave Pix, o seu nome e, se você quiser, um valor. Quem paga escaneia com o app do banco, confere o nome e confirma. Um único código impresso pode ser pago muitas vezes, e você não precisa de nenhuma empresa de pagamentos para criá-lo.',
      how: {
        title: 'Como criar um QR code Pix?',
        steps: [
          'Escolha o tipo de chave (celular, e-mail, CPF ou CNPJ, aleatória) e digite. O formato e os dígitos verificadores são conferidos.',
          'Adicione o nome e a cidade de quem recebe. O valor e a descrição são opcionais.',
          'Baixe o código, pague uma vez com outra conta para testar e depois imprima.',
        ],
      },
      tips: {
        title: 'Dicas para códigos Pix',
        items: [
          'Use uma chave aleatória em placas públicas: CPF, celular ou e-mail podem ser lidos por qualquer pessoa que escaneie o código.',
          'Deixe o valor vazio no balcão ou para gorjetas, e preencha quando o preço for fixo.',
          'Confira as suas placas de vez em quando: alguém pode colar outro código em cima do seu.',
        ],
      },
      faq: [
        {
          q: 'O QR code Pix estático expira?',
          a: 'Não. Ele funciona enquanto a chave Pix estiver ativa no seu banco. Se você levar a chave para outro banco, o código acompanha; se apagar a chave, o código para de funcionar.',
        },
        {
          q: 'Por que quem paga vê outro nome?',
          a: 'O app do banco mostra o nome registrado na chave, não o que foi digitado aqui. Assim, quem paga confere para quem vai o dinheiro.',
        },
        {
          q: 'Qual é a diferença para o QR code Pix dinâmico?',
          a: 'O dinâmico é criado por um banco ou empresa de pagamentos para uma única cobrança, com vencimento, por exemplo. O estático pode ser criado por quem tem uma chave Pix e pago várias vezes.',
        },
      ],
    },
    upi: {
      title: 'Gerador de QR code UPI grátis',
      description:
        'Crie um QR code UPI com o seu ID UPI, com valor e nota se quiser. Grátis, sem cadastro, feito no seu aparelho e sem data de validade.',
      h1: 'Gerador de QR code UPI',
      name: 'QR code UPI',
      card: 'Receber pagamentos na Índia com um ID UPI.',
      intro:
        'Um QR code UPI abre o app UPI de quem paga com o seu ID e o seu nome já preenchidos, além do valor e de uma nota, se você quiser. Quem paga confere o nome e digita o PIN. Um único código impresso pode ser pago muitas vezes.',
      how: {
        title: 'Como criar um QR code UPI?',
        steps: [
          'Digite o seu ID UPI, como nome@banco. Ele fica no perfil do seu app UPI.',
          'Adicione o nome de quem recebe e, se precisar, o valor e uma nota.',
          'Baixe o código, pague um valor pequeno com outro celular para testar e depois imprima.',
        ],
      },
      tips: {
        title: 'Dicas para códigos UPI',
        items: [
          'Deixe o valor vazio no balcão da loja: quem paga digita.',
          'Teste o código com dois ou três apps UPI, principalmente se definir um valor.',
          'Confira as suas placas de vez em quando: alguém pode colar outro código em cima do seu.',
        ],
      },
      faq: [
        {
          q: 'Funciona com todos os apps UPI?',
          a: 'O código segue o formato de links UPI da NPCI, que os apps UPI leem. Cada app pode ter os seus limites, por exemplo para códigos com valor fixo, então teste o seu antes de imprimir muitas cópias.',
        },
        {
          q: 'Por que o app diz que não pode verificar a origem?',
          a: 'Códigos criados por um banco ou app de pagamento podem ter uma assinatura digital. Um código que você mesmo cria não tem, por isso alguns apps mostram um aviso antes do pagamento. Quem paga deve conferir o nome exibido.',
        },
        {
          q: 'É seguro compartilhar o meu ID UPI em um código?',
          a: 'Ele só permite que enviem dinheiro para você. Ninguém consegue tirar dinheiro da sua conta com ele. E você nunca precisa digitar o PIN para receber um pagamento.',
        },
      ],
    },
    'gs1-digital-link': {
      title: 'QR code GS1 Digital Link grátis',
      description:
        'Transforme o seu GTIN em um QR code GS1 Digital Link, com lote, número de série e validade. Dígito verificador conferido, grátis e privado.',
      h1: 'Gerador de GS1 Digital Link',
      name: 'QR code GS1 Digital Link',
      card: 'Um só código de produto para celulares e caixas.',
      intro:
        'Um GS1 Digital Link é um endereço web que contém o GTIN do seu produto, o número abaixo do código de barras. Um celular abre como um link, e um caixa que lê QR codes encontra nele o número do produto. Esta página escreve o endereço como o padrão GS1 pede, e o código nunca passa por nós.',
      how: {
        title: 'Como criar um código GS1 Digital Link?',
        steps: [
          'Digite o GTIN do seu produto: 8, 12, 13 ou 14 dígitos. O dígito verificador é conferido.',
          'Adicione o lote, o número de série ou a data de validade se for imprimir, e o seu domínio se já estiver pronto.',
          'Baixe o código em SVG, PDF ou EPS para a embalagem e escaneie uma prova impressa antes da tiragem completa.',
        ],
      },
      tips: {
        title: 'Dicas para códigos de produto',
        items: [
          'Mantenha também o código de barras comum na embalagem, a menos que todas as lojas que vendem o seu produto confirmem que leem QR codes.',
          'Use módulos escuros em um fundo claro liso e deixe vazia a margem em volta do código.',
          'Tem muitos produtos? A ferramenta em massa aceita um arquivo CSV com uma coluna gtin.',
        ],
      },
      faq: [
        {
          q: 'Onde consigo um GTIN?',
          a: 'Na organização GS1 do seu país, que dá a cada empresa a sua própria série de números. Um número inventado pode pertencer ao produto de outra empresa, por isso nunca geramos um.',
        },
        {
          q: 'O que abre quando alguém escaneia o código?',
          a: 'Com id.gs1.org, a página que a GS1 mostra para esse produto, ou os links que a sua empresa registrou na GS1. Com o seu domínio, o seu site precisa responder nesse endereço: prepare-o antes de imprimir.',
        },
        {
          q: 'É a mesma coisa que um QR code dinâmico?',
          a: 'Não. O código contém um endereço simples com o número do produto, no domínio da GS1 ou no seu. Não há intermediário nem assinatura, e quem tem o domínio decide o que aparece.',
        },
      ],
    },
  },
};
