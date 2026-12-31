export type ProductCategory =
  | 'smartphones'
  | 'earbuds'
  | 'chargers'
  | 'cases'
  | 'protectors'
  | 'powerbanks';

export type AvailabilityStatus = 'in_stock' | 'low_stock' | 'preorder';

export type ProductVisualType =
  | 'phone-titanium'
  | 'phone-navy'
  | 'phone-silver'
  | 'earbuds-pro'
  | 'headphones-studio'
  | 'charger-gan'
  | 'cable-braided'
  | 'case-aramid'
  | 'case-silicone'
  | 'protector-sapphire'
  | 'protector-privacy'
  | 'powerbank-slim'
  | 'powerbank-20k';

export interface Product {
  id: string;
  category: ProductCategory;
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  specsEn: string;
  specsAr: string;
  priceOMR: number;
  availability: AvailabilityStatus;
  featured?: boolean;
  popularAccessory?: boolean;
  badgeEn?: string;
  badgeAr?: string;
  visual: ProductVisualType;
}

export const PRODUCT_CATEGORIES: {
  id: ProductCategory | 'all';
  labelEn: string;
  labelAr: string;
}[] = [
  { id: 'all', labelEn: 'All Products', labelAr: 'جميع المنتجات' },
  { id: 'smartphones', labelEn: 'Smartphones', labelAr: 'الهواتف الذكية' },
  { id: 'earbuds', labelEn: 'Earbuds & Headphones', labelAr: 'السماعات' },
  { id: 'chargers', labelEn: 'Chargers & Cables', labelAr: 'الشواحن والكابلات' },
  { id: 'cases', labelEn: 'Phone Cases', labelAr: 'أغطية الهواتف' },
  { id: 'protectors', labelEn: 'Screen Protectors', labelAr: 'حماية الشاشة' },
  { id: 'powerbanks', labelEn: 'Power Banks', labelAr: 'بنوك الطاقة' },
];

export const DEMO_PRODUCTS: Product[] = [
  {
    id: 'mh-phone-1',
    category: 'smartphones',
    nameEn: 'Apex 16 Pro Titanium (Demo)',
    nameAr: 'أبيكس ١٦ برو تيتانيوم (تجريبي)',
    descEn:
      'Flagship 6.7" 120Hz OLED display, aerospace-grade titanium frame, and 5x optical periscope camera.',
    descAr:
      'شاشة OLED قياس 6.7 بوصة بتردد 120Hz وإطار من التيتانيوم مع كاميرا تقريب بصري 5x.',
    specsEn: '256GB · 5G · Dual eSIM',
    specsAr: '٢٥٦ جيجابايت · 5G · شريحتين',
    priceOMR: 429.0,
    availability: 'in_stock',
    featured: true,
    badgeEn: 'Demo Flagship',
    badgeAr: 'إصدار تجريبي',
    visual: 'phone-titanium',
  },
  {
    id: 'mh-phone-2',
    category: 'smartphones',
    nameEn: 'Nova S25 Ultra 5G (Demo)',
    nameAr: 'نوفا S25 ألترا 5G (تجريبي)',
    descEn:
      'Built for creators and power users with anti-reflective glass, integrated stylus, and all-day battery.',
    descAr:
      'مصمم لصناع المحتوى مع زجاج مضاد للانعكاس وقلم مدمج وبطارية تدوم طوال اليوم.',
    specsEn: '512GB · 12GB RAM · 5000mAh',
    specsAr: '٥١٢ جيجابايت · ١٢ جيجا رام',
    priceOMR: 465.0,
    availability: 'in_stock',
    featured: true,
    badgeEn: 'Best Seller Demo',
    badgeAr: 'الأكثر طلباً (تجريبي)',
    visual: 'phone-navy',
  },
  {
    id: 'mh-phone-3',
    category: 'smartphones',
    nameEn: 'Pulse Air 5G (Demo)',
    nameAr: 'بالس إير 5G (تجريبي)',
    descEn:
      'Ultra-slim 7.1mm everyday smartphone with crisp AMOLED screen and 65W rapid charging support.',
    descAr:
      'هاتف نحيف للغاية بسماكة 7.1 ملم مع شاشة AMOLED ساطعة وشحن سريع بقدرة 65 واط.',
    specsEn: '128GB · 8GB RAM · 65W Charge',
    specsAr: '١٢٨ جيجابايت · شحن ٦٥ واط',
    priceOMR: 189.0,
    availability: 'low_stock',
    featured: true,
    visual: 'phone-silver',
  },
  {
    id: 'mh-ear-1',
    category: 'earbuds',
    nameEn: 'SonicBuds Pro ANC (Demo)',
    nameAr: 'سماعات سونيك بودز برو ANC (تجريبي)',
    descEn:
      'Adaptive active noise cancellation, spatial audio, and 36-hour USB-C & wireless charging case.',
    descAr:
      'عزل ضوضاء نشط وتكيفي مع صوت محيطي وعلبة شحن لاسلكي ومنفذ USB-C تدوم 36 ساعة.',
    specsEn: 'ANC · IPX5 · Bluetooth 5.4',
    specsAr: 'عزل ضوضاء · مقاوم للماء IPX5',
    priceOMR: 44.5,
    availability: 'in_stock',
    popularAccessory: true,
    badgeEn: 'Popular Demo',
    badgeAr: 'مختار تجريبي',
    visual: 'earbuds-pro',
  },
  {
    id: 'mh-ear-2',
    category: 'earbuds',
    nameEn: 'StudioWave Over-Ear Wireless (Demo)',
    nameAr: 'سماعة الرأس ستوديو ويف اللاسلكية (تجريبي)',
    descEn:
      'Memory-foam ear cushions, 50-hour battery life, and lossless USB-C audio mode for travel and work.',
    descAr:
      'وسائد أذن مريحة مع بطارية تدوم 50 ساعة ودعم الصوت عالي الدقة عبر USB-C.',
    specsEn: '50h Battery · Multipoint · ANC',
    specsAr: 'بطارية ٥٠ ساعة · عزل ضوضاء',
    priceOMR: 68.0,
    availability: 'in_stock',
    visual: 'headphones-studio',
  },
  {
    id: 'mh-chg-1',
    category: 'chargers',
    nameEn: 'VoltCore 65W Dual GaN Charger (Demo)',
    nameAr: 'شاحن فولت كور GaN بقوة ٦٥ واط (تجريبي)',
    descEn:
      'Compact GaN wall adapter with dual USB-C PD 3.0 ports for simultaneous laptop and phone fast charging.',
    descAr:
      'شاحن جداري مدمج بتقنية GaN ومنفذي USB-C للشحن السريع للهاتف والحاسوب المحمول معاً.',
    specsEn: '65W PD 3.0 · UK 3-Pin Plug',
    specsAr: '٦٥ واط · قابس ثلاثي عُماني',
    priceOMR: 16.5,
    availability: 'in_stock',
    popularAccessory: true,
    visual: 'charger-gan',
  },
  {
    id: 'mh-chg-2',
    category: 'chargers',
    nameEn: 'KevlarWeave 240W USB-C Cable (Demo)',
    nameAr: 'كابل كيفلر USB-C بقوة ٢٤٠ واط (تجريبي)',
    descEn:
      '1.5m aramid-braided fast charge and data cable tested for 30,000+ bends with aluminum connectors.',
    descAr:
      'كابل مضفر بطول 1.5 متر يتحمل أكثر من 30,000 ثنية مع موصلات من الألمنيوم.',
    specsEn: '1.5m · 240W USB-C to USB-C',
    specsAr: '١.٥ متر · ٢٤٠ واط',
    priceOMR: 7.9,
    availability: 'in_stock',
    visual: 'cable-braided',
  },
  {
    id: 'mh-case-1',
    category: 'cases',
    nameEn: 'AeroMag Aramid Armor Case (Demo)',
    nameAr: 'غطاء إيرو ماج المدرع المغناطيسي (تجريبي)',
    descEn:
      'Slim magnetic-ring protective case with raised anodized camera bezel and shock-absorbing corners.',
    descAr:
      'غطاء حماية نحيف بحلقة مغناطيسية مع حافة مرتفعة للكاميرا وزوايا ممتصة للصدمات.',
    specsEn: 'MagSafe Ready · 2.5m Drop Tested',
    specsAr: 'متوافق مع MagSafe · مقاوم للسقوط',
    priceOMR: 13.5,
    availability: 'in_stock',
    popularAccessory: true,
    visual: 'case-aramid',
  },
  {
    id: 'mh-case-2',
    category: 'cases',
    nameEn: 'Matte Navy Liquid Silicone Case (Demo)',
    nameAr: 'غطاء سيليكون ناعم أزرق داكن (تجريبي)',
    descEn:
      'Soft-touch exterior with microfiber lining to keep your phone scratch-free without adding bulk.',
    descAr:
      'ملمس خارجي ناعم وبطانة داخلية من المايكروفايبر لحماية الهاتف دون زيادة في السماكة.',
    specsEn: 'Microfiber Lining · Magnetic Ring',
    specsAr: 'بطانة مايكروفايبر · حلقة مغناطيسية',
    priceOMR: 8.5,
    availability: 'in_stock',
    visual: 'case-silicone',
  },
  {
    id: 'mh-scr-1',
    category: 'protectors',
    nameEn: 'SapphireShield 9H Tempered Glass (Demo)',
    nameAr: 'واقي شاشة زجاجي مقوى 9H (تجريبي)',
    descEn:
      'Edge-to-edge ultra-clear tempered glass with oleophobic coating and dust-free alignment tray.',
    descAr:
      'زجاج مقوى فائق الوضوح يغطي كامل الشاشة مع طبقة مقاومة للبصمات وإطار تركيب دقيق.',
    specsEn: '9H Hardness · 0.33mm Ultra-Clear',
    specsAr: 'صلابة 9H · شفافية عالية',
    priceOMR: 5.5,
    availability: 'in_stock',
    visual: 'protector-sapphire',
  },
  {
    id: 'mh-scr-2',
    category: 'protectors',
    nameEn: 'StealthView Privacy Glass (Demo)',
    nameAr: 'واقي شاشة للخصوصية (تجريبي)',
    descEn:
      '28-degree anti-spy filter keeps messages private in public while preserving crisp front visibility.',
    descAr:
      'فلتر خصوصية بزاوية 28 درجة يحمي محتوى شاشتك في الأماكن العامة مع وضوح تام أمامك.',
    specsEn: '28° Privacy · Anti-Fingerprint',
    specsAr: 'زاوية خصوصية ٢٨° · مضاد للبصمات',
    priceOMR: 7.0,
    availability: 'low_stock',
    visual: 'protector-privacy',
  },
  {
    id: 'mh-pb-1',
    category: 'powerbanks',
    nameEn: 'MagSlim 10,000mAh Magnetic Bank (Demo)',
    nameAr: 'بنك طاقة مغناطيسي ١٠,٠٠٠ مللي أمبير (تجريبي)',
    descEn:
      'Pocket-sized Qi2 15W magnetic wireless power bank with 20W USB-C wired pass-through.',
    descAr:
      'بطارية محمولة نحيفة بشحن لاسلكي مغناطيسي 15 واط ومنفذ USB-C بقوة 20 واط.',
    specsEn: '10,000mAh · Qi2 15W + 20W USB-C',
    specsAr: '١٠,٠٠٠ مللي أمبير · شحن لاسلكي',
    priceOMR: 19.9,
    availability: 'in_stock',
    popularAccessory: true,
    visual: 'powerbank-slim',
  },
  {
    id: 'mh-pb-2',
    category: 'powerbanks',
    nameEn: 'TitanCharge 20,000mAh 65W PD (Demo)',
    nameAr: 'بنك طاقة تايتن ٢٠,٠٠٠ مللي أمبير ٦٥ واط (تجريبي)',
    descEn:
      'High-capacity digital-display power bank capable of charging laptops, tablets, and phones.',
    descAr:
      'سعة عالية مع شاشة رقمية لعرض النسبة وقدرة 65 واط لشحن الهواتف والأجهزة اللوحية والحواسيب.',
    specsEn: '20,000mAh · 65W Output · LED Display',
    specsAr: '٢٠,٠٠٠ مللي أمبير · شاشة رقمية',
    priceOMR: 28.5,
    availability: 'preorder',
    visual: 'powerbank-20k',
  },
];
