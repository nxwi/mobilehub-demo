import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Globe, Menu, Smartphone, X, Info } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { DEMO_CONFIG } from '../config/demo';

export const Header: React.FC = () => {
  const { lang, toggleLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems = [
    { to: '/', labelEn: 'Home', labelAr: 'الرئيسية', end: true },
    { to: '/products', labelEn: 'Products', labelAr: 'المنتجات' },
    { to: '/repair', labelEn: 'Phone Repair', labelAr: 'صيانة الهواتف' },
    { to: '/book-repair', labelEn: 'Book a Repair', labelAr: 'احجز صيانة' },
    { to: '/about', labelEn: 'About', labelAr: 'من نحن' },
    { to: '/contact', labelEn: 'Contact', labelAr: 'اتصل بنا' },
  ];

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('Skip to main content', 'انتقل إلى المحتوى الرئيسي')}
      </a>

      <div className="demo-strip" role="note">
        <div className="container demo-strip-inner">
          <span className="demo-strip-badge">
            <Info size={14} aria-hidden="true" />
            {t(
              'Demo Website — Fictional business, sample OMR prices, and demo reviews.',
              'موقع تجريبي — متجر افتراضي، أسعار تجريبية بالريال العُماني ومراجعات للعرض فقط.'
            )}
          </span>
          <span>{t(DEMO_CONFIG.locationEn, DEMO_CONFIG.locationAr)}</span>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-link" aria-label={t('Mobile Hub Home', 'موبايل هب الرئيسية')}>
            <span className="brand-mark" aria-hidden="true">
              <Smartphone size={20} />
            </span>
            <span>{t(DEMO_CONFIG.businessNameEn, DEMO_CONFIG.businessNameAr)}</span>
          </Link>

          <nav className="nav-links" aria-label={t('Primary navigation', 'التنقل الرئيسي')}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {t(item.labelEn, item.labelAr)}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="lang-btn"
              onClick={toggleLang}
              aria-label={t('Switch language to Arabic', 'تبديل اللغة إلى الإنجليزية')}
            >
              <Globe size={16} aria-hidden="true" />
              <span>{lang === 'en' ? 'العربية' : 'English'}</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={t('Toggle navigation menu', 'فتح أو إغلاق القائمة')}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <nav
          id="mobile-nav-drawer"
          className={`mobile-drawer${menuOpen ? ' open' : ''}`}
          aria-label={t('Mobile navigation', 'قائمة الجوال')}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {t(item.labelEn, item.labelAr)}
            </NavLink>
          ))}
        </nav>
      </header>
    </>
  );
};
