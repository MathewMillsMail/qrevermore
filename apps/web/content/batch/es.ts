import type { BatchPage } from './types.ts';

export const es: BatchPage = {
  title: 'Generador de códigos QR masivo: CSV a ZIP',
  description:
    'Crea cientos de códigos QR a la vez desde un archivo CSV o una lista de enlaces. Mismo estilo para todos, PNG, SVG o PDF en un ZIP. Gratis, sin registro.',
  h1: 'Generador de códigos QR masivo',
  name: 'Generación masiva',
  intro:
    'Pega una lista de enlaces o abre un archivo CSV: obtienes un código QR por fila, todos con el mismo estilo, descargados juntos en un ZIP. Los códigos se crean en tu navegador y nunca caducan.',
  how: {
    title: '¿Cómo creo muchos códigos QR a la vez?',
    steps: [
      'Pega tus enlaces, uno por línea, o abre un archivo CSV exportado desde Excel, Google Sheets o Numbers.',
      'Elige un estilo (uno de los nuestros o uno guardado en el generador), el formato de archivo y, si quieres, el texto bajo cada código.',
      'Descarga el ZIP: cada código es un archivo con el nombre de su fila, listo para la imprenta o tu web.',
    ],
  },
  csv: {
    title: '¿Cómo debe ser mi archivo CSV?',
    paragraphs: [
      'El archivo más sencillo es una lista de enlaces, uno por línea. Añade una segunda columna para nombrar cada archivo, por ejemplo «Mesa 12» o una referencia de producto.',
      'Con una fila de encabezado, las columnas pueden ir en cualquier orden: «url» (o «enlace», «contenido», «texto») para lo que contiene el código, «nombre» para el nombre del archivo y «etiqueta» para una línea de texto impresa bajo el código.',
      'Funcionan comas, puntos y comas y tabulaciones, y se conservan los acentos. Una fila que no es un enlace válido se convierte en un código de texto; se crean hasta 500 filas a la vez.',
      'Las columnas opcionales «utm_source», «utm_medium» y «utm_campaign» añaden etiquetas de campaña a cada enlace, para distinguir los códigos en tus propias estadísticas.',
      'Para productos, una columna «gtin» crea códigos GS1 Digital Link, con las columnas opcionales «lot», «serial», «expiry» (2027-03-31) y «domain». Pon los GTIN en formato de texto en tu hoja de cálculo, o puede borrar los ceros del principio.',
    ],
  },
  faq: [
    {
      q: '¿Se sube mi lista a algún sitio?',
      a: 'No. El archivo lo lee tu navegador y cada código se dibuja en tu dispositivo. No nos llega nada, así que tus enlaces de productos o listas de invitados siguen siendo privados.',
    },
    {
      q: '¿Caducarán estos códigos QR?',
      a: 'Nunca. Son códigos estáticos: cada uno contiene su enlace o texto, sin redirección por nuestros servidores, y funcionan mientras exista la dirección a la que apuntan.',
    },
    {
      q: '¿Puedo usar mi logo y mis colores?',
      a: 'Sí. Diseña el código una vez en el generador con tu logo y tus colores, guárdalo en «Mis estilos» y elige ese estilo aquí: todos los códigos del lote lo tendrán.',
    },
    {
      q: '¿Qué formato elijo?',
      a: 'PNG para documentos, presentaciones y webs; SVG o PDF para la imprenta y los programas de diseño, porque se ven nítidos a cualquier tamaño. JPEG o WebP cuando una web los pida.',
    },
  ],
  home: 'Generador de códigos QR',
  faqTitle: 'Preguntas frecuentes',
};
