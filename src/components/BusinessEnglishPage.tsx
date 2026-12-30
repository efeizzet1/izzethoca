import { useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  MessageSquare,
  Mail,
  Quote,
  HelpCircle,
  Volume2,
  Square,
  Copy,
  Check,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from 'lucide-react';
import {
  BUSINESS_DIALOGUES,
  BUSINESS_EMAILS,
  BUSINESS_PHRASES,
  BUSINESS_QUIZ,
} from '../data/businessData';
import { speakEnglish, stopSpeaking } from '../lib/audio';
import { playCorrect, playWrong } from '../lib/soundFx';

type TabId = 'dialogues' | 'emails' | 'phrases' | 'quiz';

const TABS: { id: TabId; label: string; icon: typeof MessageSquare }[] = [
  { id: 'dialogues', label: 'Diyaloglar', icon: MessageSquare },
  { id: 'emails', label: 'E-posta Atölyesi', icon: Mail },
  { id: 'phrases', label: 'İfadeler & Terimler', icon: Quote },
  { id: 'quiz', label: 'Senaryo Testi', icon: HelpCircle },
];

export function BusinessEnglishPage() {
  const [tab, setTab] = useState<TabId>('dialogues');
  const [dialogueId, setDialogueId] = useState(BUSINESS_DIALOGUES[0]?.id ?? '');
  const [showTr, setShowTr] = useState(true);
  const [emailId, setEmailId] = useState(BUSINESS_EMAILS[0]?.id ?? '');
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [phraseCategory, setPhraseCategory] = useState<string>('Tümü');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const activeDialogue = useMemo(
    () =>
      BUSINESS_DIALOGUES.find((d) => d.id === dialogueId) ??
      BUSINESS_DIALOGUES[0],
    [dialogueId]
  );

  const activeEmail = useMemo(
    () => BUSINESS_EMAILS.find((e) => e.id === emailId) ?? BUSINESS_EMAILS[0],
    [emailId]
  );

  const resolvedValues = useMemo(() => {
    const values: Record<string, string> = {};
    activeEmail.fields.forEach((f) => {
      const storeKey = `${activeEmail.id}:${f.key}`;
      values[f.key] =
        fieldValues[storeKey] !== undefined
          ? fieldValues[storeKey]
          : f.defaultValue;
    });
    return values;
  }, [activeEmail, fieldValues]);

  const renderedEmailBody = useMemo(() => {
    return activeEmail.bodyTemplate.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
      return resolvedValues[key] ?? `{{${key}}}`;
    });
  }, [activeEmail, resolvedValues]);

  const renderedSubject = useMemo(() => {
    return activeEmail.subject.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
      return resolvedValues[key] ?? `{{${key}}}`;
    });
  }, [activeEmail, resolvedValues]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(BUSINESS_PHRASES.map((p) => p.categoryTr)));
    return ['Tümü', ...unique];
  }, []);

  const filteredPhrases = useMemo(() => {
    if (phraseCategory === 'Tümü') return BUSINESS_PHRASES;
    return BUSINESS_PHRASES.filter((p) => p.categoryTr === phraseCategory);
  }, [phraseCategory]);

  const quizScore = useMemo(() => {
    let correct = 0;
    let answered = 0;
    BUSINESS_QUIZ.forEach((q, idx) => {
      if (quizAnswers[idx] !== undefined) {
        answered += 1;
        if (quizAnswers[idx] === q.answer) correct += 1;
      }
    });
    return { correct, answered, total: BUSINESS_QUIZ.length };
  }, [quizAnswers]);

  const handleCopyEmail = async () => {
    const text = `Subject: ${renderedSubject}\n\n${renderedEmailBody}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handlePlayAll = () => {
    const full = activeDialogue.lines.map((l) => `${l.speaker}: ${l.en}`).join('. ');
    speakEnglish(full, 0.92);
  };

  const handleQuizSelect = (qIdx: number, optIdx: number) => {
    if (quizAnswers[qIdx] !== undefined) return;
    if (optIdx === BUSINESS_QUIZ[qIdx].answer) playCorrect();
    else playWrong();
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  return (
    <div className="min-h-screen bg-[#F1F6F8] py-8 sm:py-10">
      <div className="page-container">
        <div className="bg-[#062B33] text-white rounded-3xl p-6 sm:p-8 lg:p-10 mb-8 shadow-sm">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-[0.14em] mb-3">
              <Briefcase className="w-4 h-4" />
              İş İngilizcesi Atölyesi
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
              Toplantı, e-posta ve profesyonel iletişimde net konuş.
            </h1>
            <p className="mt-3 text-teal-100/90 text-base leading-relaxed">
              Gerçek iş ortamı diyaloglarını sesli dinle, düzenlenebilir e-posta
              şablonlarını kendi bilgilerinle oluştur ve senaryo testleriyle
              pratik yap.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setTab(id);
                  }}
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

        {tab === 'dialogues' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <aside className="lg:col-span-4 space-y-2.5">
              {BUSINESS_DIALOGUES.map((d) => {
                const active = d.id === activeDialogue.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      stopSpeaking();
                      setDialogueId(d.id);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border transition-colors cursor-pointer ${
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
                      Seviye {d.level}
                    </div>
                    <div className="font-extrabold text-base mt-1">{d.title}</div>
                    <div
                      className={`text-xs mt-1 leading-relaxed ${
                        active ? 'text-teal-100' : 'text-slate-500'
                      }`}
                    >
                      {d.contextTr}
                    </div>
                  </button>
                );
              })}
            </aside>

            <section className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 mb-6 border-b border-slate-100">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
                    Seviye {activeDialogue.level}
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#062B33] mt-1">
                    {activeDialogue.title}
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    {activeDialogue.contextTr}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handlePlayAll}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#065666] text-white text-xs font-bold hover:bg-[#064E5B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    Tümünü Dinle
                  </button>
                  <button
                    type="button"
                    onClick={stopSpeaking}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F1F6F8] text-slate-700 text-xs font-bold hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Square className="w-3.5 h-3.5" />
                    Durdur
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTr((v) => !v)}
                    className="px-3 py-2 rounded-xl bg-amber-50 text-amber-900 border border-amber-200 text-xs font-bold hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {showTr ? 'Türkçeyi Gizle' : 'Türkçeyi Göster'}
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {activeDialogue.lines.map((line, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#F6F8F9] border border-slate-200/70 p-4 flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-extrabold text-[#065666]">
                          {line.speaker}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          {line.roleTr}
                        </span>
                      </div>
                      <p className="text-[#062B33] font-medium leading-relaxed">
                        {line.en}
                      </p>
                      {showTr && (
                        <p className="text-slate-500 text-sm mt-1">{line.tr}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(line.en, 0.94)}
                      className="p-2.5 rounded-xl bg-white border border-slate-200 text-[#065666] hover:bg-[#065666] hover:text-white transition-colors shrink-0 cursor-pointer"
                      aria-label={`${line.speaker} repliğini dinle`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {tab === 'emails' && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {BUSINESS_EMAILS.map((tpl) => {
                const active = tpl.id === activeEmail.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => {
                      setEmailId(tpl.id);
                      setCopied(false);
                    }}
                    className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#065666] text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-[#F6F8F9]'
                    }`}
                  >
                    {tpl.titleTr}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
                <h2 className="text-lg font-extrabold text-[#062B33]">
                  {activeEmail.titleTr}
                </h2>
                <p className="text-sm text-slate-500 mt-1 mb-5">
                  {activeEmail.situationTr}
                </p>
                <div className="space-y-4">
                  {activeEmail.fields.map((field) => {
                    const storeKey = `${activeEmail.id}:${field.key}`;
                    return (
                      <label key={field.key} className="block">
                        <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                          {field.labelTr}
                        </span>
                        <input
                          type="text"
                          value={resolvedValues[field.key] ?? ''}
                          onChange={(e) =>
                            setFieldValues((prev) => ({
                              ...prev,
                              [storeKey]: e.target.value,
                            }))
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#062B33] focus:outline-none focus:ring-2 focus:ring-[#065666]/30 focus:border-[#065666]"
                        />
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Canlı Önizleme · Konu
                    </div>
                    <div className="font-bold text-[#062B33] mt-0.5">
                      {renderedSubject}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      copied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#F59E0B] text-[#062B33] hover:bg-[#FBBF24]'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Kopyalandı
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        E-postayı Kopyala
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm sm:text-base text-slate-800 leading-relaxed bg-[#F6F8F9] p-5 rounded-xl border border-slate-200/70">
                  {renderedEmailBody}
                </pre>
              </div>
            </div>
          </div>
        )}

        {tab === 'phrases' && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = phraseCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setPhraseCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#065666] text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-[#F6F8F9]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPhrases.map((phrase, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold mb-1.5">
                      <span className="text-[#065666]">{phrase.categoryTr}</span>
                      <span className="text-slate-300">·</span>
                      <span className="text-[#D97706]">{phrase.register}</span>
                    </div>
                    <p className="font-bold text-[#062B33] text-base">
                      {phrase.en}
                    </p>
                    <p className="text-slate-500 text-sm mt-1">{phrase.tr}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish(phrase.en, 0.94)}
                    className="p-2.5 rounded-xl bg-[#F1F6F8] text-[#065666] hover:bg-[#065666] hover:text-white transition-colors shrink-0 cursor-pointer"
                    aria-label={`İfadeyi dinle: ${phrase.en}`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'quiz' && (
          <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 max-w-4xl">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="text-xl font-extrabold text-[#062B33]">
                  İş İngilizcesi Senaryo Testi
                </h2>
                <p className="text-sm text-slate-500">
                  Kurumsal iletişim durumuna en uygun ifadeyi seç.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-extrabold text-[#065666] tabular-nums">
                  {quizScore.correct} / {quizScore.total}
                </span>
                <button
                  type="button"
                  onClick={() => setQuizAnswers({})}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F1F6F8] text-[#065666] text-xs font-bold hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Yeniden Başla
                </button>
              </div>
            </div>

            <div className="space-y-5">
              {BUSINESS_QUIZ.map((item, qIdx) => {
                const chosen = quizAnswers[qIdx];
                const isAnswered = chosen !== undefined;
                const isCorrect = chosen === item.answer;
                return (
                  <div
                    key={qIdx}
                    className="rounded-xl bg-[#F6F8F9] border border-slate-200/70 p-4 sm:p-5"
                  >
                    <p className="font-bold text-[#062B33] text-sm sm:text-base mb-3">
                      <span className="text-[#D97706] mr-1.5 tabular-nums">
                        {qIdx + 1}.
                      </span>
                      {item.q}
                    </p>
                    <div className="space-y-2">
                      {item.options.map((opt, optIdx) => {
                        let cls =
                          'bg-white border-slate-200 text-slate-800 hover:border-[#065666]';
                        if (isAnswered) {
                          if (optIdx === item.answer) {
                            cls =
                              'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                          } else if (optIdx === chosen) {
                            cls = 'bg-rose-50 border-rose-400 text-rose-900';
                          } else {
                            cls = 'bg-white/60 border-slate-200 text-slate-400';
                          }
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() => handleQuizSelect(qIdx, optIdx)}
                            className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm transition-colors flex items-center justify-between gap-2 ${cls} ${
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
                      <p
                        className={`mt-3 text-xs sm:text-sm rounded-lg px-3.5 py-2.5 ${
                          isCorrect
                            ? 'bg-emerald-50 text-emerald-900 border border-emerald-200/70'
                            : 'bg-amber-50 text-amber-950 border border-amber-200/70'
                        }`}
                      >
                        <strong className="mr-1">
                          {isCorrect ? 'Doğru!' : 'İpucu:'}
                        </strong>
                        {item.explanationTr}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
