import type { AppView } from '../types';
import type { AboutSection } from './AboutPage';

interface FooterProps {
  onNavigate: (view: AppView) => void;
  onOpenAbout: (section: AboutSection) => void;
}

const EDUCATION_LINKS: { label: string; view: AppView }[] = [
  { label: 'İlkokul (2–4. Sınıf)', view: 'school_primary' },
  { label: 'Ortaokul (5–8. Sınıf)', view: 'school_middle' },
  { label: 'Lise (9–12. Sınıf)', view: 'school_high' },
  { label: 'İngilizce Kurlar', view: 'english' },
  { label: 'Almanca Kurlar', view: 'german' },
  { label: 'Worksheets', view: 'worksheets' },
];

const EXPLORE_LINKS: { label: string; view: AppView }[] = [
  { label: 'Oyunlar', view: 'games' },
  { label: 'Sınavlar', view: 'exams' },
  { label: 'Dil Bilgisi', view: 'grammar' },
  { label: 'İş İngilizcesi', view: 'business' },
  { label: 'Araçlar', view: 'tools' },
  { label: 'Kaynaklar', view: 'resources' },
  { label: 'Ödevlerim / Sınıflarım', view: 'classes' },
];

const CORPORATE_LINKS: { label: string; section: AboutSection }[] = [
  { label: 'Hakkımızda', section: 'about' },
  { label: 'İletişim', section: 'contact' },
  { label: 'Sıkça Sorulan Sorular', section: 'faq' },
  { label: 'Gizlilik Politikası', section: 'privacy' },
  { label: 'Kullanım Koşulları', section: 'terms' },
];

export default function Footer({ onNavigate, onOpenAbout }: FooterProps) {
  return (
    <footer className="mt-12 bg-[#E5EEF1]">
      <div className="page-container">
        <div className="rounded-t-3xl bg-white border border-b-0 border-slate-200/90 px-6 py-10 sm:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Marka */}
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3A6C77] text-xs font-extrabold text-white">
                  İH
                </div>
                <span className="font-display text-lg font-extrabold text-[#1C3B42]">
                  İzzet Hoca
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                İngilizce ve Almanca öğrenme, interaktif çalışma kağıtları, oyunlar ve
                sınav hazırlık platformu.
              </p>
              <p className="mt-3 text-xs text-slate-500">
                İletişim:{' '}
                <button
                  type="button"
                  onClick={() => onOpenAbout('contact')}
                  className="font-semibold text-[#2E5D68] hover:underline cursor-pointer"
                >
                  iletisim@izzethoca.com
                </button>
              </p>
            </div>

            {/* Eğitim */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Eğitim
              </h3>
              <ul className="mt-3 space-y-2">
                {EDUCATION_LINKS.map((link) => (
                  <li key={link.view}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.view)}
                      className="text-sm text-slate-600 hover:text-[#1C3B42] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Keşfet */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Keşfet
              </h3>
              <ul className="mt-3 space-y-2">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.view}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.view)}
                      className="text-sm text-slate-600 hover:text-[#1C3B42] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Kurumsal & İletişim */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Kurumsal
              </h3>
              <ul className="mt-3 space-y-2">
                {CORPORATE_LINKS.map((link) => (
                  <li key={link.section}>
                    <button
                      type="button"
                      onClick={() => onOpenAbout(link.section)}
                      className="text-sm text-slate-600 hover:text-[#1C3B42] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="bg-white border-x border-slate-200/90 border-t border-t-slate-100 px-6 py-4 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>
            © {new Date().getFullYear()} İzzet Hoca. Tüm hakları saklıdır. Eğitim amaçlı özgün platform.
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAbout('about')}
              className="hover:text-[#1C3B42] transition-colors cursor-pointer"
            >
              Hakkımızda
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenAbout('contact')}
              className="hover:text-[#1C3B42] transition-colors cursor-pointer"
            >
              İletişim
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenAbout('privacy')}
              className="hover:text-[#1C3B42] transition-colors cursor-pointer"
            >
              Gizlilik
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenAbout('terms')}
              className="hover:text-[#1C3B42] transition-colors cursor-pointer"
            >
              Kullanım Koşulları
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
