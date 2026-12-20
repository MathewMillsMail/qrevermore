import type { FaqContent } from './types.ts';

export const tr: FaqContent = {
  ui: {
    title: 'QR kod hakkında SSS: kısa yanıtlar',
    description:
      'QR kodların süresi dolar mı? Hangi boyutta basılmalı? Taramalar ücretsiz sayılabilir mi? QR kod oluşturma, tasarlama, basma üzerine kısa yanıtlar.',
    h1: 'QR kodlarla ilgili sorular',
    intro: 'Önce kısa yanıt, anlatacak daha çok şey varsa bir bağlantı.',
  },
  groups: {
    basics: {
      title: 'Temel bilgiler',
      items: {
        'what-is-it': [
          'QR kod nedir?',
          'Telefon kamerasının okuyabildiği kare bir barkod. Kısa bir metin içerir: çoğunlukla bir web adresi, ama Wi-Fi bilgileri, kişi kartı veya ödeme de olabilir. Telefon içeriğin türünü tanır ve doğru işlemi önerir.',
        ],
        expire: [
          'QR kodun süresi dolabilir mi?',
          'Desenin kendisinin süresi asla dolmaz. Durabilecek olan, aradaki bir hizmettir: “dinamik” kod insanları bir şirketin sunucusundan geçirir ve deneme veya abonelik bitince durur. Statik kodda aracı yoktur.',
        ],
        free: [
          'Ücretsiz bir QR kodu işletmemde kullanabilir miyim?',
          'Evet. QR kod standardı serbestçe kullanılabilir; burada oluşturulan kodları ödeme yapmadan ve kaynak göstermeden ürünlerde, menülerde ve reklamlarda kullanabilirsiniz. “QR Code”, onu icat eden Denso Wave şirketinin tescilli markasıdır.',
        ],
        'app-to-scan': [
          'QR kod taramak için uygulama gerekir mi?',
          'Yeni bir telefonda gerekmez: kamerayı açın, koda doğrultun ve çıkan bildirime dokunun. Daha eski bir telefonda Google Lens veya bir QR okuyucu aynı işi görür.',
        ],
        offline: [
          'QR kod internetsiz çalışır mı?',
          'Okuma çalışır: içerik desenin içindedir. Metin, Wi-Fi bilgileri ve kişi kartları çevrimdışı tam olarak kullanılabilir. Bağlantı da okunur, ama arkasındaki sayfa için internet gerekir.',
        ],
      },
    },
    creating: {
      title: 'Kod oluşturma',
      items: {
        link: [
          'Bağlantı için QR kod nasıl yapılır?',
          'Adresi oluşturucuya yapıştırın ve görseli indirin: kod siz yazarken belirir. Adresi kısa tutun; kısa bağlantı, daha uzaktan taranan daha sade bir kod verir.',
        ],
        'wifi-code': [
          'Wi-Fi ağım için QR kod nasıl yapılır?',
          'Ağ adını ve şifreyi büyük harfler dahil aynen yazın, yönlendiricinizde belirtilen güvenliği seçin (neredeyse her zaman WPA). Misafirler kodu tarar ve hiçbir şey yazmadan bağlanır.',
        ],
        pdf: [
          'QR kod bir PDF açabilir mi?',
          'Evet, bir bağlantıyla. PDF desene sığmayacak kadar büyüktür; dosyayı sitenize veya bir bulut sürücüsüne koyun ve adresi için bir kod oluşturun.',
        ],
        'change-after-print': [
          'Basılmış bir kodun gittiği yeri değiştirebilir miyim?',
          'Kodu değil, arkasındaki sayfayı değiştirebilirsiniz. Kodu kendi sitenizdeki bir sayfaya yönlendirin ve o sayfayı istediğiniz zaman düzenleyin veya başka yere yönlendirin.',
        ],
        'many-codes': [
          'Tek seferde birçok QR kod nasıl yapılır?',
          'Toplu oluşturucuya bir liste yapıştırın veya CSV dosyası açın: tek stilde en fazla 500 kod oluşturur ve size bir ZIP verir. Her satırın kendi dosya adı ve alt yazısı olabilir.',
        ],
        'count-scans': [
          'Taramaları ödeme yapmadan sayabilir miyim?',
          'Evet, kod kendi sitenizi açıyorsa. Bağlantıya UTM etiketleri ekleyin; her zamanki analiz aracınız koddan gelen ziyaretleri gösterir.',
        ],
      },
    },
    design: {
      title: 'Tasarım',
      items: {
        logo: [
          'Ortaya logo koyabilir miyim?',
          'Evet. QR kod yedek veri taşır; bu yüzden küçük bir bölümü kapansa da okunur. Logoyu genişliğin üçte birinin altında tutun ve köşelerdeki üç kareye dokunmayın.',
        ],
        colors: [
          'QR kod renkli olabilir mi?',
          'Evet, noktalar arka plandan çok daha koyu kaldığı sürece. Beyaz üzerine lacivert, koyu yeşil veya bordo güvenlidir. Sarı veya pastel noktalar değildir.',
        ],
        round: [
          'QR kod yuvarlak olabilir mi?',
          'Kodun kendisi kare kalır, ama çevresinde süs noktaları olan bir dairenin içinde durabilir. Oluşturucuda Özelleştir’i, ardından Çerçeve’yi açın ve yuvarlak şekli seçin. Kod dairede daha küçük olduğu için daha fazla yer ayırın.',
        ],
        'file-format': [
          'Matbaaya hangi dosyayı göndermeliyim?',
          'Vektör dosyası: PDF veya SVG, matbaa isterse EPS. Vektör dosyaları bulanıklaşmadan afiş boyutuna büyütülebilir. PNG’yi ekranlar ve ofis belgeleri için kullanın.',
        ],
        'call-to-action': [
          'Kodun yanına bir şey yazmalı mıyım?',
          'Evet. İnsanların ne elde edeceğini söyleyin: “Menüyü görün”, “Wi-Fi’ye bağlanın”. Tek başına bir kod taramak için neden vermez; birkaç kelime güven de sağlar.',
        ],
      },
    },
    printing: {
      title: 'Baskı',
      items: {
        size: [
          'Basılı bir kod en az kaç santim olmalı?',
          'Elde tutulan bir şey için yaklaşık 2 cm. Daha uzaktaki her şey için mesafeyi ona bölün: 2 m uzaktan okunan bir kod 20 cm genişliğinde olmalıdır.',
        ],
        margin: [
          'QR kodun neden beyaz kenara ihtiyacı var?',
          'Kamera, kodun nerede başladığını bununla bulur. Standart, her kenarda dört nokta genişliğinde boşluk ister. Koda değen bir metin veya resim, başarısız taramaların sık görülen nedenidir.',
        ],
        stickers: [
          'QR kod çıkartmaları nasıl basılır?',
          'Kodu oluşturun, “Baskı seti”ni açın ve çıkartma sayfasını seçin: yuvarlak veya kare, 3 ila 5 cm, kesim çizgili. PDF’yi yapışkanlı kâğıda %100 ölçekte, “sayfaya sığdır” seçeneği olmadan basın.',
        ],
        'test-before-print': [
          'Baskıdan önce kod nasıl test edilir?',
          'Son boyutta bir kopya basın, duracağı yere koyun ve gerçek ışıkta iki farklı telefonla tarayın. Doğru sayfanın açıldığını kontrol edin, sonra kalanını basın.',
        ],
        'nfc-tag': [
          'QR kod mu, NFC etiketi mi kullanmalıyım?',
          'QR kod ücretsizdir ve uzaktan bile her telefonda çalışır. NFC etiketi daha hızlıdır, ama satın alınması ve dokunulması gerekir. Masada veya tezgâhta ikisi birlikte iyi çalışır.',
        ],
      },
    },
    safety: {
      title: 'Güvenlik ve gizlilik',
      items: {
        dangerous: [
          'QR kod tehlikeli olabilir mi?',
          'Tarama yalnızca içeriği gösterir: risk, sonrasında yaptıklarınızdadır. Dolandırıcılar parkmetrelerdeki gerçek kodların üzerine veya sahte mektuplara kod yapıştırarak kart numarası ya da şifre isteyen sayfalara yönlendirir.',
        ],
        'check-a-code': [
          'Bir kodu açmadan önce nasıl kontrol ederim?',
          'Dokunmadan önce telefonunuzun gösterdiği adresi okuyun. Emin değilseniz fotoğrafını çekip okuyucumuzda açın: içeriğin tamamını gösterir ve bilinen dolandırıcılık işaretlerini belirtir.',
        ],
        'wifi-password': [
          'Biri Wi-Fi kodundan şifremi okuyabilir mi?',
          'Evet. Kodu tarayan herkes şifreyi, duvarda yazıyormuş gibi görebilir. Misafir ağı kullanın ve kodun fotoğrafı yayılırsa şifreyi değiştirin.',
        ],
        'my-data': [
          'Bu site kodlarım hakkında ne biliyor?',
          'İçerikleri hakkında hiçbir şey. Kodları tarayıcınız çizer; bağlantıyı kesip kod oluşturmaya devam edebilirsiniz. Ziyaret istatistikleri yalnızca kabul ederseniz toplanır.',
        ],
        'who-sees-scans': [
          'Kodu oluşturan kişi kimin taradığını görebilir mi?',
          'Statik kodda yalnızca açılan site, diğerleri gibi bir ziyaret görür. Dinamik kodda aradaki hizmet, saati, yaklaşık konumu ve telefon türünü de kaydeder.',
        ],
      },
    },
    payments: {
      title: 'Ödemeler ve ürünler',
      items: {
        'bank-transfer': [
          'QR kodla ödeme alabilir miyim?',
          'Evet, bir ödeme şirketi olmadan. SEPA kodu, ödeyenin bankacılık uygulamasında IBAN’ınız, tutar ve açıklamayla bir euro havalesini doldurur. Ödeyen kontrol eder ve onaylar.',
        ],
        'swiss-bill': [
          'Faturaya İsviçre QR faturası nasıl eklenir?',
          'IBAN’ınızı, adresinizi ve tutarı girin, ödeme bölümünü PDF olarak indirin ve A4 faturanın altına yerleştirin. Artık yalnızca yapılandırılmış adresler kabul ediliyor.',
        ],
        'pix-upi': [
          'Pix ve UPI de QR kod kullanıyor mu?',
          'Evet. Brezilya’da statik Pix kodu anahtarınızı, Hindistan’da UPI kodu UPI kimliğinizi içerir. İkisi de sabit bir tutar taşıyabilir veya tutarı ödeyene bırakabilir.',
        ],
        barcode: [
          'QR kodlar ürünlerdeki barkodların yerini alacak mı?',
          'Önce onların yanında yer alıyorlar. Dünyanın dört bir yanındaki mağazalar, kasalarını 2027 sonuna kadar 2D kodları okuyacak şekilde hazırlıyor. Satış yaptığınız her mağaza hazır olana kadar klasik barkodu da ambalajda tutun.',
        ],
      },
    },
  },
};
