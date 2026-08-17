/**
 * THREEBROTHERS BAYAN KUAFÖRÜ — MULTILINGUAL TRANSLATIONS
 * 
 * Centralized translation dictionary for TR, EN, DE, RU.
 * Strict Content & Trust Rule:
 * 1. Verified business information only.
 * 2. 10 Real Google Customer Reviews with exact verbatim quotes and author names.
 * 3. Verified signature services: Bej Blonde, BrushLight, Ombre, Saç Kaynağı, Keratin.
 * 4. Strictly verified SSS / FAQ section (concise, factual, no marketing superlatives).
 * 5. Official brand slogan: "Sen hayal et, biz gerçekleştirelim. Bakımlı saç, özgüvenli kadın demektir."
 * 6. Physical location: Manavgat (Demokrasi Bulvarı).
 */

export const SUPPORTED_LANGUAGES = [
  { code: 'TR', label: 'Türkçe', flag: '🇹🇷' },
  { code: 'EN', label: 'English', flag: '🇬🇧' },
  { code: 'DE', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'RU', label: 'Русский', flag: '🇷🇺' }
];

export const translations = {
  TR: {
    brandName: "ThreeBrothers",
    brandSubtitle: "Bayan Kuaförü · Manavgat",
    slogan: "Sen hayal et, biz gerçekleştirelim. Bakımlı saç, özgüvenli kadın demektir.",
    subSlogan: "Saçta en güzel dönüşüm, sağlığı koruyarak yapılan dönüşümdür.",
    nav: {
      hero: "Ana Sayfa",
      portfolio: "Çalışmalar",
      services: "Hizmetler",
      reviews: "Yorumlar",
      about: "Hakkımızda",
      faq: "SSS",
      appointment: "Randevu",
      location: "İletişim & Konum"
    },
    actions: {
      bookAppointment: "Randevu Al",
      viewWork: "Çalışmaları Gör",
      callUs: "Hemen Ara",
      getDirections: "Yol Tarifi Al",
      contactWhatsApp: "WhatsApp'tan Ulaş",
      openInNewTab: "Haritada Görüntüle",
      backToTop: "Yukarı Çık"
    },
    hero: {
      eyebrow: "MANAVGAT · ANTALYA",
      titleLine1: "Saçınızın Doğal Zarafetini",
      titleAccent: "Özenli Ustalıkla",
      titleLine2: "Buluşturuyoruz.",
      subtitle: "ThreeBrothers Bayan Kuaförü; Manavgat Demokrasi Bulvarı'nda imza Bej Blonde, modern renklendirme, saç kaynağı ve saç bakımında kişiye özel hizmet sunar.",
      ratingText: "5.0 · 118 Google Değerlendirmesi",
      reviewsBtn: "MÜŞTERİ YORUMLARI (5.0 ★)",
      appointmentBtn: "Randevu Oluştur",
      floatingBadgeTitle: "Bayan Kuaförü",
      floatingBadgeSubtitle: "Demokrasi Bulvarı · Manavgat",
      floatingTrustTag: "5.0 · 118 Google Değerlendirmesi",
      scrollCue: "Keşfet"
    },
    portfolio: {
      badge: "01 / ÇALIŞMALARIMIZ",
      title: "Saçta Detay, Renkte Karakter.",
      description: "Her saç tipinin yapısına ve isteklerinize uygun Bej Blonde, ışıltı, kesim ve bakım uygulamalarımız.",
      emptyCategory: "Bu kategoride henüz çalışma fotoğrafı bulunmuyor.",
      categories: {
        all: "Tümü",
        blonde: "Bej & Sarı Saç",
        ombre: "Ombre & Sombre",
        highlights: "Işıltı & BrushLight",
        cut: "Kesim & Kaynak",
        care: "Bakım & Keratin"
      },
      featuredBadge: "İmza Çalışma",
      zoomPrompt: "Büyüt",
      prevWork: "Önceki Çalışma",
      nextWork: "Sonraki Çalışma",
      inquireWork: "Bu Modeli Danış & Randevu Al",
      ctaBadge: "KİŞİSEL STİL DANIŞMANLIĞI",
      ctaTitle: "İstediğiniz Saç Modelini Birlikte Belirleyelim",
      ctaSubtitle: "Mevcut saç durumunuz, Bej Blonde renklendirme veya saç kaynağı hakkında WhatsApp üzerinden bilgi alabilirsiniz.",
      ctaButton: "Bilgi & Randevu Al",
      items: {
        work01: {
          title: "Bej Blonde & Doğal Işıltılı Renklendirme",
          description: "Yıpratmayan açma tekniği ile soğuk alt tonlu, parlak ve homojen bej sarı saç uygulaması.",
          categoryLabel: "Bej Blonde & Renklendirme"
        },
        work02: {
          title: "Karamel & Bal Tonlarında Ombre",
          description: "Doğal geçişli ve ışıltılı modern ombre çalışması.",
          categoryLabel: "Ombre & Sombre"
        },
        work03: {
          title: "Bej Kumral Işıltısı & BrushLight",
          description: "Saça derinlik ve hareket kazandıran yumuşak geçişli BrushLight uygulaması.",
          categoryLabel: "Işıltı & Balyaj"
        },
        work04: {
          title: "Modern Katlı Kesim & Hacimli Fön",
          description: "Yüz hatlarına uyumlu katlı saç kesimi ve formunu koruyan fön uygulaması.",
          categoryLabel: "Kesim & Şekillendirme"
        },
        work05: {
          title: "Yıpranmış Saç Kurtarma & Keratin Terapisi",
          description: "İşlem görmüş saçlar için derinlemesine onarım ve pürüzsüz parlaklık sağlayan keratin bakımı.",
          categoryLabel: "Bakım & Keratin"
        },
        work06: {
          title: "Doğal Saç Kaynağı & Hacim",
          description: "Kısa saçtan doğal uzun ve hacimli saça geçiş sağlayan konforlu saç kaynağı.",
          categoryLabel: "Özel Uygulama"
        }
      }
    },
    services: {
      badge: "02 / HİZMETLERİMİZ",
      title: "Size Uygun Bir Stil, Size Özel Bir Dokunuş.",
      description: "Saç sağlığını koruyarak en son renklendirme trendlerini uygulayan ayrıcalıklı salon hizmetlerimiz.",
      popularBadge: "Popüler",
      inquireBtn: "Bilgi & Randevu",
      askDetailBtn: "DETAY SOR / RANDEVU AL",
      swipeHint: "Tüm hizmetler için kaydırın →",
      menuTitle: "HİZMETLERİMİZ",
      menuItem1: "RENKLENDİRME & BALYAJ / OMBRE",
      menuItem2: "GELİN BAŞI & MAKYAJ HİZMETLERİ",
      menuItem3: "SAÇ KESİMİ, FÖN & DÜZLEŞTİRME",
      menuItem4: "KERATİN TEDAVİLERİ & SAÇ BAKIMI",
      menuItem5: "SAÇ KAYNAKLAMA, ÖRGÜ & RASTA",
      subList1: ["Bej Blonde & Sarı Saç Uzmanlığı", "Bej Kumral Işıltısı & BrushLight", "Doğal Geçişli Ombre & Sombre", "Saça Işıltı Atma & Balyaj", "Dip & Bütün Boya"],
      subList2: ["Gelin Başı & Nikah Saçı Tasarımı", "Nişan & Kına Saçı", "Porselen & Gece Makyajı", "Özel Gün Topuz Tasarımı"],
      subList3: ["Modern Katlı Kesim", "Yüz Hatlarına Uygun Tasarım", "Hacimli Fön & Kırık Fön", "Kalıcı Saç Düzleştirme", "Çocuk Saç Kesimi"],
      subList4: ["Yıpranmış Saç Kurtarma Terapisi", "Yoğun Keratin Botoks", "Saç Oluşumunu Destekleme Bakımı", "İpeksi Parlaklık Bakımı"],
      subList5: ["Doğal Mikro Saç Kaynağı", "Boncuk Kaynak", "Görünmez Hacim Kaynağı", "Özel Örgü & Rasta Tasarımları"],
      menuSubtext: "Saça ışıltı atma, Kıvırcık saç & Perma, Topuz tasarımı, Saç oluşumunu destekleme, Çocuk saç kesimi, Ağda ve çok daha fazlası...",
      inquireSub: "WhatsApp ile Detay Sor",
      footerTitle: "Hangi uygulamanın saçınıza uygun olduğunu öğrenmek ister misiniz?",
      footerSubtitle: "WhatsApp üzerinden stilistlerimize danışabilir ve uygun gün için randevu talebinde bulunabilirsiniz.",
      footerBtn: "WhatsApp ile Danışın & Randevu Alın",
      items: {
        'bej-blonde': {
          title: "Bej Blonde & Sarı Saç Uzmanlığı",
          shortDescription: "İmza Bej Blonde tonları, doğal sarılar ve saç sağlığını koruyan özenli açma teknikleri.",
          category: "Renklendirme"
        },
        'bej-kumral-brushlight': {
          title: "Bej Kumral Işıltısı & BrushLight",
          shortDescription: "Güneşte açılmış efektli doğal ışıltı ve yumuşak geçişli BrushLight renklendirme.",
          category: "Renklendirme"
        },
        'ombre-sombre': {
          title: "Ombre & Sombre",
          shortDescription: "Doğal dip geçişli, güneşte açılmış efektli modern ve yumuşak renk tonlamaları.",
          category: "Renklendirme"
        },
        'hair-repair-keratin': {
          title: "Yıpranmış Saç Kurtarma & Keratin Terapisi",
          shortDescription: "İşlem görmüş veya yıpranmış saçlar için derinlemesine besleyici keratin ve onarım bakımı.",
          category: "Bakım & Terapi"
        },
        'hair-extensions': {
          title: "Doğal Saç Kaynağı (Mikro & Boncuk)",
          shortDescription: "Kısa saçtan doğal uzun ve hacimli saça geçiş sağlayan hafif ve konforlu saç kaynağı.",
          category: "Özel Uygulama"
        },
        'bridal-styling': {
          title: "Gelin Başı & Nikah Saçı Tasarımı",
          shortDescription: "Düğün, nişan ve nikah gününüz için yüz hatlarınıza ve konseptinize uyumlu kalıcı saç tasarımı.",
          category: "Özel Tasarım"
        },
        'haircut-blowdry': {
          title: "Modern Katlı Kesim & Hacimli Fön",
          shortDescription: "Yüz hatlarınıza, saç yoğunluğunuza ve günlük kullanımınıza uygun modern kesim ve fön.",
          category: "Kesim & Şekillendirme"
        }
      }
    },
    reviews: {
      badge: "03 / MÜŞTERİ DEĞERLENDİRMELERİ",
      title: "Gerçek Deneyimler, Doğrulanmış Müşteri Yorumları",
      description: "Manavgat Demokrasi Bulvarı salonumuzda misafirlerimizin paylaştığı gerçek Google yorumları.",
      scoreLabel: "5.0",
      countLabel: "118 Google Değerlendirmesi",
      scoreSummary: "Manavgat Demokrasi Bulvarı'ndaki salonumuz, 118 müşteri değerlendirmesiyle 5.0 Google puanına sahiptir.",
      googleCta: "GOOGLE'DA TÜM 118 YORUMU İNCELE ↗",
      writeReviewBtn: "Siz de Yorum Yazın ↗",
      googleWidgetSubtitle: "Berber ve Kuaför Kategorisinde En Yüksek Puanlı Google İşletmesi (5.0 ★)",
      prevReview: "Önceki Yorum",
      nextReview: "Sonraki Yorum",
      swipeHint: "Diğer yorumlar için kaydırın →",
      showMore: "Daha Fazla Yorum Göster",
      showLess: "Daha Az Göster",
      readMore: "Devamını Oku",
      readLess: "Daha Az Göster",
      googleSource: "Google Yorumu",
      verifiedBadge: "Doğrulanmış Ziyaretçi Deneyimi",
      items: {
        'rev-01': {
          text: `Bugüne kadar gittiğim en iyi kuaför deneyimlerinden birini yaşadım. Salonun atmosferi çok sıcak ve samimi, tüm ekip son derece güler yüzlü, ilgili ve profesyonel. Daha kapıdan girer girmez kendinizi değerli hissediyorsunuz.💗😇🌸😍

Özellikle 👏Bilge Hanım’a💗 ayrı bir teşekkür etmek istiyorum. İşini büyük bir özen ve titizlikle yapan, hem çok yetenekli hem de müşterisini gerçekten dinleyen harika bir uzman. ❤️Sonuç tam hayal ettiğim gibi oldu, hatta beklentimin bile üzerine çıktı. Kaliteli hizmet, güler yüz ve profesyonellik arayan herkese gönül rahatlığıyla tavsiye ederim. Emeği geçen tüm ekibe tekrar teşekkür ederim, kesinlikle tekrar geleceğim.😍😍😍👌🏻🧿🌸🌸`
        },
        'rev-02': { text: 'Saçlarım yanlış kuaför seçimi ile sap sarı ve aşırı yıpranmıştı saçlarımı o halden toparlayıp eskisi gibi sağlıklı ve parlak hale getirdiler bu yüzden aşırı memnunum saç kesimleride mükemmel Emre Bey ve Bilge hanımın ilgisine bayılıyorum ❤️❤️❤️' },
        'rev-03': { text: 'Yaklaşık 3 yıldır aynı kuaföre gidiyorum yaptırdığın ombrelerin hepsi çok güzel oldu. Saç kesimleri de çok iyi kesimden sonra uzamayan saçım burada kestirdikten sonra uzamaya başladı.' },
        'rev-04': { text: 'Randevusuz gittim, ona rağmen kırmayıp aldılar. Yüz şeklime yakışan bir saç kesimi yaptılar. Profesyonel bir ekip olduğunu düşünüyorum. Tekrardan teşekkürler🌸' },
        'rev-05': { text: 'Manavgat’ta tanıdığım en iyi bayan kuaförlerinden biri. Hem profesyonel hem de çok güler yüzlü. Ortam çok temiz ve sıcak. Saçım için verdiği öneriler de çok doğruydu. Bundan sonra kesinlikle tek adresim. Tavsiye ederim' },
        'rev-06': { text: 'Manavgat’ta saçınızı emanet edebileceğiniz tek yer. Süreç boyunca tüm ekip ilgili ve güler yüzlüydü. Sonuç istediğimden güzel oldu. Emekleri için teşekkür ederim.' },
        'rev-07': { text: 'Bayıldımmm!! herkes çok ilgili ve güler yüzlüydü ne istediğinize önem veriyorlar hatta istediğinizden daha güzel sonuçlar alıyorsunuz. Saçım olaayyy💅🏻 tadını çıkarıyorum teşekkürler' },
        'rev-08': { text: '3 yıldır geldiğim tek adres. Özellikle saç kesimi konusunda beni daha iyi anlayan başka bir yer olmamıştı. İlk defa saçlarıma ışıltı uygulaması yaptırdım çok memnunum tavsiye ederim' },
        'rev-09': { text: 'Nikah saçım için anlaştım ve bayıldım saçıma. Üstelik hazırlanırken ki ilgileri.. gerçekten harikaydı. Emre bey ve Bilge hanıma çok teşekkür ederim. İlgileri için. Saçım da tam istediğim gibiydi' },
        'rev-10': { text: 'Bugün saçlarıma kaynak yaptırdım ve sonuç tam hayal ettiğim gibi oldu hem çok doğal duruyor hem de inanılmaz rahat kullanımlı. Çok memnun kaldım, gönül rahatlığıyla tavsiye ederim 💛' }
      }
    },
    about: {
      badge: "04 / SALON DENEYİMİ & HAKKIMIZDA",
      title: "Sen Hayal Et, Biz Gerçekleştirelim",
      lead: "ThreeBrothers Bayan Kuaförü, 'Bakımlı saç, özgüvenli kadın demektir' anlayışıyla Manavgat Demokrasi Bulvarı'ndaki salonunda kişisel tarzınızı ve saç sağlığınızı ön planda tutar.",
      body: "'Saçta en güzel dönüşüm, sağlığı koruyarak yapılan dönüşümdür' ilkesiyle Bej Blonde renklendirmeden saç kurtarma ve kaynağa kadar her aşamada Emre Bey, Bilge Hanım ve uzman ekibimizle yanınızdayız.",
      quickLocationTitle: "NEREDEYİZ?",
      quickLocationLine1: "Bahçelievler Mah. Demokrasi Blv. No:8",
      quickLocationLine2: "07600, Manavgat / Antalya",
      quickLocationBtn: "Detaylı İletişim ve Harita",
      quickHoursTitle: "ÇALIŞMA SAATLERİ",
      quickHoursLine: "Salı – Pazar: 08:30 – 20:30",
      quickHoursClosed: "Pazartesi Kapalı",
      quickCallBtn: "Hemen Ara",
      pillar1: {
        title: "Kişiye Özel Stil & Bej Blonde Danışmanlığı",
        desc: "İstekleriniz, saç yapınız ve ten renginiz analiz edilerek size en yakışan doğal tonlar planlanır."
      },
      pillar2: {
        title: "Saç Sağlığını Koruyan Dönüşüm",
        desc: "Açma, renklendirme ve kaynak süreçlerinde saç tellerinin sağlığı ve elastikiyeti korunur."
      },
      pillar3: {
        title: "Çocuk Dostu & İkramlı Salon Ortamı",
        desc: "Demokrasi Bulvarı'ndaki salonumuzda içecek ikramı ve çocuk dostu ortam eşliğinde hizmet sunulur."
      },
      locationBadge: "Demokrasi Bulvarı · Manavgat"
    },
    faq: {
      badge: "05 / SIKÇA SORULAN SORULAR",
      title: "Merak Edilenler & Salon Bilgileri",
      description: "ThreeBrothers Bayan Kuaförü hakkında en çok sorulan sorular ve doğrulanmış salon detayları.",
      supportTitle: "Başka bir sorunuz mu var?",
      supportSubtitle: "WhatsApp üzerinden bizimle iletişime geçebilirsiniz.",
      supportBtn: "WhatsApp'tan Danışın",
      items: [
        {
          q: "Randevu almam gerekiyor mu?",
          a: "Evet, önceden randevu alınması önerilir."
        },
        {
          q: "Kredi kartı ve banka kartı geçerli mi?",
          a: "Evet, kredi kartı ve banka kartı geçerlidir."
        },
        {
          q: "Çocukla gelebilir miyim?",
          a: "Evet, salonumuz çocuk dostudur."
        },
        {
          q: "İçecek ikramınız bulunuyor mu?",
          a: "Evet, içecek ikramı bulunmaktadır."
        },
        {
          q: "Öne çıkan renklendirme ve saç uygulamalarınız nelerdir?",
          a: "Bej Blonde, Bej Kumral Işıltısı, BrushLight, Ombre, yıpranmış saç kurtarma ve saç kaynağı öne çıkan uygulamalarımızdır."
        },
        {
          q: "Çalışma günleriniz ve saatleriniz nedir?",
          a: "Pazartesi günleri kapalıyız. Salı – Pazar günleri 08:30 – 20:30 saatleri arasında hizmet vermekteyiz."
        }
      ]
    },
    trust: {
      badge: "Google Business",
      scoreText: "118 Google Değerlendirmesi",
      summary: "Manavgat Demokrasi Bulvarı'ndaki salonumuzda her misafirimize özenle hizmet sunuyoruz.",
      mapsLink: "Google Haritalar'da İncele",
      pillar1: {
        title: "Kişiye Özel İlgi ve Zaman",
        desc: "Her misafirin isteklerine ve saç yapısına özel ayrılan birebir ilgi."
      },
      pillar2: {
        title: "Özenli Uygulama Teknikleri",
        desc: "Sarı saç, açma ve renklendirme işlemlerinde saçın yapısını koruyan özenli uygulamalar."
      },
      pillar3: {
        title: "Manavgat Merkez Konum",
        desc: "Demokrasi Bulvarı üzerinde, kolay ulaşılabilir ferah salon."
      }
    },
    appointment: {
      badge: "06 / RANDEVU & TALEP",
      title: "Yeni Görünümünüz İçin İlk Adımı Atın.",
      description: "İstediğiniz hizmeti ve size uygun zamanı belirleyerek randevu talebinizi iletin. Salonumuz en kısa sürede sizinle iletişime geçerek randevunuzu onaylayacaktır.",
      hoursLabel: "Çalışma Saatleri",
      hoursSummary: "Salı – Pazar: 08:30–20:30 | Pazartesi: Kapalı",
      whatsappLabel: "WhatsApp ile Hızlı İletişim",
      whatsappDesc: "Talebiniz doğrudan WhatsApp mesajına dönüştürülerek bize iletilir.",
      phoneLabel: "Doğrudan Telefon Hatları",
      primaryPhoneLabel: "Ana İletişim & WhatsApp Hattı",
      secondaryPhoneLabel: "Alternatif İletişim Hattı",
      formTitle: "Randevu Talep Formu",
      formSubtitle: "Bilgilerinizi doldurarak WhatsApp üzerinden anında talep oluşturun:",
      handoffSuccess: "Randevu talebiniz hazırlandı! Açılan WhatsApp ekranında mesajınızı göndererek salonumuzla iletişime geçebilirsiniz.",
      labels: {
        name: "Adınız ve Soyadınız",
        phone: "Telefon Numaranız",
        service: "İstenen Hizmet",
        date: "Tercih Edilen Tarih",
        time: "Tercih Edilen Saat",
        note: "Not / Saçınız Hakkında Bilgi",
        optional: "(İsteğe Bağlı)",
        otherService: "Diğer / Özel Danışmanlık"
      },
      placeholders: {
        name: "Örn: Ayşe Yılmaz",
        phone: "Örn: 0552 685 69 07",
        note: "Mevcut saç renginiz, Bej Blonde, saç kaynağı veya sorularınız..."
      },
      helperNote: "Bu form bir randevu talebidir. Uygunluk, salonumuz tarafından WhatsApp veya telefon yoluyla teyit edilerek onaylanır.",
      submitBtn: "WhatsApp ile Randevu Talebini İlet",
      validation: {
        nameRequired: "Lütfen adınızı ve soyadınızı girin.",
        nameMin: "Ad soyad en az 2 karakter olmalıdır.",
        phoneRequired: "Lütfen telefon numaranızı girin.",
        phoneInvalid: "Lütfen geçerli bir telefon numarası girin.",
        serviceRequired: "Lütfen bir hizmet seçin.",
        dateRequired: "Lütfen tercih ettiğiniz tarihi seçin.",
        datePast: "Geçmiş bir tarih seçilemez."
      },
      whatsappMsg: (data) => `Merhaba ThreeBrothers Bayan Kuaförü, randevu talebi oluşturmak istiyorum:

• Ad Soyad: ${data.name}
• Telefon: ${data.phone}
• Hizmet: ${data.service}
• Tercih Edilen Tarih: ${data.date}
• Tercih Edilen Saat: ${data.time}
${data.note ? `• Not: ${data.note}` : ''}`
    },
    location: {
      badge: "07 / KONUM & ULAŞIM",
      title: "Manavgat Demokrasi Bulvarı'nda Kolay Ulaşılabilir Adres",
      description: "Demokrasi Bulvarı No:8 üzerindeki salonumuz, Manavgat merkezde ferah ve merkezi bir konumdadır.",
      addressLabel: "Salon Adresi",
      regionTag: "Demokrasi Bulvarı · Manavgat / Antalya",
      scheduleLabel: "Çalışma Saatleri",
      phoneLabel: "Telefon & Randevu Hatları",
      primaryPhone: "Ana Hat: +90 552 685 69 07",
      secondaryPhone: "Alternatif: +90 536 915 25 66",
      directionsBtn: "Google Haritalar ile Yol Tarifi Al",
      mapStreet: "Bahçelievler Mah. Demokrasi Blv. No:8 D:0 (Z1), Manavgat",
      mapHint: "Manavgat merkezde, Demokrasi Bulvarı üzerinde kolay ulaşılabilir konumda",
      openMapBtn: "HARİTAYI YENİ SEKMEDE AÇ",
      amenitiesTitle: "Salon Olanakları & Ödeme",
      days: {
        monday: "Pazartesi",
        tuesday: "Salı",
        wednesday: "Çarşamba",
        thursday: "Perşembe",
        friday: "Cuma",
        saturday: "Cumartesi",
        sunday: "Pazar",
        closed: "Kapalı"
      }
    },
    finalCta: {
      badge: "THREEBROTHERS BAYAN KUAFÖRÜ · MANAVGAT",
      titleLine1: "Sen Hayal Et,",
      titleAccent: "Biz Gerçekleştirelim.",
      titleLine2: "",
      subtitle: "Bakımlı saç, özgüvenli kadın demektir. Bej Blonde renklendirme, saç kaynağı veya saç bakımı için hemen randevu talebi oluşturun.",
      primaryBtn: "Randevu Al (WhatsApp)",
      secondaryBtn: "Hemen Ara"
    },
    footer: {
      tagline: "Sen hayal et, biz gerçekleştirelim. Bakımlı saç, özgüvenli kadın demektir.",
      desc: "Manavgat Demokrasi Bulvarı'nda Bej Blonde renklendirme, saç kaynağı, kesim ve saç bakım hizmetleri.",
      quickLinks: "Hızlı Bağlantılar",
      contactHeading: "İletişim & Saatler",
      languageHeading: "Dil Seçimi",
      socialHeading: "Bizi Takip Edin",
      hoursSummary: "Salı – Pazar: 08:30–20:30 | Pazartesi: Kapalı",
      ratingBadge: "118 Google Değerlendirmesi",
      copyright: "ThreeBrothers Bayan Kuaförü. Tüm hakları saklıdır. Manavgat / Antalya",
      backToTop: "Yukarı Çık"
    },
    mobileSticky: {
      call: "Ara",
      appointment: "Randevu Al"
    }
  },

  EN: {
    brandName: "ThreeBrothers",
    brandSubtitle: "Women's Hair Salon · Manavgat",
    slogan: "You dream it, we make it real. Well-cared hair means a confident woman.",
    subSlogan: "The most beautiful transformation is one that preserves hair health.",
    nav: {
      hero: "Home",
      portfolio: "Portfolio",
      services: "Services",
      reviews: "Reviews",
      about: "About Us",
      faq: "FAQ",
      appointment: "Appointment",
      location: "Contact & Location"
    },
    actions: {
      bookAppointment: "Book Appointment",
      viewWork: "View Our Work",
      callUs: "Call Now",
      getDirections: "Get Directions",
      contactWhatsApp: "Contact via WhatsApp",
      openInNewTab: "View on Google Maps",
      backToTop: "Back to Top"
    },
    hero: {
      eyebrow: "MANAVGAT · ANTALYA",
      titleLine1: "Bringing Together Natural Grace with",
      titleAccent: "Attentive Craftsmanship",
      titleLine2: "for Your Hair.",
      subtitle: "ThreeBrothers Hair Salon on Demokrasi Boulevard in Manavgat offers signature Beige Blonde, modern coloring, hair extensions, and restorative care.",
      ratingText: "5.0 · 118 Google Reviews",
      reviewsBtn: "CUSTOMER REVIEWS (5.0 ★)",
      appointmentBtn: "Book Appointment",
      floatingBadgeTitle: "Women's Hair Salon",
      floatingBadgeSubtitle: "Demokrasi Boulevard · Manavgat",
      floatingTrustTag: "5.0 · 118 Google Reviews",
      scrollCue: "Explore"
    },
    portfolio: {
      badge: "01 / OUR PORTFOLIO",
      title: "Detail in Hair, Character in Color.",
      description: "Our Beige Blonde, dimensional balayage, hair extensions, and care treatments tailored to your style.",
      emptyCategory: "There are currently no portfolio photos in this category.",
      categories: {
        all: "All",
        blonde: "Beige & Blonde",
        ombre: "Ombre & Sombre",
        highlights: "Highlights & BrushLight",
        cut: "Haircut & Extensions",
        care: "Care & Keratin"
      },
      featuredBadge: "Signature Work",
      zoomPrompt: "Zoom",
      prevWork: "Previous Work",
      nextWork: "Next Work",
      inquireWork: "Inquire This Style & Book",
      ctaBadge: "PERSONAL STYLE CONSULTATION",
      ctaTitle: "Let's Choose Your Ideal Hair Style Together",
      ctaSubtitle: "Consult with us via WhatsApp to find the ideal Beige Blonde tone or extension option for your hair.",
      ctaButton: "Consult & Book",
      items: {
        work01: {
          title: "Beige Blonde & Radiant Coloring",
          description: "Cool-toned, radiant, and seamless beige blonde application preserving hair health.",
          categoryLabel: "Beige Blonde & Coloring"
        },
        work02: {
          title: "Caramel & Honey Toned Ombre",
          description: "Natural-looking seamless color transitions on natural hair base.",
          categoryLabel: "Ombre & Sombre"
        },
        work03: {
          title: "Beige Brown Glow & BrushLight",
          description: "BrushLight technique adding depth, glow, and natural movement to hair.",
          categoryLabel: "Highlights & Balayage"
        },
        work04: {
          title: "Modern Layered Haircut & Blow-Dry",
          description: "Face-flattering layered haircut paired with voluminous blow-dry styling.",
          categoryLabel: "Haircut & Styling"
        },
        work05: {
          title: "Damaged Hair Recovery & Keratin Therapy",
          description: "Deep restorative keratin therapy repairing damaged strands from within.",
          categoryLabel: "Care & Keratin"
        },
        work06: {
          title: "Natural Hair Extensions & Volume",
          description: "Comfortable and natural hair extensions transitioning from short to long hair.",
          categoryLabel: "Special Application"
        }
      }
    },
    services: {
      badge: "02 / OUR SERVICES",
      title: "A Style That Fits You, A Personalized Touch.",
      description: "Distinguished salon services applying the latest coloring trends while preserving natural hair health.",
      popularBadge: "Popular",
      inquireBtn: "Info & Book",
      askDetailBtn: "ASK DETAILS / BOOK APPOINTMENT",
      swipeHint: "Swipe to explore services →",
      menuTitle: "OUR SERVICES",
      menuItem1: "COLORING & BALAYAGE / OMBRE",
      menuItem2: "BRIDAL STYLING & MAKEUP SERVICES",
      menuItem3: "HAIRCUT, BLOW-DRY & SMOOTHING",
      menuItem4: "KERATIN TREATMENTS & HAIR CARE",
      menuItem5: "HAIR EXTENSIONS, BRAIDS & DREADS",
      subList1: ["Beige Blonde & Blonde Hair Expertise", "Beige Brown Glow & BrushLight", "Natural Gradient Ombre & Sombre", "Hair Highlights & Balayage", "Root & Full Color"],
      subList2: ["Bridal & Wedding Hair Design", "Engagement & Event Styling", "Porcelain & Evening Makeup", "Special Occasion Updos"],
      subList3: ["Modern Layered Haircuts", "Face-Flattering Custom Styling", "Voluminous Blowout", "Permanent Hair Smoothing", "Kids Haircuts"],
      subList4: ["Damaged Hair Recovery Therapy", "Intense Keratin Botox", "Hair Growth & Density Care", "Silky Radiance Care"],
      subList5: ["Natural Micro Hair Extensions", "Bead Extensions", "Invisible Volume Extensions", "Custom Braids & Dreadlock Styling"],
      menuSubtext: "Hair highlights, Curly hair & Perm, Updo designs, Hair growth support, Children haircut, Waxing and much more...",
      inquireSub: "Inquire on WhatsApp",
      footerTitle: "Wondering which treatment is ideal for your hair?",
      footerSubtitle: "Consult our stylists via WhatsApp and request an appointment for your preferred date.",
      footerBtn: "Consult on WhatsApp & Book",
      items: {
        'bej-blonde': {
          title: "Beige Blonde & Blonde Hair Expertise",
          shortDescription: "Signature Beige Blonde shades, natural blondes, and hair-protecting lifting methods.",
          category: "Coloring"
        },
        'bej-kumral-brushlight': {
          title: "Beige Brown Glow & BrushLight",
          shortDescription: "Sun-kissed natural glow and seamless BrushLight coloring.",
          category: "Coloring"
        },
        'ombre-sombre': {
          title: "Ombre & Sombre",
          shortDescription: "Smooth, modern color transitions with natural-looking tones.",
          category: "Coloring"
        },
        'hair-repair-keratin': {
          title: "Damaged Hair Recovery & Keratin Therapy",
          shortDescription: "Deeply nourishing keratin treatments and radiance therapy for damaged hair.",
          category: "Care & Therapy"
        },
        'hair-extensions': {
          title: "Natural Hair Extensions (Micro & Bead)",
          shortDescription: "Lightweight and comfortable hair extensions for natural length and volume.",
          category: "Special Application"
        },
        'bridal-styling': {
          title: "Bridal & Special Occasion Styling",
          shortDescription: "Hair styling for weddings, engagements, and special events.",
          category: "Special Occasion"
        },
        'haircut-blowdry': {
          title: "Modern Layered Haircut & Voluminous Blowout",
          shortDescription: "Haircut designs tailored to your facial contours paired with long-lasting blowouts.",
          category: "Haircut & Styling"
        }
      }
    },
    reviews: {
      badge: "03 / CUSTOMER REVIEWS",
      title: "Real Experiences, Verified Customer Reviews",
      description: "Authentic Google customer reviews shared by our guests at our salon in Manavgat.",
      scoreLabel: "5.0",
      countLabel: "118 Google Reviews",
      scoreSummary: "Our salon on Demokrasi Boulevard holds a 5.0 Google rating based on 118 customer reviews.",
      googleCta: "VIEW ALL 118 REVIEWS ON GOOGLE ↗",
      writeReviewBtn: "Write a Google Review ↗",
      googleWidgetSubtitle: "Top Rated Hair Salon on Google in Manavgat (5.0 ★)",
      prevReview: "Previous Review",
      nextReview: "Next Review",
      swipeHint: "Swipe to view more reviews →",
      showMore: "Show More Reviews",
      showLess: "Show Less",
      readMore: "Read More",
      readLess: "Show Less",
      googleSource: "Google Review",
      verifiedBadge: "Verified Client Experience",
      items: {
        'rev-01': {
          text: `One of the best hair salon experiences I have ever had. The atmosphere in the salon is very warm and welcoming, the entire team is extremely friendly, attentive, and professional. You feel truly valued the moment you walk through the door.💗😇🌸😍

I would especially like to extend a special thanks to Bilge Hanım. An amazing professional who does her work with great care and precision, both remarkably talented and genuinely attentive to her clients. ❤️ The result was exactly what I dreamed of, exceeding even my highest expectations. I wholeheartedly recommend them to anyone seeking top quality service, warm smiles, and true professionalism. Thanks again to the entire team, I will definitely come back!😍😍😍👌🏻🧿🌸🌸`
        },
        'rev-02': { text: 'My hair was overly bleached and damaged from a previous wrong salon choice. They restored it back to healthy and shiny state. I am extremely satisfied, haircuts are also excellent. Love the attention from Emre Bey and Bilge Hanım ❤️❤️❤️' },
        'rev-03': { text: 'I have been coming to this salon for about 3 years. All the ombres they did were beautiful. Haircuts are also great; hair that stopped growing started growing nicely after cuts here.' },
        'rev-04': { text: 'I went without an appointment, yet they kindly took care of me. They did a haircut that suited my face shape perfectly. A truly professional team. Thanks again 🌸' },
        'rev-05': { text: 'One of the best women hair salons I know in Manavgat. Both professional and very friendly. The place is spotless and warm. Great advice for my hair. Definitely my only address now. Highly recommended.' },
        'rev-06': { text: 'The only place in Manavgat where you can trust your hair. The whole team was helpful and kind throughout. The result was better than I expected. Thank you for your hard work.' },
        'rev-07': { text: 'Loved it!! Everyone was very attentive and friendly. They genuinely care about what you want and you get even better results than requested. My hair is amazing 💅🏻 thank you!' },
        'rev-08': { text: 'My go-to salon for 3 years. Especially when it comes to haircuts, no other place understood me better. I got subtle highlights for the first time and I am very happy, highly recommended.' },
        'rev-09': { text: 'I booked for my wedding hair and absolutely loved it. Plus the attention during preparation was wonderful. Big thanks to Emre Bey and Bilge Hanım. My hair was exactly how I wanted.' },
        'rev-10': { text: 'I got hair extensions today and the result is just as I dreamed: looks very natural and is incredibly comfortable to wear. Very satisfied, recommend with peace of mind 💛' }
      }
    },
    about: {
      badge: "04 / SALON EXPERIENCE & ABOUT US",
      title: "You Dream It, We Make It Real",
      lead: "Guided by the philosophy 'Well-cared hair means a confident woman', ThreeBrothers Hair Salon prioritizes your personal style and hair health on Demokrasi Boulevard in Manavgat.",
      body: "Living by the principle 'The most beautiful transformation is one that preserves hair health', Emre Bey, Bilge Hanım, and our master styling team are by your side from Beige Blonde transformations to restorative therapy and extensions.",
      quickLocationTitle: "WHERE ARE WE?",
      quickLocationLine1: "Bahçelievler Mah. Demokrasi Blv. No:8",
      quickLocationLine2: "07600, Manavgat / Antalya",
      quickLocationBtn: "Location & Directions",
      quickHoursTitle: "OPENING HOURS",
      quickHoursLine: "Tuesday – Sunday: 08:30 – 20:30",
      quickHoursClosed: "Monday: Closed",
      quickCallBtn: "Call Now",
      pillar1: {
        title: "Personalized Style & Beige Blonde Advice",
        desc: "Analyzing your preferences and skin tone to determine the most flattering beige blonde tones."
      },
      pillar2: {
        title: "Transformations Preserving Hair Health",
        desc: "Protecting hair elasticity and vitality during lifting, coloring, and extension applications."
      },
      pillar3: {
        title: "Child-Friendly Salon with Refreshments",
        desc: "A child-friendly salon on Demokrasi Boulevard with complimentary beverage service."
      },
      locationBadge: "Demokrasi Boulevard · Manavgat"
    },
    faq: {
      badge: "05 / FREQUENTLY ASKED QUESTIONS",
      title: "Common Questions & Salon Details",
      description: "Everything you need to know about ThreeBrothers Hair Salon.",
      supportTitle: "Have another question?",
      supportSubtitle: "You can contact us directly via WhatsApp.",
      supportBtn: "Consult on WhatsApp",
      items: [
        {
          q: "Do I need to make an appointment in advance?",
          a: "Yes, booking an appointment in advance is recommended."
        },
        {
          q: "Do you accept credit and debit cards?",
          a: "Yes, credit and debit cards are accepted."
        },
        {
          q: "Can I bring my child with me?",
          a: "Yes, our salon is child-friendly."
        },
        {
          q: "Do you offer complimentary beverages?",
          a: "Yes, complimentary beverages are available."
        },
        {
          q: "What are your signature hair services?",
          a: "Beige Blonde, Beige Brown Glow, BrushLight, Ombre, damaged hair recovery, and hair extensions are our featured services."
        },
        {
          q: "What are your working days and hours?",
          a: "We are closed on Mondays. We are open Tuesday through Sunday from 08:30 to 20:30."
        }
      ]
    },
    trust: {
      badge: "Google Business",
      scoreText: "118 Google Reviews",
      summary: "We provide attentive hair services to every guest at our salon on Demokrasi Boulevard in Manavgat.",
      mapsLink: "View on Google Maps",
      pillar1: {
        title: "Individual Care & Time",
        desc: "Dedicated time and attention for every client's unique style and hair type."
      },
      pillar2: {
        title: "Careful Application Techniques",
        desc: "Attentive techniques respecting natural hair structure during coloring and lifting."
      },
      pillar3: {
        title: "Central Manavgat Location",
        desc: "Conveniently located on Demokrasi Boulevard in central Manavgat."
      }
    },
    appointment: {
      badge: "06 / APPOINTMENT REQUEST",
      title: "Take the First Step Toward Your New Style.",
      description: "Select your desired service and preferred timing to submit your appointment request. Our salon will promptly reach out to confirm your slot.",
      hoursLabel: "Opening Hours",
      hoursSummary: "Tuesday – Sunday: 08:30–20:30 | Monday: Closed",
      whatsappLabel: "Fast Contact via WhatsApp",
      whatsappDesc: "Your request is directly formatted into a WhatsApp message for our team.",
      phoneLabel: "Direct Phone Lines",
      primaryPhoneLabel: "Main Contact & WhatsApp Line",
      secondaryPhoneLabel: "Alternative Line",
      formTitle: "Appointment Request Form",
      formSubtitle: "Fill in your details to create an instant appointment request via WhatsApp:",
      handoffSuccess: "Your appointment request is prepared! Please press 'Send' in the opened WhatsApp window to reach us.",
      labels: {
        name: "Full Name",
        phone: "Phone Number",
        service: "Requested Service",
        date: "Preferred Date",
        time: "Preferred Time",
        note: "Note / Hair Details",
        optional: "(Optional)",
        otherService: "Other / Custom Consultation"
      },
      placeholders: {
        name: "e.g., Jane Doe",
        phone: "e.g., +90 552 685 69 07",
        note: "Current hair color, Beige Blonde, hair extensions, or questions..."
      },
      helperNote: "This form is an appointment request. Availability is confirmed directly by our salon via WhatsApp or phone call.",
      submitBtn: "Send Appointment Request via WhatsApp",
      validation: {
        nameRequired: "Please enter your full name.",
        nameMin: "Name must be at least 2 characters.",
        phoneRequired: "Please enter your phone number.",
        phoneInvalid: "Please enter a valid phone number.",
        serviceRequired: "Please select a service.",
        dateRequired: "Please select a preferred date.",
        datePast: "Past dates cannot be selected."
      },
      whatsappMsg: (data) => `Hello ThreeBrothers Hair Salon, I would like to request an appointment:

• Full Name: ${data.name}
• Phone: ${data.phone}
• Service: ${data.service}
• Preferred Date: ${data.date}
• Preferred Time: ${data.time}
${data.note ? `• Note: ${data.note}` : ''}`
    },
    location: {
      badge: "07 / LOCATION & CONTACT",
      title: "Easily Accessible on Demokrasi Boulevard in Manavgat",
      description: "Our salon at Demokrasi Blv. No:8 is conveniently located in central Manavgat.",
      addressLabel: "Salon Address",
      regionTag: "Demokrasi Boulevard · Manavgat / Antalya",
      scheduleLabel: "Operating Hours",
      phoneLabel: "Phone & Appointment Lines",
      primaryPhone: "Main Line: +90 552 685 69 07",
      secondaryPhone: "Alternative: +90 536 915 25 66",
      directionsBtn: "Get Directions on Google Maps",
      mapStreet: "Bahçelievler Mah. Demokrasi Blv. No:8 D:0 (Z1), Manavgat",
      mapHint: "Centrally located on Demokrasi Boulevard in Manavgat",
      openMapBtn: "HARİTAYI YENİ SEKMEDE AÇ",
      amenitiesTitle: "Salon Amenities & Payment",
      days: {
        monday: "Monday",
        tuesday: "Tuesday",
        wednesday: "Wednesday",
        thursday: "Thursday",
        friday: "Friday",
        saturday: "Saturday",
        sunday: "Sunday",
        closed: "Closed"
      }
    },
    finalCta: {
      badge: "THREEBROTHERS HAIR SALON · MANAVGAT",
      titleLine1: "You Dream It,",
      titleAccent: "We Make It Real.",
      titleLine2: "",
      subtitle: "Well-cared hair means a confident woman. Easily request an appointment for Beige Blonde coloring, hair extensions, or styling today.",
      primaryBtn: "Book Appointment (WhatsApp)",
      secondaryBtn: "Call Now"
    },
    footer: {
      tagline: "You dream it, we make it real. Well-cared hair means a confident woman.",
      desc: "Beige Blonde coloring, hair extensions, haircuts, and restorative care on Demokrasi Boulevard in Manavgat.",
      quickLinks: "Quick Links",
      contactHeading: "Contact & Hours",
      languageHeading: "Language Selection",
      socialHeading: "Follow Us",
      hoursSummary: "Tuesday – Sunday: 08:30–20:30 | Monday: Closed",
      ratingBadge: "118 Google Reviews",
      copyright: "ThreeBrothers Hair Salon. All rights reserved. Manavgat / Antalya",
      backToTop: "Back to Top"
    },
    mobileSticky: {
      call: "Call",
      appointment: "Book"
    }
  },

  DE: {
    brandName: "ThreeBrothers",
    brandSubtitle: "Damenfriseur · Manavgat",
    slogan: "Du träumst es, wir verwirklichen es. Gepflegtes Haar bedeutet selbstbewusste Frau.",
    subSlogan: "Die schönste Verwandlung ist die, die die Haargesundheit bewahrt.",
    nav: {
      hero: "Startseite",
      portfolio: "Arbeiten",
      services: "Leistungen",
      reviews: "Bewertungen",
      about: "Über Uns",
      faq: "FAQ",
      appointment: "Termin",
      location: "Kontakt & Anfahrt"
    },
    actions: {
      bookAppointment: "Termin Vereinbaren",
      viewWork: "Arbeiten Ansehen",
      callUs: "Jetzt Anrufen",
      getDirections: "Route Berechnen",
      contactWhatsApp: "Über WhatsApp Kontaktieren",
      openInNewTab: "Auf Google Maps Öffnen",
      backToTop: "Nach Oben"
    },
    hero: {
      eyebrow: "MANAVGAT · ANTALYA",
      titleLine1: "Natürliche Eleganz Vereint mit",
      titleAccent: "Sorgfältigem Handwerk",
      titleLine2: "für Ihr Haar.",
      subtitle: "ThreeBrothers Damenfriseur am Demokrasi Boulevard in Manavgat bietet Beige Blonde, modernes Colorieren, Extensions und Haarpflege.",
      ratingText: "5.0 · 118 Google Bewertungen",
      reviewsBtn: "KUNDENBEWERTUNGEN (5.0 ★)",
      appointmentBtn: "Termin Vereinbaren",
      floatingBadgeTitle: "Damenfriseursalon",
      floatingBadgeSubtitle: "Demokrasi Boulevard · Manavgat",
      floatingTrustTag: "5.0 · 118 Google Bewertungen",
      scrollCue: "Entdecken"
    },
    portfolio: {
      badge: "01 / UNSERE ARBEITEN",
      title: "Detail im Haar, Charakter in der Farbe.",
      description: "Beige Blonde, Strähnen, Haarschnitt und Extensions abgestimmt auf Ihren Typ.",
      emptyCategory: "In dieser Kategorie sind derzeit keine Beispielfotos vorhanden.",
      categories: {
        all: "Alle",
        blonde: "Beige & Blond",
        ombre: "Ombre & Sombre",
        highlights: "Strähnen & BrushLight",
        cut: "Schnitt & Extensions",
        care: "Pflege & Keratin"
      },
      featuredBadge: "Signatur-Arbeit",
      zoomPrompt: "Vergrößern",
      prevWork: "Vorherige Arbeit",
      nextWork: "Nächste Arbeit",
      inquireWork: "Diesen Stil Anfragen & Buchen",
      ctaBadge: "PERSÖNLICHE STILBERATUNG",
      ctaTitle: "Finden Wir Gemeinsam Ihren Wunschstil",
      ctaSubtitle: "Lassen Sie sich über WhatsApp unverbindlich zu Beige Blonde oder Haarverlängerung beraten.",
      ctaButton: "Beratung & Termin",
      items: {
        work01: {
          title: "Beige Blonde & Strahlende Coloration",
          description: "Kühle, glänzende Beige-Blondierung mit haarschonender Aufhellung.",
          categoryLabel: "Beige Blonde & Coloration"
        },
        work02: {
          title: "Karamell & Honig Ombre",
          description: "Harmonische Farbverläufe auf natürlicher Haarbasis.",
          categoryLabel: "Ombre & Sombre"
        },
        work03: {
          title: "Beige-Brauner Glanz & BrushLight",
          description: "BrushLight-Technik für natürliche Reflexe und Bewegung.",
          categoryLabel: "Strähnen & Balayage"
        },
        work04: {
          title: "Stufenschnitt & Föhnen",
          description: "Passgenauer Stufenschnitt mit formstabilem Föhnstyling.",
          categoryLabel: "Schnitt & Styling"
        },
        work05: {
          title: "Haar-Regeneration & Keratin",
          description: "Tiefenwirksame Keratinpflege für Geschmeidigkeit und Glanz.",
          categoryLabel: "Pflege & Keratin"
        },
        work06: {
          title: "Natürliche Haarverlängerung (Extensions)",
          description: "Bequeme und nahtlose Extensions für langes, volles Haar.",
          categoryLabel: "Spezialanwendung"
        }
      }
    },
    services: {
      badge: "02 / UNSERE LEISTUNGEN",
      title: "Ein Stil, der zu Ihnen Passt. Eine Individuelle Note.",
      description: "Unsere Friseurdienstleistungen mit modernen Techniken abgestimmt auf Ihr Haar.",
      popularBadge: "Beliebt",
      inquireBtn: "Info & Termin",
      askDetailBtn: "DETAILS FRAGEN / TERMIN",
      swipeHint: "Wischen für alle Leistungen →",
      menuTitle: "UNSERE LEISTUNGEN",
      menuItem1: "COLORATION & BALAYAGE / OMBRE",
      menuItem2: "BRAUTFRISUR & MAKE-UP SERVICE",
      menuItem3: "HAARSCHNITT, FÖHNEN & GLÄTTEN",
      menuItem4: "KERATIN-BEHANDLUNGEN & HAARPFLEGE",
      menuItem5: "HAARVERLÄNGERUNG, FLECHTEN & RASTA",
      subList1: ["Beige Blonde & Blond-Expertise", "Beige-Brauner Glanz & BrushLight", "Natürliches Ombre & Sombre", "Strähnen & Balayage", "Ansatz- & Komplettfärbung"],
      subList2: ["Brautfrisur & Hochzeitsstyling", "Verlobungs- & Eventfrisuren", "Porzellan- & Abend-Make-up", "Festliche Hochsteckfrisuren"],
      subList3: ["Moderne Stufenschnitte", "Typgerechte Schnittberatung", "Volumen-Föhnen", "Haarglättung", "Kinderhaarschnitte"],
      subList4: ["Haar-Regenerationstherapie", "Intensives Keratin-Botox", "Haarwuchs-Pflege", "Seidiger Glanz"],
      subList5: ["Natürliche Mikro-Extensions", "Boncuk-Extensions", "Unsichtbare Fülle-Extensions", "Spezielle Flechtfrisuren & Rasta"],
      menuSubtext: "Strähnen, Locken & Dauerwelle, Hochsteckfrisuren, Haarwachstumsförderung, Kinderhaarschnitt, Waxing und vieles mehr...",
      inquireSub: "Über WhatsApp Anfragen",
      footerTitle: "Möchten Sie wissen, welche Behandlung ideal für Ihr Haar ist?",
      footerSubtitle: "Lassen Sie sich von unserem Team über WhatsApp beraten und wählen Sie Ihren Wunschtermin.",
      footerBtn: "Über WhatsApp Beraten & Buchen",
      items: {
        'bej-blonde': {
          title: "Beige Blonde & Blond-Expertise",
          shortDescription: "Signatur Beige Blonde Töne und haarschonende Methoden.",
          category: "Coloration"
        },
        'bej-kumral-brushlight': {
          title: "Beige-Brauner Glanz & BrushLight",
          shortDescription: "Natürliche Reflexe und harmonisches BrushLight.",
          category: "Coloration"
        },
        'ombre-sombre': {
          title: "Ombre & Sombre",
          shortDescription: "Sanfte, harmonische Farbverläufe für natürliche Reflexe.",
          category: "Coloration"
        },
        'hair-repair-keratin': {
          title: "Haar-Regeneration & Keratintherapie",
          shortDescription: "Nährende Keratinbehandlung für beanspruchtes Haar.",
          category: "Pflege & Therapie"
        },
        'hair-extensions': {
          title: "Natürliche Haarverlängerung (Extensions)",
          shortDescription: "Leichte und bequeme Extensions für Fülle und Länge.",
          category: "Spezialanwendung"
        },
        'bridal-styling': {
          title: "Brautfrisur & Festliches Styling",
          shortDescription: "Stylings für Hochzeiten und besondere Anlässe.",
          category: "Festfrisuren"
        },
        'haircut-blowdry': {
          title: "Stufenschnitt & Volumen-Föhn",
          shortDescription: "Passgenaue Haarschnitte mit langanhaltendem Föhnstyling.",
          category: "Schnitt & Styling"
        }
      }
    },
    reviews: {
      badge: "03 / KUNDENBEWERTUNGEN",
      title: "Echte Erfahrungen, Verifizierte Kundenstimmen",
      description: "Authentische Google-Bewertungen unserer Kundinnen in unserem Salon in Manavgat.",
      scoreLabel: "5.0",
      countLabel: "118 Google Bewertungen",
      scoreSummary: "Unser Salon am Demokrasi Boulevard verfügt über eine 5.0 Google-Bewertung bei 118 Kundenstimmen.",
      googleCta: "ALLE 118 BEWERTUNGEN AUF GOOGLE ANSEHEN ↗",
      writeReviewBtn: "Google-Bewertung Schreiben ↗",
      googleWidgetSubtitle: "Bestbewerteter Friseursalon auf Google in Manavgat (5.0 ★)",
      prevReview: "Vorherige Bewertung",
      nextReview: "Nächste Bewertung",
      swipeHint: "Wischen für weitere Bewertungen →",
      showMore: "Mehr Bewertungen Anzeigen",
      showLess: "Weniger Anzeigen",
      readMore: "Mehr Lesen",
      readLess: "Weniger Anzeigen",
      googleSource: "Google Bewertung",
      verifiedBadge: "Verifizierte Kundenerfahrung",
      items: {
        'rev-01': {
          text: `Eine der besten Friseurerfahrungen, die ich je hatte. Die Atmosphäre im Salon ist sehr herzlich und das gesamte Team extrem freundlich, aufmerksam und professionell. Man fühlt sich sofort willkommen.💗😇🌸😍

Ganz besonders möchte ich Bilge Hanım danken. Eine wunderbare Stylistin, die ihre Arbeit mit größter Sorgfalt macht, enorm talentiert ist und den Kunden wirklich zuhört. ❤️ Das Ergebnis hat meine Erwartungen sogar noch übertroffen. Wärmste Empfehlung für alle! Vielen Dank an das gesamte Team, ich komme ganz sicher wieder.😍😍😍👌🏻🧿🌸🌸`
        },
        'rev-02': { text: 'Meine Haare waren durch einen falschen Friseur stark beschädigt. Hier wurden sie wieder gesund und glänzend gepflegt. Tolle Schnitte, vielen Dank an Emre Bey und Bilge Hanım ❤️❤️❤️' },
        'rev-03': { text: 'Ich komme seit ca. 3 Jahren hierher. Alle Ombres waren wunderschön. Die Haarschnitte sind hervorragend und meine Haare wachsen endlich wieder gesund.' },
        'rev-04': { text: 'Ich kam spontan ohne Termin vorbei und wurde trotzdem herzlich bedient. Ein perfekter Haarschnitt passend zu meiner Gesichtsform. Sehr professionell 🌸' },
        'rev-05': { text: 'Einer der besten Damenfriseure in Manavgat. Sehr professionell, sauber und herzlich. Die Beratung war top. Meine absolute Empfehlung.' },
        'rev-06': { text: 'Die beste Adresse in Manavgat für Ihre Haare. Das gesamte Team war aufmerksam und freundlich. Das Ergebnis war noch schöner als erhofft.' },
        'rev-07': { text: 'Ich bin begeistert!! Jeder war sehr aufmerksam und geht auf Wünsche ein. Das Haar sieht fantastisch aus 💅🏻 danke!' },
        'rev-08': { text: 'Seit 3 Jahren meine Stammadresse. Niemand versteht Haarschnitte besser. Auch mit den Strähnen bin ich sehr zufrieden, sehr zu empfehlen.' },
        'rev-09': { text: 'Ich habe mein Hochzeitsstyling hier machen lassen und war überglücklich. Die Betreuung war großartig. Herzlichen Dank an Emre Bey und Bilge Hanım.' },
        'rev-10': { text: 'Ich habe mir Extensions machen lassen und das Ergebnis ist ein Traum: super natürlich und angenehm zu tragen. Absolut empfehlenswert 💛' }
      }
    },
    about: {
      badge: "04 / SALONERLEBNIS & ÜBER UNS",
      title: "Du Träumst Es, Wir Verwirklichen Es",
      lead: "Nach dem Motto 'Gepflegtes Haar bedeutet selbstbewusste Frau' stellt ThreeBrothers Damenfriseur am Demokrasi Boulevard Ihren Stil und Ihre Haargesundheit in den Mittelpunkt.",
      body: "Geleitet vom Grundsatz 'Die schönste Verwandlung ist die, die die Haargesundheit bewahrt', stehen Ihnen Emre Bey, Bilge Hanım und das gesamte Team zur Seite.",
      quickLocationTitle: "WO SIND WIR?",
      quickLocationLine1: "Bahçelievler Mah. Demokrasi Blv. Nr. 8",
      quickLocationLine2: "07600, Manavgat / Antalya",
      quickLocationBtn: "Kontakt & Anfahrt",
      quickHoursTitle: "ÖFFNUNGSZEITEN",
      quickHoursLine: "Dienstag – Sonntag: 08:30 – 20:30",
      quickHoursClosed: "Montag: Geschlossen",
      quickCallBtn: "Jetzt Anrufen",
      pillar1: {
        title: "Individuelle Farb- & Beige Blonde Beratung",
        desc: "Passgenaue Abstimmung von Hautton und Haarstruktur auf harmonische Beige-Blondtöne."
      },
      pillar2: {
        title: "Haarschonende Verwandlungen",
        desc: "Schutz der Haarelastizität bei Colorationen, Blondierungen und Extensions."
      },
      pillar3: {
        title: "Kinderfreundlich mit Getränkeservice",
        desc: "Ein kinderfreundlicher Salon am Demokrasi Boulevard mit Getränkebewirtung."
      },
      locationBadge: "Demokrasi Boulevard · Manavgat"
    },
    faq: {
      badge: "05 / HÄUFIG GESTELLTE FRAGEN",
      title: "Wissenswertes & Salondetails",
      description: "Alles Wichtige über ThreeBrothers Damenfriseur.",
      supportTitle: "Haben Sie weitere Fragen?",
      supportSubtitle: "Kontaktieren Sie uns gerne direkt über WhatsApp.",
      supportBtn: "Über WhatsApp Beraten",
      items: [
        {
          q: "Muss ich im Voraus einen Termin vereinbaren?",
          a: "Ja, eine Vorab-Terminvereinbarung wird empfohlen."
        },
        {
          q: "Werden Kredit- und EC-Karten akzeptiert?",
          a: "Ja, Kreditkarten und Bankkarten werden akzeptiert."
        },
        {
          q: "Kann ich mein Kind mitbringen?",
          a: "Ja, unser Salon ist kinderfreundlich."
        },
        {
          q: "Gibt es Getränke im Salon?",
          a: "Ja, Getränke stehen für unsere Gäste bereit."
        },
        {
          q: "Was sind Ihre gefragtesten Dienstleistungen?",
          a: "Beige Blonde, Beige-Brauner Glanz, BrushLight, Ombre, Haar-Regeneration und Extensions sind unsere Schwerpunkte."
        },
        {
          q: "Wie sind Ihre Öffnungszeiten?",
          a: "Montags haben wir geschlossen. Dienstag bis Sonntag sind wir von 08:30 bis 20:30 Uhr für Sie da."
        }
      ]
    },
    trust: {
      badge: "Google Business",
      scoreText: "118 Google Bewertungen",
      summary: "In unserem Salon am Demokrasi Boulevard in Manavgat betreuen wir jeden Gast mit Sorgfalt.",
      mapsLink: "Auf Google Maps Ansehen",
      pillar1: {
        title: "Persönliche Betreuung & Zeit",
        desc: "Individuelle Zeit und Beratung für die Wünsche und den Haartyp jeder Kundin."
      },
      pillar2: {
        title: "Sorgfältige Techniken",
        desc: "Schonende Anwendungen bei Blondierung und Coloration."
      },
      pillar3: {
        title: "Zentrale Lage in Manavgat",
        desc: "Zentral am Demokrasi Boulevard in Manavgat gelegen."
      }
    },
    appointment: {
      badge: "06 / TERMINANFRAGE",
      title: "Machen Sie den Ersten Schritt zu Ihrem Neuen Look.",
      description: "Wählen Sie Ihren Wunschservice und Ihre bevorzugte Zeit für Ihre Terminanfrage. Unser Team wird sich zur Bestätigung bei Ihnen melden.",
      hoursLabel: "Öffnungszeiten",
      hoursSummary: "Dienstag – Sonntag: 08:30–20:30 | Montag: Geschlossen",
      whatsappLabel: "Schneller WhatsApp-Kontakt",
      whatsappDesc: "Ihre Anfrage wird direkt in eine WhatsApp-Nachricht umgewandelt.",
      phoneLabel: "Direkte Telefonnummern",
      primaryPhoneLabel: "Hauptnummer & WhatsApp",
      secondaryPhoneLabel: "Alternative Telefonnummer",
      formTitle: "Terminanfrage-Formular",
      formSubtitle: "Füllen Sie das Formular aus, um eine Anfrage über WhatsApp zu senden:",
      handoffSuccess: "Ihre Terminanfrage wurde vorbereitet! Bitte drücken Sie im geöffneten WhatsApp-Fenster auf 'Senden'.",
      labels: {
        name: "Vor- und Nachname",
        phone: "Telefonnummer",
        service: "Gewünschte Leistung",
        date: "Wunschdatum",
        time: "Wunschzeit",
        note: "Hinweis / Haar-Details",
        optional: "(Optional)",
        otherService: "Sonstiges / Individuelle Beratung"
      },
      placeholders: {
        name: "z.B. Maria Schmidt",
        phone: "z.B. +90 552 685 69 07",
        note: "Aktuelle Haarfarbe, Beige Blonde, Extensions oder Fragen..."
      },
      helperNote: "Dieses Formular ist eine Terminanfrage. Die Terminbestätigung erfolgt durch unseren Salon via WhatsApp oder Telefon.",
      submitBtn: "Terminanfrage per WhatsApp Senden",
      validation: {
        nameRequired: "Bitte geben Sie Ihren Namen ein.",
        nameMin: "Der Name muss mindestens 2 Zeichen lang sein.",
        phoneRequired: "Bitte geben Sie Ihre Telefonnummer ein.",
        phoneInvalid: "Bitte geben Sie eine gültige Telefonnummer ein.",
        serviceRequired: "Bitte wählen Sie eine Leistung aus.",
        dateRequired: "Bitte wählen Sie ein Datum aus.",
        datePast: "Vergangene Daten können nicht gewählt werden."
      },
      whatsappMsg: (data) => `Hallo ThreeBrothers Damenfriseur, ich möchte eine Terminanfrage stellen:

• Name: ${data.name}
• Telefon: ${data.phone}
• Leistung: ${data.service}
• Wunschdatum: ${data.date}
• Wunschzeit: ${data.time}
${data.note ? `• Hinweis: ${data.note}` : ''}`
    },
    location: {
      badge: "07 / STANDORT & ANFAHRT",
      title: "Zentral Gelegen am Demokrasi Boulevard in Manavgat",
      description: "Unser Salon am Demokrasi Blv. No:8 ist in Manavgat zentral gelegen.",
      addressLabel: "Salonadresse",
      regionTag: "Demokrasi Boulevard · Manavgat / Antalya",
      scheduleLabel: "Öffnungszeiten",
      phoneLabel: "Telefon & Terminhotline",
      primaryPhone: "Hauptleitung: +90 552 685 69 07",
      secondaryPhone: "Alternativ: +90 536 915 25 66",
      directionsBtn: "Route auf Google Maps Öffnen",
      mapStreet: "Bahçelievler Mah. Demokrasi Blv. No:8 D:0 (Z1), Manavgat",
      mapHint: "Zentral am Demokrasi Boulevard in Manavgat gelegen",
      openMapBtn: "HARİTAYI YENİ SEKMEDE AÇ",
      amenitiesTitle: "Salon-Ausstattung & Zahlung",
      days: {
        monday: "Montag",
        tuesday: "Dienstag",
        wednesday: "Mittwoch",
        thursday: "Donnerstag",
        friday: "Freitag",
        saturday: "Samstag",
        sunday: "Sonntag",
        closed: "Geschlossen"
      }
    },
    finalCta: {
      badge: "THREEBROTHERS DAMENFRISEUR · MANAVGAT",
      titleLine1: "Du Träumst Es,",
      titleAccent: "Wir Verwirklichen Es.",
      titleLine2: "",
      subtitle: "Gepflegtes Haar bedeutet selbstbewusste Frau. Buchen Sie jetzt Ihren Termin für Beige Blonde, Extensions oder Styling in Manavgat.",
      primaryBtn: "Termin Buchen (WhatsApp)",
      secondaryBtn: "Jetzt Anrufen"
    },
    footer: {
      tagline: "Du träumst es, wir verwirklichen es. Gepflegtes Haar bedeutet selbstbewusste Frau.",
      desc: "Beige Blonde Coloration, Extensions, Haarschnitt und Pflege am Demokrasi Boulevard in Manavgat.",
      quickLinks: "Schnellzugriff",
      contactHeading: "Kontakt & Zeiten",
      languageHeading: "Sprachauswahl",
      socialHeading: "Folgen Sie Uns",
      hoursSummary: "Dienstag – Sonntag: 08:30–20:30 | Montag: Geschlossen",
      ratingBadge: "118 Google Bewertungen",
      copyright: "ThreeBrothers Damenfriseur. Alle Rechte vorbehalten. Manavgat / Antalya",
      backToTop: "Nach Oben"
    },
    mobileSticky: {
      call: "Anrufen",
      appointment: "Termin"
    }
  },

  RU: {
    brandName: "ThreeBrothers",
    brandSubtitle: "Женский салон красоты · Манавгат",
    slogan: "Ты мечтаешь — мы воплощаем. Ухоженные волосы — уверенная женщина.",
    subSlogan: "Самое красивое преображение — то, что сохраняет здоровье волос.",
    nav: {
      hero: "Главная",
      portfolio: "Работы",
      services: "Услуги",
      reviews: "Отзывы",
      about: "О нас",
      faq: "Вопросы",
      appointment: "Запись",
      location: "Контакты и адрес"
    },
    actions: {
      bookAppointment: "Записаться",
      viewWork: "Смотреть работы",
      callUs: "Позвонить",
      getDirections: "Маршрут",
      contactWhatsApp: "Написать в WhatsApp",
      openInNewTab: "Открыть на картах",
      backToTop: "Наверх"
    },
    hero: {
      eyebrow: "МАНАВГАТ · АНТАЛЬЯ",
      titleLine1: "Соединяем природную грацию волос с",
      titleAccent: "Внимательным мастерством.",
      titleLine2: "",
      subtitle: "Женский салон ThreeBrothers на бульваре Демокраси в Манавгате предлагает фирменный блонд Beige Blonde, наращивание волос и уход.",
      ratingText: "5.0 · 118 отзывов в Google",
      reviewsBtn: "ОТЗЫВЫ КЛИЕНТОВ (5.0 ★)",
      appointmentBtn: "Запись в WhatsApp",
      floatingBadgeTitle: "Женский салон",
      floatingBadgeSubtitle: "Бульвар Демокраси · Манавгат",
      floatingTrustTag: "5.0 · 118 отзывов в Google",
      scrollCue: "Смотреть"
    },
    portfolio: {
      badge: "01 / НАШИ РАБОТЫ",
      title: "Детали в волосах, характер в цвете.",
      description: "Beige Blonde, мягкие блики, стрижки и наращивание с учетом ваших пожеланий.",
      emptyCategory: "В этой категории пока нет фотографий работ.",
      categories: {
        all: "Все",
        blonde: "Бежевый блонд",
        ombre: "Омбре и сомбре",
        highlights: "Блики & BrushLight",
        cut: "Стрижки & Наращивание",
        care: "Уход и кератин"
      },
      featuredBadge: "Фирменная работа",
      zoomPrompt: "Увеличить",
      prevWork: "Предыдущая работа",
      nextWork: "Следующая работа",
      inquireWork: "Консультация по этой модели",
      ctaBadge: "ПЕРСОНАЛЬНАЯ КОНСУЛЬТАЦИЯ",
      ctaTitle: "Подберем желаемый образ вместе",
      ctaSubtitle: "Напишите нам в WhatsApp для консультации по Beige Blonde или наращиванию волос.",
      ctaButton: "Консультация и запись",
      items: {
        work01: {
          title: "Beige Blonde и сияющее окрашивание",
          description: "Фирменный бежевый блонд с сохранением здоровья волос.",
          categoryLabel: "Beige Blonde & Окрашивание"
        },
        work02: {
          title: "Карамельное и медовое омбре",
          description: "Плавные переходы цвета на натуральной базе.",
          categoryLabel: "Омбре и сомбре"
        },
        work03: {
          title: "Бежево-русые блики & BrushLight",
          description: "Техника BrushLight для мягких естественных бликов.",
          categoryLabel: "Мелирование и балаяж"
        },
        work04: {
          title: "Слоистая стрижка и объемная укладка",
          description: "Стрижка по форме лица со стойкой укладкой.",
          categoryLabel: "Стрижка и укладка"
        },
        work05: {
          title: "Реконструкция волос и кератин",
          description: "Кератиновая процедура для глубокого восстановления и блеска.",
          categoryLabel: "Уход и кератин"
        },
        work06: {
          title: "Натуральное наращивание волос",
          description: "Легкое и комфортное наращивание для естественной длины и густоты.",
          categoryLabel: "Специальная процедура"
        }
      }
    },
    services: {
      badge: "02 / НАШИ УСЛУГИ",
      title: "Стиль, созданный для вас. Индивидуальный подход.",
      description: "Услуги салона с применением актуальных техник с сохранением здоровья ваших волос.",
      popularBadge: "Популярно",
      inquireBtn: "Узнать и записаться",
      askDetailBtn: "УЗНАТЬ ДЕТАЛИ / ЗАПИСАТЬСЯ",
      swipeHint: "Листайте для просмотра услуг →",
      menuTitle: "НАШИ УСЛУГИ",
      menuItem1: "ОКРАШИВАНИЕ & БАЛАЯЖ / ОМБРЕ",
      menuItem2: "СВАДЕБНЫЙ ОБРАЗ & МАКИЯЖ",
      menuItem3: "СТРИЖКА, УКЛАДКА & ВЫПРЯМЛЕНИЕ",
      menuItem4: "КЕРАТИНОВЫЕ ПРОЦЕДУРЫ & УХОД",
      menuItem5: "НАРАЩИВАНИЕ ВОЛОС, ПЛЕТЕНИЕ & ДРЕДЫ",
      subList1: ["Экспертный блонд Beige Blonde", "Бежево-русый оттенок & BrushLight", "Омбре и сомбре с плавным переходом", "Блики и балаяж", "Окрашивание корней и по длине"],
      subList2: ["Свадебные и вечерние прически", "Прически на помолвку", "Фарфоровый и вечерний макияж", "Праздничные пучки"],
      subList3: ["Слоистые стрижки", "Индивидуальный подбор формы", "Объемная салонная укладка", "Долговременное выпрямление", "Детские стрижки"],
      subList4: ["Реконструкция поврежденных волос", "Кератиновый ботокс", "Уход для стимуляции роста волос", "Шелковый блеск"],
      subList5: ["Натуральное микронаращивание", "Капсульное наращивание", "Наращивание для густоты", "Плетение кос и дреды"],
      menuSubtext: "Блики на волосах, кудри и перманент, вечерние пучки, уход для роста волос, детская стрижка, депиляция и многое другое...",
      inquireSub: "Узнать в WhatsApp",
      footerTitle: "Хотите узнать, какая процедура подойдет вашим волосам?",
      footerSubtitle: "Свяжитесь с нашими мастерами в WhatsApp и выберите удобную дату визита.",
      footerBtn: "Консультация в WhatsApp",
      items: {
        'bej-blonde': {
          title: "Beige Blonde и экспертный блонд",
          shortDescription: "Фирменные оттенки Beige Blonde с защитой структуры волос.",
          category: "Окрашивание"
        },
        'bej-kumral-brushlight': {
          title: "Бежево-русый оттенок & BrushLight",
          shortDescription: "Мягкие солнечные блики и градиенты BrushLight.",
          category: "Окрашивание"
        },
        'ombre-sombre': {
          title: "Омбре и сомбре",
          shortDescription: "Мягкие градиенты и естественные переходы оттенков.",
          category: "Окрашивание"
        },
        'hair-repair-keratin': {
          title: "Восстановление поврежденных волос & Кератин",
          shortDescription: "Питание и реконструкция волос для зеркального блеска.",
          category: "Уход и терапия"
        },
        'hair-extensions': {
          title: "Натуральное наращивание волос (Микро & Капсулы)",
          shortDescription: "Комфортное и незаметное наращивание для длины и объема.",
          category: "Специальная процедура"
        },
        'bridal-styling': {
          title: "Свадебные и вечерние прически",
          shortDescription: "Прически для свадеб и торжественных событий.",
          category: "Особый дизайн"
        },
        'haircut-blowdry': {
          title: "Слоистые стрижки и салонная укладка",
          shortDescription: "Стрижки, гармонирующие с чертами лица, и стойкие укладки.",
          category: "Стрижки и укладки"
        }
      }
    },
    reviews: {
      badge: "03 / ОТЗЫВЫ КЛИЕНТОВ",
      title: "Реальный опыт, подтвержденные отзывы Google",
      description: "Настоящие отзывы клиентов Google о нашем салоне в Манавгате.",
      scoreLabel: "5.0",
      countLabel: "118 отзывов в Google",
      scoreSummary: "Наш салон на бульваре Демокраси имеет рейтинг 5.0 в Google на основе 118 оценок клиентов.",
      googleCta: "СМОТРЕТЬ ВСЕ 118 ОТЗЫВОВ В GOOGLE ↗",
      writeReviewBtn: "Оставить отзыв в Google ↗",
      googleWidgetSubtitle: "Салон с наивысшим рейтингом в Google в Манавгате (5.0 ★)",
      prevReview: "Предыдущий отзыв",
      nextReview: "Следующий отзыв",
      swipeHint: "Листайте для других отзывов →",
      showMore: "Показать больше отзывов",
      showLess: "Скрыть",
      readMore: "Читать полностью",
      readLess: "Скрыть",
      googleSource: "Отзыв в Google",
      verifiedBadge: "Проверенный отзыв клиента",
      items: {
        'rev-01': {
          text: `Один из лучших визитов к парикмахеру в моей жизни. Очень теплая и уютная атмосфера в салоне, весь коллектив приветливый, внимательный и профессиональный. С порога чувствуешь себя ценным гостем.💗😇🌸😍

Отдельная благодарность Бильге ханым. Прекрасный специалист, работающий с огромным старанием и вниманием к деталям, невероятно талантливая и умеющая слышать клиента. ❤️ Результат превзошел все ожидания! С чистым сердцем рекомендую всем. Огромное спасибо всему коллективу, обязательно вернусь еще!😍😍😍👌🏻🧿🌸🌸`
        },
        'rev-02': { text: 'После неудачного салона мои волосы были сильно повреждены. Здесь их полностью восстановили, вернули блеск и здоровье. Отличные стрижки! Спасибо Эмре бею и Бильге ханым ❤️❤️❤️' },
        'rev-03': { text: 'Хожу в этот салон уже около 3 лет. Все окрашивания омбре получались великолепно. Стрижки замечательные, волосы стали отлично расти.' },
        'rev-04': { text: 'Пришла без записи, но меня с удовольствием приняли. Сделали стрижку, идеально подходящую к форме лица. Профессиональная команда! 🌸' },
        'rev-05': { text: 'Один из лучших женских салонов в Манавгате. Очень профессионально, чисто и уютно. Грамотные советы по уходу. Рекомендую от души.' },
        'rev-06': { text: 'Единственное место в Манавгате, где можно спокойно доверить волосы. Очень внимательный персонал. Результат превзошел ожидания.' },
        'rev-07': { text: 'В полном восторге!! Очень внимательно относятся к пожеланиям и результат получается даже лучше, чем ожидаешь. Спасибо! 💅🏻' },
        'rev-08': { text: 'Мой любимый салон уже 3 года. Нигде так точно не понимали форму стрижки. Впервые сделала тонирование и очень довольна, рекомендую.' },
        'rev-09': { text: 'Делала свадебную прическу и осталась в восторге. Очень душевное отношение во время сборов. Огромное спасибо Эмре бею и Бильге ханым.' },
        'rev-10': { text: 'Сделала наращивание волос, результат просто мечта: выглядит натурально и очень удобно. Очень довольна, искренне рекомендую 💛' }
      }
    },
    about: {
      badge: "04 / АТМОСФЕРА САЛОНА И О НАС",
      title: "Ты мечтаешь — мы воплощаем",
      lead: "Следуя принципу 'Ухоженные волосы — уверенная женщина', салон ThreeBrothers на бульваре Демокраси в Манавгате ставит на первое место ваш комфорт и здоровье волос.",
      body: "Опираясь на правило 'Самое красивое преображение — то, что сохраняет здоровье волос', Эмре бей, Бильге ханым и команда стилистов помогут вам в окрашивании Beige Blonde, наращивании и уходе.",
      quickLocationTitle: "ГДЕ МЫ НАХОДИМСЯ?",
      quickLocationLine1: "Бахчелиэвлер, Бульвар Демокраси, No:8",
      quickLocationLine2: "07600, Манавгат / Анталья",
      quickLocationBtn: "Контакты и карта",
      quickHoursTitle: "ЧАСЫ РАБОТЫ",
      quickHoursLine: "Вторник – Воскресенье: 08:30 – 20:30",
      quickHoursClosed: "Понедельник: Выходной",
      quickCallBtn: "Позвонить",
      pillar1: {
        title: "Индивидуальный подбор оттенка Beige Blonde",
        desc: "Подбор идеального оттенка с учетом структуры волос и цветотипа."
      },
      pillar2: {
        title: "Бережное преображение без вреда",
        desc: "Защита структуры волос во время осветления, окрашивания и наращивания."
      },
      pillar3: {
        title: "Салон для визитов с детьми и напитки",
        desc: "Пространство на бульваре Демокраси с напитками для гостей и условиями для детей."
      },
      locationBadge: "Бульвар Демокраси · Манавгат"
    },
    faq: {
      badge: "05 / ЧАСТЫЕ ВОПРОСЫ",
      title: "Ответы на частые вопросы",
      description: "Все, что нужно знать о визите в салон ThreeBrothers.",
      supportTitle: "Остались вопросы?",
      supportSubtitle: "Вы можете связаться с нами напрямую через WhatsApp.",
      supportBtn: "Написать в WhatsApp",
      items: [
        {
          q: "Нужно ли записываться заранее?",
          a: "Да, предварительная запись рекомендуется."
        },
        {
          q: "Принимаете ли вы банковские карты?",
          a: "Да, кредитные и дебетовые карты принимаются к оплате."
        },
        {
          q: "Можно ли прийти с ребенком?",
          a: "Да, наш салон подходит для визита с детьми."
        },
        {
          q: "Есть ли напитки для гостей?",
          a: "Да, для гостей предусмотрены напитки."
        },
        {
          q: "Какие самые популярные услуги в салоне?",
          a: "Beige Blonde, бежево-русые блики, BrushLight, омбре, восстановление волос и наращивание волос."
        },
        {
          q: "Какой у вас график работы?",
          a: "Понедельник — выходной. Со вторника по воскресенье работаем с 08:30 до 20:30."
        }
      ]
    },
    trust: {
      badge: "Google Business",
      scoreText: "118 Google Reviews",
      summary: "В нашем салоне на бульваре Демокраси в Манавгате мы обеспечиваем внимательный подход к каждому клиенту.",
      mapsLink: "Смотреть на Google Картах",
      pillar1: {
        title: "Персональное внимание и время",
        desc: "Индивидуальное время и подход с учетом пожеланий каждого гостя."
      },
      pillar2: {
        title: "Бережные техники окрашивания",
        desc: "Внимание к структуре волос при осветлении и окрашивании."
      },
      pillar3: {
        title: "Центр Манавгата",
        desc: "Удобное расположение на бульваре Демокраси в центре города."
      }
    },
    appointment: {
      badge: "06 / ЗАПИСЬ НА ВИЗИТ",
      title: "Сделайте первый шаг к новому образу.",
      description: "Выберите услугу и желаемое время для оформления заявки. Мы свяжемся с вами в кратчайшие сроки для подтверждения записи.",
      hoursLabel: "Часы работы",
      hoursSummary: "Вторник – Воскресенье: 08:30–20:30 | Понедельник: Выходной",
      whatsappLabel: "Быстрая связь в WhatsApp",
      whatsappDesc: "Ваша заявка будет сформирована в готовое сообщение в WhatsApp.",
      phoneLabel: "Телефоны для связи",
      primaryPhoneLabel: "Основной телефон & WhatsApp",
      secondaryPhoneLabel: "Дополнительный телефон",
      formTitle: "Форма заявки на запись",
      formSubtitle: "Заполните данные для отправки заявки через WhatsApp:",
      handoffSuccess: "Ваша заявка подготовлена! Нажмите 'Отправить' в открывшемся окне WhatsApp для связи с салоном.",
      labels: {
        name: "Имя и фамилия",
        phone: "Номер телефона",
        service: "Желаемая услуга",
        date: "Желаемая дата",
        time: "Желаемое время",
        note: "Комментарий / О волосах",
        optional: "(Необязательно)",
        otherService: "Другое / Консультация"
      },
      placeholders: {
        name: "Например: Анна Смирнова",
        phone: "Например: +90 552 685 69 07",
        note: "Текущий цвет волос, Beige Blonde, наращивание или вопросы..."
      },
      helperNote: "Эта форма является предварительной заявкой. Время визита подтверждается администратором салона в WhatsApp или по телефону.",
      submitBtn: "Отправить заявку в WhatsApp",
      validation: {
        nameRequired: "Пожалуйста, введите имя и фамилию.",
        nameMin: "Имя должно содержать не менее 2 символов.",
        phoneRequired: "Пожалуйста, введите номер телефона.",
        phoneInvalid: "Пожалуйста, введите корректный номер телефона.",
        serviceRequired: "Пожалуйста, выберите услугу.",
        dateRequired: "Пожалуйста, выберите дату визита.",
        datePast: "Нельзя выбрать прошедшую дату."
      },
      whatsappMsg: (data) => `Здравствуйте, салон ThreeBrothers! Хочу записаться на прием:

• Имя: ${data.name}
• Телефон: ${data.phone}
• Услуга: ${data.service}
• Желаемая дата: ${data.date}
• Желаемое время: ${data.time}
${data.note ? `• Примечание: ${data.note}` : ''}`
    },
    location: {
      badge: "07 / КОНТАКТЫ И АДРЕС",
      title: "Удобное расположение на бульваре Демокраси в Манавгате",
      description: "Наш салон по адресу Demokrasi Blv. No:8 удобно расположен в центре Манавгата.",
      addressLabel: "Адрес салона",
      regionTag: "Бульвар Демокраси · Манавгат / Анталья",
      scheduleLabel: "График работы",
      phoneLabel: "Телефоны для записи",
      primaryPhone: "Основной: +90 552 685 69 07",
      secondaryPhone: "Дополнительный: +90 536 915 25 66",
      directionsBtn: "Построить маршрут в Google Maps",
      mapStreet: "Bahçelievler Mah. Demokrasi Blv. No:8 D:0 (Z1), Manavgat",
      mapHint: "Удобное расположение в центре Манавгата на бульваре Демокраси",
      openMapBtn: "HARİTAYI YENİ SEKMEDE AÇ",
      amenitiesTitle: "Удобства и оплата",
      days: {
        monday: "Понедельник",
        tuesday: "Вторник",
        wednesday: "Среда",
        thursday: "Четверг",
        friday: "Пятница",
        saturday: "Суббота",
        sunday: "Воскресенье",
        closed: "Выходной"
      }
    },
    finalCta: {
      badge: "ЖЕНСКИЙ САЛОН THREEBROTHERS · МАНАВГАТ",
      titleLine1: "Ты мечтаешь —",
      titleAccent: "Мы воплощаем.",
      titleLine2: "",
      subtitle: "Ухоженные волосы — уверенная женщина. Оформите заявку на Beige Blonde, наращивание или уход в нашем салоне прямо сейчас.",
      primaryBtn: "Записаться (WhatsApp)",
      secondaryBtn: "Позвонить"
    },
    footer: {
      tagline: "Ты мечтаешь — мы воплощаем. Ухоженные волосы — уверенная женщина.",
      desc: "Окрашивание Beige Blonde, наращивание волос, стрижки и уход на бульваре Демокраси в Манавгате.",
      quickLinks: "Разделы",
      contactHeading: "Контакты и часы работы",
      languageHeading: "Выбор языка",
      socialHeading: "Мы в соцсетях",
      hoursSummary: "Вторник – Воскресенье: 08:30–20:30 | Понедельник: Выходной",
      ratingBadge: "118 отзывов в Google",
      copyright: "ThreeBrothers Bayan Kuaförü. Все права защищены. Манавгат / Анталья",
      backToTop: "Наверх"
    },
    mobileSticky: {
      call: "Звонок",
      appointment: "Запись"
    }
  }
};
