import { AppView } from '../types';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-auto border-t border-[#0E4A56] bg-[#062B33] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            İzzet Hoca
          </span>
          <p className="text-sm text-slate-300 mt-1">
            2–12. Sınıf güncel İngilizce öğrenme ve oyun platformu.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-200">
          <button
            type="button"
            onClick={() => onNavigate('units')}
            className="hover:text-[#FBBF24] transition-colors cursor-pointer"
          >
            Üniteler
          </button>
          <button
            type="button"
            onClick={() => onNavigate('games')}
            className="hover:text-[#FBBF24] transition-colors cursor-pointer"
          >
            Oyunlar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('worksheets')}
            className="hover:text-[#FBBF24] transition-colors cursor-pointer"
          >
            Çalışma Kağıtları
          </button>
          <button
            type="button"
            onClick={() => onNavigate('exams')}
            className="hover:text-[#FBBF24] transition-colors cursor-pointer"
          >
            Yazılılar
          </button>
        </nav>

        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} İzzet Hoca
        </p>
      </div>
    </footer>
  );
}
