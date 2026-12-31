import React, { useEffect, useState } from 'react';
import { SCHOOL_STAGE_META, type SchoolStageId } from '../data/germanSchoolData';
import { SCHOOL_STAGE_COPY } from '../data/targetLangLabels';
import { stopSpeaking } from '../lib/audio';
import { SchoolDuolingoPath } from './SchoolDuolingoPath';
import { LeaderboardWidget } from './LeaderboardWidget';
import { LanguageFlag } from './LanguageFlag';
import type { GradeLevel } from '../types';

interface SchoolStagePageProps {
  stage: SchoolStageId;
  onSelectEnglishGrade: (grade: number) => void;
}

export const SchoolStagePage: React.FC<SchoolStagePageProps> = ({
  stage,
  onSelectEnglishGrade,
}) => {
  const meta = SCHOOL_STAGE_META[stage];
  const isPrimary = stage === 'primary';

  const [selectedLang, setSelectedLang] = useState<'en' | 'de'>('en');
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(
    meta.grades[0] as GradeLevel
  );

  const stageCopy = SCHOOL_STAGE_COPY[stage][selectedLang];

  useEffect(() => {
    setSelectedGrade(meta.grades[0] as GradeLevel);
    stopSpeaking();
  }, [stage, meta.grades]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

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
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide uppercase">
                <span className={isPrimary ? 'text-white/95' : 'text-indigo-700'}>
                  {stageCopy.rangeLabel}
                </span>
                <span className={isPrimary ? 'text-white/70' : 'text-slate-300'}>
                  ·
                </span>
                <span className={isPrimary ? 'text-white/95' : 'text-slate-600'}>
                  {stageCopy.eyebrow}
                </span>
              </div>
              <h1
                className={`text-3xl sm:text-4xl font-extrabold tracking-tight flex items-center gap-3 flex-wrap ${
                  isPrimary ? 'text-white' : 'text-slate-900'
                }`}
              >
                <LanguageFlag lang={selectedLang} size="lg" />
                <span>{stageCopy.title}</span>
              </h1>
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
                  stopSpeaking();
                }}
                className={`flex items-center gap-2 px-5 py-2.5 text-sm font-bold transition whitespace-nowrap cursor-pointer ${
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
                <LanguageFlag lang="en" size="sm" />
                English
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedLang('de');
                  stopSpeaking();
                }}
                className={`flex items-center gap-2 px-5 py-2.5 text-sm font-bold transition whitespace-nowrap cursor-pointer ${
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
                <LanguageFlag lang="de" size="sm" />
                Deutsch
              </button>
            </div>
          </div>

          {/* Grade selector bar inside hero */}
          <div
            className={`mt-6 flex flex-wrap items-center gap-2 border-t pt-5 ${
              isPrimary ? 'border-white/30' : 'border-slate-200/80'
            }`}
          >
            {meta.grades.map((g) => {
              const active = g === selectedGrade;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setSelectedGrade(g as GradeLevel);
                    stopSpeaking();
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-bold transition whitespace-nowrap cursor-pointer ${
                    active
                      ? isPrimary
                        ? 'bg-white text-amber-700 rounded-2xl shadow-sm'
                        : activeTabBtnClass
                      : isPrimary
                      ? 'bg-white/20 text-white hover:bg-white/30 rounded-2xl'
                      : inactiveTabBtnClass
                  }`}
                >
                  <LanguageFlag lang={selectedLang} size="xs" />
                  {stageCopy.gradePill(g)}
                </button>
              );
            })}
          </div>
        </section>

        {/* Main Content Grid with Inline Leaderboard */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          <div className="xl:col-span-8">
            <SchoolDuolingoPath
              stage={stage}
              lang={selectedLang}
              grade={selectedGrade}
              onOpenClassicView={
                selectedLang === 'en'
                  ? () => onSelectEnglishGrade(selectedGrade)
                  : undefined
              }
              classicViewLabel={stageCopy.classicBtn}
            />
          </div>

          {/* Sidebar Inline Leaderboard */}
          <aside className="xl:col-span-4 space-y-6">
            <LeaderboardWidget
              variant="inline"
              schoolStage={stage}
              theme={isPrimary ? 'primary' : 'default'}
              maxResults={5}
              title={stageCopy.leaderboardTitle}
              subtitle={stageCopy.leaderboardSubtitle}
            />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default SchoolStagePage;
