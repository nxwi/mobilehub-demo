import React from 'react';
import type { ProductVisualType } from '../data/catalog';

export const HeroDeviceShowcase: React.FC = () => (
  <svg
    viewBox="0 0 460 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Mobile Hub flagship smartphone and wireless audio studio showcase"
    style={{ width: '100%', maxWidth: 440, height: 'auto' }}
  >
    <defs>
      <radialGradient id="heroGlow" cx="50%" cy="48%" r="50%">
        <stop offset="0%" stopColor="#1D6BFF" stopOpacity="0.34" />
        <stop offset="100%" stopColor="#050B1A" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="titaniumFrame" x1="140" y1="30" x2="330" y2="380" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#94A3B8" />
        <stop offset="50%" stopColor="#334155" />
        <stop offset="100%" stopColor="#64748B" />
      </linearGradient>
      <linearGradient id="oledScreen" x1="160" y1="45" x2="310" y2="365" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0B193D" />
        <stop offset="45%" stopColor="#153B8A" />
        <stop offset="100%" stopColor="#071028" />
      </linearGradient>
      <linearGradient id="glassReflection" x1="160" y1="40" x2="290" y2="260" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Ambient Studio Glow */}
    <circle cx="235" cy="205" r="190" fill="url(#heroGlow)" />

    {/* Back Secondary Device (Sleek Navy) */}
    <g transform="translate(-26, 22) rotate(-7 230 210)">
      <rect x="132" y="48" width="166" height="328" rx="28" fill="#0F1D3E" stroke="#334155" strokeWidth="3" />
      {/* Camera Island */}
      <rect x="148" y="64" width="66" height="72" rx="16" fill="#091228" stroke="#1E293B" strokeWidth="1.5" />
      <circle cx="168" cy="84" r="12" fill="#020617" stroke="#475569" strokeWidth="2" />
      <circle cx="168" cy="84" r="5" fill="#1D6BFF" fillOpacity="0.65" />
      <circle cx="196" cy="100" r="12" fill="#020617" stroke="#475569" strokeWidth="2" />
      <circle cx="196" cy="100" r="5" fill="#38BDF8" fillOpacity="0.5" />
      <circle cx="168" cy="116" r="11" fill="#020617" stroke="#475569" strokeWidth="2" />
    </g>

    {/* Front Flagship Phone */}
    <g transform="translate(28, 0)">
      <rect x="145" y="34" width="184" height="352" rx="32" fill="url(#titaniumFrame)" />
      <rect x="150" y="39" width="174" height="342" rx="28" fill="#030712" />
      <rect x="156" y="46" width="162" height="328" rx="23" fill="url(#oledScreen)" />

      {/* Dynamic Screen UI Wave */}
      <path
        d="M156 220 C205 170, 260 270, 318 195 L318 351 C318 363, 307 374, 295 374 L179 374 C167 374, 156 363, 156 351 Z"
        fill="#1D6BFF"
        fillOpacity="0.28"
      />
      <circle cx="237" cy="175" r="46" fill="#3B82F6" fillOpacity="0.22" />
      <circle cx="237" cy="175" r="24" stroke="#60A5FA" strokeWidth="2" strokeOpacity="0.7" />
      <path d="M229 175 L235 181 L246 168" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Pill Cutout */}
      <rect x="213" y="56" width="48" height="12" rx="6" fill="#030712" />
      <circle cx="249" cy="62" r="3" fill="#1E3A8A" />

      {/* Specular Glass Highlight */}
      <path
        d="M168 46 L260 46 L185 240 L156 240 L156 69 C156 56, 161 46, 168 46 Z"
        fill="url(#glassReflection)"
      />
    </g>

    {/* Floating Earbuds Case Accent */}
    <g transform="translate(36, 260)">
      <rect x="0" y="0" width="84" height="84" rx="22" fill="#0B152E" stroke="#3B82F6" strokeWidth="2" />
      <rect x="14" y="24" width="56" height="4" rx="2" fill="#1E293B" />
      <circle cx="42" cy="48" r="4" fill="#1D6BFF" />
    </g>
  </svg>
);

export const ProductVisual: React.FC<{ type: ProductVisualType; alt: string }> = ({ type, alt }) => {
  switch (type) {
    case 'phone-titanium':
    case 'phone-navy':
    case 'phone-silver': {
      const bodyColor =
        type === 'phone-titanium' ? '#64748B' : type === 'phone-navy' ? '#132554' : '#CBD5E1';
      const screenAccent =
        type === 'phone-titanium' ? '#1D6BFF' : type === 'phone-navy' ? '#38BDF8' : '#2563EB';
      return (
        <svg viewBox="0 0 220 165" fill="none" role="img" aria-label={alt} style={{ width: 170, height: 130 }}>
          <ellipse cx="110" cy="148" rx="62" ry="9" fill="#0A142D" fillOpacity="0.12" />
          {/* Back */}
          <rect x="48" y="18" width="66" height="124" rx="14" fill={bodyColor} stroke="#0F172A" strokeOpacity="0.2" strokeWidth="2" />
          <rect x="56" y="26" width="28" height="32" rx="8" fill="#0B152E" />
          <circle cx="65" cy="35" r="4.5" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.2" />
          <circle cx="76" cy="42" r="4.5" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.2" />
          <circle cx="65" cy="49" r="4.5" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.2" />
          {/* Front */}
          <rect x="96" y="12" width="72" height="132" rx="16" fill="#0A142D" stroke={bodyColor} strokeWidth="3" />
          <rect x="102" y="18" width="60" height="120" rx="12" fill="#0F1D3E" />
          <circle cx="132" cy="78" r="22" fill={screenAccent} fillOpacity="0.28" />
          <rect x="120" y="23" width="24" height="5" rx="2.5" fill="#020617" />
        </svg>
      );
    }

    case 'earbuds-pro':
      return (
        <svg viewBox="0 0 220 165" fill="none" role="img" aria-label={alt} style={{ width: 170, height: 130 }}>
          <ellipse cx="110" cy="145" rx="60" ry="9" fill="#0A142D" fillOpacity="0.12" />
          {/* Case */}
          <rect x="65" y="42" width="90" height="94" rx="26" fill="#0A142D" />
          <rect x="65" y="42" width="90" height="36" rx="18" fill="#162854" />
          <circle cx="110" cy="98" r="4" fill="#1D6BFF" />
          {/* Left Earbud */}
          <rect x="40" y="54" width="18" height="36" rx="9" fill="#1E293B" />
          <circle cx="49" cy="54" r="11" fill="#0A142D" stroke="#60A5FA" strokeWidth="2" />
          {/* Right Earbud */}
          <rect x="162" y="54" width="18" height="36" rx="9" fill="#1E293B" />
          <circle cx="171" cy="54" r="11" fill="#0A142D" stroke="#60A5FA" strokeWidth="2" />
        </svg>
      );

    case 'headphones-studio':
      return (
        <svg viewBox="0 0 220 165" fill="none" role="img" aria-label={alt} style={{ width: 170, height: 130 }}>
          <ellipse cx="110" cy="146" rx="58" ry="8" fill="#0A142D" fillOpacity="0.12" />
          <path d="M58 92 C58 46, 162 46, 162 92" stroke="#0A142D" strokeWidth="12" strokeLinecap="round" />
          <path d="M62 88 C62 50, 158 50, 158 88" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="44" y="84" width="28" height="48" rx="14" fill="#0F1D3E" stroke="#475569" strokeWidth="2" />
          <rect x="148" y="84" width="28" height="48" rx="14" fill="#0F1D3E" stroke="#475569" strokeWidth="2" />
        </svg>
      );

    case 'charger-gan':
      return (
        <svg viewBox="0 0 220 165" fill="none" role="img" aria-label={alt} style={{ width: 170, height: 130 }}>
          <ellipse cx="110" cy="144" rx="54" ry="8" fill="#0A142D" fillOpacity="0.12" />
          <rect x="68" y="32" width="84" height="98" rx="16" fill="#0A142D" />
          <rect x="78" y="42" width="64" height="78" rx="10" fill="#132554" />
          <rect x="94" y="60" width="32" height="10" rx="5" fill="#1D6BFF" />
          <rect x="94" y="80" width="32" height="10" rx="5" fill="#60A5FA" />
          <text x="110" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">65W GaN</text>
        </svg>
      );

    case 'cable-braided':
      return (
        <svg viewBox="0 0 220 165" fill="none" role="img" aria-label={alt} style={{ width: 170, height: 130 }}>
          <circle cx="110" cy="82" r="46" stroke="#0A142D" strokeWidth="10" />
          <circle cx="110" cy="82" r="46" stroke="#3B82F6" strokeWidth="3" strokeDasharray="6 6" />
          <rect x="52" y="114" width="26" height="16" rx="4" fill="#1D6BFF" />
          <rect x="142" y="114" width="26" height="16" rx="4" fill="#1D6BFF" />
          <rect x="42" y="118" width="12" height="8" rx="2" fill="#94A3B8" />
          <rect x="166" y="118" width="12" height="8" rx="2" fill="#94A3B8" />
        </svg>
      );

    case 'case-aramid':
    case 'case-silicone':
      return (
        <svg viewBox="0 0 220 165" fill="none" role="img" aria-label={alt} style={{ width: 170, height: 130 }}>
          <ellipse cx="110" cy="148" rx="44" ry="8" fill="#0A142D" fillOpacity="0.12" />
          <rect
            x="72"
            y="18"
            width="76"
            height="124"
            rx="16"
            fill={type === 'case-aramid' ? '#1E293B' : '#0F244D'}
            stroke="#3B82F6"
            strokeWidth="2"
          />
          <rect x="82" y="28" width="28" height="30" rx="7" fill="#050B1A" />
          <circle cx="110" cy="86" r="18" stroke="#60A5FA" strokeWidth="4" />
          <rect x="108" y="108" width="4" height="14" rx="2" fill="#60A5FA" />
        </svg>
      );

    case 'protector-sapphire':
    case 'protector-privacy':
      return (
        <svg viewBox="0 0 220 165" fill="none" role="img" aria-label={alt} style={{ width: 170, height: 130 }}>
          <rect
            x="72"
            y="18"
            width="76"
            height="124"
            rx="14"
            fill={type === 'protector-privacy' ? '#0F172A' : '#DBEAFE'}
            fillOpacity={type === 'protector-privacy' ? 0.85 : 0.75}
            stroke="#1D6BFF"
            strokeWidth="2.5"
          />
          <path d="M84 32 L130 32 L90 120 L82 120 Z" fill="#FFFFFF" fillOpacity="0.35" />
          <rect x="98" y="24" width="24" height="4" rx="2" fill="#64748B" />
        </svg>
      );

    case 'powerbank-slim':
    case 'powerbank-20k':
      return (
        <svg viewBox="0 0 220 165" fill="none" role="img" aria-label={alt} style={{ width: 170, height: 130 }}>
          <ellipse cx="110" cy="146" rx="52" ry="8" fill="#0A142D" fillOpacity="0.12" />
          <rect x="66" y="24" width="88" height="114" rx="14" fill="#0A142D" />
          <rect x="74" y="32" width="72" height="98" rx="9" fill="#132554" />
          {type === 'powerbank-slim' ? (
            <circle cx="110" cy="82" r="22" stroke="#1D6BFF" strokeWidth="4" />
          ) : (
            <>
              <rect x="88" y="48" width="44" height="24" rx="5" fill="#050B1A" />
              <text x="110" y="64" textAnchor="middle" fill="#60A5FA" fontSize="12" fontWeight="700">100%</text>
            </>
          )}
        </svg>
      );
  }
};
