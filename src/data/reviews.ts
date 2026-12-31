export interface DemoReview {
  id: string;
  authorEn: string;
  authorAr: string;
  deviceEn: string;
  deviceAr: string;
  rating: number;
  commentEn: string;
  commentAr: string;
}

export const DEMO_REVIEWS: DemoReview[] = [
  {
    id: 'rev-1',
    authorEn: 'Tariq A. (Demo Review)',
    authorAr: 'طارق أ. (مراجعة تجريبية)',
    deviceEn: 'Screen Replacement · Apex 16 Pro',
    deviceAr: 'استبدال شاشة · أبيكس ١٦ برو',
    rating: 5,
    commentEn:
      'Sample review: Dropped off my phone before lunch and picked it up in an hour with crisp display calibration and a clean workspace.',
    commentAr:
      'مراجعة تجريبية: سلمت الهاتف قبل الغداء واستلمته خلال ساعة واحدة مع معايرة ممتازة لألوان الشاشة.',
  },
  {
    id: 'rev-2',
    authorEn: 'Maryam S. (Demo Review)',
    authorAr: 'مريم س. (مراجعة تجريبية)',
    deviceEn: 'Accessories · GaN Charger & Case',
    deviceAr: 'إكسسوارات · شاحن GaN وغطاء',
    rating: 5,
    commentEn:
      'Sample review: Clear OMR pricing on every shelf, helpful comparison between 65W chargers, and instant WhatsApp stock confirmation.',
    commentAr:
      'مراجعة تجريبية: أسعار واضحة بالريال العُماني ومساعدة صادقة في اختيار الشاحن المناسب مع تأكيد سريع عبر واتساب.',
  },
  {
    id: 'rev-3',
    authorEn: 'Salim K. (Demo Review)',
    authorAr: 'سالم ك. (مراجعة تجريبية)',
    deviceEn: 'Battery & Port Service',
    deviceAr: 'خدمة البطارية ومنفذ الشحن',
    rating: 5,
    commentEn:
      'Sample review: Thought my charging port was broken, but their diagnostic check showed it only needed precision cleaning. Honest and fast.',
    commentAr:
      'مراجعة تجريبية: ظننت أن منفذ الشحن تالف، لكن الفحص أوضح أنه يحتاج لتنظيف دقيق فقط. أمانة وسرعة في الإنجاز.',
  },
];

export interface DemoOffer {
  id: string;
  tagEn: string;
  tagAr: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  priceLabelEn: string;
  priceLabelAr: string;
}

export const DEMO_OFFERS: DemoOffer[] = [
  {
    id: 'offer-bundle',
    tagEn: 'Demo Offer · Save 20%',
    tagAr: 'عرض تجريبي · وفر ٢٠٪',
    titleEn: 'Protection Starter Kit',
    titleAr: 'باقة الحماية المتكاملة',
    descEn:
      'Combine AeroMag Armor Case + SapphireShield 9H Glass with complimentary precision installation.',
    descAr:
      'احصل على غطاء إيرو ماج مع واقي الشاشة الزجاجي 9H بالإضافة إلى تركيب مجاني دقيق.',
    priceLabelEn: 'OMR 15.000 (Demo)',
    priceLabelAr: '١٥.٠٠٠ ر.ع. (تجريبي)',
  },
  {
    id: 'offer-power',
    tagEn: 'Demo Offer · Travel Ready',
    tagAr: 'عرض تجريبي · للسفر',
    titleEn: 'Fast-Charge Duo Pack',
    titleAr: 'باقة الشحن السريع المزدوجة',
    descEn:
      'VoltCore 65W Dual GaN Charger paired with KevlarWeave 240W braided USB-C cable.',
    descAr:
      'شاحن فولت كور GaN بقوة 65 واط مع كابل كيفلر المضفر بقدرة 240 واط.',
    priceLabelEn: 'OMR 21.500 (Demo)',
    priceLabelAr: '٢١.٥٠٠ ر.ع. (تجريبي)',
  },
  {
    id: 'offer-repair',
    tagEn: 'Demo Offer · Free Check',
    tagAr: 'عرض تجريبي · فحص مجاني',
    titleEn: 'Screen + Free Glass Protector',
    titleAr: 'استبدال الشاشة + حماية مجانية',
    descEn:
      'Every flagship screen replacement in this demo includes a complimentary 9H tempered glass layer.',
    descAr:
      'كل عملية استبدال شاشة في هذا العرض التجريبي تشمل واقي شاشة زجاجي 9H مجاناً.',
    priceLabelEn: 'Included (Demo)',
    priceLabelAr: 'مشمول مجاناً (تجريبي)',
  },
];
