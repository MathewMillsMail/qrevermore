import type { GuidesContent } from './types.ts';

export const es: GuidesContent = {
  ui: {
    title: 'Guías sobre códigos QR',
    description:
      'Guías breves y prácticas: a qué tamaño imprimir un código QR, qué colores se escanean, estático o dinámico, y cómo compartir el wifi.',
    intro: 'Respuestas breves a lo que la gente se pregunta antes de imprimir un código QR.',
  },
  guides: {
    'print-size': {
      title: '¿A qué tamaño imprimir un código QR?',
      description:
        'La regla del 10 a 1: un código QR debe medir al menos una décima parte de la distancia de escaneo. Tamaños para tarjetas, cartas, carteles y rótulos.',
      h1: '¿A qué tamaño hay que imprimir un código QR?',
      intro:
        'El código debe medir al menos una décima parte de la distancia desde la que se escanea: 2 cm en una tarjeta que se sostiene en la mano, 10 cm en un cartel leído a 1 m y 30 cm en un rótulo a 3 m.',
      sections: [
        {
          title: '¿Qué es la regla del 10 a 1?',
          paragraphs: [
            'La cámara del móvil lee bien un código QR cuando su ancho es más o menos una décima parte de la distancia entre el móvil y el código. El doble de distancia pide el doble de tamaño.',
          ],
          list: [
            'Tarjeta de visita o etiqueta, en la mano (20 cm): 2 cm.',
            'Soporte de mesa o carta (30 a 50 cm): de 3 a 5 cm.',
            'Folleto o cartel a la distancia del brazo (1 m): 10 cm.',
            'Escaparate o rótulo (3 m): 30 cm.',
          ],
        },
        {
          title: '¿Cambia el contenido el tamaño necesario?',
          paragraphs: [
            'Sí. Cuanto más contiene el código, más puntos tiene y más pequeño es cada punto a igual tamaño. Un enlace corto da un código sencillo; una tarjeta de contacto completa, uno denso. Para códigos densos, añade entre un 30 y un 50 % a los tamaños de arriba.',
          ],
        },
        {
          title: '¿Cuánto margen blanco necesita un código QR?',
          paragraphs: [
            'Deja un margen vacío de al menos cuatro puntos alrededor del código, en un color claro. Sin él, la cámara encuentra mal los bordes. QRevermore lo añade por defecto: no lo recortes en tu diseño.',
          ],
        },
        {
          title: '¿PNG o SVG para imprimir?',
          paragraphs: [
            'El SVG se ve nítido a cualquier tamaño y es lo que prefieren las imprentas. Si usas PNG, descárgalo a 2048 o 4096 píxeles para formatos grandes y nunca amplíes una imagen pequeña.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Crear un código QR' },
    },
    colors: {
      title: 'Colores de código QR que se escanean',
      description:
        'Qué colores usar en un código QR: puntos oscuros sobre fondo claro, suficiente contraste y cuidado con el logo. Cómo personalizarlo sin romperlo.',
      h1: '¿Qué colores puede tener un código QR?',
      intro:
        'Cualquier color sirve si los puntos son claramente más oscuros que el fondo. Busca un contraste de al menos 4,5 a 1, mantén el fondo claro y prueba el código antes de imprimir.',
      sections: [
        {
          title: '¿Por qué los puntos deben ser más oscuros que el fondo?',
          paragraphs: [
            'Los lectores buscan módulos oscuros sobre fondo claro. Muchos móviles leen también códigos invertidos (puntos claros sobre fondo oscuro), pero algunos lectores y apps antiguos no: es una apuesta arriesgada para imprimir.',
          ],
        },
        {
          title: '¿Cuánto contraste es suficiente?',
          paragraphs: [
            'Un contraste de 4,5:1 o más es seguro. Azul marino, verde oscuro, burdeos o morado intenso sobre blanco pasan; los puntos amarillos, gris claro o pastel, no. QRevermore muestra el contraste y te avisa por debajo del nivel seguro.',
          ],
          list: [
            'Bien: #111827 sobre blanco (17:1), #064e3b sobre blanco (10:1).',
            'Arriesgado: #9ca3af sobre blanco (2,5:1), colores pastel sobre crema.',
          ],
        },
        {
          title: '¿Puedo añadir mi logo?',
          paragraphs: [
            'Sí, hasta un 30 % del ancho del código. El logo tapa algunos puntos: usa la máxima corrección de errores (H), que QRevermore activa sola al añadir un logo. Una placa blanca detrás del logo ayuda a leerlo.',
          ],
        },
        {
          title: '¿Qué más estropea un código personalizado?',
          paragraphs: [
            'Las imágenes de fondo recargadas, los degradados que se aclaran demasiado por un lado y las esquinas (los tres cuadrados grandes) en un color pálido. Comprueba que el código se escanea tras cada cambio: QRevermore lo lee en tu dispositivo y propone un arreglo si hace falta.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Diseñar un código QR' },
    },
    'static-vs-dynamic': {
      title: 'Código QR estático o dinámico: ¿cuál elegir?',
      description:
        'Un código QR estático contiene la información y nunca caduca. Uno dinámico pasa por un servicio y puede dejar de funcionar. Cuándo usar cada uno.',
      h1: 'Código QR estático o dinámico: ¿qué diferencia hay?',
      intro:
        'Un código QR estático contiene la información y funciona para siempre. Uno dinámico contiene un enlace corto a un servicio que redirige: puedes cambiar el destino, pero el código solo funciona mientras exista el servicio.',
      sections: [
        {
          title: '¿Qué es un código QR estático?',
          paragraphs: [
            'El enlace, el texto o los datos del wifi van escritos en el dibujo. Ningún servidor interviene al escanear: nada puede caducar, pausarse ni rastrear el escaneo. Para cambiar el contenido, se crea un código nuevo.',
          ],
        },
        {
          title: '¿Qué es un código QR dinámico?',
          paragraphs: [
            'El código apunta a una dirección corta de un servicio de códigos QR, que reenvía a tu enlace real. Puedes cambiar el destino después de imprimir y contar los escaneos. Pero si termina la suscripción o cierra el servicio, todos los códigos impresos dejan de funcionar.',
          ],
        },
        {
          title: '¿Por qué algunos códigos QR «gratis» dejan de funcionar?',
          paragraphs: [
            'Muchos generadores crean códigos dinámicos por defecto, gratis durante una prueba. Al terminar la prueba, la redirección se corta o muestra un anuncio hasta que pagas. Restaurantes y tiendas suelen descubrirlo tras imprimir cientos de copias.',
          ],
        },
        {
          title: '¿Cuál debo usar?',
          paragraphs: [
            'Elige estático cuando el contenido no va a cambiar: wifi, tarjeta de contacto, una carta en una web que controlas, una dirección. Elige dinámico solo si de verdad necesitas cambiar el destino o contar escaneos, con un servicio que nunca tome como rehenes tus códigos impresos.',
          ],
          list: [
            'Truco: para tener la flexibilidad de un código dinámico con uno estático, enlaza a una página de tu propia web y actualiza esa página.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Crear un código QR estático' },
    },
    'wifi-security': {
      title: '¿Es seguro un código QR de wifi?',
      description:
        'Un código QR de wifi contiene tu contraseña tal cual. Quién puede leerla, por qué una red de invitados es más segura y qué hacer al cambiar la contraseña.',
      h1: '¿Es seguro compartir el wifi con un código QR?',
      intro:
        'Un código QR de wifi es tan seguro como una contraseña escrita en una tarjeta: quien lo escanee o le haga una foto puede conectarse. Comparte una red de invitados, pon el código donde solo lo vean tus invitados y vuelve a imprimirlo si cambias la contraseña.',
      sections: [
        {
          title: '¿Qué contiene un código QR de wifi?',
          paragraphs: [
            'El nombre de la red, el tipo de seguridad y la contraseña, sin cifrar. Cualquier lector de códigos QR los muestra: trata el código como la propia contraseña.',
          ],
        },
        {
          title: '¿Cómo comparto el wifi de forma segura?',
          paragraphs: ['Unos cuantos hábitos mantienen privada tu red principal:'],
          list: [
            'Crea una red de invitados en tu router y comparte solo esa.',
            'Usa seguridad WPA2 o WPA3 con una contraseña larga.',
            'Pon el código dentro del local, no en el escaparate ni en internet.',
            'Cambia de vez en cuando la contraseña de invitados e imprime un código nuevo.',
          ],
        },
        {
          title: '¿Una red oculta es más segura?',
          paragraphs: [
            'No mucho. Una red oculta emite lo suficiente para que la encuentre quien la busque. El código puede conectarse igualmente: QRevermore tiene la opción «Red oculta» para eso.',
          ],
        },
        {
          title: '¿QRevermore ve mi contraseña wifi?',
          paragraphs: [
            'No. El código se crea en tu navegador y no se envía nada a ningún servidor. El enlace de diseño que puedes copiar tampoco incluye la contraseña: compartir un enlace nunca comparte tu wifi.',
          ],
        },
      ],
      cta: { type: 'wifi', label: 'Crear un código QR de wifi' },
    },
    'qr-code-not-working': {
      title: '¿Por qué mi código QR dejó de funcionar?',
      description:
        'Un código QR que deja de funcionar solía ser dinámico: su servicio cortó la redirección. Cómo comprobar el tuyo y cambiarlo por uno que nunca caduca.',
      h1: '¿Por qué mi código QR dejó de funcionar?',
      intro:
        'Lo más habitual es que el código fuera dinámico: pasaba por un servicio de códigos QR que redirigía a tu página, y la redirección se cortó al terminar la prueba o la suscripción. Un código estático contiene el enlace en sí: nadie puede apagarlo.',
      sections: [
        {
          title: '¿Mi código era dinámico?',
          paragraphs: [
            'Escanéalo, o abre una foto en un lector de códigos QR, y mira la dirección antes de abrirla. Si empieza por el dominio de un servicio de QR o de un acortador en lugar del de tu web, cada escaneo depende de ese servicio.',
          ],
          list: [
            'Un código dinámico muestra una dirección corta en el dominio de otro.',
            'Un código estático muestra tu propia dirección, o directamente la red Wi-Fi, el contacto o el texto.',
          ],
        },
        {
          title: '¿Qué más puede impedir que funcione?',
          paragraphs: [
            'Si la dirección es correcta, el problema está en la página o en la impresión.',
          ],
          list: [
            'La página se movió o se borró: el código sigue abriendo la dirección antigua.',
            'El código es demasiado pequeño para la distancia de escaneo.',
            'Poco contraste, un margen recortado o un logo que tapa demasiado.',
          ],
        },
        {
          title: '¿Cómo lo arreglo sin reimprimir todo?',
          paragraphs: [
            'Si aún controlas la dirección del código, redirígela a la página correcta. Si el código pasa por un servicio que ya no pagas, no se puede cambiar: crea un código estático con la dirección final y sustituye las impresiones, empezando por las más escaneadas.',
          ],
        },
        {
          title: '¿Cómo me aseguro de que el nuevo dure?',
          paragraphs: [
            'Hazlo estático, hacia una dirección tuya, y pruébalo antes de imprimir: QRevermore lee cada código en tu dispositivo y puede simular un escaneo de lejos, borroso o dañado.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Crear un código estático de reemplazo',
      },
    },
    'restaurant-menu-qr-code': {
      title: 'Código QR para el menú de un restaurante',
      description:
        'Publica tu menú, crea un código QR gratis que nunca caduca, imprímelo en un expositor de mesa y pruébalo. Paso a paso, con tamaños y consejos.',
      h1: '¿Cómo hago un código QR para el menú de mi restaurante?',
      intro:
        'Publica el menú (una página de tu web o un PDF que alojes), crea un código QR estático con su dirección, imprímelo en un expositor de mesa de al menos 3 cm y escanéalo una vez desde una silla antes de imprimir el resto.',
      sections: [
        {
          title: '¿Dónde debe estar el menú?',
          paragraphs: [
            'En una dirección que controles: una página de tu web o un PDF en tu propio almacenamiento con un enlace estable. Así puedes cambiar el menú sin tocar el código, que funciona mientras exista la dirección.',
          ],
        },
        {
          title: '¿Cómo debe verse el código?',
          paragraphs: [
            'Puntos oscuros sobre fondo claro, tus colores en el marco y una llamada a la acción como «Escanea para ver el menú». La plantilla Restaurante de QRevermore lo hace en un clic, y el texto bajo el código muestra la dirección para quien no pueda escanear.',
          ],
        },
        {
          title: '¿De qué tamaño imprimirlo?',
          paragraphs: [
            'Una mesa se escanea a 30–50 cm, así que el código necesita 3 a 5 cm. Un expositor doblado lo muestra a ambos lados de la mesa; una pegatina de escaparate leída desde la calle necesita 15 cm o más.',
          ],
          list: [
            'Expositor o carta: 3–5 cm.',
            'Mostrador o cartel de pared: 10 cm.',
            'Escaparate: 15–30 cm.',
          ],
        },
        {
          title: '¿Qué compruebo antes de imprimir?',
          paragraphs: [
            'Escanea una prueba con dos teléfonos distintos, con la luz del restaurante. La sala oscura es la trampa habitual: mantén un buen contraste y evita plastificados brillantes, que reflejan.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Crear un QR para el menú',
      },
    },
    'qr-code-with-logo': {
      title: 'Cómo hacer un código QR con logo',
      description:
        'Añade un logo a un código QR sin romperlo: menos del 30 % del ancho, corrección de errores alta, un fondo claro y una prueba. Gratis y privado.',
      h1: '¿Cómo añado un logo a un código QR?',
      intro:
        'Mantén el logo por debajo del 30 % del ancho del código, sube la corrección de errores a H, pon un fondo claro detrás y comprueba que sigue escaneándose. QRevermore ajusta la corrección y hace la comprobación por ti.',
      sections: [
        {
          title: '¿Por qué un QR puede perder puntos y seguir funcionando?',
          paragraphs: [
            'Los códigos QR llevan datos redundantes, la corrección de errores. En el nivel H puede faltar hasta un 30 % del código y el lector reconstruye el contenido. El logo usa parte de ese margen, por eso debe ser pequeño.',
          ],
        },
        {
          title: '¿Dónde va el logo?',
          paragraphs: [
            'En el centro. Nunca tapes los tres cuadrados grandes de las esquinas, que el lector usa para encontrar el código, y deja vacío el margen alrededor.',
          ],
        },
        {
          title: '¿Qué archivo de logo funciona mejor?',
          paragraphs: [
            'Una versión cuadrada, simple y legible en pequeño: un símbolo o iniciales mejor que el nombre completo. Un SVG o un PNG con fondo transparente da el resultado más nítido al imprimir.',
          ],
        },
        {
          title: '¿Cómo sé que sigue escaneándose?',
          paragraphs: [
            'Pruébalo antes de imprimir. QRevermore lee el código en tu dispositivo tras cada cambio, y su prueba de robustez simula un escaneo de lejos, borroso, con poca luz o dañado. Si le cuesta, reduce el logo o acorta el contenido.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Añadir un logo a un código QR',
      },
    },
    'do-qr-codes-expire': {
      title: '¿Los códigos QR caducan? Revisa el tuyo',
      description:
        'Un código QR estático no caduca nunca. Uno de prueba o dinámico puede pararse con la suscripción. Cómo distinguirlos antes de imprimir.',
      h1: '¿Los códigos QR caducan?',
      intro:
        'Un código QR no tiene fecha de caducidad: es solo un dibujo que guarda texto. Lo que puede pararse es el servicio que hay detrás de algunos. Si el tuyo pasa por el enlace corto de una empresa, funciona solo mientras esa cuenta esté activa.',
      sections: [
        {
          title: '¿Qué códigos pueden dejar de funcionar?',
          paragraphs: [
            'Los dinámicos, que muchos generadores «gratis» crean por defecto. El dibujo guarda una dirección corta del servicio, que luego lleva a tu página. Al acabar la prueba, el servicio puede apagar esa dirección o mostrar su propia página.',
            'Un código estático guarda tu dirección directamente. No hay nada en medio, así que no hay nada que apagar.',
          ],
        },
        {
          title: '¿Cómo reviso un código que ya tengo?',
          paragraphs: [
            'Escanéalo y lee la dirección antes de abrirla. Si es tu propia web, el código es estático. Si no reconoces la dirección, pasa por un servicio.',
            'Nuestro lector lo hace por ti: dale una foto o una captura, y te dice el nombre del servicio si lo conoce.',
          ],
          href: '/qr-code-reader',
        },
        {
          title: '¿Qué más puede hacer fallar un código estático?',
          paragraphs: ['El código dura tanto como aquello a lo que apunta.'],
          list: [
            'La página se movió o se borró: conserva la dirección o redirige la antigua.',
            'No se renovó el dominio.',
            'Cambió la contraseña del wifi o el número de teléfono.',
            'La impresión se ha borrado, rayado o tapado.',
          ],
        },
        {
          title: '¿Y si mi código impreso ya no funciona?',
          paragraphs: [
            'Si la cuenta aún existe, entra y apunta a qué dirección llevaba. Después crea un código estático para esa misma dirección y cambia las copias, o pega una pegatina encima. Un dibujo ya impreso no se puede modificar.',
          ],
          href: '/guides/qr-code-not-working',
        },
      ],
      cta: { type: 'url', label: 'Crear un código que no caduca' },
    },
    'track-qr-code-scans': {
      title: 'Cómo medir los escaneos de un QR gratis',
      description:
        'Cuenta las visitas que trae un código QR con etiquetas UTM y tus propias estadísticas: sin suscripción, sin redirección y sin caducidad.',
      h1: 'Cómo medir gratis los escaneos de un código QR',
      intro:
        'Añade etiquetas UTM al enlace antes de crear el código. Cada escaneo aparece entonces en tus propias estadísticas como una visita de ese cartel, folleto o mesa, sin ningún servicio de seguimiento en medio.',
      sections: [
        {
          title: '¿Qué son las etiquetas UTM?',
          paragraphs: [
            'Marcas cortas al final de un enlace que Google Analytics, Matomo o Plausible leen al llegar. No cambian la página que se abre.',
          ],
          list: [
            'utm_source: dónde está el código, por ejemplo «cartel».',
            'utm_medium: el tipo de canal. Pon «qr» en todos.',
            'utm_campaign: para qué es, por ejemplo «menu-verano».',
          ],
        },
        {
          title: '¿Cómo las añado a mi código?',
          paragraphs: [
            'Escribe tu enlace en el generador, abre «Mide los escaneos en tus estadísticas» y elige dónde estará el código. Las etiquetas se añaden solas. Descarga el código y escanéalo una vez para comprobar que la página se abre.',
            'Para varios lugares, crea un código por lugar y cambia solo la fuente: verás cuál funciona mejor.',
          ],
          href: '/url',
        },
        {
          title: '¿Dónde veo el resultado?',
          paragraphs: [
            'En Google Analytics, abre Informes, Adquisición, Adquisición de tráfico, y mira «Fuente/medio de la sesión». Tu código aparece, por ejemplo, como «cartel / qr». Puede tardar un día.',
          ],
        },
        {
          title: '¿Qué límites tiene?',
          paragraphs: [
            'Cuentas visitas, no escaneos: quien cierra la página antes de que cargue, bloquea las estadísticas o rechaza las cookies no se cuenta. Solo sirve para páginas donde tienes estadísticas instaladas, así que no para un perfil de redes sociales ni para un código wifi.',
            'Las etiquetas alargan el enlace y hacen el código más denso. Que sean cortas, e imprime un poco más grande.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Crear un código con etiquetas' },
    },
    'pdf-qr-code': {
      title: 'Cómo crear un código QR para un PDF',
      description:
        'Sube el PDF, copia su enlace y crea un código QR estático. Con Google Drive, Dropbox o GitHub, y cómo actualizar el archivo después.',
      h1: 'Cómo crear un código QR para un PDF que no caduca',
      intro:
        'Un PDF no cabe en un código QR, así que el código guarda un enlace al archivo. Súbelo a un sitio que controles, copia su enlace público y crea un código estático para ese enlace.',
      sections: [
        {
          title: '¿Dónde pongo el PDF?',
          paragraphs: [
            'Lo mejor es tu propia web: la dirección es tuya y nadie te la puede quitar. Si no tienes, sirve un almacenamiento en la nube.',
          ],
          list: [
            'Google Drive: comparte el archivo con «Cualquier persona con el enlace», como lector, y copia el enlace.',
            'Dropbox: crea un enlace para compartir y comprueba que no tenga fecha de caducidad.',
            'GitHub: añade el archivo a un repositorio público con GitHub Pages activado. Debe pesar menos de 100 MB.',
          ],
        },
        {
          title: '¿Cómo creo el código?',
          paragraphs: [
            'Pega el enlace en el generador y descarga el código. Luego abre el enlace en una ventana privada, donde no has iniciado sesión: si pide una cuenta, el archivo aún no es público.',
          ],
          href: '/url',
        },
        {
          title: '¿Puedo actualizar el PDF después de imprimir?',
          paragraphs: [
            'Sí, si el enlace no cambia. En Google Drive, desde un ordenador, usa «Gestionar versiones» y sube el PDF nuevo: no borres el archivo antiguo, porque uno nuevo recibe otro enlace. En tu web, sustituye el archivo con el mismo nombre. Con Dropbox, sustituye el archivo y vuelve a probar el enlace.',
          ],
        },
        {
          title: '¿Qué puede romper el enlace?',
          paragraphs: [
            'Borrar el archivo, dejar de compartirlo o perder la cuenta. Google puede eliminar una cuenta que nadie usa desde hace dos años. Además, un PDF se lee mal en el móvil: para una carta o unos precios, suele ser mejor una página web sencilla.',
          ],
          href: '/guides/restaurant-menu-qr-code',
        },
      ],
      cta: { type: 'url', label: 'Crear un código para mi PDF' },
    },
    'swiss-qr-bill': {
      title: 'Cómo crear una QR-factura suiza',
      description:
        'Qué necesita una QR-factura suiza: IBAN o QR-IBAN, dirección estructurada, referencia y papel perforado. Créala gratis en tu navegador.',
      h1: 'Cómo crear una QR-factura suiza',
      intro:
        'Necesitas un IBAN de Suiza o Liechtenstein, tu dirección completa y, si quieres, un importe y una referencia. El generador prepara el recibo y la sección de pago, listos para el pie de tu factura.',
      sections: [
        {
          title: '¿Qué datos necesito?',
          paragraphs: [
            'La dirección debe ser estructurada: calle, número, código postal, localidad y país en campos separados. Los bancos ya no aceptan las antiguas líneas de dirección.',
          ],
          list: [
            'Tu IBAN (CH o LI), tu nombre y tu dirección.',
            'La moneda: francos suizos o euros.',
            'El importe, o nada si lo decide quien paga.',
            'La dirección de quien paga, opcional.',
          ],
        },
        {
          title: '¿Qué referencia debo usar?',
          paragraphs: [
            'Con un QR-IBAN, la referencia QR de 27 cifras es obligatoria. Con un IBAN normal, puedes usar una referencia de acreedor que empieza por RF, o ninguna, y escribir un mensaje como el número de factura. Gracias a la referencia, el programa de contabilidad reconoce el pago.',
          ],
        },
        {
          title: '¿Cómo la pongo en mi factura?',
          paragraphs: [
            'El recibo y la sección de pago ocupan todo el ancho de una hoja A4 y los 105 mm inferiores. Si envías la factura por correo postal, esa parte debe ir en papel perforado para poder separarla. Si envías un PDF, no hace falta. Imprime al 100 %, nunca con «ajustar a la página».',
          ],
        },
        {
          title: '¿Cómo la compruebo antes de enviarla?',
          paragraphs: [
            'Abre la app de tu banco y escanea la factura como si fueras a pagarla, sin confirmar. El nombre, el IBAN, el importe y la referencia deben ser correctos.',
          ],
        },
      ],
      cta: { type: 'swiss-qr-bill', label: 'Crear una QR-factura' },
    },
    'gs1-digital-link': {
      title: 'GS1 Digital Link: códigos QR en productos',
      description:
        'GS1 Digital Link pone el número del producto en una dirección web: un solo código QR para la caja y para los clientes. Cómo funciona.',
      h1: 'Códigos QR en productos: ¿qué es GS1 Digital Link?',
      intro:
        'Es una dirección web que contiene el número del producto. El mismo código QR puede abrir una página en el móvil del cliente y, en una caja compatible, identificar el producto como un código de barras.',
      sections: [
        {
          title: '¿Qué contiene el código?',
          paragraphs: [
            'Una dirección como https://id.gs1.org/01/09506000134352. El «01» anuncia el GTIN, el número que está bajo tu código de barras, escrito con 14 cifras. Puedes añadir el lote, el número de serie y la fecha de caducidad.',
          ],
        },
        {
          title: '¿Sustituye al código de barras?',
          paragraphs: [
            'Todavía no. El objetivo del comercio, llamado Sunrise 2027, es que las cajas puedan leer códigos 2D antes de que acabe 2027. Nadie tiene que quitar el código de barras clásico, y muchas tiendas aún lo necesitan: de momento, imprime los dos.',
          ],
        },
        {
          title: '¿Qué necesito para empezar?',
          paragraphs: [
            'Un GTIN que pertenezca a tu empresa, emitido por la organización GS1 de tu país. Después elige el dominio: id.gs1.org, o tu propia web si puede responder en esas direcciones.',
            'Si tienes muchos productos, pon los GTIN en un archivo CSV y crea todos los códigos de una vez.',
          ],
          href: '/batch',
        },
        {
          title: '¿Cómo lo imprimo?',
          paragraphs: [
            'Oscuro sobre claro, con su margen blanco, en una zona plana del envase. Deja espacio entre el código QR y el código de barras para que el lector no dude. Antes de una gran tirada, pregunta a tus distribuidores por sus normas de tamaño y posición.',
          ],
          href: '/guides/print-size',
        },
      ],
      cta: { type: 'gs1-digital-link', label: 'Crear un código de producto' },
    },
    'qr-code-or-nfc-tag': {
      title: 'Código QR o etiqueta NFC: ¿cuál elegir?',
      description:
        'El código QR es gratis y funciona en todos los móviles. La etiqueta NFC se abre al tocarla, pero se compra. ¿Cuál para una mesa o una pegatina?',
      h1: 'Código QR o etiqueta NFC: ¿cuál uso?',
      intro:
        'Elige un código QR si quieres algo gratis que cualquier móvil pueda leer. Añade una etiqueta NFC donde la gente esté cerca para tocarla, como una mesa o un mostrador. Los dos pueden abrir el mismo enlace.',
      sections: [
        {
          title: '¿Cuál es la diferencia?',
          paragraphs: [
            'Un código QR se imprime y se lee con la cámara. Una etiqueta NFC es un pequeño chip en una pegatina o una tarjeta, que se lee al acercar el móvil.',
          ],
          list: [
            'Precio: el código QR es gratis; una etiqueta es una pequeña compra por cada lugar.',
            'Distancia: un código QR se lee de un lado a otro de una sala; una etiqueta, a pocos centímetros.',
            'Móviles: todas las cámaras leen códigos QR; el NFC depende del modelo.',
            'Cambios: una etiqueta se puede reescribir; un código impreso, no.',
          ],
        },
        {
          title: '¿Qué móviles leen etiquetas NFC?',
          paragraphs: [
            'En iPhone, los XS, XR y posteriores leen una etiqueta sin abrir ninguna app, con la pantalla encendida. La mayoría de los Android recientes también, con el NFC activado y el móvil desbloqueado. Algunos modelos baratos no tienen NFC: imprime siempre un código QR junto a la etiqueta.',
          ],
        },
        {
          title: '¿Cuál para una mesa o una pegatina?',
          paragraphs: [
            'En la mesa de un restaurante, pon los dos: el código para todos, la etiqueta para ir más rápido. En un cartel, un escaparate o un envase, usa el código QR, porque nadie lo va a tocar. Sobre metal, las etiquetas normales no funcionan: pide las de tipo «on-metal».',
          ],
        },
        {
          title: '¿Cómo grabo una etiqueta?',
          paragraphs: [
            'Con Chrome en un móvil Android, crea aquí tu código y toca «Escribir en una etiqueta NFC». En iPhone, usa una app de NFC y escribe el mismo enlace. Luego bloquea la etiqueta si va a estar en un lugar público; si no, cualquiera podría cambiar su contenido.',
          ],
          href: '/url',
        },
      ],
      cta: { type: 'url', label: 'Crear el código QR' },
    },
  },
};
