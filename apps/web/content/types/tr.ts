import type { TypePagesContent } from './types.ts';

export const tr: TypePagesContent = {
  ui: {
    home: 'QR kod oluşturucu',
    faqTitle: 'Sık sorulan sorular',
    otherTypes: 'Oluşturabileceğiniz diğer QR kodlar',
  },
  pages: {
    url: {
      title: 'Bağlantı veya web sitesi için ücretsiz QR kod',
      description:
        'Her bağlantıyı süresi dolmayan bir QR koda dönüştürün: menü, site, form, video. Ücretsiz, üyeliksiz, cihazınızda, PNG veya SVG.',
      h1: 'Bağlantı için QR kod',
      name: 'Bağlantı QR kodu',
      card: 'Web sitesi, menü veya form açın.',
      intro:
        'Bağlantı QR kodu, biri telefonunun kamerasını doğrulttuğunda bir web sayfası açar. Bağlantı kodun içinde saklanır; bu yüzden sayfa var olduğu sürece çalışır.',
      how: {
        title: 'Bağlantı için QR kod nasıl oluşturulur?',
        steps: [
          'Sayfanın adresini yapıştırın veya yazın. Yazmazsanız https:// eklenir.',
          'Önizlemeyi kontrol edin, isterseniz renkleri değiştirin veya logonuzu ekleyin.',
          'PNG veya SVG olarak indirin, ardından yazdırın ya da tasarımınıza ekleyin.',
        ],
      },
      tips: {
        title: 'İyi taranan bir bağlantı için ipuçları',
        items: [
          'Kısa bağlantılar daha küçük ve kolay kodlar verir: gereksiz izleme parametrelerini kaldırın.',
          'Yüzlerce kopya basmadan önce bağlantıyı telefonunuzda deneyin.',
          'Adres değişebilecekse kontrolünüzdeki bir sayfaya bağlantı verin ve o sayfayı güncelleyin.',
        ],
      },
      faq: [
        {
          q: 'Bağlantı QR kodumun süresi dolar mı?',
          a: 'Hayır. Bağlantı, arada yönlendirme olmadan kodun içine yazılır. Gittiği web sayfası var olduğu sürece çalışır.',
        },
        {
          q: 'Baskıdan sonra bağlantıyı değiştirebilir miyim?',
          a: 'Statik kodda değiştiremezsiniz: bağlantı desenin parçasıdır. Sonradan değiştirmek için kodu kontrolünüzdeki bir sayfaya yönlendirin ve o sayfayı güncelleyin.',
        },
        {
          q: 'QR kod, tarayanları izler mi?',
          a: 'Hayır. Statik kodu telefon okur ve bağlantıyı doğrudan açar. Biz dahil hiç kimse kimin taradığını görmez.',
        },
      ],
    },
    text: {
      title: 'Düz metin için ücretsiz QR kod',
      description:
        'QR koda bir metin koyun: mesaj, seri numarası, talimat. Telefonda internetsiz görünür. Ücretsiz, gizli, PNG veya SVG.',
      h1: 'Metin için QR kod',
      name: 'Metin QR kodu',
      card: 'Çevrimdışıyken bile kısa bir mesaj gösterin.',
      intro:
        'Metin QR kodu, onu tarayan telefonda internet gerekmeden bir metin gösterir. Kısa mesajlar, kodlar, talimatlar veya etiketler için uygundur.',
      how: {
        title: 'QR koda metin nasıl eklenir?',
        steps: [
          'Metninizi yazın veya yapıştırın. Satır sonları korunur.',
          'Önizlemeyi izleyin: metin arttıkça kod yoğunlaşır.',
          'PNG veya SVG olarak indirin ve gereken yerde basın.',
        ],
      },
      tips: {
        title: 'Metin kodları için ipuçları',
        items: [
          'Kodun kolay taranması için birkaç yüz karakterin altında kalın.',
          'Uzun metinleri bir web sayfasına koyun ve bağlantı kodu oluşturun.',
          'Türkçe harfler, Arapça ve emoji çalışır: metin UTF-8 olarak saklanır.',
        ],
      },
      faq: [
        {
          q: 'Metin QR kodunu okumak için internet gerekir mi?',
          a: 'Hayır. Metin kodun içindedir; telefon onu çevrimdışıyken bile gösterir.',
        },
        {
          q: 'QR koda ne kadar metin sığar?',
          a: 'Teoride yaklaşık 2.900 harf, ama kodların taranması çok daha önce zorlaşır. Baskı için birkaç yüz karakter iyi bir sınırdır.',
        },
        {
          q: 'Metnim sunucunuza gönderiliyor mu?',
          a: 'Hayır. Kod tarayıcınızda oluşturulur ve metin cihazınızdan asla çıkmaz.',
        },
      ],
    },
    wifi: {
      title: 'Ücretsiz Wi-Fi QR kod oluşturucu',
      description:
        'Misafirler Wi-Fi ağınıza şifre yazmadan, QR kodu tarayarak bağlansın. iPhone ve Android’de çalışır. Ücretsiz, şifreniz cihazınızda kalır.',
      h1: 'Wi-Fi için QR kod',
      name: 'Wi-Fi QR kodu',
      card: 'Şifre yazmadan ağa bağlanın.',
      intro:
        'Wi-Fi QR kodu, misafirlerin kameralarını doğrultarak ağınıza bağlanmasını sağlar: heceleyecek şifre yoktur. iPhone ve Android kameralarının ikisi de okur.',
      how: {
        title: 'Wi-Fi QR kodu nasıl oluşturulur?',
        steps: [
          'Ağ adını tam olarak göründüğü gibi ve şifresini girin.',
          'Güvenlik türünü seçin: neredeyse tüm ev ve ofis ağları için WPA.',
          'Kodu indirin ve buzdolabı, resepsiyon veya masa için basın.',
        ],
      },
      tips: {
        title: 'Çalışan bir Wi-Fi kodu için ipuçları',
        items: [
          'Ağ adları ve şifreler büyük-küçük harfe duyarlıdır: aynen kopyalayın.',
          'İşletmeler için ayrı bir misafir ağı oluşturun ve onu paylaşın.',
          'Şifreyi değiştirirseniz yeni bir kod oluşturup basın: eskisi çalışmaz.',
        ],
      },
      faq: [
        {
          q: 'Wi-Fi’yi QR kodla paylaşmak güvenli mi?',
          a: 'Şifreyi bir karta yazmak kadar güvenlidir: tarayan herkes bağlanabilir. Ana ağınızı gizli tutmak istiyorsanız misafir ağı paylaşın.',
        },
        {
          q: 'iPhone ve Android’de çalışır mı?',
          a: 'Evet. iPhone ve Android’in yerleşik kamerası Wi-Fi kodlarını tanır ve ağa bağlanmayı önerir.',
        },
        {
          q: 'QRevermore Wi-Fi şifremi görüyor mu?',
          a: 'Hayır. Kod tarayıcınızda oluşturulur: şifreniz cihazınızdan asla çıkmaz ve bize asla gönderilmez.',
        },
      ],
    },
    vcard: {
      title: 'Kişi kartı için ücretsiz vCard QR kodu',
      description:
        'İletişim bilgilerinizi QR kodla paylaşın: telefon, e-posta, şirket, adres. Telefon tek dokunuşla kaydeder. Ücretsiz, gizli, PNG veya SVG.',
      h1: 'Kişi kartı için QR kod (vCard)',
      name: 'Kişi QR kodu',
      card: 'İletişim bilgilerinizi tek taramayla kaydettirin.',
      intro:
        'Kişi QR kodu dijital bir kartvizit (vCard) içerir. Biri taradığında telefonu adınızı, telefonunuzu, e-postanızı ve adresinizi rehbere kaydetmeyi önerir.',
      how: {
        title: 'İletişim bilgilerim için QR kod nasıl oluşturulur?',
        steps: [
          'Adınızı ve paylaşmak istediğiniz bilgileri girin. Boş alanlar atlanır.',
          'Kod bir kartvizite basılacaksa logonuzu veya marka renklerinizi ekleyin.',
          'Matbaa için SVG, e-posta imzası için PNG olarak indirin.',
        ],
      },
      tips: {
        title: 'Kartvizitler için ipuçları',
        items: [
          'Daha az alan daha küçük bir kod verir: yalnızca gerçekten gerekenleri bırakın.',
          'Kartvizitte en az 2 cm genişliğinde basın.',
          'Telefon numaralarında uluslararası biçimi kullanın, örneğin +90 532 123 45 67.',
        ],
      },
      faq: [
        {
          q: 'Biri kişi QR kodumu tarayınca ne olur?',
          a: 'Telefonu kişi kartınızı gösterir ve hiçbir şey yazmadan rehbere eklemeyi önerir.',
        },
        {
          q: 'Bilgilerimi sonradan güncelleyebilir miyim?',
          a: 'Bilgiler kodun içinde saklanır; yeni bir sürüm yeni bir kod demektir. Kodun sonsuza kadar çalışmasının nedeni de budur.',
        },
        {
          q: 'Türkçe harfler ve Latin dışı adlar destekleniyor mu?',
          a: 'Evet. Arapça, aksanlı veya herhangi bir yazıdaki adlar UTF-8 olarak saklanır ve telefonlarda doğru görünür.',
        },
      ],
    },
    email: {
      title: 'Ücretsiz e-posta QR kod oluşturucu',
      description:
        'Adresi, konusu ve mesajı hazır yeni bir e-posta açan QR kod oluşturun. Ücretsiz, üyeliksiz, cihazınızda oluşturulur.',
      h1: 'E-posta için QR kod',
      name: 'E-posta QR kodu',
      card: 'Alıcısı hazır bir e-posta başlatın.',
      intro:
        'E-posta QR kodu, telefonun posta uygulamasını alıcısı yazılmış yeni bir mesajla açar; isterseniz konu ve metin de ekler. Kişinin yalnızca gönder’e basması yeterlidir.',
      how: {
        title: 'E-posta QR kodu nasıl oluşturulur?',
        steps: [
          'Mesajları alacak e-posta adresini girin.',
          'İnsanlar yazmakla uğraşmasın diye konu ve mesaj ekleyin (isteğe bağlı).',
          'Kodu indirin ve el ilanınıza, afişinize veya ambalajınıza koyun.',
        ],
      },
      tips: {
        title: 'E-posta kodları için ipuçları',
        items: [
          '“Masa rezervasyonu” gibi net bir konu, yanıtları ayırmanıza yardımcı olur.',
          'Hazır mesajı kısa tutun: insanlar yine de düzenleyebilir.',
          'Sık kontrol ettiğiniz bir adres veya kampanyaya özel bir adres kullanın.',
        ],
      },
      faq: [
        {
          q: 'Kod tarandığında hangi posta uygulaması açılır?',
          a: 'Telefonun varsayılan posta uygulaması; örneğin iPhone’da Mail, Android’de Gmail.',
        },
        {
          q: 'E-posta otomatik olarak gönderilir mi?',
          a: 'Hayır. Mesaj yalnızca hazırlanır: gönderip göndermemeye kişi karar verir.',
        },
        {
          q: 'Birden fazla alıcı ekleyebilir miyim?',
          a: 'Bu oluşturucu tek adres kullanır; telefonların en güvenilir şekilde işlediği yöntem budur.',
        },
      ],
    },
    sms: {
      title: 'Ücretsiz SMS QR kod oluşturucu',
      description:
        'Numaranıza, mesajı önceden yazılmış bir SMS açan QR kod oluşturun. Kayıtlar ve siparişler için ideal. Ücretsiz ve gizli.',
      h1: 'SMS için QR kod',
      name: 'SMS QR kodu',
      card: 'Önceden yazılmış bir SMS gönderin.',
      intro:
        'SMS QR kodu, telefonun mesajlar uygulamasını numaranız ve hazır bir metinle açar. İnsanların size ulaşması için gönder’e basması yeterlidir.',
      how: {
        title: 'SMS QR kodu nasıl oluşturulur?',
        steps: [
          'Mesajları alacak telefon numarasını girin.',
          'İnsanların göndereceği mesajı yazın, örneğin “2 kişilik masa ayırtmak istiyorum”.',
          'Kodu indirin ve gereken yerde basın.',
        ],
      },
      tips: {
        title: 'SMS kodları için ipuçları',
        items: [
          'Yurt dışından gelen ziyaretçiler için de çalışsın diye uluslararası biçimi kullanın.',
          'Mesajdaki bir anahtar kelime (“MENÜ”, “BİLGİ”) yanıtları ayırmayı kolaylaştırır.',
          'Gönderene standart SMS ücreti yansıyabileceğini unutmayın.',
        ],
      },
      faq: [
        {
          q: 'SMS otomatik olarak gönderilir mi?',
          a: 'Hayır. Telefon mesajı gönderilmeye hazır açar; gönderip göndermemeyi kişi seçer.',
        },
        {
          q: 'Hem iPhone’da hem Android’de çalışır mı?',
          a: 'Evet. Her iki kamera da SMS kodlarını tanır ve mesajlar uygulamasını açar.',
        },
        {
          q: 'Mesajı boş bırakabilir miyim?',
          a: 'Evet. O zaman kod yalnızca numaranıza yeni bir mesaj açar.',
        },
      ],
    },
    phone: {
      title: 'Telefon numarası aramak için ücretsiz QR kod',
      description:
        'Numaranızı tek dokunuşla arayan QR kod oluşturun: mağaza, taksi, destek hattı, afiş. Ücretsiz, üyeliksiz, PNG veya SVG, cihazınızda.',
      h1: 'Telefon araması için QR kod',
      name: 'Telefon QR kodu',
      card: 'Numaranızı tek dokunuşla arayın.',
      intro:
        'Telefon QR kodu, numaranızı tarayan kişinin ekranında tek dokunuşla aranmaya hazır şekilde gösterir. Yazma yok, yanlış rakam yok.',
      how: {
        title: 'Bir numarayı arayan QR kod nasıl oluşturulur?',
        steps: [
          'Telefon numarasını tercihen ülke koduyla girin.',
          'Renkleri afişinize veya vitrininize uydurun.',
          'Kodu indirin ve numaranın yanına basın.',
        ],
      },
      tips: {
        title: 'Arama kodları için ipuçları',
        items: [
          'Kamera uygulaması olmayanlar için numarayı kodun yanına yazıyla da ekleyin.',
          'Kodun ne yaptığı anlaşılsın diye “Bizi aramak için tarayın” çerçevesi kullanın.',
          'Yurt dışından arayanlar olabilecekse uluslararası biçimi kullanın.',
        ],
      },
      faq: [
        {
          q: 'Kod taranınca arama hemen başlar mı?',
          a: 'Hayır. Telefon numarayı gösterir ve aramadan önce sorar.',
        },
        {
          q: 'Sabit hat numarası kullanabilir miyim?',
          a: 'Evet. Sabit veya cep, aranabilen her numara çalışır.',
        },
        {
          q: 'Numaramı değiştirirsem kod çalışır mı?',
          a: 'Numara kodun içindedir; yeni numara yeni kod demektir.',
        },
      ],
    },
    whatsapp: {
      title: 'Ücretsiz WhatsApp QR kod oluşturucu',
      description:
        'Sizinle WhatsApp sohbeti açan, mesajı gönderilmeye hazır bir QR kod oluşturun. Mağazalar, restoranlar ve serbest çalışanlar için. Ücretsiz.',
      h1: 'WhatsApp için QR kod',
      name: 'WhatsApp QR kodu',
      card: 'WhatsApp’ta sizinle sohbet açın.',
      intro:
        'WhatsApp QR kodu, WhatsApp’ta numaranızla, ilk mesajı yazılmış bir sohbet açar. Müşteriler numaranızı kaydetmeden size ulaşır.',
      how: {
        title: 'WhatsApp QR kodu nasıl oluşturulur?',
        steps: [
          'WhatsApp numaranızı ülke koduyla girin, örneğin +90 532 123 45 67.',
          '“Merhaba, sipariş vermek istiyorum” gibi bir ilk mesaj yazın.',
          'Kodu tezgâhınız, el ilanlarınız veya paket servis poşetleriniz için indirin.',
        ],
      },
      tips: {
        title: 'WhatsApp kodları için ipuçları',
        items: [
          'Numarada ülke kodu olmalıdır: 05… gibi yerel numaralar çalışmaz.',
          'Hazır mesaj, müşterinin kodu nerede bulduğunu size söyler.',
          'İş ve özel sohbetleri ayırmak için WhatsApp Business numarası kullanın.',
        ],
      },
      faq: [
        {
          q: 'Kişinin numaramı kaydetmesi gerekir mi?',
          a: 'Hayır. Kod, sizi rehbere eklemeden doğrudan sohbeti açar.',
        },
        {
          q: 'WhatsApp yüklü değilse ne olur?',
          a: 'Bağlantı, uygulamayı yüklemeyi veya tarayıcıda devam etmeyi öneren bir WhatsApp web sayfası açar.',
        },
        {
          q: 'Bu resmî bir WhatsApp aracı mı?',
          a: 'Hayır. WhatsApp’ın sohbet başlatmak için sunduğu herkese açık wa.me bağlantı biçimini kullanır.',
        },
      ],
    },
    location: {
      title: 'Haritada konum için ücretsiz QR kod',
      description:
        'Bir adresi veya GPS koordinatlarını harita uygulamasında, yol tarifine hazır açan QR kod oluşturun. Ücretsiz, iPhone ve Android’de çalışır.',
      h1: 'Konum için QR kod',
      name: 'Konum QR kodu',
      card: 'Adresinize giden yolu gösterin.',
      intro:
        'Konum QR kodu, telefonun harita uygulamasında yol tarifine hazır bir yer açar. Bir adres veya GPS koordinatları kullanın.',
      how: {
        title: 'Konum için QR kod nasıl oluşturulur?',
        steps: [
          'Bir adres, yer adı veya “48.8584, 2.2945” gibi koordinatlar girin.',
          'Harita bağlantısını (iPhone ve Android) kullanın veya Android için geo: bağlantısını seçin.',
          'Kodu davetiyeler, tabelalar veya irsaliyeler için indirin.',
        ],
      },
      tips: {
        title: 'Konum kodları için ipuçları',
        items: [
          'En kesin olanı koordinatlardır: harita uygulamanızdan kopyalayın.',
          'Bir mekân için adresin yanına adını da yazın ki harita doğru yeri bulsun.',
          'Kodu bir kez deneyin: iğne binanın arkasına değil, girişe denk gelmelidir.',
        ],
      },
      faq: [
        {
          q: 'Hangi harita uygulaması açılır?',
          a: 'Harita bağlantısı, iPhone ve Android’de Google Haritalar’ı veya telefonun varsayılan harita uygulamasını açar.',
        },
        {
          q: 'geo: seçeneği nedir?',
          a: 'Android’in, kişinin seçtiği harita uygulamasında açtığı standart bir konum bağlantısı. iPhone kameraları desteklemez.',
        },
        {
          q: 'Bir yerin koordinatlarını nasıl bulurum?',
          a: 'Çoğu harita uygulamasında noktaya basılı tutun: enlem ve boylam görünür ve kopyalanabilir.',
        },
      ],
    },
    event: {
      title: 'Takvime etkinlik ekleyen ücretsiz QR kod',
      description:
        'Etkinliğinizi telefonun takvimine ekleyen QR kod oluşturun: ad, tarih, saat, yer. Afiş, davetiye ve biletler için. Ücretsiz ve gizli.',
      h1: 'Takvim etkinliği için QR kod',
      name: 'Etkinlik QR kodu',
      card: 'Etkinliğinizi takvime ekletin.',
      intro:
        'Etkinlik QR kodu, etkinliğinizi tarihi, saati, yeri ve ayrıntılarıyla tarayan kişinin takvimine eklemeyi önerir. Kimse tarihi unutmaz.',
      how: {
        title: 'Etkinlik için QR kod nasıl oluşturulur?',
        steps: [
          'Etkinliğe bir ad, başlangıç tarihi ve saati, isterseniz bitiş verin.',
          'Yeri ve kısa bir açıklama ekleyin.',
          'Kodu afişiniz, davetiyeniz veya biletiniz için indirin.',
        ],
      },
      tips: {
        title: 'Etkinlik kodları için ipuçları',
        items: [
          'Saatler yereldir: etkinlik her telefonda basılı saatte görünür.',
          'Fuarlar, tatiller ve festivaller için “Tüm gün” seçeneğini kullanın.',
          'Açıklamayı kısa tutun: ayrıntıların yeri web sitenizdir.',
        ],
      },
      faq: [
        {
          q: 'Apple Takvim ve Google Takvim ile çalışır mı?',
          a: 'Evet. Kod, ikisinin de anladığı standart iCalendar biçimini kullanır.',
        },
        {
          q: 'Saat dilimleri ne olacak?',
          a: 'Saat “kayan” niteliktedir: telefon nerede olursa olsun etkinlik, bir afişte kastedildiği gibi basılı saatte görünür.',
        },
        {
          q: 'Baskıdan sonra etkinliği güncelleyebilir miyim?',
          a: 'Hayır, ayrıntılar kodun içindedir. Tarih değişirse yeni bir kod basın.',
        },
      ],
    },
    social: {
      title: 'Instagram, TikTok ve diğerleri için QR kod',
      description:
        'Instagram, TikTok, Facebook, YouTube, LinkedIn, X veya Telegram profilinizi açan QR kod oluşturun. Ücretsiz, üyeliksiz, süresi dolmaz.',
      h1: 'Sosyal medya için QR kod',
      name: 'Sosyal medya QR kodu',
      card: 'Bir sosyal ağdaki profilinizi açın.',
      intro:
        'Sosyal medya QR kodu, profilinizi Instagram, TikTok, Facebook, YouTube, LinkedIn, X veya Telegram uygulamasında açar; insanlar adınızı aramak yerine tek taramayla sizi takip eder.',
      how: {
        title: 'Sosyal medya hesabım için QR kod nasıl oluşturulur?',
        steps: [
          'Ağı seçin, ardından kullanıcı adınızı @ ile veya @ olmadan yazın.',
          'Önizlemeyi kontrol edin, isterseniz ağın logosunu veya “Bizi takip edin” çerçevesini ekleyin.',
          'PNG, SVG veya PDF olarak indirin; vitrininize, el ilanlarınıza veya ambalajınıza koyun.',
        ],
      },
      tips: {
        title: 'Sosyal medya kodları için ipuçları',
        items: [
          'Basmadan önce kodu telefonunuzla tarayın: kendi profilinizi açmalıdır.',
          'Kullanıcı adınızı değiştirirseniz eski kod sizi bulamaz: yenisini oluşturun.',
          'Her ağ için bir kod en sadesidir. Birden fazla profil için, hepsini listeleyen bir sayfaya bağlantı verin.',
        ],
      },
      faq: [
        {
          q: 'Sosyal medya QR kodunun süresi dolar mı?',
          a: 'Hayır. Kod, arada bir hizmet olmadan profilinizin bağlantısını içerir. Profiliniz o kullanıcı adıyla var olduğu sürece çalışır.',
        },
        {
          q: 'Uygulamayı mı, web sitesini mi açar?',
          a: 'Uygulama yüklü bir telefonda Instagram, TikTok, YouTube ve diğerleri profili kendi uygulamalarında açar. Yoksa profil tarayıcıda açılır.',
        },
        {
          q: 'Sayfa, kanal veya grup için kullanabilir miyim?',
          a: 'Evet. Kullanıcı adı yerine sayfanın, kanalın veya grubun bağlantısını yapıştırın; kod onu açar.',
        },
      ],
    },
    review: {
      title: 'Ücretsiz Google yorum QR kodu',
      description:
        'Daha fazla Google yorumu alın: işletmenizin yorum kutusunu açan QR kod. Ücretsiz, üyelik ve abonelik yok, süresi dolmaz.',
      h1: 'Google yorumları için QR kod',
      name: 'Google yorum QR kodu',
      card: 'Memnun müşterilerden yorum isteyin.',
      intro:
        'Google yorum QR kodu, işletmenizin Google’daki “yorum yazın” kutusunu yıldızlar dokunmaya hazır şekilde açar. Müşteriler sizi aramadan birkaç saniyede yorum bırakır.',
      how: {
        title: 'Google yorumları için QR kod nasıl oluşturulur?',
        steps: [
          'İşletmenizin Place ID’sini Google’ın Place ID Finder aracıyla bulun veya Google İşletme Profilinizden yorum bağlantısını kopyalayın.',
          'Buraya yapıştırın: önizleme kodu hemen gösterir.',
          '“Yorum yapın” çerçevesi ekleyin, indirin ve tezgâha, fişe veya masaya koyun.',
        ],
      },
      tips: {
        title: 'Daha fazla yorum almak için ipuçları',
        items: [
          'Doğru anda isteyin: hesapta, fişte veya kasadaki poşette.',
          'Kodu bir kez kendiniz tarayın: işletmenizin yorum kutusunu açmalıdır.',
          'Google, yorum karşılığında ödüle izin vermez: yalnızca isteyin ve gelen yorumları yanıtlayın.',
        ],
      },
      faq: [
        {
          q: 'Place ID’mi nerede bulurum?',
          a: 'İşletmenizi Google’ın Place ID Finder aracında arayın: kimlik ChIJ ile başlar. Google İşletme Profilinizdeki “Yorum iste” bağlantısını da kullanabilirsiniz.',
        },
        {
          q: 'Yorum kodu çalışmayı durdurur mu?',
          a: 'Hayır. Bizden veya başkasından yönlendirme olmadan Google’ın kendi yorum bağlantısını içerir. İşletmeniz Google’da listelendiği sürece çalışır.',
        },
        {
          q: 'Müşterilerin Google hesabı olması gerekir mi?',
          a: 'Evet, Google yorum için oturum açılmasını ister. Çoğu Android telefonda ve birçok iPhone’da oturum zaten açıktır.',
        },
      ],
    },
    sepa: {
      title: 'Ücretsiz SEPA ödeme QR kodu (EPC, GiroCode)',
      description:
        'SEPA havaleleri için EPC QR kodu oluşturun: bankacılık uygulaması IBAN, ad, tutar ve açıklamayı doldurur. Ücretsiz, gizli, süresi dolmaz.',
      h1: 'SEPA ödemesi için QR kod',
      name: 'SEPA ödeme QR kodu',
      card: 'Euro havalesini doldurun.',
      intro:
        'SEPA ödeme QR kodu (GiroCode olarak da bilinen EPC standardı), ödeyenin bankacılık uygulamasında bir havaleyi doldurur: adınız, IBAN’ınız, tutar ve açıklama. Kimse IBAN’ı elle yazmaz.',
      how: {
        title: 'Banka havalesi için QR kod nasıl oluşturulur?',
        steps: [
          'Alıcının adını ve IBAN’ını yazın. IBAN siz yazarken kontrol edilir.',
          'Biliyorsanız tutarı ve açıklamayı ekleyin veya ödeyene bırakın.',
          'Kodu indirin; faturanıza, bağış ilanınıza veya kapınıza koyun.',
        ],
      },
      tips: {
        title: 'Ödeme kodları için ipuçları',
        items: [
          'Faturalara basmadan önce kendi bankacılık uygulamanızla deneyin.',
          'Almanya, Avusturya, Hollanda ve Belçika’daki birçok bankacılık uygulaması okur; diğer yerlerde bankaya göre değişir. Türkiye’deki TR karekodundan farklıdır.',
          'Bağışlarda tutarı boş bırakın; insanlar ne vereceklerini kendileri seçsin.',
        ],
      },
      faq: [
        {
          q: 'SEPA QR kodu güvenli mi?',
          a: 'Taramak ödeme yapmaz: yalnızca havaleyi doldurur; ödeyen, kendi bankacılık uygulamasında kontrol edip onaylar. Kodu oluştururken IBAN’ınız cihazınızda kalır.',
        },
        {
          q: 'EPC QR kodunu hangi bankalar okur?',
          a: 'Bu bir Avrupa Ödemeler Konseyi standardıdır. Almanya, Avusturya, Hollanda, Belçika ve Finlandiya’daki bankacılık uygulamalarının çoğu okur ve her yıl yeni bankalar ekler.',
        },
        {
          q: 'Başka bir para biriminde kullanabilir miyim?',
          a: 'Hayır. EPC QR kodu euro cinsinden SEPA havaleleri içindir. Diğer ödemeler için ödeme sayfanıza giden bir bağlantı kodu daha iyidir.',
        },
      ],
    },
    'swiss-qr-bill': {
      title: 'Ücretsiz İsviçre QR faturası oluşturucu',
      description:
        'Hesap açmadan İsviçre QR faturası oluşturun: IBAN veya QR-IBAN kontrolü, PDF olarak makbuzlu ödeme bölümü. Ücretsiz, cihazınızda.',
      h1: 'İsviçre QR faturası oluşturucu',
      name: 'İsviçre QR faturası',
      card: 'İsviçre faturasını frank veya euro ile ödeyin.',
      intro:
        'İsviçre QR faturası, ödeme için gereken her şeyi içeren bir QR kod taşır: hesap, ad ve adres, tutar ve referans. Ödeyen, bir İsviçre bankacılık uygulamasında tarar veya postane gişesinde öder. Bu sayfa kodu ve makbuzuyla birlikte ödeme bölümünü oluşturur.',
      how: {
        title: 'İsviçre QR faturası nasıl oluşturulur?',
        steps: [
          'IBAN veya QR-IBAN’ınızı, adınızı ve tam adresinizi girin. Hesap siz yazarken kontrol edilir.',
          'Tutarı, referansı ve ödeyeni ekleyin veya ödeyenin doldurması için boş bırakın.',
          'Makbuzlu ödeme bölümünü PDF olarak veya yalnızca QR kodu resmî boyutunda indirin.',
        ],
      },
      tips: {
        title: 'İsviçre QR faturaları için ipuçları',
        items: [
          '%100 ölçekte yazdırın: kod, sayfaya sığdırılmadan tam 46 mm genişliğinde olmalıdır.',
          'Göndermeden önce faturayı kendi bankacılık uygulamanızla tarayın ve her satırı kontrol edin.',
          'Beyaz kâğıt kullanın; fatura postane gişesinde ödenebilecekse perforeli olsun.',
        ],
      },
      faq: [
        {
          q: 'IBAN ile QR-IBAN arasındaki fark nedir?',
          a: 'QR-IBAN, bankanızın 27 haneli QR referanslı, yalnızca frank cinsinden faturalar için verdiği ikinci bir numaradır. Normal IBAN’ınızla referans isteğe bağlıdır ve RF ile başlar.',
        },
        {
          q: 'Kasım 2025 kurallarına uyuyor mu?',
          a: 'Evet. Yalnızca yapılandırılmış adresler kullanılır: İsviçre bankalarının artık istediği gibi sokak, numara, posta kodu, şehir ve ülke ayrı alanlardadır. Düzen, SIX yönergelerinin 2.4 sürümünü izler.',
        },
        {
          q: 'Logomu veya renklerimi ekleyebilir miyim?',
          a: 'Hayır. Standart, ortasında İsviçre haçı olan beyaz üzerine siyah bir kod ister; bu yüzden bu seçenekler burada kapalıdır. Logonuz faturanın geri kalanında yer alabilir.',
        },
      ],
    },
    pix: {
      title: 'Ücretsiz Pix QR kod oluşturucu (statik)',
      description:
        'Anahtarınız, bir tutar ve açıklamayla statik Pix QR kodu oluşturun. Anahtar kontrol edilir, hiçbir şey gönderilmez ve süresi dolmaz.',
      h1: 'Pix QR kod oluşturucu',
      name: 'Pix QR kodu',
      card: 'Brezilya’da Pix anahtarıyla ödeme alın.',
      intro:
        'Statik Pix QR kodu; Pix anahtarınızı, adınızı ve isterseniz bir tutarı içerir. Ödeyen, Brezilya’daki bir bankacılık uygulamasında tarar, adı kontrol eder ve onaylar. Basılı tek bir kod defalarca ödenebilir ve oluşturmak için ödeme sağlayıcısı gerekmez.',
      how: {
        title: 'Pix QR kodu nasıl oluşturulur?',
        steps: [
          'Anahtar türünü seçin (cep telefonu, e-posta, CPF veya CNPJ, rastgele) ve yazın. Biçimi ve kontrol haneleri doğrulanır.',
          'Alıcının adını ve şehrini ekleyin. Tutar ve açıklama isteğe bağlıdır.',
          'Kodu indirin, denemek için başka bir hesaptan bir kez ödeyin, ardından basın.',
        ],
      },
      tips: {
        title: 'Pix kodları için ipuçları',
        items: [
          'Herkese açık bir tabelada rastgele anahtar kullanın: CPF, telefon veya e-posta, kodu tarayan herkes tarafından okunabilir.',
          'Tezgâhta veya bahşiş için tutarı boş bırakın, sabit fiyatta doldurun.',
          'Basılı tabelalarınızı ara sıra kontrol edin: biri sizinkinin üzerine başka bir kod yapıştırabilir.',
        ],
      },
      faq: [
        {
          q: 'Statik Pix kodunun süresi dolar mı?',
          a: 'Hayır. Pix anahtarı bankanızda etkin olduğu sürece çalışır. Anahtarı başka bir bankaya taşırsanız kod onu izler; anahtarı silerseniz kod çalışmaz.',
        },
        {
          q: 'Ödeyen neden başka bir ad görüyor?',
          a: 'Bankacılık uygulamaları burada yazılan adı değil, anahtara kayıtlı adı gösterir. Ödeyen, parayı kimin aldığını böylece kontrol edebilir.',
        },
        {
          q: 'Dinamik Pix kodundan farkı nedir?',
          a: 'Dinamik kodu bir banka veya sağlayıcı, örneğin son ödeme tarihi olan tek bir tahsilat için oluşturur. Statik kodu Pix anahtarı olan herkes oluşturabilir ve kod tekrar tekrar ödenebilir.',
        },
      ],
    },
    upi: {
      title: 'Ücretsiz UPI QR kod oluşturucu',
      description:
        'UPI kimliğinizden, isterseniz tutar ve notla UPI QR kodu oluşturun. Ücretsiz, üyeliksiz, cihazınızda oluşturulur ve süresi dolmaz.',
      h1: 'UPI QR kod oluşturucu',
      name: 'UPI QR kodu',
      card: 'Hindistan’da UPI kimliğiyle ödeme alın.',
      intro:
        'UPI QR kodu, ödeyenin UPI uygulamasını UPI kimliğiniz ve adınız doldurulmuş olarak açar; eklerseniz tutar ve not da gelir. Ödeyen adı kontrol eder ve PIN’ini girer. Basılı tek bir kod defalarca ödenebilir.',
      how: {
        title: 'UPI QR kodu nasıl oluşturulur?',
        steps: [
          'UPI kimliğinizi yazın, örneğin ad@banka. UPI uygulamanızın profilindedir.',
          'Alıcının adını, gerekirse tutarı ve bir notu ekleyin.',
          'Kodu indirin, denemek için başka bir telefondan küçük bir tutar ödeyin, ardından basın.',
        ],
      },
      tips: {
        title: 'UPI kodları için ipuçları',
        items: [
          'Mağaza tezgâhında tutarı boş bırakın: ödeyen yazar.',
          'Kodu iki veya üç UPI uygulamasıyla deneyin, özellikle tutar belirlediyseniz.',
          'Basılı tabelalarınıza düzenli olarak bakın: biri kodunuzun üzerine başka bir kod yapıştırabilir.',
        ],
      },
      faq: [
        {
          q: 'Her UPI uygulamasıyla çalışır mı?',
          a: 'Kod, UPI uygulamalarının okuduğu NPCI’nin UPI bağlantı biçimini izler. Uygulamalar, örneğin sabit tutarlı kodlarda kendi sınırlarını koyabilir; çok sayıda basmadan önce kodunuzu deneyin.',
        },
        {
          q: 'Uygulama neden kaynağın doğrulanamadığını söylüyor?',
          a: 'Bir bankanın veya ödeme uygulamasının oluşturduğu kodlar dijital imza taşıyabilir. Kendi oluşturduğunuz kodda imza yoktur; bu yüzden bazı uygulamalar ödemeden önce uyarı gösterir. Ödeyen, görünen adı kontrol etmelidir.',
        },
        {
          q: 'UPI kimliğimi bir kodda paylaşmak güvenli mi?',
          a: 'İnsanların size yalnızca para göndermesini sağlar. Kimse onunla hesabınızdan para alamaz. Ödeme almak için asla PIN girmeniz gerekmediğini unutmayın.',
        },
      ],
    },
    'gs1-digital-link': {
      title: 'Ücretsiz GS1 Digital Link QR kod oluşturucu',
      description:
        'GTIN’inizi parti, seri numarası ve son kullanma tarihiyle GS1 Digital Link QR koduna dönüştürün. Kontrol hanesi doğrulanır, ücretsiz.',
      h1: 'GS1 Digital Link oluşturucu',
      name: 'GS1 Digital Link QR kodu',
      card: 'Telefonlar ve kasalar için tek ürün kodu.',
      intro:
        'GS1 Digital Link, ürününüzün GTIN’ini, yani barkodun altındaki numarayı içeren bir web adresidir. Telefon onu bağlantı olarak açar; QR kod okuyan bir kasa ise içinde ürün numarasını bulur. Bu sayfa adresi GS1 standardının istediği şekilde yazar ve kod asla bizden geçmez.',
      how: {
        title: 'GS1 Digital Link kodu nasıl oluşturulur?',
        steps: [
          'Ürününüzün GTIN’ini yazın: 8, 12, 13 veya 14 hane. Kontrol hanesi doğrulanır.',
          'Basıyorsanız partiyi, seri numarasını veya son kullanma tarihini, hazırsa kendi alan adınızı ekleyin.',
          'Kodu ambalajınız için SVG, PDF veya EPS olarak indirin ve asıl baskıdan önce bir provayı tarayın.',
        ],
      },
      tips: {
        title: 'Ürün kodları için ipuçları',
        items: [
          'Ürününüzü satan her mağaza QR kod taradığını onaylamadıkça ambalajda alışılmış barkodu da tutun.',
          'Düz, açık renkli bir zeminde koyu modüller kullanın ve kodun çevresindeki boşluğu koruyun.',
          'Çok ürününüz mü var? Toplu araç, gtin sütunlu bir CSV dosyası kabul eder.',
        ],
      },
      faq: [
        {
          q: 'GTIN’i nereden alırım?',
          a: 'Ülkenizdeki GS1 kuruluşundan (Türkiye’de GS1 Türkiye); her şirkete kendi numara aralığını verir. Uydurma bir numara başka bir şirketin ürününe ait olabilir, bu yüzden asla numara üretmeyiz.',
        },
        {
          q: 'Biri kodu tarayınca ne açılır?',
          a: 'id.gs1.org ile GS1’in bu ürün için gösterdiği sayfa veya şirketinizin GS1’e kaydettiği bağlantılar. Kendi alan adınızda siteniz o adreste yanıt vermelidir: basmadan önce bunu ayarlayın.',
        },
        {
          q: 'Bu, dinamik QR kodla aynı şey mi?',
          a: 'Hayır. Kod, GS1’in veya sizin alan adınızda ürün numarasını içeren düz bir adres taşır. Aracı ve abonelik yoktur; neyin gösterileceğine alan adının sahibi karar verir.',
        },
      ],
    },
  },
};
