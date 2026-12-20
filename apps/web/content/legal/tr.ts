import type { LegalContent } from './types.ts';

const tr: LegalContent = {
  privacy: {
    title: 'Gizlilik politikası',
    description:
      '{name} verilerinizi nasıl işler: QR kodlar cihazınızda oluşturulur, girdikleriniz bize gönderilmez, analiz çerezleri yalnızca onayınızla kullanılır.',
    intro:
      '{name} hesap açtırmaz, e-posta adresi istemez ve hiçbir şey satmaz. Bu sayfa, girdiklerinize ve hizmetin çalışması için gereken az miktarda veriye tam olarak ne olduğunu açıklar. {name} kişisel, ticari olmayan bir açık kaynak projesidir; kodu {repo} adresinde herkese açıktır.',
    sections: [
      {
        heading: 'Araca girdikleriniz',
        body: [
          'Araç tarayıcınızda çalışır: yazdığınız veya açtığınız her şey cihazınızda işlenir ve sunucumuzu kullandığını belirten bir özelliği seçmediğiniz sürece bize asla gönderilmez.',
          'Bir sunucu özelliği kullandığınızda girdiniz şifreli bir bağlantıyla sunucumuza ulaşır, hemen işlenir ve:',
          {
            list: [
              'sonuç en geç {ttl} dakika sonra silinir; araç, sonucu size gösterir göstermez siler;',
              'işler rastgele kimliklerle saklanır, asla sizinle ilişkilendirilmez ve kimse onlara bakmaz;',
              'girdiniz istediğiniz şey dışında hiçbir amaçla kullanılmaz: analiz, eğitim veya paylaşım yapılmaz.',
            ],
          },
          '{name} tarayıcı uzantısı da aynı şekilde çalışır. Düğmesine veya sağ tık menüsündeki seçeneğine tıkladığınızda, kodu cihazınızda çizmek için açık sekmenin adresini, bağlantıyı veya seçili metni okur. Bir sayfadaki QR kodları okumasını istediğinizde, o sayfanın görünen bölümünün görüntüsünü alır, cihazınızda okur ve hemen unutur. Yalnızca seçtiğiniz son stili saklar, analiz içermez ve hiçbir şey göndermez. “{name} içinde aç” seçeneği, içeriği adreste # işaretinden sonraya yazar; tarayıcılar bu bölümü asla göndermez. Bu bilgileri kullanımı, Sınırlı Kullanım (Limited Use) şartları dahil olmak üzere Chrome Web Mağazası Kullanıcı Verileri Politikası’na (User Data Policy) uygundur.',
        ],
      },
      {
        heading: 'Hizmetin çalışması için gereken veriler',
        body: [
          'Sunucuyu kötüye kullanıma karşı korumak için IP adresiniz, istek sayısını sınırlamak amacıyla bir dakika boyunca bellekte kullanılır. Günlük {quota} sunucu işlik ücretsiz sınır, IP adresinizin her gün değişen bir gizli değerle karıştırılmış özetiyle (hash) sayılır; bu nedenle size ulaşılamaz ve günler arasında ilişkilendirilemez.',
          'Sunucu günlüklerimiz hataları ve teknik olayları kaydeder. Girdiklerinizi, indirme bağlantılarını veya IP adresinizi asla içermez.',
        ],
      },
      {
        heading: 'Çerezler ve tarayıcınızdaki depolama',
        body: [
          '{name}, yalnızca dil düğmesiyle bir dil seçerseniz NEXT_LOCALE adlı tek bir işlevsel çerez yerleştirir; bu seçimi bir yıl hatırlar. Google Analytics çerezleri (_ga ve _ga_…) yalnızca ilk ziyaretinizde gösterilen bildirimde kabul ederseniz yerleştirilir ve en fazla 13 ay kalır. Reddetmek kabul etmek kadar kolaydır ve araçta hiçbir şeyi değiştirmez. Yanıtınız tarayıcınızda altı ay saklanır ve her sayfanın altındaki “Çerez ayarları” ile istediğiniz zaman değiştirebilirsiniz. Reklam çerezi yoktur.',
          'Tarayıcınız açık veya koyu temanızı da yalnızca cihazınızda saklar. Bunu tarayıcı ayarlarınızdan istediğiniz zaman silebilirsiniz. İndirdiğiniz son 10 kod da yeniden açabilmeniz için orada saklanır; cihazınızdan asla çıkmaz ve “Geçmişi temizle” düğmesi onları siler. “Stillerim” altında kaydettiğiniz stiller de orada saklanır ve her birini kaldırabilirsiniz.',
          'Bir tasarımın bağlantısını kopyaladığınızda içerik ve stil, adreste # işaretinden sonra yazılır. Tarayıcılar bu bölümü hiçbir sunucuya göndermez; bağlantıda Wi-Fi şifreleri ve logolar bulunmaz.',
        ],
      },
      {
        heading: 'Ziyaretçi ölçümü ve hata raporları',
        body: [
          'Ziyaretleri, çerez kullanmayan, IP adresi saklamayan ve bize yalnızca toplu sayılar veren Cloudflare Web Analytics ile sayıyoruz. Kabul ederseniz Google Analytics de sitenin nasıl kullanıldığını ölçer: ziyaret edilen sayfalar, ziyaretçilerin geldiği yerler ve birkaç olay: seçilen kod türü, bir indirme (biçimi, logo olup olmadığı ve kullanılan stille), kopyalama, paylaşma veya NFC etiketine yazma, taranmayabilecek bir kod (nedeniyle), kullanılan araçlar (şablonlar, sanat modu, dayanıklılık testi, okuyucu) içerik olmadan yalnızca sonuçlarıyla, uygulamanın yüklenmesi ve dil değişikliği. Google sinyalleri ve reklam kişiselleştirme kapalıdır, veriler 14 ay saklanır ve Google bunları AB-ABD Veri Gizliliği Çerçevesi kapsamında Amerika Birleşik Devletleri’nde işleyebilir. Kodlarınıza koyduklarınız, logonuz ve adresin # işaretinden sonraki bölümü asla gönderilmez.',
          'Site veya sunucu bir hatayla karşılaştığında, düzeltebilmemiz için hata izleme hizmetimize teknik bir rapor (hata, sayfa, tarayıcı sürümü) gönderilebilir. Bu raporlar girdiğiniz hiçbir şeyi ve IP adresinizi içermez.',
        ],
      },
      {
        heading: 'Hizmet sağlayıcılar',
        body: [
          'Bu şirketler verileri bizim adımıza, yalnızca hizmeti sunmak için işler. Aşağıdaki tablo, onları verilerin işlendiği ülkeyle birlikte listeler.',
        ],
        processors: true,
      },
      {
        heading: 'Hukuki dayanak ve haklarınız',
        body: [
          'GDPR kapsamında sunucu işleri talebinize (onları siz başlatırsınız), Google Analytics istediğiniz zaman geri çekebileceğiniz açık rızanıza, kötüye kullanıma karşı koruma, ziyaret sayımı ve hata raporları ise güvenilir bir hizmet sunma konusundaki meşru menfaatimize dayanır.',
          'Hesap ve kişisel profil tutmadığımız için genellikle kimliğinizi belirleyen bir bilgiye sahip değiliz. Yine de verilerinize erişme, onları düzeltme veya silme ve işlenmelerine itiraz etme hakkınız vardır: {email} adresine yazın. Veri koruma kurumunuza da şikâyette bulunabilirsiniz (Fransa’da CNIL; Türkiye’de 6698 sayılı KVKK kapsamında, önce bize başvurduktan sonra Kişisel Verileri Koruma Kurumu).',
        ],
      },
      {
        heading: 'Değişiklikler',
        body: [
          'Bu politika değişirse yeni sürüm tarihiyle birlikte burada yayımlanır. Son güncelleme: {updated}.',
        ],
      },
    ],
  },
  terms: {
    title: 'Kullanım koşulları',
    description:
      '{name} kullanım kuralları: hesapsız, ücretsiz bir QR kod oluşturucu, kodlarınız üzerindeki haklarınız, adil kullanım ve sınırlarımız.',
    intro:
      '{name}, hesap veya abonelik gerektirmeyen ücretsiz bir çevrimiçi QR kod oluşturucudur. Kullanarak bu basit koşulları kabul etmiş olursunuz.',
    sections: [
      {
        heading: 'Hizmet',
        body: [
          '{name} tarayıcınızda çalışır; isteğe bağlı bazı özellikler sunucumuzu kullanır. Kayıt, reklam veya ücretli seçenek olmadan ücretsiz sunulur.',
          'Sunucu özellikleri bağlantı başına günde {quota} işle sınırlıdır. Tarayıcınızda çalışanların sınırı yoktur.',
        ],
      },
      {
        heading: 'İçeriğiniz',
        body: [
          'Araca girdikleriniz üzerindeki tüm haklar sizde kalır, biz hiçbir hak talep etmeyiz. Bunları kullanma hakkına sahip olmak sizin sorumluluğunuzdadır. Sunucu işlerinin sonuçları gizlilik politikasında açıklandığı gibi en geç {ttl} dakika içinde silinir: kendi kopyalarınızı saklayın.',
        ],
      },
      {
        heading: 'Adil kullanım',
        body: [
          'Lütfen şunları yapmayın:',
          {
            list: [
              'yasa dışı olan veya başkalarının haklarını ihlal eden içerikleri işlemek;',
              'dolandırıcılığa, kötü amaçlı yazılıma, kimlik avına veya diğer zararlı içeriklere götüren kodlar oluşturmak;',
              'sınırları aşmaya çalışmak, sunucuyu aşırı yüklemek veya istekleri büyük ölçekte otomatikleştirmek;',
              'hizmete, güvenliğine veya başkalarının verilerine saldırmak.',
            ],
          },
          'Bu kuralları çiğneyen bir bağlantının erişimini önceden bildirmeden engelleyebiliriz.',
        ],
      },
      {
        heading: 'Garanti yoktur',
        body: [
          'Doğru ve güvenilir sonuçlar vermek için elimizden geleni yapıyoruz, ancak hizmet olduğu gibi, erişilebilirlik veya sonuç garantisi olmadan sunulur.',
          'Her kod, indirmenizden önce cihazınızda geri okunur; ancak telefonlar ve okuyucu uygulamalar farklıdır: çok sayıda basmadan önce kodunuzu birkaç telefonda deneyin.',
          'Yasaların izin verdiği ölçüde, hizmetin kullanımından doğan dolaylı zararlardan, veri veya kâr kaybından sorumlu tutulamayız. Bu koşullardaki hiçbir hüküm, tüketici olarak sahip olduğunuz hakları sınırlamaz.',
        ],
      },
      {
        heading: 'Açık kaynak',
        body: [
          '{name}, bir şirketin değil bir gerçek kişinin yürüttüğü, ticari olmayan kişisel bir açık kaynak projesidir. Kaynak kodu MIT lisansıyla {repo} adresinde yayımlanır: nasıl çalıştığını herkes okuyabilir. {name} adı ve logosu bu lisansın kapsamında değildir.',
        ],
      },
      {
        heading: 'Değişiklikler ve uygulanacak hukuk',
        body: [
          'Bu koşullar değişebilir; burada yayımlanan sürüm, tarihinden itibaren geçerlidir. Son güncelleme: {updated}. Koşullar Fransız hukukuna tabidir. Sorularınız için {email} adresine yazın.',
        ],
      },
    ],
  },
  local: {
    privacy: {
      '0': [
        'QR kodlar tamamen tarayıcınızda oluşturulur. Girdiğiniz bağlantılar, metinler, Wi-Fi şifreleri, iletişim bilgileri ve logolar cihazınızda işlenir ve bize asla gönderilmez. Logolar da cihazınızda görsele dönüştürülür. Hiçbir şey yüklenmez; dolayısıyla saklayacağımız, bakacağımız veya sileceğimiz bir şey yoktur.',
        'Kodlar statiktir: girdikleriniz bir yönlendirmenin arkasında değil, kodun içindedir. Kodlarınızdan birinin taranması asla bizden geçmez ve kimin taradığını göremeyiz.',
        'Sunucu gerektirecek özellikler (baskıdan sonra düzenlenebilen kodlar, tarama istatistikleri) yakında gelecek olarak duyurulmuştur ve bu süre içinde hiçbir yere bir şey gönderilmez.',
        '{name} tarayıcı uzantısı da aynı şekilde çalışır. Düğmesine veya sağ tık menüsündeki seçeneğine tıkladığınızda, kodu cihazınızda çizmek için açık sekmenin adresini, bağlantıyı veya seçili metni okur. Bir sayfadaki QR kodları okumasını istediğinizde, o sayfanın görünen bölümünün görüntüsünü alır, cihazınızda okur ve hemen unutur. Yalnızca seçtiğiniz son stili saklar, analiz içermez ve hiçbir şey göndermez. “{name} içinde aç” seçeneği, içeriği adreste # işaretinden sonraya yazar; tarayıcılar bu bölümü asla göndermez. Bu bilgileri kullanımı, Sınırlı Kullanım (Limited Use) şartları dahil olmak üzere Chrome Web Mağazası Kullanıcı Verileri Politikası’na (User Data Policy) uygundur.',
      ],
      '1': [
        '{name} sitesinin girdiklerinizi alan bir sunucusu yoktur. Her web sitesinde olduğu gibi sayfalar barındırıcımız ve onun ağı tarafından iletilir; bunlar IP adresiniz gibi teknik verileri yalnızca sayfaları sunmak ve saldırılara karşı korumak için işler.',
      ],
      '5': [
        'GDPR kapsamında Google Analytics, “Çerez ayarları” ile istediğiniz zaman geri çekebileceğiniz açık rızanıza; ziyaret sayımı ve hata raporları ise güvenilir bir hizmet sunma konusundaki meşru menfaatimize dayanır. Araca girdikleriniz tarafımızca asla işlenmez.',
        'Hesap ve kişisel profil tutmadığımız için kimliğinizi belirleyen hiçbir bilgiye sahip değiliz. Yine de verilerinize erişme, onları düzeltme veya silme ve işlenmelerine itiraz etme hakkınız vardır: {email} adresine yazın. Veri koruma kurumunuza da şikâyette bulunabilirsiniz (Fransa’da CNIL; Türkiye’de 6698 sayılı KVKK kapsamında, önce bize başvurduktan sonra Kişisel Verileri Koruma Kurumu).',
      ],
    },
    terms: {
      '0': [
        '{name}, QR kodları tarayıcınızda oluşturur. Kayıt, reklam, filigran veya ücretli seçenek olmadan, ücretsiz ve sınırsız sunulur.',
        'Baskıdan sonra düzenlenebilen kodlar ve tarama istatistikleri yakında geliyor.',
      ],
      '1': [
        'Araca girdikleriniz üzerindeki tüm haklar sizde kalır, biz hiçbir hak talep etmeyiz. Bunları kullanma hakkına sahip olmak sizin sorumluluğunuzdadır. İçeriğiniz cihazınızda kalır: bize asla ulaşmaz.',
      ],
    },
  },
};

export default tr;
