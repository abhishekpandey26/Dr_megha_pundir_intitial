import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DOCTOR_PAGE_PATH } from '../utils/schema';

export const ABOUT_MENU_ITEMS = [
  {
    label: 'About Dr Megha Pundir',
    subtitle: 'MBBS, MD (Skin & V.D.) · 10+ Years Exp',
    path: DOCTOR_PAGE_PATH,
  },
  {
    label: 'About Derm Elixir',
    subtitle: 'Skin, Hair & Laser Clinic, Varanasi',
    path: '/about-derm-elixir',
  },
  {
    label: 'About Gyandeep Medicare',
    subtitle: 'Hospital Campus · Samne Ghat, Lanka',
    path: '/about-gyandeep-medicare',
  },
];

interface AboutUsMenuProps {
  compactTrigger?: boolean;
}

export const AboutUsMenu: React.FC<AboutUsMenuProps> = ({ compactTrigger = false }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isAboutActive = ABOUT_MENU_ITEMS.some((item) => item.path === location.pathname);

  return (
    <div className="relative mega-trigger">
      <button
        type="button"
        onClick={() => navigate(DOCTOR_PAGE_PATH)}
        aria-haspopup="true"
        className={`flex items-center gap-1 text-[13px] font-medium uppercase tracking-[0.05em] transition-all cursor-pointer rounded-full hover:bg-white/60 bg-transparent border-0 ${
          compactTrigger ? 'px-2 py-1.5' : 'px-4 py-2'
        }`}
        style={{ color: isAboutActive ? 'var(--rose)' : 'var(--ink)' }}
      >
        About Us
        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" className="mt-0.5 opacity-50">
          <path d="M1 3l4 4 4-4" />
        </svg>
      </button>

      <div className="mega-dropdown mega-dropdown-compact">
        <p
          className="text-[10px] font-bold uppercase tracking-widest px-3 pt-1 pb-2"
          style={{ color: 'var(--terracotta)' }}
        >
          About Us
        </p>
        <div className="space-y-1">
          {ABOUT_MENU_ITEMS.map((item) => {
            const isCurrent = location.pathname === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
                className="block w-full text-left py-2.5 px-3 rounded-xl transition-all cursor-pointer border-0"
                style={{
                  background: isCurrent ? 'var(--blush)' : 'transparent',
                  color: isCurrent ? 'var(--terracotta-dark)' : 'var(--ink)',
                }}
                onMouseEnter={(e) => {
                  if (!isCurrent) e.currentTarget.style.background = 'var(--blush)';
                }}
                onMouseLeave={(e) => {
                  if (!isCurrent) e.currentTarget.style.background = 'transparent';
                }}
              >
                <span className="block text-xs font-semibold leading-snug">{item.label}</span>
                <span className="block text-[10px] mt-0.5" style={{ color: 'var(--muted)' }}>
                  {item.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

