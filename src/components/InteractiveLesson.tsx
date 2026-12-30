import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Headphones,
  Layers,
  Mic,
  PenTool,
  Volume2,
  XCircle,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getExpandedUnitContent } from '../data/expandedLessonContent';
import { speakText, stopSpeaking } from '../lib/audio';
import { playCorrect, playWrong, playWin } from '../lib/soundFx';
import { UnitVocabLab } from './UnitVocabLab';
import type { CurriculumUnit, NodeKind, SchoolStage } from '../types';

interface InteractiveLessonProps {
  unit: CurriculumUnit;
  onExit: () => void;
}

const TABS: { id: NodeKind; label: string; icon: React.ReactNode; xp: number }[] = [
  { id: 'vocab', label: '100+ Kelime', icon: <Layers className="h-4 w-4" />, xp: 25 },
  { id: 'grammar', label: 'Dil Bilgisi', icon: <BookOpen className="h-4 w-4" />, xp: 25 },
  { id: 'reading', label: 'Okuma', icon: <BookOpen className="h-4 w-4" />, xp: 30 },
  { id: 'listening', label: 'Dinleme', icon: <Headphones className="h-4 w-4" />, xp: 30 },
  { id: 'speaking', label: 'Konuşma', icon: <Mic className="h-4 w-4" />, xp: 30 },
  { id: 'writing', label: 'Yazma', icon: <PenTool className="h-4 w-4" />, xp: 35 },
  { id: 'checkpoint', label: 'Sınav', icon: <ClipboardCheck className="h-4 w-4" />, xp: 50 },
];

export const InteractiveLesson: React.FC<InteractiveLessonProps> = ({ unit, onExit }) => {
  const { user, progressMap, saveUnitProgress, markNodeComplete, awardXp } = useAuth();
  const isPrimary = unit.grade <= 4;
  const schoolStage: SchoolStage =
    unit.grade <= 4 ? 'primary' : unit.grade <= 8 ? 'middle' : 'high';
  const trackKey = `school_en_g${unit.grade}`;

  const [activeTab, setActiveTab] = useState<NodeKind>('vocab');
  const [completedTabs, setCompletedTabs] = useState<string[]>(
    progressMap[unit.unitKey]?.completedTabs ?? []
  );

  // Reading quiz state
  const [readingAnswers, setReadingAnswers] = useState<Record<number, number>>({});
  const [readingChecked, setReadingChecked] = useState(false);

  // Listening state
  const [showTranscript, setShowTranscript] = useState(true);
  const [listeningAnswers, setListeningAnswers] = useState<Record<number, number>>({});
  const [listeningChecked, setListeningChecked] = useState(false);

  // Speaking state
  const [activeTaskIdx, setActiveTaskIdx] = useState(0);
  const [showModelSpeaking, setShowModelSpeaking] = useState<Record<number, boolean>>({});
  const [recording, setRecording] = useState(false);
  const [speechText, setSpeechText] = useState('');

  // Writing state
  const [writingDraft, setWritingDraft] = useState('');
  const [showModelWriting, setShowModelWriting] = useState(false);
  const [writingSaved, setWritingSaved] = useState(false);

  // Checkpoint quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const expanded = useMemo(
    () =>
      getExpandedUnitContent({
        unitKey: unit.unitKey,
        title: unit.titleEn,
        titleTr: unit.titleTr,
        lang: 'en',
        level: unit.cefr,
        grammarTopic: unit.grammarTitle,
        seedVocab: unit.vocab.map((v) => ({ word: v.en, tr: v.tr })),
        baseReading: unit.readingText,
        baseDialogue: unit.listeningDialogue.map((d) => ({
          speaker: d.speaker,
          line: d.line,
          tr: d.tr,
        })),
      }),
    [unit]
  );

  const wordCount = useMemo(
    () => writingDraft.trim().split(/\s+/).filter(Boolean).length,
    [writingDraft]
  );

  const markStepDone = async (tab: NodeKind, score = 100) => {
    const tabMeta = TABS.find((t) => t.id === tab);
    const xpReward = tabMeta?.xp ?? 25;
    const isNew = !completedTabs.includes(tab);
    const nextTabs = isNew ? [...completedTabs, tab] : completedTabs;
    setCompletedTabs(nextTabs);

    if (user) {
      await markNodeComplete({
        nodeId: `${unit.unitKey}_${tab}`,
        trackKey,
        stage: schoolStage,
        lang: 'en',
        kind: tab,
        score,
        xpReward: isNew ? xpReward : 0,
      });
      await saveUnitProgress({
        unitKey: unit.unitKey,
        grade: unit.grade,
        completedTabs: nextTabs,
        quizScore: tab === 'checkpoint' ? score : progressMap[unit.unitKey]?.quizScore ?? 0,
        completed: tab === 'checkpoint' || nextTabs.length >= TABS.length,
        xpDelta: isNew ? xpReward : 0,
        lang: 'en',
      });
    }
  };

  const handleSpeakDialogue = () => {
    stopSpeaking();
    const combined = expanded.listeningDialogue
      .map((d) => `${d.speaker}: ${d.line}`)
      .join('. ');
    speakText(combined, 'en-GB', 0.95);
  };

  const handleSpeakDialogueSlow = () => {
    stopSpeaking();
    const combined = expanded.listeningDialogue
      .map((d) => `${d.speaker}: ${d.line}`)
      .join('. ');
    speakText(combined, 'en-GB', 0.72);
  };

  const handleMicPractice = () => {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .webkitSpeechRecognition;
    if (!SpeechRec) {
      setSpeechText('Tarayıcınız ses tanımayı desteklemiyor; cümleyi yüksek sesle okuyup örnek yanıtla karşılaştırabilirsiniz.');
      return;
    }
    const rec = new SpeechRec() as {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
      onend: () => void;
      onerror: () => void;
      start: () => void;
    };
    rec.lang = 'en-GB';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setRecording(true);
    setSpeechText('Dinleniyor...');
    rec.onresult = (e) => {
      const result = e.results?.[0]?.[0]?.transcript || '';
      setSpeechText(result || 'Ses algılanamadı.');
    };
    rec.onerror = () => {
      setSpeechText('Mikrofon izni alınamadı veya ses algılanamadı.');
      setRecording(false);
    };
    rec.onend = () => setRecording(false);
    rec.start();
  };

  const handleCheckQuiz = async () => {
    const questions = expanded.checkpointQuiz;
    let correct = 0;
    questions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.answer) correct++;
    });
    const pct = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 100;
    setQuizScore(pct);
    setQuizSubmitted(true);
    if (pct >= 60) {
      playWin();
      await markStepDone('checkpoint', pct);
    } else {
      playWrong();
    }
  };

  const currentTabIdx = TABS.findIndex((t) => t.id === activeTab);
  const goNextTab = () => {
    if (currentTabIdx < TABS.length - 1) {
      setActiveTab(TABS[currentTabIdx + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors ${
        isPrimary ? 'theme-primary bg-[#fffbf2]' : 'bg-slate-50'
      }`}
    >
      <div className="page-container py-6">
        {/* Header Bar */}
        <div
          className={`mb-6 flex flex-col gap-4 border bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between ${
            isPrimary ? 'rounded-[2rem] border-amber-200' : 'rounded-2xl border-slate-200'
          }`}
        >
          <div className="flex items-start gap-3">
            <button
              onClick={() => {
                stopSpeaking();
                onExit();
              }}
              className={`mt-0.5 border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 ${
                isPrimary ? 'rounded-2xl' : 'rounded-xl'
              }`}
              aria-label="Geri"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wide">
                <span className={isPrimary ? 'text-amber-600' : 'text-indigo-600'}>
                  {unit.grade}. Sınıf · Unit {unit.unitNumber} · {unit.cefr}
                </span>
                <span className="text-slate-300">/</span>
                <span className="text-slate-500">Maarif Model Uyumlu</span>
              </div>
              <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                {unit.titleEn}
              </h1>
              <p className="text-xs text-slate-500">{unit.subTheme}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <span className="font-semibold text-slate-700 tabular-nums">
              {completedTabs.length} / {TABS.length} adım tamamlandı
            </span>
          </div>
        </div>

        {/* Stepper Tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            const done = completedTabs.includes(tab.id);
            return (
              <button
                key={tab.id}
                onClick={() => {
                  stopSpeaking();
                  setActiveTab(tab.id);
                }}
                className={`inline-flex shrink-0 items-center gap-2 border px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition ${
                  isPrimary ? 'rounded-2xl' : 'rounded-xl'
                } ${
                  active
                    ? isPrimary
                      ? 'border-amber-500 bg-amber-500 text-white shadow-sm'
                      : 'border-slate-900 bg-slate-900 text-white shadow-sm'
                    : done
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {done ? <CheckCircle2 className="h-4 w-4" /> : tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div
          className={`border bg-white p-5 shadow-sm sm:p-8 ${
            isPrimary ? 'rounded-[2rem] border-amber-200' : 'rounded-3xl border-slate-200'
          }`}
        >
          {/* 1. VOCAB LAB */}
          {activeTab === 'vocab' && (
            <div className="space-y-6">
              <UnitVocabLab
                unitKey={unit.unitKey}
                topic={unit.titleEn}
                lang="en"
                level={unit.cefr}
                stage={schoolStage}
                seedWords={unit.vocab.map((v) => ({
                  word: v.en,
                  tr: v.tr,
                  pos: v.pos,
                  example: v.example,
                }))}
                theme={isPrimary ? 'primary' : 'default'}
                onXpEarned={(amount) => {
                  if (user) {
                    void awardXp({ amount, stage: schoolStage, lang: 'en', vocabDelta: 1 });
                  }
                }}
              />
              <div className="flex justify-end border-t border-slate-100 pt-5">
                <button
                  onClick={async () => {
                    await markStepDone('vocab', 100);
                    goNextTab();
                  }}
                  className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white transition ${
                    isPrimary
                      ? 'rounded-2xl bg-amber-500 hover:bg-amber-600'
                      : 'rounded-xl bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  Kelime Adımını Tamamla & Dil Bilgisine Geç
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* 2. GRAMMAR */}
          {activeTab === 'grammar' && (
            <div className="space-y-6">
              <div>
                <span className={`text-xs font-bold uppercase tracking-wide ${isPrimary ? 'text-amber-600' : 'text-indigo-600'}`}>
                  Kapsamlı Dil Bilgisi Rehberi
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                  {expanded.grammarGuide.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {expanded.grammarGuide.summary}
                </p>
              </div>

              {/* Formulas */}
              {unit.grammarFormulas.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {unit.grammarFormulas.map((f, i) => (
                    <div
                      key={i}
                      className={`border border-slate-200 bg-slate-50 p-4 font-mono text-sm font-semibold text-slate-800 ${
                        isPrimary ? 'rounded-2xl' : 'rounded-xl'
                      }`}
                    >
                      {f}
                    </div>
                  ))}
                </div>
              )}

              {/* Rules */}
              <div className="space-y-2">
                <h3 className="font-display text-base font-bold text-slate-900">Temel Kurallar</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {expanded.grammarGuide.rules.map((r, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start gap-2.5 border border-slate-100 bg-slate-50/70 p-3 ${
                        isPrimary ? 'rounded-2xl' : 'rounded-xl'
                      }`}
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Structure Table */}
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Biçim</th>
                      <th className="px-4 py-3">Yapı</th>
                      <th className="px-4 py-3">Örnek</th>
                      <th className="px-4 py-3">Türkçe</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {expanded.grammarGuide.table.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/60">
                        <td className="px-4 py-3 font-semibold text-slate-900">{row.form}</td>
                        <td className="px-4 py-3 font-mono text-xs text-slate-700">{row.structure}</td>
                        <td className="px-4 py-3 text-slate-800">
                          <button
                            onClick={() => speakText(row.example, 'en-GB')}
                            className="inline-flex items-center gap-1.5 text-left hover:text-indigo-700"
                          >
                            <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                            {row.example}
                          </button>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{row.tr}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Common Mistakes */}
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  Sık Yapılan Hatalar
                </h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {expanded.grammarGuide.commonMistakes.map((m, i) => (
                    <div
                      key={i}
                      className={`border border-amber-200/80 bg-amber-50/40 p-4 text-sm ${
                        isPrimary ? 'rounded-2xl' : 'rounded-xl'
                      }`}
                    >
                      <p className="text-rose-700 line-through">✗ {m.wrong}</p>
                      <p className="mt-1 font-semibold text-emerald-700">✓ {m.right}</p>
                      <p className="mt-1.5 text-xs text-slate-600">{m.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Extra Examples */}
              <div className="grid gap-2.5 sm:grid-cols-2">
                {expanded.grammarGuide.extraExamples.map((ex, i) => (
                  <button
                    key={i}
                    onClick={() => speakText(ex.text, 'en-GB')}
                    className={`border border-slate-200 p-3.5 text-left transition hover:border-indigo-300 hover:bg-indigo-50/40 ${
                      isPrimary ? 'rounded-2xl' : 'rounded-xl'
                    }`}
                  >
                    <p className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <Volume2 className="h-4 w-4 shrink-0 text-indigo-500" />
                      {ex.text}
                    </p>
                    <p className="mt-1 pl-6 text-xs text-slate-500">{ex.tr}</p>
                  </button>
                ))}
              </div>

              <div className="flex justify-end border-t border-slate-100 pt-5">
                <button
                  onClick={async () => {
                    await markStepDone('grammar', 100);
                    goNextTab();
                  }}
                  className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white transition ${
                    isPrimary
                      ? 'rounded-2xl bg-amber-500 hover:bg-amber-600'
                      : 'rounded-xl bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  Dil Bilgisini Tamamla & Okumaya Geç
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* 3. READING */}
          {activeTab === 'reading' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className={`text-xs font-bold uppercase tracking-wide ${isPrimary ? 'text-amber-600' : 'text-indigo-600'}`}>
                    Reading Comprehension
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                    {expanded.readingTitle}
                  </h2>
                </div>
                <button
                  onClick={() => speakText(expanded.readingParagraphs.join(' '), 'en-GB', 0.92)}
                  className={`inline-flex items-center gap-2 border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 ${
                    isPrimary ? 'rounded-2xl' : 'rounded-xl'
                  }`}
                >
                  <Volume2 className="h-4 w-4" />
                  Metni Sesli Dinle
                </button>
              </div>

              <div
                className={`space-y-4 border border-slate-200 bg-slate-50/60 p-6 text-base leading-relaxed text-slate-800 ${
                  isPrimary ? 'rounded-3xl' : 'rounded-2xl'
                }`}
              >
                {expanded.readingParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Okuduğunu Anlama Soruları
                </h3>
                {expanded.readingQuestions.map((q, idx) => (
                  <div
                    key={idx}
                    className={`border border-slate-200 p-4 ${isPrimary ? 'rounded-2xl' : 'rounded-xl'}`}
                  >
                    <p className="font-semibold text-slate-900">
                      {idx + 1}. {q.q}
                    </p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => {
                        const selected = readingAnswers[idx] === optIdx;
                        const isRight = optIdx === q.answer;
                        let cls = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
                        if (readingChecked) {
                          if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                          else if (selected) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                        } else if (selected) {
                          cls = isPrimary
                            ? 'border-amber-500 bg-amber-50 text-amber-900'
                            : 'border-indigo-600 bg-indigo-50 text-indigo-900';
                        }
                        return (
                          <button
                            key={optIdx}
                            onClick={() => {
                              if (readingChecked) return;
                              setReadingAnswers((prev) => ({ ...prev, [idx]: optIdx }));
                            }}
                            className={`border px-3.5 py-2.5 text-left text-sm font-medium transition ${
                              isPrimary ? 'rounded-2xl' : 'rounded-xl'
                            } ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {readingChecked && (
                      <p className="mt-2.5 text-xs text-slate-600">
                        {readingAnswers[idx] === q.answer ? '✓ Doğru: ' : 'Açıklama: '}
                        {q.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <button
                  onClick={() => {
                    setReadingChecked(true);
                    let score = 0;
                    expanded.readingQuestions.forEach((q, i) => {
                      if (readingAnswers[i] === q.answer) score++;
                    });
                    if (score === expanded.readingQuestions.length) playCorrect();
                  }}
                  className={`border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 ${
                    isPrimary ? 'rounded-2xl' : 'rounded-xl'
                  }`}
                >
                  Cevapları Kontrol Et
                </button>
                <button
                  onClick={async () => {
                    await markStepDone('reading', 100);
                    goNextTab();
                  }}
                  className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white transition ${
                    isPrimary
                      ? 'rounded-2xl bg-amber-500 hover:bg-amber-600'
                      : 'rounded-xl bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  Okumayı Tamamla & Dinlemeye Geç
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* 4. LISTENING */}
          {activeTab === 'listening' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className={`text-xs font-bold uppercase tracking-wide ${isPrimary ? 'text-amber-600' : 'text-indigo-600'}`}>
                    Listening Comprehension
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                    {expanded.listeningTitle}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleSpeakDialogue}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white ${
                      isPrimary
                        ? 'rounded-2xl bg-amber-500 hover:bg-amber-600'
                        : 'rounded-xl bg-indigo-600 hover:bg-indigo-700'
                    }`}
                  >
                    <Headphones className="h-4 w-4" />
                    Normal Hızda Dinle
                  </button>
                  <button
                    onClick={handleSpeakDialogueSlow}
                    className={`inline-flex items-center gap-2 border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 ${
                      isPrimary ? 'rounded-2xl' : 'rounded-xl'
                    }`}
                  >
                    Yavaş Dinle (0.72x)
                  </button>
                  <button
                    onClick={() => setShowTranscript((v) => !v)}
                    className={`border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 ${
                      isPrimary ? 'rounded-2xl' : 'rounded-xl'
                    }`}
                  >
                    {showTranscript ? 'Metni Gizle' : 'Metni Göster'}
                  </button>
                </div>
              </div>

              {showTranscript && (
                <div className="space-y-2.5">
                  {expanded.listeningDialogue.map((line, i) => (
                    <button
                      key={i}
                      onClick={() => speakText(line.line, 'en-GB')}
                      className={`flex w-full items-start gap-3 border border-slate-200 bg-slate-50/60 p-4 text-left transition hover:border-indigo-300 hover:bg-indigo-50/30 ${
                        isPrimary ? 'rounded-2xl' : 'rounded-xl'
                      }`}
                    >
                      <span className="shrink-0 font-display text-xs font-bold uppercase text-indigo-700">
                        {line.speaker}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-slate-900">{line.line}</p>
                        {line.tr && <p className="mt-1 text-xs text-slate-500">{line.tr}</p>}
                      </div>
                      <Volume2 className="h-4 w-4 shrink-0 text-slate-400" />
                    </button>
                  ))}
                </div>
              )}

              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold text-slate-900">Dinleme Soruları</h3>
                {expanded.listeningQuestions.map((q, idx) => (
                  <div
                    key={idx}
                    className={`border border-slate-200 p-4 ${isPrimary ? 'rounded-2xl' : 'rounded-xl'}`}
                  >
                    <p className="font-semibold text-slate-900">
                      {idx + 1}. {q.q}
                    </p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => {
                        const selected = listeningAnswers[idx] === optIdx;
                        const isRight = optIdx === q.answer;
                        let cls = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
                        if (listeningChecked) {
                          if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                          else if (selected) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                        } else if (selected) {
                          cls = isPrimary
                            ? 'border-amber-500 bg-amber-50 text-amber-900'
                            : 'border-indigo-600 bg-indigo-50 text-indigo-900';
                        }
                        return (
                          <button
                            key={optIdx}
                            onClick={() => {
                              if (listeningChecked) return;
                              setListeningAnswers((prev) => ({ ...prev, [idx]: optIdx }));
                            }}
                            className={`border px-3.5 py-2.5 text-left text-sm font-medium transition ${
                              isPrimary ? 'rounded-2xl' : 'rounded-xl'
                            } ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {listeningChecked && (
                      <p className="mt-2.5 text-xs text-slate-600">{q.explanation}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <button
                  onClick={() => setListeningChecked(true)}
                  className={`border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 ${
                    isPrimary ? 'rounded-2xl' : 'rounded-xl'
                  }`}
                >
                  Cevapları Kontrol Et
                </button>
                <button
                  onClick={async () => {
                    await markStepDone('listening', 100);
                    goNextTab();
                  }}
                  className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white transition ${
                    isPrimary
                      ? 'rounded-2xl bg-amber-500 hover:bg-amber-600'
                      : 'rounded-xl bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  Dinlemeyi Tamamla & Konuşmaya Geç
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* 5. SPEAKING */}
          {activeTab === 'speaking' && (
            <div className="space-y-6">
              <div>
                <span className={`text-xs font-bold uppercase tracking-wide ${isPrimary ? 'text-amber-600' : 'text-indigo-600'}`}>
                  Speaking & Roleplay Studio
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                  Konuşma ve Rol Yapma Görevleri
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {expanded.speakingTasks.map((t, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTaskIdx(i)}
                    className={`border px-3.5 py-2 text-xs font-bold transition ${
                      isPrimary ? 'rounded-2xl' : 'rounded-xl'
                    } ${
                      activeTaskIdx === i
                        ? isPrimary
                          ? 'border-amber-500 bg-amber-500 text-white'
                          : 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    Görev {i + 1}: {t.title}
                  </button>
                ))}
              </div>

              {expanded.speakingTasks[activeTaskIdx] && (() => {
                const task = expanded.speakingTasks[activeTaskIdx];
                return (
                  <div
                    className={`space-y-5 border border-slate-200 bg-slate-50/50 p-6 ${
                      isPrimary ? 'rounded-3xl' : 'rounded-2xl'
                    }`}
                  >
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        {task.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">{task.scenario}</p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-slate-200 bg-white p-4">
                        <span className="text-xs font-bold uppercase text-indigo-600">Rol A</span>
                        <p className="mt-1 text-sm text-slate-700">{task.roleA}</p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-white p-4">
                        <span className="text-xs font-bold uppercase text-emerald-600">Rol B</span>
                        <p className="mt-1 text-sm text-slate-700">{task.roleB}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase text-slate-500">Anahtar Kalıplar</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {task.keyPhrases.map((phrase, pi) => (
                          <button
                            key={pi}
                            onClick={() => speakText(phrase, 'en-GB')}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-indigo-50"
                          >
                            <Volume2 className="h-3.5 w-3.5 text-indigo-500" />
                            {phrase}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3.5 text-xs text-sky-900">
                      <Sparkles className="mr-1.5 inline h-3.5 w-3.5" />
                      <strong>İpucu:</strong> {task.tip}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={handleMicPractice}
                        disabled={recording}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white ${
                          isPrimary
                            ? 'rounded-2xl bg-sky-500 hover:bg-sky-600'
                            : 'rounded-xl bg-slate-900 hover:bg-slate-800'
                        }`}
                      >
                        <Mic className="h-4 w-4" />
                        {recording ? 'Dinleniyor...' : 'Mikrofonla Prova Yap'}
                      </button>
                      <button
                        onClick={() =>
                          setShowModelSpeaking((p) => ({
                            ...p,
                            [activeTaskIdx]: !p[activeTaskIdx],
                          }))
                        }
                        className={`border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 ${
                          isPrimary ? 'rounded-2xl' : 'rounded-xl'
                        }`}
                      >
                        {showModelSpeaking[activeTaskIdx] ? 'Örnek Yanıtı Gizle' : 'Örnek Yanıtı Gör'}
                      </button>
                    </div>

                    {speechText && (
                      <div className="rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
                        <span className="font-semibold text-slate-500">Algılanan: </span>
                        {speechText}
                      </div>
                    )}

                    {showModelSpeaking[activeTaskIdx] && (
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold uppercase text-emerald-800">
                            Örnek Yanıt
                          </span>
                          <button
                            onClick={() => speakText(task.modelAnswer, 'en-GB')}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:underline"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                            Dinle
                          </button>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-emerald-950">
                          {task.modelAnswer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })()}

              <div className="flex justify-end border-t border-slate-100 pt-5">
                <button
                  onClick={async () => {
                    await markStepDone('speaking', 100);
                    goNextTab();
                  }}
                  className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white transition ${
                    isPrimary
                      ? 'rounded-2xl bg-amber-500 hover:bg-amber-600'
                      : 'rounded-xl bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  Konuşmayı Tamamla & Yazmaya Geç
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* 6. WRITING */}
          {activeTab === 'writing' && (
            <div className="space-y-6">
              <div>
                <span className={`text-xs font-bold uppercase tracking-wide ${isPrimary ? 'text-amber-600' : 'text-indigo-600'}`}>
                  Guided Writing Workshop
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                  {expanded.writingWorkshop.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600">{expanded.writingWorkshop.prompt}</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                  <h3 className="text-xs font-bold uppercase text-slate-500">Yazım Planı</h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                    {expanded.writingWorkshop.outline.map((step, i) => (
                      <li key={i}>
                        {i + 1}. {step}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                  <h3 className="text-xs font-bold uppercase text-slate-500">Kullanabileceğin Bağlaçlar</h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {expanded.writingWorkshop.connectors.map((c, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setWritingDraft((prev) => `${prev}${prev ? ' ' : ''}${c} `)}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-indigo-50"
                      >
                        + {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-600">
                    Hedef: En az {expanded.writingWorkshop.minWords} kelime
                  </span>
                  <span
                    className={`font-bold tabular-nums ${
                      wordCount >= expanded.writingWorkshop.minWords
                        ? 'text-emerald-700'
                        : 'text-slate-500'
                    }`}
                  >
                    {wordCount} kelime
                  </span>
                </div>
                <textarea
                  value={writingDraft}
                  onChange={(e) => {
                    setWritingDraft(e.target.value);
                    setWritingSaved(false);
                  }}
                  rows={7}
                  placeholder="Write your paragraph here..."
                  className={`w-full border border-slate-300 bg-white p-4 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 ${
                    isPrimary ? 'rounded-2xl' : 'rounded-xl'
                  }`}
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setShowModelWriting((v) => !v)}
                  className={`border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 ${
                    isPrimary ? 'rounded-2xl' : 'rounded-xl'
                  }`}
                >
                  {showModelWriting ? 'Örnek Metni Gizle' : 'Örnek Metni İncele'}
                </button>
                <button
                  onClick={async () => {
                    setWritingSaved(true);
                    await markStepDone('writing', 100);
                  }}
                  className={`border border-emerald-300 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 ${
                    isPrimary ? 'rounded-2xl' : 'rounded-xl'
                  }`}
                >
                  Taslağı Kaydet & XP Kazan
                </button>
                {writingSaved && (
                  <span className="text-xs font-semibold text-emerald-700">✓ Kaydedildi!</span>
                )}
              </div>

              {showModelWriting && (
                <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4">
                  <p className="text-xs font-bold uppercase text-indigo-700">Örnek Yazı</p>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-800">
                    {expanded.writingWorkshop.modelText}
                  </p>
                </div>
              )}

              <div className="flex justify-end border-t border-slate-100 pt-5">
                <button
                  onClick={async () => {
                    await markStepDone('writing', 100);
                    goNextTab();
                  }}
                  className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white transition ${
                    isPrimary
                      ? 'rounded-2xl bg-amber-500 hover:bg-amber-600'
                      : 'rounded-xl bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  Yazmayı Tamamla & Ünite Sınavına Geç
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* 7. CHECKPOINT QUIZ */}
          {activeTab === 'checkpoint' && (
            <div className="space-y-6">
              <div>
                <span className={`text-xs font-bold uppercase tracking-wide ${isPrimary ? 'text-amber-600' : 'text-indigo-600'}`}>
                  Mastery Checkpoint
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                  Ünite Sonu Değerlendirme Sınavı
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  %60 ve üzeri başarı sağlayarak bu üniteyi tamamla ve +50 XP kazan.
                </p>
              </div>

              {quizSubmitted && (
                <div
                  className={`flex items-center justify-between gap-4 border p-5 ${
                    isPrimary ? 'rounded-2xl' : 'rounded-xl'
                  } ${
                    quizScore >= 60
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-amber-300 bg-amber-50 text-amber-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {quizScore >= 60 ? (
                      <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                    ) : (
                      <XCircle className="h-6 w-6 text-amber-600" />
                    )}
                    <div>
                      <p className="font-display text-lg font-bold tabular-nums">
                        Skorun: %{quizScore}
                      </p>
                      <p className="text-xs">
                        {quizScore >= 60
                          ? 'Harika! Ünite tamamlandı ve bir sonraki ünite ağacında ilerlemeye hazırsın.'
                          : 'Birkaç soruyu tekrar gözden geçirip yeniden deneyebilirsin.'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {expanded.checkpointQuiz.map((q, idx) => (
                  <div
                    key={idx}
                    className={`border border-slate-200 p-5 ${isPrimary ? 'rounded-2xl' : 'rounded-xl'}`}
                  >
                    <p className="font-semibold text-slate-900">
                      {idx + 1}. {q.q}
                    </p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => {
                        const selected = quizAnswers[idx] === optIdx;
                        const isRight = optIdx === q.answer;
                        let cls = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
                        if (quizSubmitted) {
                          if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                          else if (selected) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                        } else if (selected) {
                          cls = isPrimary
                            ? 'border-amber-500 bg-amber-50 text-amber-900'
                            : 'border-indigo-600 bg-indigo-50 text-indigo-900';
                        }
                        return (
                          <button
                            key={optIdx}
                            onClick={() => {
                              if (quizSubmitted) return;
                              setQuizAnswers((prev) => ({ ...prev, [idx]: optIdx }));
                            }}
                            className={`border px-4 py-3 text-left text-sm font-medium transition ${
                              isPrimary ? 'rounded-2xl' : 'rounded-xl'
                            } ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="mt-2.5 text-xs text-slate-600">{q.explanation}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                {!quizSubmitted ? (
                  <button
                    onClick={handleCheckQuiz}
                    className={`inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white transition ${
                      isPrimary
                        ? 'rounded-2xl bg-amber-500 hover:bg-amber-600'
                        : 'rounded-xl bg-indigo-600 hover:bg-indigo-700'
                    }`}
                  >
                    <ClipboardCheck className="h-4 w-4" />
                    Sınavı Bitir & Değerlendir
                  </button>
                ) : (
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => {
                        setQuizSubmitted(false);
                        setQuizAnswers({});
                      }}
                      className={`border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 ${
                        isPrimary ? 'rounded-2xl' : 'rounded-xl'
                      }`}
                    >
                      Tekrar Çöz
                    </button>
                    <button
                      onClick={onExit}
                      className={`px-6 py-2.5 text-sm font-bold text-white ${
                        isPrimary
                          ? 'rounded-2xl bg-amber-500 hover:bg-amber-600'
                          : 'rounded-xl bg-slate-900 hover:bg-slate-800'
                      }`}
                    >
                      Ünite Ağacına Dön
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
