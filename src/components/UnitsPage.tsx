import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  GraduationCap,
  Lock,
  Play,
  Sparkles,
  Trophy,
  X,
  Volume2,
  Layers,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ALL_GRADES, GRADE_META, getUnitsByGrade } from '../data/curriculum';
import { downloadVocabListPdf } from '../lib/pdfGenerator';
import { speakText } from '../lib/audio';
import { ProgressionTree } from './ProgressionTree';
import { UnitVocabLab } from './UnitVocabLab';
import { LeaderboardWidget } from './LeaderboardWidget';
import type { CurriculumUnit, GradeLevel, SchoolStage, SkillNode } from '../types';

interface UnitsPageProps {
  selectedGrade: GradeLevel;
  onChangeGrade: (grade: GradeLevel) => void;
  onStartUnit: (unit: CurriculumUnit) => void;
  onOpenAuth: (reason?: string) => void;
}

const NODE_STEPS: {
  kind: SkillNode['kind'];
  title: string;
  subtitle: string;
  xpReward: number;
}[] = [
  { kind: 'vocab', title: 'Vocabulary Lab', subtitle: '100+ Kelime & Kartlar', xpReward: 25 },
  { kind: 'grammar', title: 'Grammar Studio', subtitle: 'Kurallar & Tablolar', xpReward: 25 },
  { kind: 'reading', title: 'Reading Focus', subtitle: 'Detaylı Metin & Sorular', xpReward: 30 },
  { kind: 'listening', title: 'Listening Lab', subtitle: 'Sesli Diyalog & Anlama', xpReward: 30 },
  { kind: 'speaking', title: 'Speaking Studio', subtitle: 'Rol Yapma & Kalıplar', xpReward: 30 },
  { kind: 'writing', title: 'Writing Workshop', subtitle: 'Rehberli Yazma Atölyesi', xpReward: 35 },
  { kind: 'checkpoint', title: 'Mastery Check', subtitle: 'Ünite Sonu Testi', xpReward: 50 },
];

export const UnitsPage: React.FC<UnitsPageProps> = ({
  selectedGrade,
  onChangeGrade,
  onStartUnit,
  onOpenAuth,
}) => {
  const { user, progressMap, nodeProgressMap, awardXp } = useAuth();
  const [viewMode, setViewMode] = useState<'tree' | 'cards'>('tree');
  const [vocabModalUnit, setVocabModalUnit] = useState<CurriculumUnit | null>(null);
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);

  const isPrimary = selectedGrade <= 4;
  const schoolStage: SchoolStage =
    selectedGrade <= 4 ? 'primary' : selectedGrade <= 8 ? 'middle' : 'high';
  const units = useMemo(() => getUnitsByGrade(selectedGrade), [selectedGrade]);
  const meta = GRADE_META[selectedGrade];

  const skillNodes = useMemo<SkillNode[]>(() => {
    const nodes: SkillNode[] = [];
    let order = 1;
    for (const unit of units) {
      for (const step of NODE_STEPS) {
        nodes.push({
          id: `${unit.unitKey}_${step.kind}`,
          trackKey: `school_en_g${selectedGrade}`,
          order: order++,
          unitNumber: unit.unitNumber,
          unitTitle: unit.titleEn,
          title: step.title,
          subtitle: step.subtitle,
          kind: step.kind,
          xpReward: step.xpReward,
          lang: 'en',
          stage: schoolStage,
          grade: selectedGrade,
          cefr: unit.cefr,
          targetTab: step.kind,
        });
      }
    }
    return nodes;
  }, [units, selectedGrade, schoolStage]);

  const completedUnitsCount = useMemo(
    () => units.filter((u) => progressMap[u.unitKey]?.completed).length,
    [units, progressMap]
  );

  const handleSelectNode = (node: SkillNode) => {
    const unit = units.find((u) => node.id.startsWith(`${u.unitKey}_`));
    if (!unit) return;
    if (node.kind === 'vocab') {
      setVocabModalUnit(unit);
      return;
    }
    onStartUnit(unit);
  };

  const handleDownloadPdf = async (unit: CurriculumUnit) => {
    setDownloadingKey(unit.unitKey);
    try {
      await downloadVocabListPdf(
        unit.grade,
        unit.titleEn,
        unit.vocab.map((v) => ({
          word: v.en,
          phonetic: v.phonetic || '',
          tr: v.tr,
          exampleEn: v.exampleEn ?? v.example ?? '',
          themeLabel: `Unit ${unit.unitNumber}: ${unit.titleEn}`,
        }))
      );
    } finally {
      setDownloadingKey(null);
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isPrimary ? 'theme-primary bg-[#fffbf2]' : 'bg-slate-50'
      }`}
    >
      <div className="page-container py-8">
        {/* Top Banner */}
        <div
          className={`border p-6 shadow-sm sm:p-8 ${
            isPrimary
              ? 'rounded-[2rem] border-amber-200 bg-gradient-to-br from-amber-50 via-white to-sky-50'
              : 'rounded-3xl border-slate-200 bg-white'
          }`}
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                <span
                  className={
                    isPrimary ? 'text-amber-700' : 'text-indigo-700'
                  }
                >
                  {meta.label} · {meta.cefr}
                </span>
                <span className="text-slate-300">/</span>
                <span className="text-slate-500">Maarif Model Uyumlu</span>
              </div>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {isPrimary
                  ? `${meta.label} İngilizce Macera Ağacı`
                  : `${meta.label} İngilizce İlerleme Programı`}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                {isPrimary
                  ? 'Renkli ünitelerde sırayla ilerle, her ünitede 100+ kelime öğren, sesli dinle ve yıldızlarını topla!'
                  : 'Her ünitede 7 aşamalı beceri ağacını takip et: 100+ kelimelik çalışma laboratuvarı, kapsamlı dil bilgisi, okuma, dinleme, konuşma, yazma ve ünite sonu sınavı.'}
              </p>

              {/* Progress summary */}
              <div className="mt-4 flex flex-wrap items-center gap-5 text-sm">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                  <BookOpen className={`h-4 w-4 ${isPrimary ? 'text-amber-500' : 'text-indigo-600'}`} />
                  <span className="tabular-nums">{units.length}</span> Ünite
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  <span className="tabular-nums">
                    {completedUnitsCount} / {units.length}
                  </span>{' '}
                  Tamamlandı
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                  <Layers className={`h-4 w-4 ${isPrimary ? 'text-sky-500' : 'text-indigo-600'}`} />
                  <span className="tabular-nums">{skillNodes.length}</span> Ağaç Adımı
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setViewMode('tree')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold transition ${
                  isPrimary ? 'rounded-2xl' : 'rounded-xl'
                } ${
                  viewMode === 'tree'
                    ? isPrimary
                      ? 'bg-amber-500 text-white shadow-sm'
                      : 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Sparkles className="h-4 w-4" />
                İlerleme Ağacı
              </button>
              <button
                onClick={() => setViewMode('cards')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold transition ${
                  isPrimary ? 'rounded-2xl' : 'rounded-xl'
                } ${
                  viewMode === 'cards'
                    ? isPrimary
                      ? 'bg-amber-500 text-white shadow-sm'
                      : 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                Ünite Listesi
              </button>
            </div>
          </div>

          {/* Grade selector */}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/80 pt-5">
            {ALL_GRADES.map((g) => {
              const active = g === selectedGrade;
              const gPrimary = g <= 4;
              return (
                <button
                  key={g}
                  onClick={() => onChangeGrade(g)}
                  className={`px-3.5 py-2 text-xs font-bold transition whitespace-nowrap ${
                    gPrimary ? 'rounded-2xl' : 'rounded-lg'
                  } ${
                    active
                      ? gPrimary
                        ? 'bg-amber-500 text-white shadow-sm'
                        : 'bg-indigo-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {g}. Sınıf
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Grid + Inline Leaderboard */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_330px]">
          <div className="min-w-0">
            {!user && (
              <div
                className={`mb-6 flex flex-col gap-3 border p-4 sm:flex-row sm:items-center sm:justify-between ${
                  isPrimary
                    ? 'rounded-3xl border-amber-200 bg-amber-50/70'
                    : 'rounded-2xl border-indigo-200 bg-indigo-50/70'
                }`}
              >
                <div className="flex items-center gap-3 text-sm text-slate-800">
                  <Lock className={`h-5 w-5 shrink-0 ${isPrimary ? 'text-amber-600' : 'text-indigo-600'}`} />
                  <span>
                    İlerlemeni, kelime ustalığını ve XP sıralamanı kaydetmek için giriş yapabilirsin.
                  </span>
                </div>
                <button
                  onClick={() => onOpenAuth('İlerlemeni ve XP puanlarını kaydetmek için giriş yap.')}
                  className={`shrink-0 px-4 py-2 text-xs font-bold text-white transition ${
                    isPrimary
                      ? 'rounded-2xl bg-amber-500 hover:bg-amber-600'
                      : 'rounded-xl bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  Giriş Yap / Üye Ol
                </button>
              </div>
            )}

            {viewMode === 'tree' ? (
              <ProgressionTree
                nodes={skillNodes}
                progressMap={nodeProgressMap}
                onSelectNode={handleSelectNode}
                title={`${meta.label} İngilizce Beceri Ağacı`}
                subtitle="Her adımı tamamladıkça bir sonraki halka açılır ve XP kazanırsın."
                theme={isPrimary ? 'primary' : 'default'}
              />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                {units.map((unit) => {
                  const prog = progressMap[unit.unitKey];
                  const doneTabs = prog?.completedTabs?.length ?? 0;
                  const totalTabs = 7;
                  const pct = prog?.completed
                    ? 100
                    : Math.min(100, Math.round((doneTabs / totalTabs) * 100));

                  return (
                    <div
                      key={unit.unitKey}
                      className={`flex flex-col border bg-white p-5 shadow-sm transition hover:shadow-md ${
                        isPrimary
                          ? 'rounded-[2rem] border-amber-200 hover:border-amber-300'
                          : 'rounded-2xl border-slate-200 hover:border-indigo-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span
                            className={`text-xs font-bold uppercase tracking-wide ${
                              isPrimary ? 'text-amber-600' : 'text-indigo-600'
                            }`}
                          >
                            Unit {unit.unitNumber} · {unit.cefr}
                          </span>
                          <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                            {unit.titleEn}
                          </h3>
                          <p className="mt-1 text-xs text-slate-500">{unit.subTheme}</p>
                        </div>
                        {prog?.completed && (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                        )}
                      </div>

                      {unit.objectives && unit.objectives.length > 0 && (
                        <ul className="mt-3 space-y-1 text-xs text-slate-600">
                          {unit.objectives.slice(0, 2).map((obj, idx) => (
                            <li key={idx} className="truncate">
                              • {obj}
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Progress Bar */}
                      <div className="mt-4">
                        <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
                          <span>İlerleme</span>
                          <span className="font-semibold tabular-nums text-slate-800">%{pct}</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isPrimary ? 'bg-amber-500' : 'bg-indigo-600'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>

                      {/* Quick Vocab Preview */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {unit.vocab.slice(0, 3).map((v) => (
                          <button
                            key={v.en}
                            type="button"
                            onClick={() => speakText(v.en, 'en-GB')}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-700 hover:bg-slate-100"
                          >
                            <Volume2 className="h-3 w-3 text-slate-400" />
                            {v.en}
                          </button>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                        <button
                          onClick={() => onStartUnit(unit)}
                          className={`inline-flex flex-1 items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-bold text-white transition ${
                            isPrimary
                              ? 'rounded-2xl bg-amber-500 hover:bg-amber-600'
                              : 'rounded-xl bg-slate-900 hover:bg-slate-800'
                          }`}
                        >
                          <Play className="h-3.5 w-3.5" />
                          Dersi Başlat
                        </button>
                        <button
                          onClick={() => setVocabModalUnit(unit)}
                          className={`inline-flex items-center gap-1.5 border px-3 py-2.5 text-xs font-bold transition ${
                            isPrimary
                              ? 'rounded-2xl border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100'
                              : 'rounded-xl border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                          }`}
                        >
                          <GraduationCap className="h-3.5 w-3.5" />
                          100+ Kelime
                        </button>
                        <button
                          onClick={() => handleDownloadPdf(unit)}
                          disabled={downloadingKey === unit.unitKey}
                          title="Kelime Listesi PDF İndir"
                          className={`inline-flex items-center justify-center border border-slate-200 bg-white p-2.5 text-slate-600 transition hover:bg-slate-50 disabled:opacity-50 ${
                            isPrimary ? 'rounded-2xl' : 'rounded-xl'
                          }`}
                        >
                          <Download className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Sidebar: Inline Grade Leaderboard */}
          <aside className="space-y-6">
            <LeaderboardWidget
              variant="inline"
              grade={selectedGrade}
              schoolStage={schoolStage}
              theme={isPrimary ? 'primary' : 'default'}
              maxResults={5}
              title={`${meta.label} Sıralaması`}
              subtitle="En yüksek XP toplayan öğrenciler"
            />

            <div
              className={`border bg-white p-5 shadow-sm ${
                isPrimary
                  ? 'rounded-[2rem] border-amber-200'
                  : 'rounded-2xl border-slate-200'
              }`}
            >
              <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900">
                <Trophy className={`h-4 w-4 ${isPrimary ? 'text-amber-500' : 'text-indigo-600'}`} />
                Ünite Kelime Laboratuvarı
              </div>
              <p className="mt-1.5 text-xs text-slate-600">
                Her ünitede en az 100 özgün kelime, 3D çevirmeli kartlar, sesli okuma, yazma ve eşleştirme alıştırmaları seni bekliyor.
              </p>
              <div className="mt-3 flex flex-col gap-2">
                {units.slice(0, 4).map((u) => (
                  <button
                    key={u.unitKey}
                    onClick={() => setVocabModalUnit(u)}
                    className={`flex items-center justify-between border border-slate-200 px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50/50 ${
                      isPrimary ? 'rounded-2xl' : 'rounded-xl'
                    }`}
                  >
                    <span className="truncate">
                      U{u.unitNumber}: {u.titleEn}
                    </span>
                    <span className={`ml-2 shrink-0 ${isPrimary ? 'text-amber-600' : 'text-indigo-600'}`}>
                      100+
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Vocab Lab Modal */}
      {vocabModalUnit && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/60 p-4 backdrop-blur-sm sm:p-6">
          <div
            className={`relative my-4 w-full max-w-5xl border bg-white p-5 shadow-xl sm:p-7 ${
              isPrimary ? 'rounded-[2rem] border-amber-200' : 'rounded-3xl border-slate-200'
            }`}
          >
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className={`text-xs font-bold uppercase tracking-wide ${isPrimary ? 'text-amber-600' : 'text-indigo-600'}`}>
                  Unit {vocabModalUnit.unitNumber} · {vocabModalUnit.cefr} · 100+ Kelime Lab
                </span>
                <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
                  {vocabModalUnit.titleEn}
                </h2>
              </div>
              <button
                onClick={() => setVocabModalUnit(null)}
                className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                aria-label="Kapat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <UnitVocabLab
              unitKey={vocabModalUnit.unitKey}
              topic={vocabModalUnit.titleEn}
              lang="en"
              level={vocabModalUnit.cefr}
              stage={schoolStage}
              seedWords={vocabModalUnit.vocab.map((v) => ({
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
          </div>
        </div>
      )}
    </div>
  );
};
