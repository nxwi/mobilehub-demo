import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BatteryCharging,
  Camera,
  Clock,
  Cpu,
  MapPin,
  Phone,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Volume2,
  Wrench,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { DEMO_PRODUCTS } from '../data/catalog';
import { REPAIR_SERVICES } from '../data/repairs';
import { DEMO_OFFERS, DEMO_REVIEWS } from '../data/reviews';
import { DEMO_CONFIG } from '../config/demo';
import { HeroDeviceShowcase } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';
import { SEOHead } from '../components/SEOHead';

const repairIcons: Record<string, React.ReactNode> = {
  screen: <Smartphone size={22} />,
  battery: <BatteryCharging size={22} />,
  charging: <Zap size={22} />,
  camera: <Camera size={22} />,
  audio: <Volume2 size={22} />,
  software: <Cpu size={22} />,
};

export const HomePage: React.FC = () => {
  const { lang, t, formatOMR } = useLanguage();

  const featuredPhones = DEMO_PRODUCTS.filter((p) => p.featured);
  const popularAccessories = DEMO_PRODUCTS.filter((p) => p.popularAccessory);
  const hours = lang === 'ar' ? DEMO_CONFIG.hoursAr : DEMO_CONFIG.hoursEn;

  const pillars = [
    {
      icon: <ShieldCheck size={22} />,
      titleEn: 'Quality-Checked Parts (Demo)',
      titleAr: 'قطع غيار مفحوصة الجودة (تجريبي)',
      descEn:
        'Every replacement screen, battery, and accessory in this demo is paired with clear warranty terms.',
      descAr:
        'كل شاشة وبطارية وإكسسوار في هذا العرض التجريبي يأتي مع تفاصيل ضمان واضحة وشفافة.',
    },
    {
      icon: <Clock size={22} />,
      titleEn: 'Same-Day Turnaround',
      titleAr: 'إنجاز في نفس اليوم',
      descEn:
        'Most common screen, battery, and charging port repairs are scoped for 30 to 90 minute completion.',
      descAr:
        'معظم إصلاحات الشاشات والبطاريات ومنافذ الشحن مصممة للإنجاز خلال ٣٠ إلى ٩٠ دقيقة.',
    },
    {
      icon: <Sparkles size={22} />,
      titleEn: 'Transparent OMR Pricing',
      titleAr: 'أسعار واضحة بالريال العُماني',
      descEn:
        'Upfront indicative demo prices in Omani Rials with zero hidden diagnostic surprises.',
      descAr:
        'أسعار تجريبية واضحة مسبقاً بالريال العُماني دون أي رسوم مخفية عند الفحص.',
    },
    {
      icon: <Wrench size={22} />,
      titleEn: 'Dedicated Repair Bench',
      titleAr: 'مختبر صيانة متخصص',
      descEn:
        'Anti-static workstations, micro-diagnostics, and direct WhatsApp status updates.',
      descAr:
        'محطات عمل مضادة للكهرباء الساكنة وفحص دقيق وتحديثات مباشرة عبر واتساب.',
    },
  ];

  return (
    <>
      <SEOHead
        titleEn="Everything Mobile. All in One Place."
        titleAr="كل ما يخص الهواتف. في مكان واحد."
        descEn="Mobile Hub demo storefront featuring smartphones, accessories, OMR pricing, and phone repair booking."
        descAr="واجهة متجر موبايل هب التجريبية للهواتف الذكية والإكسسوارات وحجز الصيانة بالريال العُماني."
      />

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-eyebrow">
              {t('Mobile Shop & Precision Repair · Demo', 'متجر هواتف ومركز صيانة · عرض تجريبي')}
            </span>
            <h1 className="hero-title">
              {t(
                'Everything Mobile. All in One Place.',
                'كل ما يخص الهواتف. في مكان واحد.'
              )}
            </h1>
            <p className="hero-subtitle">
              {t(
                'Explore flagship smartphones, curated GaN charging & audio gear, and book precision phone repairs with transparent OMR demo pricing.',
                'اكتشف أحدث الهواتف الذكية وإكسسوارات الشحن والصوت، واحجز صيانة هاتفك بدقة مع تسعير تجريبي شفاف بالريال العُماني.'
              )}
            </p>

            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary">
                <span>{t('Browse Products', 'تصفح المنتجات')}</span>
                <ArrowRight size={18} className="rtl-flip" aria-hidden="true" />
              </Link>
              <Link to="/book-repair" className="btn btn-outline-light">
                <Wrench size={18} aria-hidden="true" />
                <span>{t('Book a Repair', 'احجز صيانة')}</span>
              </Link>
            </div>

            <div className="hero-metrics">
              <div>
                <span className="hero-metric-val">{t('13+ Items', '+١٣ منتج')}</span>
                <span className="hero-metric-label">{t('Demo Retail Catalog', 'كتالوج تجريبي')}</span>
              </div>
              <div>
                <span className="hero-metric-val">{t('6 Services', '٦ خدمات')}</span>
                <span className="hero-metric-label">{t('Hardware & OS Repair', 'صيانة شاملة')}</span>
              </div>
              <div>
                <span className="hero-metric-val">{t('30–90 min', '٣٠–٩٠ دقيقة')}</span>
                <span className="hero-metric-label">{t('Typical Demo Turnaround', 'وقت الإنجاز التقريبي')}</span>
              </div>
            </div>
          </div>

          <div className="hero-visual-wrap">
            <HeroDeviceShowcase />
          </div>
        </div>
      </section>

      {/* Featured Smartphones */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">{t('Smartphones · Demo', 'الهواتف الذكية · تجريبي')}</span>
              <h2 className="section-title">{t('Featured Smartphones', 'أبرز الهواتف الذكية')}</h2>
              <p className="section-desc">
                {t(
                  'Sample flagship and everyday 5G devices with indicative OMR pricing.',
                  'مجموعة مختارة من الهواتف الرائدة واليومية مع أسعار تجريبية بالريال العُماني.'
                )}
              </p>
            </div>
            <Link to="/products?category=smartphones" className="btn btn-outline">
              <span>{t('View All Smartphones', 'عرض جميع الهواتف')}</span>
              <ArrowRight size={16} className="rtl-flip" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-3">
            {featuredPhones.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Accessories */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">{t('Accessories · Demo', 'الإكسسوارات · تجريبي')}</span>
              <h2 className="section-title">{t('Popular Accessories', 'الإكسسوارات الأكثر طلباً')}</h2>
              <p className="section-desc">
                {t(
                  'Essential wireless audio, 65W GaN chargers, magnetic armor cases, and portable power.',
                  'سماعات لاسلكية، شواحن GaN بقوة ٦٥ واط، أغطية حماية مغناطيسية، وبنوك طاقة.'
                )}
              </p>
            </div>
            <Link to="/products" className="btn btn-outline">
              <span>{t('Explore Full Catalog', 'استكشف الكتالوج الكامل')}</span>
              <ArrowRight size={16} className="rtl-flip" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-4">
            {popularAccessories.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Phone Repair Services */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">{t('Repair Studio · Demo', 'مركز الصيانة · تجريبي')}</span>
              <h2 className="section-title">{t('Phone Repair Services', 'خدمات صيانة الهواتف')}</h2>
              <p className="section-desc">
                {t(
                  'From cracked OLED screens to charging ports and software recovery. All prices shown are indicative demo estimates.',
                  'من استبدال الشاشات المكسورة إلى منافذ الشحن والبرمجيات. جميع الأسعار المعروضة تقديرية وتجريبية.'
                )}
              </p>
            </div>
            <Link to="/repair" className="btn btn-dark">
              <span>{t('All Repair Details', 'تفاصيل الصيانة')}</span>
              <ArrowRight size={16} className="rtl-flip" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-3">
            {REPAIR_SERVICES.map((svc) => (
              <article key={svc.id} className="card repair-card">
                <div className="repair-icon-wrap" aria-hidden="true">
                  {repairIcons[svc.id]}
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: '1.12rem' }}>
                  {t(svc.titleEn, svc.titleAr)}
                </h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem', flex: 1 }}>
                  {t(svc.descEn, svc.descAr)}
                </p>
                <div className="repair-meta">
                  <span>
                    {t('From', 'ابتداءً من')} {formatOMR(svc.fromPriceOMR)}
                  </span>
                  <span>{t(svc.turnaroundEn, svc.turnaroundAr)}</span>
                </div>
                <Link
                  to={`/book-repair?issue=${encodeURIComponent(svc.issueKey)}`}
                  className="btn btn-outline btn-sm"
                >
                  <span>{t('Book This Repair', 'احجز هذه الخدمة')}</span>
                  <ArrowRight size={15} className="rtl-flip" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">{t('The Mobile Hub Standard', 'معايير موبايل هب')}</span>
              <h2 className="section-title">{t('Why Choose Mobile Hub', 'لماذا تختار موبايل هب؟')}</h2>
            </div>
          </div>

          <div className="grid-4">
            {pillars.map((item) => (
              <div key={item.titleEn} className="feature-card">
                <div className="feature-icon" aria-hidden="true">
                  {item.icon}
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: '1.05rem' }}>
                  {t(item.titleEn, item.titleAr)}
                </h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {t(item.descEn, item.descAr)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="section section-navy">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">{t('Seasonal Bundles · Demo', 'باقات وعروض · تجريبي')}</span>
              <h2 className="section-title">{t('Special Demo Offers', 'عروض خاصة تجريبية')}</h2>
              <p className="section-desc">
                {t(
                  'Sample retail and repair bundles designed for everyday value.',
                  'باقات تجريبية للمنتجات والصيانة مصممة لتوفير أفضل قيمة.'
                )}
              </p>
            </div>
            <Link to="/products" className="btn btn-primary">
              <span>{t('Shop Bundles', 'تسوق الباقات')}</span>
            </Link>
          </div>

          <div className="grid-3">
            {DEMO_OFFERS.map((offer) => (
              <div key={offer.id} className="offer-card">
                <div>
                  <span className="offer-tag">{t(offer.tagEn, offer.tagAr)}</span>
                  <h3 style={{ margin: '14px 0 8px', fontSize: '1.2rem', color: '#FFFFFF' }}>
                    {t(offer.titleEn, offer.titleAr)}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--text-on-dark-muted)', fontSize: '0.92rem' }}>
                    {t(offer.descEn, offer.descAr)}
                  </p>
                </div>
                <div
                  style={{
                    paddingTop: 14,
                    borderTop: '1px solid var(--border-dark)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <strong style={{ color: '#60A5FA', fontSize: '1.05rem' }}>
                    {t(offer.priceLabelEn, offer.priceLabelAr)}
                  </strong>
                  <Link to="/book-repair" style={{ fontSize: '0.875rem', fontWeight: 600, color: '#FFFFFF' }}>
                    {t('Claim in Store →', 'احجز العرض ←')}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews (Demo) */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">{t('Demo Testimonials', 'آراء تجريبية')}</span>
              <h2 className="section-title">
                {t('Customer Reviews (Demo Content)', 'آراء العملاء (محتوى تجريبي)')}
              </h2>
              <p className="section-desc">
                {t(
                  'These reviews are fictional sample entries created strictly to demonstrate layout and typography.',
                  'هذه الآراء أمثلة افتراضية مصممة لعرض تصميم الصفحة فقط وليست لعملاء حقيقيين.'
                )}
              </p>
            </div>
          </div>

          <div className="grid-3">
            {DEMO_REVIEWS.map((rev) => (
              <article key={rev.id} className="card review-card">
                <div className="stars" aria-label={t('5 out of 5 stars', '٥ من ٥ نجوم')}>
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} size={16} fill="#F59E0B" aria-hidden="true" />
                  ))}
                </div>
                <p style={{ margin: '0 0 18px', color: 'var(--text-secondary)', flex: 1 }}>
                  “{t(rev.commentEn, rev.commentAr)}”
                </p>
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
                  <strong style={{ display: 'block', fontSize: '0.95rem' }}>
                    {t(rev.authorEn, rev.authorAr)}
                  </strong>
                  <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                    {t(rev.deviceEn, rev.deviceAr)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Store Location & Opening Hours */}
      <section className="section section-surface">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <span className="section-kicker">{t('Visit Us · Demo', 'موقعنا · تجريبي')}</span>
              <h2 className="section-title">
                {t('Demo Store Location & Hours', 'موقع المتجر وساعات العمل (تجريبي)')}
              </h2>
              <p className="section-desc" style={{ marginBottom: 24 }}>
                {t(
                  'Fictional storefront details for demonstration. Use the Contact page to view the interactive map.',
                  'تفاصيل موقع وساعات عمل افتراضية للعرض التجريبي. يمكنك معاينة الخريطة عبر صفحة اتصل بنا.'
                )}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <MapPin size={20} color="#1D6BFF" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <div>
                    <strong>{t('Address (Demo)', 'العنوان (تجريبي)')}</strong>
                    <div style={{ color: 'var(--text-secondary)' }}>
                      {t(DEMO_CONFIG.locationEn, DEMO_CONFIG.locationAr)}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <Clock size={20} color="#1D6BFF" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <div>
                    <strong>{t('Opening Hours (Demo)', 'ساعات العمل (تجريبي)')}</strong>
                    {hours.map((h) => (
                      <div key={h.days} style={{ color: 'var(--text-secondary)' }}>
                        {h.days}: {h.time}
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <Phone size={20} color="#1D6BFF" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <div>
                    <strong>{t('Phone & WhatsApp (Demo)', 'الهاتف والواتساب (تجريبي)')}</strong>
                    <div style={{ color: 'var(--text-secondary)' }} dir="ltr">
                      {DEMO_CONFIG.phoneDisplay} · {DEMO_CONFIG.whatsappDisplay}
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn-dark">
                  {t('View Map & Contact', 'الخريطة والتواصل')}
                </Link>
                <Link to="/book-repair" className="btn btn-outline">
                  {t('Book a Repair', 'احجز صيانة')}
                </Link>
              </div>
            </div>

            <div className="map-frame-wrap">
              <iframe
                title={t('Mobile Hub Demo Location Map', 'خريطة موقع موبايل هب التجريبي')}
                src={DEMO_CONFIG.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
