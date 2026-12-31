export interface RepairService {
  id: string;
  issueKey: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  turnaroundEn: string;
  turnaroundAr: string;
  fromPriceOMR: number;
  toPriceOMR: number;
  warrantyEn: string;
  warrantyAr: string;
}

export const REPAIR_SERVICES: RepairService[] = [
  {
    id: 'screen',
    issueKey: 'Screen replacement',
    titleEn: 'Screen Replacement',
    titleAr: 'استبدال الشاشة',
    descEn:
      'Precision OLED & LCD display replacement for cracked glass, dead pixels, or unresponsive touch panels, calibrated for true color.',
    descAr:
      'استبدال دقيق لشاشات OLED و LCD في حال الكسر أو توقف اللمس أو ظهور البقع، مع معايرة الألوان الأصلية.',
    turnaroundEn: '45 – 90 mins',
    turnaroundAr: '٤٥ – ٩٠ دقيقة',
    fromPriceOMR: 18.0,
    toPriceOMR: 85.0,
    warrantyEn: 'Demo 90-day part warranty',
    warrantyAr: 'ضمان تجريبي ٩٠ يوماً',
  },
  {
    id: 'battery',
    issueKey: 'Battery replacement',
    titleEn: 'Battery Replacement',
    titleAr: 'استبدال البطارية',
    descEn:
      'Restore full-day battery health when your device drains rapidly, overheats, or shuts down unexpectedly, with safe cell disposal.',
    descAr:
      'استعادة أداء البطارية الكامل عند سرعة النفاد أو ارتفاع الحرارة أو الإغلاق المفاجئ مع فحص دائرة الشحن.',
    turnaroundEn: '30 – 60 mins',
    turnaroundAr: '٣٠ – ٦٠ دقيقة',
    fromPriceOMR: 12.0,
    toPriceOMR: 32.0,
    warrantyEn: 'Demo 90-day battery warranty',
    warrantyAr: 'ضمان تجريبي ٩٠ يوماً',
  },
  {
    id: 'charging',
    issueKey: 'Charging port repair',
    titleEn: 'Charging Port Repair',
    titleAr: 'إصلاح منفذ الشحن',
    descEn:
      'Micro-cleaning or full USB-C / Lightning port module replacement for loose cables, slow charging, or moisture alerts.',
    descAr:
      'تنظيف دقيق أو استبدال كامل لمنفذ الشحن USB-C أو Lightning لحل مشاكل التوصيل المتقطع أو الشحن البطيء.',
    turnaroundEn: '45 – 90 mins',
    turnaroundAr: '٤٥ – ٩٠ دقيقة',
    fromPriceOMR: 10.0,
    toPriceOMR: 26.0,
    warrantyEn: 'Demo 60-day service warranty',
    warrantyAr: 'ضمان تجريبي ٦٠ يوماً',
  },
  {
    id: 'camera',
    issueKey: 'Camera repair',
    titleEn: 'Camera Repair',
    titleAr: 'إصلاح الكاميرا',
    descEn:
      'Fix blurry autofocus, cracked rear lens glass, OIS vibration, or black camera screens using dust-sealed optical components.',
    descAr:
      'إصلاح ضبابية التركيز التلقائي أو كسر زجاج العدسة الخلفية أو اهتزاز المثبت البصري في بيئة معزولة عن الغبار.',
    turnaroundEn: '60 – 120 mins',
    turnaroundAr: '٦٠ – ١٢٠ دقيقة',
    fromPriceOMR: 14.0,
    toPriceOMR: 55.0,
    warrantyEn: 'Demo 90-day optical warranty',
    warrantyAr: 'ضمان تجريبي ٩٠ يوماً',
  },
  {
    id: 'audio',
    issueKey: 'Speaker and microphone repair',
    titleEn: 'Speaker & Microphone Repair',
    titleAr: 'إصلاح السماعة والميكروفون',
    descEn:
      'Resolve muffled call audio, crackling loudspeakers, or voice memo distortion caused by acoustic mesh buildup or flex damage.',
    descAr:
      'معالجة ضعف صوت المكالمات أو تشوش السماعة الخارجية والميكروفون الناتج عن الأتربة أو تلف الموصلات.',
    turnaroundEn: '45 – 75 mins',
    turnaroundAr: '٤٥ – ٧٥ دقيقة',
    fromPriceOMR: 9.0,
    toPriceOMR: 24.0,
    warrantyEn: 'Demo 60-day audio warranty',
    warrantyAr: 'ضمان تجريبي ٦٠ يوماً',
  },
  {
    id: 'software',
    issueKey: 'Software troubleshooting',
    titleEn: 'Software Troubleshooting',
    titleAr: 'إصلاح أعطال البرمجيات',
    descEn:
      'Safe OS recovery, boot-loop diagnostics, storage optimization, and guided data transfer without compromising your privacy.',
    descAr:
      'استعادة النظام بأمان، ومعالجة توقف الإقلاع، وتحسين السعة التخزينية، ونقل البيانات مع الحفاظ التام على الخصوصية.',
    turnaroundEn: '30 – 90 mins',
    turnaroundAr: '٣٠ – ٩٠ دقيقة',
    fromPriceOMR: 6.0,
    toPriceOMR: 18.0,
    warrantyEn: 'Demo diagnostic guarantee',
    warrantyAr: 'ضمان الفحص التجريبي',
  },
];

export const DEVICE_BRANDS = [
  'Apple',
  'Samsung',
  'Xiaomi',
  'Google Pixel',
  'Honor',
  'OnePlus',
  'Huawei',
  'Other',
];
