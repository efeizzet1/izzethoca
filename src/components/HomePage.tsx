import { ArrowRight, BookOpen, CheckSquare, FileText, Gamepad2, Headphones, HelpCircle, Layers, PenLine, Volume2 } from 'lucide-react';
import { ALL_UNITS, GRADE_META, LEVEL_GROUPS } from '../data/curriculum';
import { BUILTIN_WORKSHEETS } from '../data/worksheets';
import { BUILTIN_EXAMS } from '../data/exams';
import { AppView, GradeLevel } from '../types';

interface HomePageProps {
  onSelectGrade: (grade: GradeLevel) => void;
  onNavigate: (view: AppView) => void;
  onOpenAuth: () => void;
  isSignedIn: boolean;
}

const IMG_HERO = '/src/assets/images/izzet_hoca_frameless_1798368706763.jpg';
const IMG_PRIMARY = '/src/assets/images/grade_primary_scene_1798357229253.jpg';
const IMG_WORKSHEETS = '/src/assets/images/worksheets_flatlay_1798357229559.jpg';
const IMG_EXAMS = '/src/assets/images/exam_desk_scene_1798357229961.jpg';

const GAME_MODES = [
  {
    title: 'Quiz Race',
    desc: 'Çoktan seçmeli, süreli ve sesli kelime yarışı.',
    icon: HelpCircle,
    accent: 'text-[#065666]',
    bg: 'bg-[#E0F2F4]',
  },
  {
    title: 'Word Scramble',
    desc: 'Karışık harfleri sıraya dizip doğru kelimeyi kur.',
    icon: PenLine,
    accent: 'text-[#B45309]',
    bg: 'bg-[#FEF3C7]',
  },
  {
    title: 'Flashcard Flip',
    desc: 'İngilizce kelimenin telaffuzunu dinle ve anlamına çevir.',
    icon: Layers,
    accent: 'text-[#0369A1]',
    bg: 'bg-[#E0F2FE]',
  },
  {
    title: 'Word Match',
    desc: 'Kelime ve anlam kartlarını zamana karşı eşleştir.',
    icon: CheckSquare,
    accent: 'text-[#0F766E]',
    bg: 'bg-[#CCFBF1]',
  },
];

const GROUP_STYLES = {
  primary: {
    bar: 'bg-[#D97706]',
    hoverBorder: 'hover:border-[#D97706]',
    gradeText: 'text-[#B45309]',
    arrowText: 'text-[#B45309]',
  },
  middle: {
    bar: 'bg-[#0D9488]',
    hoverBorder: 'hover:border-[#0D9488]',
    gradeText: 'text-[#065666]',
    arrowText: 'text-[#065666]',
  },
  high: {
    bar: 'bg-[#0284C7]',
    hoverBorder: 'hover:border-[#0284C7]',
    gradeText: 'text-[#0369A1]',
    arrowText: 'text-[#0369A1]',
  },
} as const;

export function HomePage({ onSelectGrade, onNavigate, onOpenAuth, isSignedIn }: HomePageProps) {
  const totalWords = ALL_UNITS.reduce((acc, u) => acc + u.vocab.length, 0);

  return (
    <div className="bg-[#F1F6F8]">
      {/* Frameless White Hero */}
      <section className="w-full bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 lg:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6 pb-8 lg:pb-14 animate-fade-up">
            <p className="text-sm font-semibold text-[#065666] tracking-wide mb-3">
              2–12. Sınıf İnteraktif İngilizce Platformu
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0F172A] leading-[1.1] tracking-tight text-balance">
              Yeni bir dil, yeni bir dünya: İngilizce ve Almanca adım adım.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              İlkokul, ortaokul ve lise seviyesine özel tamamen İngilizce üniteler, kelime oyunları, çalışma kağıtları ve güncel yazılı senaryoları tek çatı altında.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('games')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#065666] text-white font-semibold px-6 py-3 hover:bg-[#04414D] transition-colors cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4" />
                Oyunlara Başla
              </button>
              <button
                type="button"
                onClick={() => onNavigate('units')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white text-slate-800 font-semibold px-6 py-3 hover:border-[#065666] hover:text-[#065666] transition-colors cursor-pointer"
              >
                Üniteleri Keşfet
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-end justify-center lg:justify-end self-end animate-fade-up-delay-1">
            <img
              src={IMG_HERO}
              alt="İzzet Hoca — İngilizce Öğretmeni"
              referrerPolicy="no-referrer"
              className="w-full max-w-[540px] lg:max-w-none h-auto object-contain object-bottom select-none [mask-image:linear-gradient(to_right,transparent_0%,black_4%,black_96%,transparent_100%)]"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </div>
      </section>

      {/* Flush Deep-Teal Stats Strip */}
      <section className="w-full bg-[#065666] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
          <div className="py-5 px-4 sm:px-6">
            <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {ALL_UNITS.length} Ünite
            </div>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              2–12. sınıf ünite içerikleri
            </p>
          </div>
          <div className="py-5 px-4 sm:px-6">
            <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {totalWords.toLocaleString('tr-TR')}+ Kelime
            </div>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              Sesli telaffuz ve örnek cümleler
            </p>
          </div>
          <div className="py-5 px-4 sm:px-6">
            <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#FBBF24]">
              4 Oyun Modu
            </div>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              Yarış, kart, eşleştirme ve yazma
            </p>
          </div>
          <div className="py-5 px-4 sm:px-6">
            <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {BUILTIN_WORKSHEETS.length + BUILTIN_EXAMS.length} Materyal
            </div>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              Ücretsiz interaktif ve PDF kaynaklar
            </p>
          </div>
        </div>
      </section>

      {/* Kelime Oyunları Arenası */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        <div className="rounded-2xl bg-[#064E5B] text-white p-7 sm:p-9">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FBBF24] mb-2">
                Kelime Oyunları Arenası
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                Sınıfını ve üniteni seç, anında yarışmaya başla.
              </h2>
              <p className="text-white/80 text-sm sm:text-base mt-2 max-w-2xl">
                Tüm ünitelerin hedef kelimeleriyle dört farklı oyun modunda pratik yap, sesli telaffuzları dinle ve skorunu artır.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('games')}
              className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-[#F59E0B] text-[#0F172A] font-semibold px-5 py-3 hover:bg-[#D97706] transition-colors cursor-pointer"
            >
              Arenaya Gir
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GAME_MODES.map((mode) => {
              const Icon = mode.icon;
              return (
                <button
                  key={mode.title}
                  type="button"
                  onClick={() => onNavigate('games')}
                  className="text-left bg-white text-slate-900 border border-white/20 rounded-xl p-5 card-lift cursor-pointer"
                >
                  <div className={`w-10 h-10 rounded-lg ${mode.bg} ${mode.accent} flex items-center justify-center mb-3.5`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#0F172A]">
                    {mode.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {mode.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sınıfını Seç, Hemen Başla */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#065666] mb-2">
            2–12. Sınıf Müfredatı
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
            Sınıfını Seç, Hemen Başla
          </h2>
        </div>

        <div className="space-y-9">
          {LEVEL_GROUPS.map((group) => {
            const style = GROUP_STYLES[group.id as keyof typeof GROUP_STYLES] ?? GROUP_STYLES.middle;
            return (
              <div key={group.id}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-4 pb-2 border-b border-slate-200/80">
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    {group.labelTr}
                  </h3>
                  <p className="text-sm text-slate-600">{group.descriptionTr}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {group.grades.map((grade) => {
                    const meta = GRADE_META[grade];
                    const unitCount = ALL_UNITS.filter((u) => u.grade === grade).length;
                    return (
                      <button
                        key={grade}
                        type="button"
                        onClick={() => onSelectGrade(grade)}
                        className={`text-left bg-white border border-slate-200 ${style.hoverBorder} rounded-xl p-5 card-lift flex flex-col justify-between cursor-pointer`}
                      >
                        <div>
                          <div className={`h-1 w-10 rounded-full ${style.bar} mb-4`} />
                          <div className={`font-display text-xl font-bold ${style.gradeText}`}>
                            {meta.label}
                          </div>
                          <p className="text-xs font-medium text-slate-500 mt-1">
                            {meta.stageTr}
                          </p>
                          <p className="text-sm text-slate-700 mt-3 font-medium">
                            {meta.cefrLabel} · {unitCount || meta.themeCount} {meta.labelPrefix}
                          </p>
                        </div>

                        <div className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${style.arrowText}`}>
                          Üniteleri Gör
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Editorial 3-Column Pillars */}
      <section className="w-full bg-white border-t border-slate-200 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-9">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#065666] mb-2">
              Platform Özellikleri
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              İnteraktif Dersler, Çalışma Kağıtları ve Yazılılar
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-[#F1F6F8] border border-slate-200 rounded-2xl p-5 card-lift flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl mb-5 bg-slate-200">
                <img
                  src={IMG_PRIMARY}
                  alt="İnteraktif İngilizce Üniteleri"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <div className="flex items-center gap-2 text-[#065666] mb-2">
                <BookOpen className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Üniteler</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                Görsel, İşitsel ve Yazılı Öğrenme
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">
                Her ünitede hedef kelimeler, dinleme etkinlikleri, boşluk doldurma ve eşleştirme soruları adım adım ilerler.
              </p>
              <div className="mt-4 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Headphones className="w-3.5 h-3.5 text-[#065666]" />
                  Sesli telaffuz
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('units')}
                  className="text-sm font-semibold text-[#065666] hover:text-[#04414D] inline-flex items-center gap-1 cursor-pointer"
                >
                  İncele <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>

            <article className="bg-[#F1F6F8] border border-slate-200 rounded-2xl p-5 card-lift flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl mb-5 bg-slate-200">
                <img
                  src={IMG_WORKSHEETS}
                  alt="İndirilebilir ve İnteraktif Çalışma Kağıtları"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <div className="flex items-center gap-2 text-[#B45309] mb-2">
                <FileText className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Çalışma Kağıtları</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                İster Ekranda Çöz, İster PDF İndir
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">
                Üyelik gerektirmeden tüm sınıflara özel çalışma kağıtlarını anında interaktif olarak çözebilir veya yazdırılabilir PDF olarak indirebilirsin.
              </p>
              <div className="mt-4 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Volume2 className="w-3.5 h-3.5 text-[#B45309]" />
                  {BUILTIN_WORKSHEETS.length} hazır etkinlik
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('worksheets')}
                  className="text-sm font-semibold text-[#B45309] hover:text-[#92400E] inline-flex items-center gap-1 cursor-pointer"
                >
                  Aç <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>

            <article className="bg-[#F1F6F8] border border-slate-200 rounded-2xl p-5 card-lift flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl mb-5 bg-slate-200">
                <img
                  src={IMG_EXAMS}
                  alt="Güncel Yazılı Senaryoları"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <div className="flex items-center gap-2 text-[#0369A1] mb-2">
                <CheckSquare className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Yazılılar</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                Senaryo Bazlı Sınav Provası
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">
                Dinleme, okuma ve açık uçlu yazma soruları içeren güncel yazılı senaryoları. Üye olmadan çöz veya PDF olarak indir.
              </p>
              <div className="mt-4 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                <span>{BUILTIN_EXAMS.length} örnek yazılı</span>
                <button
                  type="button"
                  onClick={() => onNavigate('exams')}
                  className="text-sm font-semibold text-[#0369A1] hover:text-[#075985] inline-flex items-center gap-1 cursor-pointer"
                >
                  Sınavlara Git <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="rounded-2xl bg-[#064E5B] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance">
              {isSignedIn
                ? 'İlerlemen kaydediliyor, kaldığın yerden devam et.'
                : 'Üye ol, ünite ilerlemeni ve skorlarını kaydet.'}
            </h2>
            <p className="text-white/80 mt-2 text-sm sm:text-base max-w-xl">
              {isSignedIn
                ? 'İstediğin sınıftan ünite seçerek öğrenmeye veya kelime oyunlarında yeni rekor kırmaya devam edebilirsin.'
                : 'Çalışma kağıtları ve yazılılar üyelik gerektirmez; hesabını oluşturarak ünite puanlarını her cihazdan takip edebilirsin.'}
            </p>
          </div>

          <button
            type="button"
            onClick={isSignedIn ? () => onNavigate('units') : onOpenAuth}
            className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-[#F59E0B] text-[#0F172A] font-semibold px-6 py-3 hover:bg-[#D97706] transition-colors cursor-pointer"
          >
            {isSignedIn ? 'Ünitelerime Git' : 'Ücretsiz Üye Ol'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
