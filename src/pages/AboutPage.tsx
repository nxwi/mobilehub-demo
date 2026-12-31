import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck, Smartphone, Wrench } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PRODUCT_CATEGORIES } from '../data/catalog';
import { SEOHead } from '../components/SEOHead';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  const reasons = [
    {
      titleEn: 'Curated Device & Accessory Selection',
      titleAr: 'اختيارات منتقاة من الأجهزة والإكسسوارات',
      descEn:
        'Every category—from 5G smartphones to GaN chargers and 9H glass—is organized with clear specs and OMR pricing.',
      descAr:
        'كل فئة من الهواتف الذكية إلى شواحن GaN وواقيات الشاشة 9H معروضة بمواصفات واضحة وأسعار بالريال العُماني.',
    },
    {
      titleEn: 'Dedicated Diagnostics & Repair Bench',
      titleAr: 'مختبر فحص وصيانة متخصص',
      descEn:
        'Six core repair services with transparent indicative estimates and fast turnaround.',
      descAr:
        'ست خدمات صيانة أساسية مع تسعير تقديري واضح ووقت إنجاز سريع.',
    },
    {
      titleEn: 'Bilingual English & Arabic Experience',
      titleAr: 'تجربة ثنائية اللغة (عربي / إنجليزي)',
      descEn:
        'Designed from the ground up for seamless LTR and RTL browsing across mobile, tablet, and desktop.',
      descAr:
        'مصمم بالكامل لدعم الاتجاهين RTL و LTR بسلاسة تامة على الهواتف والأجهزة اللوحية والحواسيب.',
    },
  ];

  return (
    <>
      <SEOHead
        titleEn="About Mobile Hub (Demo)"
        titleAr="عن موبايل هب (تجريبي)"
        descEn="Learn about the Mobile Hub fictional demo storefront, product categories, and phone repair services."
        descAr="تعرف على متجر موبايل هب التجريبي وفئات المنتجات وخدمات صيانة الهواتف."
      />

      <section className="page-hero">
        <div className="container">
          <h1>{t('About Mobile Hub (Demo)', 'عن موبايل هب (تجريبي)')}</h1>
          <p>
            {t(
              'A modern technology retail and repair concept designed to showcase clean mobile commerce and service booking.',
              'نموذج متجر ومركز صيانة حديث مصمم لاستعراض تجربة تسوق الأجهزة وحجز الصيانة بسلاسة.'
            )}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div>
              <span className="section-kicker">{t('Our Concept · Demo', 'فكرة المتجر · تجريبي')}</span>
              <h2 className="section-title" style={{ marginBottom: 16 }}>
                {t('Everything Mobile. All in One Place.', 'كل ما يخص الهواتف. في مكان واحد.')}
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
                {t(
                  'Mobile Hub is a fictional demo business created to demonstrate a complete, high-contrast technology retail and repair experience. Instead of separating device shopping from hardware support, both live side by side under one roof.',
                  'موبايل هب هو مشروع متجر افتراضي تجريبي يجمع بين بيع الهواتف الذكية والإكسسوارات الأصلية وخدمات الصيانة الدقيقة تحت سقف واحد.'
                )}
              </p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
                {t(
                  'All product listings, OMR prices, warranties, and customer testimonials on this site are sample demo entries.',
                  'جميع المنتجات والأسعار بالريال العُماني والضمانات وآراء العملاء في هذا الموقع هي بيانات تجريبية للعرض فقط.'
                )}
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/products" className="btn btn-primary">
                  <Smartphone size={17} aria-hidden="true" />
                  <span>{t('Browse Products', 'تصفح المنتجات')}</span>
                </Link>
                <Link to="/book-repair" className="btn btn-outline">
                  <Wrench size={17} aria-hidden="true" />
                  <span>{t('Book a Repair', 'احجز صيانة')}</span>
                </Link>
              </div>
            </div>

            <div className="form-card">
              <h3 style={{ margin: '0 0 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <ShieldCheck size={20} color="#1D6BFF" aria-hidden="true" />
                <span>{t('Product Categories & Services', 'فئات المنتجات والخدمات')}</span>
              </h3>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'grid',
                  gap: 10,
                }}
              >
                {PRODUCT_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/products?category=${cat.id}`}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--surface)',
                        fontWeight: 600,
                      }}
                    >
                      <span>{t(cat.labelEn, cat.labelAr)}</span>
                      <ArrowRight size={15} className="rtl-flip" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">{t('Customer Value', 'قيمة مضافة')}</span>
              <h2 className="section-title">
                {t('Why Customers Choose Mobile Hub (Demo)', 'لماذا يفضل العملاء موبايل هب؟ (تجريبي)')}
              </h2>
            </div>
          </div>

          <div className="grid-3">
            {reasons.map((r) => (
              <div key={r.titleEn} className="feature-card">
                <CheckCircle2 size={22} color="#1D6BFF" style={{ marginBottom: 12 }} aria-hidden="true" />
                <h3 style={{ margin: '0 0 8px' }}>{t(r.titleEn, r.titleAr)}</h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {t(r.descEn, r.descAr)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
