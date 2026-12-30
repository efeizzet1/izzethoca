import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calculator,
  FileText,
  Pause,
  Play,
  Plus,
  Printer,
  RotateCcw,
  Shuffle,
  Timer,
  Trash2,
  Trophy,
  Type,
  Users,
  Volume2,
  Wrench,
} from 'lucide-react';
import { WORD_BANK, WORD_DECKS } from '../data/wordBank';
import { speakText, stopSpeaking } from '../lib/audio';
import { playCorrect, playWin } from '../lib/soundFx';

type ToolTab =
  | 'generator'
  | 'picker'
  | 'timer'
  | 'scoreboard'
  | 'counter'
  | 'dictation'
  | 'grades';

const TOOL_TABS: { id: ToolTab; label: string; icon: typeof Wrench }[] = [
  { id: 'generator', label: 'Çalışma Kağıdı Oluşturucu', icon: FileText },
  { id: 'picker', label: 'Rastgele Seçici', icon: Users },
  { id: 'timer', label: 'Zamanlayıcı', icon: Timer },
  { id: 'scoreboard', label: 'Skorbord', icon: Trophy },
  { id: 'counter', label: 'Kelime Sayacı', icon: Type },
  { id: 'dictation', label: 'Sesli Dikte (EN/DE)', icon: Volume2 },
  { id: 'grades', label: 'Not Hesaplayıcı', icon: Calculator },
];

type SheetType = 'wordsearch' | 'matching' | 'quiz';

function buildWordSearchGrid(words: string[], size = 12): string[][] {
  const clean = words
    .map((w) => w.toUpperCase().replace(/[^A-Z]/g, ''))
    .filter((w) => w.length >= 2 && w.length <= size)
    .slice(0, 10);

  const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(''));
  const dirs = [
    [0, 1],
    [1, 0],
    [1, 1],
  ];

  for (const word of clean) {
    let placed = false;
    for (let attempt = 0; attempt < 60 && !placed; attempt++) {
      const [dr, dc] = dirs[attempt % dirs.length];
      const r = Math.floor(Math.random() * size);
      const c = Math.floor(Math.random() * size);
      const endR = r + dr * (word.length - 1);
      const endC = c + dc * (word.length - 1);
      if (endR < 0 || endR >= size || endC < 0 || endC >= size) continue;
      let fits = true;
      for (let i = 0; i < word.length; i++) {
        const ch = grid[r + dr * i][c + dc * i];
        if (ch !== '' && ch !== word[i]) {
          fits = false;
          break;
        }
      }
      if (!fits) continue;
      for (let i = 0; i < word.length; i++) {
        grid[r + dr * i][c + dc * i] = word[i];
      }
      placed = true;
    }
  }

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === '') {
        grid[r][c] = alphabet[(r * 7 + c * 13 + Math.floor(Math.random() * 26)) % 26];
      }
    }
  }
  return grid;
}

export default function ToolsPage() {
  const [activeTab, setActiveTab] = useState<ToolTab>('generator');

  // 1. Worksheet Generator
  const [sheetType, setSheetType] = useState<SheetType>('matching');
  const [deckId, setDeckId] = useState<string>(WORD_DECKS[0]?.id ?? '');
  const [customRaw, setCustomRaw] = useState('');
  const [sheetTitle, setSheetTitle] = useState('Kelime Çalışma Kağıdı');
  const [showKey, setShowKey] = useState(false);
  const [regenSeed, setRegenSeed] = useState(0);

  const generatorPairs = useMemo(() => {
    const customLines = customRaw
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const parts = line.split(/[-:=;]/);
        if (parts.length >= 2) {
          return { word: parts[0].trim(), tr: parts.slice(1).join(' - ').trim() };
        }
        return null;
      })
      .filter((x): x is { word: string; tr: string } => x !== null);

    if (customLines.length >= 4) return customLines.slice(0, 10);
    return (deckId === 'all' ? WORD_BANK : WORD_BANK.filter((w) => w.category === deckId))
      .slice(0, 10)
      .map((w) => ({ word: w.word, tr: w.tr }));
  }, [customRaw, deckId]);

  const wordSearchGrid = useMemo(() => {
    void regenSeed;
    return buildWordSearchGrid(
      generatorPairs.map((p) => p.word),
      12
    );
  }, [generatorPairs, regenSeed]);

  const shuffledMeanings = useMemo(() => {
    void regenSeed;
    return [...generatorPairs]
      .map((p, idx) => ({ tr: p.tr, origIdx: idx }))
      .sort(() => Math.random() - 0.5);
  }, [generatorPairs, regenSeed]);

  const quizItems = useMemo(() => {
    void regenSeed;
    return generatorPairs.map((pair, idx) => {
      const distractors = generatorPairs
        .filter((_, i) => i !== idx)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((d) => d.tr);
      const options = [pair.tr, ...distractors].sort(() => Math.random() - 0.5);
      return { word: pair.word, answer: pair.tr, options };
    });
  }, [generatorPairs, regenSeed]);

  // 2. Random Picker & Groups
  const [namesText, setNamesText] = useState(
    'Ayşe\nMehmet\nZeynep\nEmre\nElif\nKerem\nDefne\nArda\nSelin\nYusuf'
  );
  const [pickedStudent, setPickedStudent] = useState<string | null>(null);
  const [groupCount, setGroupCount] = useState(2);
  const [groups, setGroups] = useState<string[][]>([]);

  const parsedNames = useMemo(
    () =>
      namesText
        .split('\n')
        .map((n) => n.trim())
        .filter(Boolean),
    [namesText]
  );

  // 3. Timer & Stopwatch
  const [timerMode, setTimerMode] = useState<'countdown' | 'stopwatch'>('countdown');
  const [seconds, setSeconds] = useState(60);
  const [initialCountdown, setInitialCountdown] = useState(60);
  const [running, setRunning] = useState(false);
  const tickRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) {
      if (tickRef.current) window.clearInterval(tickRef.current);
      return;
    }
    tickRef.current = window.setInterval(() => {
      setSeconds((prev) => {
        if (timerMode === 'countdown') {
          if (prev <= 1) {
            setRunning(false);
            playWin();
            return 0;
          }
          return prev - 1;
        }
        return prev + 1;
      });
    }, 1000);
    return () => {
      if (tickRef.current) window.clearInterval(tickRef.current);
    };
  }, [running, timerMode]);

  const formatClock = (total: number) => {
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // 4. Scoreboard
  const [teams, setTeams] = useState([
    { name: 'Takım A', score: 0 },
    { name: 'Takım B', score: 0 },
  ]);

  // 5. Word Counter
  const [counterText, setCounterText] = useState('');
  const textStats = useMemo(() => {
    const trimmed = counterText.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = counterText.length;
    const charsNoSpace = counterText.replace(/\s/g, '').length;
    const sentences = trimmed
      ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length
      : 0;
    const readSecEn = Math.ceil((words / 180) * 60);
    const readSecDe = Math.ceil((words / 160) * 60);
    return { words, chars, charsNoSpace, sentences, readSecEn, readSecDe };
  }, [counterText]);

  // 6. Dictation TTS
  const [dictLang, setDictLang] = useState<'en' | 'de'>('en');
  const [dictRate, setDictRate] = useState(0.9);
  const [dictText, setDictText] = useState(
    'Learning a new language opens doors to new cultures, friendships, and opportunities.'
  );

  // 7. Grade Calculator
  const [gradeRows, setGradeRows] = useState([
    { label: '1. Yazılı Sınav', score: '85', weight: '40' },
    { label: '2. Yazılı Sınav', score: '90', weight: '40' },
    { label: 'Sözlü & Performans', score: '95', weight: '20' },
  ]);
  const weightedAverage = useMemo(() => {
    let totalWeight = 0;
    let total = 0;
    for (const r of gradeRows) {
      const sc = parseFloat(r.score);
      const wt = parseFloat(r.weight);
      if (!Number.isNaN(sc) && !Number.isNaN(wt) && wt > 0) {
        total += sc * wt;
        totalWeight += wt;
      }
    }
    return totalWeight > 0 ? total / totalWeight : 0;
  }, [gradeRows]);

  return (
    <div className="page-container py-10 space-y-8">
      <div className="print:hidden rounded-3xl bg-gradient-to-br from-[#062B33] via-[#064E5B] to-[#065666] text-white p-8 shadow-xl">
        <div className="max-w-3xl space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FBBF24]">
            Öğretmen & Öğrenci Atölyesi
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Etkileşimli Ders Araçları
          </h1>
          <p className="text-sm sm:text-base text-cyan-50/90 leading-relaxed">
            Yazdırılabilir A4 çalışma kağıtları üret, akıllı tahta zamanlayıcısı ve skorbord kullan,
            sesli dikte çalış veya not ortalamanı hesapla.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="print:hidden flex items-center gap-2 overflow-x-auto pb-1">
        {TOOL_TABS.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                stopSpeaking();
                setActiveTab(t.id);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#065666] text-white border-[#065666]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#065666]/40 hover:text-[#065666]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tool Panels */}
      {activeTab === 'generator' && (
        <div className="space-y-6">
          <div className="print:hidden bg-white rounded-2xl border border-slate-200 p-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                Etkinlik Türü
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'matching', label: 'Eşleştirme' },
                    { id: 'wordsearch', label: 'Kelime Avı' },
                    { id: 'quiz', label: 'Test' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSheetType(item.id)}
                    className={`px-2 py-2 rounded-xl text-xs font-bold border transition-colors ${
                      sheetType === item.id
                        ? 'bg-[#065666] text-white border-[#065666]'
                        : 'bg-[#F6F8F9] text-slate-700 border-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 pt-1">
                Hazır Kelime Paketi
              </label>
              <select
                value={deckId}
                onChange={(e) => setDeckId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white text-slate-900"
              >
                {WORD_DECKS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                Başlık
              </label>
              <input
                type="text"
                value={sheetTitle}
                onChange={(e) => setSheetTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900"
              />
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 pt-1">
                Özel Liste (İsteğe Bağlı: kelime = anlam)
              </label>
              <textarea
                value={customRaw}
                onChange={(e) => setCustomRaw(e.target.value)}
                rows={4}
                placeholder={'apple = elma\njourney = yolculuk\nlibrary = kütüphane'}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900"
              />
            </div>

            <div className="flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showKey}
                    onChange={(e) => setShowKey(e.target.checked)}
                    className="rounded border-slate-300 text-[#065666]"
                  />
                  Cevap Anahtarını Göster / Yazdır
                </label>
                <p className="text-xs text-slate-500">
                  En az 4 satır özel kelime girerseniz hazır paket yerine kendi listeniz kullanılır.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setRegenSeed((s) => s + 1)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-bold hover:border-[#065666]"
                >
                  <Shuffle className="w-4 h-4" />
                  Karıştır
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#062B33] text-sm font-bold"
                >
                  <Printer className="w-4 h-4" />
                  A4 Yazdır / PDF
                </button>
              </div>
            </div>
          </div>

          {/* Printable A4 Sheet */}
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm print:border-0 print:shadow-none print:p-0 space-y-6">
            <div className="flex items-start justify-between border-b-2 border-[#062B33] pb-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#065666]">
                  İzzet Hoca · Yabancı Dil Çalışma Kağıdı
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">{sheetTitle}</h2>
              </div>
              <div className="text-xs text-slate-600 space-y-1 text-right">
                <div>Ad Soyad: ___________________</div>
                <div>Sınıf / No: _______ / _______</div>
              </div>
            </div>

            {sheetType === 'matching' && (
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2.5">
                  <div className="text-xs font-bold uppercase text-slate-500">Sözcükler</div>
                  {generatorPairs.map((p, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-900 flex items-center justify-between"
                    >
                      <span>
                        {i + 1}. {p.word}
                      </span>
                      <span className="text-slate-400 font-normal">( ___ )</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-2.5">
                  <div className="text-xs font-bold uppercase text-slate-500">Anlamlar</div>
                  {shuffledMeanings.map((m, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-lg border border-slate-200 text-sm text-slate-800"
                    >
                      <strong className="mr-2">{String.fromCharCode(65 + i)})</strong>
                      {m.tr}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {sheetType === 'wordsearch' && (
              <div className="space-y-6">
                <div className="grid grid-cols-12 gap-1 max-w-md mx-auto">
                  {wordSearchGrid.flatMap((row, rIdx) =>
                    row.map((letter, cIdx) => (
                      <div
                        key={`${rIdx}-${cIdx}`}
                        className="aspect-square flex items-center justify-center border border-slate-300 rounded text-sm font-bold text-slate-900 tabular-nums"
                      >
                        {letter}
                      </div>
                    ))
                  )}
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-slate-500 mb-2">
                    Bulunacak Kelimeler
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {generatorPairs.map((p, i) => (
                      <div
                        key={i}
                        className="text-xs font-semibold px-2.5 py-1.5 rounded border border-slate-200 text-slate-800"
                      >
                        ☐ {p.word}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {sheetType === 'quiz' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quizItems.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-200 space-y-2">
                    <div className="font-bold text-sm text-slate-900">
                      {idx + 1}. “{item.word}” kelimesinin anlamı hangisidir?
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 text-xs text-slate-700">
                      {item.options.map((opt, oIdx) => (
                        <div key={oIdx}>
                          <strong>{String.fromCharCode(65 + oIdx)})</strong> {opt}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {showKey && (
              <div className="pt-4 border-t border-dashed border-slate-300 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#065666]">
                  Cevap Anahtarı
                </div>
                <div className="flex flex-wrap gap-3 text-xs text-slate-800">
                  {sheetType === 'matching' &&
                    generatorPairs.map((_, idx) => {
                      const letterIdx = shuffledMeanings.findIndex((m) => m.origIdx === idx);
                      return (
                        <span key={idx} className="font-semibold">
                          {idx + 1}-{String.fromCharCode(65 + letterIdx)}
                        </span>
                      );
                    })}
                  {sheetType === 'quiz' &&
                    quizItems.map((item, idx) => {
                      const optIdx = item.options.indexOf(item.answer);
                      return (
                        <span key={idx} className="font-semibold">
                          {idx + 1}-{String.fromCharCode(65 + optIdx)}
                        </span>
                      );
                    })}
                  {sheetType === 'wordsearch' &&
                    generatorPairs.map((p, idx) => (
                      <span key={idx}>
                        <strong>{p.word}</strong>: {p.tr}
                      </span>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'picker' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-[#062B33]">Öğrenci Listesi</h2>
            <p className="text-xs text-slate-500">Her satıra bir öğrenci adı yazın.</p>
            <textarea
              value={namesText}
              onChange={(e) => setNamesText(e.target.value)}
              rows={10}
              className="w-full rounded-xl border border-slate-300 p-3 text-sm text-slate-900 focus:outline-none focus:border-[#065666]"
            />
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (parsedNames.length === 0) return;
                  const chosen = parsedNames[Math.floor(Math.random() * parsedNames.length)];
                  setPickedStudent(chosen);
                  playCorrect();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#065666] hover:bg-[#064E5B] text-white text-sm font-bold"
              >
                <Shuffle className="w-4 h-4" />
                Rastgele Öğrenci Seç
              </button>
              <div className="flex items-center gap-2">
                <select
                  value={groupCount}
                  onChange={(e) => setGroupCount(Number(e.target.value))}
                  className="px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  {[2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} Takım
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    const shuffled = [...parsedNames].sort(() => Math.random() - 0.5);
                    const buckets: string[][] = Array.from({ length: groupCount }, () => []);
                    shuffled.forEach((name, idx) => buckets[idx % groupCount].push(name));
                    setGroups(buckets);
                    playWin();
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#062B33] text-sm font-bold"
                >
                  Takımlara Böl
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl bg-[#062B33] text-white p-8 text-center">
              <div className="text-xs uppercase tracking-widest text-[#FBBF24] font-semibold">
                Seçilen Öğrenci
              </div>
              <div className="mt-3 text-4xl font-black min-h-[48px]">
                {pickedStudent ?? '—'}
              </div>
              <div className="mt-2 text-xs text-cyan-100/75 tabular-nums">
                Listede {parsedNames.length} öğrenci var
              </div>
            </div>

            {groups.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {groups.map((grp, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
                    <div className="text-sm font-extrabold text-[#065666]">Takım {i + 1}</div>
                    <ul className="space-y-1 text-sm text-slate-700">
                      {grp.map((name, idx) => (
                        <li key={idx}>• {name}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'timer' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-8 max-w-2xl mx-auto text-center space-y-6 shadow-sm">
          <div className="inline-flex rounded-xl bg-[#F1F6F8] p-1 gap-1">
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setTimerMode('countdown');
                setSeconds(initialCountdown);
              }}
              className={`px-4 py-2 rounded-lg text-sm font-bold ${
                timerMode === 'countdown' ? 'bg-[#065666] text-white' : 'text-slate-600'
              }`}
            >
              Geri Sayım
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setTimerMode('stopwatch');
                setSeconds(0);
              }}
              className={`px-4 py-2 rounded-lg text-sm font-bold ${
                timerMode === 'stopwatch' ? 'bg-[#065666] text-white' : 'text-slate-600'
              }`}
            >
              Kronometre
            </button>
          </div>

          <div className="text-7xl sm:text-8xl font-black text-[#062B33] tabular-nums tracking-tight">
            {formatClock(seconds)}
          </div>

          {timerMode === 'countdown' && (
            <div className="flex flex-wrap justify-center gap-2">
              {[
                { label: '30 sn', val: 30 },
                { label: '1 dk', val: 60 },
                { label: '3 dk', val: 180 },
                { label: '5 dk', val: 300 },
                { label: '10 dk', val: 600 },
              ].map((p) => (
                <button
                  key={p.val}
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setInitialCountdown(p.val);
                    setSeconds(p.val);
                  }}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-[#F6F8F9] hover:border-[#065666] text-sm font-semibold text-slate-700"
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}

          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#062B33] font-bold"
            >
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {running ? 'Duraklat' : 'Başlat'}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSeconds(timerMode === 'countdown' ? initialCountdown : 0);
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold hover:border-[#065666]"
            >
              <RotateCcw className="w-4 h-4" />
              Sıfırla
            </button>
          </div>
        </div>
      )}

      {activeTab === 'scoreboard' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold text-[#062B33]">Takım Puan Tablosu</h2>
            <div className="flex items-center gap-2">
              {teams.length < 4 && (
                <button
                  type="button"
                  onClick={() =>
                    setTeams((prev) => [
                      ...prev,
                      { name: `Takım ${String.fromCharCode(65 + prev.length)}`, score: 0 },
                    ])
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#065666] text-white text-xs font-bold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Takım Ekle
                </button>
              )}
              <button
                type="button"
                onClick={() => setTeams((prev) => prev.map((t) => ({ ...t, score: 0 })))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Puanları Sıfırla
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {teams.map((team, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 text-center shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={team.name}
                    onChange={(e) =>
                      setTeams((prev) =>
                        prev.map((t, i) => (i === idx ? { ...t, name: e.target.value } : t))
                      )
                    }
                    className="w-full text-center font-extrabold text-[#062B33] bg-[#F6F8F9] rounded-lg px-2 py-1.5 text-sm border border-transparent focus:border-[#065666] focus:outline-none"
                  />
                  {teams.length > 2 && (
                    <button
                      type="button"
                      onClick={() => setTeams((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-slate-400 hover:text-rose-600"
                      aria-label="Takımı sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="text-6xl font-black text-[#065666] tabular-nums">{team.score}</div>

                <div className="grid grid-cols-4 gap-1.5">
                  {[-1, 1, 5, 10].map((delta) => (
                    <button
                      key={delta}
                      type="button"
                      onClick={() =>
                        setTeams((prev) =>
                          prev.map((t, i) =>
                            i === idx ? { ...t, score: Math.max(0, t.score + delta) } : t
                          )
                        )
                      }
                      className={`py-2 rounded-lg text-xs font-extrabold tabular-nums ${
                        delta < 0
                          ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                          : 'bg-[#F59E0B] text-[#062B33] hover:bg-[#D97706]'
                      }`}
                    >
                      {delta > 0 ? `+${delta}` : delta}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'counter' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <h2 className="text-lg font-extrabold text-[#062B33]">Metin Analizi</h2>
            <textarea
              value={counterText}
              onChange={(e) => setCounterText(e.target.value)}
              rows={10}
              placeholder="İngilizce veya Almanca metnini buraya yapıştır..."
              className="w-full rounded-xl border border-slate-300 p-4 text-sm text-slate-900 focus:outline-none focus:border-[#065666]"
            />
          </div>
          <div className="space-y-3">
            {[
              { label: 'Kelime Sayısı', val: textStats.words },
              { label: 'Karakter (Boşluklu)', val: textStats.chars },
              { label: 'Karakter (Boşluksuz)', val: textStats.charsNoSpace },
              { label: 'Cümle Sayısı', val: textStats.sentences },
              { label: 'Okuma Süresi (EN)', val: `${textStats.readSecEn} sn` },
              { label: 'Okuma Süresi (DE)', val: `${textStats.readSecDe} sn` },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white rounded-2xl border border-slate-200 px-5 py-4 flex items-center justify-between"
              >
                <span className="text-sm font-medium text-slate-600">{s.label}</span>
                <span className="text-xl font-black text-[#065666] tabular-nums">{s.val}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'dictation' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-3xl mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold text-[#062B33]">Sesli Okuma & Dikte Aracı</h2>
            <div className="inline-flex rounded-xl bg-[#F1F6F8] p-1 gap-1">
              <button
                type="button"
                onClick={() => setDictLang('en')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold ${
                  dictLang === 'en' ? 'bg-[#065666] text-white' : 'text-slate-600'
                }`}
              >
                İngilizce (EN)
              </button>
              <button
                type="button"
                onClick={() => setDictLang('de')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold ${
                  dictLang === 'de' ? 'bg-[#062B33] text-white' : 'text-slate-600'
                }`}
              >
                Almanca (DE)
              </button>
            </div>
          </div>

          <textarea
            value={dictText}
            onChange={(e) => setDictText(e.target.value)}
            rows={5}
            className="w-full rounded-xl border border-slate-300 p-4 text-sm text-slate-900 focus:outline-none focus:border-[#065666]"
          />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
              <span>Hız: {dictRate.toFixed(2)}x</span>
              <input
                type="range"
                min={0.65}
                max={1.15}
                step={0.05}
                value={dictRate}
                onChange={(e) => setDictRate(Number(e.target.value))}
                className="accent-[#065666]"
              />
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => speakText(dictText, dictLang, dictRate)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#065666] text-white text-sm font-bold hover:bg-[#064E5B]"
              >
                <Volume2 className="w-4 h-4" />
                Sesli Oku
              </button>
              <button
                type="button"
                onClick={stopSpeaking}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-bold"
              >
                Durdur
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'grades' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-2xl mx-auto space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold text-[#062B33]">Ağırlıklı Not Hesaplayıcı</h2>
            <button
              type="button"
              onClick={() =>
                setGradeRows((prev) => [...prev, { label: 'Yeni Etkinlik', score: '80', weight: '20' }])
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#065666] text-white text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5" />
              Satır Ekle
            </button>
          </div>

          <div className="space-y-2.5">
            {gradeRows.map((row, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  value={row.label}
                  onChange={(e) =>
                    setGradeRows((prev) =>
                      prev.map((r, i) => (i === idx ? { ...r, label: e.target.value } : r))
                    )
                  }
                  className="col-span-6 px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={row.score}
                  onChange={(e) =>
                    setGradeRows((prev) =>
                      prev.map((r, i) => (i === idx ? { ...r, score: e.target.value } : r))
                    )
                  }
                  placeholder="Not"
                  className="col-span-3 px-3 py-2 rounded-xl border border-slate-300 text-sm tabular-nums"
                />
                <div className="col-span-2 relative">
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={row.weight}
                    onChange={(e) =>
                      setGradeRows((prev) =>
                        prev.map((r, i) => (i === idx ? { ...r, weight: e.target.value } : r))
                      )
                    }
                    placeholder="%"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm tabular-nums"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setGradeRows((prev) => prev.filter((_, i) => i !== idx))}
                  className="col-span-1 flex justify-center text-slate-400 hover:text-rose-600"
                  aria-label="Sil"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#062B33] text-white p-6 flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-wider text-[#FBBF24] font-semibold">
                Ağırlıklı Ortalama
              </div>
              <div className="text-xs text-cyan-100/80 mt-0.5">
                {weightedAverage >= 85
                  ? 'Takdir seviyesi'
                  : weightedAverage >= 70
                    ? 'Teşekkür seviyesi'
                    : weightedAverage >= 50
                      ? 'Geçer not'
                      : 'Tekrar çalışma önerilir'}
              </div>
            </div>
            <div className="text-4xl font-black text-[#FBBF24] tabular-nums">
              {weightedAverage.toFixed(1)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
