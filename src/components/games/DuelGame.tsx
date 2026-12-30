import React, { useEffect, useMemo, useState } from 'react';
import { Swords, Trophy, RotateCcw, Clock, Volume2, Play } from 'lucide-react';
import { speakEnglish } from '../../lib/audio';
import { playCorrect, playTick, playWin, playWrong } from '../../lib/soundFx';

export interface DuelVocabItem {
  en: string;
  tr: string;
}

interface DuelGameProps {
  items: DuelVocabItem[];
  topicLabel: string;
}

interface Question {
  prompt: DuelVocabItem;
  options: string[];
  correctAnswer: string;
}

function generateQuestions(items: DuelVocabItem[], count: number): Question[] {
  const unique = Array.from(new Map(items.map((i) => [i.en.toLowerCase(), i])).values());
  const pool =
    unique.length >= 4
      ? unique
      : [
          ...unique,
          { en: 'Library', tr: 'kütüphane' },
          { en: 'Journey', tr: 'yolculuk' },
          { en: 'Balance', tr: 'denge' },
          { en: 'Science', tr: 'bilim' },
        ];

  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  const questions: Question[] = [];

  for (let i = 0; i < count; i += 1) {
    const prompt = shuffled[i % shuffled.length];
    const distractors = pool
      .filter((x) => x.tr.toLowerCase() !== prompt.tr.toLowerCase())
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((x) => x.tr);
    const options = [prompt.tr, ...distractors].sort(() => Math.random() - 0.5);
    questions.push({ prompt, options, correctAnswer: prompt.tr });
  }
  return questions;
}

export const DuelGame: React.FC<DuelGameProps> = ({ items, topicLabel }) => {
  const [teamAName, setTeamAName] = useState('A Takımı');
  const [teamBName, setTeamBName] = useState('B Takımı');
  const [totalRounds, setTotalRounds] = useState(8);
  const [phase, setPhase] = useState<'setup' | 'playing' | 'finished'>('setup');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [scores, setScores] = useState<[number, number]>([0, 0]);
  const [streaks, setStreaks] = useState<[number, number]>([0, 0]);
  const [timeLeft, setTimeLeft] = useState(15);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);

  const activeTeam: 0 | 1 = qIndex % 2 === 0 ? 0 : 1;
  const currentQ = questions[qIndex];

  const startGame = () => {
    setQuestions(generateQuestions(items, totalRounds));
    setQIndex(0);
    setScores([0, 0]);
    setStreaks([0, 0]);
    setTimeLeft(15);
    setSelectedOption(null);
    setLocked(false);
    setPhase('playing');
  };

  useEffect(() => {
    if (phase !== 'playing' || locked) return;
    if (timeLeft <= 0) {
      playWrong();
      setLocked(true);
      setStreaks((prev) => {
        const next: [number, number] = [...prev];
        next[activeTeam] = 0;
        return next;
      });
      return;
    }
    const id = window.setTimeout(() => {
      if (timeLeft <= 4) playTick();
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [phase, locked, timeLeft, activeTeam]);

  const handleAnswer = (opt: string) => {
    if (locked || !currentQ) return;
    setSelectedOption(opt);
    setLocked(true);

    if (opt === currentQ.correctAnswer) {
      playCorrect();
      const nextStreak = streaks[activeTeam] + 1;
      const bonus = nextStreak >= 2 ? 50 : 0;
      setScores((prev) => {
        const next: [number, number] = [...prev];
        next[activeTeam] += 100 + bonus;
        return next;
      });
      setStreaks((prev) => {
        const next: [number, number] = [...prev];
        next[activeTeam] = nextStreak;
        return next;
      });
    } else {
      playWrong();
      setStreaks((prev) => {
        const next: [number, number] = [...prev];
        next[activeTeam] = 0;
        return next;
      });
    }
  };

  const handleNext = () => {
    if (qIndex + 1 >= questions.length) {
      setPhase('finished');
      playWin();
      return;
    }
    setQIndex((prev) => prev + 1);
    setTimeLeft(15);
    setSelectedOption(null);
    setLocked(false);
  };

  const winnerText = useMemo(() => {
    if (scores[0] > scores[1]) return `${teamAName} Kazandı!`;
    if (scores[1] > scores[0]) return `${teamBName} Kazandı!`;
    return 'Berabere!';
  }, [scores, teamAName, teamBName]);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#065666]">{topicLabel}</p>
          <h3 className="text-2xl font-extrabold text-[#062B33] mt-0.5">Sınıf Düellosu</h3>
        </div>
        {phase !== 'setup' && (
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            Ayarlar
          </button>
        )}
      </div>

      {phase === 'setup' && (
        <div className="max-w-xl mx-auto mt-6 space-y-5">
          <p className="text-sm text-slate-600 text-center">
            Akıllı tahtada veya aynı cihazda iki takım sırayla yarışır. Üst üste doğru cevaplarda +50 seri bonusu kazanılır.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-bold text-[#065666] uppercase tracking-wider">1. Takım</span>
              <input
                type="text"
                value={teamAName}
                onChange={(e) => setTeamAName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-[#062B33] focus:outline-none focus:ring-2 focus:ring-[#065666]"
              />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-[#D97706] uppercase tracking-wider">2. Takım</span>
              <input
                type="text"
                value={teamBName}
                onChange={(e) => setTeamBName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-[#062B33] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </label>
          </div>
          <div>
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block mb-2">
              Toplam Soru Sayısı
            </span>
            <div className="flex gap-2.5">
              {[6, 8, 10].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setTotalRounds(num)}
                  className={`flex-1 py-3 rounded-xl font-extrabold text-sm border transition-colors ${
                    totalRounds === num
                      ? 'bg-[#065666] border-[#065666] text-white'
                      : 'bg-[#F6F8F9] border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {num} Soru
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={startGame}
            className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#F59E0B] hover:bg-[#D97706] text-[#062B33] font-extrabold text-base shadow-sm"
          >
            <Play className="w-5 h-5" />
            Düelloyu Başlat
          </button>
        </div>
      )}

      {phase === 'playing' && currentQ && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div
              className={`rounded-2xl p-4 border-2 transition-all ${
                activeTeam === 0
                  ? 'border-[#065666] bg-[#F1F6F8] shadow-sm'
                  : 'border-slate-200 bg-white opacity-75'
              }`}
            >
              <div className="text-xs font-bold uppercase text-[#065666]">{teamAName}</div>
              <div className="text-3xl font-black text-[#062B33] tabular-nums mt-1">{scores[0]}</div>
              <div className="text-xs font-semibold text-slate-600 mt-1">
                Seri: {streaks[0]} {streaks[0] >= 2 ? '(+50 bonus aktif)' : ''}
              </div>
            </div>
            <div
              className={`rounded-2xl p-4 border-2 transition-all ${
                activeTeam === 1
                  ? 'border-[#F59E0B] bg-amber-50 shadow-sm'
                  : 'border-slate-200 bg-white opacity-75'
              }`}
            >
              <div className="text-xs font-bold uppercase text-amber-800">{teamBName}</div>
              <div className="text-3xl font-black text-[#062B33] tabular-nums mt-1">{scores[1]}</div>
              <div className="text-xs font-semibold text-slate-600 mt-1">
                Seri: {streaks[1]} {streaks[1] >= 2 ? '(+50 bonus aktif)' : ''}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#062B33] text-white rounded-2xl px-5 py-4">
            <div className="flex items-center gap-2 font-bold text-sm">
              <Swords className="w-4 h-4 text-[#FBBF24]" />
              Sıra: {activeTeam === 0 ? teamAName : teamBName} · Soru {qIndex + 1}/{questions.length}
            </div>
            <div
              className={`inline-flex items-center gap-1.5 font-extrabold text-lg tabular-nums ${
                timeLeft <= 5 ? 'text-rose-300' : 'text-[#FBBF24]'
              }`}
            >
              <Clock className="w-5 h-5" />
              {timeLeft}s
            </div>
          </div>

          <div className="text-center py-6 px-4 bg-[#F6F8F9] rounded-2xl border border-slate-200">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Bu kelimenin Türkçe karşılığı nedir?
            </div>
            <div className="mt-2 flex items-center justify-center gap-3">
              <span className="text-3xl sm:text-4xl font-black text-[#062B33]">{currentQ.prompt.en}</span>
              <button
                type="button"
                onClick={() => speakEnglish(currentQ.prompt.en)}
                className="p-2.5 rounded-xl bg-white border border-slate-200 text-[#065666] hover:bg-slate-50"
                aria-label="Telaffuzu dinle"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {currentQ.options.map((opt) => {
              const isCorrect = opt === currentQ.correctAnswer;
              const isPicked = selectedOption === opt;
              let cls = 'bg-white border-slate-300 text-[#062B33] hover:border-[#065666] hover:bg-[#F1F6F8]';
              if (locked) {
                if (isCorrect) cls = 'bg-emerald-600 border-emerald-600 text-white';
                else if (isPicked) cls = 'bg-rose-600 border-rose-600 text-white';
                else cls = 'bg-slate-100 border-slate-200 text-slate-400';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={locked}
                  onClick={() => handleAnswer(opt)}
                  className={`p-4 rounded-2xl border-2 text-left font-bold text-base transition-all ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {locked && (
            <div className="flex items-center justify-between gap-4 pt-2">
              <div className="text-sm font-bold text-slate-700">
                {selectedOption === currentQ.correctAnswer
                  ? 'Doğru cevap!'
                  : timeLeft === 0
                  ? `Süre doldu! Doğru cevap: ${currentQ.correctAnswer}`
                  : `Doğru cevap: ${currentQ.correctAnswer}`}
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#062B33] font-extrabold text-sm whitespace-nowrap shrink-0"
              >
                {qIndex + 1 >= questions.length ? 'Sonucu Gör' : 'Sıradaki Soru'}
              </button>
            </div>
          )}
        </div>
      )}

      {phase === 'finished' && (
        <div className="max-w-lg mx-auto mt-6 text-center space-y-5 py-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 text-[#D97706] mx-auto flex items-center justify-center">
            <Trophy className="w-9 h-9" />
          </div>
          <h4 className="text-3xl font-black text-[#062B33]">{winnerText}</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#F1F6F8] rounded-2xl p-4">
              <div className="text-xs font-bold uppercase text-[#065666]">{teamAName}</div>
              <div className="text-3xl font-black text-[#062B33] tabular-nums mt-1">{scores[0]}</div>
            </div>
            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
              <div className="text-xs font-bold uppercase text-amber-800">{teamBName}</div>
              <div className="text-3xl font-black text-[#062B33] tabular-nums mt-1">{scores[1]}</div>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={startGame}
              className="px-6 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#062B33] font-extrabold text-sm whitespace-nowrap shrink-0"
            >
              Rövanş Oyna
            </button>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              Takımları Düzenle
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
