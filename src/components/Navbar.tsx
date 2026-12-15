import { Calculator, LayoutGrid, Users } from 'lucide-react';
import type { AppView, Language } from '../types';
import type { Translations } from '../i18n';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenCalculator: () => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: Translations;
}

export function Navbar({
  currentView,
  onNavigate,
  onOpenCalculator,
  lang,
  onChangeLang,
  t,
}: NavbarProps) {
  const isDashboardSection =
    currentView === 'dashboard' || currentView === 'slip';
  const isDesktopDashboardActive =
    currentView === 'dashboard' ||
    currentView === 'calculator' ||
    currentView === 'slip';
  const isCalculatorSection = currentView === 'calculator';
  const isStaffSection = currentView === 'staff';

  return (
    <>
      <header className="bg-white border-b border-[#c3c6d7] w-full sticky top-0 z-30 no-print">
        <div className="flex justify-between items-center w-full max-w-7xl mx-auto px-4 sm:px-6 h-14 md:h-16 gap-4 sm:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] rounded-lg cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-[#2563eb] flex items-center justify-center text-white">
              <Calculator className="w-4.5 h-4.5" aria-hidden="true" />
            </div>
            <span className="font-display text-[18px] leading-[26px] font-bold text-[#191c1e] tracking-tight">
              KiraOT
            </span>
          </button>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-8 h-full"
            aria-label="Main navigation"
          >
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className={`text-[14px] leading-[20px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] ${
                isDesktopDashboardActive
                  ? 'border-b-2 border-[#004ac6] text-[#004ac6] font-semibold pb-1'
                  : 'text-[#434655] hover:bg-[#f2f4f6] hover:text-[#191c1e] px-3 py-1.5 rounded-lg font-medium'
              }`}
            >
              {t.navDashboard}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('staff')}
              className={`text-[14px] leading-[20px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] ${
                isStaffSection
                  ? 'border-b-2 border-[#004ac6] text-[#004ac6] font-semibold pb-1'
                  : 'text-[#434655] hover:bg-[#f2f4f6] hover:text-[#191c1e] px-3 py-1.5 rounded-lg font-medium'
              }`}
            >
              {t.navStaff}
            </button>
          </nav>

          {/* Zone 3: BM | EN Segmented Toggle */}
          <div className="flex items-center shrink-0">
            <div
              role="group"
              aria-label="Language toggle"
              className="inline-flex items-center bg-[#f2f4f6] border border-[#c3c6d7] rounded-full p-0.5"
            >
              <button
                type="button"
                onClick={() => onChangeLang('BM')}
                className={`px-3 py-1 rounded-full text-[12px] leading-[16px] whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                  lang === 'BM'
                    ? 'bg-white text-[#004ac6] font-semibold shadow-sm'
                    : 'text-[#434655] hover:text-[#191c1e] font-medium'
                }`}
              >
                BM
              </button>
              <span
                className="text-[#c3c6d7] text-[12px] px-0.5 select-none"
                aria-hidden="true"
              >
                |
              </span>
              <button
                type="button"
                onClick={() => onChangeLang('EN')}
                className={`px-3 py-1 rounded-full text-[12px] leading-[16px] whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                  lang === 'EN'
                    ? 'bg-white text-[#004ac6] font-semibold shadow-sm'
                    : 'text-[#434655] hover:text-[#191c1e] font-medium'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar (Thumb Zone) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#c3c6d7]/80 grid grid-cols-3 h-14 no-print"
      >
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] leading-[14px] cursor-pointer transition-colors ${
            isDashboardSection
              ? 'text-[#004ac6] font-semibold'
              : 'text-[#434655] font-medium'
          }`}
        >
          <LayoutGrid className="w-5 h-5" aria-hidden="true" />
          <span className="truncate max-w-full px-1">{t.navDashboard}</span>
        </button>

        <button
          type="button"
          onClick={onOpenCalculator}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] leading-[14px] cursor-pointer transition-colors ${
            isCalculatorSection
              ? 'text-[#004ac6] font-semibold'
              : 'text-[#434655] font-medium'
          }`}
        >
          <Calculator className="w-5 h-5" aria-hidden="true" />
          <span className="truncate max-w-full px-1">
            {lang === 'BM' ? 'Kira OT' : 'Calc OT'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('staff')}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] leading-[14px] cursor-pointer transition-colors ${
            isStaffSection
              ? 'text-[#004ac6] font-semibold'
              : 'text-[#434655] font-medium'
          }`}
        >
          <Users className="w-5 h-5" aria-hidden="true" />
          <span className="truncate max-w-full px-1">{t.navStaff}</span>
        </button>
      </nav>
    </>
  );
}
