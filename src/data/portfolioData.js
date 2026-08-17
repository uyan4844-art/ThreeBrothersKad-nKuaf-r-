/**
 * THREEBROTHERS BAYAN KUAFÖRÜ — PORTFOLIO DATA MODEL
 * 
 * Centralized data source for salon hair works.
 * Supports image placeholders, aspect ratios, categories,
 * and future before/after transformation pairs.
 */

export const PORTFOLIO_CATEGORIES = [
  { id: 'all', label: 'Tümü' },
  { id: 'blonde', label: 'Sarı Saç' },
  { id: 'ombre', label: 'Ombre & Sombre' },
  { id: 'highlights', label: 'Röfle & Balyaj' },
  { id: 'cut', label: 'Kesim & Şekillendirme' },
  { id: 'care', label: 'Bakım & Keratin' }
];

export const PORTFOLIO_ITEMS = [
  {
    id: 'work-01',
    image: '/images/threebrothers/work-01.jpg',
    category: 'blonde',
    categoryLabel: 'Sarı Saç & Renklendirme',
    title: 'Platin Sarı & Doğal Işıltılı Renklendirme',
    alt: 'ThreeBrothers Bayan Kuaförü Manavgat platin sarı saç renklendirme çalışması',
    featured: true,
    aspectRatio: '16 / 10',
    description: 'Yıpratmayan açma tekniği ile soğuk alt tonlu, parlak ve homojen sarı saç uygulaması.'
  },
  {
    id: 'work-02',
    image: '/images/threebrothers/work-02.jpg',
    category: 'ombre',
    categoryLabel: 'Ombre & Sombre',
    title: 'Karamel & Bal Tonlarında Doğal Geçişli Ombre',
    alt: 'ThreeBrothers Bayan Kuaförü Manavgat doğal geçişli karamel ombre',
    featured: false,
    aspectRatio: '4 / 5',
    description: 'Kendi saç rengini temel alan, güneşte açılmış efektli doğal renk geçişleri.'
  },
  {
    id: 'work-03',
    image: '/images/threebrothers/work-03.jpg',
    category: 'highlights',
    categoryLabel: 'Röfle & Balyaj',
    title: 'İnce Çizgili Röfle & Boyutsal Balyaj',
    alt: 'ThreeBrothers Bayan Kuaförü Manavgat ince çizgili röfle balyaj saç',
    featured: false,
    aspectRatio: '4 / 5',
    description: 'Saça derinlik ve hacim kazandıran mikro balyaj ve röfle tekniği.'
  },
  {
    id: 'work-04',
    image: '/images/threebrothers/work-04.jpg',
    category: 'cut',
    categoryLabel: 'Kesim & Şekillendirme',
    title: 'Modern Katlı Kesim & Hacimli Fön',
    alt: 'ThreeBrothers Bayan Kuaförü Manavgat modern katlı saç kesimi',
    featured: false,
    aspectRatio: '1 / 1',
    description: 'Yüz hatlarına uyumlu modern katlı kesim ve kalıcı form veren fön tasarımı.'
  },
  {
    id: 'work-05',
    image: '/images/threebrothers/work-05.jpg',
    category: 'care',
    categoryLabel: 'Bakım & Keratin',
    title: 'Yoğun Keratin Terapisi & İpeksi Parlaklık',
    alt: 'ThreeBrothers Bayan Kuaförü Manavgat keratin saç bakımı ve onarım',
    featured: false,
    aspectRatio: '1 / 1',
    description: 'Yıpranmış saç tellerini içten dışa onaran ve pürüzsüz parlaklık sağlayan keratin bakımı.'
  },
  {
    id: 'work-06',
    image: '/images/threebrothers/work-06.jpg',
    category: 'blonde',
    categoryLabel: 'Sarı Saç & Renklendirme',
    title: 'Küllü Bebek Sarısı & İnce Balyaj',
    alt: 'ThreeBrothers Bayan Kuaförü Manavgat küllü bebek sarısı saç tasarımı',
    featured: false,
    aspectRatio: '4 / 5',
    description: 'Doğal dip geçişli, canlı ve modern küllü bebek sarısı tonlama.'
  }
];
