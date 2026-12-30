import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  XCircle,
  Volume2,
  RotateCcw,
  AlertTriangle,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { GRAMMAR_TOPICS, GrammarTopic } from '../data/grammarData';
import { speakEnglish } from '../lib/audio';
import { playCorrect, playWrong } from '../lib/soundFx';

type LevelFilter = 'Tümü' | GrammarTopic['level'];

const LEVEL_FILTERS: LevelFilter[] = ['Tümü', 'A1–A2', 'B1', 'B2–C1'];

export function GrammarPage() {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('Tümü');
  const [activeId, setActiveId] = useState<string>(GRAMMAR_TOPICS[0]?.id ?? '');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showSummary, setShowSummary] = useState(false);

  const filteredTopics = useMemo(() => {
    if (levelFilter === 'Tümü') return GRAMMAR_TOPICS;
    return GRAMMAR_TOPICS.filter((t) => t.level === levelFilter);
  }, [levelFilter]);

  const activeTopic = useMemo(() => {
    return (
      filteredTopics.find((t) => t.id === activeId) ??
      filteredTopics[0] ??
      GRAMMAR_TOPICS[0]
    );
  }, [filteredTopics, activeId]);

  const handleSelectTopic = (id: string) => {
    setActiveId(id);
    setShowSummary(false);
  };

  const handleFilterChange = (filter: LevelFilter) => {
    setLevelFilter(filter);
    const nextList =
      filter === 'Tümü'
        ? GRAMMAR_TOPICS
        : GRAMMAR_TOPICS.filter((t) => t.level === filter);
    if (nextList.length > 0 && !nextList.some((t) => t.id === activeId)) {
      setActiveId(nextList[0].id);
    }
    setShowSummary(false);
  };

  const handleAnswer = (qIndex: number, optionIndex: number) => {
    const key = `${activeTopic.id}:${qIndex}`;
    if (answers[key] !== undefined) return;
    const isRight = optionIndex === activeTopic.quiz[qIndex].answer;
    if (isRight) playCorrect();
    else playWrong();
    setAnswers((prev) => ({ ...prev, [key]: optionIndex }));
  };

  const handleResetQuiz = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      activeTopic.quiz.forEach((_, idx) => {
        delete next[`${activeTopic.id}:${idx}`];
      });
      return next;
    });
    setShowSummary(false);
  };

  const quizStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    activeTopic.quiz.forEach((item, idx) => {
      const chosen = answers[`${activeTopic.id}:${idx}`];
      if (chosen !== undefined) {
        answered += 1;
        if (chosen === item.answer) correct += 1;
      }
    });
    return { answered, correct, total: activeTopic.quiz.length };
  }, [activeTopic, answers]);

  return (
    <div className="min-h-screen bg-[#F1F6F8] py-8 sm:py-10">
      <div className="page-container">
        <div className="bg-[#062B33] text-white rounded-3xl p-6 sm:p-8 lg:p-10 mb-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-[0.14em] mb-3">
                <BookOpen className="w-4 h-4" />
                Dil Bilgisi Rehberi · İngilizce
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
                Kuralları formülle değil, örnek ve alıştırmayla kavra.
              </h1>
              <p className="mt-3 text-teal-100/90 text-base leading-relaxed">
                A1’den C1’e kadar en kritik yapıları net kalıplar, sık yapılan
                hatalar, sesli örnek cümleler ve anında çözülen konu testleriyle
                pekiştir.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {LEVEL_FILTERS.map((lvl) => {
                const active = levelFilter === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => handleFilterChange(lvl)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#F59E0B] text-[#062B33]'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-3 sm:p-4 lg:sticky lg:top-20">
            <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-slate-100">
              <h2 className="text-sm font-bold text-[#062B33] uppercase tracking-wider">
                Konu Başlıkları
              </h2>
              <span className="text-xs font-semibold text-slate-500 tabular-nums">
                {filteredTopics.length} konu
              </span>
            </div>
            <div className="space-y-1.5 max-h-[65vh] overflow-y-auto pr-1">
              {filteredTopics.map((topic) => {
                const isActive = topic.id === activeTopic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleSelectTopic(topic.id)}
                    className={`w-full text-left px-3.5 py-3 rounded-xl transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-[#065666] text-white'
                        : 'hover:bg-[#F1F6F8] text-slate-800'
                    }`}
                  >
                    <div className="min-w-0">
                      <div
                        className={`text-[11px] font-bold tracking-wider uppercase ${
                          isActive ? 'text-amber-300' : 'text-[#065666]'
                        }`}
                      >
                        {topic.level}
                      </div>
                      <div className="font-bold text-sm truncate mt-0.5">
                        {topic.title}
                      </div>
                      <div
                        className={`text-xs truncate ${
                          isActive ? 'text-teal-100' : 'text-slate-500'
                        }`}
                      >
                        {topic.titleTr}
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-amber-300' : 'text-slate-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </aside>

          <main className="lg:col-span-8 space-y-6">
            <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#D97706]">
                    Seviye {activeTopic.level}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#062B33] mt-1">
                    {activeTopic.title}
                  </h2>
                  <p className="text-sm font-medium text-slate-500 mt-1">
                    {activeTopic.titleTr}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-xs font-semibold text-slate-500">
                    Test Durumu
                  </div>
                  <div className="text-lg font-extrabold text-[#065666] tabular-nums">
                    {quizStats.correct} / {quizStats.total}
                  </div>
                </div>
              </div>

              <p className="text-slate-700 leading-relaxed mb-6">
                {activeTopic.summaryTr}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
                <div className="rounded-xl bg-[#F1F6F8] p-4 border border-teal-900/10">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1.5">
                    Olumlu Yapı (+)
                  </div>
                  <p className="text-sm font-semibold text-[#062B33] leading-snug">
                    {activeTopic.formula.positive}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F1F6F8] p-4 border border-teal-900/10">
                  <div className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-1.5">
                    Olumsuz Yapı (−)
                  </div>
                  <p className="text-sm font-semibold text-[#062B33] leading-snug">
                    {activeTopic.formula.negative}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F1F6F8] p-4 border border-teal-900/10">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#065666] mb-1.5">
                    Soru Yapısı (?)
                  </div>
                  <p className="text-sm font-semibold text-[#062B33] leading-snug">
                    {activeTopic.formula.question}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-sm font-bold text-[#062B33] uppercase tracking-wider mb-2.5">
                  İpucu Kelimeler (Signal Words)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {activeTopic.signalWords.map((word) => (
                    <span
                      key={word}
                      className="px-3 py-1 rounded-lg bg-amber-50 text-amber-900 border border-amber-200/80 text-xs font-semibold"
                    >
                      {word}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 sm:p-5">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm mb-2">
                  <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0" />
                  Sık Yapılan Hata
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm mb-2">
                  <div className="bg-white/80 rounded-lg p-3 border border-rose-200/70">
                    <span className="text-xs font-bold text-rose-700 block mb-0.5">
                      Yanlış
                    </span>
                    <span className="line-through text-slate-600">
                      {activeTopic.commonMistake.wrong}
                    </span>
                  </div>
                  <div className="bg-white/80 rounded-lg p-3 border border-emerald-200/70">
                    <span className="text-xs font-bold text-emerald-700 block mb-0.5">
                      Doğru
                    </span>
                    <span className="font-semibold text-[#062B33]">
                      {activeTopic.commonMistake.right}
                    </span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-amber-950/85">
                  {activeTopic.commonMistake.noteTr}
                </p>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
              <h3 className="text-lg font-extrabold text-[#062B33] mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#F59E0B]" />
                Sesli Örnek Cümleler
              </h3>
              <div className="divide-y divide-slate-100">
                {activeTopic.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-[#062B33] font-semibold text-base">
                        {ex.en}
                      </p>
                      <p className="text-slate-500 text-sm mt-0.5">{ex.tr}</p>
                      {ex.highlight && (
                        <span className="inline-block mt-1.5 text-xs font-semibold text-[#065666]">
                          Vurgu: {ex.highlight}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(ex.en)}
                      className="p-2.5 rounded-xl bg-[#F1F6F8] text-[#065666] hover:bg-[#065666] hover:text-white transition-colors shrink-0 cursor-pointer"
                      aria-label={`Örneği dinle: ${ex.en}`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h3 className="text-lg font-extrabold text-[#062B33]">
                    Konu Pekiştirme Testi
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Her soruda doğru yanıtı seç; anında Türkçe açıklamasını gör.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#065666] bg-[#F1F6F8] hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Testi Sıfırla
                </button>
              </div>

              <div className="space-y-5">
                {activeTopic.quiz.map((item, qIdx) => {
                  const chosen = answers[`${activeTopic.id}:${qIdx}`];
                  const isAnswered = chosen !== undefined;
                  const isCorrect = chosen === item.answer;

                  return (
                    <div
                      key={qIdx}
                      className="rounded-xl border border-slate-200/80 p-4 sm:p-5 bg-[#F6F8F9]"
                    >
                      <p className="font-bold text-[#062B33] text-sm sm:text-base mb-3">
                        <span className="text-[#D97706] mr-1.5 tabular-nums">
                          {qIdx + 1}.
                        </span>
                        {item.q}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {item.options.map((opt, optIdx) => {
                          let stateCls =
                            'bg-white border-slate-200 text-slate-800 hover:border-[#065666] hover:bg-teal-50/40';
                          if (isAnswered) {
                            if (optIdx === item.answer) {
                              stateCls =
                                'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                            } else if (optIdx === chosen) {
                              stateCls =
                                'bg-rose-50 border-rose-400 text-rose-900';
                            } else {
                              stateCls =
                                'bg-white/60 border-slate-200 text-slate-400';
                            }
                          }
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={isAnswered}
                              onClick={() => handleAnswer(qIdx, optIdx)}
                              className={`text-left px-3.5 py-2.5 rounded-xl border text-sm transition-colors flex items-center justify-between gap-2 ${stateCls} ${
                                isAnswered ? 'cursor-default' : 'cursor-pointer'
                              }`}
                            >
                              <span>{opt}</span>
                              {isAnswered && optIdx === item.answer && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                              )}
                              {isAnswered &&
                                optIdx === chosen &&
                                optIdx !== item.answer && (
                                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                                )}
                            </button>
                          );
                        })}
                      </div>
                      {isAnswered && (
                        <div
                          className={`mt-3 text-xs sm:text-sm rounded-lg px-3.5 py-2.5 ${
                            isCorrect
                              ? 'bg-emerald-50 text-emerald-900 border border-emerald-200/70'
                              : 'bg-amber-50 text-amber-950 border border-amber-200/70'
                          }`}
                        >
                          <strong className="mr-1">
                            {isCorrect ? 'Harika!' : 'Açıklama:'}
                          </strong>
                          {item.explanationTr}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {quizStats.answered === quizStats.total && quizStats.total > 0 && (
                <div className="mt-6 rounded-2xl bg-[#062B33] text-white p-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-amber-300 font-bold">
                      Konu Testi Tamamlandı
                    </div>
                    <p className="text-lg font-extrabold mt-0.5 tabular-nums">
                      Doğru Sayısı: {quizStats.correct} / {quizStats.total}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowSummary((s) => !s)}
                    className="px-4 py-2 rounded-xl bg-[#F59E0B] text-[#062B33] text-sm font-bold hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {showSummary ? 'Özeti Gizle' : 'Performansı Değerlendir'}
                  </button>
                  {showSummary && (
                    <p className="w-full text-sm text-teal-100">
                      {quizStats.correct === quizStats.total
                        ? 'Tüm soruları doğru çözdün. Bir sonraki dil bilgisi konusuna geçebilirsin.'
                        : 'Yanlış yaptığın soruların Türkçe açıklamalarını inceleyip testi yeniden çözebilirsin.'}
                    </p>
                  )}
                </div>
              )}
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
