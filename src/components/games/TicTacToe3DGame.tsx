import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bot,
  Check,
  Crown,
  Flame,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  RotateCcw,
  Shuffle,
  Trophy,
  User,
  Users,
  X,
} from 'lucide-react';
import { playCorrect, playFlip, playWin, playWrong } from '../../lib/soundFx';

type BoardSize = 3 | 5;
type PlayMode = 'computer' | 'friend' | 'tournament';
type Mark = 'X' | 'O';
type CellValue = Mark | null;

interface PlayerEntry {
  id: number;
  name: string;
  wins: number;
  nameSet: boolean;
}

interface WinResult {
  winner: Mark;
  line: number[];
}

interface LeaderboardRow {
  key: string;
  name: string;
  wins: number;
}

const WIN_LINES_CACHE: Record<BoardSize, number[][]> = {
  3: buildWinningLines(3),
  5: buildWinningLines(5),
};

const LINES_BY_CELL_CACHE: Record<BoardSize, number[][]> = {
  3: buildLinesByCell(3, WIN_LINES_CACHE[3]),
  5: buildLinesByCell(5, WIN_LINES_CACHE[5]),
};

function cellIndex(size: BoardSize, r: number, c: number): number {
  return r * size + c;
}

function buildWinningLines(size: BoardSize): number[][] {
  const lines: number[][] = [];

  // Rows
  for (let r = 0; r < size; r++) {
    const row: number[] = [];
    for (let c = 0; c < size; c++) row.push(cellIndex(size, r, c));
    lines.push(row);
  }

  // Columns
  for (let c = 0; c < size; c++) {
    const col: number[] = [];
    for (let r = 0; r < size; r++) col.push(cellIndex(size, r, c));
    lines.push(col);
  }

  // Main diagonal
  const diag1: number[] = [];
  for (let i = 0; i < size; i++) diag1.push(cellIndex(size, i, i));
  lines.push(diag1);

  // Anti-diagonal
  const diag2: number[] = [];
  for (let i = 0; i < size; i++) diag2.push(cellIndex(size, i, size - 1 - i));
  lines.push(diag2);

  return lines;
}

function buildLinesByCell(size: BoardSize, lines: number[][]): number[][] {
  const total = size * size;
  const map: number[][] = Array.from({ length: total }, () => []);
  lines.forEach((line, lineIdx) => {
    line.forEach((idx) => {
      map[idx].push(lineIdx);
    });
  });
  return map;
}

function checkWinner(board: CellValue[], size: BoardSize): WinResult | null {
  const lines = WIN_LINES_CACHE[size];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const first = board[line[0]];
    if (!first) continue;
    let allMatch = true;
    for (let j = 1; j < line.length; j++) {
      if (board[line[j]] !== first) {
        allMatch = false;
        break;
      }
    }
    if (allMatch) {
      return { winner: first, line };
    }
  }
  return null;
}

function chooseComputerMove(board: CellValue[], size: BoardSize, aiMark: Mark): number {
  const humanMark: Mark = aiMark === 'O' ? 'X' : 'O';
  const lines = WIN_LINES_CACHE[size];
  const linesByCell = LINES_BY_CELL_CACHE[size];
  const total = board.length;

  // 1. Immediate win
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let aiCount = 0;
    let emptyIdx = -1;
    let blocked = false;
    for (let j = 0; j < line.length; j++) {
      const val = board[line[j]];
      if (val === aiMark) aiCount++;
      else if (val === humanMark) {
        blocked = true;
        break;
      } else {
        emptyIdx = line[j];
      }
    }
    if (!blocked && aiCount === size - 1 && emptyIdx !== -1) {
      return emptyIdx;
    }
  }

  // 2. Immediate block
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let humanCount = 0;
    let emptyIdx = -1;
    let blocked = false;
    for (let j = 0; j < line.length; j++) {
      const val = board[line[j]];
      if (val === humanMark) humanCount++;
      else if (val === aiMark) {
        blocked = true;
        break;
      } else {
        emptyIdx = line[j];
      }
    }
    if (!blocked && humanCount === size - 1 && emptyIdx !== -1) {
      return emptyIdx;
    }
  }

  // 3. Heuristic scoring across open lines + center proximity
  const mid = (size - 1) / 2;
  let bestIdx = -1;
  let bestScore = -Infinity;

  for (let idx = 0; idx < total; idx++) {
    if (board[idx] !== null) continue;
    let score = 0;
    const cellLines = linesByCell[idx];

    for (let k = 0; k < cellLines.length; k++) {
      const line = lines[cellLines[k]];
      let aiCount = 0;
      let humanCount = 0;
      for (let j = 0; j < line.length; j++) {
        const val = board[line[j]];
        if (val === aiMark) aiCount++;
        else if (val === humanMark) humanCount++;
      }
      if (aiCount > 0 && humanCount > 0) continue;
      if (aiCount > 0) {
        score += Math.pow(6, aiCount) * 1.15;
      } else if (humanCount > 0) {
        score += Math.pow(6, humanCount);
      } else {
        score += 1;
      }
    }

    const r = Math.floor(idx / size);
    const c = idx % size;
    const distFromCenter = Math.abs(r - mid) + Math.abs(c - mid);
    score += (size - distFromCenter) * 1.2;
    score += Math.random() * 0.9;

    if (score > bestScore) {
      bestScore = score;
      bestIdx = idx;
    }
  }

  return bestIdx;
}

function createPlayers(count: number): PlayerEntry[] {
  return Array.from({ length: count }, (_, idx) => ({
    id: idx + 1,
    name: `Player ${idx + 1}`,
    wins: 0,
    nameSet: false,
  }));
}

function pickRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickInitialPair(count: number): [number, number] {
  const first = 1 + Math.floor(Math.random() * count);
  const others: number[] = [];
  for (let i = 1; i <= count; i++) {
    if (i !== first) others.push(i);
  }
  const second = pickRandomItem(others);
  return [first, second];
}

function pickChallenger(
  players: PlayerEntry[],
  stayId: number,
  eliminatedId: number
): number {
  const candidates = players
    .map((p) => p.id)
    .filter((id) => id !== stayId && id !== eliminatedId);
  if (candidates.length > 0) {
    return pickRandomItem(candidates);
  }
  return eliminatedId;
}

function pickTwoNewPlayers(
  players: PlayerEntry[],
  prevX: number,
  prevO: number
): [number, number] {
  const ids = players.map((p) => p.id);
  const fresh = ids.filter((id) => id !== prevX && id !== prevO);

  if (fresh.length >= 2) {
    const first = pickRandomItem(fresh);
    const second = pickRandomItem(fresh.filter((id) => id !== first));
    return [first, second];
  }

  if (fresh.length === 1) {
    const waiting = fresh[0];
    const fromPrev = pickRandomItem([prevX, prevO]);
    return Math.random() < 0.5 ? [waiting, fromPrev] : [fromPrev, waiting];
  }

  return [prevO, prevX];
}

const PRESET_PLAYER_COUNTS = [4, 6, 8, 12, 20];

function OMarkIcon({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-block rounded-full border-[4px] border-current ${className}`}
      aria-hidden="true"
    />
  );
}

export function TicTacToe3DGame() {
  const [boardSize, setBoardSize] = useState<BoardSize>(3);
  const [playMode, setPlayMode] = useState<PlayMode>('computer');
  const [playerCount, setPlayerCount] = useState<number>(6);
  const [playerCountDraft, setPlayerCountDraft] = useState<string>('6');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Tournament pool & active match IDs
  const [players, setPlayers] = useState<PlayerEntry[]>(() => createPlayers(6));
  const [activePair, setActivePair] = useState<[number, number]>(() => pickInitialPair(6));
  const [championId, setChampionId] = useState<number | null>(null);
  const [championStreak, setChampionStreak] = useState<number>(0);

  // Standard mode names, nameSet flags & win counts
  const [standardNames, setStandardNames] = useState({
    player1: 'Player 1',
    player2: 'Player 2',
  });
  const [standardNameSet, setStandardNameSet] = useState({
    player1: false,
    player2: false,
  });
  const [standardWins, setStandardWins] = useState<Record<string, number>>({});

  // Game board state (single flat layer)
  const [board, setBoard] = useState<CellValue[]>(() => Array(9).fill(null));
  const [turn, setTurn] = useState<Mark>('X');
  const [lastMove, setLastMove] = useState<number | null>(null);
  const [winResult, setWinResult] = useState<WinResult | null>(null);
  const [isDraw, setIsDraw] = useState<boolean>(false);
  const [winnerNameInput, setWinnerNameInput] = useState<string>('');
  const [needsNamePrompt, setNeedsNamePrompt] = useState<boolean>(false);
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);
  const [lastRoundNote, setLastRoundNote] = useState<string | null>(null);

  const [roundWinnerMeta, setRoundWinnerMeta] = useState<{
    mark: Mark;
    playerId?: number;
    standardKey?: 'player1' | 'player2' | 'computer';
  } | null>(null);

  const aiTimerRef = useRef<number | null>(null);
  const autoNextTimerRef = useRef<number | null>(null);
  const handleNextMatchRef = useRef<() => void>(() => {});
  const stageRef = useRef<HTMLDivElement | null>(null);

  const clearAiTimer = () => {
    if (aiTimerRef.current !== null) {
      window.clearTimeout(aiTimerRef.current);
      aiTimerRef.current = null;
    }
    setIsAiThinking(false);
  };

  const clearAutoNextTimer = () => {
    if (autoNextTimerRef.current !== null) {
      window.clearTimeout(autoNextTimerRef.current);
      autoNextTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearAiTimer();
      clearAutoNextTimer();
    };
  }, []);

  // Keep fullscreen state synced with browser fullscreen & Escape key
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen && !document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen]);

  const toggleFullscreen = async () => {
    const next = !isFullscreen;
    setIsFullscreen(next);
    if (next) {
      try {
        await stageRef.current?.requestFullscreen?.();
      } catch {
        // Fallback to CSS fixed fullscreen overlay inside restricted iframes
      }
    } else if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // ignore
      }
    }
  };

  const resetBoardOnly = (nextSize: BoardSize = boardSize) => {
    clearAiTimer();
    clearAutoNextTimer();
    setBoard(Array(nextSize * nextSize).fill(null));
    setTurn('X');
    setLastMove(null);
    setWinResult(null);
    setIsDraw(false);
    setWinnerNameInput('');
    setNeedsNamePrompt(false);
    setRoundWinnerMeta(null);
  };

  const handleSizeChange = (nextSize: BoardSize) => {
    if (nextSize === boardSize) return;
    setBoardSize(nextSize);
    resetBoardOnly(nextSize);
    setLastRoundNote(null);
  };

  const handleModeChange = (nextMode: PlayMode) => {
    if (nextMode === playMode) return;
    setPlayMode(nextMode);
    resetBoardOnly();
    setLastRoundNote(null);
    if (nextMode === 'tournament') {
      const fresh = createPlayers(playerCount);
      setPlayers(fresh);
      setActivePair(pickInitialPair(playerCount));
      setChampionId(null);
      setChampionStreak(0);
    }
  };

  const startTournamentWithCount = (nextCount: number) => {
    const clamped = Math.max(2, Math.min(50, Math.round(nextCount)));
    setPlayerCount(clamped);
    setPlayerCountDraft(String(clamped));
    const fresh = createPlayers(clamped);
    setPlayers(fresh);
    setActivePair(pickInitialPair(clamped));
    setChampionId(null);
    setChampionStreak(0);
    setLastRoundNote(`New match started with ${clamped} players.`);
    resetBoardOnly();
  };

  const resetAllScores = () => {
    if (playMode === 'tournament') {
      startTournamentWithCount(playerCount);
    } else {
      setStandardWins({});
      setStandardNames({ player1: 'Player 1', player2: 'Player 2' });
      setStandardNameSet({ player1: false, player2: false });
      setLastRoundNote(null);
      resetBoardOnly();
    }
  };

  const getPlayerById = (id: number): PlayerEntry | undefined =>
    players.find((p) => p.id === id);

  const playerXName =
    playMode === 'tournament'
      ? getPlayerById(activePair[0])?.name ?? `Player ${activePair[0]}`
      : standardNames.player1;

  const playerOName =
    playMode === 'tournament'
      ? getPlayerById(activePair[1])?.name ?? `Player ${activePair[1]}`
      : playMode === 'computer'
      ? 'Computer'
      : standardNames.player2;

  const recordWin = (winnerMark: Mark) => {
    if (playMode === 'tournament') {
      const winnerId = winnerMark === 'X' ? activePair[0] : activePair[1];
      const existingPlayer = getPlayerById(winnerId);
      const alreadyNamed = Boolean(existingPlayer?.nameSet);

      setPlayers((prev) =>
        prev.map((p) => (p.id === winnerId ? { ...p, wins: p.wins + 1 } : p))
      );
      setChampionId((prevChamp) => {
        if (prevChamp === winnerId) {
          setChampionStreak((s) => s + 1);
        } else {
          setChampionStreak(1);
        }
        return winnerId;
      });
      setNeedsNamePrompt(!alreadyNamed);
      setWinnerNameInput(alreadyNamed ? '' : existingPlayer?.name ?? '');
      setRoundWinnerMeta({ mark: winnerMark, playerId: winnerId });
      return;
    }

    if (playMode === 'computer') {
      if (winnerMark === 'X') {
        const alreadyNamed = standardNameSet.player1;
        setStandardWins((prev) => ({ ...prev, player1: (prev.player1 ?? 0) + 1 }));
        setNeedsNamePrompt(!alreadyNamed);
        setWinnerNameInput(alreadyNamed ? '' : standardNames.player1);
        setRoundWinnerMeta({ mark: 'X', standardKey: 'player1' });
      } else {
        setStandardWins((prev) => ({ ...prev, computer: (prev.computer ?? 0) + 1 }));
        setNeedsNamePrompt(false);
        setWinnerNameInput('');
        setRoundWinnerMeta({ mark: 'O', standardKey: 'computer' });
      }
      return;
    }

    const key = winnerMark === 'X' ? 'player1' : 'player2';
    const alreadyNamed = standardNameSet[key];
    setStandardWins((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));
    setNeedsNamePrompt(!alreadyNamed);
    setWinnerNameInput(alreadyNamed ? '' : standardNames[key]);
    setRoundWinnerMeta({ mark: winnerMark, standardKey: key });
  };

  const applyMove = (idx: number, mark: Mark, currentBoard: CellValue[]) => {
    const nextBoard = currentBoard.slice();
    nextBoard[idx] = mark;
    setBoard(nextBoard);
    setLastMove(idx);

    const result = checkWinner(nextBoard, boardSize);
    if (result) {
      setWinResult(result);
      recordWin(result.winner);
      playWin();
      return;
    }

    if (nextBoard.every((cell) => cell !== null)) {
      setIsDraw(true);
      if (playMode === 'tournament') {
        setChampionId(null);
        setChampionStreak(0);
      }
      playWrong();
      return;
    }

    setTurn(mark === 'X' ? 'O' : 'X');
  };

  const handleCellClick = (idx: number) => {
    if (winResult || isDraw || isAiThinking) return;
    if (board[idx] !== null) return;
    if (playMode === 'computer' && turn === 'O') return;

    playFlip();
    applyMove(idx, turn, board);
  };

  useEffect(() => {
    if (playMode !== 'computer' || turn !== 'O' || winResult || isDraw) return;
    setIsAiThinking(true);
    const snapshot = board;
    aiTimerRef.current = window.setTimeout(() => {
      const moveIdx = chooseComputerMove(snapshot, boardSize, 'O');
      setIsAiThinking(false);
      if (moveIdx !== -1) {
        playCorrect();
        applyMove(moveIdx, 'O', snapshot);
      }
    }, 320);

    return () => {
      if (aiTimerRef.current !== null) {
        window.clearTimeout(aiTimerRef.current);
        aiTimerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playMode, turn, winResult, isDraw, boardSize]);

  const handleSaveWinnerName = () => {
    const trimmed = winnerNameInput.trim().slice(0, 28);
    if (!trimmed || !roundWinnerMeta) return;

    if (playMode === 'tournament' && roundWinnerMeta.playerId !== undefined) {
      const targetId = roundWinnerMeta.playerId;
      setPlayers((prev) =>
        prev.map((p) =>
          p.id === targetId ? { ...p, name: trimmed, nameSet: true } : p
        )
      );
      setNeedsNamePrompt(false);
      setWinnerNameInput('');
      return;
    }

    if (roundWinnerMeta.standardKey === 'player1') {
      setStandardNames((prev) => ({ ...prev, player1: trimmed }));
      setStandardNameSet((prev) => ({ ...prev, player1: true }));
      setNeedsNamePrompt(false);
      setWinnerNameInput('');
    } else if (roundWinnerMeta.standardKey === 'player2') {
      setStandardNames((prev) => ({ ...prev, player2: trimmed }));
      setStandardNameSet((prev) => ({ ...prev, player2: true }));
      setNeedsNamePrompt(false);
      setWinnerNameInput('');
    }
  };

  const handleNextMatch = () => {
    if (playMode === 'tournament') {
      if (winResult) {
        const winnerId = winResult.winner === 'X' ? activePair[0] : activePair[1];
        const loserId = winResult.winner === 'X' ? activePair[1] : activePair[0];
        const challengerId = pickChallenger(players, winnerId, loserId);
        const winnerName = getPlayerById(winnerId)?.name ?? `Player ${winnerId}`;
        const challengerName =
          getPlayerById(challengerId)?.name ?? `Player ${challengerId}`;
        setActivePair([winnerId, challengerId]);
        setLastRoundNote(`${winnerName} stays! Challenger: ${challengerName}`);
      } else if (isDraw) {
        const [nextX, nextO] = pickTwoNewPlayers(players, activePair[0], activePair[1]);
        const nextXName = getPlayerById(nextX)?.name ?? `Player ${nextX}`;
        const nextOName = getPlayerById(nextO)?.name ?? `Player ${nextO}`;
        setActivePair([nextX, nextO]);
        setChampionId(null);
        setChampionStreak(0);
        setLastRoundNote(`Draw! New random pair: ${nextXName} vs ${nextOName}`);
      }
    }
    resetBoardOnly();
  };

  handleNextMatchRef.current = handleNextMatch;

  // Automatically advance to the next match after a short delay
  // (pauses if a first-time winner still needs to enter their name)
  useEffect(() => {
    const shouldAutoAdvance = (Boolean(winResult) && !needsNamePrompt) || isDraw;
    if (!shouldAutoAdvance) return;

    const delayMs = isDraw ? 1400 : 1500;
    autoNextTimerRef.current = window.setTimeout(() => {
      handleNextMatchRef.current();
    }, delayMs);

    return () => clearAutoNextTimer();
  }, [winResult, isDraw, needsNamePrompt]);

  const winningCellSet = useMemo(
    () => new Set(winResult ? winResult.line : []),
    [winResult]
  );

  // Only players who have won at least once appear in the leaderboard
  const leaderboardRows = useMemo<LeaderboardRow[]>(() => {
    if (playMode === 'tournament') {
      return players
        .filter((p) => p.wins > 0)
        .map((p) => ({ key: `p-${p.id}`, name: p.name, wins: p.wins }))
        .sort((a, b) => b.wins - a.wins || a.name.localeCompare(b.name));
    }

    const rows: LeaderboardRow[] = [];
    if ((standardWins.player1 ?? 0) > 0) {
      rows.push({
        key: 'player1',
        name: standardNames.player1,
        wins: standardWins.player1,
      });
    }
    if (playMode === 'computer' && (standardWins.computer ?? 0) > 0) {
      rows.push({
        key: 'computer',
        name: 'Computer',
        wins: standardWins.computer,
      });
    }
    if (playMode === 'friend' && (standardWins.player2 ?? 0) > 0) {
      rows.push({
        key: 'player2',
        name: standardNames.player2,
        wins: standardWins.player2,
      });
    }
    return rows.sort((a, b) => b.wins - a.wins || a.name.localeCompare(b.name));
  }, [playMode, players, standardNames, standardWins]);

  const rows = useMemo(
    () => Array.from({ length: boardSize }, (_, r) => r),
    [boardSize]
  );
  const cols = useMemo(
    () => Array.from({ length: boardSize }, (_, c) => c),
    [boardSize]
  );

  const winnerDisplayName = winResult
    ? winResult.winner === 'X'
      ? playerXName
      : playerOName
    : null;

  const filledCount = board.reduce((acc, c) => (c ? acc + 1 : acc), 0);
  const totalCells = boardSize * boardSize;

  return (
    <div
      ref={stageRef}
      className={
        isFullscreen
          ? 'fixed inset-0 z-[55] bg-[#F4F7F9] overflow-y-auto px-4 sm:px-8 py-5 flex flex-col'
          : 'relative pb-12'
      }
    >
      <div
        className={`w-full space-y-3.5 ${
          isFullscreen ? 'max-w-5xl mx-auto my-auto' : ''
        }`}
      >
        {/* Compact Header & Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-3">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                Tic Tac Toe
              </h2>
              <p className="text-xs text-slate-600 tabular-nums">
                {boardSize}×{boardSize} · {boardSize} in a row to win
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5">
              {([3, 5] as BoardSize[]).map((sz) => {
                const active = boardSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => handleSizeChange(sz)}
                    className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer tabular-nums ${
                      active
                        ? 'bg-[#065666] text-white shadow-xs'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {sz}×{sz}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-white p-0.5 gap-0.5">
              <button
                type="button"
                onClick={() => handleModeChange('computer')}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  playMode === 'computer'
                    ? 'bg-[#065666] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Bot className="w-3.5 h-3.5" />
                vs Computer
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('friend')}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  playMode === 'friend'
                    ? 'bg-[#065666] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                vs Friend
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('tournament')}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  playMode === 'tournament'
                    ? 'bg-[#065666] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                Players
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => resetBoardOnly()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear Board
            </button>
            <button
              type="button"
              onClick={resetAllScores}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Reset All
            </button>
          </div>
        </div>

        {/* Tournament Competitor Count Controls */}
        {playMode === 'tournament' && (
          <div className="rounded-xl border border-slate-200 bg-[#F4F8F9] px-3 py-2 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#065666]">
                Players
              </span>
              <div className="inline-flex items-center rounded-lg border border-slate-300 bg-white overflow-hidden">
                <button
                  type="button"
                  aria-label="Decrease players"
                  onClick={() => startTournamentWithCount(playerCount - 1)}
                  disabled={playerCount <= 2}
                  className="px-2 py-1 text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input
                  type="number"
                  min={2}
                  max={50}
                  value={playerCountDraft}
                  onChange={(e) => setPlayerCountDraft(e.target.value)}
                  onBlur={() => {
                    const val = Number(playerCountDraft);
                    startTournamentWithCount(Number.isFinite(val) && val > 0 ? val : playerCount);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      const val = Number(playerCountDraft);
                      startTournamentWithCount(Number.isFinite(val) && val > 0 ? val : playerCount);
                    }
                  }}
                  aria-label="Number of players"
                  className="w-11 text-center text-xs font-bold text-slate-900 tabular-nums focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Increase players"
                  onClick={() => startTournamentWithCount(playerCount + 1)}
                  disabled={playerCount >= 50}
                  className="px-2 py-1 text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-1 flex-wrap">
                {PRESET_PLAYER_COUNTS.map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => startTournamentWithCount(count)}
                    className={`px-2 py-1 rounded-md text-[11px] font-bold tabular-nums cursor-pointer transition-colors ${
                      playerCount === count
                        ? 'bg-[#065666] text-white'
                        : 'bg-white border border-slate-200 text-slate-700 hover:border-[#065666]'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => startTournamentWithCount(playerCount)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#065666] text-white text-xs font-bold hover:bg-[#04414D] cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              New Draw
            </button>
          </div>
        )}

        {/* Main Row: Board + Match Status (Left/Center) | Leaderboard (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-8 space-y-3">
            {/* Compact Active Match Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div
                className={`rounded-xl border-2 px-3 py-2 flex items-center justify-between gap-2 transition-all ${
                  !winResult && !isDraw && turn === 'X'
                    ? 'border-[#065666] bg-[#E6F2F4] shadow-xs'
                    : winResult?.winner === 'X'
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#065666] text-white flex items-center justify-center shrink-0">
                    <X className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-slate-900 truncate flex items-center gap-1">
                      {playerXName}
                      {playMode === 'tournament' && championId === activePair[0] && (
                        <Crown className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      )}
                    </p>
                    <p className="text-[11px] text-slate-600 flex items-center gap-1.5">
                      <span>Player X</span>
                      {playMode === 'tournament' &&
                        championId === activePair[0] &&
                        championStreak > 0 && (
                          <span className="inline-flex items-center gap-0.5 text-amber-700 font-semibold">
                            <Flame className="w-3 h-3" />
                            {championStreak}
                          </span>
                        )}
                    </p>
                  </div>
                </div>
                {!winResult && !isDraw && turn === 'X' && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#065666] shrink-0">
                    Turn
                  </span>
                )}
              </div>

              <div
                className={`rounded-xl border-2 px-3 py-2 flex items-center justify-between gap-2 transition-all ${
                  !winResult && !isDraw && turn === 'O'
                    ? 'border-amber-500 bg-amber-50 shadow-xs'
                    : winResult?.winner === 'O'
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0">
                    <OMarkIcon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-slate-900 truncate flex items-center gap-1">
                      {playerOName}
                      {playMode === 'tournament' && championId === activePair[1] && (
                        <Crown className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      )}
                    </p>
                    <p className="text-[11px] text-slate-600 flex items-center gap-1.5">
                      <span>{playMode === 'computer' ? 'AI Opponent' : 'Player O'}</span>
                      {playMode === 'tournament' &&
                        championId === activePair[1] &&
                        championStreak > 0 && (
                          <span className="inline-flex items-center gap-0.5 text-amber-700 font-semibold">
                            <Flame className="w-3 h-3" />
                            {championStreak}
                          </span>
                        )}
                    </p>
                  </div>
                </div>
                {!winResult && !isDraw && turn === 'O' && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 shrink-0">
                    {isAiThinking ? 'Thinking…' : 'Turn'}
                  </span>
                )}
              </div>
            </div>

            {lastRoundNote && !winResult && !isDraw && (
              <div className="flex justify-center">
                <p className="text-[11px] font-medium text-[#065666] bg-[#E6F2F4]/80 rounded-lg px-2.5 py-1 inline-flex items-center gap-1.5">
                  <Shuffle className="w-3 h-3" />
                  {lastRoundNote}
                </p>
              </div>
            )}

            {/* Win / Draw Banner — asks winner's name ONLY ONCE */}
            {winResult && (
              <div className="rounded-xl border-2 border-emerald-400 bg-emerald-50 px-3.5 py-3 flex flex-wrap items-center justify-between gap-2.5">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <Crown className="w-4 h-4 text-amber-500 shrink-0" />
                    <p className="font-display text-base font-bold text-emerald-950">
                      {winnerDisplayName} wins!
                    </p>
                  </div>
                  <p className="text-xs text-emerald-800">
                    {needsNamePrompt
                      ? 'Enter your name once — next match starts after saving.'
                      : 'Starting next match automatically...'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {needsNamePrompt && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSaveWinnerName();
                      }}
                      className="flex items-center gap-1.5"
                    >
                      <input
                        type="text"
                        maxLength={28}
                        value={winnerNameInput}
                        onChange={(e) => setWinnerNameInput(e.target.value)}
                        placeholder="Enter your name"
                        aria-label="Winner name"
                        className="px-2.5 py-1.5 rounded-lg border border-emerald-300 bg-white text-xs sm:text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 w-36 sm:w-44"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs sm:text-sm font-bold hover:bg-emerald-700 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Save
                      </button>
                    </form>
                  )}

                  <button
                    type="button"
                    onClick={handleNextMatch}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#065666] text-white text-xs font-bold hover:bg-[#04414D] cursor-pointer"
                  >
                    {playMode === 'tournament' ? 'Next Match' : 'Play Again'}
                  </button>
                </div>
              </div>
            )}

            {isDraw && (
              <div className="rounded-xl border-2 border-amber-300 bg-amber-50 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
                <div>
                  <p className="font-display text-base font-bold text-amber-950">
                    It’s a draw!
                  </p>
                  <p className="text-xs text-amber-800">
                    {playMode === 'tournament'
                      ? 'Picking 2 new random players automatically...'
                      : 'Starting next match automatically...'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleNextMatch}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#065666] text-white text-xs font-bold hover:bg-[#04414D] cursor-pointer shrink-0"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  {playMode === 'tournament' ? 'Next Match' : 'Play Again'}
                </button>
              </div>
            )}

            {/* Compact Single-Layer Game Board */}
            <div className="flex justify-center pt-1">
              <div
                className={`w-full rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-3 sm:p-4 shadow-xs ${
                  boardSize === 3
                    ? isFullscreen
                      ? 'max-w-[340px]'
                      : 'max-w-[270px] sm:max-w-[290px]'
                    : isFullscreen
                    ? 'max-w-[380px]'
                    : 'max-w-[320px] sm:max-w-[340px]'
                }`}
              >
                <div
                  className={`grid ${
                    boardSize === 3
                      ? 'grid-cols-3 gap-2'
                      : 'grid-cols-5 gap-1.5'
                  }`}
                >
                  {rows.map((r) =>
                    cols.map((c) => {
                      const idx = cellIndex(boardSize, r, c);
                      const val = board[idx];
                      const isWinCell = winningCellSet.has(idx);
                      const isLast = lastMove === idx;
                      const disabled = Boolean(val || winResult || isDraw || isAiThinking);

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleCellClick(idx)}
                          disabled={disabled}
                          aria-label={`Row ${r + 1} Column ${c + 1} ${
                            val ? `marked ${val}` : 'empty'
                          }`}
                          className={`relative aspect-square rounded-lg border-2 flex items-center justify-center transition-all select-none ${
                            isWinCell
                              ? 'bg-emerald-100 border-emerald-500 ring-2 ring-emerald-400/70 scale-[1.03] z-10'
                              : val === 'X'
                              ? 'bg-[#E6F2F4] border-[#065666]/45 text-[#065666]'
                              : val === 'O'
                              ? 'bg-amber-50 border-amber-400/70 text-amber-600'
                              : 'bg-white border-slate-200 hover:border-[#065666] hover:bg-[#F4F8F9] cursor-pointer'
                          } ${disabled && !val ? 'cursor-default' : ''}`}
                        >
                          {val === 'X' && (
                            <X
                              className={
                                boardSize === 3
                                  ? 'w-9 h-9 sm:w-11 sm:h-11 stroke-[3]'
                                  : 'w-5 h-5 sm:w-6 sm:h-6 stroke-[3]'
                              }
                            />
                          )}
                          {val === 'O' && (
                            <OMarkIcon
                              className={
                                boardSize === 3
                                  ? 'w-8 h-8 sm:w-10 sm:h-10'
                                  : 'w-4 h-4 sm:w-5 sm:h-5'
                              }
                            />
                          )}
                          {isLast && !isWinCell && (
                            <span
                              className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-slate-500/70"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT-SIDE LEADERBOARD (always sits alongside the board) */}
          <aside className="lg:col-span-4 lg:mt-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Leaderboard
                </h3>
              </div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                Wins
              </span>
            </div>

            {leaderboardRows.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                Only winners appear here.
              </p>
            ) : (
              <ul className="mt-2 divide-y divide-slate-200/70 max-h-64 overflow-y-auto pr-1">
                {leaderboardRows.map((row, idx) => (
                  <li
                    key={row.key}
                    className="py-2 flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-5 h-5 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums ${
                          idx === 0
                            ? 'bg-amber-100 text-amber-800'
                            : idx === 1
                            ? 'bg-slate-200 text-slate-700'
                            : idx === 2
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-slate-50 text-slate-500 border border-slate-200'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="font-semibold text-slate-900 truncate">
                        {row.name}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-[#065666] tabular-nums shrink-0">
                      {row.wins}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-2.5 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
              <span>
                Moves: {filledCount}/{totalCells}
              </span>
              <span>
                {playMode === 'tournament'
                  ? `${players.length} Players`
                  : playMode === 'computer'
                  ? 'vs Computer'
                  : '2 Players'}
              </span>
            </div>
          </aside>
        </div>
      </div>

      {/* Bottom-Right Fullscreen Icon Button */}
      <button
        type="button"
        onClick={toggleFullscreen}
        aria-label={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
        title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
        className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border shadow-sm transition-colors cursor-pointer ${
          isFullscreen
            ? 'fixed bottom-5 right-5 z-[60] bg-[#065666] text-white border-[#065666] hover:bg-[#04414D]'
            : 'absolute bottom-0 right-0 bg-white text-[#065666] border-slate-200 hover:bg-[#065666] hover:text-white hover:border-[#065666]'
        }`}
      >
        {isFullscreen ? (
          <Minimize2 className="w-5 h-5" />
        ) : (
          <Maximize2 className="w-5 h-5" />
        )}
      </button>
    </div>
  );
}
