import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, RotateCcw } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  DEMO_PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { SEOHead } from '../components/SEOHead';

export const ProductsPage: React.FC = () => {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as ProductCategory | 'all') || 'all';

  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>(
    PRODUCT_CATEGORIES.some((c) => c.id === initialCategory) ? initialCategory : 'all'
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category') as ProductCategory | 'all' | null;
    if (paramCat && PRODUCT_CATEGORIES.some((c) => c.id === paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: ProductCategory | 'all') => {
    setSelectedCategory(cat);
    if (cat === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_PRODUCTS.filter((p) => {
      const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.nameEn.toLowerCase().includes(q) ||
        p.nameAr.toLowerCase().includes(q) ||
        p.descEn.toLowerCase().includes(q) ||
        p.descAr.toLowerCase().includes(q) ||
        p.specsEn.toLowerCase().includes(q) ||
        p.specsAr.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <>
      <SEOHead
        titleEn="Products Catalog (Demo)"
        titleAr="كتالوج المنتجات (تجريبي)"
        descEn="Browse demo smartphones, earbuds, GaN chargers, phone cases, screen protectors, and power banks with OMR pricing."
        descAr="تصفح الهواتف الذكية والسماعات والشواحن والأغطية وواقيات الشاشة وبنوك الطاقة بأسعار تجريبية بالريال العُماني."
      />

      <section className="page-hero">
        <div className="container">
          <h1>{t('Products Catalog (Demo)', 'كتالوج المنتجات (تجريبي)')}</h1>
          <p>
            {t(
              'Explore sample smartphones and accessories across 6 categories. All prices in OMR and stock statuses are fictional demo data.',
              'استكشف الهواتف الذكية والإكسسوارات عبر ٦ فئات. جميع الأسعار بالريال العُماني وحالات التوفر بيانات تجريبية.'
            )}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="catalog-controls">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <div className="search-box">
                <Search size={18} className="search-icon" aria-hidden="true" />
                <input
                  id="product-search"
                  type="search"
                  className="search-input"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t(
                    'Search smartphones, earbuds, chargers, cases...',
                    'ابحث عن هاتف، سماعة، شاحن، غطاء...'
                  )}
                  aria-label={t('Search products', 'البحث في المنتجات')}
                />
              </div>

              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                {t(
                  `Showing ${filteredProducts.length} of ${DEMO_PRODUCTS.length} demo items`,
                  `عرض ${filteredProducts.length} من أصل ${DEMO_PRODUCTS.length} منتج تجريبي`
                )}
              </div>
            </div>

            <div className="category-pills" role="tablist" aria-label={t('Product categories', 'فئات المنتجات')}>
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  className={`filter-pill${selectedCategory === cat.id ? ' active' : ''}`}
                  onClick={() => handleCategoryChange(cat.id)}
                >
                  {t(cat.labelEn, cat.labelAr)}
                </button>
              ))}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div
              className="form-card"
              style={{ textAlign: 'center', paddingBlock: 48 }}
            >
              <h2 style={{ margin: '0 0 8px' }}>
                {t('No matching demo products found', 'لم يتم العثور على منتجات مطابقة')}
              </h2>
              <p style={{ margin: '0 0 20px', color: 'var(--text-secondary)' }}>
                {t(
                  'Try clearing your search term or switching back to All Products.',
                  'جرب مسح نص البحث أو العودة إلى جميع المنتجات.'
                )}
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setQuery('');
                  handleCategoryChange('all');
                }}
              >
                <RotateCcw size={16} aria-hidden="true" />
                <span>{t('Reset Filters', 'إعادة ضبط الفلاتر')}</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
