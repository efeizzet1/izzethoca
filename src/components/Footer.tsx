import type { AppView } from '../types';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

const FOOTER_LINKS: { label: string; view: AppView }[] = [
  { label: 'İlkokul', view: 'school_primary' },
  { label: 'Ortaokul', view: 'school_middle' },
  { label: 'Lise', view: 'school_high' },
  { label: 'İngilizce', view: 'english' },
  { label: 'Almanca', view: 'german' },
  { label: 'Oyunlar', view: 'games' },
  { label: 'Sınavlar', view: 'exams' },
  { label: 'Araçlar', view: 'tools' },
  { label: 'Dil Bilgisi', view: 'grammar' },
  { label: 'İş İngilizcesi', view: 'business' },
  { label: 'Kaynaklar', view: 'resources' },
  { label: 'Çalışma Kağıtları', view: 'worksheets' },
];

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-10 bg-[#F1F6F8]">
      <div className="page-container">
        <div className="rounded-t-3xl bg-white border border-b-0 border-slate-200/80 flex flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#065666] text-xs font-extrabold text-white">
              İH
            </div>
            <span className="font-display text-lg font-extrabold text-[#062B33]">
              İzzet Hoca
            </span>
          </div>
          <p className="mt-2 max-w-sm text-sm text-slate-600">
            Yabancı dil (İngilizce &amp; Almanca) öğrenme, sınav hazırlık ve oyun platformu.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-600 sm:justify-end">
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.view}
              type="button"
              onClick={() => onNavigate(link.view)}
              className="transition-colors hover:text-[#065666]"
            >
              {link.label}
            </button>
          ))}
        </nav>
        </div>
        <div className="bg-white border-x border-slate-200/80 border-t border-t-slate-100 py-4 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} İzzet Hoca. Tüm içerikler eğitim amaçlı ve özgündür.
        </div>
      </div>
    </footer>
  );
}
