import React, { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface SEOHeadProps {
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ titleEn, titleAr, descEn, descAr }) => {
  const { lang } = useLanguage();

  useEffect(() => {
    const title = lang === 'ar' ? `${titleAr} | موبايل هب` : `${titleEn} | Mobile Hub`;
    const desc = lang === 'ar' ? descAr : descEn;
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', desc);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', desc);
    }
  }, [lang, titleEn, titleAr, descEn, descAr]);

  return null;
};
