import { ArrowRight, BookMarked, BookOpen, Briefcase, CheckSquare, Disc3, FileText, Gamepad2, Globe, GraduationCap, Grid3X3, Headphones, Languages, Layers, Swords, Volume2, Wrench } from 'lucide-react';
import { ALL_UNITS, GRADE_META, LEVEL_GROUPS } from '../data/curriculum';
import { BUILTIN_WORKSHEETS } from '../data/worksheets';
import { BUILTIN_EXAMS } from '../data/exams';
import { AppView, GradeLevel } from '../types';
import { LeaderboardWidget } from './LeaderboardWidget';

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
    title: 'Hafıza Kartları',
    desc: 'Sesli kelimeleri anlamlarıyla eşleştirerek hafızanı güçlendir.',
    icon: Layers,
    accent: 'text-[#065666]',
    bg: 'bg-[#E0F2F4]',
  },
  {
    title: 'Çark Çevir',
    desc: 'Çarkı döndür, ipucuyla hedef sözcüğü tahmin et ve puan topla.',
    icon: Disc3,
    accent: 'text-[#B45309]',
    bg: 'bg-[#FEF3C7]',
  },
  {
    title: 'Kelime Avı',
    desc: 'Harf tablosunun içine gizlenmiş sözcükleri zamana karşı bul.',
    icon: Grid3X3,
    accent: 'text-[#0369A1]',
    bg: 'bg-[#E0F2FE]',
  },
  {
    title: 'Düello',
    desc: 'İki takım veya iki öğrenci aynı ekranda anında yarışsın.',
    icon: Swords,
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

  return (
    <div className="bg-[#F1F6F8]">
      {/* Frameless White Hero */}
      <section className="page-container pt-2">
        <div className="w-full bg-white rounded-3xl overflow-hidden px-5 sm:px-8 pt-4 lg:pt-6 grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 items-end">
          <div className="md:col-span-12 lg:col-span-5 self-center py-3 sm:py-4 lg:py-8 animate-fade-up">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onNavigate('games')}
                className="w-full justify-center inline-flex items-center gap-2 rounded-xl bg-[#065666] border-b-4 border-[#04414D] text-white font-bold text-sm sm:text-[15px] px-4 py-3 sm:py-3.5 shadow-sm hover:bg-[#04414D] hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
              >
                <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                Sözcük Arenası
              </button>
              <button
                type="button"
                onClick={() => onNavigate('units')}
                className="w-full justify-center inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] border-b-4 border-[#B45309] text-[#0F172A] font-bold text-sm sm:text-[15px] px-4 py-3 sm:py-3.5 shadow-sm hover:bg-[#D97706] hover:text-white hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
              >
                <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                Okul Üniteleri
              </button>
              <button
                type="button"
                onClick={() => onNavigate('english')}
                className="w-full justify-center inline-flex items-center gap-1.5 rounded-xl border-2 border-[#065666]/30 bg-white text-[#065666] font-bold text-sm sm:text-[15px] px-4 py-3 sm:py-3.5 shadow-sm hover:border-[#065666] hover:bg-[#E6F2F4] hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
              >
                İngilizce A1–C2
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('german')}
                className="w-full justify-center inline-flex items-center gap-1.5 rounded-xl border-2 border-[#065666]/30 bg-white text-[#065666] font-bold text-sm sm:text-[15px] px-4 py-3 sm:py-3.5 shadow-sm hover:border-[#065666] hover:bg-[#E6F2F4] hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
              >
                Almanca A1–C2
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          <div className="md:col-span-6 lg:col-span-4 flex items-end justify-center lg:justify-end self-end animate-fade-up-delay-1">
            <div className="relative -mx-5 w-[calc(100%+2.5rem)] sm:mx-0 sm:w-full max-w-[540px] md:max-w-none aspect-[1200/860] md:aspect-[1200/772] overflow-hidden pointer-events-none select-none [mask-image:linear-gradient(to_right,transparent_0%,black_4%,black_96%,transparent_100%)]">
              <img
                src={IMG_HERO}
                alt="İzzet Hoca — İngilizce Öğretmeni"
                referrerPolicy="no-referrer"
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] max-w-none h-auto select-none"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          </div>

          <div className="md:col-span-6 lg:col-span-3 pb-6 lg:pb-8 self-end animate-fade-up-delay-2">
            <LeaderboardWidget
              variant="hero"
              maxResults={5}
              title="Liderler"
              subtitle="En yüksek XP"
              onViewAll={() => onNavigate('leaderboard')}
            />
          </div>
        </div>
      </section>

      {/* Rounded Deep-Teal Stat Boxes */}
      <section className="page-container pt-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-2xl bg-[#065666] text-white py-5 px-5 sm:px-6 shadow-xs">
            <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              2 Dil
            </div>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              İngilizce &amp; Almanca
            </p>
          </div>
          <div className="rounded-2xl bg-[#065666] text-white py-5 px-5 sm:px-6 shadow-xs">
            <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#FBBF24]">
              10 Oyun Modu
            </div>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              Yarış, çark, av ve düello
            </p>
          </div>
          <div className="rounded-2xl bg-[#065666] text-white py-5 px-5 sm:px-6 shadow-xs">
            <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              A1–C2 Kurlar
            </div>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              Dil bilgisi + 4 temel beceri
            </p>
          </div>
          <div className="rounded-2xl bg-[#065666] text-white py-5 px-5 sm:px-6 shadow-xs">
            <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              7 Ders Aracı
            </div>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              Akıllı tahta uyumlu
            </p>
          </div>
        </div>
      </section>

      {/* Sözcük Arenası */}
      <section className="page-container pt-8 pb-8">
        <div className="rounded-2xl bg-[#064E5B] text-white p-7 sm:p-9">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FBBF24] mb-2">
                Sözcük Arenası
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                Konunu seç, 10 farklı oyunla dil refleksini güçlendir.
              </h2>
              <p className="text-white/80 text-sm sm:text-base mt-2 max-w-2xl">
                Sınıf üniteleri veya özel kelime paketleriyle 10 farklı oyun modunda pratik yap, ses efektleri ve akıllı tahta desteğiyle sınıfça yarış.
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

      {/* Yabancı Dil Kurları (A1–C2) */}
      <section className="page-container pt-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#065666] mb-1.5">
              Kur Programları
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              Yabancı Dil Kurları (A1–C2)
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Her kurda dil bilgisi konu anlatımıyla birlikte okuma, dinleme, konuşma ve yazma alıştırmalarını adım adım tamamla.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <button
            type="button"
            onClick={() => onNavigate('english')}
            className="group text-left rounded-2xl border border-slate-200 bg-white p-6 hover:border-[#065666] hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#E0F2F4] text-[#065666] flex items-center justify-center shrink-0">
                <Globe className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-[#065666] group-hover:translate-x-0.5 transition-all" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#0F172A] mt-4">
              İngilizce Kur Programı
            </h3>
            <p className="text-sm text-slate-600 mt-1.5">
              Grammar · Reading · Listening · Speaking · Writing
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((lvl) => (
                <span
                  key={lvl}
                  className="px-2.5 py-1 rounded-md text-xs font-bold bg-[#F1F6F8] text-[#065666] group-hover:bg-[#065666] group-hover:text-white transition-colors"
                >
                  {lvl}
                </span>
              ))}
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('german')}
            className="group text-left rounded-2xl border border-slate-200 bg-white p-6 hover:border-[#D97706] hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0">
                <Languages className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-[#B45309] group-hover:translate-x-0.5 transition-all" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#0F172A] mt-4">
              Almanca Kur Programı
            </h3>
            <p className="text-sm text-slate-600 mt-1.5">
              Grammar · Reading · Listening · Speaking · Writing
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((lvl) => (
                <span
                  key={lvl}
                  className="px-2.5 py-1 rounded-md text-xs font-bold bg-[#FFFBEB] text-[#B45309] group-hover:bg-[#D97706] group-hover:text-white transition-colors"
                >
                  {lvl}
                </span>
              ))}
            </div>
          </button>
        </div>
      </section>

      {/* Okul Kademeleri (İngilizce & Almanca) */}
      <section className="page-container pt-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#065666] mb-1.5">
              Maarif Model Uyumlu
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              Okul Kademeleri (İngilizce &amp; Almanca)
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Her kademede hem İngilizce hem Almanca için ünite, kelime, diyalog ve etkileşimli alıştırmalar hazır.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              view: 'school_primary' as AppView,
              title: 'İlkokul (2–4)',
              desc: 'Temel sözcükler, şarkı tadında kalıplar ve sesli dinleme etkinlikleri.',
              badge: 'Maarif Model Uyumlu',
              accent: 'bg-[#E0F2F4] text-[#065666]',
            },
            {
              view: 'school_middle' as AppView,
              title: 'Ortaokul (5–8)',
              desc: 'Günlük iletişim, okuma parçaları, kelime oyunları ve sınav pratiği.',
              badge: 'Maarif Model Uyumlu',
              accent: 'bg-[#FEF3C7] text-[#B45309]',
            },
            {
              view: 'school_high' as AppView,
              title: 'Lise (9–12)',
              desc: 'Akademik okuma, konuşma görevleri, ileri dil bilgisi ve YDT hazırlığı.',
              badge: 'Maarif Model Uyumlu',
              accent: 'bg-[#E0F2FE] text-[#0369A1]',
            },
          ].map((stage) => (
            <button
              key={stage.view}
              type="button"
              onClick={() => onNavigate(stage.view)}
              className="group text-left rounded-2xl border border-slate-200 bg-white p-6 hover:border-[#065666] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stage.accent}`}>
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#065666]">
                    {stage.badge}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#0F172A] mt-4">
                  {stage.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {stage.desc}
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#065666] group-hover:gap-2.5 transition-all">
                İngilizce &amp; Almanca&apos;ya Gir
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Sınıf Araçları & Kaynaklar */}
      <section className="page-container pt-14">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#065666] mb-1.5">
            Öğretmen &amp; Öğrenci Merkezi
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
            Sınıf Araçları &amp; Kaynaklar
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              view: 'tools' as AppView,
              title: 'Sınıf Araçları',
              desc: 'Kronometre, kura çekici, puan tablosu, gürültü ölçer ve daha fazlası.',
              icon: Wrench,
              iconClass: 'bg-[#E0F2F4] text-[#065666]',
            },
            {
              view: 'grammar' as AppView,
              title: 'Dil Bilgisi',
              desc: 'Seviyeye göre özet tablolar, örnek cümleler ve hızlı alıştırmalar.',
              icon: BookMarked,
              iconClass: 'bg-[#FEF3C7] text-[#B45309]',
            },
            {
              view: 'business' as AppView,
              title: 'İş İngilizcesi',
              desc: 'E-posta kalıpları, toplantı diyalogları ve mülakat hazırlık kartları.',
              icon: Briefcase,
              iconClass: 'bg-[#E0F2FE] text-[#0369A1]',
            },
            {
              view: 'resources' as AppView,
              title: 'Kaynak Merkezi',
              desc: 'Deyimler, fiil öbekleri, eş-zıt anlamlılar ve okuma materyalleri.',
              icon: BookOpen,
              iconClass: 'bg-[#CCFBF1] text-[#0F766E]',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => onNavigate(item.view)}
                className="group text-left rounded-xl border border-slate-200 bg-white p-5 hover:border-[#065666] hover:shadow-sm transition-all cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.iconClass}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-base font-bold text-[#0F172A] mt-3.5 group-hover:text-[#065666] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Sınıfını Seç, Hemen Başla */}
      <section className="page-container py-12">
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
      <section className="page-container py-4">
        <div className="bg-white rounded-3xl border border-slate-200/70 p-6 sm:p-10">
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
      <section className="page-container pt-10 pb-14">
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
