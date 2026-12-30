import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, RotateCcw, Sparkles, CheckCircle2, HelpCircle, Trophy } from 'lucide-react';
import { speakEnglish } from '../../lib/audio';
import { playCorrect, playTick, playWin, playWrong } from '../../lib/soundFx';

export interface WheelVocabItem {
  en: string;
  tr: string;
  clue?: string;
  exampleEn?: string;
}

interface WheelGameProps {
  items: WheelVocabItem[];
  topicLabel: string;
}

interface Segment {
  label: string;
  type: 'points' | 'double' | 'pass' | 'bankrupt';
  value: number;
  fill: string;
  textColor: string;
}

const SEGMENTS: Segment[] = [
  { label: '100', type: 'points', value: 100, fill: '#065666', textColor: '#FFFFFF' },
  { label: '250', type: 'points', value: 250, fill: '#F59E0B', textColor: '#062B33' },
  { label: 'PAS', type: 'pass', value: 0, fill: '#0A3E48', textColor: '#FDE68A' },
  { label: '150', type: 'points', value: 150, fill: '#0E7490', textColor: '#FFFFFF' },
  { label: '400', type: 'points', value: 400, fill: '#D97706', textColor: '#FFFFFF' },
  { label: 'x2', type: 'double', value: 2, fill: '#FBBF24', textColor: '#062B33' },
  { label: '300', type: 'points', value: 300, fill: '#064E5B', textColor: '#FFFFFF' },
  { label: 'İFLAS', type: 'bankrupt', value: 0, fill: '#991B1B', textColor: '#FFFFFF' },
  { label: '200', type: 'points', value: 200, fill: '#0891B2', textColor: '#FFFFFF' },
  { label: '500', type: 'points', value: 500, fill: '#B45309', textColor: '#FFFFFF' },
];

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

function normalizeTarget(raw: string): string {
  return raw
    .trim()
    .toUpperCase()
    .replace(/[^A-Z\s'-]/g, '')
    .replace(/\s+/g, ' ');
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

export const WheelGame: React.FC<WheelGameProps> = ({ items, topicLabel }) => {
  const playable = useMemo(() => {
    const filtered = items
      .map((item) => ({ ...item, clean: normalizeTarget(item.en) }))
      .filter((item) => /[A-Z]{2,}/.test(item.clean.replace(/[^A-Z]/g, '')) && item.clean.length <= 22);
    return filtered.length > 0
      ? filtered
      : [{ en: 'KNOWLEDGE', tr: 'bilgi', clue: 'Öğrenmeyle edinilen birikim', clean: 'KNOWLEDGE' }];
  }, [items]);

  const [roundIndex, setRoundIndex] = useState(0);
  const [order, setOrder] = useState<number[]>(() => playable.map((_, idx) => idx));
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [activeSegment, setActiveSegment] = useState<Segment | null>(null);
  const [canPickLetter, setCanPickLetter] = useState(false);
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [roundScore, setRoundScore] = useState(0);
  const [statusMessage, setStatusMessage] = useState('Çarkı çevir ve bir harf seç!');
  const [guessInput, setGuessInput] = useState('');
  const [roundWon, setRoundWon] = useState(false);
  const [showClue, setShowClue] = useState(false);
  const spinTimeoutRef = useRef<number | null>(null);
  const tickIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    const indices = playable.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    setOrder(indices);
    setRoundIndex(0);
    resetRoundState();
  }, [playable]);

  useEffect(() => {
    return () => {
      if (spinTimeoutRef.current !== null) window.clearTimeout(spinTimeoutRef.current);
      if (tickIntervalRef.current !== null) window.clearInterval(tickIntervalRef.current);
    };
  }, []);

  const currentItem = playable[order[roundIndex % order.length]] ?? playable[0];
  const target = currentItem.clean;
  const targetLetters = useMemo(
    () => Array.from(new Set(target.split('').filter((ch) => /[A-Z]/.test(ch)))),
    [target]
  );

  function resetRoundState() {
    if (spinTimeoutRef.current !== null) window.clearTimeout(spinTimeoutRef.current);
    if (tickIntervalRef.current !== null) window.clearInterval(tickIntervalRef.current);
    setIsSpinning(false);
    setActiveSegment(null);
    setCanPickLetter(false);
    setGuessedLetters([]);
    setRoundScore(0);
    setGuessInput('');
    setRoundWon(false);
    setShowClue(false);
    setStatusMessage('Çarkı çevir ve bir harf seç!');
  }

  const handleSpin = () => {
    if (isSpinning || roundWon || canPickLetter) return;
    setIsSpinning(true);
    setActiveSegment(null);
    setStatusMessage('Çark dönüyor...');

    const segIdx = Math.floor(Math.random() * SEGMENTS.length);
    const segAngle = 360 / SEGMENTS.length;
    const centerAngle = segIdx * segAngle + segAngle / 2;
    const currentMod = ((rotation % 360) + 360) % 360;
    const targetMod = (360 - centerAngle) % 360;
    const deltaToTarget = (targetMod - currentMod + 360) % 360;
    const nextRotation = rotation + 360 * 5 + deltaToTarget;
    setRotation(nextRotation);

    let tickCount = 0;
    tickIntervalRef.current = window.setInterval(() => {
      tickCount += 1;
      playTick();
      if (tickCount >= 12 && tickIntervalRef.current !== null) {
        window.clearInterval(tickIntervalRef.current);
        tickIntervalRef.current = null;
      }
    }, 180);

    spinTimeoutRef.current = window.setTimeout(() => {
      if (tickIntervalRef.current !== null) {
        window.clearInterval(tickIntervalRef.current);
        tickIntervalRef.current = null;
      }
      const landed = SEGMENTS[segIdx];
      setActiveSegment(landed);
      setIsSpinning(false);

      if (landed.type === 'pass') {
        playWrong();
        setCanPickLetter(false);
        setStatusMessage('PAS geldi! Tekrar çarkı çevirebilirsin.');
      } else if (landed.type === 'bankrupt') {
        playWrong();
        setRoundScore(0);
        setCanPickLetter(false);
        setStatusMessage('İFLAS! Bu turdaki puan sıfırlandı, yeniden çevir.');
      } else if (landed.type === 'double') {
        playCorrect();
        setCanPickLetter(true);
        setStatusMessage('Harika! Doğru harfte tur puanın 2 katına çıkacak.');
      } else {
        playTick();
        setCanPickLetter(true);
        setStatusMessage(`${landed.value} puan için alfabeden bir harf seç.`);
      }
      spinTimeoutRef.current = null;
    }, 2600);
  };

  const completeRound = (bonus: number) => {
    setRoundWon(true);
    setCanPickLetter(false);
    setScore((prev) => prev + roundScore + bonus);
    setRoundScore((prev) => prev + bonus);
    playWin();
    speakEnglish(currentItem.en);
    setStatusMessage(`Tebrikler! "${currentItem.en}" ifadesini buldun.`);
  };

  const handleLetterClick = (letter: string) => {
    if (!canPickLetter || roundWon || guessedLetters.includes(letter)) return;
    setGuessedLetters((prev) => [...prev, letter]);
    const occurrences = target.split('').filter((ch) => ch === letter).length;

    if (occurrences > 0) {
      playCorrect();
      let gained = 0;
      let nextRoundTotal = roundScore;
      if (activeSegment?.type === 'double') {
        nextRoundTotal = Math.max(roundScore, 100) * 2;
        gained = nextRoundTotal - roundScore;
      } else {
        gained = (activeSegment?.value ?? 100) * occurrences;
        nextRoundTotal = roundScore + gained;
      }
      setRoundScore(nextRoundTotal);
      setCanPickLetter(false);

      const updated = new Set([...guessedLetters, letter]);
      const allFound = targetLetters.every((l) => updated.has(l));
      if (allFound) {
        setScore((prev) => prev + nextRoundTotal + 250);
        setRoundScore(nextRoundTotal + 250);
        setRoundWon(true);
        playWin();
        speakEnglish(currentItem.en);
        setStatusMessage(`Harika! Tüm harfleri açtın (+250 bonus).`);
      } else {
        setStatusMessage(`${occurrences} adet "${letter}" var! (+${gained} puan) Çarkı yeniden çevir veya tahmin et.`);
      }
    } else {
      playWrong();
      setCanPickLetter(false);
      setStatusMessage(`"${letter}" bu kelimede yok. Tekrar çarkı çevir.`);
    }
  };

  const handleGuessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (roundWon || !guessInput.trim()) return;
    const cleaned = normalizeTarget(guessInput);
    if (cleaned === target) {
      completeRound(400);
    } else {
      playWrong();
      setStatusMessage(`"${guessInput.trim()}" doğru değil. Tekrar deneyebilirsin.`);
    }
    setGuessInput('');
  };

  const handleNextRound = () => {
    setRoundIndex((prev) => (prev + 1) % order.length);
    resetRoundState();
  };

  const handleRestartAll = () => {
    setScore(0);
    setRoundIndex(0);
    resetRoundState();
  };

  const segAngle = 360 / SEGMENTS.length;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#065666]">{topicLabel}</p>
          <h3 className="text-2xl font-extrabold text-[#062B33] mt-0.5">Kelime Çarkı</h3>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-[#F1F6F8] rounded-2xl px-4 py-2 text-right">
            <div className="text-[11px] font-semibold text-slate-500">Tur Puanı</div>
            <div className="text-lg font-extrabold text-[#065666] tabular-nums">{roundScore}</div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-2 text-right">
            <div className="text-[11px] font-semibold text-amber-800">Toplam</div>
            <div className="text-lg font-extrabold text-amber-900 tabular-nums flex items-center gap-1 justify-end">
              <Trophy className="w-4 h-4 text-[#D97706]" />
              {score}
            </div>
          </div>
          <button
            type="button"
            onClick={handleRestartAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            title="Oyunu sıfırla"
          >
            <RotateCcw className="w-4 h-4" />
            Sıfırla
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-7 mt-6 items-start">
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80">
            <div
              className="absolute left-1/2 -translate-x-1/2 -top-2 z-20 w-0 h-0"
              style={{
                borderLeft: '14px solid transparent',
                borderRight: '14px solid transparent',
                borderTop: '28px solid #062B33',
              }}
              aria-hidden="true"
            />
            <div
              className="w-full h-full rounded-full shadow-lg border-4 border-[#062B33] overflow-hidden"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: isSpinning ? 'transform 2.55s cubic-bezier(0.17, 0.89, 0.25, 1)' : 'none',
              }}
            >
              <svg viewBox="0 0 300 300" className="w-full h-full">
                {SEGMENTS.map((seg, i) => {
                  const start = i * segAngle;
                  const end = (i + 1) * segAngle;
                  const mid = start + segAngle / 2;
                  const textPos = polarToCartesian(150, 150, 102, mid);
                  return (
                    <g key={seg.label + i}>
                      <path d={describeArc(150, 150, 150, start, end)} fill={seg.fill} stroke="#FFFFFF" strokeWidth="2" />
                      <text
                        x={textPos.x}
                        y={textPos.y}
                        fill={seg.textColor}
                        fontSize="16"
                        fontWeight="800"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(${mid}, ${textPos.x}, ${textPos.y})`}
                      >
                        {seg.label}
                      </text>
                    </g>
                  );
                })}
                <circle cx="150" cy="150" r="28" fill="#FFFFFF" stroke="#062B33" strokeWidth="4" />
                <text x="150" y="151" textAnchor="middle" dominantBaseline="middle" fill="#062B33" fontSize="11" fontWeight="900">
                  ÇARK
                </text>
              </svg>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSpin}
            disabled={isSpinning || canPickLetter || roundWon}
            className="mt-5 w-full max-w-xs inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#F59E0B] hover:bg-[#D97706] disabled:opacity-50 disabled:cursor-not-allowed text-[#062B33] font-extrabold text-base shadow-sm transition-colors whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-5 h-5" />
            {isSpinning ? 'Dönüyor...' : canPickLetter ? 'Önce Bir Harf Seç' : 'Çarkı Çevir'}
          </button>

          {activeSegment && (
            <div className="mt-3 text-center text-sm font-bold text-[#065666]">
              Gelen Dilim: {activeSegment.label}
            </div>
          )}
        </div>

        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="bg-[#F6F8F9] rounded-2xl p-4 sm:p-5 border border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Tur {roundIndex + 1} / {order.length}
              </span>
              <div className="flex items-center gap-2">
                {currentItem.clue && (
                  <button
                    type="button"
                    onClick={() => setShowClue((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#065666] hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    {showClue ? 'İpucunu Gizle' : 'İpucu'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => speakEnglish(currentItem.en)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#065666] text-white text-xs font-semibold hover:bg-[#064E5B] whitespace-nowrap shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Dinle
                </button>
              </div>
            </div>

            <p className="text-lg font-bold text-[#062B33]">Anlamı: {currentItem.tr}</p>
            {showClue && currentItem.clue && (
              <p className="text-sm text-slate-600 mt-1.5">{currentItem.clue}</p>
            )}

            <div className="flex flex-wrap gap-2 mt-5 justify-center sm:justify-start">
              {target.split('').map((ch, idx) => {
                if (ch === ' ') {
                  return <div key={`space-${idx}`} className="w-5 h-12" />;
                }
                const isLetter = /[A-Z]/.test(ch);
                const revealed = roundWon || !isLetter || guessedLetters.includes(ch);
                return (
                  <div
                    key={`${ch}-${idx}`}
                    className={`w-10 h-12 sm:w-11 sm:h-13 rounded-xl border-2 flex items-center justify-center text-xl font-black transition-all ${
                      revealed
                        ? 'bg-[#065666] border-[#065666] text-white shadow-sm'
                        : 'bg-white border-slate-300 text-transparent'
                    }`}
                  >
                    {revealed ? ch : '_'}
                  </div>
                );
              })}
            </div>

            <p
              className={`mt-4 text-sm font-semibold ${
                roundWon ? 'text-emerald-700' : 'text-[#065666]'
              }`}
            >
              {statusMessage}
            </p>
          </div>

          {!roundWon ? (
            <>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Harf Seç {canPickLetter ? '(Aktif)' : '(Önce Çarkı Çevir)'}
                </div>
                <div className="grid grid-cols-7 sm:grid-cols-9 gap-1.5">
                  {ALPHABET.map((letter) => {
                    const used = guessedLetters.includes(letter);
                    const hit = used && target.includes(letter);
                    return (
                      <button
                        key={letter}
                        type="button"
                        disabled={!canPickLetter || used}
                        onClick={() => handleLetterClick(letter)}
                        className={`h-11 rounded-xl text-sm font-extrabold border transition-all ${
                          used
                            ? hit
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'bg-slate-200 border-slate-200 text-slate-400 line-through'
                            : canPickLetter
                            ? 'bg-white border-slate-300 text-[#062B33] hover:border-[#F59E0B] hover:bg-amber-50'
                            : 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </div>
              </div>

              <form onSubmit={handleGuessSubmit} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={guessInput}
                  onChange={(e) => setGuessInput(e.target.value)}
                  placeholder="Kelimeyi tamamen tahmin et (+400 puan)"
                  className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#065666]"
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-[#065666] hover:bg-[#064E5B] text-white text-sm font-bold whitespace-nowrap shrink-0"
                >
                  Tahmin Et
                </button>
              </form>
            </>
          ) : (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-lg">
                  <CheckCircle2 className="w-5 h-5" />
                  {currentItem.en}
                </div>
                <p className="text-sm text-emerald-700 mt-1">{currentItem.tr}</p>
                {currentItem.exampleEn && (
                  <p className="text-xs text-slate-700 mt-1 italic">{currentItem.exampleEn}</p>
                )}
              </div>
              <button
                type="button"
                onClick={handleNextRound}
                className="px-5 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#062B33] font-extrabold text-sm whitespace-nowrap shrink-0"
              >
                Sonraki Kelime
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
