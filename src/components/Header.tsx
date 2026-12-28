import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppView } from '../types';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenAuth: () => void;
}

const NAV_ITEMS: { view: AppView; label: string }[] = [
  { view: 'home', label: 'Ana Sayfa' },
  { view: 'games', label: 'Oyunlar' },
  { view: 'primary', label: 'İlkokul' },
  { view: 'middle', label: 'Ortaokul' },
  { view: 'high', label: 'Lise' },
  { view: 'english', label: 'İngilizce' },
  { view: 'german', label: 'Almanca' },
  { view: 'exams', label: 'Yazılılar' },
  { view: 'worksheets', label: 'Kağıtlar' },
];

export function Header({ currentView, onNavigate, onOpenAuth }: HeaderProps) {
  const { user, profile } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: AppView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  const shortName =
    profile?.displayName?.split(' ')[0] ||
    user?.displayName?.split(' ')[0] ||
    'Profilim';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-xl font-bold tracking-tight text-[#064E5B] whitespace-nowrap shrink-0 cursor-pointer"
        >
          İzzet Hoca
        </button>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Ana menü"
          className="hidden lg:flex items-center gap-4 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              currentView === item.view ||
              (item.view === 'units' && currentView === 'lesson');
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleNav(item.view)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                  active
                    ? 'text-[#065666] border-[#F59E0B] font-semibold'
                    : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          {user ? (
            <button
              type="button"
              onClick={() => handleNav('profile')}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#E0F2F4] text-[#065666] hover:bg-[#cbe7ea] transition-colors whitespace-nowrap shrink-0 max-w-[140px] truncate cursor-pointer"
            >
              {shortName}
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#065666] text-white hover:bg-[#04414D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Giriş Yap
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation drawer */}
      {mobileOpen && (
        <nav className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const active =
              currentView === item.view ||
              (item.view === 'units' && currentView === 'lesson');
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleNav(item.view)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#E0F2F4] text-[#065666] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
