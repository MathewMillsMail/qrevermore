import type { FaqContent } from './types.ts';

export const es: FaqContent = {
  ui: {
    title: 'Preguntas sobre códigos QR',
    description:
      '¿Caduca un código QR? ¿Qué tamaño imprimir? ¿Cómo contar escaneos gratis? Respuestas cortas para crear, imprimir y revisar códigos QR.',
    h1: 'Preguntas sobre los códigos QR',
    intro: 'Primero la respuesta corta, y un enlace cuando hay más que contar.',
  },
  groups: {
    basics: {
      title: 'Lo básico',
      items: {
        'what-is-it': [
          '¿Qué es un código QR?',
          'Un código de barras cuadrado que la cámara del móvil sabe leer. Guarda un texto corto: casi siempre una dirección web, pero también un acceso wifi, un contacto o un pago. El móvil reconoce el tipo de contenido y propone la acción adecuada.',
        ],
        expire: [
          '¿Un código QR puede caducar?',
          'El dibujo, nunca. Lo que puede pararse es un servicio intermedio: un código «dinámico» pasa por el servidor de una empresa y deja de funcionar cuando acaba la prueba o la suscripción. Un código estático no tiene intermediario.',
        ],
        free: [
          '¿Puedo usar un código QR gratis en mi negocio?',
          'Sí. El estándar es de uso libre, y los códigos creados aquí pueden ir en productos, cartas o anuncios sin pagar ni citar a nadie. «QR Code» es una marca registrada de Denso Wave, la empresa que lo inventó.',
        ],
        'app-to-scan': [
          '¿Necesito una app para escanear un código QR?',
          'En un móvil reciente, no: abre la cámara, apunta al código y toca el aviso que aparece. En uno más antiguo, Google Lens o un lector de QR hace lo mismo.',
        ],
        offline: [
          '¿Funciona un código QR sin internet?',
          'La lectura, sí: el contenido está en el dibujo. Un texto, un acceso wifi o un contacto se usan del todo sin conexión. Un enlace también se lee, pero la página que abre necesita internet.',
        ],
      },
    },
    creating: {
      title: 'Crear un código',
      items: {
        link: [
          '¿Cómo creo un código QR para un enlace?',
          'Pega la dirección en el generador y descarga la imagen: el código aparece mientras escribes. Usa una dirección corta: el código será más simple y se leerá desde más lejos.',
        ],
        'wifi-code': [
          '¿Cómo creo un código QR para mi wifi?',
          'Escribe el nombre de la red y la contraseña tal cual, con sus mayúsculas, y elige la seguridad que indica tu router (casi siempre WPA). Tus invitados escanean y se conectan sin teclear nada.',
        ],
        pdf: [
          '¿Un código QR puede abrir un PDF?',
          'Sí, con un enlace. Un PDF es demasiado grande para caber en el dibujo: sube el archivo a tu web o a la nube y crea un código para su dirección.',
        ],
        'change-after-print': [
          '¿Puedo cambiar el destino de un código impreso?',
          'El código no, pero sí la página que hay detrás. Haz que el código abra una página de tu propia web, y edita o redirige esa página cuando quieras.',
        ],
        'many-codes': [
          '¿Cómo creo muchos códigos QR a la vez?',
          'Pega una lista o abre un archivo CSV en el generador en masa: crea hasta 500 códigos con el mismo estilo y te da un ZIP. Cada fila puede tener su nombre de archivo y su texto.',
        ],
        'count-scans': [
          '¿Se pueden contar los escaneos sin pagar?',
          'Sí, si el código abre tu propia web. Añade etiquetas UTM al enlace y tus estadísticas de siempre mostrarán las visitas que llegan del código.',
        ],
      },
    },
    design: {
      title: 'Diseño',
      items: {
        logo: [
          '¿Puedo poner un logo en el centro?',
          'Sí. Un código QR lleva datos de reserva y se lee aunque una parte pequeña esté tapada. Mantén el logo por debajo de un tercio del ancho y no toques los tres cuadrados de las esquinas.',
        ],
        colors: [
          '¿Un código QR puede ser de color?',
          'Sí, siempre que los puntos sean mucho más oscuros que el fondo. Azul marino, verde oscuro o burdeos sobre blanco van bien. Los puntos amarillos o pastel, no.',
        ],
        round: [
          '¿Un código QR puede ser redondo?',
          'El código sigue siendo cuadrado, pero puede ir en un disco rodeado de puntos decorativos. En el generador, abre Personalizar, luego Marco, y elige la forma redonda. Deja más espacio: el código es más pequeño dentro del disco.',
        ],
        'file-format': [
          '¿Qué archivo envío a la imprenta?',
          'Un archivo vectorial: PDF o SVG, o EPS si la imprenta lo pide. Se amplía hasta una lona sin verse borroso. Deja el PNG para pantallas y documentos de oficina.',
        ],
        'call-to-action': [
          '¿Conviene escribir algo junto al código?',
          'Sí. Di qué se consigue: «Ver la carta», «Conectarse al wifi». Un código solo no da ninguna razón para escanearlo, y unas palabras dan confianza.',
        ],
      },
    },
    printing: {
      title: 'Impresión',
      items: {
        size: [
          '¿Cuál es el tamaño mínimo de un código impreso?',
          'Unos 2 cm para algo que se sostiene en la mano. Para lo demás, divide la distancia entre diez: un código que se lee a 2 m debe medir 20 cm de ancho.',
        ],
        margin: [
          '¿Por qué necesita un borde blanco?',
          'La cámara lo usa para encontrar dónde empieza el código. El estándar pide un margen vacío de cuatro puntos por cada lado. Un texto o una imagen pegados al código son una causa habitual de fallo.',
        ],
        stickers: [
          '¿Cómo imprimo pegatinas con un código QR?',
          'Crea el código, abre «Kit para imprimir» y elige la hoja de pegatinas: redondas o cuadradas, de 3 a 5 cm, con líneas de corte. Imprime el PDF al 100 % en papel adhesivo, sin «ajustar a la página».',
        ],
        'test-before-print': [
          '¿Cómo pruebo un código antes de imprimir?',
          'Imprime una copia al tamaño final, ponla en su sitio y escanéala con dos móviles distintos, con la luz real. Comprueba que se abre la página correcta e imprime el resto.',
        ],
        'nfc-tag': [
          '¿Es mejor un código QR o una etiqueta NFC?',
          'Un código QR no cuesta nada y funciona en todos los móviles, incluso de lejos. Una etiqueta NFC es más rápida, pero hay que comprarla y tocarla. En una mesa o un mostrador, los dos se complementan bien.',
        ],
      },
    },
    safety: {
      title: 'Seguridad y privacidad',
      items: {
        dangerous: [
          '¿Un código QR puede ser peligroso?',
          'Escanear solo muestra un contenido: el riesgo está en lo que haces después. Los estafadores pegan sus códigos sobre los verdaderos, en parquímetros o en cartas falsas, para llevarte a una página que pide una tarjeta o una contraseña.',
        ],
        'check-a-code': [
          '¿Cómo reviso un código antes de abrirlo?',
          'Lee la dirección que muestra el móvil antes de tocar. Si dudas, haz una foto y ábrela en nuestro lector: enseña todo el contenido y señala los indicios habituales de estafa.',
        ],
        'wifi-password': [
          '¿Se puede leer mi contraseña en un código wifi?',
          'Sí. Quien lo escanea puede ver la contraseña, igual que si estuviera escrita en la pared. Usa una red de invitados y cambia la contraseña si circula una foto del código.',
        ],
        'my-data': [
          '¿Qué sabe esta web de mis códigos?',
          'Nada de su contenido. Los códigos los dibuja tu navegador: puedes cortar la conexión y seguir creándolos. Las estadísticas de visitas solo se recogen si las aceptas.',
        ],
        'who-sees-scans': [
          '¿Quien creó un código ve quién lo escanea?',
          'Con un código estático, solo la web que se abre ve una visita, como cualquier otra. Con uno dinámico, el servicio intermedio también registra la hora, el lugar aproximado y el tipo de móvil.',
        ],
      },
    },
    payments: {
      title: 'Pagos y productos',
      items: {
        'bank-transfer': [
          '¿Puedo cobrar con un código QR?',
          'Sí, sin empresa de pagos. Un código SEPA rellena una transferencia en euros en la app del banco de quien paga, con tu IBAN, el importe y el concepto. Esa persona lo revisa y confirma.',
        ],
        'swiss-bill': [
          '¿Cómo añado una QR-factura suiza a una factura?',
          'Indica tu IBAN, tu dirección y el importe, descarga la sección de pago en PDF y colócala al pie de una factura A4. Ahora solo se aceptan direcciones estructuradas.',
        ],
        'pix-upi': [
          '¿Pix y UPI también usan códigos QR?',
          'Sí. En Brasil, un código Pix estático contiene tu clave; en la India, un código UPI contiene tu identificador UPI. Ambos pueden fijar un importe o dejar que lo escriba quien paga.',
        ],
        barcode: [
          '¿Los códigos QR sustituirán a los códigos de barras?',
          'Primero se suman a ellos. Tiendas de todo el mundo preparan sus cajas para leer códigos 2D antes de que acabe 2027. Mientras no puedan todas las tiendas donde vendes, conserva también el código de barras clásico en el envase.',
        ],
      },
    },
  },
};
