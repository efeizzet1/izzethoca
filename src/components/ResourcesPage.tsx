import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Presentation,
  FileText,
  Users,
  Award,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  Printer,
  Clock,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from 'lucide-react';
import {
  SMARTBOARD_DECKS,
  STUDY_CHEAT_SHEETS,
  CLASSROOM_ACTIVITIES,
  EXAM_PREP_PACKS,
} from '../data/resourcesData';
import { playCorrect, playWin, playWrong } from '../lib/soundFx';

type ResourceTab = 'decks' | 'cheatsheets' | 'activities' | 'exams';

const TABS: { id: ResourceTab; label: string; icon: typeof Presentation }[] = [
  { id: 'decks', label: 'Akıllı Tahta Sunumları', icon: Presentation },
  { id: 'cheatsheets', label: 'Çalışma Özetleri', icon: FileText },
  { id: 'activities', label: 'Sınıf İçi Etkinlikler', icon: Users },
  { id: 'exams', label: 'Sınav Hazırlık', icon: Award },
];

export function ResourcesPage() {
  const [tab, setTab] = useState<ResourceTab>('decks');
  const [deckId, setDeckId] = useState(SMARTBOARD_DECKS[0]?.id ?? '');
  const [slideIdx, setSlideIdx] = useState(0);
  const [showNote, setShowNote] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const deckRef = useRef<HTMLDivElement>(null);

  const [sheetId, setSheetId] = useState(STUDY_CHEAT_SHEETS[0]?.id ?? '');
  const [copiedSheet, setCopiedSheet] = useState(false);

  const [packId, setPackId] = useState(EXAM_PREP_PACKS[0]?.id ?? '');
  const [examStarted, setExamStarted] = useState(false);
  const [examFinished, setExamFinished] = useState(false);
  const [examAnswers, setExamAnswers] = useState<Record<number, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(
    (EXAM_PREP_PACKS[0]?.durationMin ?? 10) * 60
  );

  const activeDeck = useMemo(
    () => SMARTBOARD_DECKS.find((d) => d.id === deckId) ?? SMARTBOARD_DECKS[0],
    [deckId]
  );

  const activeSlide = activeDeck.slides[slideIdx] ?? activeDeck.slides[0];

  const activeSheet = useMemo(
    () =>
      STUDY_CHEAT_SHEETS.find((s) => s.id === sheetId) ?? STUDY_CHEAT_SHEETS[0],
    [sheetId]
  );

  const activePack = useMemo(
    () => EXAM_PREP_PACKS.find((p) => p.id === packId) ?? EXAM_PREP_PACKS[0],
    [packId]
  );

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    if (tab !== 'exams' || !examStarted || examFinished) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setExamFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [tab, examStarted, examFinished]);

  const toggleFullscreen = async () => {
    if (!deckRef.current) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await deckRef.current.requestFullscreen();
      }
    } catch {
      // Fullscreen unavailable in restricted containers
    }
  };

  const handleCopySheet = async () => {
    const lines = [
      activeSheet.titleTr,
      activeSheet.headers.join(' | '),
      ...activeSheet.rows.map((r) => `${r.colA} | ${r.colB} | ${r.colC}`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedSheet(true);
      window.setTimeout(() => setCopiedSheet(false), 1800);
    } catch {
      setCopiedSheet(false);
    }
  };

  const selectPack = (id: string) => {
    const pack = EXAM_PREP_PACKS.find((p) => p.id === id) ?? EXAM_PREP_PACKS[0];
    setPackId(pack.id);
    setExamStarted(false);
    setExamFinished(false);
    setExamAnswers({});
    setSecondsLeft(pack.durationMin * 60);
  };

  const examScore = useMemo(() => {
    let correct = 0;
    activePack.questions.forEach((q, idx) => {
      if (examAnswers[idx] === q.answer) correct += 1;
    });
    return { correct, total: activePack.questions.length };
  }, [activePack, examAnswers]);

  const handleFinishExam = () => {
    setExamFinished(true);
    if (examScore.correct >= Math.ceil(examScore.total * 0.6)) playWin();
    else playWrong();
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#F1F6F8] py-8 sm:py-10">
      <div className="page-container">
        <div className="bg-[#062B33] text-white rounded-3xl p-6 sm:p-8 lg:p-10 mb-8 shadow-sm">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-[0.14em] mb-3">
              <Presentation className="w-4 h-4" />
              Kaynaklar &amp; Ders Materyalleri
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
              Akıllı tahta sunumları, özet tablolar ve sınav pratikleri.
            </h1>
            <p className="mt-3 text-teal-100/90 text-base leading-relaxed">
              Öğretmen ve öğrenciler için özgün hazırlanmış ders sunumlarını,
              yazdırılabilir özet tabloları, sınıf içi etkinlik kartlarını ve
              süreli LGS · YDT · YDS mini denemelerini üyelik olmadan kullan.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#F59E0B] text-[#062B33]'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {tab === 'decks' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {SMARTBOARD_DECKS.map((d) => {
                const active = d.id === activeDeck.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      setDeckId(d.id);
                      setSlideIdx(0);
                    }}
                    className={`text-left p-4 rounded-2xl border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#065666] border-[#065666] text-white'
                        : 'bg-white border-slate-200/80 text-slate-800 hover:bg-[#F6F8F9]'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        active ? 'text-amber-300' : 'text-[#D97706]'
                      }`}
                    >
                      {d.level} · {d.slides.length} slayt
                    </div>
                    <div className="font-extrabold text-base mt-1">{d.title}</div>
                    <div
                      className={`text-xs mt-1 ${
                        active ? 'text-teal-100' : 'text-slate-500'
                      }`}
                    >
                      {d.subtitleTr}
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              ref={deckRef}
              className={`bg-white rounded-3xl border border-slate-200/80 shadow-sm flex flex-col justify-between ${
                isFullscreen ? 'p-10 min-h-screen' : 'p-6 sm:p-10 min-h-[420px]'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-100">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#065666]">
                      {activeDeck.title} · Slayt{' '}
                      <span className="tabular-nums">
                        {slideIdx + 1} / {activeDeck.slides.length}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowNote((n) => !n)}
                      className="px-3 py-1.5 rounded-lg bg-[#F1F6F8] text-[#065666] text-xs font-bold hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {showNote ? 'Öğretmen Notunu Gizle' : 'Öğretmen Notunu Göster'}
                    </button>
                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#062B33] text-white text-xs font-bold hover:bg-[#065666] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isFullscreen ? (
                        <>
                          <Minimize2 className="w-3.5 h-3.5" />
                          Küçült
                        </>
                      ) : (
                        <>
                          <Maximize2 className="w-3.5 h-3.5" />
                          Tam Ekran
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#062B33] mb-5">
                  {activeSlide.heading}
                </h2>
                <ul className="space-y-2.5 mb-6">
                  {activeSlide.keyPoints.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-base sm:text-lg text-slate-700"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#F59E0B] mt-2.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-2xl bg-[#F1F6F8] border border-teal-900/10 p-5 mb-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#065666] mb-1">
                    Örnek Kullanım
                  </div>
                  <p className="text-base sm:text-xl font-bold text-[#062B33]">
                    {activeSlide.exampleEn}
                  </p>
                </div>
                {showNote && (
                  <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-950">
                    <strong className="mr-1">Öğretmen Notu:</strong>
                    {activeSlide.teacherNoteTr}
                  </div>
                )}
              </div>

              <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={slideIdx === 0}
                  onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F1F6F8] text-[#062B33] text-sm font-bold hover:bg-slate-200 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Önceki Slayt
                </button>
                <div className="flex gap-1.5">
                  {activeDeck.slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Slayt ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        idx === slideIdx
                          ? 'w-7 bg-[#F59E0B]'
                          : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  disabled={slideIdx >= activeDeck.slides.length - 1}
                  onClick={() =>
                    setSlideIdx((i) =>
                      Math.min(activeDeck.slides.length - 1, i + 1)
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#065666] text-white text-sm font-bold hover:bg-[#064E5B] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Sonraki Slayt
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {tab === 'cheatsheets' && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {STUDY_CHEAT_SHEETS.map((sheet) => {
                const active = sheet.id === activeSheet.id;
                return (
                  <button
                    key={sheet.id}
                    type="button"
                    onClick={() => {
                      setSheetId(sheet.id);
                      setCopiedSheet(false);
                    }}
                    className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#065666] text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-[#F6F8F9]'
                    }`}
                  >
                    {sheet.titleTr}
                  </button>
                );
              })}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="p-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
                    {activeSheet.categoryTr}
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#062B33] mt-0.5">
                    {activeSheet.titleTr}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2 print:hidden">
                  <button
                    type="button"
                    onClick={handleCopySheet}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      copiedSheet
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#F1F6F8] text-[#062B33] hover:bg-slate-200'
                    }`}
                  >
                    {copiedSheet ? (
                      <>
                        <Check className="w-4 h-4" />
                        Kopyalandı
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Metin Olarak Kopyala
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#065666] text-white text-xs font-bold hover:bg-[#064E5B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    Yazdır
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F1F6F8] text-[#062B33] text-xs uppercase tracking-wider">
                      {activeSheet.headers.map((h) => (
                        <th key={h} className="px-6 py-3.5 font-extrabold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {activeSheet.rows.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/70">
                        <td className="px-6 py-3.5 font-bold text-[#062B33]">
                          {row.colA}
                        </td>
                        <td className="px-6 py-3.5 text-slate-700">{row.colB}</td>
                        <td className="px-6 py-3.5 text-slate-600">{row.colC}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === 'activities' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLASSROOM_ACTIVITIES.map((act) => (
              <article
                key={act.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#D97706] mb-2">
                    <span>{act.level}</span>
                    <span className="text-slate-300">·</span>
                    <span className="text-[#065666]">{act.duration}</span>
                    <span className="text-slate-300">·</span>
                    <span className="text-slate-600">{act.groupSize}</span>
                  </div>
                  <h2 className="text-xl font-extrabold text-[#062B33]">
                    {act.titleTr}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1.5 mb-4">
                    {act.goalTr}
                  </p>
                  <ol className="space-y-2 text-sm text-slate-700">
                    {act.stepsTr.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-md bg-[#F1F6F8] text-[#065666] font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            ))}
          </div>
        )}

        {tab === 'exams' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {EXAM_PREP_PACKS.map((pack) => {
                const active = pack.id === activePack.id;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => selectPack(pack.id)}
                    className={`text-left p-5 rounded-2xl border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#065666] border-[#065666] text-white'
                        : 'bg-white border-slate-200/80 text-slate-800 hover:bg-[#F6F8F9]'
                    }`}
                  >
                    <div
                      className={`text-xs font-extrabold uppercase tracking-widest ${
                        active ? 'text-amber-300' : 'text-[#D97706]'
                      }`}
                    >
                      {pack.examCode} · {pack.durationMin} dk
                    </div>
                    <div className="font-extrabold text-lg mt-1">
                      {pack.titleTr}
                    </div>
                    <div
                      className={`text-xs mt-1 leading-relaxed ${
                        active ? 'text-teal-100' : 'text-slate-500'
                      }`}
                    >
                      {pack.summaryTr}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-100">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#062B33]">
                    {activePack.titleTr}
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    {activePack.questions.length} soru · Süre: {activePack.durationMin} dakika
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F1F6F8] text-[#062B33] font-extrabold text-sm tabular-nums">
                    <Clock className="w-4 h-4 text-[#D97706]" />
                    {formatTimer(secondsLeft)}
                  </div>
                  {!examStarted ? (
                    <button
                      type="button"
                      onClick={() => setExamStarted(true)}
                      className="px-4 py-2 rounded-xl bg-[#F59E0B] text-[#062B33] text-sm font-bold hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Denemeyi Başlat
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => selectPack(activePack.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Sıfırla
                    </button>
                  )}
                </div>
              </div>

              {!examStarted ? (
                <div className="text-center py-10">
                  <p className="text-slate-600 max-w-lg mx-auto mb-5">
                    {activePack.summaryTr} Denemeyi başlattığında süre geri
                    saymaya başlar ve sonunda tüm soruların Türkçe çözüm
                    açıklamalarını görebilirsin.
                  </p>
                  <button
                    type="button"
                    onClick={() => setExamStarted(true)}
                    className="px-6 py-3 rounded-xl bg-[#065666] text-white font-bold hover:bg-[#064E5B] transition-colors cursor-pointer"
                  >
                    {activePack.examCode} Mini Denemeye Başla
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {activePack.questions.map((q, qIdx) => {
                    const chosen = examAnswers[qIdx];
                    const isCorrect = chosen === q.answer;
                    return (
                      <div
                        key={qIdx}
                        className="rounded-xl bg-[#F6F8F9] border border-slate-200/70 p-4 sm:p-5"
                      >
                        <p className="font-bold text-[#062B33] text-sm sm:text-base mb-3">
                          <span className="text-[#D97706] mr-1.5 tabular-nums">
                            {qIdx + 1}.
                          </span>
                          {q.q}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {q.options.map((opt, optIdx) => {
                            let cls =
                              chosen === optIdx
                                ? 'bg-[#065666] border-[#065666] text-white font-semibold'
                                : 'bg-white border-slate-200 text-slate-800 hover:border-[#065666]';
                            if (examFinished) {
                              if (optIdx === q.answer) {
                                cls =
                                  'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                              } else if (optIdx === chosen) {
                                cls = 'bg-rose-50 border-rose-400 text-rose-900';
                              } else {
                                cls =
                                  'bg-white/60 border-slate-200 text-slate-400';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={examFinished}
                                onClick={() => {
                                  setExamAnswers((prev) => ({
                                    ...prev,
                                    [qIdx]: optIdx,
                                  }));
                                  if (optIdx === q.answer) playCorrect();
                                }}
                                className={`text-left px-3.5 py-2.5 rounded-xl border text-sm transition-colors flex items-center justify-between gap-2 ${cls} ${
                                  examFinished ? 'cursor-default' : 'cursor-pointer'
                                }`}
                              >
                                <span>{opt}</span>
                                {examFinished && optIdx === q.answer && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                )}
                                {examFinished &&
                                  optIdx === chosen &&
                                  optIdx !== q.answer && (
                                    <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                                  )}
                              </button>
                            );
                          })}
                        </div>
                        {examFinished && (
                          <p
                            className={`mt-3 text-xs sm:text-sm rounded-lg px-3.5 py-2.5 ${
                              isCorrect
                                ? 'bg-emerald-50 text-emerald-900 border border-emerald-200/70'
                                : 'bg-amber-50 text-amber-950 border border-amber-200/70'
                            }`}
                          >
                            <strong className="mr-1">
                              {isCorrect ? 'Doğru!' : 'Çözüm:'}
                            </strong>
                            {q.explanationTr}
                          </p>
                        )}
                      </div>
                    );
                  })}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    {!examFinished ? (
                      <button
                        type="button"
                        onClick={handleFinishExam}
                        className="px-6 py-3 rounded-xl bg-[#F59E0B] text-[#062B33] font-extrabold text-sm hover:bg-[#FBBF24] transition-colors cursor-pointer"
                      >
                        Denemeyi Bitir ve Sonuçları Gör
                      </button>
                    ) : (
                      <div className="w-full rounded-2xl bg-[#062B33] text-white p-5 flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <div className="text-xs uppercase tracking-wider text-amber-300 font-bold">
                            {activePack.examCode} Mini Deneme Sonucu
                          </div>
                          <p className="text-xl font-extrabold mt-0.5 tabular-nums">
                            {examScore.correct} Doğru / {examScore.total} Soru
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => selectPack(activePack.id)}
                          className="px-4 py-2 rounded-xl bg-[#F59E0B] text-[#062B33] text-sm font-bold hover:bg-[#FBBF24] transition-colors cursor-pointer"
                        >
                          Yeniden Çöz
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
