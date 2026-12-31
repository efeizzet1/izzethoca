import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Heart,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Turtle,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import {
  buildCircleLessonSteps,
  type CefrCircleNode,
  type DuolingoStep,
} from '../data/cefrDuolingoEngine';
import { speakText, stopSpeaking } from '../lib/audio';
import { VocabVisual } from './VocabVisual';

function makeRandomSeed(): number {
  return Math.floor(Math.random() * 1_000_000_000) + (Date.now() % 100_000);
}

interface DuolingoLessonModalProps {
  circle: CefrCircleNode;
  hasNextCircle: boolean;
  onClose: () => void;
  onComplete: (result: { score: number; xpEarned: number; stars: number }) => Promise<void> | void;
  onNextCircle: () => void;
}

type FeedbackState =
  | { status: 'idle' }
  | { status: 'correct'; explanation: string }
  | { status: 'wrong'; explanation: string; correctText?: string };

export const DuolingoLessonModal: React.FC<DuolingoLessonModalProps> = ({
  circle,
  hasNextCircle,
  onClose,
  onComplete,
  onNextCircle,
}) => {
  const [sessionSeed, setSessionSeed] = useState<number>(() => makeRandomSeed());

  const steps = useMemo<DuolingoStep[]>(
    () => buildCircleLessonSteps(circle, sessionSeed),
    [circle, sessionSeed]
  );

  const [stepIndex, setStepIndex] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalGradable, setTotalGradable] = useState(0);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);

  // Per-step interactive state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [pickedTileIndices, setPickedTileIndices] = useState<number[]>([]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPairShake, setWrongPairShake] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>({ status: 'idle' });

  // Defensive reset whenever circle.id changes (prevents stale celebration state)
  useEffect(() => {
    setSessionSeed(makeRandomSeed());
    setStepIndex(0);
    setHearts(5);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setTotalGradable(0);
    setFinished(false);
    setSaving(false);
    setSelectedOption(null);
    setPickedTileIndices([]);
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongPairShake(false);
    setFeedback({ status: 'idle' });
    stopSpeaking();
  }, [circle.id]);

  const currentStep = steps[stepIndex];
  const progressPct = finished
    ? 100
    : Math.round(((stepIndex + (feedback.status !== 'idle' ? 0.5 : 0)) / steps.length) * 100);

  // Shuffle right column for match_pairs once per step
  const shuffledRightPairs = useMemo(() => {
    if (!currentStep || currentStep.type !== 'match_pairs') return [];
    const copy = [...currentStep.pairs];
    if (copy.length > 1) {
      copy.reverse();
      if (copy.length >= 3) {
        [copy[0], copy[1]] = [copy[1], copy[0]];
      }
    }
    return copy;
  }, [currentStep]);

  // Reset per-step state on navigation
  useEffect(() => {
    setSelectedOption(null);
    setPickedTileIndices([]);
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongPairShake(false);
    setFeedback({ status: 'idle' });
    stopSpeaking();

    // Auto-pronounce listening and intro steps gently
    if (currentStep?.type === 'vocab_intro') {
      const t = setTimeout(() => speakText(currentStep.word, circle.lang, 0.92), 180);
      return () => clearTimeout(t);
    }
    if (currentStep?.type === 'listening_pick') {
      const t = setTimeout(() => speakText(currentStep.audioText, circle.lang, 0.92), 200);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [stepIndex, currentStep, circle.lang]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const recordAnswer = (isCorrect: boolean, explanation: string, correctText?: string) => {
    setTotalGradable((t) => t + 1);
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      setStreak((s) => {
        const next = s + 1;
        setBestStreak((b) => Math.max(b, next));
        return next;
      });
      setFeedback({ status: 'correct', explanation });
    } else {
      setStreak(0);
      setHearts((h) => Math.max(0, h - 1));
      setFeedback({ status: 'wrong', explanation, correctText });
    }
  };

  const canCheck = (() => {
    if (!currentStep) return false;
    if (
      currentStep.type === 'vocab_intro' ||
      currentStep.type === 'grammar_tip'
    ) {
      return true;
    }
    if (
      currentStep.type === 'translate_choice' ||
      currentStep.type === 'picture_choice' ||
      currentStep.type === 'listening_pick' ||
      currentStep.type === 'fill_blank' ||
      currentStep.type === 'reading_mini' ||
      currentStep.type === 'speaking_shadow'
    ) {
      return selectedOption !== null;
    }
    if (currentStep.type === 'word_bank') {
      return pickedTileIndices.length > 0;
    }
    if (currentStep.type === 'match_pairs') {
      return matchedIds.length === currentStep.pairs.length;
    }
    return false;
  })();

  const handleCheckOrContinue = async () => {
    if (!currentStep) return;

    // Non-graded cards advance directly
    if (
      currentStep.type === 'vocab_intro' ||
      currentStep.type === 'grammar_tip'
    ) {
      await advanceStep();
      return;
    }

    // Match pairs auto-completes once all matched
    if (currentStep.type === 'match_pairs') {
      if (feedback.status !== 'idle') {
        await advanceStep();
      }
      return;
    }

    // If feedback is already shown, advance
    if (feedback.status !== 'idle') {
      await advanceStep();
      return;
    }

    // Evaluate choice-based steps
    if (
      currentStep.type === 'translate_choice' ||
      currentStep.type === 'picture_choice' ||
      currentStep.type === 'listening_pick' ||
      currentStep.type === 'fill_blank' ||
      currentStep.type === 'reading_mini' ||
      currentStep.type === 'speaking_shadow'
    ) {
      if (selectedOption === null) return;
      const isOk = selectedOption === currentStep.answerIndex;
      recordAnswer(
        isOk,
        currentStep.explanationTr,
        currentStep.options[currentStep.answerIndex]
      );
      if (
        isOk &&
        (currentStep.type === 'translate_choice' ||
          currentStep.type === 'picture_choice' ||
          currentStep.type === 'listening_pick')
      ) {
        speakText(
          currentStep.type === 'listening_pick'
            ? currentStep.audioText
            : currentStep.type === 'picture_choice'
            ? currentStep.speakWord
            : currentStep.direction === 'to_target'
            ? currentStep.options[currentStep.answerIndex]
            : currentStep.prompt,
          circle.lang,
          0.95
        );
      }
      return;
    }

    // Evaluate word_bank
    if (currentStep.type === 'word_bank') {
      const built = pickedTileIndices
        .map((i) => currentStep.tiles[i])
        .join(' ')
        .replace(/[.!?]+$/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
      const target = currentStep.targetSentence
        .replace(/[.!?]+$/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
      const isOk = built === target;
      recordAnswer(isOk, currentStep.explanationTr, currentStep.targetSentence);
      if (isOk) {
        speakText(currentStep.speakSentence, circle.lang, 0.94);
      }
    }
  };

  const advanceStep = async () => {
    if (stepIndex + 1 < steps.length) {
      setStepIndex((i) => i + 1);
      return;
    }
    // Finish lesson!
    setFinished(true);
    setSaving(true);
    const scorePct =
      totalGradable > 0 ? Math.round((correctCount / totalGradable) * 100) : 100;
    const stars = scorePct >= 90 ? 3 : scorePct >= 70 ? 2 : 1;
    try {
      await onComplete({
        score: scorePct,
        xpEarned: circle.xpReward,
        stars,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleMatchLeft = (pairId: string, text: string) => {
    if (matchedIds.includes(pairId)) return;
    setSelectedLeft(pairId);
    speakText(text, circle.lang, 0.95);
  };

  const handleMatchRight = (pairId: string) => {
    if (matchedIds.includes(pairId) || !selectedLeft || !currentStep || currentStep.type !== 'match_pairs') return;
    if (selectedLeft === pairId) {
      const next = [...matchedIds, pairId];
      setMatchedIds(next);
      setSelectedLeft(null);
      if (next.length === currentStep.pairs.length) {
        recordAnswer(true, 'Tüm eşleştirmeleri doğru yaptın!');
      }
    } else {
      setWrongPairShake(true);
      setHearts((h) => Math.max(0, h - 1));
      setStreak(0);
      setTimeout(() => {
        setWrongPairShake(false);
        setSelectedLeft(null);
      }, 420);
    }
  };

  // Keyboard Enter & 1-4 choice support
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (finished) return;
      if (e.key === 'Enter' && canCheck) {
        e.preventDefault();
        handleCheckOrContinue();
        return;
      }
      if (
        feedback.status === 'idle' &&
        ['1', '2', '3', '4'].includes(e.key) &&
        currentStep &&
        (currentStep.type === 'translate_choice' ||
          currentStep.type === 'picture_choice' ||
          currentStep.type === 'listening_pick' ||
          currentStep.type === 'fill_blank' ||
          currentStep.type === 'reading_mini' ||
          currentStep.type === 'speaking_shadow')
      ) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < currentStep.options.length) {
          setSelectedOption(idx);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const handleRestart = () => {
    setSessionSeed(makeRandomSeed());
    setStepIndex(0);
    setHearts(5);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setTotalGradable(0);
    setFinished(false);
    setSaving(false);
    setSelectedOption(null);
    setPickedTileIndices([]);
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongPairShake(false);
    setFeedback({ status: 'idle' });
  };

  const scorePct =
    totalGradable > 0 ? Math.round((correctCount / totalGradable) * 100) : 100;
  const finalStars = scorePct >= 90 ? 3 : scorePct >= 70 ? 2 : 1;

  return (
    <div className="fixed inset-0 z-50 bg-[#F8FAFC] flex flex-col">
      {/* Top Bar */}
      <header className="shrink-0 bg-white border-b border-slate-200 px-4 sm:px-6 h-16 flex items-center gap-3 sm:gap-5 max-w-4xl w-full mx-auto">
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          aria-label="Dersi kapat"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Progress Bar */}
        <div className="flex-1 h-4 rounded-full bg-slate-200 overflow-hidden relative">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#065666] via-[#0D9488] to-emerald-500 transition-all duration-300"
            style={{ width: `${Math.max(4, progressPct)}%` }}
          />
          <div className="absolute inset-x-2 top-1 h-1 rounded-full bg-white/30 pointer-events-none" />
        </div>

        {/* Streak */}
        {streak >= 2 && (
          <div className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-100 text-amber-700 text-xs font-extrabold tabular-nums">
            <Flame className="w-4 h-4 fill-amber-500 text-amber-600" />
            x{streak}
          </div>
        )}

        {/* Hearts */}
        <div className="inline-flex items-center gap-1.5 text-rose-600 font-extrabold text-sm tabular-nums shrink-0">
          <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
          {hearts}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col items-center justify-center">
        {finished ? (
          /* ================= FINISH CELEBRATION ================= */
          <div className="w-full max-w-lg bg-white border-2 border-emerald-200 rounded-3xl p-8 text-center shadow-lg animate-pop-in space-y-6">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-b from-amber-300 to-amber-500 border-b-[6px] border-amber-700 flex items-center justify-center shadow-md">
              <Trophy className="w-12 h-12 text-white" />
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
                {circle.level} · {circle.lang === 'en' ? 'Theme' : 'Thema'} {circle.themeIndex + 1} · {circle.labelTr}
              </p>
              <h2 className="font-display text-3xl font-extrabold text-slate-900 mt-1">
                Tebrikler! {circle.labelTr} Tamamlandı
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Bir sonraki PART&apos;ın kilidi açıldı.
              </p>
            </div>

            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`w-9 h-9 transition-all ${
                    s <= finalStars
                      ? 'fill-amber-400 text-amber-500 scale-110'
                      : 'fill-slate-200 text-slate-300'
                  }`}
                />
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200">
                <p className="text-2xl font-extrabold text-amber-600 tabular-nums">
                  +{circle.xpReward}
                </p>
                <p className="text-[11px] font-bold text-amber-800 uppercase">XP</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200">
                <p className="text-2xl font-extrabold text-emerald-600 tabular-nums">
                  %{scorePct}
                </p>
                <p className="text-[11px] font-bold text-emerald-800 uppercase">Doğruluk</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200">
                <p className="text-2xl font-extrabold text-sky-600 tabular-nums">
                  x{bestStreak}
                </p>
                <p className="text-[11px] font-bold text-sky-800 uppercase">En İyi Seri</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={handleRestart}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl border-2 border-slate-200 bg-white text-slate-700 font-bold hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Tekrar Çöz
              </button>
              {hasNextCircle ? (
                <button
                  type="button"
                  disabled={saving}
                  onClick={onNextCircle}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 text-white font-extrabold hover:bg-emerald-600 cursor-pointer"
                >
                  Sonraki PART&apos;a Geç
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={saving}
                  onClick={onClose}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#065666] border-b-4 border-[#04414D] text-white font-extrabold hover:bg-[#04414D] cursor-pointer"
                >
                  Ağaca Dön
                  <CheckCircle2 className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        ) : hearts === 0 && feedback.status === 'wrong' ? (
          /* ================= SOFT OUT-OF-HEARTS RECOVERY ================= */
          <div className="w-full max-w-md bg-white border-2 border-rose-200 rounded-3xl p-7 text-center space-y-5 animate-pop-in">
            <div className="w-20 h-20 mx-auto rounded-full bg-rose-100 text-rose-500 flex items-center justify-center">
              <Heart className="w-10 h-10" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-slate-900">
              Canların Bitti!
            </h2>
            <p className="text-sm text-slate-600">
              Sorun değil! Öğrenmek hata yaparak olur. Canlarını yenileyip kaldığın sorudan devam edebilirsin.
            </p>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setHearts(5);
                  setFeedback({ status: 'idle' });
                }}
                className="w-full px-5 py-3.5 rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 text-white font-extrabold hover:bg-emerald-600 cursor-pointer"
              >
                Canları Yenile &amp; Devam Et
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full px-5 py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 cursor-pointer"
              >
                Ağaca Dön
              </button>
            </div>
          </div>
        ) : currentStep ? (
          /* ================= ACTIVE EXERCISE CARD ================= */
          <div
            key={currentStep.id}
            className={`w-full max-w-2xl animate-fade-up space-y-6 ${
              wrongPairShake ? 'animate-shake' : ''
            }`}
          >
            {/* Step badge & counter */}
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#E0F2F4] text-[#065666] text-xs font-extrabold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                {currentStep.badgeTr}
              </span>
              <span className="text-xs font-bold text-slate-500 tabular-nums">
                {stepIndex + 1} / {steps.length}
              </span>
            </div>

            {/* 1. VOCAB INTRO CARD */}
            {currentStep.type === 'vocab_intro' && (
              <div className="bg-white border-2 border-slate-200 border-b-4 rounded-3xl p-7 sm:p-10 text-center space-y-5 shadow-sm">
                <div className="flex justify-center">
                  <VocabVisual
                    word={currentStep.word}
                    tr={currentStep.tr}
                    category={currentStep.category}
                    size="lg"
                  />
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-teal-600">
                  {currentStep.pos}
                </p>
                <div className="space-y-2">
                  <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900">
                    {currentStep.word}
                  </h2>
                  {currentStep.phonetic && (
                    <p className="font-mono text-sm text-slate-400">
                      {currentStep.phonetic}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => speakText(currentStep.word, circle.lang, 0.95)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#065666] border-b-4 border-[#04414D] text-white font-bold text-sm hover:bg-[#04414D] cursor-pointer"
                  >
                    <Volume2 className="w-5 h-5" />
                    Dinle
                  </button>
                  <button
                    type="button"
                    onClick={() => speakText(currentStep.word, circle.lang, 0.65)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-sky-100 border-b-4 border-sky-200 text-sky-800 font-bold text-sm hover:bg-sky-200 cursor-pointer"
                  >
                    <Turtle className="w-4 h-4" />
                    Yavaş
                  </button>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <p className="text-2xl font-extrabold text-[#065666]">
                    {currentStep.tr}
                  </p>
                  <button
                    type="button"
                    onClick={() => speakText(currentStep.example, circle.lang, 0.92)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-700 text-sm hover:border-[#065666] cursor-pointer max-w-lg text-left"
                  >
                    <Volume2 className="w-4 h-4 text-[#065666] shrink-0" />
                    <span>{currentStep.example}</span>
                  </button>
                  {currentStep.exampleTr && (
                    <p className="text-xs text-slate-500">{currentStep.exampleTr}</p>
                  )}
                </div>
              </div>
            )}

            {/* 2. GRAMMAR TIP CARD */}
            {currentStep.type === 'grammar_tip' && (
              <div className="bg-white border-2 border-indigo-200 border-b-4 rounded-3xl p-6 sm:p-8 space-y-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold uppercase text-indigo-600">
                      Kısa Dil Bilgisi Notu
                    </p>
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                      {currentStep.titleTr}
                    </h2>
                  </div>
                </div>
                <div className="px-4 py-3 rounded-2xl bg-indigo-50 border border-indigo-200 font-mono text-sm sm:text-base font-bold text-indigo-900">
                  {currentStep.formula}
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {currentStep.explanationTr}
                </p>
                <div className="space-y-2.5">
                  {currentStep.examples.map((ex, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => speakText(ex.target, circle.lang, 0.92)}
                      className="w-full text-left flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-indigo-400 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4 text-indigo-600 mt-1 shrink-0" />
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{ex.target}</p>
                        <p className="text-xs text-slate-600 mt-0.5">{ex.tr}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 2B. PICTURE CHOICE */}
            {currentStep.type === 'picture_choice' && (
              <div className="space-y-6">
                <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 sm:p-8 text-center space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-600">
                    {currentStep.promptTr}
                  </p>
                  <div className="flex justify-center">
                    <VocabVisual
                      word={currentStep.visualWord}
                      tr={currentStep.visualTr}
                      category={currentStep.visualCategory}
                      size="lg"
                      className="scale-105"
                    />
                  </div>
                  {feedback.status !== 'idle' && (
                    <div className="flex items-center justify-center gap-2 pt-1 animate-fade-up">
                      <button
                        type="button"
                        onClick={() => speakText(currentStep.speakWord, circle.lang, 0.92)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E0F2F4] text-[#065666] text-xs font-bold hover:bg-[#065666] hover:text-white cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                        {currentStep.speakWord}
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentStep.options.map((opt, idx) => {
                    const picked = selectedOption === idx;
                    const showRight = feedback.status !== 'idle' && idx === currentStep.answerIndex;
                    const showWrong = feedback.status === 'wrong' && picked && !showRight;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={feedback.status !== 'idle'}
                        onClick={() => {
                          setSelectedOption(idx);
                          if (currentStep.promptTr.includes('kelimeyi')) {
                            speakText(opt, circle.lang, 0.95);
                          }
                        }}
                        className={`p-4 sm:p-5 rounded-2xl border-2 border-b-4 text-left font-bold text-base transition cursor-pointer ${
                          showRight
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                            : showWrong
                            ? 'bg-rose-50 border-rose-500 text-rose-900'
                            : picked
                            ? 'bg-sky-50 border-sky-500 text-sky-900'
                            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-slate-300'
                        }`}
                      >
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-100 text-slate-500 text-xs font-extrabold mr-3">
                          {idx + 1}
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. TRANSLATE CHOICE */}
            {currentStep.type === 'translate_choice' && (
              <div className="space-y-6">
                <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    {currentStep.visualWord && (
                      <VocabVisual
                        word={currentStep.visualWord}
                        tr={currentStep.visualTr}
                        category={currentStep.visualCategory}
                        size="md"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-500 uppercase mb-1">
                        {currentStep.direction === 'to_tr'
                          ? 'Türkçe karşılığını seç'
                          : `${circle.lang === 'en' ? 'İngilizce' : 'Almanca'} karşılığını seç`}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 break-words">
                        {currentStep.prompt}
                      </h2>
                    </div>
                  </div>
                  {currentStep.speakPrompt && (
                    <button
                      type="button"
                      onClick={() => speakText(currentStep.speakPrompt!, circle.lang, 0.92)}
                      className="w-14 h-14 rounded-2xl bg-[#065666] border-b-4 border-[#04414D] text-white flex items-center justify-center shrink-0 hover:bg-[#04414D] cursor-pointer"
                      aria-label="Telaffuzu dinle"
                    >
                      <Volume2 className="w-6 h-6" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentStep.options.map((opt, idx) => {
                    const picked = selectedOption === idx;
                    const showRight = feedback.status !== 'idle' && idx === currentStep.answerIndex;
                    const showWrong = feedback.status === 'wrong' && picked && !showRight;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={feedback.status !== 'idle'}
                        onClick={() => {
                          setSelectedOption(idx);
                          if (currentStep.direction === 'to_target') {
                            speakText(opt, circle.lang, 0.95);
                          }
                        }}
                        className={`p-4 sm:p-5 rounded-2xl border-2 border-b-4 text-left font-bold text-base transition cursor-pointer ${
                          showRight
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                            : showWrong
                            ? 'bg-rose-50 border-rose-500 text-rose-900'
                            : picked
                            ? 'bg-sky-50 border-sky-500 text-sky-900'
                            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-slate-300'
                        }`}
                      >
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-100 text-slate-500 text-xs font-extrabold mr-3">
                          {idx + 1}
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. LISTENING PICK */}
            {currentStep.type === 'listening_pick' && (
              <div className="space-y-6">
                <div className="bg-white border-2 border-slate-200 rounded-3xl p-7 text-center space-y-4">
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                    Ne duydun?
                  </h2>
                  <div className="flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => speakText(currentStep.audioText, circle.lang, 0.95)}
                      className="w-20 h-20 rounded-3xl bg-sky-500 border-b-[6px] border-sky-700 text-white flex items-center justify-center hover:bg-sky-600 active:translate-y-0.5 cursor-pointer shadow-md"
                      aria-label="Sesi dinle"
                    >
                      <Volume2 className="w-9 h-9" />
                    </button>
                    <button
                      type="button"
                      onClick={() => speakText(currentStep.audioText, circle.lang, 0.65)}
                      className="w-16 h-16 rounded-2xl bg-sky-100 border-b-4 border-sky-300 text-sky-700 flex items-center justify-center hover:bg-sky-200 cursor-pointer"
                      aria-label="Yavaş dinle"
                    >
                      <Turtle className="w-7 h-7" />
                    </button>
                  </div>
                  <p className="text-xs font-semibold text-slate-500">
                    Anlam ipucu: <span className="text-[#065666]">{currentStep.meaningTr}</span>
                  </p>
                  {feedback.status !== 'idle' && currentStep.visualWord && (
                    <div className="flex justify-center pt-1 animate-pop-in">
                      <VocabVisual
                        word={currentStep.visualWord}
                        tr={currentStep.visualTr}
                        category={currentStep.visualCategory}
                        size="md"
                      />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentStep.options.map((opt, idx) => {
                    const picked = selectedOption === idx;
                    const showRight = feedback.status !== 'idle' && idx === currentStep.answerIndex;
                    const showWrong = feedback.status === 'wrong' && picked && !showRight;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={feedback.status !== 'idle'}
                        onClick={() => setSelectedOption(idx)}
                        className={`p-4 sm:p-5 rounded-2xl border-2 border-b-4 text-left font-bold text-base transition cursor-pointer ${
                          showRight
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                            : showWrong
                            ? 'bg-rose-50 border-rose-500 text-rose-900'
                            : picked
                            ? 'bg-sky-50 border-sky-500 text-sky-900'
                            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 5. MATCH PAIRS */}
            {currentStep.type === 'match_pairs' && (
              <div className="space-y-5">
                <div className="text-center">
                  <h2 className="font-display text-2xl font-extrabold text-slate-900">
                    Çiftleri Eşleştir
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {currentStep.instructionTr}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    {currentStep.pairs.map((p) => {
                      const done = matchedIds.includes(p.id);
                      const active = selectedLeft === p.id;
                      return (
                        <button
                          key={`l-${p.id}`}
                          type="button"
                          disabled={done}
                          onClick={() => handleMatchLeft(p.id, p.left)}
                          className={`w-full p-2.5 sm:p-3 rounded-2xl border-2 border-b-4 font-bold text-sm sm:text-base transition cursor-pointer flex items-center gap-2.5 text-left ${
                            done
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-400 cursor-default opacity-60'
                              : active
                              ? 'bg-sky-100 border-sky-500 text-sky-900 scale-[1.02]'
                              : 'bg-white border-slate-200 text-slate-900 hover:bg-slate-50'
                          }`}
                        >
                          <VocabVisual
                            word={p.left}
                            tr={p.right}
                            category={p.category}
                            size="sm"
                          />
                          <span className="truncate">{p.left}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="space-y-3">
                    {shuffledRightPairs.map((p) => {
                      const done = matchedIds.includes(p.id);
                      return (
                        <button
                          key={`r-${p.id}`}
                          type="button"
                          disabled={done || !selectedLeft}
                          onClick={() => handleMatchRight(p.id)}
                          className={`w-full p-4 rounded-2xl border-2 border-b-4 font-bold text-sm sm:text-base transition cursor-pointer ${
                            done
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-400 cursor-default opacity-60'
                              : selectedLeft
                              ? 'bg-white border-slate-300 text-slate-800 hover:border-sky-400 hover:bg-sky-50'
                              : 'bg-white border-slate-200 text-slate-600 cursor-pointer'
                          }`}
                        >
                          {p.right}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 6. WORD BANK SENTENCE BUILDER */}
            {currentStep.type === 'word_bank' && (
              <div className="space-y-6">
                <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    {currentStep.visualWord && (
                      <VocabVisual
                        word={currentStep.visualWord}
                        tr={currentStep.visualTr}
                        category={currentStep.visualCategory}
                        size="sm"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase text-slate-500 mb-1">
                        {currentStep.promptTr}
                      </p>
                      <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                        Sözcüklere dokunarak doğru sıraya diz
                      </h2>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(currentStep.speakSentence, circle.lang, 0.85)}
                    className="w-12 h-12 rounded-2xl bg-sky-100 border-b-4 border-sky-200 text-sky-700 flex items-center justify-center shrink-0 hover:bg-sky-200 cursor-pointer"
                    aria-label="Cümleyi dinle"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Drop Area */}
                <div className="min-h-[84px] p-4 rounded-2xl bg-white border-2 border-dashed border-slate-300 flex flex-wrap items-center gap-2">
                  {pickedTileIndices.length === 0 && (
                    <span className="text-sm text-slate-400">
                      Seçtiğin kelimeler burada sıralanacak...
                    </span>
                  )}
                  {pickedTileIndices.map((tileIdx, pos) => (
                    <button
                      key={`picked-${pos}-${tileIdx}`}
                      type="button"
                      disabled={feedback.status !== 'idle'}
                      onClick={() =>
                        setPickedTileIndices((prev) =>
                          prev.filter((_, i) => i !== pos)
                        )
                      }
                      className="px-3.5 py-2 rounded-xl bg-[#065666] border-b-4 border-[#04414D] text-white font-bold text-sm sm:text-base cursor-pointer hover:bg-[#04414D] animate-pop-in"
                    >
                      {currentStep.tiles[tileIdx]}
                    </button>
                  ))}
                </div>

                {/* Tile Bank */}
                <div className="flex flex-wrap justify-center gap-2.5">
                  {currentStep.tiles.map((word, idx) => {
                    const used = pickedTileIndices.includes(idx);
                    return (
                      <button
                        key={`bank-${idx}`}
                        type="button"
                        disabled={used || feedback.status !== 'idle'}
                        onClick={() => {
                          setPickedTileIndices((prev) => [...prev, idx]);
                          speakText(word, circle.lang, 1.0);
                        }}
                        className={`px-4 py-2.5 rounded-xl border-2 border-b-4 font-bold text-sm sm:text-base transition ${
                          used
                            ? 'bg-slate-200 border-slate-200 text-transparent cursor-default select-none'
                            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-[#065666] cursor-pointer'
                        }`}
                      >
                        {word}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 7. FILL BLANK */}
            {currentStep.type === 'fill_blank' && (
              <div className="space-y-6">
                <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 sm:p-7 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase text-indigo-600 mb-2">
                      Boşluğa en uygun sözcüğü seç
                    </p>
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 leading-relaxed">
                      {currentStep.sentence}
                    </h2>
                  </div>
                  {feedback.status !== 'idle' && currentStep.visualWord && (
                    <VocabVisual
                      word={currentStep.visualWord}
                      tr={currentStep.visualTr}
                      category={currentStep.visualCategory}
                      size="md"
                      className="animate-pop-in"
                    />
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentStep.options.map((opt, idx) => {
                    const picked = selectedOption === idx;
                    const showRight = feedback.status !== 'idle' && idx === currentStep.answerIndex;
                    const showWrong = feedback.status === 'wrong' && picked && !showRight;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={feedback.status !== 'idle'}
                        onClick={() => setSelectedOption(idx)}
                        className={`p-4 sm:p-5 rounded-2xl border-2 border-b-4 font-bold text-base text-left transition cursor-pointer ${
                          showRight
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                            : showWrong
                            ? 'bg-rose-50 border-rose-500 text-rose-900'
                            : picked
                            ? 'bg-indigo-50 border-indigo-500 text-indigo-900'
                            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 8. READING MINI */}
            {currentStep.type === 'reading_mini' && (
              <div className="space-y-5">
                <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display font-extrabold text-lg text-[#065666]">
                      {currentStep.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => speakText(currentStep.passage, circle.lang, 0.9)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E0F2F4] text-[#065666] text-xs font-bold hover:bg-[#065666] hover:text-white cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      Dinle
                    </button>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {currentStep.passage}
                  </p>
                </div>

                <h2 className="font-display text-lg font-extrabold text-slate-900">
                  {currentStep.question}
                </h2>
                <div className="space-y-2.5">
                  {currentStep.options.map((opt, idx) => {
                    const picked = selectedOption === idx;
                    const showRight = feedback.status !== 'idle' && idx === currentStep.answerIndex;
                    const showWrong = feedback.status === 'wrong' && picked && !showRight;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={feedback.status !== 'idle'}
                        onClick={() => setSelectedOption(idx)}
                        className={`w-full p-4 rounded-2xl border-2 border-b-4 text-left font-bold text-sm sm:text-base transition cursor-pointer ${
                          showRight
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                            : showWrong
                            ? 'bg-rose-50 border-rose-500 text-rose-900'
                            : picked
                            ? 'bg-sky-50 border-sky-500 text-sky-900'
                            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 9. SPEAKING / DIALOGUE */}
            {currentStep.type === 'speaking_shadow' && (
              <div className="space-y-5">
                <div className="bg-white border-2 border-amber-200 rounded-3xl p-6 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-extrabold uppercase text-amber-600 mb-1">
                        En doğal yanıtı seç
                      </p>
                      <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                        &ldquo;{currentStep.promptTarget}&rdquo;
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(currentStep.promptTarget, circle.lang, 0.92)}
                      className="w-12 h-12 rounded-2xl bg-amber-100 border-b-4 border-amber-200 text-amber-700 flex items-center justify-center shrink-0 hover:bg-amber-200 cursor-pointer"
                      aria-label="Soruyu dinle"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-600">
                    İpucu: {currentStep.tipTr}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {currentStep.options.map((opt, idx) => {
                    const picked = selectedOption === idx;
                    const showRight = feedback.status !== 'idle' && idx === currentStep.answerIndex;
                    const showWrong = feedback.status === 'wrong' && picked && !showRight;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={feedback.status !== 'idle'}
                        onClick={() => {
                          setSelectedOption(idx);
                          speakText(opt, circle.lang, 0.92);
                        }}
                        className={`w-full p-4 rounded-2xl border-2 border-b-4 text-left font-bold text-sm sm:text-base transition cursor-pointer ${
                          showRight
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                            : showWrong
                            ? 'bg-rose-50 border-rose-500 text-rose-900'
                            : picked
                            ? 'bg-amber-50 border-amber-500 text-amber-900'
                            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ) : null}
      </main>

      {/* Bottom Action & Feedback Footer */}
      {!finished && (
        <footer
          className={`shrink-0 border-t-2 px-4 sm:px-6 py-4 sm:py-5 transition-colors ${
            feedback.status === 'correct'
              ? 'bg-emerald-50 border-emerald-200'
              : feedback.status === 'wrong'
              ? 'bg-rose-50 border-rose-200'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="max-w-2xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {feedback.status === 'correct' ? (
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-emerald-800 text-lg">
                    Harika! Doğru yanıt
                  </p>
                  <p className="text-xs sm:text-sm text-emerald-700">
                    {feedback.explanation}
                  </p>
                </div>
              </div>
            ) : feedback.status === 'wrong' ? (
              <div className="flex items-start gap-3">
                <XCircle className="w-8 h-8 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-rose-800 text-lg">
                    Doğru cevap:{' '}
                    <span className="underline">{feedback.correctText}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-rose-700">
                    {feedback.explanation}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-xs font-semibold text-slate-500 hidden sm:block">
                Enter tuşu ile hızlıca kontrol edebilirsin.
              </p>
            )}

            <button
              type="button"
              disabled={!canCheck}
              onClick={handleCheckOrContinue}
              className={`w-full sm:w-auto sm:min-w-[190px] px-7 py-3.5 rounded-2xl border-b-4 font-extrabold text-sm sm:text-base uppercase tracking-wide transition cursor-pointer ${
                feedback.status === 'correct'
                  ? 'bg-emerald-500 border-emerald-700 text-white hover:bg-emerald-600'
                  : feedback.status === 'wrong'
                  ? 'bg-rose-500 border-rose-700 text-white hover:bg-rose-600'
                  : canCheck
                  ? 'bg-[#065666] border-[#04414D] text-white hover:bg-[#04414D]'
                  : 'bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed'
              }`}
            >
              {feedback.status !== 'idle' ||
              currentStep?.type === 'vocab_intro' ||
              currentStep?.type === 'grammar_tip'
                ? 'Devam Et'
                : 'Kontrol Et'}
            </button>
          </div>
        </footer>
      )}
    </div>
  );
};
