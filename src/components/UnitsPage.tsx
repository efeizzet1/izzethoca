import { useState } from 'react';
import { ArrowRight, CheckCircle2, FileDown, Lock, Play } from 'lucide-react';
import type { CurriculumUnit, GradeLevel } from '../types';
import { getUnitDisplayLabel, getUnitsByGrade, GRADE_META, LEVEL_GROUPS } from '../data/curriculum';
import { useAuth } from '../context/AuthContext';
import { downloadVocabListPdf } from '../lib/pdfGenerator';

interface UnitsPageProps {
  selectedGrade: GradeLevel;
  onChangeGrade: (grade: GradeLevel) => void;
  onStartUnit: (unit: CurriculumUnit) => void;
  onOpenAuth: (reason?: string) => void;
}

export function UnitsPage({
  selectedGrade,
  onChangeGrade,
  onStartUnit,
  onOpenAuth,
}: UnitsPageProps) {
  const { user, progressMap } = useAuth();
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);
  const units = getUnitsByGrade(selectedGrade);
  const meta = GRADE_META[selectedGrade];

  const handleDownloadUnitVocab = async (unit: CurriculumUnit) => {
    setDownloadingKey(unit.unitKey);
    try {
      await downloadVocabListPdf(
        unit.grade,
        `${getUnitDisplayLabel(unit.grade, unit.themeNumber)}: ${unit.themeTitleEn}`,
        unit.vocab.map((v) => ({
          word: v.word,
          phonetic: v.phonetic,
          tr: v.tr,
          exampleEn: v.exampleEn,
          themeLabel: getUnitDisplayLabel(unit.grade, unit.themeNumber),
        }))
      );
    } finally {
      setDownloadingKey(null);
    }
  };

  const completedInGrade = units.filter((u) => progressMap[u.unitKey]?.completed).length;
  const pct = units.length > 0 ? Math.round((completedInGrade / units.length) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
        <div>
          <p className="text-xs font-mono text-[#0B5D6B] tabular-nums">
            {meta.stageTr} · {meta.cefrLabel}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900">
            {selectedGrade}. Sınıf İnteraktif Üniteleri
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            {meta.descriptionTr} Her ünite görsel kart, dinleme, okuma, yazma ve diyalog aşamalarından oluşur.
          </p>
        </div>

        {user ? (
          <div className="min-w-[210px] bg-white border border-slate-200 rounded-xl p-4">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>Sınıf İlerlemesi</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {completedInGrade}/{units.length} ({pct}%)
              </span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-[#0B5D6B] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenAuth(
                'İnteraktif ünite derslerine başlamak ve gelişimini kaydetmek için Google hesabınla ücretsiz giriş yap.'
              )
            }
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B5D6B] text-white text-sm font-semibold hover:bg-[#084954] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <Lock className="w-4 h-4" />
            Ünite Erişimi İçin Giriş Yap
          </button>
        )}
      </div>

      {/* Grade Segmented Selector */}
      <div
        role="tablist"
        aria-label="Sınıf seviyesi seçimi"
        className="mt-6 flex items-center gap-1.5 overflow-x-auto pb-2"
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
                      ? 'bg-[#0B5D6B] text-white'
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

      {/* Units Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 animate-fade-up">
        {units.map((unit) => {
          const prog = progressMap[unit.unitKey];
          const doneStages = prog
            ? [
                prog.visualDone,
                prog.listeningDone,
                prog.readingDone,
                prog.writingDone,
                prog.speakingDone,
              ].filter(Boolean).length
            : 0;
          const isCompleted = Boolean(prog?.completed);

          return (
            <article
              key={unit.unitKey}
              className="card-lift bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-[#0B5D6B]"
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                  <span className="font-mono tabular-nums">
                    {getUnitDisplayLabel(unit.grade, unit.themeNumber)} · {unit.cefr} · {unit.estimatedMinutes} dk
                  </span>
                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1 text-[#047857] font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Tamamlandı
                    </span>
                  ) : user && doneStages > 0 ? (
                    <span className="font-mono text-[#0B5D6B] font-medium tabular-nums">
                      {doneStages}/5 aşama
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-2.5 font-display text-xl font-bold text-slate-900">
                  {unit.themeTitleEn}
                </h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {unit.summaryTr}
                </p>

                {/* Compact 5-skill checklist line */}
                <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600">
                  <span className={prog?.visualDone ? 'text-[#047857] font-semibold' : ''}>
                    {prog?.visualDone ? '✓ ' : ''}Görsel
                  </span>
                  <span className={prog?.listeningDone ? 'text-[#047857] font-semibold' : ''}>
                    {prog?.listeningDone ? '✓ ' : ''}Dinleme
                  </span>
                  <span className={prog?.readingDone ? 'text-[#047857] font-semibold' : ''}>
                    {prog?.readingDone ? '✓ ' : ''}Okuma
                  </span>
                  <span className={prog?.writingDone ? 'text-[#047857] font-semibold' : ''}>
                    {prog?.writingDone ? '✓ ' : ''}Yazma
                  </span>
                  <span className={prog?.speakingDone ? 'text-[#047857] font-semibold' : ''}>
                    {prog?.speakingDone ? '✓ ' : ''}Konuşma
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={downloadingKey === unit.unitKey}
                  onClick={() => handleDownloadUnitVocab(unit)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0B5D6B] cursor-pointer disabled:opacity-50"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  {downloadingKey === unit.unitKey ? 'Hazırlanıyor…' : 'Kelime Listesi PDF'}
                </button>
                <button
                  type="button"
                  onClick={() => onStartUnit(unit)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B5D6B] text-white text-sm font-semibold hover:bg-[#084954] transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {user ? (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      {isCompleted ? 'Tekrar Et' : doneStages > 0 ? 'Devam Et' : 'Derse Başla'}
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      Giriş Yapıp Başla
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
