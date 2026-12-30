import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Lightbulb, RotateCcw, Volume2, CheckCircle2 } from 'lucide-react';
import { speakEnglish } from '../../lib/audio';
import { playCorrect, playFlip, playWin, playWrong } from '../../lib/soundFx';

export interface WordSearchVocabItem {
  en: string;
  tr: string;
}

interface WordSearchGameProps {
  items: WordSearchVocabItem[];
  topicLabel: string;
}

interface Coord {
  r: number;
  c: number;
}

interface PlacedWord {
  word: string;
  tr: string;
  cells: Coord[];
  directionLabel: string;
}

const DIRECTIONS: { dr: number; dc: number; label: string }[] = [
  { dr: 0, dc: 1, label: 'Yatay (Soldan Sağa)' },
  { dr: 1, dc: 0, label: 'Dikey (Yukarıdan Aşağı)' },
  { dr: 1, dc: 1, label: 'Çapraz (Sağ Aşağı)' },
];

const FILLER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function buildGrid(source: WordSearchVocabItem[], size: number) {
  const candidates = source
    .map((item) => ({
      word: item.en.trim().toUpperCase().replace(/[^A-Z]/g, ''),
      tr: item.tr,
    }))
    .filter((item) => item.word.length >= 3 && item.word.length <= Math.min(10, size));

  const uniqueMap = new Map<string, string>();
  candidates.forEach((c) => {
    if (!uniqueMap.has(c.word)) uniqueMap.set(c.word, c.tr);
  });

  const pool = Array.from(uniqueMap.entries())
    .map(([word, tr]) => ({ word, tr }))
    .sort(() => Math.random() - 0.5)
    .slice(0, 7);

  if (pool.length === 0) {
    pool.push(
      { word: 'SCHOOL', tr: 'okul' },
      { word: 'BOOK', tr: 'kitap' },
      { word: 'LEARN', tr: 'öğrenmek' },
      { word: 'FRIEND', tr: 'arkadaş' }
    );
  }

  const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(''));
  const placed: PlacedWord[] = [];

  for (const entry of pool) {
    let success = false;
    for (let attempt = 0; attempt < 90 && !success; attempt += 1) {
      const dir = DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)];
      const maxR = size - dir.dr * (entry.word.length - 1);
      const maxC = size - dir.dc * (entry.word.length - 1);
      if (maxR <= 0 || maxC <= 0) continue;

      const startR = Math.floor(Math.random() * maxR);
      const startC = Math.floor(Math.random() * maxC);

      let fits = true;
      const cells: Coord[] = [];
      for (let i = 0; i < entry.word.length; i += 1) {
        const r = startR + dir.dr * i;
        const c = startC + dir.dc * i;
        if (grid[r][c] !== '' && grid[r][c] !== entry.word[i]) {
          fits = false;
          break;
        }
        cells.push({ r, c });
      }

      if (fits) {
        cells.forEach((cell, i) => {
          grid[cell.r][cell.c] = entry.word[i];
        });
        placed.push({
          word: entry.word,
          tr: entry.tr,
          cells,
          directionLabel: dir.label,
        });
        success = true;
      }
    }
  }

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (grid[r][c] === '') {
        grid[r][c] = FILLER[Math.floor(Math.random() * FILLER.length)];
      }
    }
  }

  return { grid, placed };
}

function getLineCells(start: Coord, end: Coord): Coord[] | null {
  const dr = end.r - start.r;
  const dc = end.c - start.c;
  const steps = Math.max(Math.abs(dr), Math.abs(dc));
  if (steps === 0) return [start];
  if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null;
  const stepR = dr === 0 ? 0 : dr / Math.abs(dr);
  const stepC = dc === 0 ? 0 : dc / Math.abs(dc);
  const cells: Coord[] = [];
  for (let i = 0; i <= steps; i += 1) {
    cells.push({ r: start.r + stepR * i, c: start.c + stepC * i });
  }
  return cells;
}

const keyOf = (r: number, c: number) => `${r}-${c}`;

export const WordSearchGame: React.FC<WordSearchGameProps> = ({ items, topicLabel }) => {
  const GRID_SIZE = 10;
  const [seed, setSeed] = useState(0);
  const { grid, placed } = useMemo(() => buildGrid(items, GRID_SIZE), [items, seed]);

  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [startCell, setStartCell] = useState<Coord | null>(null);
  const [hintTier, setHintTier] = useState(0); // 0..4
  const [hintTargetWord, setHintTargetWord] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('İlk harfe, ardından kelimenin son harfine dokun.');

  useEffect(() => {
    setFoundWords([]);
    setStartCell(null);
    setHintTier(0);
    setHintTargetWord(null);
    setFeedback('İlk harfe, ardından kelimenin son harfine dokun.');
  }, [items, seed]);

  const foundCellSet = useMemo(() => {
    const s = new Set<string>();
    placed.forEach((p) => {
      if (foundWords.includes(p.word)) {
        p.cells.forEach((c) => s.add(keyOf(c.r, c.c)));
      }
    });
    return s;
  }, [placed, foundWords]);

  const activeHintWord = useMemo(() => {
    if (!hintTargetWord || foundWords.includes(hintTargetWord)) return null;
    return placed.find((p) => p.word === hintTargetWord) ?? null;
  }, [hintTargetWord, foundWords, placed]);

  const handleCellClick = useCallback(
    (r: number, c: number) => {
      if (!startCell) {
        playFlip();
        setStartCell({ r, c });
        setFeedback('Şimdi kelimenin son harfine dokun.');
        return;
      }

      if (startCell.r === r && startCell.c === c) {
        setStartCell(null);
        setFeedback('Seçim iptal edildi.');
        return;
      }

      const line = getLineCells(startCell, { r, c });
      if (!line) {
        playWrong();
        setStartCell(null);
        setFeedback('Sadece yatay, dikey veya çapraz seçim yapabilirsin.');
        return;
      }

      const forward = line.map((pt) => grid[pt.r][pt.c]).join('');
      const reverse = forward.split('').reverse().join('');
      const match = placed.find(
        (p) => !foundWords.includes(p.word) && (p.word === forward || p.word === reverse)
      );

      if (match) {
        playCorrect();
        speakEnglish(match.word);
        const nextFound = [...foundWords, match.word];
        setFoundWords(nextFound);
        setStartCell(null);
        if (hintTargetWord === match.word) {
          setHintTier(0);
          setHintTargetWord(null);
        }
        if (nextFound.length === placed.length) {
          playWin();
          setFeedback('Harika! Tüm gizli kelimeleri buldun.');
        } else {
          setFeedback(`Bulundu: ${match.word} (${match.tr})`);
        }
      } else {
        playWrong();
        setStartCell(null);
        setFeedback('Bu dizilim listede yok. Yeniden dene.');
      }
    },
    [startCell, grid, placed, foundWords, hintTargetWord]
  );

  const handleHint = () => {
    const remaining = placed.filter((p) => !foundWords.includes(p.word));
    if (remaining.length === 0) return;

    const current =
      hintTargetWord && remaining.some((p) => p.word === hintTargetWord)
        ? remaining.find((p) => p.word === hintTargetWord)!
        : remaining[0];

    const nextTier = current.word === hintTargetWord ? Math.min(4, hintTier + 1) : 1;
    setHintTargetWord(current.word);
    setHintTier(nextTier);
    playFlip();

    if (nextTier === 1) {
      setFeedback(`İpucu 1/4: "${current.word[0]}" ile başlayan bir kelime ara.`);
    } else if (nextTier === 2) {
      setFeedback(`İpucu 2/4: "${current.word}" kelimesinin yönü: ${current.directionLabel}.`);
    } else if (nextTier === 3) {
      setFeedback(`İpucu 3/4: İşaretli satır veya sütun bandına odaklan.`);
    } else {
      setFeedback(`İpucu 4/4: "${current.word}" kelimesinin başlangıç harfi sarı vurgulandı.`);
    }
  };

  const allCompleted = placed.length > 0 && foundWords.length === placed.length;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#065666]">{topicLabel}</p>
          <h3 className="text-2xl font-extrabold text-[#062B33] mt-0.5">Kelime Avı</h3>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="bg-[#F1F6F8] rounded-xl px-4 py-2 text-sm font-extrabold text-[#065666] tabular-nums">
            {foundWords.length} / {placed.length}
          </div>
          <button
            type="button"
            onClick={handleHint}
            disabled={allCompleted}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 disabled:opacity-50 text-amber-900 text-sm font-bold whitespace-nowrap shrink-0"
          >
            <Lightbulb className="w-4 h-4" />
            İpucu {hintTier > 0 ? `(${hintTier}/4)` : ''}
          </button>
          <button
            type="button"
            onClick={() => setSeed((s) => s + 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#065666] hover:bg-[#064E5B] text-white text-sm font-bold whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            Yeni Bulmaca
          </button>
        </div>
      </div>

      <p className={`mt-4 text-sm font-semibold ${allCompleted ? 'text-emerald-700' : 'text-[#065666]'}`}>
        {feedback}
      </p>

      <div className="grid xl:grid-cols-12 gap-7 mt-5 items-start">
        <div className="xl:col-span-8 overflow-x-auto pb-2">
          <div
            className="inline-grid gap-1.5 p-3 rounded-2xl bg-[#F1F6F8] border border-slate-200"
            style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(44px, 44px))` }}
          >
            {grid.map((row, r) =>
              row.map((letter, c) => {
                const k = keyOf(r, c);
                const isStart = startCell?.r === r && startCell?.c === c;
                const isFound = foundCellSet.has(k);
                const firstCell = activeHintWord?.cells[0];
                const isHintFirst = hintTier >= 4 && firstCell?.r === r && firstCell?.c === c;
                const isHintBand =
                  hintTier >= 3 &&
                  firstCell &&
                  ((activeHintWord?.directionLabel.startsWith('Yatay') && r === firstCell.r) ||
                    (activeHintWord?.directionLabel.startsWith('Dikey') && c === firstCell.c) ||
                    (activeHintWord?.directionLabel.startsWith('Çapraz') &&
                      r - firstCell.r === c - firstCell.c));

                let cls = 'bg-white border-slate-200 text-[#062B33] hover:border-[#065666]';
                if (isFound) {
                  cls = 'bg-emerald-600 border-emerald-600 text-white';
                } else if (isStart) {
                  cls = 'bg-[#065666] border-[#062B33] text-white scale-105 shadow-md';
                } else if (isHintFirst) {
                  cls = 'bg-[#F59E0B] border-[#D97706] text-[#062B33] shadow-sm';
                } else if (isHintBand) {
                  cls = 'bg-amber-100 border-amber-300 text-[#062B33]';
                }

                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => handleCellClick(r, c)}
                    className={`w-11 h-11 rounded-xl border text-base font-extrabold transition-all select-none ${cls}`}
                    aria-label={`Satır ${r + 1} Sütun ${c + 1} Harf ${letter}`}
                  >
                    {letter}
                  </button>
                );
              })
            )}
          </div>
        </div>

        <div className="xl:col-span-4 space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Aranacak Kelimeler
          </div>
          {placed.map((p) => {
            const isFound = foundWords.includes(p.word);
            const isHinted = activeHintWord?.word === p.word && !isFound;
            return (
              <div
                key={p.word}
                className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border transition-colors ${
                  isFound
                    ? 'bg-emerald-50 border-emerald-200'
                    : isHinted
                    ? 'bg-amber-50 border-amber-300'
                    : 'bg-[#F6F8F9] border-slate-200'
                }`}
              >
                <div className="min-w-0">
                  <div
                    className={`font-extrabold text-sm ${
                      isFound ? 'line-through text-emerald-800' : 'text-[#062B33]'
                    }`}
                  >
                    {p.word}
                  </div>
                  <div className="text-xs text-slate-600 truncate">{p.tr}</div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {isFound && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                  <button
                    type="button"
                    onClick={() => speakEnglish(p.word)}
                    className="p-2 rounded-lg bg-white border border-slate-200 text-[#065666] hover:bg-slate-50"
                    aria-label={`${p.word} kelimesini dinle`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
