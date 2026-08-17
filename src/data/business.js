/**
 * THREEBROTHERS BAYAN KUAFÖRÜ — BUSINESS DATA SOURCE OF TRUTH
 * 
 * Verified Business Data (Google Business, Instagram @threebrotherrrs, Facebook, Yandex Maps, KolayRandevu).
 * Strict Content Rule: No invented prices, fake packages, or fabricated credentials.
 */

export const business = {
  name: "ThreeBrothers Bayan Kuaförü",
  shortName: "ThreeBrothers",
  tagline: "Sen hayal et, biz gerçekleştirelim. Bakımlı saç, özgüvenli kadın demektir.",
  subTagline: "Saçta en güzel dönüşüm, sağlığı koruyarak yapılan dönüşümdür.",
  description: "Manavgat Demokrasi Bulvarı'nda sarı saç, Bej Blonde, modern renklendirme, saç kaynağı ve saç bakımında kişiye özel bayan kuaför hizmeti.",
  
  address: {
    street: "Bahçelievler Mah. Demokrasi Blv. No:8 D:0 (Z1)",
    postalCode: "07600",
    district: "Manavgat",
    province: "Antalya",
    country: "Türkiye",
    full: "Bahçelievler Mah. Demokrasi Blv. No:8 D:0, 07600 Manavgat/Antalya, Türkiye",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=ThreeBrothers+Bayan+Kuaf%C3%B6r%C3%BC+Bah%C3%A7elievler+Demokrasi+Blv+Manavgat+Antalya",
    embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3191.234!2d31.44!3d36.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDQ2JzQ4LjAiTiAzMcKwMjYnMjQuMCJF!5e0!3m2!1str!2str!4v1600000000000"
  },
  
  phone: {
    primary: {
      display: "+90 552 685 69 07",
      raw: "+905526856907",
      whatsappNumber: "905526856907"
    },
    secondary: {
      display: "+90 536 915 25 66",
      raw: "+905369152566"
    },
    // Backwards-compatible defaults
    display: "+90 552 685 69 07",
    raw: "+905526856907",
    whatsappNumber: "905526856907"
  },

  social: {
    instagram: {
      username: "@threebrotherrrs",
      url: "https://www.instagram.com/threebrotherrrs/"
    },
    facebook: {
      name: "ThreeBrothers Manavgat",
      url: "https://www.facebook.com/100090774638086/"
    }
  },

  openingHours: {
    tuesday_sunday: "08:30 – 20:30",
    monday: "Kapalı",
    weekly: [
      { day: "Pazartesi", hours: "Kapalı", isOpen: false },
      { day: "Salı", hours: "08:30 – 20:30", isOpen: true },
      { day: "Çarşamba", hours: "08:30 – 20:30", isOpen: true },
      { day: "Perşembe", hours: "08:30 – 20:30", isOpen: true },
      { day: "Cuma", hours: "08:30 – 20:30", isOpen: true },
      { day: "Cumartesi", hours: "08:30 – 20:30", isOpen: true },
      { day: "Pazar", hours: "08:30 – 20:30", isOpen: true }
    ],
    summaryText: "Salı – Pazar: 08:30–20:30 | Pazartesi: Kapalı"
  },

  reputation: {
    rating: 5.0,
    ratingMax: 5.0,
    reviewCount: 118,
    platform: "Google Business",
    badgeText: "5.0 · 118 Google Değerlendirmesi",
    summary: "118 müşteri değerlendirmesinde 5.0 puan ile Manavgat Demokrasi Bulvarı'nda hizmet veren bayan kuaförü."
  },

  amenities: [
    { id: 'cards', label: 'Kredi & Banka Kartı Geçerli', icon: 'credit-card' },
    { id: 'kids', label: 'Çocuk Dostu Salon', icon: 'smile' },
    { id: 'drinks', label: 'Sıcak & Soğuk İçecek İkramı', icon: 'coffee' },
    { id: 'appointment', label: 'Önceden Randevu Önerilir', icon: 'calendar' }
  ],

  location: {
    district: "Manavgat",
    city: "Antalya",
    region: "Manavgat / Antalya",
    country: "Türkiye"
  },

  languages: {
    active: "TR",
    supported: [
      { code: "TR", label: "Türkçe", isDefault: true },
      { code: "EN", label: "English", isDefault: false },
      { code: "DE", label: "Deutsch", isDefault: false },
      { code: "RU", label: "Русский", isDefault: false }
    ]
  },

  navigation: [
    { id: "hero", label: "Ana Sayfa", href: "#hero" },
    { id: "portfolio", label: "Çalışmalar", href: "#portfolio" },
    { id: "services", label: "Hizmetler", href: "#services" },
    { id: "reviews", label: "Yorumlar", href: "#reviews" },
    { id: "about", label: "Hakkımızda", href: "#about" },
    { id: "faq", label: "SSS", href: "#faq" },
    { id: "appointment", label: "Randevu", href: "#appointment" },
    { id: "location", label: "İletişim & Konum", href: "#location" }
  ],

  actions: {
    primaryCta: {
      label: "Randevu Al",
      type: "whatsapp",
      message: "Merhaba ThreeBrothers Bayan Kuaförü, randevu ve bilgi almak istiyorum."
    },
    secondaryCta: {
      label: "Çalışmaları Gör",
      type: "anchor",
      target: "#portfolio"
    },
    callCta: {
      label: "Hemen Ara",
      type: "tel"
    },
    directionsCta: {
      label: "Yol Tarifi Al",
      type: "maps"
    }
  },

  services: [
    {
      id: "bej-blonde",
      name: "Bej Blonde & Sarı Saç Uzmanlığı",
      shortDescription: "İmza Bej Blonde tonları, doğal sarılar ve yıpratmayan özel açma teknikleri.",
      category: "Renklendirme"
    },
    {
      id: "bej-kumral-brushlight",
      name: "Bej Kumral Işıltısı & BrushLight",
      shortDescription: "Güneşte açılmış efektli modern ışıltı ve yumuşak geçişli BrushLight renklendirme.",
      category: "Renklendirme"
    },
    {
      id: "ombre-sombre",
      name: "Ombre & Sombre",
      shortDescription: "Doğal dip geçişli, boyutlu ve ışıltılı modern ombre çalışmaları.",
      category: "Renklendirme"
    },
    {
      id: "hair-repair-keratin",
      name: "Yıpranmış Saç Kurtarma & Keratin Terapisi",
      shortDescription: "İşlem görmüş veya yıpranmış saçlar için derinlemesine besleyici keratin ve onarım bakımı.",
      category: "Bakım & Terapi"
    },
    {
      id: "hair-extensions",
      name: "Doğal Saç Kaynağı (Mikro & Boncuk)",
      shortDescription: "Kısa saçtan doğal uzun ve hacimli saça geçiş sağlayan hafif ve konforlu saç kaynağı.",
      category: "Özel Uygulama"
    },
    {
      id: "bridal-styling",
      name: "Gelin Başı & Nikah Saçı Tasarımı",
      shortDescription: "Düğün, nişan ve nikah gününüz için yüz hatlarınıza ve konseptinize uyumlu kalıcı saç tasarımı.",
      category: "Özel Tasarım"
    },
    {
      id: "haircut-blowdry",
      name: "Modern Katlı Kesim & Hacimli Fön",
      shortDescription: "Yüz hatlarınıza ve saç yapınıza uygun modern katlı saç kesimi ve formunu koruyan fön.",
      category: "Kesim & Şekillendirme"
    }
  ]
};
