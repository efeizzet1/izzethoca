import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogIn, Menu, Sparkles, User as UserIcon, UserPlus, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenAuth: () => void;
  onOpenSignup: () => void;
}

const PRIMARY_NAV: { view: AppView; label: string }[] = [
  { view: 'games', label: 'Oyunlar' },
  { view: 'school_primary', label: 'İlkokul' },
  { view: 'school_middle', label: 'Ortaokul' },
  { view: 'school_high', label: 'Lise' },
  { view: 'english', label: 'İngilizce' },
  { view: 'german', label: 'Almanca' },
  { view: 'exams', label: 'Sınavlar' },
  { view: 'tools', label: 'Araçlar' },
];

const MORE_NAV: { view: AppView; label: string }[] = [
  { view: 'grammar', label: 'Dil Bilgisi' },
  { view: 'business', label: 'İş İngilizcesi' },
  { view: 'resources', label: 'Kaynaklar' },
  { view: 'worksheets', label: 'Çalışma Kağıtları' },
];

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onOpenAuth,
  onOpenSignup,
}) => {
  const { user, profile, isTeacher } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
    setMoreOpen(false);
  };

  const isMoreActive = MORE_NAV.some((item) => item.view === currentView);

  return (
    <header className="sticky top-0 z-40 bg-[#F1F6F8]/95 backdrop-blur">
      <div className="page-container h-16 flex items-center justify-between gap-2 xl:gap-3">
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2 shrink-0 whitespace-nowrap group cursor-pointer"
        >
          <span className="w-9 h-9 rounded-xl bg-[#065666] text-white font-display font-bold text-sm flex items-center justify-center shadow-sm group-hover:bg-[#04414D] transition-colors">
            İH
          </span>
          <span className="flex flex-col items-start leading-tight">
            <span className="font-display font-bold text-[15px] xl:text-[16px] 2xl:text-[18px] text-slate-900 tracking-tight">
              İzzet Hoca
            </span>
            <span className="text-[11px] font-medium text-[#065666] hidden min-[1600px]:block">
              Yabancı Dil Platformu
            </span>
          </span>
        </button>

        <nav className="hidden xl:flex items-center gap-1 2xl:gap-1.5">
          {[...PRIMARY_NAV, { view: 'leaderboard' as AppView, label: 'Sıralamalar' }, { view: 'classes' as AppView, label: isTeacher ? 'Sınıflarım' : 'Ödevlerim' }].map((item) => {
            const active = currentView === item.view;
            const isPrimary = item.view === 'school_primary';

            if (isPrimary) {
              return (
                <button
                  key={item.view}
                  onClick={() => handleNav(item.view)}
                  className={`h-9 px-2 2xl:px-3 rounded-2xl inline-flex items-center gap-1 text-[11.5px] 2xl:text-[13px] font-extrabold transition-all whitespace-nowrap shrink-0 cursor-pointer border-2 border-b-[4px] ${
                    active
                      ? 'bg-gradient-to-r from-[#F59E0B] to-[#EA580C] text-white border-[#B45309] border-b-[#9A3412] shadow-md ring-2 ring-[#FDE047]'
                      : 'bg-gradient-to-r from-[#FEF08A] via-[#FDE047] to-[#FDBA74] text-[#78350F] border-[#F59E0B] border-b-[#D97706] shadow-sm hover:from-[#FDE047] hover:to-[#FB923C] hover:-translate-y-0.5'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  {item.label}
                </button>
              );
            }

            return (
              <button
                key={item.view}
                onClick={() => handleNav(item.view)}
                className={`h-9 px-2 2xl:px-3 rounded-lg inline-flex items-center text-[11.5px] 2xl:text-[13px] border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#065666] text-white border-[#065666] font-bold shadow-sm ring-2 ring-[#F59E0B]/70'
                    : 'bg-white text-slate-800 border-slate-200/90 font-semibold hover:bg-[#E6F2F4] hover:border-[#065666]/50 hover:text-[#065666]'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div className="relative" ref={moreRef}>
            <button
              onClick={() => setMoreOpen((v) => !v)}
              className={`h-9 px-2 2xl:px-3 rounded-lg inline-flex items-center gap-0.5 text-[11.5px] 2xl:text-[13px] border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isMoreActive || moreOpen
                  ? 'bg-[#065666] text-white border-[#065666] font-bold shadow-sm ring-2 ring-[#F59E0B]/70'
                  : 'bg-white text-slate-800 border-slate-200/90 font-semibold hover:bg-[#E6F2F4] hover:border-[#065666]/50 hover:text-[#065666]'
              }`}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
            >
              Diğer
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 top-[44px] w-52 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50"
              >
                {MORE_NAV.map((item) => {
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
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {user ? (
            <button
              onClick={() => handleNav('profile')}
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentView === 'profile'
                  ? 'bg-[#065666] text-white border-[#065666]'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-[#065666]'
              }`}
            >
              <UserIcon className="w-4 h-4" />
              <span className="hidden sm:inline max-w-[100px] truncate">
                {profile?.displayName || user.displayName || 'Profilim'}
              </span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                onClick={onOpenAuth}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-bold bg-[#065666] text-white hover:bg-[#04414D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 shrink-0" />
                <span>Giriş Yap</span>
              </button>
              <button
                onClick={onOpenSignup}
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-bold bg-white text-[#065666] border border-[#065666]/40 hover:bg-[#E0F2F4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5 shrink-0" />
                <span>Üye Ol</span>
              </button>
            </div>
          )}

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-white"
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
          {[
            ...PRIMARY_NAV,
            { view: 'leaderboard' as AppView, label: 'Sıralamalar' },
            { view: 'classes' as AppView, label: isTeacher ? 'Sınıflarım' : 'Ödevlerim' },
          ].map((item) => {
            const active = currentView === item.view;
            if (item.view === 'school_primary') {
              return (
                <button
                  key={item.view}
                  onClick={() => handleNav(item.view)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-sm font-extrabold inline-flex items-center gap-2 border-2 border-b-[4px] transition-all ${
                    active
                      ? 'bg-gradient-to-r from-[#F59E0B] to-[#EA580C] text-white border-[#B45309] border-b-[#9A3412] shadow-md'
                      : 'bg-gradient-to-r from-[#FEF08A] via-[#FDE047] to-[#FDBA74] text-[#78350F] border-[#F59E0B] border-b-[#D97706] shadow-sm'
                  }`}
                >
                  <Sparkles className="w-4 h-4 shrink-0" />
                  {item.label}
                </button>
              );
            }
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
          <div className="pt-2 pb-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 px-2 border-t border-slate-100 mt-2">
            Diğer
          </div>
          {MORE_NAV.map((item) => {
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
