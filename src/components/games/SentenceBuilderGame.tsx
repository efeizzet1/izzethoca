import React, { useMemo, useState } from 'react';
import { Volume2, RotateCcw, CheckCircle2, ArrowRight, Trophy } from 'lucide-react';
import { SENTENCE_BANK, SentenceChallenge } from '../../data/wordBank';
import { speakEnglish } from '../../lib/audio';
import { playCorrect, playFlip, playWin, playWrong } from '../../lib/soundFx';

type LevelFilter = 'Tümü' | 'A1–A2' | 'B1' | 'B2–C1';

interface TokenItem {
  id: string;
  text: string;
}

function tokenize(sentence: string): TokenItem[] {
  const words = sentence.replace(/\s+/g, ' ').trim().split(' ');
  const tokens = words.map((text, idx) => ({ id: `${idx}-${text}`, text }));
  for (let i = tokens.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [tokens[i], tokens[j]] = [tokens[j], tokens[i]];
  }
  return tokens;
}

function matchesLevel(item: SentenceChallenge, filter: LevelFilter): boolean {
  return filter === 'Tümü' || item.level === filter;
}

export const SentenceBuilderGame: React.FC = () => {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('Tümü');
  const pool = useMemo(() => {
    const list = SENTENCE_BANK.filter((s) => matchesLevel(s, levelFilter));
    return list.length > 0 ? list : SENTENCE_BANK;
  }, [levelFilter]);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<TokenItem[]>([]);
  const [poolTokens, setPoolTokens] = useState<TokenItem[]>(() => tokenize(pool[0].en));
  const [checked, setChecked] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(0);

  const current = pool[index % pool.length];

  const loadSentence = (nextIdx: number, nextPool: SentenceChallenge[] = pool) => {
    const target = nextPool[nextIdx % nextPool.length];
    setIndex(nextIdx % nextPool.length);
    setSelected([]);
    setPoolTokens(tokenize(target.en));
    setChecked('idle');
  };

  const handleFilterChange = (next: LevelFilter) => {
    setLevelFilter(next);
    const list = SENTENCE_BANK.filter((s) => matchesLevel(s, next));
    loadSentence(0, list.length > 0 ? list : SENTENCE_BANK);
    setScore(0);
    setCompleted(0);
  };

  const pickToken = (token: TokenItem) => {
    if (checked === 'correct') return;
    playFlip();
    setChecked('idle');
    setPoolTokens((prev) => prev.filter((t) => t.id !== token.id));
    setSelected((prev) => [...prev, token]);
  };

  const removeToken = (token: TokenItem) => {
    if (checked === 'correct') return;
    playFlip();
    setChecked('idle');
    setSelected((prev) => prev.filter((t) => t.id !== token.id));
    setPoolTokens((prev) => [...prev, token]);
  };

  const handleCheck = () => {
    if (selected.length === 0) return;
    const built = selected.map((t) => t.text).join(' ').trim();
    if (built === current.en.trim()) {
      setChecked('correct');
      setScore((prev) => prev + 100);
      setCompleted((prev) => prev + 1);
      playCorrect();
      speakEnglish(current.en);
      if (completed + 1 === pool.length) {
        playWin();
      }
    } else {
      setChecked('wrong');
      playWrong();
    }
  };

  const handleReset = () => {
    setSelected([]);
    setPoolTokens(tokenize(current.en));
    setChecked('idle');
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#065666]">Söz Dizimi Pratiği</p>
          <h3 className="text-2xl font-extrabold text-[#062B33] mt-0.5">Cümle Atölyesi</h3>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-[#F1F6F8] rounded-2xl px-4 py-2 text-right">
            <div className="text-[11px] font-semibold text-slate-500">İlerleme</div>
            <div className="text-base font-extrabold text-[#065666] tabular-nums">
              {completed} / {pool.length}
            </div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-2 text-right">
            <div className="text-[11px] font-semibold text-amber-800">Puan</div>
            <div className="text-base font-extrabold text-amber-900 tabular-nums flex items-center gap-1 justify-end">
              <Trophy className="w-4 h-4 text-[#D97706]" />
              {score}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-5">
        {(['Tümü', 'A1–A2', 'B1', 'B2–C1'] as LevelFilter[]).map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => handleFilterChange(lvl)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
              levelFilter === lvl
                ? 'bg-[#065666] text-white'
                : 'bg-[#F1F6F8] text-slate-700 hover:bg-slate-200'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      <div className="mt-6 bg-[#F6F8F9] rounded-2xl border border-slate-200 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#065666]">
            Seviye {current.level} · Cümle {index + 1} / {pool.length}
          </span>
          <button
            type="button"
            onClick={() => speakEnglish(current.en)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#065666] hover:bg-[#064E5B] text-white text-xs font-bold whitespace-nowrap shrink-0"
          >
            <Volume2 className="w-4 h-4" />
            Cümleyi Dinle
          </button>
        </div>
        <p className="text-xl font-extrabold text-[#062B33] mt-3">{current.tr}</p>
      </div>

      <div className="mt-5">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Kurduğun Cümle (Çıkarmak için kelimeye dokun)
        </div>
        <div
          className={`min-h-20 p-4 rounded-2xl border-2 border-dashed flex flex-wrap gap-2 items-center transition-colors ${
            checked === 'correct'
              ? 'border-emerald-400 bg-emerald-50'
              : checked === 'wrong'
              ? 'border-rose-400 bg-rose-50'
              : 'border-slate-300 bg-white'
          }`}
        >
          {selected.length === 0 ? (
            <span className="text-sm text-slate-400">Aşağıdaki kelimeleri sırayla seçerek cümleyi oluştur...</span>
          ) : (
            selected.map((token) => (
              <button
                key={token.id}
                type="button"
                onClick={() => removeToken(token)}
                className="px-4 py-2.5 rounded-xl bg-[#065666] text-white font-bold text-sm hover:bg-[#064E5B] shadow-sm transition-transform active:scale-95"
              >
                {token.text}
              </button>
            ))
          )}
        </div>
      </div>

      <div className="mt-5">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Kelime Havuzu
        </div>
        <div className="flex flex-wrap gap-2 min-h-14">
          {poolTokens.map((token) => (
            <button
              key={token.id}
              type="button"
              onClick={() => pickToken(token)}
              className="px-4 py-2.5 rounded-xl bg-[#F1F6F8] border border-slate-300 text-[#062B33] font-bold text-sm hover:border-[#F59E0B] hover:bg-amber-50 transition-all active:scale-95"
            >
              {token.text}
            </button>
          ))}
        </div>
      </div>

      {checked === 'wrong' && (
        <div className="mt-5 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-sm text-rose-800 font-semibold">
          Sıralama henüz doğru değil. İstersen cümleyi dinleyip tekrar düzenleyebilirsin.
        </div>
      )}

      {checked === 'correct' && (
        <div className="mt-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-800 font-extrabold">
              <CheckCircle2 className="w-5 h-5" />
              Doğru! {current.en}
            </div>
            <p className="text-sm text-emerald-700 mt-1">{current.noteTr}</p>
          </div>
          <button
            type="button"
            onClick={() => loadSentence(index + 1)}
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#062B33] font-extrabold text-sm whitespace-nowrap shrink-0"
          >
            Sonraki Cümle
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="flex flex-wrap gap-3 mt-6">
        <button
          type="button"
          onClick={handleCheck}
          disabled={selected.length === 0 || checked === 'correct'}
          className="px-6 py-3 rounded-xl bg-[#065666] hover:bg-[#064E5B] disabled:opacity-50 text-white font-bold text-sm whitespace-nowrap shrink-0"
        >
          Kontrol Et
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-sm whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          Karıştır
        </button>
        <button
          type="button"
          onClick={() => loadSentence(index + 1)}
          className="px-5 py-3 rounded-xl border border-slate-200 text-[#065666] hover:bg-[#F1F6F8] font-bold text-sm whitespace-nowrap shrink-0"
        >
          Atla
        </button>
      </div>
    </div>
  );
};
