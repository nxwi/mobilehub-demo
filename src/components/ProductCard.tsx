import React from 'react';
import { MessageCircle } from 'lucide-react';
import type { Product } from '../data/catalog';
import { useLanguage } from '../i18n/LanguageContext';
import { DEMO_CONFIG } from '../config/demo';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { t, formatOMR } = useLanguage();

  const availabilityLabel = {
    in_stock: t('In Stock (Demo)', 'متوفر (تجريبي)'),
    low_stock: t('Low Stock (Demo)', 'كمية محدودة (تجريبي)'),
    preorder: t('Demo Pre-order', 'طلب مسبق (تجريبي)'),
  }[product.availability];

  const name = t(product.nameEn, product.nameAr);
  const waText = encodeURIComponent(
    t(
      `Hello Mobile Hub (Demo), I'm interested in: ${product.nameEn} (${formatOMR(product.priceOMR)}).`,
      `مرحباً موبايل هب (تجريبي)، أود الاستفسار عن: ${product.nameAr} (${formatOMR(product.priceOMR)}).`
    )
  );

  return (
    <article className="card">
      <div className="product-visual-box">
        {product.badgeEn && (
          <span className="product-badge">{t(product.badgeEn, product.badgeAr || product.badgeEn)}</span>
        )}
        <ProductVisual type={product.visual} alt={name} />
      </div>

      <div className="card-body">
        <span className={`availability-pill availability-${product.availability}`}>
          {availabilityLabel}
        </span>

        <h3 className="product-title">{name}</h3>
        <div className="product-specs">{t(product.specsEn, product.specsAr)}</div>
        <p className="product-desc">{t(product.descEn, product.descAr)}</p>

        <div className="product-footer">
          <span className="price-omr">{formatOMR(product.priceOMR)}</span>
          <a
            href={`https://wa.me/${DEMO_CONFIG.whatsappNumber}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>{t('Inquire', 'استفسار')}</span>
          </a>
        </div>
      </div>
    </article>
  );
};
