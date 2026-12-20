import type { BatchPage } from './types.ts';

export const tr: BatchPage = {
  title: 'Toplu QR kod oluşturma: CSV’den ZIP’e',
  description:
    'Bir CSV dosyasından veya bağlantı listesinden yüzlerce QR kodu tek seferde oluşturun. Aynı stil; PNG, SVG veya PDF tek ZIP’te. Ücretsiz, üyeliksiz.',
  h1: 'Toplu QR kod oluşturucu',
  name: 'Toplu oluşturucu',
  intro:
    'Bir bağlantı listesi yapıştırın veya CSV dosyası açın: her satır için aynı stilde bir QR kod alır, hepsini tek bir ZIP olarak indirirsiniz. Kodlar tarayıcınızda oluşturulur ve süreleri asla dolmaz.',
  how: {
    title: 'Aynı anda çok sayıda QR kod nasıl oluşturulur?',
    steps: [
      'Bağlantılarınızı her satıra bir tane olacak şekilde yapıştırın veya Excel, Google E-Tablolar ya da Numbers’tan dışa aktarılan bir CSV dosyası açın.',
      'Bir stil (bizimkilerden biri veya oluşturucuda kaydettiğiniz bir stil), dosya biçimi ve isterseniz her kodun altındaki metni seçin.',
      'ZIP’i indirin: her kod, satırının adını taşıyan bir dosyadır; matbaanız veya web siteniz için hazırdır.',
    ],
  },
  csv: {
    title: 'CSV dosyam nasıl olmalı?',
    paragraphs: [
      'En basit dosya, her satırda bir bağlantı olan bir listedir. Her dosyaya ad vermek için ikinci bir sütun ekleyin, örneğin “Masa 12” veya bir ürün kodu.',
      'Başlık satırı varsa sütunlar herhangi bir sırada olabilir: kodun içeriği için “url” (veya “link”, “content”, “text”), dosya adı için “name”, kodun altına basılacak metin satırı için “caption”.',
      'Virgül, noktalı virgül ve sekme çalışır, özel harfler korunur. Geçerli bağlantı olmayan satır metin koduna dönüşür; tek seferde en fazla 500 satır işlenir.',
      'İsteğe bağlı “utm_source”, “utm_medium” ve “utm_campaign” sütunları her bağlantıya kampanya etiketleri ekler; böylece kodları kendi analizlerinizde ayırt edersiniz.',
      'Ürünler için “gtin” sütunu, isteğe bağlı “lot”, “serial”, “expiry” (2027-03-31) ve “domain” sütunlarıyla GS1 Digital Link kodları oluşturur. Tablonuzda GTIN’leri metin olarak biçimlendirin, yoksa baştaki sıfırlar silinebilir.',
    ],
  },
  faq: [
    {
      q: 'Listem bir yere yükleniyor mu?',
      a: 'Hayır. Dosyayı okuyan ve her kodu çizen, cihazınızdaki tarayıcınızdır. Bize hiçbir şey gönderilmez; ürün bağlantılarınız veya davetli listeleriniz gizli kalır.',
    },
    {
      q: 'Bu QR kodlar zamanla geçersiz olur mu?',
      a: 'Asla. Bunlar statik kodlardır: her biri bağlantısını veya metnini kendi içinde taşır, sunucularımızdan yönlendirme yapılmaz; gittikleri adres var olduğu sürece çalışırlar.',
    },
    {
      q: 'Logomu ve renklerimi kullanabilir miyim?',
      a: 'Evet. Kodu oluşturucuda logonuz ve renklerinizle bir kez tasarlayın, “Stillerim” altına kaydedin, ardından burada o stili seçin: gruptaki her kod bu stili alır.',
    },
    {
      q: 'Hangi biçimi seçmeliyim?',
      a: 'Belgeler, sunumlar ve web siteleri için PNG; her boyutta net kaldıkları için matbaa ve tasarım yazılımları için SVG veya PDF. Bir site istediğinde JPEG veya WebP.',
    },
  ],
  home: 'QR kod oluşturucu',
  faqTitle: 'Sık sorulan sorular',
};
