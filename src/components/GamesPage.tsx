import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Disc3,
  Gamepad2,
  Grid3X3,
  Hash,
  Heart,
  Layers,
  ListOrdered,
  Maximize2,
  Minimize2,
  RotateCcw,
  Shuffle,
  Sparkles,
  Swords,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
  Zap,
} from 'lucide-react';
import type { GradeLevel, VocabItem } from '../types';
import { GRADE_META, getUnitDisplayLabel, getUnitsByGrade, LEVEL_GROUPS } from '../data/curriculum';
import { WORD_BANK, WORD_DECKS } from '../data/wordBank';
import { speakEnglish } from '../lib/audio';
import { isSfxMuted, playCorrect, playFlip, playWin, playWrong, setSfxMuted } from '../lib/soundFx';
import { WheelGame } from './games/WheelGame';
import { WordSearchGame } from './games/WordSearchGame';
import { SentenceBuilderGame } from './games/SentenceBuilderGame';
import { DuelGame } from './games/DuelGame';
import { OddOneOutGame } from './games/OddOneOutGame';
import { TicTacToe3DGame } from './games/TicTacToe3DGame';

type GameMode =
  | 'memory'
  | 'hangman'
  | 'speed'
  | 'scramble'
  | 'wheel'
  | 'wordsearch'
  | 'sentence'
  | 'duel'
  | 'odd'
  | 'xox';

interface EnrichedWord {
  en: string;
  word: string;
  phonetic: string;
  tr: string;
  exampleEn: string;
  exampleTr: string;
  category: string;
  themeNumber: number;
  themeTitleEn: string;
  clue?: string;
  level?: string;
}

interface MemoryCard {
  uid: string;
  pairKey: string;
  label: string;
  kind: 'en' | 'tr';
}

interface GamesPageProps {
  selectedGrade: GradeLevel;
  onChangeGrade: (grade: GradeLevel) => void;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const BEST_SCORE_STORAGE_KEY = 'izzet_hoca_speed_best_v1';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeLetterTarget(word: string): string {
  return word
    .toUpperCase()
    .replace(/Ü/g, 'U')
    .replace(/İ/g, 'I')
    .replace(/Ğ/g, 'G')
    .replace(/Ş/g, 'S')
    .replace(/Ö/g, 'O')
    .replace(/Ç/g, 'C');
}

export function GamesPage({ selectedGrade, onChangeGrade }: GamesPageProps) {
  const units = useMemo(() => getUnitsByGrade(selectedGrade), [selectedGrade]);
  const [sourceMode, setSourceMode] = useState<'curriculum' | 'bank'>('curriculum');
  const [selectedDeck, setSelectedDeck] = useState<string>('all');
  const [selectedTheme, setSelectedTheme] = useState<'all' | number>('all');
  const [mode, setMode] = useState<GameMode | null>(null);
  const [smartboard, setSmartboard] = useState(false);
  const [muted, setMuted] = useState<boolean>(() => isSfxMuted());

  const arenaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedTheme('all');
  }, [selectedGrade]);

  const activeDeckMeta = useMemo(
    () => WORD_DECKS.find((d) => d.id === selectedDeck) || WORD_DECKS[0],
    [selectedDeck]
  );

  const activeThemeObj = useMemo(
    () =>
      selectedTheme === 'all'
        ? null
        : units.find((u) => (u.themeNumber ?? u.unitNumber) === selectedTheme) || null,
    [units, selectedTheme]
  );

  const wordPool = useMemo<EnrichedWord[]>(() => {
    if (sourceMode === 'bank') {
      const filtered =
        selectedDeck === 'all'
          ? WORD_BANK
          : WORD_BANK.filter((w) => w.category === selectedDeck);
      return filtered.map((w) => ({
        en: w.word,
        word: w.word,
        phonetic: '',
        tr: w.tr,
        exampleEn: w.exampleEn,
        exampleTr: '',
        category: w.category,
        clue: w.clue,
        level: w.level,
        themeNumber: 0,
        themeTitleEn: activeDeckMeta?.shortLabel || 'Özel Paket',
      }));
    }

    const targetUnits =
      selectedTheme === 'all'
        ? units
        : units.filter((u) => (u.themeNumber ?? u.unitNumber) === selectedTheme);
    return targetUnits.flatMap((u) =>
      u.vocab.map((v) => ({
        en: v.word ?? v.en,
        word: v.word ?? v.en,
        phonetic: v.phonetic ?? '',
        tr: v.tr,
        exampleEn: v.exampleEn ?? v.example ?? '',
        exampleTr: v.exampleTr ?? '',
        category: v.category ?? v.pos ?? '',
        themeNumber: u.themeNumber ?? u.unitNumber,
        themeTitleEn: u.themeTitleEn ?? u.titleEn,
      }))
    );
  }, [sourceMode, selectedDeck, activeDeckMeta, units, selectedTheme]);

  const topicLabel =
    sourceMode === 'bank'
      ? activeDeckMeta?.label || 'Özel Paket'
      : activeThemeObj
        ? `${getUnitDisplayLabel(selectedGrade, activeThemeObj.themeNumber ?? activeThemeObj.unitNumber)}: ${activeThemeObj.themeTitleEn ?? activeThemeObj.titleEn}`
        : `${selectedGrade}. Sınıf Tüm Üniteler`;

  const wheelItems = useMemo(
    () =>
      wordPool.map((w) => ({
        en: w.word,
        tr: w.tr,
        clue: w.clue,
        exampleEn: w.exampleEn,
      })),
    [wordPool]
  );

  const simpleItems = useMemo(
    () => wordPool.map((w) => ({ en: w.word, tr: w.tr })),
    [wordPool]
  );

  // ========== BEST SPEED SCORE ==========
  const [bestSpeedScore, setBestSpeedScore] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(BEST_SCORE_STORAGE_KEY) || 0);
      return Number.isFinite(saved) ? saved : 0;
    } catch {
      return 0;
    }
  });

  // ========== GAME 1: MEMORY MATCH ==========
  const [memCards, setMemCards] = useState<MemoryCard[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedKeys, setMatchedKeys] = useState<Set<string>>(() => new Set());
  const [memMoves, setMemMoves] = useState(0);
  const [memLocked, setMemLocked] = useState(false);

  const initMemoryGame = () => {
    const subset = shuffleArray(wordPool).slice(0, Math.min(6, wordPool.length));
    const cards: MemoryCard[] = subset.flatMap((item, idx) => [
      { uid: `en_${idx}_${item.word}`, pairKey: item.word, label: item.word, kind: 'en' },
      { uid: `tr_${idx}_${item.word}`, pairKey: item.word, label: item.tr, kind: 'tr' },
    ]);
    setMemCards(shuffleArray(cards));
    setFlippedIds([]);
    setMatchedKeys(new Set());
    setMemMoves(0);
    setMemLocked(false);
  };

  useEffect(() => {
    initMemoryGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedGrade, selectedTheme, sourceMode, selectedDeck]);

  const handleFlipCard = (card: MemoryCard) => {
    if (memLocked || flippedIds.includes(card.uid) || matchedKeys.has(card.pairKey)) return;
    playFlip();
    if (card.kind === 'en') speakEnglish(card.label, 0.92);
    const nextFlipped = [...flippedIds, card.uid];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setMemMoves((m) => m + 1);
      const first = memCards.find((c) => c.uid === nextFlipped[0]);
      if (first && first.pairKey === card.pairKey) {
        const nextMatched = new Set(matchedKeys);
        nextMatched.add(card.pairKey);
        setMatchedKeys(nextMatched);
        setFlippedIds([]);
        if (nextMatched.size === memCards.length / 2) {
          playWin();
        } else {
          playCorrect();
        }
      } else {
        playWrong();
        setMemLocked(true);
        window.setTimeout(() => {
          setFlippedIds([]);
          setMemLocked(false);
        }, 680);
      }
    }
  };

  const memoryWon = memCards.length > 0 && matchedKeys.size === memCards.length / 2;

  // ========== GAME 2: HANGMAN / WORD GUESS ==========
  const [hangIdx, setHangIdx] = useState(0);
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(() => new Set());
  const [hangLives, setHangLives] = useState(6);
  const hangWord = wordPool[hangIdx % Math.max(1, wordPool.length)];
  const normalizedTarget = hangWord ? normalizeLetterTarget(hangWord.word) : '';

  const resetHangman = (nextIndex?: number) => {
    setHangIdx(nextIndex ?? Math.floor(Math.random() * Math.max(1, wordPool.length)));
    setGuessedLetters(new Set());
    setHangLives(6);
  };

  useEffect(() => {
    setHangIdx(0);
    setGuessedLetters(new Set());
    setHangLives(6);
  }, [selectedGrade, selectedTheme, sourceMode, selectedDeck]);

  const hangWon =
    Boolean(normalizedTarget) &&
    normalizedTarget
      .split('')
      .every((ch) => !/[A-Z]/.test(ch) || guessedLetters.has(ch));
  const hangLost = hangLives <= 0;

  const handleGuessLetter = (letter: string) => {
    if (hangWon || hangLost || guessedLetters.has(letter)) return;
    const next = new Set(guessedLetters);
    next.add(letter);
    setGuessedLetters(next);
    if (!normalizedTarget.includes(letter)) {
      playWrong();
      setHangLives((l) => Math.max(0, l - 1));
    } else {
      playCorrect();
    }
  };

  // ========== GAME 3: SPEED QUIZ (60s) ==========
  const [speedRunning, setSpeedRunning] = useState(false);
  const [speedDone, setSpeedDone] = useState(false);
  const [speedTime, setSpeedTime] = useState(60);
  const [speedScore, setSpeedScore] = useState(0);
  const [speedStreak, setSpeedStreak] = useState(0);
  const [speedQuestionIdx, setSpeedQuestionIdx] = useState(0);
  const [speedFeedback, setSpeedFeedback] = useState<'ok' | 'bad' | null>(null);

  const speedWord = wordPool[speedQuestionIdx % Math.max(1, wordPool.length)];
  const speedOptions = useMemo(() => {
    if (!speedWord) return [];
    const others = shuffleArray(
      wordPool.filter((w) => w.word !== speedWord.word).map((w) => w.tr)
    );
    return shuffleArray(Array.from(new Set([speedWord.tr, ...others])).slice(0, 4));
  }, [wordPool, speedWord]);

  useEffect(() => {
    if (!speedRunning) return;
    const timer = window.setInterval(() => {
      setSpeedTime((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setSpeedRunning(false);
          setSpeedDone(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [speedRunning]);

  useEffect(() => {
    if (speedDone && speedScore > bestSpeedScore) {
      setBestSpeedScore(speedScore);
      try {
        localStorage.setItem(BEST_SCORE_STORAGE_KEY, String(speedScore));
      } catch {
        // ignore storage error
      }
    }
  }, [speedDone, speedScore, bestSpeedScore]);

  const startSpeedGame = () => {
    setSpeedRunning(true);
    setSpeedDone(false);
    setSpeedTime(60);
    setSpeedScore(0);
    setSpeedStreak(0);
    setSpeedFeedback(null);
    setSpeedQuestionIdx(Math.floor(Math.random() * Math.max(1, wordPool.length)));
  };

  const handleSpeedAnswer = (choiceTr: string) => {
    if (!speedRunning || speedFeedback !== null || !speedWord) return;
    const ok = choiceTr === speedWord.tr;
    if (ok) {
      playCorrect();
      const nextStreak = speedStreak + 1;
      setSpeedStreak(nextStreak);
      setSpeedScore((s) => s + 10 + (nextStreak >= 3 ? 5 : 0));
      setSpeedFeedback('ok');
      speakEnglish(speedWord.word, 1.0);
    } else {
      playWrong();
      setSpeedStreak(0);
      setSpeedFeedback('bad');
    }
    window.setTimeout(() => {
      setSpeedFeedback(null);
      setSpeedQuestionIdx((i) => (i + 1 + Math.floor(Math.random() * 3)) % Math.max(1, wordPool.length));
    }, 380);
  };

  // ========== GAME 4: WORD SCRAMBLE ==========
  const scramblePool = useMemo(
    () => wordPool.filter((w) => !w.word.includes(' ') && w.word.length >= 3 && w.word.length <= 11),
    [wordPool]
  );
  const [scrIdx, setScrIdx] = useState(0);
  const scrItem = scramblePool[scrIdx % Math.max(1, scramblePool.length)];
  const [scrBank, setScrBank] = useState<{ id: number; ch: string }[]>([]);
  const [scrBuilt, setScrBuilt] = useState<{ id: number; ch: string }[]>([]);
  const [scrStatus, setScrStatus] = useState<'idle' | 'ok' | 'bad'>('idle');

  const initScrambleWord = (nextIdx: number) => {
    const item = scramblePool[nextIdx % Math.max(1, scramblePool.length)];
    if (!item) return;
    const chars = normalizeLetterTarget(item.word)
      .split('')
      .filter((c) => /[A-Z]/.test(c))
      .map((ch, id) => ({ id, ch }));
    setScrBank(shuffleArray(chars));
    setScrBuilt([]);
    setScrStatus('idle');
    setScrIdx(nextIdx);
  };

  useEffect(() => {
    initScrambleWord(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedGrade, selectedTheme, scramblePool.length, sourceMode, selectedDeck]);

  const handlePickScrLetter = (tile: { id: number; ch: string }) => {
    if (scrStatus === 'ok') return;
    setScrStatus('idle');
    setScrBuilt((b) => [...b, tile]);
    setScrBank((bank) => bank.filter((x) => x.id !== tile.id));
  };

  const handleUnpickScrLetter = (tile: { id: number; ch: string }) => {
    if (scrStatus === 'ok') return;
    setScrStatus('idle');
    setScrBank((bank) => [...bank, tile]);
    setScrBuilt((b) => b.filter((x) => x.id !== tile.id));
  };

  const checkScramble = () => {
    if (!scrItem) return;
    const targetClean = normalizeLetterTarget(scrItem.word).replace(/[^A-Z]/g, '');
    const userWord = scrBuilt.map((t) => t.ch).join('');
    if (userWord === targetClean) {
      playCorrect();
      setScrStatus('ok');
      speakEnglish(scrItem.word, 0.92);
    } else {
      playWrong();
      setScrStatus('bad');
    }
  };

  const toggleSmartboard = () => {
    setSmartboard((prev) => !prev);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSfxMuted(next);
  };

  const gameTabs: {
    id: GameMode;
    label: string;
    desc: string;
    icon: typeof Layers;
    cardBg: string;
    cardBorder: string;
    cardHover: string;
    iconBoxBg: string;
    titleColor: string;
    descColor: string;
    tagClass: string;
    tagLabel: string;
    stageAccentBar: string;
    stageBorder: string;
    stageHeaderBg: string;
    backBtnClass: string;
    iconBadgeBg: string;
  }[] = [
    {
      id: 'xox',
      label: 'Tic Tac Toe',
      desc: '3×3 & 5×5 Turnuva',
      icon: Hash,
      cardBg: 'bg-[#ECEBF7]',
      cardBorder: 'border-[#CFCBE6] border-b-[#ABA4CE]',
      cardHover: 'hover:bg-[#E4E2F3]',
      iconBoxBg: 'bg-[#6A639E]',
      titleColor: 'text-[#2E2A52]',
      descColor: 'text-[#57517C]',
      tagClass: 'bg-[#DEDBF0] text-[#453F73]',
      tagLabel: 'POPÜLER',
      stageAccentBar: 'bg-[#9E98C8]',
      stageBorder: 'border-[#D5D1E8]',
      stageHeaderBg: 'bg-[#F2F1FA]',
      backBtnClass: 'border-[#C5C0DE] text-[#3F3A6A] hover:bg-[#6A639E] hover:text-white hover:border-[#6A639E]',
      iconBadgeBg: 'bg-[#6A639E]',
    },
    {
      id: 'memory',
      label: 'Hafıza Kartları',
      desc: 'Çiftleri eşleştir',
      icon: Layers,
      cardBg: 'bg-[#E7F2EE]',
      cardBorder: 'border-[#C2DDD3] border-b-[#9DC5B7]',
      cardHover: 'hover:bg-[#DDECE7]',
      iconBoxBg: 'bg-[#4E8473]',
      titleColor: 'text-[#1E3B32]',
      descColor: 'text-[#42665B]',
      tagClass: 'bg-[#D5E7E0] text-[#2F594C]',
      tagLabel: 'EŞLEŞTİR',
      stageAccentBar: 'bg-[#8FBBAE]',
      stageBorder: 'border-[#C7DDD5]',
      stageHeaderBg: 'bg-[#EEF6F3]',
      backBtnClass: 'border-[#B4D1C6] text-[#2C5548] hover:bg-[#4E8473] hover:text-white hover:border-[#4E8473]',
      iconBadgeBg: 'bg-[#4E8473]',
    },
    {
      id: 'hangman',
      label: 'Kelime Tahmini',
      desc: 'Harfleri bul',
      icon: Heart,
      cardBg: 'bg-[#F5EBEB]',
      cardBorder: 'border-[#E2C8C8] border-b-[#CFA6A6]',
      cardHover: 'hover:bg-[#EFE1E1]',
      iconBoxBg: 'bg-[#9E626B]',
      titleColor: 'text-[#47252B]',
      descColor: 'text-[#6E474E]',
      tagClass: 'bg-[#EAD9D9] text-[#6B3B43]',
      tagLabel: 'KLASİK',
      stageAccentBar: 'bg-[#C99EA4]',
      stageBorder: 'border-[#E1CCCC]',
      stageHeaderBg: 'bg-[#F8F1F1]',
      backBtnClass: 'border-[#D7B9B9] text-[#63363E] hover:bg-[#9E626B] hover:text-white hover:border-[#9E626B]',
      iconBadgeBg: 'bg-[#9E626B]',
    },
    {
      id: 'speed',
      label: 'Hızlı Test (60 sn)',
      desc: 'Süreye karşı yarış',
      icon: Zap,
      cardBg: 'bg-[#F7EFE5]',
      cardBorder: 'border-[#E4D0B8] border-b-[#CEB08E]',
      cardHover: 'hover:bg-[#F2E7D8]',
      iconBoxBg: 'bg-[#AE7B4B]',
      titleColor: 'text-[#4A2E14]',
      descColor: 'text-[#735131]',
      tagClass: 'bg-[#EDE0CE] text-[#6E4722]',
      tagLabel: 'HIZLI',
      stageAccentBar: 'bg-[#CFAF8E]',
      stageBorder: 'border-[#E3D1BC]',
      stageHeaderBg: 'bg-[#FAF4ED]',
      backBtnClass: 'border-[#D8BE9F] text-[#65411F] hover:bg-[#AE7B4B] hover:text-white hover:border-[#AE7B4B]',
      iconBadgeBg: 'bg-[#AE7B4B]',
    },
    {
      id: 'scramble',
      label: 'Harf Karıştırma',
      desc: 'Kelimeyi diz',
      icon: Shuffle,
      cardBg: 'bg-[#E9EFF5]',
      cardBorder: 'border-[#C4D3E2] border-b-[#9EB7CE]',
      cardHover: 'hover:bg-[#DFE8F1]',
      iconBoxBg: 'bg-[#527799]',
      titleColor: 'text-[#1F3448]',
      descColor: 'text-[#435E78]',
      tagClass: 'bg-[#D8E4EE] text-[#35526E]',
      tagLabel: 'ZEKA',
      stageAccentBar: 'bg-[#95B0C9]',
      stageBorder: 'border-[#C8D6E4]',
      stageHeaderBg: 'bg-[#F0F5F9]',
      backBtnClass: 'border-[#B4C8DB] text-[#2E4B66] hover:bg-[#527799] hover:text-white hover:border-[#527799]',
      iconBadgeBg: 'bg-[#527799]',
    },
    {
      id: 'wheel',
      label: 'Harf Çarkı',
      desc: 'Çevir ve tahmin et',
      icon: Disc3,
      cardBg: 'bg-[#F1EBF4]',
      cardBorder: 'border-[#D8C7DF] border-b-[#BFA4CA]',
      cardHover: 'hover:bg-[#E9E0EE]',
      iconBoxBg: 'bg-[#7F608D]',
      titleColor: 'text-[#382342]',
      descColor: 'text-[#5E476A]',
      tagClass: 'bg-[#E4D9EA] text-[#543A61]',
      tagLabel: 'ŞANS',
      stageAccentBar: 'bg-[#B59DC0]',
      stageBorder: 'border-[#DACBE0]',
      stageHeaderBg: 'bg-[#F5F1F7]',
      backBtnClass: 'border-[#CBB4D4] text-[#4E355B] hover:bg-[#7F608D] hover:text-white hover:border-[#7F608D]',
      iconBadgeBg: 'bg-[#7F608D]',
    },
    {
      id: 'wordsearch',
      label: 'Harf Avı',
      desc: 'Tabloda kelime bul',
      icon: Grid3X3,
      cardBg: 'bg-[#EEF2E6]',
      cardBorder: 'border-[#D2DAC0] border-b-[#B5C19B]',
      cardHover: 'hover:bg-[#E5ECDA]',
      iconBoxBg: 'bg-[#6F8049]',
      titleColor: 'text-[#303A1C]',
      descColor: 'text-[#536038]',
      tagClass: 'bg-[#E0E7D1] text-[#47542B]',
      tagLabel: 'BULMACA',
      stageAccentBar: 'bg-[#A9B78D]',
      stageBorder: 'border-[#D4DBC4]',
      stageHeaderBg: 'bg-[#F3F6EE]',
      backBtnClass: 'border-[#C2CCA9] text-[#414D26] hover:bg-[#6F8049] hover:text-white hover:border-[#6F8049]',
      iconBadgeBg: 'bg-[#6F8049]',
    },
    {
      id: 'sentence',
      label: 'Cümle Atölyesi',
      desc: 'Kelimeleri sıraya diz',
      icon: ListOrdered,
      cardBg: 'bg-[#E6F1F3]',
      cardBorder: 'border-[#BDD5DA] border-b-[#96BCC3]',
      cardHover: 'hover:bg-[#DCEAEF]',
      iconBoxBg: 'bg-[#48808C]',
      titleColor: 'text-[#1B383F]',
      descColor: 'text-[#3E5F67]',
      tagClass: 'bg-[#D3E6EA] text-[#2D555E]',
      tagLabel: 'ATÖLYE',
      stageAccentBar: 'bg-[#8FB5BD]',
      stageBorder: 'border-[#C4D9DD]',
      stageHeaderBg: 'bg-[#EEF5F7]',
      backBtnClass: 'border-[#AECBD1] text-[#294F58] hover:bg-[#48808C] hover:text-white hover:border-[#48808C]',
      iconBadgeBg: 'bg-[#48808C]',
    },
    {
      id: 'duel',
      label: 'İkili Düello',
      desc: '2 kişilik yarış',
      icon: Swords,
      cardBg: 'bg-[#F6ECE7]',
      cardBorder: 'border-[#E3CBBF] border-b-[#CEAA99]',
      cardHover: 'hover:bg-[#F0E2DB]',
      iconBoxBg: 'bg-[#A56654]',
      titleColor: 'text-[#47261E]',
      descColor: 'text-[#6E483E]',
      tagClass: 'bg-[#EBDBD3] text-[#6D3E31]',
      tagLabel: 'VERSUS',
      stageAccentBar: 'bg-[#C99F91]',
      stageBorder: 'border-[#E2CEC3]',
      stageHeaderBg: 'bg-[#F9F2EE]',
      backBtnClass: 'border-[#D8BBAF] text-[#63382C] hover:bg-[#A56654] hover:text-white hover:border-[#A56654]',
      iconBadgeBg: 'bg-[#A56654]',
    },
    {
      id: 'odd',
      label: 'Farklıyı Seç',
      desc: 'Anlam dışı kelime',
      icon: Sparkles,
      cardBg: 'bg-[#F4F0E6]',
      cardBorder: 'border-[#DDD4BC] border-b-[#C5B796]',
      cardHover: 'hover:bg-[#ECE6D7]',
      iconBoxBg: 'bg-[#8C7A50]',
      titleColor: 'text-[#3B321C]',
      descColor: 'text-[#5E5236]',
      tagClass: 'bg-[#E9E2D0] text-[#544729]',
      tagLabel: 'DİKKAT',
      stageAccentBar: 'bg-[#BEB08E]',
      stageBorder: 'border-[#DED6C1]',
      stageHeaderBg: 'bg-[#F8F5EE]',
      backBtnClass: 'border-[#CFC3A6] text-[#4E4226] hover:bg-[#8C7A50] hover:text-white hover:border-[#8C7A50]',
      iconBadgeBg: 'bg-[#8C7A50]',
    },
  ];

  const activeGameMeta = mode ? gameTabs.find((t) => t.id === mode) ?? null : null;

  const openGame = (gameId: GameMode) => {
    setMode(gameId);
    if (!smartboard) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (arenaRef.current) {
      arenaRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const closeGame = () => {
    setMode(null);
    if (!smartboard) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (arenaRef.current) {
      arenaRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const usesWordPool = Boolean(
    mode && mode !== 'xox' && mode !== 'sentence' && mode !== 'odd'
  );

  // ==================== GAMES HUB VIEW ====================
  if (!mode || !activeGameMeta) {
    return (
      <div
        ref={arenaRef}
        className={`${
          smartboard
            ? 'fixed inset-0 z-50 bg-[#F4F7F9] overflow-y-auto p-4 sm:p-8'
            : 'page-container py-10 sm:py-12'
        }`}
      >
        {/* Minimal Top Action Bar */}
        <div className="animate-fade-up flex items-center justify-end pb-4">
          <button
            type="button"
            onClick={toggleSmartboard}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#065666] text-white text-sm font-semibold hover:bg-[#04414D] transition-colors cursor-pointer"
          >
            {smartboard ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            {smartboard ? 'Tam Ekrandan Çık' : 'Akıllı Tahta Modu'}
          </button>
        </div>

        {/* Source Switcher + Grade / Deck Controls */}
        <div className="space-y-4 animate-fade-up-delay-1">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setSourceMode('curriculum')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                sourceMode === 'curriculum'
                  ? 'bg-[#065666] text-white'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Sınıf Üniteleri (2–12)
            </button>
            <button
              type="button"
              onClick={() => setSourceMode('bank')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                sourceMode === 'bank'
                  ? 'bg-[#065666] text-white'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Özel Paketler
            </button>
          </div>

          {sourceMode === 'curriculum' ? (
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Oyun sınıf seçimi"
                className="flex items-center gap-1.5 overflow-x-auto pb-1"
              >
                {LEVEL_GROUPS.map((group, groupIdx) => (
                  <div key={group.id} className="flex items-center gap-1.5 shrink-0">
                    {groupIdx > 0 && (
                      <span className="h-5 w-px bg-slate-200 mx-1 shrink-0" aria-hidden="true" />
                    )}
                    <span className="text-xs font-mono text-slate-500 whitespace-nowrap shrink-0 px-1.5">
                      {group.labelTr}
                    </span>
                    {group.grades.map((grade) => {
                      const active = grade === selectedGrade;
                      return (
                        <button
                          key={grade}
                          role="tab"
                          aria-selected={active}
                          type="button"
                          onClick={() => onChangeGrade(grade)}
                          className={`px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#065666] text-white'
                              : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          {grade}. Sınıf
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>

              <select
                aria-label="Ünite/Tema filtresi"
                value={selectedTheme}
                onChange={(e) =>
                  setSelectedTheme(e.target.value === 'all' ? 'all' : Number(e.target.value))
                }
                className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-800 lg:min-w-[270px]"
              >
                <option value="all">
                  All {GRADE_META[selectedGrade].labelPrefix === 'Unit' ? 'Units' : 'Themes'} ({wordPool.length} words)
                </option>
                {units.map((u) => (
                  <option key={u.unitKey} value={u.themeNumber ?? u.unitNumber}>
                    {getUnitDisplayLabel(selectedGrade, u.themeNumber ?? u.unitNumber)}: {u.themeTitleEn ?? u.titleEn}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {WORD_DECKS.map((deck) => {
                const active = deck.id === selectedDeck;
                return (
                  <button
                    key={deck.id}
                    type="button"
                    onClick={() => setSelectedDeck(deck.id)}
                    className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#065666] text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {deck.shortLabel}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 10 Soft Muted-Tone Game Cards (Tic Tac Toe top-left) */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 animate-fade-up-delay-2">
          {gameTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => openGame(tab.id)}
                className={`group text-left p-5 rounded-2xl ${tab.cardBg} ${tab.cardHover} border border-b-4 ${tab.cardBorder} shadow-xs hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 transition-all cursor-pointer flex flex-col justify-between min-h-[154px]`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`w-11 h-11 rounded-xl ${tab.iconBoxBg} text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-md ${tab.tagClass}`}>
                    {tab.tagLabel}
                  </span>
                </div>

                <div className="mt-5">
                  <p className={`font-display text-[17px] font-bold tracking-tight leading-snug ${tab.titleColor}`}>
                    {tab.label}
                  </p>
                  <p className={`text-xs font-medium mt-1 ${tab.descColor}`}>
                    {tab.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ==================== FOCUSED SINGLE-GAME PAGE VIEW ====================
  const ActiveIcon = activeGameMeta.icon;

  return (
    <div
      ref={arenaRef}
      className={`${
        smartboard
          ? 'fixed inset-0 z-50 bg-[#F4F7F9] overflow-y-auto p-4 sm:p-6'
          : 'page-container py-6 sm:py-8'
      }`}
    >
      {/* Top Bar: Left Back Button + Selected Game Badge | Right Audio / Smartboard */}
      <div
        className={`rounded-2xl border ${activeGameMeta.stageBorder} ${activeGameMeta.stageHeaderBg} px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xs`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={closeGame}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border font-bold text-sm transition-colors cursor-pointer shrink-0 shadow-xs ${activeGameMeta.backBtnClass}`}
          >
            <ArrowLeft className="w-4 h-4" />
            Oyunlar
          </button>

          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={`w-9 h-9 rounded-xl ${activeGameMeta.iconBadgeBg} text-white flex items-center justify-center shrink-0 shadow-sm`}
            >
              <ActiveIcon className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-base sm:text-lg font-extrabold text-slate-900 truncate leading-tight">
                {activeGameMeta.label}
              </p>
              {usesWordPool ? (
                <p className="text-[11px] font-medium text-slate-600 truncate">
                  {topicLabel} · {wordPool.length} kelime
                </p>
              ) : (
                <p className="text-[11px] font-medium text-slate-600 truncate">
                  {activeGameMeta.desc}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Ses efektlerini aç' : 'Ses efektlerini kapat'}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {muted ? (
              <VolumeX className="w-4 h-4 text-slate-500" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#065666]" />
            )}
            <span className="hidden sm:inline">{muted ? 'Sessiz' : 'Ses'}</span>
          </button>
          <button
            type="button"
            onClick={toggleSmartboard}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#065666] text-white text-xs sm:text-sm font-semibold hover:bg-[#04414D] transition-colors cursor-pointer"
          >
            {smartboard ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{smartboard ? 'Çık' : 'Akıllı Tahta'}</span>
          </button>
        </div>
      </div>

      {/* ACTIVE GAME STAGE (framed in the game's custom vibrant theme) */}
      <div
        className={`mt-5 bg-white border-2 ${activeGameMeta.stageBorder} rounded-2xl overflow-hidden shadow-sm ${
          mode === 'xox' ? '' : 'animate-fade-up'
        }`}
      >
        <div
          aria-hidden="true"
          className={`h-2 w-full bg-gradient-to-r ${activeGameMeta.stageAccentBar}`}
        />
        <div className="p-5 sm:p-7">
        {/* === 1. MEMORY MATCH === */}
        {mode === 'memory' && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  Hafıza Kartları
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  İngilizce kelime ile Türkçe karşılığını bularak tüm çiftleri eşleştir.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-sm text-slate-700 tabular-nums">
                  Hamle: <strong>{memMoves}</strong> · Eşleşen:{' '}
                  <strong>
                    {matchedKeys.size}/{memCards.length / 2}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={initMemoryGame}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Yeniden Dağıt
                </button>
              </div>
            </div>

            {memoryWon ? (
              <div className="py-12 text-center animate-pop-in">
                <div className="mx-auto w-14 h-14 rounded-full bg-[#ECFDF5] text-[#047857] flex items-center justify-center">
                  <Trophy className="w-8 h-8" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
                  Tebrikler! Tüm Çiftleri Buldun
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Toplam <strong>{memMoves}</strong> hamlede tamamladın.
                </p>
                <button
                  type="button"
                  onClick={initMemoryGame}
                  className="mt-6 px-6 py-3 rounded-lg bg-[#065666] text-white text-sm font-semibold hover:bg-[#04414D] cursor-pointer"
                >
                  Yeni Oyun Başlat
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                {memCards.map((card) => {
                  const isShown =
                    flippedIds.includes(card.uid) || matchedKeys.has(card.pairKey);
                  const isMatched = matchedKeys.has(card.pairKey);
                  return (
                    <div
                      key={card.uid}
                      className="perspective-1000 h-28 sm:h-32 cursor-pointer"
                      onClick={() => handleFlipCard(card)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleFlipCard(card);
                        }
                      }}
                    >
                      <div className={`flip-card-inner h-full ${isShown ? 'is-flipped' : ''}`}>
                        <div className="flip-card-face h-full rounded-xl bg-[#065666] text-white flex flex-col items-center justify-center border border-[#065666]">
                          <Gamepad2 className="w-6 h-6 opacity-80" />
                          <span className="mt-1.5 text-xs font-mono opacity-80">?</span>
                        </div>
                        <div
                          className={`flip-card-face flip-card-back h-full rounded-xl p-3 flex flex-col items-center justify-center text-center border transition-colors ${
                            isMatched
                              ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                              : 'bg-white border-slate-300 text-slate-900'
                          }`}
                        >
                          <span className="text-[11px] font-mono text-slate-500 uppercase">
                            {card.kind === 'en' ? 'EN' : 'TR'}
                          </span>
                          <span className="mt-1 font-display text-base sm:text-lg font-bold leading-tight">
                            {card.label}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* === 2. HANGMAN / WORD GUESS === */}
        {mode === 'hangman' && hangWord && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  Kelime Tahmini
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  İpucuna bak, dinle ve İngilizce kelimeyi harf harf tahmin et.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#B91C1C] tabular-nums">
                  <Heart className="w-4 h-4 fill-[#B91C1C]" />
                  {hangLives} hak
                </span>
                <button
                  type="button"
                  onClick={() => resetHangman((hangIdx + 1) % wordPool.length)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Yeni Kelime
                </button>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#F4F7F9] border border-slate-200 text-center">
              <p className="text-xs font-mono text-[#065666]">
                {sourceMode === 'bank'
                  ? `${hangWord.themeTitleEn}${hangWord.level ? ` · ${hangWord.level}` : ''}`
                  : `${getUnitDisplayLabel(selectedGrade, hangWord.themeNumber)} · ${hangWord.themeTitleEn}`}
              </p>
              <p className="mt-2 font-display text-xl font-bold text-slate-900">
                İpucu: {hangWord.tr}
              </p>
              <button
                type="button"
                onClick={() => speakEnglish(hangWord.word, 0.85)}
                className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E5F2F5] text-[#065666] text-sm font-semibold hover:bg-[#d5e9ee] cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                Telaffuzu Dinle
              </button>

              {/* Word Slots */}
              <div className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-2.5">
                {normalizedTarget.split('').map((ch, i) => {
                  const isLetter = /[A-Z]/.test(ch);
                  const reveal = !isLetter || guessedLetters.has(ch) || hangLost;
                  return (
                    <span
                      key={i}
                      className={`inline-flex items-center justify-center font-mono text-xl sm:text-2xl font-bold ${
                        !isLetter
                          ? 'w-5 text-slate-500'
                          : 'w-9 sm:w-11 h-12 border-b-2 border-slate-800 text-slate-900'
                      } ${reveal && hangLost && !guessedLetters.has(ch) ? 'text-[#B91C1C]' : ''}`}
                    >
                      {reveal ? ch : ''}
                    </span>
                  );
                })}
              </div>

              {(hangWon || hangLost) && (
                <div className="mt-6 animate-pop-in">
                  <p
                    className={`font-display text-lg font-bold ${
                      hangWon ? 'text-[#047857]' : 'text-[#B91C1C]'
                    }`}
                  >
                    {hangWon
                      ? `Harika! "${hangWord.word}" kelimesini bildin.`
                      : `Hakların bitti. Doğru kelime: "${hangWord.word}"`}
                  </p>
                  <button
                    type="button"
                    onClick={() => resetHangman((hangIdx + 1) % wordPool.length)}
                    className="mt-4 px-5 py-2.5 rounded-lg bg-[#065666] text-white text-sm font-semibold hover:bg-[#04414D] cursor-pointer"
                  >
                    Sonraki Kelime
                  </button>
                </div>
              )}
            </div>

            {/* Letter Keyboard */}
            <div className="mt-6 flex flex-wrap justify-center gap-1.5 sm:gap-2">
              {ALPHABET.map((letter) => {
                const used = guessedLetters.has(letter);
                const hit = used && normalizedTarget.includes(letter);
                return (
                  <button
                    key={letter}
                    type="button"
                    disabled={used || hangWon || hangLost}
                    onClick={() => handleGuessLetter(letter)}
                    className={`w-10 h-11 rounded-lg font-mono text-sm font-semibold border transition-transform duration-150 cursor-pointer active:scale-95 ${
                      !used
                        ? 'bg-white border-slate-300 text-slate-800 hover:border-[#065666] hover:bg-[#E5F2F5]'
                        : hit
                        ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                        : 'bg-slate-100 border-slate-200 text-slate-400'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* === 3. 60s SPEED QUIZ === */}
        {mode === 'speed' && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  Hızlı Reaksiyon Testi
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  60 saniye içinde olabildiğince çok kelimeyi doğru eşleştir. Üst üste 3 doğruda bonus puan!
                </p>
              </div>
              <div className="flex items-center gap-4 font-mono text-sm tabular-nums">
                <span className="inline-flex items-center gap-1 text-slate-700">
                  <Trophy className="w-4 h-4 text-[#B45309]" />
                  Rekor: <strong>{bestSpeedScore}</strong>
                </span>
                {speedRunning && (
                  <span
                    className={`inline-flex items-center gap-1 font-bold ${
                      speedTime <= 10 ? 'text-[#B91C1C]' : 'text-[#065666]'
                    }`}
                  >
                    <Timer className="w-4 h-4" />
                    {speedTime} sn
                  </span>
                )}
              </div>
            </div>

            {!speedRunning && !speedDone && (
              <div className="py-12 text-center bg-[#F4F7F9] rounded-xl border border-slate-200">
                <Zap className="w-10 h-10 text-[#065666] mx-auto" />
                <h3 className="mt-3 font-display text-2xl font-bold text-slate-900">
                  Süreye Karşı Yarışa Hazır Mısın?
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  {wordPool.length} kelimelik havuzdan rastgele sorular gelecek.
                </p>
                <button
                  type="button"
                  onClick={startSpeedGame}
                  className="mt-6 px-7 py-3 rounded-lg bg-[#065666] text-white text-sm font-semibold hover:bg-[#04414D] transition-colors cursor-pointer"
                >
                  60 Saniyeyi Başlat
                </button>
              </div>
            )}

            {speedDone && (
              <div className="py-12 text-center bg-[#F4F7F9] rounded-xl border border-slate-200 animate-pop-in">
                <Trophy className="w-10 h-10 text-[#B45309] mx-auto" />
                <h3 className="mt-3 font-display text-2xl font-bold text-slate-900">
                  Süre Doldu! Skorun: {speedScore}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  En yüksek skorun: <strong>{Math.max(bestSpeedScore, speedScore)}</strong>
                </p>
                <button
                  type="button"
                  onClick={startSpeedGame}
                  className="mt-6 px-6 py-3 rounded-lg bg-[#065666] text-white text-sm font-semibold hover:bg-[#04414D] cursor-pointer"
                >
                  Tekrar Yarış
                </button>
              </div>
            )}

            {speedRunning && speedWord && (
              <div
                className={`p-6 sm:p-8 rounded-xl border bg-[#F4F7F9] transition-colors ${
                  speedFeedback === 'ok'
                    ? 'border-[#047857] animate-pop-in'
                    : speedFeedback === 'bad'
                    ? 'border-[#B91C1C] animate-shake'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono text-slate-600 tabular-nums">
                  <span>
                    Skor: <strong className="text-slate-900">{speedScore}</strong>
                  </span>
                  <span>
                    Seri: <strong className="text-[#065666]">{speedStreak}</strong>
                  </span>
                </div>

                <div className="mt-6 text-center">
                  <p className="font-display text-3xl sm:text-5xl font-bold text-slate-900">
                    {speedWord.word}
                  </p>
                  <button
                    type="button"
                    onClick={() => speakEnglish(speedWord.word, 0.95)}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#065666] hover:underline cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    Dinle
                  </button>
                </div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {speedOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSpeedAnswer(opt)}
                      className="p-4 rounded-xl bg-white border border-slate-300 text-slate-900 font-semibold text-base hover:border-[#065666] hover:bg-[#E5F2F5] transition-all cursor-pointer active:scale-[0.98]"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* === 4. WORD SCRAMBLE === */}
        {mode === 'scramble' && scrItem && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  Harf Karıştırma
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  Karışık harflere sırayla tıklayarak doğru İngilizce kelimeyi oluştur.
                </p>
              </div>
              <button
                type="button"
                onClick={() => initScrambleWord((scrIdx + 1) % scramblePool.length)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Shuffle className="w-4 h-4" />
                Başka Kelime
              </button>
            </div>

            <div className="p-6 rounded-xl bg-[#F4F7F9] border border-slate-200 text-center">
              <p className="text-xs font-mono text-[#065666]">
                {sourceMode === 'bank'
                  ? `${scrItem.themeTitleEn}${scrItem.level ? ` · ${scrItem.level}` : ''}`
                  : `${getUnitDisplayLabel(selectedGrade, scrItem.themeNumber)} · ${scrItem.themeTitleEn}`}
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-slate-900">
                {scrItem.tr}
              </p>
              <button
                type="button"
                onClick={() => speakEnglish(scrItem.word, 0.85)}
                className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E5F2F5] text-[#065666] text-sm font-semibold hover:bg-[#d5e9ee] cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                Sesli İpucu Dinle
              </button>

              {/* Built Word Slot */}
              <div
                className={`mt-7 min-h-[64px] p-3 rounded-xl bg-white border flex flex-wrap justify-center gap-2 items-center ${
                  scrStatus === 'ok'
                    ? 'border-[#047857] animate-pop-in'
                    : scrStatus === 'bad'
                    ? 'border-[#B91C1C] animate-shake'
                    : 'border-slate-300'
                }`}
              >
                {scrBuilt.length === 0 ? (
                  <span className="text-sm text-slate-400">Harflere tıklayarak diz…</span>
                ) : (
                  scrBuilt.map((tile) => (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => handleUnpickScrLetter(tile)}
                      className="w-11 h-12 rounded-lg bg-[#065666] text-white font-mono text-lg font-bold cursor-pointer active:scale-95 transition-transform"
                    >
                      {tile.ch}
                    </button>
                  ))
                )}
              </div>

              {/* Available Letter Tiles */}
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {scrBank.map((tile) => (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => handlePickScrLetter(tile)}
                    className="w-11 h-12 rounded-lg bg-white border border-slate-300 text-slate-900 font-mono text-lg font-bold hover:border-[#065666] hover:bg-[#E5F2F5] cursor-pointer active:scale-95 transition-all"
                  >
                    {tile.ch}
                  </button>
                ))}
              </div>

              {scrStatus === 'ok' && (
                <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] animate-pop-in">
                  <CheckCircle2 className="w-4 h-4" />
                  Harika! Doğru yazdın: {scrItem.word}
                </p>
              )}
              {scrStatus === 'bad' && (
                <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B91C1C]">
                  <XCircle className="w-4 h-4" />
                  Tekrar dene! Doğru diziliş farklı.
                </p>
              )}

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {scrStatus !== 'ok' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => initScrambleWord(scrIdx)}
                      className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Temizle
                    </button>
                    <button
                      type="button"
                      onClick={checkScramble}
                      className="px-6 py-2.5 rounded-lg bg-[#065666] text-white text-sm font-semibold hover:bg-[#04414D] cursor-pointer"
                    >
                      Kontrol Et
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => initScrambleWord((scrIdx + 1) % scramblePool.length)}
                    className="px-6 py-2.5 rounded-lg bg-[#065666] text-white text-sm font-semibold hover:bg-[#04414D] cursor-pointer"
                  >
                    Sonraki Kelime
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {mode === 'wheel' && <WheelGame items={wheelItems} topicLabel={topicLabel} />}
        {mode === 'wordsearch' && <WordSearchGame items={simpleItems} topicLabel={topicLabel} />}
        {mode === 'sentence' && <SentenceBuilderGame />}
        {mode === 'duel' && <DuelGame items={simpleItems} topicLabel={topicLabel} />}
        {mode === 'odd' && <OddOneOutGame />}
        {mode === 'xox' && <TicTacToe3DGame />}
        </div>
      </div>
    </div>
  );
}
