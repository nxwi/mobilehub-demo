import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Copy,
  MessageCircle,
  ShieldAlert,
  Trash2,
  Upload,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { DEVICE_BRANDS, REPAIR_SERVICES } from '../data/repairs';
import { DEMO_CONFIG } from '../config/demo';
import { SEOHead } from '../components/SEOHead';

interface FormErrors {
  customerName?: string;
  phone?: string;
  deviceBrand?: string;
  deviceModel?: string;
  repairIssue?: string;
  preferredDate?: string;
  photo?: string;
}

export const BookRepairPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const todayISO = new Date().toISOString().split('T')[0];

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deviceBrand, setDeviceBrand] = useState(DEVICE_BRANDS[0]);
  const [deviceModel, setDeviceModel] = useState('');
  const [repairIssue, setRepairIssue] = useState(REPAIR_SERVICES[0].issueKey);
  const [preferredDate, setPreferredDate] = useState(todayISO);
  const [notes, setNotes] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const issueParam = searchParams.get('issue');
    if (issueParam) {
      const matched = REPAIR_SERVICES.find(
        (s) => s.issueKey.toLowerCase() === issueParam.toLowerCase()
      );
      if (matched) setRepairIssue(matched.issueKey);
    }
  }, [searchParams]);

  useEffect(() => {
    return () => {
      if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl);
    };
  }, [photoPreviewUrl]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        photo: t('Please select a valid image file (JPG, PNG, WebP).', 'يرجى اختيار ملف صورة صالح.'),
      }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        photo: t('Image must be 5 MB or smaller.', 'يجب أن لا يتجاوز حجم الصورة ٥ ميجابايت.'),
      }));
      return;
    }

    if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl);
    setPhotoFile(file);
    setPhotoPreviewUrl(URL.createObjectURL(file));
    setErrors((prev) => ({ ...prev, photo: undefined }));
  };

  const clearPhoto = () => {
    if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl);
    setPhotoFile(null);
    setPhotoPreviewUrl(null);
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (customerName.trim().length < 2) {
      nextErrors.customerName = t(
        'Please enter your name (at least 2 characters).',
        'يرجى إدخال الاسم (حرفان على الأقل).'
      );
    }

    const cleanedPhone = phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{8,15}$/.test(cleanedPhone)) {
      nextErrors.phone = t(
        'Enter a valid phone number (8–15 digits, e.g. +968 9000 0000).',
        'أدخل رقم هاتف صالح (٨ إلى ١٥ رقماً، مثال: +968 9000 0000).'
      );
    }

    if (!deviceBrand) {
      nextErrors.deviceBrand = t('Please select a device brand.', 'يرجى اختيار الشركة المصنعة.');
    }

    if (deviceModel.trim().length < 2) {
      nextErrors.deviceModel = t(
        'Please enter your device model (e.g. iPhone 15 Pro, Galaxy S24).',
        'يرجى إدخال طراز الجهاز (مثال: iPhone 15 Pro).'
      );
    }

    if (!repairIssue) {
      nextErrors.repairIssue = t('Please select a repair issue.', 'يرجى اختيار نوع العطل.');
    }

    if (!preferredDate || preferredDate < todayISO) {
      nextErrors.preferredDate = t(
        'Please choose today or a future date.',
        'يرجى اختيار تاريخ اليوم أو تاريخ قادم.'
      );
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const issueObj = REPAIR_SERVICES.find((s) => s.issueKey === repairIssue);
    const issueLabel = issueObj ? t(issueObj.titleEn, issueObj.titleAr) : repairIssue;

    const msg =
      lang === 'ar'
        ? [
            `مرحباً ${DEMO_CONFIG.businessNameAr} (حجز تجريبي)`,
            `الاسم: ${customerName.trim()}`,
            `رقم الهاتف: ${phone.trim()}`,
            `الجهاز: ${deviceBrand} ${deviceModel.trim()}`,
            `نوع الصيانة: ${issueLabel}`,
            `التاريخ المفضل: ${preferredDate}`,
            notes.trim() ? `ملاحظات إضافية: ${notes.trim()}` : null,
            photoFile
              ? `صورة مرفقة: ${photoFile.name} (يرجى إرسالها في محادثة واتساب)`
              : null,
          ]
            .filter(Boolean)
            .join('\n')
        : [
            `Hello ${DEMO_CONFIG.businessNameEn} (Demo Repair Booking)`,
            `Name: ${customerName.trim()}`,
            `Phone: ${phone.trim()}`,
            `Device: ${deviceBrand} ${deviceModel.trim()}`,
            `Repair Issue: ${issueLabel}`,
            `Preferred Date: ${preferredDate}`,
            notes.trim() ? `Notes: ${notes.trim()}` : null,
            photoFile
              ? `Photo attached: ${photoFile.name} (please attach directly in WhatsApp chat)`
              : null,
          ]
            .filter(Boolean)
            .join('\n');

    setSubmittedMessage(msg);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const waHref = submittedMessage
    ? `https://wa.me/${DEMO_CONFIG.whatsappNumber}?text=${encodeURIComponent(submittedMessage)}`
    : '#';

  return (
    <>
      <SEOHead
        titleEn="Book a Repair (Demo)"
        titleAr="حجز صيانة هاتف (تجريبي)"
        descEn="Schedule a phone repair with Mobile Hub. Submit device details and prepare an instant WhatsApp booking summary."
        descAr="احجز موعد صيانة لهاتفك مع موبايل هب وجهز رسالة حجز فورية عبر واتساب."
      />

      <section className="page-hero">
        <div className="container">
          <h1>{t('Book a Repair (Demo)', 'احجز صيانة هاتف (تجريبي)')}</h1>
          <p>
            {t(
              'Fill in your device details below to validate and prepare a ready-to-send WhatsApp booking message for our demo number.',
              'أدخل تفاصيل جهازك أدناه للتحقق وتجهيز رسالة حجز فورية عبر واتساب لرقم العرض التجريبي.'
            )}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          {submittedMessage ? (
            <div className="form-card" role="status" aria-live="polite">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--success-text)', marginBottom: 12 }}>
                <CheckCircle2 size={24} aria-hidden="true" />
                <h2 style={{ margin: 0, fontSize: '1.35rem' }}>
                  {t('WhatsApp Booking Message Ready (Demo)', 'رسالة الحجز عبر واتساب جاهزة (تجريبي)')}
                </h2>
              </div>
              <p style={{ color: 'var(--text-secondary)', marginTop: 0 }}>
                {t(
                  `Prepared for configurable demo WhatsApp number: ${DEMO_CONFIG.whatsappDisplay}.`,
                  `تم تجهيز الرسالة لرقم الواتساب التجريبي: ${DEMO_CONFIG.whatsappDisplay}.`
                )}
              </p>

              <div className="wa-preview-box" style={{ marginBottom: 20 }}>
                {submittedMessage}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>{t('Open in WhatsApp', 'إرسال عبر واتساب')}</span>
                </a>

                <button type="button" className="btn btn-outline" onClick={handleCopy}>
                  <Copy size={16} aria-hidden="true" />
                  <span>{copied ? t('Copied!', 'تم النسخ!') : t('Copy Message', 'نسخ الرسالة')}</span>
                </button>

                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => setSubmittedMessage(null)}
                >
                  {t('Edit Booking Details', 'تعديل بيانات الحجز')}
                </button>
              </div>
            </div>
          ) : (
            <form className="form-card" onSubmit={handleSubmit} noValidate>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--blue-50)',
                  color: 'var(--navy-900)',
                  fontSize: '0.875rem',
                  marginBottom: 22,
                }}
              >
                <ShieldAlert size={18} color="#1D6BFF" style={{ flexShrink: 0 }} aria-hidden="true" />
                <span>
                  {t(
                    'Privacy notice: Do not enter device passcodes, passwords, or sensitive account details.',
                    'تنبيه الخصوصية: يرجى عدم إدخال رموز القفل أو كلمات المرور أو أي بيانات حسابات حساسة.'
                  )}
                </span>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="customerName" className="form-label">
                    {t('Customer Name *', 'اسم العميل *')}
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    className={`form-control${errors.customerName ? ' has-error' : ''}`}
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t('e.g. Khalid Al-Harthi', 'مثال: خالد الحارثي')}
                    required
                  />
                  {errors.customerName && <span className="field-error">{errors.customerName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">
                    {t('Phone Number *', 'رقم الهاتف *')}
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    dir="ltr"
                    className={`form-control${errors.phone ? ' has-error' : ''}`}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+968 9000 0000"
                    required
                  />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="deviceBrand" className="form-label">
                    {t('Device Brand *', 'العلامة التجارية للجهاز *')}
                  </label>
                  <select
                    id="deviceBrand"
                    className={`form-control${errors.deviceBrand ? ' has-error' : ''}`}
                    value={deviceBrand}
                    onChange={(e) => setDeviceBrand(e.target.value)}
                  >
                    {DEVICE_BRANDS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                  {errors.deviceBrand && <span className="field-error">{errors.deviceBrand}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="deviceModel" className="form-label">
                    {t('Device Model *', 'طراز الجهاز *')}
                  </label>
                  <input
                    id="deviceModel"
                    type="text"
                    className={`form-control${errors.deviceModel ? ' has-error' : ''}`}
                    value={deviceModel}
                    onChange={(e) => setDeviceModel(e.target.value)}
                    placeholder={t('e.g. iPhone 15 Pro / Galaxy S24', 'مثال: iPhone 15 Pro / Galaxy S24')}
                    required
                  />
                  {errors.deviceModel && <span className="field-error">{errors.deviceModel}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="repairIssue" className="form-label">
                    {t('Repair Issue *', 'نوع العطل *')}
                  </label>
                  <select
                    id="repairIssue"
                    className={`form-control${errors.repairIssue ? ' has-error' : ''}`}
                    value={repairIssue}
                    onChange={(e) => setRepairIssue(e.target.value)}
                  >
                    {REPAIR_SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.issueKey}>
                        {t(svc.titleEn, svc.titleAr)}
                      </option>
                    ))}
                    <option value="Other">{t('Other Hardware / Diagnostic', 'عطل آخر / فحص عام')}</option>
                  </select>
                  {errors.repairIssue && <span className="field-error">{errors.repairIssue}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="preferredDate" className="form-label">
                    {t('Preferred Date *', 'التاريخ المفضل *')}
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    min={todayISO}
                    className={`form-control${errors.preferredDate ? ' has-error' : ''}`}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    required
                  />
                  {errors.preferredDate && <span className="field-error">{errors.preferredDate}</span>}
                </div>

                <div className="form-group full">
                  <label htmlFor="notes" className="form-label">
                    {t('Additional Notes (Optional)', 'ملاحظات إضافية (اختياري)')}
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    className="form-control"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t(
                      'Describe symptoms (e.g., screen flickers after drop, battery drains below 20%).',
                      'صف المشكلة باختصار (مثال: الشاشة ترمش بعد السقوط، أو البطارية تنفد بسرعة).'
                    )}
                  />
                </div>

                <div className="form-group full">
                  <label htmlFor="photoUpload" className="form-label">
                    {t('Optional Photo Upload (Device Damage)', 'رفع صورة اختيارية (حالة الجهاز)')}
                  </label>
                  <div className="upload-zone">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                      <label htmlFor="photoUpload" className="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>
                        <Upload size={15} aria-hidden="true" />
                        <span>{t('Choose Image', 'اختر صورة')}</span>
                      </label>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {t('JPG, PNG, or WebP up to 5 MB (previewed locally only)', 'JPG أو PNG بحد أقصى ٥ ميجابايت (معاينة محلية فقط)')}
                      </span>
                    </div>
                    <input
                      id="photoUpload"
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      style={{ display: 'none' }}
                    />
                    {errors.photo && <span className="field-error">{errors.photo}</span>}

                    {photoFile && photoPreviewUrl && (
                      <div className="upload-preview">
                        <img src={photoPreviewUrl} alt={t('Uploaded device preview', 'معاينة صورة الجهاز')} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 600, fontSize: '0.88rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {photoFile.name}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            {(photoFile.size / 1024).toFixed(0)} KB
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={clearPhoto}
                          aria-label={t('Remove photo', 'إزالة الصورة')}
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end' }}>
                <button type="submit" className="btn btn-primary">
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>{t('Prepare WhatsApp Booking', 'تجهيز الحجز عبر واتساب')}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
};
