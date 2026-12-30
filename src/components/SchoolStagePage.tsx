import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  FileText,
  GraduationCap,
  HelpCircle,
  Languages,
  MessageSquare,
  Mic,
  PenTool,
  Sparkles,
  Target,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  GERMAN_SCHOOL_UNITS,
  SCHOOL_STAGE_META,
  type GermanSchoolUnit,
  type SchoolStageId,
} from '../data/germanSchoolData';
import { getExpandedUnitContent } from '../data/expandedLessonContent';
import { useAuth } from '../context/AuthContext';
import { speakGerman, stopSpeaking } from '../lib/audio';
import { ProgressionTree } from './ProgressionTree';
import { UnitVocabLab } from './UnitVocabLab';
import { LeaderboardWidget } from './LeaderboardWidget';
import type { GradeLevel, NodeKind, SkillNode } from '../types';

interface SchoolStagePageProps {
  stage: SchoolStageId;
  onSelectEnglishGrade: (grade: number) => void;
}

type GermanTab =
  | 'vocab'
  | 'grammar'
  | 'reading'
  | 'listening'
  | 'speaking'
  | 'writing'
  | 'checkpoint';

const GERMAN_NODE_STEPS: {
  kind: NodeKind;
  labelTr: string;
  xp: number;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { kind: 'vocab', labelTr: 'Kelime Lab', xp: 20, icon: Sparkles },
  { kind: 'grammar', labelTr: 'Dil Bilgisi', xp: 20, icon: BookOpen },
  { kind: 'reading', labelTr: 'Okuma', xp: 25, icon: FileText },
  { kind: 'listening', labelTr: 'Dinleme', xp: 25, icon: Volume2 },
  { kind: 'speaking', labelTr: 'Konuşma', xp: 25, icon: Mic },
  { kind: 'writing', labelTr: 'Yazma', xp: 30, icon: PenTool },
  { kind: 'checkpoint', labelTr: 'Ünite Sınavı', xp: 40, icon: Trophy },
];

export const SchoolStagePage: React.FC<SchoolStagePageProps> = ({
  stage,
  onSelectEnglishGrade,
}) => {
  const meta = SCHOOL_STAGE_META[stage];
  const isPrimary = stage === 'primary';
  const { nodeProgressMap, markNodeComplete, awardXp } = useAuth();

  const [selectedLang, setSelectedLang] = useState<'en' | 'de'>('en');
  const [selectedGrade, setSelectedGrade] = useState<number>(meta.grades[0]);
  const [activeUnit, setActiveUnit] = useState<GermanSchoolUnit | null>(null);
  const [activeTab, setActiveTab] = useState<GermanTab>('vocab');

  const [readingAnswers, setReadingAnswers] = useState<Record<number, number>>({});
  const [listeningAnswers, setListeningAnswers] = useState<Record<number, number>>({});
  const [checkpointAnswers, setCheckpointAnswers] = useState<Record<number, number>>({});
  const [showCheckpointResult, setShowCheckpointResult] = useState(false);
  const [writingDraft, setWritingDraft] = useState('');
  const [showWritingModel, setShowWritingModel] = useState(false);
  const [showDialogueTr, setShowDialogueTr] = useState(true);
  const [completingNode, setCompletingNode] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  useEffect(() => {
    setSelectedGrade(meta.grades[0]);
    setActiveUnit(null);
    setActiveTab('vocab');
    stopSpeaking();
  }, [stage, meta.grades]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    setReadingAnswers({});
    setListeningAnswers({});
    setCheckpointAnswers({});
    setShowCheckpointResult(false);
    setWritingDraft('');
    setShowWritingModel(false);
    setFeedbackMsg(null);
    stopSpeaking();
  }, [activeUnit?.id]);

  const gradeUnits = useMemo(
    () =>
      GERMAN_SCHOOL_UNITS.filter(
        (u) => u.stage === stage && u.grade === selectedGrade
      ).sort((a, b) => a.unitNumber - b.unitNumber),
    [stage, selectedGrade]
  );

  const germanNodes: SkillNode[] = useMemo(() => {
    const list: SkillNode[] = [];
    let order = 1;
    const trackKey = `de-grade-${selectedGrade}`;
    for (const unit of gradeUnits) {
      for (const step of GERMAN_NODE_STEPS) {
        list.push({
          id: `${trackKey}__${unit.id}__${step.kind}`,
          trackKey,
          order: order++,
          unitNumber: unit.unitNumber,
          unitTitle: unit.titleDe,
          title: step.labelTr,
          subtitle: `${unit.unitNumber}. Ünite · ${unit.titleDe}`,
          kind: step.kind,
          xpReward: step.xp,
          lang: 'de',
          stage,
          grade: selectedGrade as GradeLevel,
          targetTab: step.kind,
        });
      }
    }
    return list;
  }, [gradeUnits, selectedGrade, stage]);

  const expandedContent = useMemo(() => {
    if (!activeUnit) return null;
    return getExpandedUnitContent({
      unitKey: activeUnit.id,
      title: activeUnit.titleDe,
      lang: 'de',
      level: `${activeUnit.grade}. Klasse`,
      grammarTopic: activeUnit.grammarNoteTr,
      seedVocab: activeUnit.vocab.map((v) => ({ word: v.de, tr: v.tr })),
      baseDialogue: activeUnit.dialogue.map((d) => ({
        speaker: d.speaker,
        line: d.textDe,
      })),
    });
  }, [activeUnit]);

  const combinedCheckpointQuiz = useMemo(() => {
    if (!activeUnit || !expandedContent) return [];
    const base = activeUnit.quiz.map((q) => ({
      q: q.q,
      options: q.options,
      answer: q.answer,
      explanation: q.explanationTr,
    }));
    const existingPrompts = new Set(base.map((q) => q.q.trim().toLowerCase()));
    const extra = expandedContent.checkpointQuiz.filter(
      (q) => !existingPrompts.has(q.q.trim().toLowerCase())
    );
    return [...base, ...extra];
  }, [activeUnit, expandedContent]);

  const completedNodesCount = useMemo(
    () =>
      germanNodes.filter((n) => Boolean(nodeProgressMap[n.id]?.completed))
        .length,
    [germanNodes, nodeProgressMap]
  );

  const handleSelectNode = (node: SkillNode) => {
    const found = gradeUnits.find((u) => node.id.includes(`__${u.id}__`));
    if (!found) return;
    setActiveUnit(found);
    setActiveTab((node.targetTab as GermanTab) || 'vocab');
  };

  const getNodeForCurrentTab = (kind: NodeKind): SkillNode | undefined => {
    if (!activeUnit) return undefined;
    return germanNodes.find((n) =>
      n.id.endsWith(`__${activeUnit.id}__${kind}`)
    );
  };

  const handleCompleteStep = async (kind: NodeKind, score = 100) => {
    const node = getNodeForCurrentTab(kind);
    if (!node) return;
    setCompletingNode(node.id);
    try {
      await markNodeComplete({
        nodeId: node.id,
        trackKey: node.trackKey,
        stage,
        lang: 'de',
        kind,
        score,
        xpReward: node.xpReward,
      });
      setFeedbackMsg(
        `Harika! "${node.title}" adımı tamamlandı ve +${node.xpReward} XP kazandın.`
      );
    } finally {
      setCompletingNode(null);
    }
  };

  const playFullDialogue = () => {
    if (!expandedContent) return;
    const text = expandedContent.listeningDialogue
      .map((turn) => turn.line)
      .join('. ');
    speakGerman(text, 0.92);
  };

  const wordCount = writingDraft
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const checkpointScorePct = useMemo(() => {
    if (combinedCheckpointQuiz.length === 0) return 0;
    let correct = 0;
    combinedCheckpointQuiz.forEach((q, idx) => {
      if (checkpointAnswers[idx] === q.answer) correct += 1;
    });
    return Math.round((correct / combinedCheckpointQuiz.length) * 100);
  }, [combinedCheckpointQuiz, checkpointAnswers]);

  const cardClass = isPrimary
    ? 'bg-white border-2 border-amber-200 rounded-3xl shadow-sm'
    : 'bg-white border border-slate-200 rounded-2xl shadow-sm';

  const primaryBtnClass = isPrimary
    ? 'bg-amber-500 hover:bg-amber-600 text-white rounded-2xl font-bold shadow-sm'
    : 'bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold';

  const activeTabBtnClass = isPrimary
    ? 'bg-sky-500 text-white rounded-2xl shadow-sm'
    : 'bg-indigo-600 text-white rounded-xl shadow-sm';

  const inactiveTabBtnClass = isPrimary
    ? 'bg-amber-50 text-amber-900 hover:bg-amber-100 rounded-2xl border border-amber-200'
    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl';

  return (
    <div
      className={`min-h-screen ${
        isPrimary
          ? 'theme-primary bg-gradient-to-b from-amber-50 via-sky-50/40 to-white'
          : 'bg-slate-50'
      }`}
    >
      <div className="page-container py-8 space-y-8">
        {/* Header Hero */}
        <section
          className={`${
            isPrimary
              ? 'bg-gradient-to-r from-amber-400 via-orange-400 to-sky-400 text-white rounded-[2rem] p-6 sm:p-8 shadow-md'
              : 'bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm'
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide uppercase">
                <span
                  className={
                    isPrimary
                      ? 'text-white/95'
                      : 'text-indigo-700'
                  }
                >
                  {meta.rangeLabelTr}
                </span>
                <span className={isPrimary ? 'text-white/70' : 'text-slate-300'}>
                  ·
                </span>
                <span className={isPrimary ? 'text-white/95' : 'text-slate-600'}>
                  Maarif Model Uyumlu
                </span>
              </div>
              <h1
                className={`text-3xl sm:text-4xl font-extrabold tracking-tight text-balance ${
                  isPrimary ? 'text-white' : 'text-slate-900'
                }`}
              >
                {meta.labelTr} Yabancı Dil Merkezi
              </h1>
              <p
                className={`text-base sm:text-lg leading-relaxed ${
                  isPrimary ? 'text-white/95' : 'text-slate-600'
                }`}
              >
                {meta.descriptionTr}
              </p>
            </div>

            {/* Language Switcher */}
            <div
              className={`inline-flex p-1.5 shrink-0 ${
                isPrimary
                  ? 'bg-white/25 backdrop-blur rounded-3xl border border-white/40'
                  : 'bg-slate-100 rounded-2xl border border-slate-200'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedLang('en');
                  setActiveUnit(null);
                  stopSpeaking();
                }}
                className={`flex items-center gap-2 px-5 py-2.5 text-sm font-bold transition whitespace-nowrap ${
                  isPrimary ? 'rounded-2xl' : 'rounded-xl'
                } ${
                  selectedLang === 'en'
                    ? isPrimary
                      ? 'bg-white text-amber-700 shadow-sm'
                      : 'bg-white text-slate-900 shadow-sm'
                    : isPrimary
                    ? 'text-white hover:bg-white/15'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Languages className="w-4 h-4" />
                İngilizce
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedLang('de');
                  setActiveUnit(null);
                  stopSpeaking();
                }}
                className={`flex items-center gap-2 px-5 py-2.5 text-sm font-bold transition whitespace-nowrap ${
                  isPrimary ? 'rounded-2xl' : 'rounded-xl'
                } ${
                  selectedLang === 'de'
                    ? isPrimary
                      ? 'bg-white text-sky-700 shadow-sm'
                      : 'bg-white text-slate-900 shadow-sm'
                    : isPrimary
                    ? 'text-white hover:bg-white/15'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                Almanca
              </button>
            </div>
          </div>
        </section>

        {/* Main Content Grid with Inline Leaderboard */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          <div className="xl:col-span-8 space-y-6">
            {selectedLang === 'en' ? (
              /* ENGLISH GRADE SELECTION */
              <section className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <h2
                      className={`text-xl font-bold ${
                        isPrimary ? 'text-amber-950' : 'text-slate-900'
                      }`}
                    >
                      İngilizce Sınıfını Seç
                    </h2>
                    <p
                      className={`text-sm ${
                        isPrimary ? 'text-amber-900/80' : 'text-slate-600'
                      }`}
                    >
                      Her sınıf kendi ilerleme ağacını, 100+ kelimelik ünite
                      laboratuvarını ve 4 beceri etkinliğini içerir.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {meta.grades.map((grade, idx) => {
                    const accentStyles = isPrimary
                      ? [
                          'border-amber-200 hover:border-amber-400 bg-gradient-to-br from-amber-50 to-white',
                          'border-sky-200 hover:border-sky-400 bg-gradient-to-br from-sky-50 to-white',
                          'border-emerald-200 hover:border-emerald-400 bg-gradient-to-br from-emerald-50 to-white',
                        ][idx % 3]
                      : 'border-slate-200 hover:border-indigo-400 bg-white';
                    return (
                      <button
                        key={grade}
                        type="button"
                        onClick={() => onSelectEnglishGrade(grade)}
                        className={`group text-left p-6 border-2 transition hover:-translate-y-0.5 hover:shadow-md ${
                          isPrimary ? 'rounded-3xl' : 'rounded-2xl'
                        } ${accentStyles}`}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span
                            className={`text-2xl font-extrabold tabular-nums ${
                              isPrimary ? 'text-amber-600' : 'text-indigo-600'
                            }`}
                          >
                            {grade}. Sınıf
                          </span>
                          <ChevronRight
                            className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${
                              isPrimary ? 'text-amber-500' : 'text-slate-400'
                            }`}
                          />
                        </div>
                        <p className="text-sm font-semibold text-slate-900 mb-1">
                          İngilizce İlerleme Ağacı
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Kelime Lab (100+ kelime), Dil Bilgisi, Okuma, Dinleme,
                          Konuşma, Yazma ve Ünite Sınavı.
                        </p>
                      </button>
                    );
                  })}
                </div>
              </section>
            ) : !activeUnit ? (
              /* GERMAN PROGRESSION TREE VIEW */
              <section className="space-y-6">
                <div className={`${cardClass} p-5`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {meta.grades.map((grade) => {
                        const active = grade === selectedGrade;
                        return (
                          <button
                            key={grade}
                            type="button"
                            onClick={() => setSelectedGrade(grade)}
                            className={`px-4 py-2 text-sm font-bold transition whitespace-nowrap ${
                              active ? activeTabBtnClass : inactiveTabBtnClass
                            }`}
                          >
                            {grade}. Sınıf Almanca
                          </button>
                        );
                      })}
                    </div>
                    <div className="text-sm font-semibold text-slate-600 tabular-nums">
                      İlerleme: {completedNodesCount} / {germanNodes.length} adım
                    </div>
                  </div>
                </div>

                {gradeUnits.length === 0 ? (
                  <div className={`${cardClass} p-8 text-center text-slate-600`}>
                    Bu sınıf seviyesi için Almanca üniteleri hazırlanıyor.
                  </div>
                ) : (
                  <>
                    {/* Quick Unit Jump List */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {gradeUnits.map((unit) => {
                        const doneInUnit = GERMAN_NODE_STEPS.filter((step) =>
                          Boolean(
                            nodeProgressMap[
                              `de-grade-${selectedGrade}__${unit.id}__${step.kind}`
                            ]?.completed
                          )
                        ).length;
                        return (
                          <button
                            key={unit.id}
                            type="button"
                            onClick={() => {
                              setActiveUnit(unit);
                              setActiveTab('vocab');
                            }}
                            className={`${cardClass} p-4 text-left hover:shadow-md transition flex items-center justify-between gap-3`}
                          >
                            <div className="min-w-0">
                              <p
                                className={`text-xs font-bold uppercase tracking-wide ${
                                  isPrimary
                                    ? 'text-sky-600'
                                    : 'text-indigo-600'
                                }`}
                              >
                                {unit.unitNumber}. Ünite
                              </p>
                              <p className="font-bold text-slate-900 truncate">
                                {unit.titleDe}
                              </p>
                              <p className="text-xs text-slate-600 truncate">
                                {unit.focusTr}
                              </p>
                            </div>
                            <span className="text-xs font-bold text-slate-600 tabular-nums shrink-0">
                              {doneInUnit}/{GERMAN_NODE_STEPS.length}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <ProgressionTree
                      nodes={germanNodes}
                      progressMap={nodeProgressMap}
                      onSelectNode={handleSelectNode}
                      title={`${selectedGrade}. Sınıf Almanca İlerleme Ağacı`}
                      subtitle="Her ünitedeki 7 adımı sırayla tamamla, XP kazan ve bir sonraki konunun kilidini aç."
                      theme={isPrimary ? 'primary' : 'default'}
                    />
                  </>
                )}
              </section>
            ) : (
              /* ACTIVE GERMAN UNIT DETAIL */
              <section className="space-y-6">
                <div className={`${cardClass} p-6 space-y-5`}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveUnit(null);
                        stopSpeaking();
                      }}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold transition ${
                        isPrimary
                          ? 'bg-amber-100 text-amber-900 hover:bg-amber-200 rounded-2xl'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl'
                      }`}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Ağaca Dön
                    </button>
                    <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      {activeUnit.grade}. Klasse · {activeUnit.unitNumber}.
                      Ünite
                    </span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {activeUnit.titleDe}
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      {activeUnit.focusTr}
                    </p>
                  </div>

                  {/* 7 Tabs */}
                  <div className="flex flex-wrap gap-2">
                    {GERMAN_NODE_STEPS.map((step) => {
                      const Icon = step.icon;
                      const isCurrent = activeTab === step.kind;
                      const nodeDone = Boolean(
                        nodeProgressMap[
                          `de-grade-${selectedGrade}__${activeUnit.id}__${step.kind}`
                        ]?.completed
                      );
                      return (
                        <button
                          key={step.kind}
                          type="button"
                          onClick={() => {
                            setActiveTab(step.kind);
                            setFeedbackMsg(null);
                            stopSpeaking();
                          }}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold transition whitespace-nowrap ${
                            isCurrent ? activeTabBtnClass : inactiveTabBtnClass
                          }`}
                        >
                          {nodeDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          ) : (
                            <Icon className="w-4 h-4 shrink-0" />
                          )}
                          {step.labelTr}
                        </button>
                      );
                    })}
                  </div>

                  {feedbackMsg && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-sm font-medium flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      {feedbackMsg}
                    </div>
                  )}
                </div>

                {/* Tab Body */}
                {activeTab === 'vocab' && (
                  <div className="space-y-4">
                    <UnitVocabLab
                      unitKey={activeUnit.id}
                      topic={activeUnit.titleDe}
                      lang="de"
                      level={`${activeUnit.grade}. Klasse`}
                      stage={stage}
                      seedWords={activeUnit.vocab.map((v) => ({
                        word: v.de,
                        tr: v.tr,
                        example: v.exampleDe,
                      }))}
                      theme={isPrimary ? 'primary' : 'default'}
                      onXpEarned={(amount) =>
                        awardXp({
                          amount,
                          stage,
                          lang: 'de',
                          vocabDelta: 1,
                        })
                      }
                    />
                    <div className="flex justify-end">
                      <button
                        type="button"
                        disabled={Boolean(completingNode)}
                        onClick={() => handleCompleteStep('vocab', 100)}
                        className={`px-5 py-2.5 text-sm inline-flex items-center gap-2 transition ${primaryBtnClass}`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Kelime Adımını Tamamla (+20 XP)
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'grammar' && expandedContent && (
                  <div className={`${cardClass} p-6 space-y-6`}>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {expandedContent.grammarGuide.title}
                      </h3>
                      <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                        {activeUnit.grammarNoteTr}
                      </p>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        {expandedContent.grammarGuide.summary}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-slate-900">
                        Temel Kurallar
                      </h4>
                      <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                        {expandedContent.grammarGuide.rules.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-sm border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500">
                            <th className="py-2.5 pr-4">Biçim</th>
                            <th className="py-2.5 pr-4">Yapı</th>
                            <th className="py-2.5 pr-4">Örnek</th>
                            <th className="py-2.5">Türkçe</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {expandedContent.grammarGuide.table.map((row, i) => (
                            <tr key={i}>
                              <td className="py-2.5 pr-4 font-semibold text-slate-900">
                                {row.form}
                              </td>
                              <td className="py-2.5 pr-4 text-slate-700">
                                {row.structure}
                              </td>
                              <td className="py-2.5 pr-4 text-slate-900 font-medium">
                                <button
                                  type="button"
                                  onClick={() => speakGerman(row.example)}
                                  className="inline-flex items-center gap-1.5 text-left hover:text-indigo-600"
                                >
                                  <Volume2 className="w-3.5 h-3.5 shrink-0" />
                                  {row.example}
                                </button>
                              </td>
                              <td className="py-2.5 text-slate-600">
                                {row.tr}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {expandedContent.grammarGuide.commonMistakes.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-sm font-bold text-slate-900">
                          Sık Yapılan Hatalar
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {expandedContent.grammarGuide.commonMistakes.map(
                            (m, i) => (
                              <div
                                key={i}
                                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-sm"
                              >
                                <p className="text-rose-600 line-through">
                                  {m.wrong}
                                </p>
                                <p className="text-emerald-700 font-semibold">
                                  {m.right}
                                </p>
                                <p className="text-xs text-slate-600">
                                  {m.note}
                                </p>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        disabled={Boolean(completingNode)}
                        onClick={() => handleCompleteStep('grammar', 100)}
                        className={`px-5 py-2.5 text-sm inline-flex items-center gap-2 transition ${primaryBtnClass}`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Dil Bilgisi Adımını Tamamla (+20 XP)
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'reading' && expandedContent && (
                  <div className={`${cardClass} p-6 space-y-6`}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-xl font-bold text-slate-900">
                        {expandedContent.readingTitle}
                      </h3>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            speakGerman(
                              expandedContent.readingParagraphs.join(' '),
                              0.9
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          Metni Dinle
                        </button>
                        <button
                          type="button"
                          onClick={stopSpeaking}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"
                          aria-label="Sesi durdur"
                        >
                          <VolumeX className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3 text-slate-800 leading-relaxed text-[15px]">
                      {expandedContent.readingParagraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>

                    <div className="space-y-4 pt-4 border-t border-slate-200">
                      <h4 className="font-bold text-slate-900 flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-indigo-600" />
                        Okuduğunu Anlama Soruları
                      </h4>
                      {expandedContent.readingQuestions.map((q, qIdx) => {
                        const picked = readingAnswers[qIdx];
                        return (
                          <div
                            key={qIdx}
                            className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                          >
                            <p className="text-sm font-semibold text-slate-900">
                              {qIdx + 1}. {q.q}
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {q.options.map((opt, oIdx) => {
                                const isPicked = picked === oIdx;
                                const isCorrect = oIdx === q.answer;
                                let cls =
                                  'bg-white border-slate-200 text-slate-700 hover:border-indigo-400';
                                if (picked !== undefined) {
                                  if (isCorrect) {
                                    cls =
                                      'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                                  } else if (isPicked) {
                                    cls =
                                      'bg-rose-50 border-rose-400 text-rose-900';
                                  }
                                }
                                return (
                                  <button
                                    key={oIdx}
                                    type="button"
                                    onClick={() =>
                                      setReadingAnswers((prev) => ({
                                        ...prev,
                                        [qIdx]: oIdx,
                                      }))
                                    }
                                    className={`text-left px-3.5 py-2.5 text-sm border rounded-xl transition ${cls}`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                            {picked !== undefined && (
                              <p className="text-xs text-slate-600">
                                {q.explanation}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        disabled={Boolean(completingNode)}
                        onClick={() => handleCompleteStep('reading', 100)}
                        className={`px-5 py-2.5 text-sm inline-flex items-center gap-2 transition ${primaryBtnClass}`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Okuma Adımını Tamamla (+25 XP)
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'listening' && expandedContent && (
                  <div className={`${cardClass} p-6 space-y-6`}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-xl font-bold text-slate-900">
                        {expandedContent.listeningTitle}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={playFullDialogue}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold transition ${primaryBtnClass}`}
                        >
                          <Volume2 className="w-4 h-4" />
                          Diyalogu Dinle
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowDialogueTr((v) => !v)}
                          className="px-3 py-2 text-xs font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
                        >
                          {showDialogueTr ? 'Çeviriyi Gizle' : 'Çeviriyi Göster'}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {expandedContent.listeningDialogue.map((turn, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">
                              {turn.speaker}
                            </p>
                            <p className="text-sm font-semibold text-slate-900">
                              {turn.line}
                            </p>
                            {showDialogueTr && (
                              <p className="text-xs text-slate-600">{turn.tr}</p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => speakGerman(turn.line, 0.92)}
                            className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 shrink-0"
                            aria-label={`${turn.speaker} satırını dinle`}
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-4 pt-4 border-t border-slate-200">
                      <h4 className="font-bold text-slate-900">
                        Dinleme Soruları
                      </h4>
                      {expandedContent.listeningQuestions.map((q, qIdx) => {
                        const picked = listeningAnswers[qIdx];
                        return (
                          <div
                            key={qIdx}
                            className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                          >
                            <p className="text-sm font-semibold text-slate-900">
                              {qIdx + 1}. {q.q}
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {q.options.map((opt, oIdx) => {
                                const isPicked = picked === oIdx;
                                const isCorrect = oIdx === q.answer;
                                let cls =
                                  'bg-white border-slate-200 text-slate-700 hover:border-indigo-400';
                                if (picked !== undefined) {
                                  if (isCorrect) {
                                    cls =
                                      'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                                  } else if (isPicked) {
                                    cls =
                                      'bg-rose-50 border-rose-400 text-rose-900';
                                  }
                                }
                                return (
                                  <button
                                    key={oIdx}
                                    type="button"
                                    onClick={() =>
                                      setListeningAnswers((prev) => ({
                                        ...prev,
                                        [qIdx]: oIdx,
                                      }))
                                    }
                                    className={`text-left px-3.5 py-2.5 text-sm border rounded-xl transition ${cls}`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                            {picked !== undefined && (
                              <p className="text-xs text-slate-600">
                                {q.explanation}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        disabled={Boolean(completingNode)}
                        onClick={() => handleCompleteStep('listening', 100)}
                        className={`px-5 py-2.5 text-sm inline-flex items-center gap-2 transition ${primaryBtnClass}`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Dinleme Adımını Tamamla (+25 XP)
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'speaking' && expandedContent && (
                  <div className={`${cardClass} p-6 space-y-6`}>
                    <div className="space-y-1">
                      <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-indigo-600" />
                        Konuşma ve Rol Yapma Atölyesi
                      </h3>
                      <p className="text-sm text-slate-600">
                        Örnek ifadeleri dinle, yüksek sesle tekrarla ve rol
                        yapma senaryolarını canlandır.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {expandedContent.speakingTasks.map((task, idx) => (
                        <div
                          key={idx}
                          className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                        >
                          <h4 className="font-bold text-slate-900">
                            {idx + 1}. {task.title}
                          </h4>
                          <p className="text-sm text-slate-700">
                            {task.scenario}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                            <div className="p-3 rounded-xl bg-white border border-slate-200">
                              <span className="font-bold text-indigo-600 block mb-1">
                                Rol A
                              </span>
                              <span className="text-slate-700">
                                {task.roleA}
                              </span>
                            </div>
                            <div className="p-3 rounded-xl bg-white border border-slate-200">
                              <span className="font-bold text-emerald-600 block mb-1">
                                Rol B
                              </span>
                              <span className="text-slate-700">
                                {task.roleB}
                              </span>
                            </div>
                          </div>
                          <div className="space-y-1.5">
                            <p className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                              Kilit İfadeler
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {task.keyPhrases.map((phrase, pIdx) => (
                                <button
                                  key={pIdx}
                                  type="button"
                                  onClick={() => speakGerman(phrase, 0.9)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-indigo-400 text-xs font-medium text-slate-800"
                                >
                                  <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
                                  {phrase}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-100 text-sm space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-indigo-700 uppercase tracking-wide">
                                Örnek Yanıt
                              </span>
                              <button
                                type="button"
                                onClick={() => speakGerman(task.modelAnswer)}
                                className="text-xs font-semibold text-indigo-700 inline-flex items-center gap-1 hover:underline"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                                Dinle
                              </button>
                            </div>
                            <p className="text-slate-800">{task.modelAnswer}</p>
                          </div>
                          <p className="text-xs text-slate-600">
                            <strong>İpucu:</strong> {task.tip}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        disabled={Boolean(completingNode)}
                        onClick={() => handleCompleteStep('speaking', 100)}
                        className={`px-5 py-2.5 text-sm inline-flex items-center gap-2 transition ${primaryBtnClass}`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Konuşma Adımını Tamamla (+25 XP)
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'writing' && expandedContent && (
                  <div className={`${cardClass} p-6 space-y-5`}>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {expandedContent.writingWorkshop.title}
                      </h3>
                      <p className="text-sm text-slate-700 mt-2">
                        {expandedContent.writingWorkshop.prompt}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                        <h4 className="font-bold text-slate-900">
                          Yazma Planı
                        </h4>
                        <ul className="list-disc pl-5 space-y-1 text-slate-700">
                          {expandedContent.writingWorkshop.outline.map(
                            (o, i) => (
                              <li key={i}>{o}</li>
                            )
                          )}
                        </ul>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                        <h4 className="font-bold text-slate-900">
                          Bağlaçlar ve Kontrol Listesi
                        </h4>
                        <p className="text-xs text-slate-600">
                          {expandedContent.writingWorkshop.connectors.join(
                            ' · '
                          )}
                        </p>
                        <ul className="list-disc pl-5 space-y-1 text-slate-700">
                          {expandedContent.writingWorkshop.rubric.map(
                            (r, i) => (
                              <li key={i}>{r}</li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                        <span>Kendi Metnin</span>
                        <span className="tabular-nums">
                          {wordCount} /{' '}
                          {expandedContent.writingWorkshop.minWords} kelime
                        </span>
                      </div>
                      <textarea
                        value={writingDraft}
                        onChange={(e) => setWritingDraft(e.target.value)}
                        rows={6}
                        placeholder="Almanca metnini buraya yaz..."
                        className="w-full p-4 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setShowWritingModel((v) => !v)}
                        className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800"
                      >
                        {showWritingModel
                          ? 'Örnek Metni Gizle'
                          : 'Örnek Metni Göster'}
                      </button>
                      <button
                        type="button"
                        disabled={Boolean(completingNode)}
                        onClick={() => handleCompleteStep('writing', 100)}
                        className={`px-5 py-2.5 text-sm inline-flex items-center gap-2 transition ${primaryBtnClass}`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Yazma Adımını Tamamla (+30 XP)
                      </button>
                    </div>

                    {showWritingModel && (
                      <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 text-sm text-slate-800 whitespace-pre-line">
                        {expandedContent.writingWorkshop.modelText}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'checkpoint' && expandedContent && (
                  <div className={`${cardClass} p-6 space-y-6`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                          <Target className="w-5 h-5 text-indigo-600" />
                          Ünite Değerlendirme Sınavı
                        </h3>
                        <p className="text-sm text-slate-600 mt-1">
                          Tüm soruları yanıtla ve ünite rozetini kazan.
                        </p>
                      </div>
                      {showCheckpointResult && (
                        <div className="text-right">
                          <span className="text-2xl font-extrabold text-indigo-600 tabular-nums">
                            %{checkpointScorePct}
                          </span>
                          <p className="text-xs text-slate-500">Başarı Oranı</p>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      {combinedCheckpointQuiz.map((q, qIdx) => {
                        const picked = checkpointAnswers[qIdx];
                        return (
                          <div
                            key={qIdx}
                            className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                          >
                            <p className="text-sm font-semibold text-slate-900">
                              {qIdx + 1}. {q.q}
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {q.options.map((opt, oIdx) => {
                                const isPicked = picked === oIdx;
                                const isCorrect = oIdx === q.answer;
                                let cls =
                                  'bg-white border-slate-200 text-slate-700 hover:border-indigo-400';
                                if (showCheckpointResult) {
                                  if (isCorrect) {
                                    cls =
                                      'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                                  } else if (isPicked) {
                                    cls =
                                      'bg-rose-50 border-rose-400 text-rose-900';
                                  }
                                } else if (isPicked) {
                                  cls =
                                    'bg-indigo-50 border-indigo-500 text-indigo-900 font-semibold';
                                }
                                return (
                                  <button
                                    key={oIdx}
                                    type="button"
                                    disabled={showCheckpointResult}
                                    onClick={() =>
                                      setCheckpointAnswers((prev) => ({
                                        ...prev,
                                        [qIdx]: oIdx,
                                      }))
                                    }
                                    className={`text-left px-3.5 py-2.5 text-sm border rounded-xl transition ${cls}`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                            {showCheckpointResult && (
                              <p className="text-xs text-slate-600">
                                {q.explanation}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap justify-end gap-3">
                      {showCheckpointResult ? (
                        <button
                          type="button"
                          onClick={() => {
                            setCheckpointAnswers({});
                            setShowCheckpointResult(false);
                          }}
                          className="px-4 py-2.5 text-sm font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800"
                        >
                          Tekrar Çöz
                        </button>
                      ) : null}
                      <button
                        type="button"
                        disabled={Boolean(completingNode)}
                        onClick={async () => {
                          setShowCheckpointResult(true);
                          await handleCompleteStep(
                            'checkpoint',
                            checkpointScorePct
                          );
                        }}
                        className={`px-6 py-2.5 text-sm inline-flex items-center gap-2 transition ${primaryBtnClass}`}
                      >
                        <Trophy className="w-4 h-4" />
                        Sınavı Tamamla (+40 XP)
                      </button>
                    </div>
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Sidebar Inline Leaderboard */}
          <aside className="xl:col-span-4 space-y-6">
            <LeaderboardWidget
              variant="inline"
              schoolStage={stage}
              theme={isPrimary ? 'primary' : 'default'}
              maxResults={5}
              title={`${meta.labelTr} XP Liderleri`}
              subtitle="Bu kademede en çok XP toplayan öğrenciler"
            />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default SchoolStagePage;
