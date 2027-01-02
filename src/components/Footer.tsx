import React from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, MapPin, Phone, Clock } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { DEMO_CONFIG } from '../config/demo';

export const Footer: React.FC = () => {
  const { lang, t } = useLanguage();
  const hours = lang === 'ar' ? DEMO_CONFIG.hoursAr : DEMO_CONFIG.hoursEn;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-link" style={{ color: '#FFFFFF', marginBottom: 12 }}>
              <span className="brand-mark" style={{ background: '#1D6BFF' }} aria-hidden="true">
                <Smartphone size={20} />
              </span>
              <span>{t(DEMO_CONFIG.businessNameEn, DEMO_CONFIG.businessNameAr)}</span>
            </Link>
            <p style={{ margin: '10px 0 0', maxWidth: '34ch', fontSize: '0.9rem' }}>
              {t(
                'Everything Mobile. All in One Place. A fictional demo storefront showcasing smartphones, curated accessories, and precision repair.',
                'كل ما يخص الهواتف. في مكان واحد. واجهة متجر تجريبية تعرض الهواتف الذكية والإكسسوارات وخدمات الصيانة.'
              )}
            </p>
          </div>

          <div>
            <h3 className="footer-title">{t('Explore', 'تصفح')}</h3>
            <ul className="footer-links">
              <li><Link to="/">{t('Home', 'الرئيسية')}</Link></li>
              <li><Link to="/products">{t('Products', 'المنتجات')}</Link></li>
              <li><Link to="/repair">{t('Phone Repair', 'صيانة الهواتف')}</Link></li>
              <li><Link to="/book-repair">{t('Book a Repair', 'احجز صيانة')}</Link></li>
              <li><Link to="/about">{t('About', 'من نحن')}</Link></li>
              <li><Link to="/contact">{t('Contact', 'اتصل بنا')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">{t('Repair Lab (Demo)', 'مختبر الصيانة (تجريبي)')}</h3>
            <ul className="footer-links">
              <li><Link to="/repair">{t('Screen Replacement', 'استبدال الشاشة')}</Link></li>
              <li><Link to="/repair">{t('Battery Replacement', 'استبدال البطارية')}</Link></li>
              <li><Link to="/repair">{t('Charging Port Repair', 'إصلاح منفذ الشحن')}</Link></li>
              <li><Link to="/repair">{t('Camera & Audio Repair', 'إصلاح الكاميرا والصوت')}</Link></li>
              <li><Link to="/repair">{t('Software Troubleshooting', 'أعطال البرمجيات')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">{t('Demo Store Info', 'معلومات المتجر التجريبي')}</h3>
            <ul className="footer-links">
              <li style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <MapPin size={16} style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                <span>{t(DEMO_CONFIG.locationEn, DEMO_CONFIG.locationAr)}</span>
              </li>
              <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Phone size={16} style={{ flexShrink: 0 }} aria-hidden="true" />
                <span dir="ltr">{DEMO_CONFIG.phoneDisplay}</span>
              </li>
              {hours.map((h) => (
                <li key={h.days} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <Clock size={16} style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                  <span>{h.days}: {h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            {t(
              '© 2026 Mobile Hub (Demo Project). All prices, reviews, and contacts are fictional.',
              '© ٢٠٢٦ موبايل هب (مشروع تجريبي). جميع الأسعار والمراجعات وبيانات التواصل افتراضية.'
            )}
          </span>
          <span>{t('Currency: OMR (Omani Rial)', 'العملة: ريال عُماني (OMR)')}</span>
          <span>
            {t('Website concept by ', 'فكرة الموقع: ')}
            <a
              href="https://naswih.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#FFFFFF', textDecoration: 'underline', textUnderlineOffset: 3 }}
            >
              Naswih
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};
