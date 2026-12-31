import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BatteryCharging,
  Camera,
  CheckCircle2,
  Cpu,
  Smartphone,
  Volume2,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { REPAIR_SERVICES } from '../data/repairs';
import { SEOHead } from '../components/SEOHead';

const repairIcons: Record<string, React.ReactNode> = {
  screen: <Smartphone size={24} />,
  battery: <BatteryCharging size={24} />,
  charging: <Zap size={24} />,
  camera: <Camera size={24} />,
  audio: <Volume2 size={24} />,
  software: <Cpu size={24} />,
};

export const RepairPage: React.FC = () => {
  const { t, formatOMR } = useLanguage();

  const steps = [
    {
      num: '01',
      titleEn: 'Free Intake Check (Demo)',
      titleAr: 'فحص أولي مجاني (تجريبي)',
      descEn: 'We inspect the device, confirm part availability, and share an OMR estimate before work begins.',
      descAr: 'نفحص الجهاز ونتأكد من توفر القطعة ونزودك بالتكلفة التقديرية بالريال العُماني قبل البدء.',
    },
    {
      num: '02',
      titleEn: 'Precision Bench Repair',
      titleAr: 'صيانة دقيقة في المختبر',
      descEn: 'Repairs are completed on an anti-static bench using calibrated tools and dust-sealed adhesives.',
      descAr: 'تُنجز الصيانة في محطة عمل معزولة باستخدام أدوات معايرة ومواد تثبيت عالية الجودة.',
    },
    {
      num: '03',
      titleEn: 'Multi-Point QA Test',
      titleAr: 'اختبار شامل بعد الصيانة',
      descEn: 'Touch response, True Tone/color, charging draw, speakers, and cameras are verified before handover.',
      descAr: 'نتحقق من استجابة اللمس والألوان والشحن والسماعات والكاميرا قبل تسليم الجهاز.',
    },
  ];

  return (
    <>
      <SEOHead
        titleEn="Phone Repair Services (Demo)"
        titleAr="خدمات صيانة الهواتف (تجريبي)"
        descEn="Screen replacement, battery replacement, charging port, camera, audio, and software repair with indicative demo OMR pricing."
        descAr="استبدال الشاشة والبطارية ومنفذ الشحن والكاميرا والصوت وإصلاح البرمجيات بأسعار تجريبية بالريال العُماني."
      />

      <section className="page-hero">
        <div className="container">
          <h1>{t('Phone Repair Services (Demo)', 'خدمات صيانة الهواتف (تجريبي)')}</h1>
          <p>
            {t(
              'Transparent indicative demo pricing in OMR for six core hardware and software repair categories.',
              'تسعير تجريبي واضح بالريال العُماني لست فئات رئيسية من خدمات صيانة الأجهزة والبرمجيات.'
            )}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {REPAIR_SERVICES.map((svc) => (
              <article key={svc.id} className="card repair-card">
                <div className="repair-icon-wrap" aria-hidden="true">
                  {repairIcons[svc.id]}
                </div>
                <h2 style={{ margin: '0 0 8px', fontSize: '1.2rem' }}>
                  {t(svc.titleEn, svc.titleAr)}
                </h2>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem', flex: 1 }}>
                  {t(svc.descEn, svc.descAr)}
                </p>

                <div className="repair-meta">
                  <span>
                    {formatOMR(svc.fromPriceOMR)} – {formatOMR(svc.toPriceOMR)}
                  </span>
                  <span>{t(svc.turnaroundEn, svc.turnaroundAr)}</span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '0.84rem',
                    color: 'var(--success-text)',
                    fontWeight: 600,
                    marginBottom: 16,
                  }}
                >
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{t(svc.warrantyEn, svc.warrantyAr)}</span>
                </div>

                <Link
                  to={`/book-repair?issue=${encodeURIComponent(svc.issueKey)}`}
                  className="btn btn-primary"
                >
                  <span>{t('Book This Service', 'احجز هذه الخدمة')}</span>
                  <ArrowRight size={16} className="rtl-flip" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">{t('How It Works', 'آلية العمل')}</span>
              <h2 className="section-title">{t('3-Step Demo Repair Workflow', 'خطوات الصيانة التجريبية')}</h2>
            </div>
            <Link to="/book-repair" className="btn btn-dark">
              {t('Schedule a Repair', 'احجز موعد صيانة')}
            </Link>
          </div>

          <div className="grid-3">
            {steps.map((step) => (
              <div key={step.num} className="feature-card">
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: '0.85rem',
                    fontWeight: 800,
                    color: 'var(--blue-600)',
                    marginBottom: 10,
                  }}
                >
                  {step.num}
                </span>
                <h3 style={{ margin: '0 0 8px' }}>{t(step.titleEn, step.titleAr)}</h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {t(step.descEn, step.descAr)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
