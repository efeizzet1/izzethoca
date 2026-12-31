import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Gamepad2, LogIn, Menu, User as UserIcon, UserPlus, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { LanguageFlag } from './LanguageFlag';
import { IzzetHocaLogo } from './IzzetHocaLogo';
import type { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenAuth: () => void;
  onOpenSignup: () => void;
}

const SCHOOL_NAV: { view: AppView; label: string; subtitle: string; dotClass: string }[] = [
  { view: 'school_primary', label: 'İlkokul', subtitle: '2–4. Sınıf', dotClass: 'bg-[#B88C4A]' },
  { view: 'school_middle', label: 'Ortaokul', subtitle: '5–8. Sınıf', dotClass: 'bg-[#4E769C]' },
  { view: 'school_high', label: 'Lise', subtitle: '9–12. Sınıf', dotClass: 'bg-[#065666]' },
];

const PRIMARY_NAV: { view: AppView; label: string }[] = [
  { view: 'games', label: 'Oyunlar' },
  { view: 'english', label: 'İngilizce' },
  { view: 'german', label: 'Almanca' },
  { view: 'worksheets', label: 'Worksheets' },
];

const MORE_NAV_STATIC: { view: AppView; label: string }[] = [
  { view: 'leaderboard', label: 'Sıralamalar' },
  { view: 'tools', label: 'Araçlar' },
  { view: 'grammar', label: 'Dil Bilgisi' },
  { view: 'business', label: 'İş İngilizcesi' },
  { view: 'resources', label: 'Kaynaklar' },
];

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onOpenAuth,
  onOpenSignup,
}) => {
  const { user, profile, isTeacher } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [schoolOpen, setSchoolOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileSchoolOpen, setMobileSchoolOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const schoolRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (schoolRef.current && !schoolRef.current.contains(target)) {
        setSchoolOpen(false);
      }
      if (moreRef.current && !moreRef.current.contains(target)) {
        setMoreOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSchoolOpen(false);
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
    setSchoolOpen(false);
    setMoreOpen(false);
    setMobileSchoolOpen(false);
  };

  const moreNav: { view: AppView; label: string }[] = [
    { view: 'classes', label: isTeacher ? 'Sınıflarım' : 'Ödevlerim' },
    ...MORE_NAV_STATIC,
  ];

  const isSchoolActive = SCHOOL_NAV.some((item) => item.view === currentView);
  const isMoreActive = moreNav.some((item) => item.view === currentView);

  const renderSchoolDropdown = (isMobile = false) =>
    SCHOOL_NAV.map((item) => {
      const active = currentView === item.view;
      return (
        <button
          key={item.view}
          role={isMobile ? undefined : 'menuitem'}
          onClick={() => handleNav(item.view)}
          className={`w-full text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
            isMobile
              ? `px-3.5 py-2.5 rounded-lg text-sm border ${
                  active
                    ? 'bg-[#065666] text-white border-[#065666] font-bold'
                    : 'bg-white text-slate-800 border-slate-200 font-semibold hover:bg-[#F7EFE0]'
                }`
              : `px-4 py-2.5 text-sm ${
                  active
                    ? 'bg-[#F7EFE0] text-[#6E4E1B] font-bold'
                    : 'text-slate-700 font-medium hover:bg-slate-50 hover:text-[#065666]'
                }`
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full shrink-0 ${active && isMobile ? 'bg-amber-300' : item.dotClass}`} />
            <span>{item.label}</span>
          </span>
          <span
            className={`text-[11px] font-semibold ${
              active && isMobile ? 'text-white/80' : 'text-slate-500'
            }`}
          >
            {item.subtitle}
          </span>
        </button>
      );
    });

  return (
    <header className="sticky top-0 z-40 bg-[#E5EEF1]/95 backdrop-blur">
      <div className="page-container h-[78px] 2xl:h-[82px] flex items-center gap-2 2xl:gap-3">
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-1.5 2xl:gap-2 shrink-0 whitespace-nowrap group cursor-pointer"
        >
          <span className="relative w-[40px] h-[46px] 2xl:w-[50px] 2xl:h-[58px] rounded-[50%] bg-[#D2E2E7] text-[#065666] font-display font-bold text-xs flex items-center justify-center overflow-hidden shrink-0 transition-colors group-hover:bg-[#C6DAE1]">
            {!avatarError ? (
              <img
                src="/src/assets/images/izzet_hoca_frameless_1798368706763.jpg"
                alt="İzzet Hoca"
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="absolute -top-1.5 2xl:-top-2 left-1/2 -translate-x-[53%] w-[345%] max-w-none h-auto mix-blend-multiply pointer-events-none select-none"
              />
            ) : (
              'İH'
            )}
          </span>
          <IzzetHocaLogo
            className="transition-transform group-hover:scale-[1.02]"
            svgClassName="h-6 2xl:h-8 min-[1720px]:h-9"
          />
        </button>

        <nav className="hidden xl:flex items-center justify-start gap-1 min-[1380px]:gap-1.5 min-[1720px]:gap-2 shrink-0 ml-1 min-[1380px]:ml-2">
          {/* Games */}
          <button
            onClick={() => handleNav('games')}
            className={`h-[38px] 2xl:h-[42px] px-1.5 min-[1380px]:px-2 2xl:px-2.5 min-[1720px]:px-3.5 rounded-xl inline-flex items-center gap-1 text-[11px] min-[1380px]:text-[11.5px] 2xl:text-[12.5px] min-[1720px]:text-[13.5px] font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
              currentView === 'games'
                ? 'bg-[#065666] text-white border-[#065666] shadow-sm ring-2 ring-[#F59E0B]/70'
                : 'bg-[#E6F2F4] text-[#065666] border-[#0D9488]/45 shadow-xs hover:bg-[#D5E9EE] hover:border-[#065666]/70'
            }`}
          >
            <Gamepad2 className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 shrink-0" />
            Oyunlar
          </button>

          {/* Combined Okul Dersleri (Maarif Model) dropdown */}
          <div className="relative shrink-0" ref={schoolRef}>
            <button
              onClick={() => {
                setSchoolOpen((v) => !v);
                setMoreOpen(false);
              }}
              className={`h-[38px] 2xl:h-[42px] px-1.5 min-[1380px]:px-2 2xl:px-2.5 min-[1720px]:px-3.5 rounded-xl inline-flex items-center gap-1 transition-all whitespace-nowrap shrink-0 cursor-pointer border border-b-[3px] ${
                isSchoolActive || schoolOpen
                  ? 'bg-[#B88C4A] text-white border-[#9B7338] border-b-[#7F5C29] shadow-xs'
                  : 'bg-[#F7EFE0] text-[#6E4E1B] border-[#E0CEAC] border-b-[#C8AF82] hover:bg-[#F1E5CE]'
              }`}
              aria-expanded={schoolOpen}
              aria-haspopup="menu"
            >
              <span className="flex flex-col items-center justify-center leading-none gap-[1px]">
                <span className="text-[11px] min-[1380px]:text-[11.5px] 2xl:text-[12.5px] min-[1720px]:text-[13.5px] font-bold">
                  Okul Dersleri
                </span>
                <span
                  className={`text-[8.5px] 2xl:text-[9.5px] font-semibold tracking-tight ${
                    isSchoolActive || schoolOpen ? 'text-white/90' : 'text-[#8A6529]'
                  }`}
                >
                  (Maarif Model)
                </span>
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 2xl:w-4 2xl:h-4 shrink-0 transition-transform ${schoolOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {schoolOpen && (
              <div
                role="menu"
                className="absolute left-0 top-[48px] 2xl:top-[50px] w-56 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50"
              >
                {renderSchoolDropdown(false)}
              </div>
            )}
          </div>

          {/* Remaining Primary Nav */}
          {[
            ...PRIMARY_NAV.filter((i) => i.view !== 'games'),
            { view: 'exams' as AppView, label: 'Sınavlar' },
          ].map((item) => {
            const active = currentView === item.view;

            if (item.view === 'worksheets') {
              return (
                <button
                  key={item.view}
                  onClick={() => handleNav(item.view)}
                  className={`h-[38px] 2xl:h-[42px] px-1.5 min-[1380px]:px-2 2xl:px-2.5 min-[1720px]:px-3.5 rounded-xl inline-flex items-center text-[11px] min-[1380px]:text-[11.5px] 2xl:text-[12.5px] min-[1720px]:text-[13.5px] font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer border border-b-[3px] ${
                    active
                      ? 'bg-[#417263] text-white border-[#335C50] border-b-[#28493F] shadow-xs'
                      : 'bg-[#EAF2EE] text-[#284E43] border-[#BDD3C8] border-b-[#9AB8AA] hover:bg-[#DCEAE3]'
                  }`}
                >
                  {item.label}
                </button>
              );
            }

            if (item.view === 'exams') {
              return (
                <button
                  key={item.view}
                  onClick={() => handleNav(item.view)}
                  className={`h-[38px] 2xl:h-[42px] px-1.5 min-[1380px]:px-2 2xl:px-2.5 min-[1720px]:px-3.5 rounded-lg inline-flex items-center transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-[#065666] text-white border-[#065666] shadow-sm ring-2 ring-[#F59E0B]/70'
                      : 'bg-white text-slate-800 border-slate-200/90 hover:bg-[#E6F2F4] hover:border-[#065666]/50 hover:text-[#065666]'
                  }`}
                >
                  <span className="flex flex-col items-center justify-center leading-none gap-[1px]">
                    <span className="text-[11px] min-[1380px]:text-[11.5px] 2xl:text-[12.5px] min-[1720px]:text-[13.5px] font-bold">
                      Sınavlar
                    </span>
                    <span
                      className={`text-[8.5px] 2xl:text-[9.5px] font-semibold tracking-tight ${
                        active ? 'text-white/90' : 'text-slate-500'
                      }`}
                    >
                      (Maarif Model)
                    </span>
                  </span>
                </button>
              );
            }

            return (
              <button
                key={item.view}
                onClick={() => handleNav(item.view)}
                className={`h-[38px] 2xl:h-[42px] px-1.5 min-[1380px]:px-2 2xl:px-2.5 min-[1720px]:px-3.5 rounded-lg inline-flex items-center gap-1 text-[11px] min-[1380px]:text-[11.5px] 2xl:text-[12.5px] min-[1720px]:text-[13.5px] border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#065666] text-white border-[#065666] font-bold shadow-sm ring-2 ring-[#F59E0B]/70'
                    : 'bg-white text-slate-800 border-slate-200/90 font-semibold hover:bg-[#E6F2F4] hover:border-[#065666]/50 hover:text-[#065666]'
                }`}
              >
                {(item.view === 'english' || item.view === 'german') && (
                  <LanguageFlag lang={item.view === 'english' ? 'en' : 'de'} size="xs" />
                )}
                {item.label}
              </button>
            );
          })}

          <div className="relative shrink-0" ref={moreRef}>
            <button
              onClick={() => {
                setMoreOpen((v) => !v);
                setSchoolOpen(false);
              }}
              className={`h-[38px] 2xl:h-[42px] px-1.5 min-[1380px]:px-2 2xl:px-2.5 min-[1720px]:px-3.5 rounded-lg inline-flex items-center gap-0.5 text-[11px] min-[1380px]:text-[11.5px] 2xl:text-[12.5px] min-[1720px]:text-[13.5px] border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isMoreActive || moreOpen
                  ? 'bg-[#065666] text-white border-[#065666] font-bold shadow-sm ring-2 ring-[#F59E0B]/70'
                  : 'bg-white text-slate-800 border-slate-200/90 font-semibold hover:bg-[#E6F2F4] hover:border-[#065666]/50 hover:text-[#065666]'
              }`}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
            >
              Diğer
              <ChevronDown
                className={`w-3.5 h-3.5 2xl:w-4 2xl:h-4 transition-transform ${moreOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 top-[48px] 2xl:top-[50px] w-52 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50"
              >
                {moreNav.map((item) => {
                  const active = currentView === item.view;
                  return (
                    <button
                      key={item.view}
                      role="menuitem"
                      onClick={() => handleNav(item.view)}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#065666]/10 text-[#065666] font-bold'
                          : 'text-slate-700 font-medium hover:bg-slate-50 hover:text-[#065666]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            onClick={() => handleNav('about')}
            className={`h-[38px] 2xl:h-[42px] px-1.5 min-[1380px]:px-2 2xl:px-2.5 min-[1720px]:px-3.5 rounded-lg inline-flex items-center text-[11px] min-[1380px]:text-[11.5px] 2xl:text-[12.5px] min-[1720px]:text-[13.5px] border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              currentView === 'about'
                ? 'bg-[#065666] text-white border-[#065666] font-bold shadow-sm ring-2 ring-[#F59E0B]/70'
                : 'bg-white text-slate-800 border-slate-200/90 font-semibold hover:bg-[#E6F2F4] hover:border-[#065666]/50 hover:text-[#065666]'
            }`}
          >
            Hakkımızda
          </button>
        </nav>

        <div className="flex items-center gap-1 2xl:gap-1.5 shrink-0 ml-auto">
          {user ? (
            <button
              onClick={() => handleNav('profile')}
              className={`inline-flex items-center gap-1.5 px-2 2xl:px-3 py-1.5 2xl:py-2 rounded-lg text-[11px] 2xl:text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentView === 'profile'
                  ? 'bg-[#065666] text-white border-[#065666]'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-[#065666]'
              }`}
            >
              <UserIcon className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 shrink-0" />
              <span className="hidden sm:inline max-w-[90px] 2xl:max-w-[125px] truncate">
                {profile?.username || (profile?.displayName && !profile.displayName.includes('@') ? profile.displayName : 'Profilim')}
              </span>
            </button>
          ) : (
            <div className="flex items-center gap-1 2xl:gap-1.5">
              <button
                onClick={onOpenAuth}
                className="h-[36px] 2xl:h-[40px] inline-flex items-center gap-1 px-2 2xl:px-3 rounded-lg text-[11px] 2xl:text-[12.5px] font-bold bg-[#065666] text-white hover:bg-[#04414D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 shrink-0 hidden 2xl:block" />
                <span>Giriş Yap</span>
              </button>
              <button
                onClick={onOpenSignup}
                className="h-[36px] 2xl:h-[40px] hidden sm:inline-flex items-center gap-1 px-2 2xl:px-3 rounded-lg text-[11px] 2xl:text-[12.5px] font-bold bg-white text-[#065666] border border-[#065666]/40 hover:bg-[#E0F2F4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5 shrink-0 hidden 2xl:block" />
                <span>Üye Ol</span>
              </button>
            </div>
          )}

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-white cursor-pointer"
            aria-label="Menü"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white page-container py-3 space-y-1.5 max-h-[80vh] overflow-y-auto">
          <button
            onClick={() => handleNav('home')}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm border transition-colors ${
              currentView === 'home'
                ? 'bg-[#065666] text-white border-[#065666] font-bold'
                : 'bg-slate-50 text-slate-800 border-slate-200 font-semibold hover:bg-[#E6F2F4]'
            }`}
          >
            Ana Sayfa
          </button>
          <div className="pt-1 pb-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 px-2">
            Keşfet
          </div>

          <button
            onClick={() => handleNav('games')}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2 border transition-colors ${
              currentView === 'games'
                ? 'bg-[#065666] text-white border-[#065666]'
                : 'bg-[#E6F2F4] text-[#065666] border-[#0D9488]/45 hover:bg-[#D5E9EE]'
            }`}
          >
            <Gamepad2 className="w-4 h-4 shrink-0" />
            Oyunlar
          </button>

          {/* Mobile Okul Dersleri (Maarif Model) accordion */}
          <div className="rounded-xl border border-[#E0CEAC] bg-[#FDF9F1] overflow-hidden">
            <button
              onClick={() => setMobileSchoolOpen((v) => !v)}
              className={`w-full px-3.5 py-2.5 flex items-center justify-between transition-colors cursor-pointer ${
                isSchoolActive
                  ? 'bg-[#B88C4A] text-white'
                  : 'bg-[#F7EFE0] text-[#6E4E1B]'
              }`}
              aria-expanded={mobileSchoolOpen}
            >
              <span className="flex flex-col items-start leading-tight">
                <span className="text-sm font-bold">Okul Dersleri</span>
                <span
                  className={`text-[11px] font-semibold ${
                    isSchoolActive ? 'text-white/90' : 'text-[#8A6529]'
                  }`}
                >
                  (Maarif Model)
                </span>
              </span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform ${
                  mobileSchoolOpen || isSchoolActive ? 'rotate-180' : ''
                }`}
              />
            </button>
            {(mobileSchoolOpen || isSchoolActive) && (
              <div className="p-2 space-y-1.5 border-t border-[#E0CEAC]/70">
                {renderSchoolDropdown(true)}
              </div>
            )}
          </div>

          {[
            ...PRIMARY_NAV.filter((i) => i.view !== 'games'),
            { view: 'exams' as AppView, label: 'Sınavlar' },
          ].map((item) => {
            const active = currentView === item.view;
            if (item.view === 'worksheets') {
              return (
                <button
                  key={item.view}
                  onClick={() => handleNav(item.view)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-bold inline-flex items-center border border-b-[3px] transition-all ${
                    active
                      ? 'bg-[#417263] text-white border-[#335C50] border-b-[#28493F]'
                      : 'bg-[#EAF2EE] text-[#284E43] border-[#BDD3C8] border-b-[#9AB8AA]'
                  }`}
                >
                  {item.label}
                </button>
              );
            }
            if (item.view === 'exams') {
              return (
                <button
                  key={item.view}
                  onClick={() => handleNav(item.view)}
                  className={`w-full text-left px-3.5 py-2 rounded-lg border transition-colors ${
                    active
                      ? 'bg-[#065666] text-white border-[#065666]'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-[#E6F2F4]'
                  }`}
                >
                  <span className="flex flex-col items-start leading-tight">
                    <span className="text-sm font-bold">Sınavlar</span>
                    <span
                      className={`text-[11px] font-semibold ${
                        active ? 'text-white/90' : 'text-slate-500'
                      }`}
                    >
                      (Maarif Model)
                    </span>
                  </span>
                </button>
              );
            }
            return (
              <button
                key={item.view}
                onClick={() => handleNav(item.view)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm border inline-flex items-center gap-2 transition-colors ${
                  active
                    ? 'bg-[#065666] text-white border-[#065666] font-bold'
                    : 'bg-slate-50 text-slate-800 border-slate-200 font-semibold hover:bg-[#E6F2F4]'
                }`}
              >
                {(item.view === 'english' || item.view === 'german') && (
                  <LanguageFlag lang={item.view === 'english' ? 'en' : 'de'} size="sm" />
                )}
                {item.label}
              </button>
            );
          })}
          <div className="pt-2 pb-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 px-2 border-t border-slate-100 mt-2">
            Diğer
          </div>
          {moreNav.map((item) => {
            const active = currentView === item.view;
            return (
              <button
                key={item.view}
                onClick={() => handleNav(item.view)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm border transition-colors ${
                  active
                    ? 'bg-[#065666] text-white border-[#065666] font-bold'
                    : 'bg-slate-50 text-slate-800 border-slate-200 font-semibold hover:bg-[#E6F2F4]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            onClick={() => handleNav('about')}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm border transition-colors ${
              currentView === 'about'
                ? 'bg-[#065666] text-white border-[#065666] font-bold'
                : 'bg-slate-50 text-slate-800 border-slate-200 font-semibold hover:bg-[#E6F2F4]'
            }`}
          >
            Hakkımızda
          </button>
          {!user && (
            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 mt-2 sm:hidden">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-bold bg-[#065666] text-white"
              >
                <LogIn className="w-4 h-4" />
                Giriş Yap
              </button>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSignup();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-bold bg-white text-[#065666] border border-[#065666]/40"
              >
                <UserPlus className="w-4 h-4" />
                Üye Ol
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
