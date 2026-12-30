import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Keyboard,
  Layers,
  ListChecks,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { getUnitVocabulary100 } from '../data/vocabBankExpanded';
import { speakText } from '../lib/audio';
import { useAuth } from '../context/AuthContext';
import type { ExpandedVocabWord, SchoolStage, TrackLang } from '../types';

interface UnitVocabLabProps {
  unitKey: string;
  topic: string;
  lang: TrackLang;
  level: string;
  stage?: SchoolStage;
  seedWords?: { word: string; tr: string; pos?: string; example?: string }[];
  theme?: 'default' | 'primary';
  onXpEarned?: (amount: number) => void;
}

type LabMode = 'list' | 'flashcards' | 'quiz' | 'spelling' | 'match';

const SET_SIZE = 20;

export const UnitVocabLab: React.FC<UnitVocabLabProps> = ({
  unitKey,
  topic,
  lang,
  level,
  stage = 'middle',
  seedWords,
  theme = 'default',
  onXpEarned,
}) => {
  const { awardXp } = useAuth();
  const isPrimary = theme === 'primary';

  const words = useMemo<ExpandedVocabWord[]>(() => {
    return getUnitVocabulary100(
      unitKey,
      topic,
      lang,
      level,
      seedWords?.map((s) => ({ word: s.word, tr: s.tr }))
    );
  }, [unitKey, topic, lang, level, seedWords]);

  const storageKey = `izzethoca_vocab_mastered_${unitKey}`;
  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [mode, setMode] = useState<LabMode>('list');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tümü');
  const [setIndex, setSetIndex] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  // Spelling state
  const [spellIdx, setSpellIdx] = useState(0);
  const [spellInput, setSpellInput] = useState('');
  const [spellStatus, setSpellStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [spellScore, setSpellScore] = useState(0);

  // Match state
  const [matchSelectedWord, setMatchSelectedWord] = useState<string | null>(null);
  const [matchSelectedTr, setMatchSelectedTr] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchWrong, setMatchWrong] = useState(false);

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(words.map((w) => w.category).filter(Boolean)));
    return ['Tümü', ...uniq];
  }, [words]);

  const filteredWords = useMemo(() => {
    const q = search.trim().toLowerCase();
    return words.filter((w) => {
      const catOk = category === 'Tümü' || w.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        w.word.toLowerCase().includes(q) ||
        w.tr.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q)
      );
    });
  }, [words, search, category]);

  const totalSets = Math.max(1, Math.ceil(words.length / SET_SIZE));
  const safeSetIndex = Math.min(setIndex, totalSets - 1);
  const activeSet = useMemo(() => {
    const start = safeSetIndex * SET_SIZE;
    return words.slice(start, start + SET_SIZE);
  }, [words, safeSetIndex]);

  const grantXp = (amount: number, vocabDelta = 0) => {
    if (amount <= 0) return;
    setSessionXp((prev) => prev + amount);
    onXpEarned?.(amount);
    void awardXp({ amount, stage, lang, vocabDelta });
  };

  const toggleMastered = (wordId: string) => {
    setMasteredIds((prev) => {
      const exists = prev.includes(wordId);
      const next = exists ? prev.filter((id) => id !== wordId) : [...prev, wordId];
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      if (!exists) grantXp(3, 1);
      return next;
    });
  };

  // Quiz options generator
  const quizQuestions = useMemo(() => {
    const pool = activeSet.slice(0, 10);
    return pool.map((target, idx) => {
      const distractors: ExpandedVocabWord[] = [];
      let cursor = (idx * 7 + 3) % words.length;
      while (distractors.length < 3 && distractors.length < words.length - 1) {
        const cand = words[cursor];
        if (cand.id !== target.id && !distractors.some((d) => d.id === cand.id)) {
          distractors.push(cand);
        }
        cursor = (cursor + 5) % words.length;
      }
      const options = [...distractors, target].sort((a, b) => a.tr.localeCompare(b.tr, 'tr'));
      const answer = options.findIndex((o) => o.id === target.id);
      return { target, options, answer };
    });
  }, [activeSet, words]);

  // Match round (6 pairs)
  const matchPairs = useMemo(() => activeSet.slice(0, 6), [activeSet]);
  const shuffledMatchTr = useMemo(() => {
    return [...matchPairs].sort((a, b) => a.tr.localeCompare(b.tr, 'tr'));
  }, [matchPairs]);

  const handleMatchAttempt = (wordId: string | null, trId: string | null) => {
    if (!wordId || !trId) return;
    if (wordId === trId) {
      const nextMatched = [...matchedIds, wordId];
      setMatchedIds(nextMatched);
      setMatchSelectedWord(null);
      setMatchSelectedTr(null);
      setMatchWrong(false);
      grantXp(5, 1);
      if (nextMatched.length === matchPairs.length) {
        grantXp(25, 0);
      }
    } else {
      setMatchWrong(true);
      setTimeout(() => {
        setMatchWrong(false);
        setMatchSelectedWord(null);
        setMatchSelectedTr(null);
      }, 450);
    }
  };

  const resetModesForSet = (nextSet: number) => {
    setSetIndex(nextSet);
    setCardIdx(0);
    setFlipped(false);
    setQuizIdx(0);
    setQuizSelected(null);
    setQuizScore(0);
    setQuizDone(false);
    setSpellIdx(0);
    setSpellInput('');
    setSpellStatus('idle');
    setSpellScore(0);
    setMatchedIds([]);
    setMatchSelectedWord(null);
    setMatchSelectedTr(null);
  };

  const currentCard = activeSet[cardIdx % Math.max(1, activeSet.length)];
  const currentQuiz = quizQuestions[quizIdx];
  const spellWord = activeSet[spellIdx % Math.max(1, activeSet.length)];
  const masteredPct = words.length > 0 ? Math.round((masteredIds.length / words.length) * 100) : 0;

  return (
    <div className="space-y-5">
      {/* Header summary */}
      <div
        className={
          isPrimary
            ? 'rounded-3xl border-2 border-amber-200 bg-white p-5 shadow-sm'
            : 'rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm'
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div
              className={`text-xs font-extrabold uppercase tracking-wider ${
                isPrimary ? 'text-amber-600' : 'text-[#065666]'
              }`}
            >
              Kelime Laboratuvarı • {lang === 'de' ? 'Almanca' : 'İngilizce'} ({level})
            </div>
            <h3 className={`mt-1 text-xl font-extrabold ${isPrimary ? 'text-amber-950' : 'text-[#0F172A]'}`}>
              {topic} — {words.length} Kelime
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 text-sm font-bold tabular-nums">
            <span
              className={
                isPrimary
                  ? 'rounded-2xl bg-emerald-100 px-3.5 py-2 text-emerald-800'
                  : 'rounded-xl bg-[#ECFDF5] px-3 py-1.5 text-[#047857]'
              }
            >
              {masteredIds.length}/{words.length} Öğrenildi (%{masteredPct})
            </span>
            <span
              className={
                isPrimary
                  ? 'rounded-2xl bg-amber-100 px-3.5 py-2 text-amber-800'
                  : 'rounded-xl bg-[#E0F2F4] px-3 py-1.5 text-[#065666]'
              }
            >
              <Sparkles className="mr-1 inline h-4 w-4" />+{sessionXp} XP
            </span>
          </div>
        </div>

        {/* Mode tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          {(
            [
              { id: 'list', label: 'Tüm Kelimeler', icon: Layers },
              { id: 'flashcards', label: '3D Kartlar', icon: RotateCcw },
              { id: 'quiz', label: 'Test (XP)', icon: ListChecks },
              { id: 'spelling', label: 'Yazma Pratiği', icon: Keyboard },
              { id: 'match', label: 'Eşleştirme', icon: Shuffle },
            ] as { id: LabMode; label: string; icon: React.FC<{ className?: string }> }[]
          ).map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`inline-flex items-center gap-2 whitespace-nowrap px-4 py-2 text-sm font-bold transition-all ${
                  isPrimary ? 'rounded-2xl' : 'rounded-xl'
                } ${
                  active
                    ? isPrimary
                      ? 'bg-amber-500 text-white shadow-sm'
                      : 'bg-[#065666] text-white shadow-sm'
                    : isPrimary
                    ? 'bg-amber-50 text-amber-900 hover:bg-amber-100'
                    : 'bg-[#F1F6F8] text-[#475569] hover:bg-[#E0F2F4] hover:text-[#065666]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Set selector for interactive modes */}
        {mode !== 'list' && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Set:</span>
            {Array.from({ length: totalSets }).map((_, idx) => {
              const start = idx * SET_SIZE + 1;
              const end = Math.min((idx + 1) * SET_SIZE, words.length);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => resetModesForSet(idx)}
                  className={`px-3 py-1 text-xs font-bold tabular-nums transition-colors ${
                    isPrimary ? 'rounded-xl' : 'rounded-lg'
                  } ${
                    safeSetIndex === idx
                      ? isPrimary
                        ? 'bg-sky-500 text-white'
                        : 'bg-[#0F172A] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {start}–{end}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Mode 1: Full searchable 100+ word list */}
      {mode === 'list' && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Kelime veya Türkçe anlam ara..."
                className={`w-full border bg-white py-2.5 pl-10 pr-4 text-sm text-[#0F172A] outline-none transition ${
                  isPrimary
                    ? 'rounded-2xl border-amber-200 focus:border-amber-500'
                    : 'rounded-xl border-[#E2E8F0] focus:border-[#065666]'
                }`}
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {categories.slice(0, 6).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`whitespace-nowrap px-3 py-1.5 text-xs font-bold transition ${
                    isPrimary ? 'rounded-xl' : 'rounded-lg'
                  } ${
                    category === cat
                      ? isPrimary
                        ? 'bg-emerald-500 text-white'
                        : 'bg-[#065666] text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredWords.map((w) => {
              const done = masteredIds.includes(w.id);
              return (
                <div
                  key={w.id}
                  className={`flex flex-col justify-between border bg-white p-4 transition-all card-lift ${
                    isPrimary ? 'rounded-3xl border-2' : 'rounded-2xl'
                  } ${
                    done
                      ? isPrimary
                        ? 'border-emerald-300 bg-emerald-50/40'
                        : 'border-emerald-200 bg-emerald-50/30'
                      : isPrimary
                      ? 'border-amber-100'
                      : 'border-[#E2E8F0]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-base font-extrabold text-[#0F172A]">{w.word}</div>
                        <div className="mt-0.5 text-xs text-[#64748B]">
                          {w.pos} {w.phonetic ? `• ${w.phonetic}` : ''}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => speakText(w.word, lang)}
                          aria-label={`${w.word} sesli dinle`}
                          className={`p-1.5 transition ${
                            isPrimary
                              ? 'rounded-xl bg-sky-100 text-sky-700 hover:bg-sky-200'
                              : 'rounded-lg bg-[#E0F2F4] text-[#065666] hover:bg-teal-100'
                          }`}
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleMastered(w.id)}
                          aria-label={done ? 'Öğrenildi işaretini kaldır' : 'Öğrenildi olarak işaretle'}
                          className={`p-1.5 transition ${
                            done
                              ? 'rounded-lg bg-emerald-100 text-emerald-700'
                              : 'rounded-lg bg-slate-100 text-slate-400 hover:text-emerald-600'
                          }`}
                        >
                          <CheckCircle2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className={`mt-2 text-sm font-bold ${isPrimary ? 'text-amber-700' : 'text-[#065666]'}`}>
                      {w.tr}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#475569]">{w.example}</p>
                    <p className="mt-0.5 text-xs italic text-[#64748B]">{w.exampleTr}</p>
                  </div>
                </div>
              );
            })}
          </div>
          {filteredWords.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              Aramanıza uygun kelime bulunamadı.
            </div>
          )}
        </div>
      )}

      {/* Mode 2: 3D Flip Flashcards */}
      {mode === 'flashcards' && currentCard && (
        <div className="mx-auto max-w-xl space-y-5">
          <div className="text-center text-sm font-bold text-[#64748B] tabular-nums">
            Kart {(cardIdx % activeSet.length) + 1} / {activeSet.length}
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            className="perspective-1000 h-72 w-full cursor-pointer select-none"
          >
            <div className={`flip-card-inner relative h-full w-full ${flipped ? 'is-flipped' : ''}`}>
              {/* Front */}
              <div
                className={`flip-card-face absolute inset-0 flex flex-col items-center justify-center border-2 p-8 text-center shadow-md ${
                  isPrimary
                    ? 'rounded-3xl border-amber-200 bg-gradient-to-br from-amber-50 to-white'
                    : 'rounded-2xl border-[#E2E8F0] bg-white'
                }`}
              >
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#64748B]">
                  {currentCard.category} • {currentCard.pos}
                </span>
                <h4 className="mt-4 text-4xl font-extrabold text-[#0F172A]">{currentCard.word}</h4>
                {currentCard.phonetic && (
                  <p className="mt-2 text-sm text-[#64748B]">{currentCard.phonetic}</p>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakText(currentCard.word, lang);
                  }}
                  className={`mt-5 inline-flex items-center gap-2 px-4 py-2 text-sm font-bold ${
                    isPrimary
                      ? 'rounded-2xl bg-sky-500 text-white hover:bg-sky-600'
                      : 'rounded-xl bg-[#065666] text-white hover:bg-[#04414D]'
                  }`}
                >
                  <Volume2 className="h-4 w-4" /> Dinle
                </button>
                <p className="mt-4 text-xs text-slate-400">Anlamı görmek için karta dokun</p>
              </div>

              {/* Back */}
              <div
                className={`flip-card-face flip-card-back absolute inset-0 flex flex-col items-center justify-center border-2 p-8 text-center shadow-md ${
                  isPrimary
                    ? 'rounded-3xl border-emerald-300 bg-gradient-to-br from-emerald-50 to-white'
                    : 'rounded-2xl border-[#0D9488] bg-[#E0F2F4]/60'
                }`}
              >
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#047857]">Türkçe Anlamı</span>
                <h4 className="mt-3 text-3xl font-extrabold text-[#0F172A]">{currentCard.tr}</h4>
                <p className="mt-4 max-w-md text-sm font-medium text-[#0F172A]">{currentCard.example}</p>
                <p className="mt-1 max-w-md text-xs italic text-[#475569]">{currentCard.exampleTr}</p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleMastered(currentCard.id);
                  }}
                  className={`mt-5 inline-flex items-center gap-2 px-4 py-2 text-sm font-bold ${
                    masteredIds.includes(currentCard.id)
                      ? 'rounded-xl bg-emerald-600 text-white'
                      : 'rounded-xl bg-white text-[#047857] border border-emerald-300'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {masteredIds.includes(currentCard.id) ? 'Öğrenildi!' : 'Öğrendim (+3 XP)'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i - 1 + activeSet.length) % activeSet.length);
              }}
              className={`inline-flex items-center gap-1.5 border bg-white px-4 py-2.5 text-sm font-bold text-[#0F172A] hover:bg-slate-50 ${
                isPrimary ? 'rounded-2xl border-amber-200' : 'rounded-xl border-[#E2E8F0]'
              }`}
            >
              <ChevronLeft className="h-4 w-4" /> Önceki
            </button>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i + 1) % activeSet.length);
                grantXp(2, 0);
              }}
              className={`inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold text-white ${
                isPrimary
                  ? 'rounded-2xl bg-amber-500 hover:bg-amber-600'
                  : 'rounded-xl bg-[#065666] hover:bg-[#04414D]'
              }`}
            >
              Sonraki (+2 XP) <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Mode 3: Multiple-Choice Quiz */}
      {mode === 'quiz' && currentQuiz && (
        <div
          className={`mx-auto max-w-xl border bg-white p-6 shadow-sm ${
            isPrimary ? 'rounded-3xl border-2 border-amber-200' : 'rounded-2xl border-[#E2E8F0]'
          }`}
        >
          {quizDone ? (
            <div className="py-6 text-center space-y-4">
              <div className="text-4xl font-extrabold text-[#047857] tabular-nums">
                {quizScore} / {quizQuestions.length}
              </div>
              <p className="text-sm text-[#475569]">Harika çalışma! Bu testten bonus XP kazandın.</p>
              <button
                type="button"
                onClick={() => {
                  setQuizIdx(0);
                  setQuizSelected(null);
                  setQuizScore(0);
                  setQuizDone(false);
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white ${
                  isPrimary ? 'rounded-2xl bg-amber-500' : 'rounded-xl bg-[#065666]'
                }`}
              >
                <RotateCcw className="h-4 w-4" /> Tekrar Çöz
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs font-bold text-[#64748B] tabular-nums">
                <span>Soru {quizIdx + 1} / {quizQuestions.length}</span>
                <span>Doğru: {quizScore}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Doğru anlamı seç</span>
                  <h4 className="mt-1 text-3xl font-extrabold text-[#0F172A]">{currentQuiz.target.word}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => speakText(currentQuiz.target.word, lang)}
                  className="rounded-xl bg-[#E0F2F4] p-3 text-[#065666]"
                  aria-label="Sesli dinle"
                >
                  <Volume2 className="h-5 w-5" />
                </button>
              </div>
              <div className="grid gap-2.5">
                {currentQuiz.options.map((opt, oIdx) => {
                  const answered = quizSelected !== null;
                  const isCorrect = oIdx === currentQuiz.answer;
                  const isChosen = oIdx === quizSelected;
                  let cls = 'border-[#E2E8F0] bg-white hover:bg-slate-50 text-[#0F172A]';
                  if (answered && isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                  else if (answered && isChosen && !isCorrect) cls = 'border-rose-400 bg-rose-50 text-rose-900';

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setQuizSelected(oIdx);
                        if (oIdx === currentQuiz.answer) {
                          setQuizScore((s) => s + 1);
                          grantXp(8, masteredIds.includes(currentQuiz.target.id) ? 0 : 1);
                        }
                      }}
                      className={`flex items-center justify-between border-2 px-4 py-3 text-left text-sm font-bold transition ${
                        isPrimary ? 'rounded-2xl' : 'rounded-xl'
                      } ${cls}`}
                    >
                      <span>{opt.tr}</span>
                      {answered && isCorrect && <CheckCircle2 className="h-5 w-5 text-emerald-600" />}
                      {answered && isChosen && !isCorrect && <XCircle className="h-5 w-5 text-rose-500" />}
                    </button>
                  );
                })}
              </div>
              {quizSelected !== null && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (quizIdx + 1 >= quizQuestions.length) {
                        setQuizDone(true);
                        grantXp(20, 0);
                      } else {
                        setQuizIdx((i) => i + 1);
                        setQuizSelected(null);
                      }
                    }}
                    className={`px-5 py-2.5 text-sm font-bold text-white ${
                      isPrimary ? 'rounded-2xl bg-amber-500' : 'rounded-xl bg-[#065666]'
                    }`}
                  >
                    {quizIdx + 1 >= quizQuestions.length ? 'Sonucu Gör' : 'Sonraki Soru'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Mode 4: Spelling / Typing Practice */}
      {mode === 'spelling' && spellWord && (
        <div
          className={`mx-auto max-w-xl border bg-white p-6 shadow-sm space-y-5 ${
            isPrimary ? 'rounded-3xl border-2 border-amber-200' : 'rounded-2xl border-[#E2E8F0]'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-bold text-[#64748B] tabular-nums">
            <span>Kelime {(spellIdx % activeSet.length) + 1} / {activeSet.length}</span>
            <span>Doğru: {spellScore}</span>
          </div>
          <div className="text-center space-y-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#64748B]">
              Türkçesi verilen kelimeyi {lang === 'de' ? 'Almanca' : 'İngilizce'} yaz
            </div>
            <div className="text-3xl font-extrabold text-[#0F172A]">{spellWord.tr}</div>
            <div className="flex items-center justify-center gap-2 text-xs text-[#64748B]">
              <button
                type="button"
                onClick={() => speakText(spellWord.word, lang)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#E0F2F4] px-3 py-1 font-bold text-[#065666]"
              >
                <Volume2 className="h-3.5 w-3.5" /> İpucu Dinle
              </button>
              <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1 font-medium">
                <HelpCircle className="h-3.5 w-3.5" /> {spellWord.word[0]}… ({spellWord.word.length} harf)
              </span>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const clean = spellInput.trim().toLowerCase();
              if (!clean) return;
              if (clean === spellWord.word.trim().toLowerCase()) {
                setSpellStatus('correct');
                setSpellScore((s) => s + 1);
                grantXp(10, 1);
              } else {
                setSpellStatus('wrong');
              }
            }}
            className="space-y-3"
          >
            <input
              type="text"
              value={spellInput}
              onChange={(e) => {
                setSpellInput(e.target.value);
                if (spellStatus !== 'idle') setSpellStatus('idle');
              }}
              placeholder="Kelimeyi buraya yaz..."
              className={`w-full border-2 px-4 py-3 text-center text-lg font-bold outline-none ${
                isPrimary ? 'rounded-2xl' : 'rounded-xl'
              } ${
                spellStatus === 'correct'
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                  : spellStatus === 'wrong'
                  ? 'border-rose-400 bg-rose-50 text-rose-900 animate-shake'
                  : 'border-[#E2E8F0] focus:border-[#065666]'
              }`}
            />
            {spellStatus === 'wrong' && (
              <p className="text-center text-sm font-bold text-rose-600">
                Doğru yazılış: <span className="underline">{spellWord.word}</span>
              </p>
            )}
            <div className="flex justify-center gap-3">
              <button
                type="submit"
                className={`px-6 py-2.5 text-sm font-bold text-white ${
                  isPrimary ? 'rounded-2xl bg-emerald-500 hover:bg-emerald-600' : 'rounded-xl bg-[#065666] hover:bg-[#04414D]'
                }`}
              >
                Kontrol Et
              </button>
              <button
                type="button"
                onClick={() => {
                  setSpellIdx((i) => i + 1);
                  setSpellInput('');
                  setSpellStatus('idle');
                }}
                className={`border bg-white px-5 py-2.5 text-sm font-bold text-[#0F172A] hover:bg-slate-50 ${
                  isPrimary ? 'rounded-2xl border-amber-200' : 'rounded-xl border-[#E2E8F0]'
                }`}
              >
                Sonraki
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Mode 5: Word Match */}
      {mode === 'match' && (
        <div
          className={`border bg-white p-6 shadow-sm space-y-4 ${
            isPrimary ? 'rounded-3xl border-2 border-amber-200' : 'rounded-2xl border-[#E2E8F0]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-base font-extrabold text-[#0F172A]">Kelimeleri Anlamlarıyla Eşleştir</h4>
              <p className="text-xs text-[#64748B]">Her doğru eşleşme +5 XP, tümünü tamamlamak +25 bonus XP!</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setMatchedIds([]);
                setMatchSelectedWord(null);
                setMatchSelectedTr(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Yenile
            </button>
          </div>

          {matchedIds.length === matchPairs.length && matchPairs.length > 0 && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center text-sm font-extrabold text-emerald-800">
              Tebrikler! Tüm eşleştirmeleri tamamladın (+25 Bonus XP).
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              {matchPairs.map((w) => {
                const isDone = matchedIds.includes(w.id);
                const isSel = matchSelectedWord === w.id;
                return (
                  <button
                    key={w.id}
                    type="button"
                    disabled={isDone}
                    onClick={() => {
                      setMatchSelectedWord(w.id);
                      if (matchSelectedTr) handleMatchAttempt(w.id, matchSelectedTr);
                    }}
                    className={`w-full border-2 px-4 py-3 text-left text-sm font-bold transition ${
                      isPrimary ? 'rounded-2xl' : 'rounded-xl'
                    } ${
                      isDone
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700 opacity-70'
                        : isSel && matchWrong
                        ? 'border-rose-400 bg-rose-50 text-rose-800 animate-shake'
                        : isSel
                        ? isPrimary
                          ? 'border-amber-500 bg-amber-50 text-amber-950'
                          : 'border-[#065666] bg-[#E0F2F4] text-[#065666]'
                        : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-300'
                    }`}
                  >
                    {w.word}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              {shuffledMatchTr.map((w) => {
                const isDone = matchedIds.includes(w.id);
                const isSel = matchSelectedTr === w.id;
                return (
                  <button
                    key={`tr-${w.id}`}
                    type="button"
                    disabled={isDone}
                    onClick={() => {
                      setMatchSelectedTr(w.id);
                      if (matchSelectedWord) handleMatchAttempt(matchSelectedWord, w.id);
                    }}
                    className={`w-full border-2 px-4 py-3 text-left text-sm font-bold transition ${
                      isPrimary ? 'rounded-2xl' : 'rounded-xl'
                    } ${
                      isDone
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700 opacity-70'
                        : isSel && matchWrong
                        ? 'border-rose-400 bg-rose-50 text-rose-800 animate-shake'
                        : isSel
                        ? isPrimary
                          ? 'border-sky-500 bg-sky-50 text-sky-950'
                          : 'border-[#0D9488] bg-[#E0F2F4] text-[#065666]'
                        : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-300'
                    }`}
                  >
                    {w.tr}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
