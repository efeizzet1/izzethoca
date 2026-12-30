import React, { useEffect, useMemo, useState } from 'react';
import { Clock, RotateCcw, Trophy, ArrowRight, Volume2 } from 'lucide-react';
import { ODD_ONE_OUT_BANK } from '../../data/wordBank';
import { speakEnglish } from '../../lib/audio';
import { playCorrect, playTick, playWin, playWrong } from '../../lib/soundFx';

export const OddOneOutGame: React.FC = () => {
  const [seed, setSeed] = useState(0);
  const deck = useMemo(
    () => [...ODD_ONE_OUT_BANK].sort(() => Math.random() - 0.5),
    [seed]
  );

  const [index, setIndex] = useState(0);
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [timeLeft, setTimeLeft] = useState(15);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = deck[index];

  useEffect(() => {
    if (!timerEnabled || picked !== null || finished) return;
    if (timeLeft <= 0) {
      playWrong();
      setPicked(-1);
      setStreak(0);
      return;
    }
    const id = window.setTimeout(() => {
      if (timeLeft <= 4) playTick();
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [timerEnabled, picked, finished, timeLeft]);

  const handleSelect = (idx: number) => {
    if (picked !== null || finished) return;
    setPicked(idx);
    speakEnglish(current.words[idx]);
    if (idx === current.oddIndex) {
      playCorrect();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setScore((prev) => prev + 100 + (nextStreak >= 3 ? 50 : 0));
    } else {
      playWrong();
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (index + 1 >= deck.length) {
      setFinished(true);
      playWin();
      return;
    }
    setIndex((prev) => prev + 1);
    setPicked(null);
    setTimeLeft(15);
  };

  const handleRestart = () => {
    setSeed((s) => s + 1);
    setIndex(0);
    setPicked(null);
    setTimeLeft(15);
    setScore(0);
    setStreak(0);
    setFinished(false);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#065666]">Anlam ve Mantık Oyunu</p>
          <h3 className="text-2xl font-extrabold text-[#062B33] mt-0.5">Farklı Olanı Bul</h3>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setTimerEnabled((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border whitespace-nowrap shrink-0 ${
              timerEnabled
                ? 'bg-[#065666] border-[#065666] text-white'
                : 'bg-[#F1F6F8] border-slate-200 text-slate-700'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Süre: {timerEnabled ? 'Açık' : 'Kapalı'}
          </button>
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 text-sm font-extrabold text-amber-900 tabular-nums flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-[#D97706]" />
            {score}
          </div>
        </div>
      </div>

      {!finished ? (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F6F8F9] rounded-2xl px-5 py-4 border border-slate-200">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Soru {index + 1} / {deck.length} · Seri: {streak}
              </span>
              <p className="text-base font-extrabold text-[#062B33] mt-0.5">
                Konu İpucu: {current.categoryHint}
              </p>
            </div>
            {timerEnabled && (
              <div
                className={`text-xl font-black tabular-nums ${
                  timeLeft <= 5 ? 'text-rose-600' : 'text-[#065666]'
                }`}
              >
                {timeLeft}s
              </div>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5">
            {current.words.map((word, idx) => {
              const isOdd = idx === current.oddIndex;
              const isPicked = picked === idx;
              let cls = 'bg-white border-slate-300 text-[#062B33] hover:border-[#F59E0B] hover:bg-amber-50';
              if (picked !== null) {
                if (isOdd) cls = 'bg-emerald-600 border-emerald-600 text-white';
                else if (isPicked) cls = 'bg-rose-600 border-rose-600 text-white';
                else cls = 'bg-slate-100 border-slate-200 text-slate-400';
              }
              return (
                <div key={word + idx} className="relative flex items-center">
                  <button
                    type="button"
                    disabled={picked !== null}
                    onClick={() => handleSelect(idx)}
                    className={`w-full p-5 rounded-2xl border-2 text-left text-lg font-extrabold transition-all pr-12 ${cls}`}
                  >
                    {word}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakEnglish(word);
                    }}
                    className="absolute right-3 p-2 rounded-lg bg-white/90 text-[#065666] hover:bg-white border border-slate-200"
                    aria-label={`${word} dinle`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          {picked !== null && (
            <div className="rounded-2xl bg-[#F1F6F8] border border-slate-200 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div
                  className={`font-extrabold text-sm ${
                    picked === current.oddIndex ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {picked === current.oddIndex
                    ? 'Doğru seçim!'
                    : picked === -1
                    ? `Süre doldu! Farklı olan: ${current.words[current.oddIndex]}`
                    : `Doğru cevap: ${current.words[current.oddIndex]}`}
                </div>
                <p className="text-sm text-slate-700 mt-1">{current.explanationTr}</p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#062B33] font-extrabold text-sm whitespace-nowrap shrink-0"
              >
                {index + 1 >= deck.length ? 'Bitir' : 'Sonraki'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="max-w-md mx-auto text-center py-8 space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 text-[#D97706] mx-auto flex items-center justify-center">
            <Trophy className="w-9 h-9" />
          </div>
          <h4 className="text-3xl font-black text-[#062B33]">Tur Tamamlandı!</h4>
          <p className="text-lg font-bold text-[#065666] tabular-nums">Toplam Puan: {score}</p>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#062B33] font-extrabold text-sm whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            Tekrar Oyna
          </button>
        </div>
      )}
    </div>
  );
};
