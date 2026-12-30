import { useMemo, useState } from 'react';
import { RotateCcw, Trophy, Volume2, X as XIcon, Circle } from 'lucide-react';
import { speakEnglish } from '../../lib/audio';
import { playCorrect, playFlip, playWin, playWrong } from '../../lib/soundFx';

export interface XoxVocabItem {
  en: string;
  tr: string;
  example?: string;
}

interface XoxWordGameProps {
  items: XoxVocabItem[];
  topicLabel: string;
}

type Player = 'X' | 'O';
type CellValue = Player | null;

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner(board: CellValue[]): { winner: Player | null; line: number[] } {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  return { winner: null, line: [] };
}

function buildQuestion(items: XoxVocabItem[], seed: number) {
  const safeItems = items.length >= 4 ? items : [
    ...items,
    { en: 'library', tr: 'kütüphane' },
    { en: 'journey', tr: 'yolculuk' },
    { en: 'notebook', tr: 'defter' },
    { en: 'courage', tr: 'cesaret' },
  ];
  const target = safeItems[seed % safeItems.length];
  const distractors = safeItems
    .filter((i) => i.tr.toLowerCase() !== target.tr.toLowerCase())
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map((i) => i.tr);
  const options = [target.tr, ...distractors].sort(() => Math.random() - 0.5);
  return { target, options };
}

export function XoxWordGame({ items, topicLabel }: XoxWordGameProps) {
  const [board, setBoard] = useState<CellValue[]>(Array(9).fill(null));
  const [turn, setTurn] = useState<Player>('X');
  const [scores, setScores] = useState<{ X: number; O: number }>({ X: 0, O: 0 });
  const [pendingCell, setPendingCell] = useState<number | null>(null);
  const [questionSeed, setQuestionSeed] = useState(0);
  const [feedback, setFeedback] = useState<{ text: string; ok: boolean } | null>(null);

  const { winner, line: winningLine } = useMemo(() => checkWinner(board), [board]);
  const isDraw = !winner && board.every((cell) => cell !== null);

  const currentQuestion = useMemo(
    () => buildQuestion(items, questionSeed),
    [items, questionSeed]
  );

  const handleCellClick = (index: number) => {
    if (winner || isDraw || board[index] || pendingCell !== null) return;
    playFlip();
    setFeedback(null);
    setPendingCell(index);
  };

  const handleAnswer = (chosenTr: string) => {
    if (pendingCell === null) return;
    const isCorrect =
      chosenTr.toLowerCase() === currentQuestion.target.tr.toLowerCase();

    if (isCorrect) {
      playCorrect();
      const nextBoard = [...board];
      nextBoard[pendingCell] = turn;
      setBoard(nextBoard);
      const res = checkWinner(nextBoard);
      if (res.winner) {
        playWin();
        setScores((prev) => ({
          ...prev,
          [res.winner as Player]: prev[res.winner as Player] + 1,
        }));
        setFeedback({
          text: `Doğru! Takım ${res.winner} oyunu kazandı.`,
          ok: true,
        });
      } else {
        setFeedback({
          text: `Doğru! "${currentQuestion.target.en}" → ${currentQuestion.target.tr}. Kare ${turn} oldu.`,
          ok: true,
        });
        setTurn((t) => (t === 'X' ? 'O' : 'X'));
      }
    } else {
      playWrong();
      const nextTurn: Player = turn === 'X' ? 'O' : 'X';
      setFeedback({
        text: `Yanlış! Doğru anlam: "${currentQuestion.target.tr}". Sıra ${nextTurn} takımına geçti.`,
        ok: false,
      });
      setTurn(nextTurn);
    }

    setPendingCell(null);
    setQuestionSeed((s) => s + 1);
  };

  const handleRematch = () => {
    setBoard(Array(9).fill(null));
    setPendingCell(null);
    setFeedback(null);
    setTurn(winner === 'X' ? 'O' : 'X');
    setQuestionSeed((s) => s + 1);
  };

  const handleResetScores = () => {
    setScores({ X: 0, O: 0 });
    setBoard(Array(9).fill(null));
    setPendingCell(null);
    setFeedback(null);
    setTurn('X');
    setQuestionSeed(0);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
            2 Kişilik Düello · {topicLabel}
          </div>
          <h3 className="text-2xl font-extrabold text-[#062B33] mt-0.5">
            XOX Sözcük Düellosu
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <div
            className={`px-4 py-2 rounded-xl border text-sm font-extrabold tabular-nums ${
              turn === 'X' && !winner && !isDraw
                ? 'bg-[#065666] text-white border-[#065666]'
                : 'bg-[#F1F6F8] text-[#062B33] border-slate-200'
            }`}
          >
            Takım X: {scores.X}
          </div>
          <div
            className={`px-4 py-2 rounded-xl border text-sm font-extrabold tabular-nums ${
              turn === 'O' && !winner && !isDraw
                ? 'bg-[#F59E0B] text-[#062B33] border-[#F59E0B]'
                : 'bg-[#F1F6F8] text-[#062B33] border-slate-200'
            }`}
          >
            Takım O: {scores.O}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="grid grid-cols-3 gap-3 w-full max-w-sm">
            {board.map((cell, idx) => {
              const isWinCell = winningLine.includes(idx);
              const isSelected = pendingCell === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleCellClick(idx)}
                  disabled={Boolean(cell || winner || isDraw)}
                  className={`aspect-square rounded-2xl border-2 flex items-center justify-center transition-all ${
                    isWinCell
                      ? 'bg-emerald-50 border-emerald-500 scale-[1.03]'
                      : isSelected
                      ? 'bg-amber-50 border-[#F59E0B]'
                      : cell
                      ? 'bg-[#F6F8F9] border-slate-200'
                      : 'bg-[#F1F6F8] border-slate-200 hover:border-[#065666] hover:bg-teal-50/40 cursor-pointer'
                  }`}
                  aria-label={`Kare ${idx + 1}`}
                >
                  {cell === 'X' && (
                    <XIcon className="w-12 h-12 sm:w-14 sm:h-14 text-[#065666] stroke-[3]" />
                  )}
                  {cell === 'O' && (
                    <Circle className="w-11 h-11 sm:w-12 sm:h-12 text-[#D97706] stroke-[3]" />
                  )}
                  {!cell && isSelected && (
                    <span className="text-sm font-extrabold text-[#D97706]">?</span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-2 justify-center">
            <button
              type="button"
              onClick={handleRematch}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#065666] text-white text-xs font-bold hover:bg-[#064E5B] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Yeni Tur
            </button>
            <button
              type="button"
              onClick={handleResetScores}
              className="px-4 py-2.5 rounded-xl bg-[#F1F6F8] text-slate-700 text-xs font-bold hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Skorları Sıfırla
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          {winner || isDraw ? (
            <div className="rounded-2xl bg-[#062B33] text-white p-6 text-center">
              <Trophy className="w-10 h-10 text-[#FBBF24] mx-auto mb-3" />
              <h4 className="text-2xl font-extrabold">
                {winner ? `Takım ${winner} Kazandı!` : 'Berabere!'}
              </h4>
              <p className="text-sm text-teal-100 mt-2">
                Hemen yeni tur başlatıp rövanşı alabilirsiniz.
              </p>
              <button
                type="button"
                onClick={handleRematch}
                className="mt-5 px-5 py-2.5 rounded-xl bg-[#F59E0B] text-[#062B33] font-extrabold text-sm hover:bg-[#FBBF24] transition-colors cursor-pointer"
              >
                Rövanş Başlat
              </button>
            </div>
          ) : pendingCell !== null ? (
            <div className="rounded-2xl bg-[#F6F8F9] border-2 border-[#F59E0B] p-6">
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#065666]">
                  Sıra: Takım {turn} · Kare {pendingCell + 1}
                </span>
                <button
                  type="button"
                  onClick={() => speakEnglish(currentQuestion.target.en, 0.9)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[#065666] text-xs font-bold hover:bg-[#065666] hover:text-white transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Dinle
                </button>
              </div>
              <p className="text-xs text-slate-500 mb-1">
                Bu kelimenin Türkçe anlamı nedir?
              </p>
              <div className="text-3xl font-extrabold text-[#062B33] mb-4">
                {currentQuestion.target.en}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentQuestion.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleAnswer(opt)}
                    className="px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm font-bold text-[#062B33] hover:border-[#065666] hover:bg-teal-50/40 transition-colors cursor-pointer text-left"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#F1F6F8] border border-teal-900/10 p-6">
              <div className="text-xs font-bold uppercase tracking-wider text-[#D97706] mb-1">
                Nasıl Oynanır?
              </div>
              <h4 className="text-lg font-extrabold text-[#062B33] mb-2">
                Sıra: Takım {turn}
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                Soldaki 3×3 tabloda boş bir kareye dokun. Çıkan İngilizce
                kelimeyi doğru bilirsen kare senin takımının olur; yanlış
                bilirsen sıra rakip takıma geçer. Yatay, dikey veya çapraz 3
                işareti ilk tamamlayan kazanır!
              </p>
            </div>
          )}

          {feedback && (
            <div
              className={`rounded-xl px-4 py-3 text-sm font-semibold border ${
                feedback.ok
                  ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                  : 'bg-amber-50 text-amber-950 border-amber-200'
              }`}
            >
              {feedback.text}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
