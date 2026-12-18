import type { FaqContent } from './types.ts';

export const pt: FaqContent = {
  ui: {
    title: 'Perguntas sobre QR code',
    description:
      'QR code expira? Que tamanho imprimir? Dá para contar scans de graça? Respostas curtas para criar, imprimir e conferir um QR code.',
    h1: 'Perguntas sobre QR codes',
    intro: 'Primeiro a resposta curta, e um link quando há mais a dizer.',
  },
  groups: {
    basics: {
      title: 'O básico',
      items: {
        'what-is-it': [
          'O que é um QR code?',
          'Um código de barras quadrado que a câmera do celular sabe ler. Ele guarda um texto curto: quase sempre um endereço da web, mas também um acesso Wi-Fi, um contato ou um pagamento. O celular reconhece o tipo de conteúdo e oferece a ação certa.',
        ],
        expire: [
          'Um QR code pode expirar?',
          'O desenho, nunca. O que pode parar é um serviço no meio: um código “dinâmico” passa pelo servidor de uma empresa e para quando o teste ou a assinatura termina. Um código estático não tem intermediário.',
        ],
        free: [
          'Posso usar um QR code grátis na minha empresa?',
          'Sim. O padrão é de uso livre, e os códigos criados aqui podem ir em produtos, cardápios e anúncios sem pagar nem citar ninguém. “QR Code” é uma marca registrada da Denso Wave, a empresa que o inventou.',
        ],
        'app-to-scan': [
          'Preciso de um app para ler um QR code?',
          'Em um celular recente, não: abra a câmera, aponte para o código e toque no aviso que aparece. Em um aparelho mais antigo, o Google Lens ou um leitor de QR faz o mesmo.',
        ],
        offline: [
          'QR code funciona sem internet?',
          'A leitura, sim: o conteúdo está no desenho. Texto, acesso Wi-Fi e contato funcionam totalmente sem conexão. Um link também é lido, mas a página que ele abre precisa de internet.',
        ],
      },
    },
    creating: {
      title: 'Criar um código',
      items: {
        link: [
          'Como faço um QR code para um link?',
          'Cole o endereço no gerador e baixe a imagem: o código aparece enquanto você digita. Use um endereço curto: o código fica mais simples e pode ser lido de mais longe.',
        ],
        'wifi-code': [
          'Como faço um QR code para o meu Wi-Fi?',
          'Digite o nome da rede e a senha exatamente como são, com as maiúsculas, e escolha a segurança indicada no roteador (quase sempre WPA). Os convidados escaneiam e entram sem digitar nada.',
        ],
        pdf: [
          'Um QR code pode abrir um PDF?',
          'Sim, por meio de um link. Um PDF é grande demais para caber no desenho: coloque o arquivo no seu site ou na nuvem e crie um código para o endereço dele.',
        ],
        'change-after-print': [
          'Posso mudar o destino de um código impresso?',
          'O código não, mas a página por trás dele sim. Faça o código abrir uma página do seu próprio site, e edite ou redirecione essa página quando quiser.',
        ],
        'many-codes': [
          'Como faço vários QR codes de uma vez?',
          'Cole uma lista ou abra um arquivo CSV no gerador em massa: ele cria até 500 códigos no mesmo estilo e entrega um ZIP. Cada linha pode ter seu nome de arquivo e seu texto.',
        ],
        'count-scans': [
          'Dá para contar os scans sem pagar?',
          'Sim, se o código abre o seu próprio site. Adicione etiquetas UTM ao link, e as suas estatísticas de sempre mostrarão as visitas que vieram do código.',
        ],
      },
    },
    design: {
      title: 'Design',
      items: {
        logo: [
          'Posso colocar um logo no meio?',
          'Sim. Um QR code leva dados de reserva e continua legível com uma pequena parte coberta. Mantenha o logo abaixo de um terço da largura e não mexa nos três quadrados dos cantos.',
        ],
        colors: [
          'QR code pode ser colorido?',
          'Sim, desde que os pontos fiquem bem mais escuros que o fundo. Azul-marinho, verde-escuro ou vinho no branco são seguros. Pontos amarelos ou em tom pastel, não.',
        ],
        round: [
          'QR code pode ser redondo?',
          'O código continua quadrado, mas pode ficar em um disco cercado de pontos decorativos. No gerador, abra Personalizar, depois Moldura, e escolha o formato redondo. Reserve mais espaço, pois o código fica menor dentro do disco.',
        ],
        'file-format': [
          'Que arquivo mando para a gráfica?',
          'Um arquivo vetorial: PDF ou SVG, ou EPS se a gráfica pedir. Ele pode ser ampliado até o tamanho de um banner sem borrar. Deixe o PNG para telas e documentos de escritório.',
        ],
        'call-to-action': [
          'Devo escrever algo ao lado do código?',
          'Sim. Diga o que a pessoa vai encontrar: “Ver o cardápio”, “Conectar ao Wi-Fi”. Um código sozinho não dá motivo para escanear, e algumas palavras passam confiança.',
        ],
      },
    },
    printing: {
      title: 'Impressão',
      items: {
        size: [
          'Qual é o tamanho mínimo de um código impresso?',
          'Cerca de 2 cm para algo que se segura na mão. Para o resto, divida a distância por dez: um código lido a 2 m deve ter 20 cm de largura.',
        ],
        margin: [
          'Por que o QR code precisa de uma borda branca?',
          'A câmera usa essa borda para achar onde o código começa. O padrão pede uma margem vazia de quatro pontos em cada lado. Texto ou imagem colados no código são uma causa comum de falha.',
        ],
        stickers: [
          'Como imprimo adesivos com QR code?',
          'Crie o código, abra “Kit para imprimir” e escolha a folha de adesivos: redondos ou quadrados, de 3 a 5 cm, com linhas de corte. Imprima o PDF a 100 % em papel adesivo, sem “ajustar à página”.',
        ],
        'test-before-print': [
          'Como testo um código antes de imprimir?',
          'Imprima uma cópia no tamanho final, coloque no lugar certo e escaneie com dois celulares diferentes, na luz real. Confira se a página certa abre e imprima o resto.',
        ],
        'nfc-tag': [
          'É melhor QR code ou tag NFC?',
          'O QR code não custa nada e funciona em qualquer celular, mesmo de longe. A tag NFC é mais rápida, mas precisa ser comprada e tocada. Em uma mesa ou balcão, os dois se completam bem.',
        ],
      },
    },
    safety: {
      title: 'Segurança e privacidade',
      items: {
        dangerous: [
          'Um QR code pode ser perigoso?',
          'Escanear só mostra um conteúdo: o risco está no que vem depois. Golpistas colam os códigos deles sobre os verdadeiros, em parquímetros ou em cartas falsas, para levar você a uma página que pede cartão ou senha.',
        ],
        'check-a-code': [
          'Como confiro um código antes de abrir?',
          'Leia o endereço que o celular mostra antes de tocar. Na dúvida, tire uma foto e abra no nosso leitor: ele mostra todo o conteúdo e aponta os sinais comuns de golpe.',
        ],
        'wifi-password': [
          'Dá para ler minha senha em um código Wi-Fi?',
          'Sim. Quem escaneia pode ver a senha, como se ela estivesse escrita na parede. Use uma rede de convidados e troque a senha se uma foto do código circular.',
        ],
        'my-data': [
          'O que este site sabe sobre os meus códigos?',
          'Nada sobre o conteúdo. Quem desenha os códigos é o seu navegador: você pode desligar a internet e continuar criando. As estatísticas de visita só são coletadas se você aceitar.',
        ],
        'who-sees-scans': [
          'Quem criou o código vê quem escaneou?',
          'Com um código estático, só o site aberto vê uma visita, como qualquer outra. Com um código dinâmico, o serviço no meio também registra a hora, o local aproximado e o tipo de celular.',
        ],
      },
    },
    payments: {
      title: 'Pagamentos e produtos',
      items: {
        'bank-transfer': [
          'Posso receber pagamentos na Europa com QR code?',
          'Sim, sem empresa de pagamento. Um código SEPA preenche uma transferência em euros no app do banco de quem paga, com seu IBAN, o valor e a referência. A pessoa confere e confirma.',
        ],
        'swiss-bill': [
          'Como coloco uma QR-fatura suíça em uma fatura?',
          'Informe seu IBAN, seu endereço e o valor, baixe a seção de pagamento em PDF e coloque no pé de uma fatura A4. Agora só são aceitos endereços estruturados.',
        ],
        'pix-upi': [
          'Pix e UPI também usam QR code?',
          'Sim. No Brasil, um código Pix estático contém a sua chave; na Índia, um código UPI contém o seu ID UPI. Os dois podem ter um valor fixo ou deixar quem paga digitar.',
        ],
        barcode: [
          'O QR code vai substituir o código de barras dos produtos?',
          'Primeiro, os dois vão conviver. Lojas do mundo todo preparam os caixas para ler códigos 2D até o fim de 2027. Enquanto nem todas as lojas onde você vende conseguirem, mantenha também o código de barras comum na embalagem.',
        ],
      },
    },
  },
};
