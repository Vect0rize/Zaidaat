import React from 'react';

export default function ServiceIcon({ name, size = 26 }) {
  const s = size;
  switch (name) {
    case 'HardHat':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path d="M5 19C5 12.925 9.925 8 16 8C22.075 8 27 12.925 27 19H5Z" fill="#EA580C" />
          <path d="M13 8.5C13 7.672 13.672 7 14.5 7H17.5C18.328 7 19 7.672 19 8.5V15H13V8.5Z" fill="#FB923C" />
          <rect x="3" y="18.5" width="26" height="4" rx="2" fill="#C2410C" />
        </svg>
      );
    case 'Hammer':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path d="M6 20L17 14L26 19L15 25L6 20Z" fill="#D97706" />
          <path d="M17 14L26 19V22L15 28L6 23V20L15 25L26 19" fill="#B45309" />
          <rect x="19" y="6" width="3.5" height="12" rx="1.5" transform="rotate(35 19 6)" fill="#78716C" />
          <rect x="15" y="4.5" width="9" height="4" rx="1.5" transform="rotate(35 15 4.5)" fill="#374151" />
        </svg>
      );
    case 'PaintRoller':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect x="6" y="6" width="17" height="7" rx="2.5" fill="#DC2626" />
          <rect x="6" y="6" width="17" height="3" rx="1.5" fill="#F87171" />
          <path d="M23 9.5H26V16L16 18V21" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="14" y="20" width="4" height="7.5" rx="1.5" fill="#1E293B" />
        </svg>
      );
    case 'Zap':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect x="5" y="5" width="22" height="22" rx="7" fill="#111827" />
          <path d="M17.5 8L10.5 17.5H16L14.5 24L21.5 14.5H16L17.5 8Z" fill="#FACC15" />
        </svg>
      );
    case 'Droplets':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path d="M22.5 10C22.5 10 27 15.2 27 18.5C27 21 24.985 23 22.5 23C20.015 23 18 21 18 18.5C18 15.2 22.5 10 22.5 10Z" fill="#0284C7" />
          <path d="M7 22L15 14" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="16.5" cy="12.5" r="4" fill="#94A3B8" />
          <circle cx="16.5" cy="12.5" r="1.8" fill="#FFFFFF" />
        </svg>
      );
    case 'Grid3x3':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect x="5" y="18" width="10" height="5" rx="1" fill="#EA580C" />
          <rect x="17" y="18" width="10" height="5" rx="1" fill="#C2410C" />
          <rect x="10" y="12" width="11" height="5" rx="1" fill="#F97316" />
          <path d="M18 7L24 11L21 13L15 9L18 7Z" fill="#64748B" />
        </svg>
      );
    case 'Compass':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect x="5" y="5" width="22" height="22" rx="6" fill="#1D4ED8" />
          <path d="M16 9L10.5 23M16 9L21.5 23" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="16" cy="9.5" r="2" fill="#FFFFFF" />
          <path d="M12 18H20" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'Sofa':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect x="8" y="9" width="16" height="10" rx="3" fill="#9A3412" />
          <rect x="6" y="15" width="20" height="7" rx="2.5" fill="#C2410C" />
          <rect x="5" y="13" width="4" height="9" rx="1.5" fill="#7C2D12" />
          <rect x="23" y="13" width="4" height="9" rx="1.5" fill="#7C2D12" />
          <rect x="8" y="22" width="2.5" height="3.5" rx="1" fill="#451A03" />
          <rect x="21.5" y="22" width="2.5" height="3.5" rx="1" fill="#451A03" />
        </svg>
      );
    case 'Wind':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect x="4" y="8" width="24" height="10" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
          <rect x="7" y="14" width="18" height="2" rx="1" fill="#334155" />
          <path d="M10 21C10 22.5 9 23.5 9 25M16 21C16 22.5 15 23.5 15 25M22 21C22 22.5 21 23.5 21 25" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'UtensilsCrossed':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect x="5" y="7" width="22" height="8" rx="2" fill="#D97706" />
          <rect x="5" y="17" width="10" height="8" rx="2" fill="#92400E" />
          <rect x="17" y="17" width="10" height="8" rx="2" fill="#B45309" />
          <circle cx="10" cy="20" r="1" fill="#FEF3C7" />
          <circle cx="22" cy="20" r="1" fill="#FEF3C7" />
        </svg>
      );
    case 'Sparkles':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path d="M16 5L18.5 12.5L26 15L18.5 17.5L16 25L13.5 17.5L6 15L13.5 12.5L16 5Z" fill="#0EA5E9" />
          <circle cx="24" cy="8" r="2.2" fill="#FACC15" />
        </svg>
      );
    case 'ShieldCheck':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path d="M16 5L26 9V16C26 21.5 21.7 25.8 16 27.5C10.3 25.8 6 21.5 6 16V9L16 5Z" fill="#0F766E" />
          <path d="M12 16L15 19L21 13" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'FileCheck2':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect x="7" y="5" width="16" height="22" rx="3" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="1.5" />
          <path d="M11 11H19M11 15H16" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" />
          <circle cx="21" cy="21" r="5" fill="#10B981" />
          <path d="M19 21L20.5 22.5L23.5 19.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'Wrench':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect x="7" y="6" width="18" height="20" rx="5" fill="#1E293B" />
          <rect x="10" y="10" width="12" height="7" rx="2" fill="#38BDF8" />
          <circle cx="24" cy="22" r="3" fill="#FACC15" />
        </svg>
      );
    case 'Waves':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="10" fill="#0284C7" />
          <path d="M9 16C11 14 13 18 16 16C19 14 21 18 23 16" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M10 20C12 18.5 14 21.5 16 20C18 18.5 20 21.5 22 20" stroke="#BAE6FD" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'Sun':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="6" fill="#F59E0B" />
          <path d="M16 5V8M16 24V27M5 16H8M24 16H27M8.2 8.2L10.3 10.3M21.7 21.7L23.8 23.8M23.8 8.2L21.7 10.3M10.3 21.7L8.2 23.8" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'Camera':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect x="5" y="9" width="22" height="15" rx="4" fill="#334155" />
          <circle cx="16" cy="16.5" r="4.5" fill="#0EA5E9" stroke="#E2E8F0" strokeWidth="1.5" />
          <circle cx="22.5" cy="12.5" r="1.2" fill="#EF4444" />
        </svg>
      );
    case 'Maximize2':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect x="6" y="6" width="20" height="20" rx="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <path d="M16 6V26M6 16H26" stroke="#0284C7" strokeWidth="1.8" />
        </svg>
      );
    case 'Truck':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect x="4" y="10" width="15" height="11" rx="2" fill="#D97706" />
          <path d="M19 13H25L28 17V21H19V13Z" fill="#EA580C" />
          <circle cx="9.5" cy="22.5" r="2.5" fill="#1F2937" />
          <circle cx="23.5" cy="22.5" r="2.5" fill="#1F2937" />
        </svg>
      );
    case 'Trees':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="13" r="7" fill="#16A34A" />
          <circle cx="11" cy="15" r="4.5" fill="#22C55E" />
          <rect x="14.5" y="19" width="3" height="8" rx="1" fill="#78350F" />
        </svg>
      );
    case 'Layers':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path d="M16 7L27 12.5L16 18L5 12.5L16 7Z" fill="#3B82F6" />
          <path d="M5 17.5L16 23L27 17.5" stroke="#1D4ED8" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect x="6" y="6" width="20" height="20" rx="5" fill="#0F766E" />
          <path d="M11 16L14.5 19.5L21.5 12.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
