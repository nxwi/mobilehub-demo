import React from 'react';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { DEMO_CONFIG } from '../config/demo';
import { SEOHead } from '../components/SEOHead';

export const ContactPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const hours = lang === 'ar' ? DEMO_CONFIG.hoursAr : DEMO_CONFIG.hoursEn;

  const waMessage = encodeURIComponent(
    t(
      'Hello Mobile Hub (Demo), I have a question about your store.',
      'مرحباً موبايل هب (تجريبي)، لدي استفسار حول المتجر.'
    )
  );

  return (
    <>
      <SEOHead
        titleEn="Contact & Demo Location"
        titleAr="اتصل بنا والموقع التجريبي"
        descEn="Contact Mobile Hub demo storefront via WhatsApp, placeholder phone, Instagram, and view our demo Muscat map."
        descAr="تواصل مع متجر موبايل هب التجريبي عبر واتساب والهاتف وإنستغرام وشاهد الخريطة التجريبية."
      />

      <section className="page-hero">
        <div className="container">
          <h1>{t('Contact Us (Demo)', 'اتصل بنا (تجريبي)')}</h1>
          <p>
            {t(
              'All phone numbers, social handles, opening hours, and map pins below are fictional placeholders for this demo.',
              'جميع أرقام الهواتف والحسابات وساعات العمل والموقع على الخريطة بيانات افتراضية لهذا العرض التجريبي.'
            )}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="feature-card">
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <Phone size={22} color="#1D6BFF" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <div>
                    <h2 style={{ margin: '0 0 4px', fontSize: '1.08rem' }}>
                      {t('Phone Number (Demo Placeholder)', 'رقم الهاتف (تجريبي)')}
                    </h2>
                    <p style={{ margin: 0, color: 'var(--text-secondary)' }} dir="ltr">
                      {DEMO_CONFIG.phoneDisplay}
                    </p>
                  </div>
                </div>
              </div>

              <div className="feature-card">
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <MessageCircle size={22} color="#128C4A" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <div style={{ flex: 1 }}>
                    <h2 style={{ margin: '0 0 4px', fontSize: '1.08rem' }}>
                      {t('WhatsApp Contact (Demo)', 'التواصل عبر واتساب (تجريبي)')}
                    </h2>
                    <p style={{ margin: '0 0 12px', color: 'var(--text-secondary)' }} dir="ltr">
                      {DEMO_CONFIG.whatsappDisplay}
                    </p>
                    <a
                      href={`https://wa.me/${DEMO_CONFIG.whatsappNumber}?text=${waMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <MessageCircle size={16} aria-hidden="true" />
                      <span>{t('Message on WhatsApp', 'مراسلة عبر واتساب')}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="feature-card">
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <Clock size={22} color="#1D6BFF" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <div>
                    <h2 style={{ margin: '0 0 6px', fontSize: '1.08rem' }}>
                      {t('Opening Hours (Demo)', 'ساعات العمل (تجريبي)')}
                    </h2>
                    {hours.map((h) => (
                      <div key={h.days} style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                        <strong>{h.days}:</strong> {h.time}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="feature-card">
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1D6BFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: 0, marginTop: 2 }}
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <div>
                    <h2 style={{ margin: '0 0 4px', fontSize: '1.08rem' }}>
                      {t('Instagram (Placeholder)', 'إنستغرام (تجريبي)')}
                    </h2>
                    <a
                      href={DEMO_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--blue-700)', fontWeight: 600 }}
                      dir="ltr"
                    >
                      {DEMO_CONFIG.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="form-card" style={{ padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <MapPin size={20} color="#1D6BFF" aria-hidden="true" />
                  <h2 style={{ margin: 0, fontSize: '1.15rem' }}>
                    {t('Demo Store Location', 'موقع المتجر التجريبي')}
                  </h2>
                </div>
                <p style={{ margin: '0 0 16px', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {t(DEMO_CONFIG.locationEn, DEMO_CONFIG.locationAr)}
                </p>
                <div className="map-frame-wrap">
                  <iframe
                    title={t('Google Maps Demo Location', 'خريطة جوجل للموقع التجريبي')}
                    src={DEMO_CONFIG.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
