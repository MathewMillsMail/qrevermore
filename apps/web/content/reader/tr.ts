import type { ReaderPage } from './types.ts';

export const tr: ReaderPage = {
  title: 'QR kod okuyucu: bu kodun süresi dolar mı?',
  description:
    'Bir fotoğraftan, ekran görüntüsünden veya kameradan QR kod okuyun ve çalışmayı durdurup durdurmayacağını görün. Ücretsiz, hiçbir şey yüklenmez.',
  h1: 'QR kod okuyucu ve süre kontrolü',
  name: 'QR kod okuyucu',
  intro:
    'Bir görseldeki veya kameranızdaki QR kodu doğrudan tarayıcınızda okuyun. Kodun ücretli bir QR hizmetinden geçip geçmediğini ve çalışmayı durdurup durdurmayacağını da söyler, onu süresi dolmayan bir kodla değiştirmenize yardımcı oluruz.',
  how: {
    title: 'Bir görseldeki QR kod nasıl okunur?',
    steps: [
      'Kodun bir fotoğrafını veya ekran görüntüsünü seçin, buraya bırakın ya da yapıştırın. Telefonda kamerayı da kullanabilirsiniz.',
      'Kodun ne içerdiğini okuyun: bağlantı, Wi-Fi ağı, kişi, metin…',
      'Sonucu kontrol edin. Kod bir QR hizmetine bağlıysa, doğrudan son adrese giden statik bir kod oluşturun.',
    ],
  },
  expiry: {
    title: 'Bazı QR kodlar neden çalışmayı durdurur?',
    paragraphs: [
      'Birçok QR kod oluşturucu varsayılan olarak “dinamik” kod üretir. Basılan kod sizin adresinizi değil, oluşturucunun kendi alan adındaki kısa bir bağlantıyı içerir; bu bağlantı da sayfanıza yönlendirir.',
      'Bu yönlendirme yalnızca onu oluşturan hesap etkinken çalışır. Ücretsiz deneme bittiğinde, abonelik yenilenmediğinde veya hizmet kapandığında kod, menülerinize veya el ilanlarınıza basılmış olsa bile sayfanız yerine bir hata veya reklam gösterir.',
      'Statik kod son adresi kendi içinde taşır. Arada sunucu olmadığı için süresi dolabilecek bir şey yoktur. Bu okuyucu, 25’ten fazla dinamik QR hizmetinin ve bağlantı kısaltıcının kısa alan adlarını tanır.',
    ],
  },
  faq: [
    {
      q: 'Görselim yükleniyor mu?',
      a: 'Hayır. Görseli tarayıcınız cihazınızda okur ve kamera görüntüsü cihazınızdan asla çıkmaz. Kodla ilgili hiçbir şey bize veya başkasına gönderilmez.',
    },
    {
      q: 'Dinamik bir kodun gerçekte nereye gittiğini nasıl öğrenirim?',
      a: 'Bağlantısını bir kez açın: tarayıcınız yönlendirmeyi izler ve son adresi gösterir. Statik kodunu oluşturmak için bu adresi sonucun altındaki alana kopyalayın.',
    },
    {
      q: 'Kendi siteme bağlantı içeren bir kodun süresi dolar mı?',
      a: 'Hayır. Doğrudan sitenize giden statik bir kod, site var olduğu sürece hesap veya abonelik olmadan çalışmaya devam eder.',
    },
    {
      q: 'Okuyucu neden hiçbir şey bulunamadığını söylüyor?',
      a: 'Fotoğraf bulanık, çok küçük veya dik bir açıyla çekilmiş olabilir. Kodun tamamının göründüğü, daha yakın ve daha net bir fotoğraf deneyin veya kamerayı kullanın.',
    },
  ],
  home: 'QR kod oluşturucu',
  faqTitle: 'Sık sorulan sorular',
};
