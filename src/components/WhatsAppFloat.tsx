import React from 'react';
import { MessageCircle } from 'lucide-react';
import { DEMO_CONFIG } from '../config/demo';
import { useLanguage } from '../i18n/LanguageContext';

export const WhatsAppFloat: React.FC = () => {
  const { t } = useLanguage();
  const message = encodeURIComponent(
    t(
      'Hello Mobile Hub (Demo), I would like to inquire about a product or phone repair.',
      'مرحباً موبايل هب (تجريبي)، أود الاستفسار عن منتج أو خدمة صيانة.'
    )
  );

  return (
    <a
      href={`https://wa.me/${DEMO_CONFIG.whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label={t('Chat on WhatsApp (Demo)', 'تواصل عبر واتساب (تجريبي)')}
    >
      <MessageCircle size={20} aria-hidden="true" />
      <span>{t('WhatsApp (Demo)', 'واتساب (تجريبي)')}</span>
    </a>
  );
};
