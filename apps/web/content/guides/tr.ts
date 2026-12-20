import type { GuidesContent } from './types.ts';

export const tr: GuidesContent = {
  ui: {
    title: 'QR kod rehberleri',
    description:
      'QR kodlar için kısa ve pratik rehberler: baskı boyutu, taranan renkler, statik ve dinamik kodlar, Wi-Fi’yi güvenle paylaşma.',
    intro: 'İnsanların QR kod basmadan önce sorduğu sorulara kısa yanıtlar.',
  },
  guides: {
    'print-size': {
      title: 'QR kod hangi boyutta basılmalı?',
      description:
        '10’a 1 kuralı: QR kod, tarama mesafesinin en az onda biri olmalıdır. Kartvizit, menü, afiş ve tabelalar için boyutlar.',
      h1: 'QR kod hangi boyutta basılmalı?',
      intro:
        'Kodu, taranacağı mesafenin en az onda biri yapın: elde tutulan kartvizit için 2 cm, 1 m’den okunan afiş için 10 cm, 3 m uzaktaki tabela için 30 cm.',
      sections: [
        {
          title: '10’a 1 kuralı nedir?',
          paragraphs: [
            'Telefon kameraları, genişliği telefonla kod arasındaki mesafenin yaklaşık onda biri olan bir QR kodu rahat okur. Mesafe iki katına çıkarsa boyut da iki katına çıkar.',
          ],
          list: [
            'Elde taranan kartvizit veya etiket (20 cm): 2 cm.',
            'Masa standı veya menü (30–50 cm): 3–5 cm.',
            'Kol mesafesinde el ilanı veya afiş (1 m): 10 cm.',
            'Vitrin veya tabela (3 m): 30 cm.',
          ],
        },
        {
          title: 'İçerik, gereken boyutu değiştirir mi?',
          paragraphs: [
            'Evet. Koda ne kadar çok şey koyarsanız o kadar çok noktası olur ve aynı boyutta her nokta küçülür. Kısa bağlantı sade, eksiksiz bir kişi kartı yoğun bir kod verir. Yoğun kodlarda yukarıdaki boyutlara %30 ila %50 ekleyin.',
          ],
        },
        {
          title: 'QR kodun ne kadar boşluğa ihtiyacı var?',
          paragraphs: [
            'Kodun çevresinde açık renkli, en az dört nokta genişliğinde boşluk bırakın. Yoksa kameralar kenarları bulmakta zorlanır. QRevermore bunu varsayılan olarak ekler; tasarımınızda kırpmayın.',
          ],
        },
        {
          title: 'Baskı için PNG mi, SVG mi?',
          paragraphs: [
            'SVG her boyutta net kalır ve matbaaların tercihidir. PNG kullanırsanız büyük boyutlar için 2048 veya 4096 piksel indirin ve küçük bir görseli asla büyütmeyin.',
          ],
        },
      ],
      cta: { type: 'url', label: 'QR kod oluştur' },
    },
    colors: {
      title: 'QR kod renkleri: hangileri taranır?',
      description:
        'QR kod için hangi renkler uygun: açık zeminde koyu noktalar, yeterli kontrast, logoya dikkat. Kodu bozmadan markanıza uydurmanın yolları.',
      h1: 'QR kodda hangi renkler kullanılabilir?',
      intro:
        'Noktalar arka plandan belirgin şekilde koyu olduğu sürece her renk çalışır. En az 4,5’e 1 kontrast hedefleyin, arka planı açık tutun ve basmadan önce kodu deneyin.',
      sections: [
        {
          title: 'Noktalar neden arka plandan koyu olmalı?',
          paragraphs: [
            'Okuyucular açık zeminde koyu modüller arar. Birçok telefon ters kodları da (koyu üzerine açık noktalar) okur, ama bazı eski okuyucular ve uygulamalar okumaz; baskı için bu bir kumardır.',
          ],
        },
        {
          title: 'Ne kadar kontrast yeterli?',
          paragraphs: [
            '4,5:1 veya üzeri kontrast oranı güvenlidir. Beyaz üzerine lacivert, koyu yeşil, bordo veya koyu mor uygundur; sarı, açık gri veya pastel noktalar değildir. QRevermore oranı gösterir ve güvenli düzeyin altında sizi uyarır.',
          ],
          list: [
            'İyi: beyaz üzerine #111827 (17:1), beyaz üzerine #064e3b (10:1).',
            'Riskli: beyaz üzerine #9ca3af (2,5:1), krem üzerine pastel renkler.',
          ],
        },
        {
          title: 'Logomu ekleyebilir miyim?',
          paragraphs: [
            'Evet, kod genişliğinin yaklaşık %30’una kadar. Logo bazı noktaları gizler; bu yüzden QRevermore’un logo eklediğinizde otomatik açtığı en yüksek hata düzeltmeyi (H) kullanın. Logonun arkasındaki beyaz zemin okuyuculara yardımcı olur.',
          ],
        },
        {
          title: 'Markalı bir kodu başka ne bozar?',
          paragraphs: [
            'Kalabalık arka plan görselleri, bir ucu fazla açılan renk geçişleri ve soluk renkli köşeler (üç büyük kare). Her değişiklikten sonra kodun tarandığını kontrol edin: QRevermore kodu cihazınızda geri okur ve gerekirse düzeltme önerir.',
          ],
        },
      ],
      cta: { type: 'url', label: 'QR kod tasarla' },
    },
    'static-vs-dynamic': {
      title: 'Statik mi, dinamik mi: hangi QR kod?',
      description:
        'Statik QR kodlar içeriği taşır ve süreleri dolmaz. Dinamik olanlar bir hizmetten geçer ve durabilir. Aradaki fark ve hangisinin ne zaman seçileceği.',
      h1: 'Statik ve dinamik QR kod arasındaki fark nedir?',
      intro:
        'Statik QR kod içeriğin kendisini taşır ve sonsuza kadar çalışır. Dinamik QR kod, içeriğinize yönlendiren bir hizmete giden kısa bir bağlantı taşır: hedefi değiştirebilirsiniz, ama kod yalnızca hizmet çalıştığı sürece çalışır.',
      sections: [
        {
          title: 'Statik QR kod nedir?',
          paragraphs: [
            'Bağlantı, metin veya Wi-Fi bilgileri desenin içine yazılır. Biri taradığında araya sunucu girmez; bu yüzden hiçbir şeyin süresi dolmaz, duraklatılamaz ve tarama izlenemez. İçeriği değiştirmek için yeni bir kod oluşturursunuz.',
          ],
        },
        {
          title: 'Dinamik QR kod nedir?',
          paragraphs: [
            'Kod, bir QR hizmetine ait kısa bir adrese gider; o da gerçek bağlantınıza yönlendirir. Baskıdan sonra hedefi değiştirebilir ve taramaları sayabilirsiniz. Ancak abonelik biterse veya hizmet kapanırsa basılmış tüm kodlar çalışmaz.',
          ],
        },
        {
          title: 'Bazı “ücretsiz” QR kodlar neden çalışmayı durdurur?',
          paragraphs: [
            'Birçok oluşturucu varsayılan olarak dinamik kod üretir ve deneme süresince ücretsiz sunar. Deneme bitince yönlendirme kapatılır veya ödeme yapana kadar reklam gösterir. Restoranlar ve mağazalar bunu çoğu zaman yüzlerce kopya bastıktan sonra fark eder.',
          ],
        },
        {
          title: 'Hangisini kullanmalıyım?',
          paragraphs: [
            'İçerik değişmeyecekse statik seçin: Wi-Fi, kişi kartı, kontrolünüzdeki bir menü sayfası, adres. Dinamik kodu yalnızca hedefi değiştirmeniz veya taramaları saymanız gerçekten gerekiyorsa ve basılmış kodları rehin tutmayan bir sağlayıcıdan seçin.',
          ],
          list: [
            'İpucu: dinamik kodun özgürlüğünü statik kodla elde etmek için kendi sitenizdeki bir sayfaya bağlantı verin ve o sayfayı güncelleyin.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Statik QR kod oluştur' },
    },
    'wifi-security': {
      title: 'Wi-Fi QR kodu güvenli mi? Doğru paylaşım',
      description:
        'Wi-Fi QR kodu şifrenizi açık metin olarak içerir. Kimler okuyabilir, misafir ağı neden daha güvenli ve şifre değişince ne yapmalı.',
      h1: 'Wi-Fi’yi QR kodla paylaşmak güvenli mi?',
      intro:
        'Wi-Fi QR kodu, şifreyi bir karta yazmak kadar güvenlidir: tarayan veya fotoğrafını çeken herkes bağlanabilir. Misafir ağı paylaşın, kodu yalnızca misafirlerinizin gördüğü yerde tutun ve şifre değişince yeniden basın.',
      sections: [
        {
          title: 'Wi-Fi QR kodu ne içerir?',
          paragraphs: [
            'Ağ adını, güvenlik türünü ve şifreyi açık metin olarak içerir. Her QR okuyucu bunları gösterir; koda şifrenin kendisi gibi davranın.',
          ],
        },
        {
          title: 'Wi-Fi’yi güvenle nasıl paylaşırım?',
          paragraphs: ['Birkaç alışkanlık ana ağınızı gizli tutar:'],
          list: [
            'Yönlendiricinizde bir misafir ağı oluşturun ve yalnızca onu paylaşın.',
            'Uzun bir şifreyle WPA2 veya WPA3 güvenliği kullanın.',
            'Kodu içeride gösterin; pencereye veya internete koymayın.',
            'Misafir şifresini ara sıra değiştirin ve yeni bir kod basın.',
          ],
        },
        {
          title: 'Gizli ağ daha mı güvenli?',
          paragraphs: [
            'Pek sayılmaz. Gizli ağ, arayan birinin bulabileceği kadar yayın yapmaya devam eder. Kod yine de bağlanabilir: QRevermore’da bunun için “Gizli ağ” seçeneği vardır.',
          ],
        },
        {
          title: 'QRevermore Wi-Fi şifremi görüyor mu?',
          paragraphs: [
            'Hayır. Kod tarayıcınızda oluşturulur ve sunucuya hiçbir şey gönderilmez. Kopyalayabileceğiniz tasarım bağlantısı da şifreyi içermez; bağlantı paylaşmak Wi-Fi’nizi asla paylaşmaz.',
          ],
        },
      ],
      cta: { type: 'wifi', label: 'Wi-Fi QR kodu oluştur' },
    },
    'qr-code-not-working': {
      title: 'QR kodum neden çalışmıyor?',
      description:
        'Çalışmayı durduran QR kod genellikle dinamiktir: hizmet yönlendirmeyi kapatmıştır. Kodunuzu kontrol etme ve süresi dolmayanla değiştirme.',
      h1: 'QR kodum neden artık çalışmıyor?',
      intro:
        'Çoğu zaman kod dinamiktir: sayfanıza yönlendiren bir QR hizmetine gidiyordu ve deneme ya da abonelik bitince yönlendirme durdu. Statik kod bağlantınızı kendi içinde taşır; onu kimse kapatamaz.',
      sections: [
        {
          title: 'Kodum dinamik miydi?',
          paragraphs: [
            'Tarayın veya fotoğrafını bir QR kod okuyucuda açın ve açılmadan önce adrese bakın. Adres kendi siteniz yerine bir QR hizmetinin veya bağlantı kısaltıcının alan adıyla başlıyorsa her tarama o hizmete bağlıdır.',
          ],
          list: [
            'Dinamik kod, başkasının alan adında kısa bir adres gösterir.',
            'Statik kod, kendi adresinizi veya Wi-Fi ağını, kişiyi ya da metni gösterir.',
          ],
        },
        {
          title: 'Bir kodu başka ne durdurur?',
          paragraphs: ['Adres doğruysa sorun sayfada veya baskıdadır.'],
          list: [
            'Sayfa taşındı veya silindi: kod hâlâ eski adresi açar.',
            'Kod, tarandığı mesafeye göre çok küçük.',
            'Yetersiz kontrast, kırpılmış kenar boşluğu veya fazla yer kaplayan bir logo.',
          ],
        },
        {
          title: 'Her şeyi yeniden basmadan nasıl düzeltirim?',
          paragraphs: [
            'Kodun gittiği adres hâlâ kontrolünüzdeyse onu doğru sayfaya yönlendirin. Kod artık ödemediğiniz bir hizmetten geçiyorsa değiştiremezsiniz: son adresle statik bir kod oluşturun ve en çok taranandan başlayarak baskıları değiştirin.',
          ],
        },
        {
          title: 'Yeni kodun kalıcı olmasını nasıl sağlarım?',
          paragraphs: [
            'Statik yapın, size ait bir adrese yönlendirin ve basmadan önce deneyin: QRevermore her kodu cihazınızda geri okur ve uzaktan, bulanık veya hasarlı bir taramayı canlandırabilir.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Statik yedeğini oluştur',
      },
    },
    'restaurant-menu-qr-code': {
      title: 'Restoran menüsü için QR kod nasıl yapılır?',
      description:
        'Menünüzü internete koyun, süresi dolmayan ücretsiz bir QR kod oluşturun, masa kartına basıp deneyin. Boyutlar ve ipuçlarıyla adım adım.',
      h1: 'Restoran menüm için QR kod nasıl oluşturulur?',
      intro:
        'Menünüzü internete koyun (sitenizde bir sayfa veya barındırdığınız bir PDF), adresiyle statik bir QR kod oluşturun, masa kartına en az 3 cm genişliğinde basın ve kalanını basmadan önce bir sandalyeden tarayın.',
      sections: [
        {
          title: 'Menü nerede durmalı?',
          paragraphs: [
            'Kontrolünüzdeki bir adreste: sitenizin bir sayfası veya kendi depolama alanınızda sabit bağlantılı bir PDF. Böylece koda dokunmadan menüyü güncellersiniz ve adres var olduğu sürece kod çalışır.',
          ],
        },
        {
          title: 'Kod nasıl görünmeli?',
          paragraphs: [
            'Açık zeminde koyu noktalar, çerçevede renkleriniz ve “Menü için tarayın” gibi bir çağrı metni. QRevermore’un restoran şablonu bunların hepsini tek tıkla ayarlar; kodun altındaki metin, tarayamayanlara adresi gösterir.',
          ],
        },
        {
          title: 'Ne kadar büyük basmalıyım?',
          paragraphs: [
            'Masada 30 ila 50 cm’den taranır; kodun 3 ila 5 cm olması gerekir. İkiye katlanan masa kartı kodu masanın iki yanına gösterir; sokaktan okunan bir vitrin çıkartması 15 cm veya daha fazlasını ister.',
          ],
          list: [
            'Masa kartı veya menü: 3–5 cm.',
            'Tezgâh veya duvar afişi: 10 cm.',
            'Vitrin: 15–30 cm.',
          ],
        },
        {
          title: 'Basmadan önce neyi kontrol etmeliyim?',
          paragraphs: [
            'Deneme baskısını restoranın ışığında iki farklı telefonla tarayın. En sık tuzak loş salondur: kontrastı yüksek tutun ve ışığı yansıtan parlak laminasyondan kaçının.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Menü QR kodu oluştur',
      },
    },
    'qr-code-with-logo': {
      title: 'Logolu QR kod nasıl yapılır?',
      description:
        'QR kodu bozmadan logo ekleyin: genişliğin %30’unun altında tutun, yüksek hata düzeltme kullanın, zemin ekleyin ve deneyin. Ücretsiz ve gizli.',
      h1: 'QR koda logo nasıl eklenir?',
      intro:
        'Logoyu kod genişliğinin yaklaşık %30’unun altında tutun, hata düzeltmeyi H’ye çıkarın, arkasına açık renkli bir zemin koyun ve kodun hâlâ tarandığını kontrol edin. Hata düzeltmeyi ve kontrolü QRevermore sizin için yapar.',
      sections: [
        {
          title: 'QR kod nokta kaybettiği hâlde neden taranabilir?',
          paragraphs: [
            'QR kodlar hata düzeltme adı verilen yedek veriler taşır. H düzeyinde kodun yaklaşık %30’u eksik olsa da okuyucular içeriği yeniden oluşturur. Logo bu payın bir kısmını kullanır; bu yüzden küçük kalmalıdır.',
          ],
        },
        {
          title: 'Logo nereye konmalı?',
          paragraphs: [
            'Ortaya. Okuyucuların kodu bulmak için kullandığı üç büyük köşe karesini asla kapatmayın ve kodun çevresindeki boşluğu koruyun.',
          ],
        },
        {
          title: 'En iyi logo dosyası hangisi?',
          paragraphs: [
            'Logonun sade, küçük boyutta okunan kare bir sürümü: tam ad yerine bir simge veya baş harfler. SVG ya da saydam arka planlı PNG, baskıda en temiz sonucu verir.',
          ],
        },
        {
          title: 'Hâlâ tarandığını nasıl anlarım?',
          paragraphs: [
            'Basmadan önce deneyin. QRevermore her değişiklikten sonra kodu cihazınızda geri okur; dayanıklılık testi uzaktan, bulanık, loş veya hasarlı bir taramayı canlandırır. Zorlanıyorsa logoyu küçültün veya içeriği kısaltın.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'QR koda logo ekle',
      },
    },
    'do-qr-codes-expire': {
      title: 'QR kodların süresi dolar mı? Kontrol edin',
      description:
        'Statik QR kodun süresi asla dolmaz. Deneme kodu veya dinamik kod, abonelik bitince durabilir. Basmadan önce nasıl ayırt edilir?',
      h1: 'QR kodların süresi dolar mı?',
      intro:
        'QR kodun son kullanma tarihi yoktur: yalnızca metin taşıyan bir desendir. Durabilecek olan, bazı kodların arkasındaki hizmettir. Sizinki bir şirketin kısa bağlantısından geçiyorsa yalnızca o hesap etkinken çalışır.',
      sections: [
        {
          title: 'Hangi kodlar çalışmayı durdurabilir?',
          paragraphs: [
            'Birçok “ücretsiz” oluşturucuda varsayılan olan dinamik kodlar. Desen, hizmete ait kısa bir adres taşır; hizmet de insanları sayfanıza gönderir. Deneme bitince hizmet o adresi kapatabilir veya kendi sayfasını gösterebilir.',
            'Statik kod adresinizi doğrudan taşır. Arada hiçbir şey yoktur, bu yüzden kapatılabilecek bir şey de yoktur.',
          ],
        },
        {
          title: 'Elimdeki bir kodu nasıl kontrol ederim?',
          paragraphs: [
            'Tarayın ve açmadan önce adresi okuyun. Kendi sitenizse kod statiktir. Tanımadığınız bir adresse bir hizmetten geçiyordur.',
            'Okuyucumuz bunu sizin için yapar: bir fotoğraf veya ekran görüntüsü verin, hizmeti tanıyorsa adını söyler.',
          ],
          href: '/qr-code-reader',
        },
        {
          title: 'Statik bir kod başka neden çalışmayabilir?',
          paragraphs: ['Kod, gittiği şey kadar uzun ömürlüdür.'],
          list: [
            'Sayfa taşındı veya silindi: adresi koruyun veya eskisini yönlendirin.',
            'Alan adı yenilenmedi.',
            'Wi-Fi şifresi veya telefon numarası değişti.',
            'Baskı soldu, çizildi veya üzeri kapandı.',
          ],
        },
        {
          title: 'Basılı kodum çoktan durduysa ne yapmalıyım?',
          paragraphs: [
            'Hesap hâlâ varsa giriş yapın ve kodun nereye gittiğini not edin. Ardından aynı adres için statik bir kod oluşturun ve basılı kopyaları değiştirin veya üzerlerine çıkartma yapıştırın. Basılmış bir desen değiştirilemez.',
          ],
          href: '/guides/qr-code-not-working',
        },
      ],
      cta: { type: 'url', label: 'Süresi dolmayan bir kod oluştur' },
    },
    'track-qr-code-scans': {
      title: 'QR kod taramalarını ücretsiz izleme',
      description:
        'QR kodun getirdiği ziyaretleri UTM etiketleri ve kendi analizlerinizle sayın: abonelik yok, yönlendirme yok, kodun süresi dolmaz.',
      h1: 'QR kod taramaları ücretsiz nasıl izlenir?',
      intro:
        'Kodu oluşturmadan önce bağlantıya UTM etiketleri ekleyin. Her tarama, arada bir izleme hizmeti olmadan kendi analizlerinizde o afişten, el ilanından veya masadan gelen bir ziyaret olarak görünür.',
      sections: [
        {
          title: 'UTM etiketleri nedir?',
          paragraphs: [
            'Google Analytics, Matomo veya Plausible gibi araçların okuduğu, bağlantının sonundaki kısa etiketlerdir. Açılan sayfayı değiştirmezler.',
          ],
          list: [
            'utm_source: kodun bulunduğu yer, örneğin “afis”.',
            'utm_medium: kanal türü. Her yerde “qr” kullanın.',
            'utm_campaign: amacı, örneğin “yaz-menusu”.',
          ],
        },
        {
          title: 'Koduma nasıl eklerim?',
          paragraphs: [
            'Oluşturucuya bağlantınızı yazın, “Taramaları kendi analizlerinizde izleyin” bölümünü açın ve kodun nerede olacağını seçin. Etiketler sizin için eklenir. Kodu indirin ve sayfanın açıldığını görmek için bir kez tarayın.',
            'Birden fazla yer için her yere bir kod oluşturun ve yalnızca kaynağı değiştirin: hangisinin daha iyi çalıştığını görürsünüz.',
          ],
          href: '/url',
        },
        {
          title: 'Sonucu nerede görürüm?',
          paragraphs: [
            'Google Analytics’te Raporlar, Edinme, Trafik edinme bölümünü açın ve “Oturum kaynağı/ortamı”na bakın. Kodunuz örneğin “afis / qr” olarak görünür. Görünmesi bir gün sürebilir.',
          ],
        },
        {
          title: 'Sınırları nelerdir?',
          paragraphs: [
            'Taramaları değil, ziyaretleri sayarsınız: sayfa yüklenmeden kapatan, analizleri engelleyen veya çerezleri reddeden biri sayılmaz. Yalnızca analiz aracınızın kurulu olduğu sayfalarda çalışır; sosyal medya profili veya Wi-Fi kodunda çalışmaz.',
            'Etiketler bağlantıyı uzatır ve kodu yoğunlaştırır. Kısa tutun ve biraz daha büyük basın.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Etiketli bir kod oluştur' },
    },
    'pdf-qr-code': {
      title: 'PDF için QR kod nasıl yapılır?',
      description:
        'PDF’yi internete koyun, bağlantısını kopyalayın ve statik QR kod oluşturun. Google Drive, Dropbox veya GitHub ile yapılışı ve dosyayı güncelleme.',
      h1: 'Süresi dolmayan bir PDF QR kodu nasıl yapılır?',
      intro:
        'PDF bir QR kodun içine sığmaz; kod, ona giden bağlantıyı taşır. Dosyayı kontrolünüzdeki bir yere koyun, herkese açık bağlantısını kopyalayın ve o bağlantı için statik bir kod oluşturun.',
      sections: [
        {
          title: 'PDF’yi nereye koymalıyım?',
          paragraphs: [
            'En iyisi kendi sitenizdir: adres sizindir ve kimse elinizden alamaz. Siteniz yoksa bir bulut sürücüsü işi görür.',
          ],
          list: [
            'Google Drive: dosyayı “Bağlantıya sahip olan herkes” ile, görüntüleyen olarak paylaşın ve bağlantıyı kopyalayın.',
            'Dropbox: paylaşım bağlantısı oluşturun ve son kullanma tarihi olmadığını kontrol edin.',
            'GitHub: dosyayı GitHub Pages açık, herkese açık bir depoya ekleyin. Dosya 100 MB’tan küçük olmalıdır.',
          ],
        },
        {
          title: 'Kodu nasıl oluştururum?',
          paragraphs: [
            'Bağlantıyı oluşturucuya yapıştırın ve kodu indirin. Ardından bağlantıyı oturum açmadığınız gizli bir pencerede açın: hesap istiyorsa dosya henüz herkese açık değildir.',
          ],
          href: '/url',
        },
        {
          title: 'Baskıdan sonra PDF’yi güncelleyebilir miyim?',
          paragraphs: [
            'Evet, bağlantı aynı kalırsa. Bilgisayarda Google Drive’da “Sürümleri yönet” seçeneğini kullanıp yeni PDF’yi yükleyin: eski dosyayı silmeyin, çünkü yeni dosya yeni bağlantı alır. Kendi sitenizde dosyayı aynı adla değiştirin. Dropbox’ta dosyayı değiştirin ve bağlantıyı yeniden deneyin.',
          ],
        },
        {
          title: 'Bağlantıyı başka ne bozabilir?',
          paragraphs: [
            'Dosyayı silmek, paylaşımını kapatmak veya hesabı kaybetmek. Google, iki yıl kullanılmayan bir hesabı silebilir. Ayrıca PDF telefonda zor okunur: menü veya fiyat listesi için basit bir web sayfası çoğu zaman daha iyidir.',
          ],
          href: '/guides/restaurant-menu-qr-code',
        },
      ],
      cta: { type: 'url', label: 'PDF’im için kod oluştur' },
    },
    'swiss-qr-bill': {
      title: 'İsviçre QR faturası nasıl hazırlanır?',
      description:
        'İsviçre QR faturası için gerekenler: IBAN veya QR-IBAN, yapılandırılmış adres, referans, perforeli kâğıt. Ödeme bölümünü ücretsiz hazırlayın.',
      h1: 'İsviçre QR faturası nasıl hazırlanır?',
      intro:
        'İsviçre veya Lihtenştayn IBAN’ı, tam adresiniz ve isterseniz tutar ile referans gerekir. Oluşturucu, makbuzu ve ödeme bölümünü faturanızın altına konmaya hazır şekilde düzenler.',
      sections: [
        {
          title: 'Hangi bilgiler gerekli?',
          paragraphs: [
            'Adres yapılandırılmış olmalıdır: sokak, kapı numarası, posta kodu, şehir ve ülke ayrı alanlarda. Bankalar artık eski adres satırlarını kabul etmiyor.',
          ],
          list: [
            'IBAN’ınız (CH veya LI), adınız ve adresiniz.',
            'Para birimi: İsviçre frangı veya euro.',
            'Tutar veya ödeyen karar verecekse boş.',
            'Ödeyenin adresi, isteğe bağlı.',
          ],
        },
        {
          title: 'Hangi referansı kullanmalıyım?',
          paragraphs: [
            'QR-IBAN ile 27 haneli QR referansı vermeniz gerekir. Normal IBAN ile RF ile başlayan bir alacaklı referansı kullanabilir veya hiç kullanmayıp fatura numarası gibi bir mesaj yazabilirsiniz. Muhasebe yazılımı ödemeyi referansla eşleştirir.',
          ],
        },
        {
          title: 'Faturama nasıl yerleştiririm?',
          paragraphs: [
            'Makbuz ve ödeme bölümü, A4 sayfanın tüm genişliğini ve alttaki 105 mm’yi kaplar. Faturayı postayla gönderiyorsanız bu bölüm koparılabilmesi için perforeli kâğıtta olmalıdır. PDF gönderiyorsanız perfore gerekmez. %100 ölçekte yazdırın, asla “sayfaya sığdır” kullanmayın.',
          ],
        },
        {
          title: 'Göndermeden önce nasıl kontrol ederim?',
          paragraphs: [
            'Kendi bankacılık uygulamanızı açın ve faturayı, onaylamadan, ödüyormuş gibi tarayın. Ad, IBAN, tutar ve referansın hepsi doğru olmalıdır.',
          ],
        },
      ],
      cta: { type: 'swiss-qr-bill', label: 'İsviçre QR faturası hazırla' },
    },
    'gs1-digital-link': {
      title: 'GS1 Digital Link: ürünlerde QR kod',
      description:
        'GS1 Digital Link, ürün numarasını bir web adresine koyar: kasa ve müşteri için tek QR kod. Nasıl çalışır ve neye ihtiyacınız var?',
      h1: 'Ürünlerde QR kod: GS1 Digital Link nedir?',
      intro:
        'Ürünün numarasını içeren bir web adresidir. Aynı QR kod, müşterinin telefonunda bir sayfa açabilir ve destekleyen bir kasada ürünü barkod gibi tanıtabilir.',
      sections: [
        {
          title: 'Kod ne içerir?',
          paragraphs: [
            'https://id.gs1.org/01/09506000134352 gibi bir adres. “01”, barkodunuzun altındaki numara olan ve 14 haneyle yazılan GTIN’i bildirir. Partiyi, seri numarasını ve son kullanma tarihini ekleyebilirsiniz.',
          ],
        },
        {
          title: 'Barkodun yerini alır mı?',
          paragraphs: [
            'Henüz değil. Perakende sektörünün Sunrise 2027 adlı hedefi, kasaların 2027 sonuna kadar 2D kodları okuyabilmesidir. Kimse klasik barkodu kaldırmak zorunda değil ve birçok mağazanın hâlâ ona ihtiyacı var; şimdilik ikisini de basın.',
          ],
        },
        {
          title: 'Başlamak için ne gerekir?',
          paragraphs: [
            'Şirketinize ait, ülkenizdeki GS1 kuruluşunun verdiği bir GTIN. Ardından alan adını seçin: id.gs1.org veya bu adreslere yanıt verebiliyorsa kendi siteniz.',
            'Çok ürün için GTIN’leri bir CSV dosyasına koyun ve tüm kodları tek seferde oluşturun.',
          ],
          href: '/batch',
        },
        {
          title: 'Nasıl basmalıyım?',
          paragraphs: [
            'Açık üzerine koyu, beyaz kenar boşluğuyla, ambalajın düz bir yerine. Tarayıcı duraksamasın diye QR kodla barkod arasında biraz boşluk bırakın. Büyük bir baskıdan önce satıcılarınıza boyut ve konum kurallarını sorun.',
          ],
          href: '/guides/print-size',
        },
      ],
      cta: { type: 'gs1-digital-link', label: 'Ürün kodu oluştur' },
    },
    'qr-code-or-nfc-tag': {
      title: 'QR kod mu, NFC etiketi mi?',
      description:
        'QR kodlar ücretsizdir ve her telefonda çalışır. NFC etiketleri dokunuşla açılır ama satın alınır. Masa, tezgâh veya çıkartma için hangisi?',
      h1: 'QR kod mu, NFC etiketi mi: hangisini kullanmalıyım?',
      intro:
        'Her telefonun okuyabildiği ücretsiz bir şey istiyorsanız QR kod seçin. Masa veya tezgâh gibi insanların dokunabileceği kadar yakın olduğu yerlere NFC etiketi ekleyin. İkisi de aynı bağlantıyı açabilir.',
      sections: [
        {
          title: 'Aradaki fark nedir?',
          paragraphs: [
            'QR kod basılır ve kamerayla okunur. NFC etiketi, çıkartma veya kart içindeki küçük bir çiptir; telefon yaklaştırılarak okunur.',
          ],
          list: [
            'Fiyat: QR kod ücretsizdir; etiket her yer için küçük bir alımdır.',
            'Mesafe: QR kod odanın öbür ucundan, etiket birkaç santimetreden okunur.',
            'Telefonlar: her kamera QR kod okur; NFC modele bağlıdır.',
            'Değişiklik: etiket yeniden yazılabilir; basılı kod yazılamaz.',
          ],
        },
        {
          title: 'Hangi telefonlar NFC etiketi okur?',
          paragraphs: [
            'iPhone XS, XR ve sonraki modeller, ekran açıkken uygulama açmadan etiket okur. NFC açık ve telefon kilitsizken yeni Android telefonların çoğu da okur. Daha ucuz modellerde bazen NFC hiç yoktur; etiketin yanına her zaman bir QR kod basın.',
          ],
        },
        {
          title: 'Masa veya çıkartma için hangisi?',
          paragraphs: [
            'Restoran masasında ikisini de kullanın: kod herkes için, etiket hız için. Afişte, vitrinde veya ambalajda kimse dokunmayacağı için QR kod kullanın. Metal üzerinde sıradan etiketler çalışmaz: “on-metal” olanları isteyin.',
          ],
        },
        {
          title: 'Etikete nasıl yazarım?',
          paragraphs: [
            'Android telefonda Chrome ile kodunuzu burada oluşturun ve “NFC etiketine yaz”a dokunun. iPhone’da bir NFC uygulaması kullanıp aynı bağlantıyı yazın. Etiket herkese açık bir yerde kalacaksa kilitleyin, yoksa telefonu olan herkes içeriğini değiştirebilir.',
          ],
          href: '/url',
        },
      ],
      cta: { type: 'url', label: 'QR kodu oluştur' },
    },
  },
};
