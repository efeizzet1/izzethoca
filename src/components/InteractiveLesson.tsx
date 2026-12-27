import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Headphones,
  MessageSquare,
  Mic,
  PenTool,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { CurriculumUnit } from '../types';
import { speakEnglish, stopSpeaking } from '../lib/audio';
import { useAuth } from '../context/AuthContext';

interface InteractiveLessonProps {
  unit: CurriculumUnit;
  onExit: () => void;
}

type StageId = 0 | 1 | 2 | 3 | 4;

const STAGE_META: { id: StageId; label: string; icon: typeof Eye }[] = [
  { id: 0, label: 'Görsel & Kelime', icon: Eye },
  { id: 1, label: 'Dinleme', icon: Headphones },
  { id: 2, label: 'Okuma & Eşleştirme', icon: CheckCircle2 },
  { id: 3, label: 'Yazma', icon: PenTool },
  { id: 4, label: 'Konuşma & Diyalog', icon: MessageSquare },
];

export function InteractiveLesson({ unit, onExit }: InteractiveLessonProps) {
  const { saveUnitProgress } = useAuth();
  const [stage, setStage] = useState<StageId>(0);
  const [saving, setSaving] = useState(false);
  const [finished, setFinished] = useState(false);

  // Stage completion flags
  const [stageResults, setStageResults] = useState({
    visual: false,
    listening: false,
    reading: false,
    writing: false,
    speaking: false,
  });

  // Stage 0: Flashcards
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seenCards, setSeenCards] = useState<Set<number>>(() => new Set([0]));

  // Stage 1: Listening quiz
  const [listenTargetIdx, setListenTargetIdx] = useState(0);
  const [listenChoice, setListenChoice] = useState<string | null>(null);
  const [listenScore, setListenScore] = useState(0);
  const [listenDoneCount, setListenDoneCount] = useState(0);

  // Stage 2: Matching board
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedWords, setMatchedWords] = useState<Set<string>>(() => new Set());
  const [matchError, setMatchError] = useState<string | null>(null);

  // Stage 3: Writing (word order + fill blank)
  const targetTokens = useMemo(
    () => unit.writingTask.sentence.split(' '),
    [unit.writingTask.sentence]
  );
  const [availableTokens, setAvailableTokens] = useState<string[]>(() =>
    [...unit.writingTask.sentence.split(' ')].sort((a, b) => a.localeCompare(b))
  );
  const [builtTokens, setBuiltTokens] = useState<string[]>([]);
  const [orderChecked, setOrderChecked] = useState<boolean | null>(null);
  const [blankInput, setBlankInput] = useState('');
  const [blankChecked, setBlankChecked] = useState<boolean | null>(null);

  // Stage 4: Dialogue & speaking
  const [selectedReply, setSelectedReply] = useState<number | null>(null);
  const [spokenChecked, setSpokenChecked] = useState(false);
  const [listeningMic, setListeningMic] = useState(false);
  const [micTranscript, setMicTranscript] = useState('');

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const shuffledTurkish = useMemo(
    () => [...unit.vocab].sort((a, b) => a.tr.localeCompare(b.tr)),
    [unit.vocab]
  );

  const currentListenItem = unit.vocab[listenTargetIdx % unit.vocab.length];
  const listenOptions = useMemo(() => {
    const others = unit.vocab
      .filter((v) => v.word !== currentListenItem.word)
      .map((v) => v.tr)
      .slice(0, 3);
    return Array.from(new Set([currentListenItem.tr, ...others])).sort();
  }, [unit.vocab, currentListenItem]);

  const handleCardMove = (nextIdx: number) => {
    setFlipped(false);
    setCardIdx(nextIdx);
    const updated = new Set(seenCards);
    updated.add(nextIdx);
    setSeenCards(updated);
    if (updated.size >= unit.vocab.length) {
      setStageResults((r) => ({ ...r, visual: true }));
    }
  };

  const handleListenAnswer = (choiceTr: string) => {
    if (listenChoice !== null) return;
    setListenChoice(choiceTr);
    const correct = choiceTr === currentListenItem.tr;
    if (correct) setListenScore((s) => s + 1);
  };

  const handleNextListen = () => {
    const nextCount = listenDoneCount + 1;
    setListenDoneCount(nextCount);
    setListenChoice(null);
    if (nextCount >= 3) {
      setStageResults((r) => ({ ...r, listening: true }));
      setStage(2);
    } else {
      const nextIdx = (listenTargetIdx + 1) % unit.vocab.length;
      setListenTargetIdx(nextIdx);
      speakEnglish(unit.vocab[nextIdx].word, 0.9);
    }
  };

  const handleMatchRight = (trMeaning: string) => {
    if (!selectedLeft) {
      setMatchError('Önce sol taraftan bir İngilizce kelime seç.');
      return;
    }
    const item = unit.vocab.find((v) => v.word === selectedLeft);
    if (item && item.tr === trMeaning) {
      const next = new Set(matchedWords);
      next.add(selectedLeft);
      setMatchedWords(next);
      setSelectedLeft(null);
      setMatchError(null);
      speakEnglish(item.word, 0.95);
      if (next.size === unit.vocab.length) {
        setStageResults((r) => ({ ...r, reading: true }));
      }
    } else {
      setMatchError('Bu çift eşleşmiyor. Tekrar dene.');
    }
  };

  const handlePickToken = (token: string, idx: number) => {
    setOrderChecked(null);
    setBuiltTokens((prev) => [...prev, token]);
    setAvailableTokens((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleRemoveBuiltToken = (token: string, idx: number) => {
    setOrderChecked(null);
    setAvailableTokens((prev) => [...prev, token]);
    setBuiltTokens((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleResetOrder = () => {
    setBuiltTokens([]);
    setAvailableTokens([...targetTokens].sort((a, b) => a.localeCompare(b)));
    setOrderChecked(null);
  };

  const handleCheckWriting = () => {
    const orderOk = builtTokens.join(' ') === targetTokens.join(' ');
    const blankOk =
      blankInput.trim().toLowerCase() === unit.writingTask.missingWord.toLowerCase();
    setOrderChecked(orderOk);
    setBlankChecked(blankOk);
    if (orderOk && blankOk) {
      setStageResults((r) => ({ ...r, writing: true }));
    }
  };

  const handleTryMic = () => {
    const SpeechRec =
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition;

    if (!SpeechRec) {
      setMicTranscript(
        'Tarayıcın ses tanımayı desteklemiyor. Cümleyi sesli oku ve aşağıdaki "Sesli okudum" kutucuğunu işaretle.'
      );
      setSpokenChecked(true);
      setStageResults((r) => ({ ...r, speaking: true }));
      return;
    }

    try {
      const recognition = new (SpeechRec as new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      })();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      setListeningMic(true);
      setMicTranscript('');
      recognition.onresult = (e) => {
        const text = e.results[0][0].transcript;
        setMicTranscript(`Algılanan ifade: "${text}"`);
        setSpokenChecked(true);
        setStageResults((r) => ({ ...r, speaking: true }));
      };
      recognition.onerror = () => {
        setMicTranscript('Mikrofon erişilemedi. Sesli tekrar yapıp devam edebilirsin.');
        setListeningMic(false);
      };
      recognition.onend = () => {
        setListeningMic(false);
      };
      recognition.start();
    } catch {
      setListeningMic(false);
    }
  };

  const computeTotalScore = () => {
    const flags = {
      visualDone: stageResults.visual || seenCards.size >= Math.min(3, unit.vocab.length),
      listeningDone: stageResults.listening || listenDoneCount >= 1,
      readingDone: stageResults.reading || matchedWords.size >= 3,
      writingDone: stageResults.writing || Boolean(orderChecked || blankChecked),
      speakingDone: stageResults.speaking || selectedReply !== null,
    };
    const count = Object.values(flags).filter(Boolean).length;
    const basePct = Math.round((count / 5) * 80);
    const bonus = Math.min(20, Math.round((listenScore / 3) * 20));
    return { flags, score: Math.min(100, Math.max(20, basePct + bonus)) };
  };

  const handleFinishLesson = async () => {
    setSaving(true);
    const { flags, score } = computeTotalScore();
    try {
      await saveUnitProgress(unit.unitKey, unit.grade, unit.themeNumber, flags, score);
    } catch {
      // Logged in AuthContext
    }
    setSaving(false);
    setFinished(true);
  };

  const activeCard = unit.vocab[cardIdx];

  if (finished) {
    const { score } = computeTotalScore();
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 text-center">
          <div className="mx-auto w-14 h-14 rounded-full bg-[#ECFDF5] text-[#047857] flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <p className="mt-5 text-xs font-mono text-slate-500">
            {unit.grade}. Sınıf · Theme {unit.themeNumber}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-slate-900">
            Üniteyi Tamamladın
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {unit.themeTitleEn} ilerlemen hesabına kaydedildi.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 max-w-sm mx-auto border-t border-b border-slate-100 py-5">
            <div>
              <p className="font-mono text-3xl font-bold text-[#0B5D6B] tabular-nums">
                %{score}
              </p>
              <p className="mt-1 text-xs text-slate-500">Ders Başarısı</p>
            </div>
            <div>
              <p className="font-mono text-3xl font-bold text-slate-900 tabular-nums">
                +50 XP
              </p>
              <p className="mt-1 text-xs text-slate-500">Kazanılan Puan</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onExit}
              className="px-6 py-3 rounded-lg bg-[#0B5D6B] text-white text-sm font-semibold hover:bg-[#084954] transition-colors cursor-pointer"
            >
              Ünite Listesine Dön
            </button>
            <button
              type="button"
              onClick={() => {
                setFinished(false);
                setStage(0);
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Tekrar Çöz
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Top lesson navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Ünitelere Dön
        </button>
        <p className="text-xs font-mono text-slate-500 tabular-nums">
          {unit.grade}. Sınıf · Theme {unit.themeNumber} · {unit.cefr}
        </p>
      </div>

      <h1 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-slate-900">
        {unit.themeTitleEn}
      </h1>

      {/* 5-Stage Segmented Bar */}
      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
        {STAGE_META.map((s) => {
          const Icon = s.icon;
          const active = stage === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setStage(s.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0B5D6B] text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
              }`}
            >
              <Icon className="w-4 h-4" />
              {s.id + 1}. {s.label}
            </button>
          );
        })}
      </div>

      {/* Main Interactive Stage */}
      <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        {/* STAGE 0: VISUAL FLASHCARDS */}
        {stage === 0 && (
          <div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Görsel ve Sesli Kelime Kartları
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Kartın üzerine tıklayarak Türkçe anlamını ve örnek cümlesini gör.
                </p>
              </div>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {cardIdx + 1} / {unit.vocab.length}
              </span>
            </div>

            <div className="mt-6 perspective-1000">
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
                className="cursor-pointer"
              >
                <div className={`flip-card-inner min-h-[260px] ${flipped ? 'is-flipped' : ''}`}>
                  <div className="flip-card-face min-h-[260px] rounded-xl border border-slate-200 bg-[#F4F7F9] p-8 flex flex-col items-center justify-center text-center hover:border-[#0B5D6B] transition-colors">
                    <p className="text-xs font-mono text-[#0B5D6B]">{activeCard.category}</p>
                    <p className="mt-3 font-display text-4xl sm:text-5xl font-bold text-slate-900">
                      {activeCard.word}
                    </p>
                    <p className="mt-2 font-mono text-sm text-slate-500">
                      /{activeCard.phonetic}/
                    </p>
                    <p className="mt-6 text-xs text-slate-500">
                      Türkçe anlamını görmek için karta tıkla
                    </p>
                  </div>

                  <div className="flip-card-face flip-card-back min-h-[260px] rounded-xl border border-[#0B5D6B] bg-[#E5F2F5] p-8 flex flex-col items-center justify-center text-center">
                    <p className="text-xs font-mono text-[#047857]">Türkçe Anlamı</p>
                    <p className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900">
                      {activeCard.tr}
                    </p>
                    <p className="mt-4 text-base font-medium text-slate-800">
                      “{activeCard.exampleEn}”
                    </p>
                    <p className="mt-1 text-sm text-slate-600">{activeCard.exampleTr}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Audio controls */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => speakEnglish(activeCard.word, 0.95)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E8F3F5] text-[#0B5D6B] text-sm font-semibold hover:bg-[#d7eaee] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  Dinle
                </button>
                <button
                  type="button"
                  onClick={() => speakEnglish(activeCard.word, 0.65)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 cursor-pointer"
                >
                  Yavaş Dinle
                </button>
                <button
                  type="button"
                  onClick={() => speakEnglish(activeCard.exampleEn, 0.9)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 cursor-pointer"
                >
                  Örnek Cümleyi Dinle
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={cardIdx === 0}
                  onClick={() => handleCardMove(cardIdx - 1)}
                  className="px-3.5 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 disabled:opacity-40 cursor-pointer"
                >
                  Önceki
                </button>
                {cardIdx < unit.vocab.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => handleCardMove(cardIdx + 1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B5D6B] text-white text-sm font-semibold hover:bg-[#084954] cursor-pointer"
                  >
                    Sonraki Kart
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setStageResults((r) => ({ ...r, visual: true }));
                      setStage(1);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B5D6B] text-white text-sm font-semibold hover:bg-[#084954] cursor-pointer"
                  >
                    Dinleme Aşamasına Geç
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Bite-sized Grammar Spotlight */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <p className="text-xs font-mono text-[#0B5D6B]">Kısa Dil Yapısı Notu</p>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                {unit.grammarTitleTr}
              </h3>
              <p className="mt-2 font-mono text-sm text-slate-900 bg-[#F6F8F9] rounded-lg px-4 py-3 border border-slate-200">
                {unit.grammarFormula}
              </p>
              <p className="mt-2 text-sm text-slate-600">{unit.grammarNoteTr}</p>
            </div>
          </div>
        )}

        {/* STAGE 1: LISTENING QUIZ */}
        {stage === 1 && (
          <div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Dinle ve Doğru Anlamı Seç
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Önce sesi dinle, ardından duyduğun İngilizce ifadenin Türkçe karşılığını işaretle.
                </p>
              </div>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                Soru {Math.min(listenDoneCount + 1, 3)} / 3
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 p-6 rounded-xl bg-[#F6F8F9] border border-slate-200">
              <button
                type="button"
                onClick={() => speakEnglish(currentListenItem.word, 0.9)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0B5D6B] text-white text-sm font-semibold hover:bg-[#084954] cursor-pointer"
              >
                <Volume2 className="w-5 h-5" />
                Sesi Dinle
              </button>
              <button
                type="button"
                onClick={() => speakEnglish(currentListenItem.word, 0.6)}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
              >
                Yavaş Dinle
              </button>
              <button
                type="button"
                onClick={() => speakEnglish(currentListenItem.exampleEn, 0.85)}
                className="text-sm font-medium text-[#0B5D6B] hover:underline ml-1 cursor-pointer"
              >
                Cümle içinde dinle
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {listenOptions.map((opt) => {
                const chosen = listenChoice === opt;
                const isCorrect = opt === currentListenItem.tr;
                let cls =
                  'border-slate-200 bg-white text-slate-800 hover:border-[#0B5D6B]';
                if (listenChoice !== null) {
                  if (isCorrect) cls = 'border-[#047857] bg-[#ECFDF5] text-[#047857]';
                  else if (chosen) cls = 'border-[#B91C1C] bg-[#FEF2F2] text-[#B91C1C]';
                  else cls = 'border-slate-200 bg-slate-50 text-slate-400';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={listenChoice !== null}
                    onClick={() => handleListenAnswer(opt)}
                    className={`p-4 rounded-xl border text-left text-sm font-semibold transition-colors flex items-center justify-between gap-3 cursor-pointer ${cls}`}
                  >
                    <span>{opt}</span>
                    {listenChoice !== null && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    )}
                    {listenChoice !== null && chosen && !isCorrect && (
                      <XCircle className="w-4 h-4 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {listenChoice !== null && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-100">
                <p className="text-sm text-slate-700">
                  <strong>{currentListenItem.word}</strong> — {currentListenItem.tr} (
                  {currentListenItem.exampleEn})
                </p>
                <button
                  type="button"
                  onClick={handleNextListen}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B5D6B] text-white text-sm font-semibold hover:bg-[#084954] cursor-pointer"
                >
                  {listenDoneCount >= 2 ? 'Okuma Eşleştirmeye Geç' : 'Sonraki Ses'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* STAGE 2: READING & MATCHING */}
        {stage === 2 && (
          <div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Kelime ve Anlam Eşleştirme
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Önce soldan bir İngilizce kelimeye, sonra sağdan Türkçe anlamına tıkla.
                </p>
              </div>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {matchedWords.size} / {unit.vocab.length} eşleşti
              </span>
            </div>

            {matchError && (
              <p className="mt-4 text-sm font-medium text-[#B91C1C] bg-[#FEF2F2] px-4 py-2.5 rounded-lg">
                {matchError}
              </p>
            )}

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <p className="text-xs font-mono text-slate-500">İngilizce</p>
                {unit.vocab.map((item) => {
                  const matched = matchedWords.has(item.word);
                  const selected = selectedLeft === item.word;
                  return (
                    <button
                      key={item.word}
                      type="button"
                      disabled={matched}
                      onClick={() => {
                        setSelectedLeft(item.word);
                        setMatchError(null);
                        speakEnglish(item.word, 0.95);
                      }}
                      className={`w-full px-4 py-3 rounded-lg border text-left text-sm font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                        matched
                          ? 'bg-[#ECFDF5] border-[#047857]/40 text-[#047857]'
                          : selected
                          ? 'bg-[#E8F3F5] border-[#0B5D6B] text-[#0B5D6B]'
                          : 'bg-white border-slate-200 text-slate-800 hover:border-slate-400'
                      }`}
                    >
                      <span>{item.word}</span>
                      {matched && <CheckCircle2 className="w-4 h-4" />}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-mono text-slate-500">Türkçe</p>
                {shuffledTurkish.map((item) => {
                  const matched = matchedWords.has(item.word);
                  return (
                    <button
                      key={item.tr}
                      type="button"
                      disabled={matched}
                      onClick={() => handleMatchRight(item.tr)}
                      className={`w-full px-4 py-3 rounded-lg border text-left text-sm font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                        matched
                          ? 'bg-[#ECFDF5] border-[#047857]/40 text-[#047857]'
                          : 'bg-white border-slate-200 text-slate-800 hover:border-[#0B5D6B]'
                      }`}
                    >
                      <span>{item.tr}</span>
                      {matched && <CheckCircle2 className="w-4 h-4" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => setStage(3)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B5D6B] text-white text-sm font-semibold hover:bg-[#084954] cursor-pointer"
              >
                Yazma Aşamasına Geç
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STAGE 3: WRITING & SENTENCE BUILDER */}
        {stage === 3 && (
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Cümle Kurma ve Yazma
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {unit.writingTask.promptTr}
              </p>

              {/* Built sentence area */}
              <div className="mt-4 min-h-[60px] p-3 rounded-xl border border-slate-300 bg-[#F6F8F9] flex flex-wrap gap-2 items-center">
                {builtTokens.length === 0 ? (
                  <span className="text-sm text-slate-400 px-1">
                    Aşağıdaki kelimelere sırayla tıkla…
                  </span>
                ) : (
                  builtTokens.map((tok, idx) => (
                    <button
                      key={`${tok}_${idx}`}
                      type="button"
                      onClick={() => handleRemoveBuiltToken(tok, idx)}
                      className="px-3 py-1.5 rounded-lg bg-[#0B5D6B] text-white text-sm font-semibold cursor-pointer"
                    >
                      {tok}
                    </button>
                  ))
                )}
              </div>

              {/* Token bank */}
              <div className="mt-3 flex flex-wrap gap-2 items-center">
                {availableTokens.map((tok, idx) => (
                  <button
                    key={`${tok}_${idx}`}
                    type="button"
                    onClick={() => handlePickToken(tok, idx)}
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-800 text-sm font-medium hover:border-[#0B5D6B] cursor-pointer"
                  >
                    {tok}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleResetOrder}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900 ml-2 cursor-pointer"
                >
                  Sıfırla
                </button>
              </div>

              {orderChecked !== null && (
                <p
                  className={`mt-3 text-sm font-medium ${
                    orderChecked ? 'text-[#047857]' : 'text-[#B91C1C]'
                  }`}
                >
                  {orderChecked
                    ? '✓ Doğru cümle sırası!'
                    : `Doğru sıra: "${unit.writingTask.sentence}"`}
                </p>
              )}
            </div>

            {/* Fill in the blank */}
            <div className="pt-6 border-t border-slate-200">
              <label
                htmlFor="lesson-fill-blank"
                className="block font-display text-lg font-bold text-slate-900"
              >
                Eksik Kelimeyi Yaz
              </label>
              <p className="mt-2 text-base font-medium text-slate-800">
                {unit.writingTask.fillBlankSentence}
              </p>
              <p className="mt-1 text-xs text-slate-500">İpucu: {unit.writingTask.hintTr}</p>
              <input
                id="lesson-fill-blank"
                type="text"
                value={blankInput}
                onChange={(e) => {
                  setBlankInput(e.target.value);
                  setBlankChecked(null);
                }}
                placeholder="Eksik kelimeyi buraya yaz..."
                className="mt-3 w-full max-w-sm px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#0B5D6B] outline-none"
              />
              {blankChecked !== null && (
                <p
                  className={`mt-2 text-sm font-medium ${
                    blankChecked ? 'text-[#047857]' : 'text-[#B91C1C]'
                  }`}
                >
                  {blankChecked
                    ? '✓ Harika! Doğru yazdın.'
                    : `Beklenen kelime: "${unit.writingTask.missingWord}"`}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={handleCheckWriting}
                className="px-5 py-2.5 rounded-lg bg-[#E8F3F5] text-[#0B5D6B] text-sm font-semibold hover:bg-[#d7eaee] cursor-pointer"
              >
                Cevaplarımı Kontrol Et
              </button>
              <button
                type="button"
                onClick={() => setStage(4)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B5D6B] text-white text-sm font-semibold hover:bg-[#084954] cursor-pointer"
              >
                Konuşma & Diyaloğa Geç
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STAGE 4: DIALOGUE & SPEAKING */}
        {stage === 4 && (
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Günlük Yaşam Diyaloğu
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Konuşmaları tek tek dinle ve doğal telaffuzu takip et.
              </p>

              <div className="mt-5 space-y-3">
                {unit.dialogue.map((turn, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border flex items-start justify-between gap-4 ${
                      turn.speaker === 'A'
                        ? 'bg-[#F6F8F9] border-slate-200'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-mono text-[#0B5D6B] font-semibold">
                        {turn.name}
                      </p>
                      <p className="mt-1 text-base font-medium text-slate-900">{turn.en}</p>
                      <p className="mt-0.5 text-sm text-slate-500">{turn.tr}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(turn.en, 0.9)}
                      className="p-2 rounded-lg text-[#0B5D6B] hover:bg-[#E8F3F5] shrink-0 cursor-pointer"
                      aria-label={`${turn.name} cümlesini dinle`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Situational Response */}
            <div className="pt-6 border-t border-slate-200">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Sen Olsan Ne Derdin?
              </h3>
              <p className="mt-1 text-sm text-slate-600">{unit.speakingPrompt.contextTr}</p>
              <p className="mt-2 text-base font-semibold text-slate-900">
                “{unit.speakingPrompt.questionEn}”
              </p>

              <div className="mt-4 space-y-2.5">
                {unit.speakingPrompt.options.map((opt, idx) => {
                  const chosen = selectedReply === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSelectedReply(idx);
                        speakEnglish(opt.text, 0.92);
                      }}
                      className={`w-full text-left p-4 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                        chosen
                          ? opt.correct
                            ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                            : 'bg-[#FEF2F2] border-[#B91C1C] text-[#B91C1C]'
                          : 'bg-white border-slate-200 text-slate-800 hover:border-[#0B5D6B]'
                      }`}
                    >
                      <span className="font-semibold">{opt.text}</span>
                      {chosen && <p className="mt-1 text-xs">{opt.feedbackTr}</p>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Speaking practice */}
            <div className="pt-6 border-t border-slate-200">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Sesli Tekrar Pratiği
              </h3>
              <p className="mt-1 text-base font-semibold text-slate-900">
                “{unit.speakingPrompt.speakTargetEn}”
              </p>
              <p className="text-sm text-slate-500">{unit.speakingPrompt.speakTargetTr}</p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => speakEnglish(unit.speakingPrompt.speakTargetEn, 0.85)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E8F3F5] text-[#0B5D6B] text-sm font-semibold hover:bg-[#d7eaee] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  Model Sesi Dinle
                </button>
                <button
                  type="button"
                  onClick={handleTryMic}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  <Mic className="w-4 h-4" />
                  {listeningMic ? 'Dinleniyor…' : 'Mikrofonla Dene'}
                </button>
                <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer ml-1">
                  <input
                    type="checkbox"
                    checked={spokenChecked}
                    onChange={(e) => {
                      setSpokenChecked(e.target.checked);
                      setStageResults((r) => ({ ...r, speaking: e.target.checked }));
                    }}
                    className="w-4 h-4 accent-[#0B5D6B]"
                  />
                  Sesli okudum
                </label>
              </div>
              {micTranscript && (
                <p className="mt-3 text-xs text-slate-600 bg-[#F6F8F9] px-3 py-2 rounded-lg">
                  {micTranscript}
                </p>
              )}
            </div>

            <div className="pt-6 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                disabled={saving}
                onClick={handleFinishLesson}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B5D6B] text-white text-sm font-semibold hover:bg-[#084954] disabled:opacity-60 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                {saving ? 'Kaydediliyor…' : 'Üniteyi Tamamla ve Kaydet'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
