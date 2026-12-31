import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Flame,
  Headphones,
  Layers,
  Lock,
  MessageSquare,
  Play,
  Puzzle,
  Sparkles,
  Star,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import {
  GROUP_COLORS,
  type CefrCircleNode,
  type CefrGroup,
  type CircleKind,
} from '../data/cefrDuolingoEngine';
import { getSchoolDuolingoGroups } from '../data/schoolDuolingoAdapter';
import type { SchoolStageId } from '../data/germanSchoolData';
import type { CourseLanguage } from '../data/cefrCourses';
import { useAuth } from '../context/AuthContext';
import { stopSpeaking } from '../lib/audio';
import { DuolingoLessonModal } from './DuolingoLessonModal';
import { UnitVocabLab } from './UnitVocabLab';
import { LanguageFlag } from './LanguageFlag';
import { SCHOOL_STAGE_COPY } from '../data/targetLangLabels';
import type { GradeLevel, NodeKind } from '../types';

interface SchoolDuolingoPathProps {
  stage: SchoolStageId;
  lang: CourseLanguage;
  grade: GradeLevel;
  onOpenClassicView?: () => void;
  classicViewLabel?: string;
}

const SCHOOL_PROGRESS_KEY = 'izzet_hoca_school_duolingo_v1';

type LocalCircleProgress = Record<
  string,
  { completed: boolean; score: number; stars: number; xpEarned: number }
>;

function loadLocalProgress(): LocalCircleProgress {
  try {
    const raw = localStorage.getItem(SCHOOL_PROGRESS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as LocalCircleProgress;
  } catch {
    return {};
  }
}

function saveLocalProgress(data: LocalCircleProgress) {
  try {
    localStorage.setItem(SCHOOL_PROGRESS_KEY, JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}

const CIRCLE_ICON: Record<CircleKind, React.FC<{ className?: string }>> = {
  vocab: Layers,
  match: Puzzle,
  listen: Headphones,
  grammar: BookOpen,
  sentence: Sparkles,
  reading: BookOpen,
  speaking: MessageSquare,
  marathon: Zap,
  trophy: Trophy,
};

function circleKindToNodeKind(kind: CircleKind): NodeKind {
  switch (kind) {
    case 'vocab':
    case 'match':
    case 'marathon':
      return 'vocab';
    case 'listen':
      return 'listening';
    case 'grammar':
      return 'grammar';
    case 'sentence':
      return 'writing';
    case 'reading':
      return 'reading';
    case 'speaking':
      return 'speaking';
    case 'trophy':
    default:
      return 'checkpoint';
  }
}

const WINDING_OFFSETS = [0, 56, 86, 56, 0, -56, -86, -56];

export const SchoolDuolingoPath: React.FC<SchoolDuolingoPathProps> = ({
  stage,
  lang,
  grade,
  onOpenClassicView,
  classicViewLabel = 'Klasik Ders & Yazılı',
}) => {
  const isPrimary = stage === 'primary';
  const stageCopy = SCHOOL_STAGE_COPY[stage][lang];
  const langLabel = lang === 'en' ? 'English' : 'Deutsch';
  const { nodeProgressMap, markNodeComplete, awardXp } = useAuth();

  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [expandedThemeId, setExpandedThemeId] = useState<string | null>(null);
  const [activeCircleId, setActiveCircleId] = useState<string | null>(null);
  const [showVocabDrawer, setShowVocabDrawer] = useState(false);
  const [lockedShakeId, setLockedShakeId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [localProgress, setLocalProgress] = useState<LocalCircleProgress>(() =>
    loadLocalProgress()
  );

  const groups: CefrGroup[] = useMemo(
    () => getSchoolDuolingoGroups(stage, lang, grade),
    [stage, lang, grade]
  );

  useEffect(() => {
    setSelectedGroupId(null);
    setExpandedThemeId(null);
    setActiveCircleId(null);
    setShowVocabDrawer(false);
    setToastMsg(null);
    stopSpeaking();
  }, [stage, lang, grade]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const showTempToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const getCircleProgress = (circleId: string) => {
    const cloud = nodeProgressMap[circleId];
    const local = localProgress[circleId];
    if (cloud?.completed) {
      return {
        completed: true,
        score: cloud.score ?? 100,
        stars: cloud.stars ?? 2,
        xpEarned: cloud.xpEarned ?? 15,
      };
    }
    if (local?.completed) return local;
    return null;
  };

  const activeGroup = useMemo(
    () => groups.find((g) => g.id === selectedGroupId) ?? null,
    [groups, selectedGroupId]
  );

  const activeGroupIndex = useMemo(() => {
    if (!activeGroup) return -1;
    return groups.findIndex((g) => g.id === activeGroup.id);
  }, [groups, activeGroup]);

  const prevGroup = activeGroupIndex > 0 ? groups[activeGroupIndex - 1] : null;
  const nextGroup =
    activeGroupIndex >= 0 && activeGroupIndex < groups.length - 1
      ? groups[activeGroupIndex + 1]
      : null;

  const activeCircle = useMemo(() => {
    if (!activeGroup || !activeCircleId) return null;
    return activeGroup.allCircles.find((c) => c.id === activeCircleId) ?? null;
  }, [activeGroup, activeCircleId]);

  const nextCircleInGroup = useMemo(() => {
    if (!activeGroup || !activeCircle) return null;
    const idx = activeGroup.allCircles.findIndex((c) => c.id === activeCircle.id);
    if (idx >= 0 && idx < activeGroup.allCircles.length - 1) {
      return activeGroup.allCircles[idx + 1];
    }
    return null;
  }, [activeGroup, activeCircle]);

  const isCircleUnlocked = (group: CefrGroup, circleIdx: number): boolean => {
    if (circleIdx === 0) return true;
    const prev = group.allCircles[circleIdx - 1];
    return Boolean(getCircleProgress(prev.id)?.completed);
  };

  const getGroupDoneCount = (group: CefrGroup): number =>
    group.allCircles.filter((c) => getCircleProgress(c.id)?.completed).length;

  const handleSelectCircle = (
    group: CefrGroup,
    circle: CefrCircleNode,
    circleIdx: number
  ) => {
    if (!isCircleUnlocked(group, circleIdx)) {
      setLockedShakeId(circle.id);
      const prevPartLocal = circleIdx > 0 ? ((circleIdx - 1) % 10) + 1 : 1;
      showTempToast(stageCopy.lockedToast(prevPartLocal));
      setTimeout(() => setLockedShakeId(null), 500);
      return;
    }
    setActiveCircleId(circle.id);
  };

  const handleCompleteCircle = async (
    circle: CefrCircleNode,
    result: { score: number; xpEarned: number; stars: number }
  ) => {
    setLocalProgress((prev) => {
      const existing = prev[circle.id];
      const next = {
        ...prev,
        [circle.id]: {
          completed: true,
          score: Math.max(existing?.score ?? 0, result.score),
          stars: Math.max(existing?.stars ?? 0, result.stars),
          xpEarned: Math.max(existing?.xpEarned ?? 0, result.xpEarned),
        },
      };
      saveLocalProgress(next);
      return next;
    });

    await markNodeComplete({
      nodeId: circle.id,
      trackKey: `school-duol-${lang}-g${grade}`,
      stage,
      lang,
      kind: circleKindToNodeKind(circle.kind),
      score: result.score,
      xpReward: result.xpEarned,
    }).catch(() => {
      // Guest or offline: progress already saved to localStorage
    });
  };

  if (groups.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center space-y-2">
        <BookOpen className="mx-auto h-9 w-9 text-slate-300" />
        <p className="text-base font-extrabold text-slate-700">
          {stageCopy.emptyTitle(grade)}
        </p>
        <p className="text-sm text-slate-500">{stageCopy.emptySub}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Toast notice */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-xl">
          {toastMsg}
        </div>
      )}

      {!activeGroup ? (
        /* ================= UNIT SELECTION GRID ================= */
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-xs">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${
                  isPrimary ? 'bg-amber-500' : 'bg-[#065666]'
                }`}
              >
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-extrabold text-slate-900 sm:text-lg flex items-center gap-2 flex-wrap">
                  <LanguageFlag lang={lang} size="sm" />
                  <span>{stageCopy.pathTitle(grade)}</span>
                </h2>
              </div>
            </div>

            {onOpenClassicView && (
              <button
                type="button"
                onClick={onOpenClassicView}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-[#065666] hover:text-[#065666] cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5" />
                {classicViewLabel}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {groups.map((group) => {
              const gStyle = GROUP_COLORS[group.color];
              const done = getGroupDoneCount(group);
              const total = group.allCircles.length;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;
              const isComplete = done === total && total > 0;

              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => {
                    setSelectedGroupId(group.id);
                    setExpandedThemeId(null);
                    setShowVocabDrawer(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`group text-left bg-white border-2 p-5 transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer ${
                    isPrimary ? 'rounded-3xl' : 'rounded-2xl'
                  } ${
                    isComplete
                      ? 'border-emerald-300'
                      : 'border-slate-200 hover:border-[#065666]/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${gStyle.badge}`}
                        >
                          UNIT {group.groupNumber}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500">
                          {group.level} · {group.themes.length} {lang === 'en' ? 'Themes' : 'Themen'} · {total} PART
                        </span>
                        {isComplete && (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800">
                            <Trophy className="h-3 w-3" /> {stageCopy.completedBadge}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-base font-extrabold text-slate-900 group-hover:text-[#065666] sm:text-lg">
                        {group.titleTr}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2">
                        {group.subtitleTr}
                      </p>
                    </div>
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white transition group-hover:scale-105 ${gStyle.circleActive}`}
                    >
                      {isComplete ? (
                        <Check className="h-5 w-5 stroke-[3]" />
                      ) : (
                        <ChevronRight className="h-5 w-5" />
                      )}
                    </div>
                  </div>

                  {/* 10-theme segmented progress preview */}
                  <div className="mt-3.5 grid grid-cols-10 gap-1" aria-hidden="true">
                    {group.themes.map((t) => {
                      const tDone = t.circles.filter((c) => getCircleProgress(c.id)?.completed).length;
                      const tFull = tDone === t.circles.length && t.circles.length > 0;
                      const tPct = t.circles.length > 0 ? Math.round((tDone / t.circles.length) * 100) : 0;
                      return (
                        <div
                          key={t.id}
                          className="h-2 rounded-full bg-slate-100 overflow-hidden"
                          title={`${t.titleTr}: ${tDone}/${t.circles.length}`}
                        >
                          <div
                            className={`h-full rounded-full ${tFull ? 'bg-emerald-500' : gStyle.progressBar}`}
                            style={{ width: `${tPct}%` }}
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-2.5 flex items-center gap-3">
                    <div className="flex-1 h-2.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isComplete ? 'bg-emerald-500' : gStyle.progressBar
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-xs font-extrabold text-slate-600 tabular-nums shrink-0">
                      {done} / {total}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* ================= WINDING CIRCULAR DUOLINGO PATH ================= */
        (() => {
          const gStyle = GROUP_COLORS[activeGroup.color];
          const gDone = getGroupDoneCount(activeGroup);
          const gTotal = activeGroup.allCircles.length;
          const gPct = gTotal > 0 ? Math.round((gDone / gTotal) * 100) : 0;
          const globalIndexById = new Map(
            activeGroup.allCircles.map((c, idx) => [c.id, idx])
          );
          const nextUnfinished = activeGroup.allCircles.find(
            (c) => !getCircleProgress(c.id)?.completed
          );

          return (
            <div className="space-y-6">
              {/* Group Banner */}
              <section
                className={`overflow-hidden border border-slate-200/80 bg-white shadow-xs ${
                  isPrimary ? 'rounded-[2rem]' : 'rounded-3xl'
                }`}
              >
                <div className={`px-6 py-5 ${gStyle.banner}`}>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedGroupId(null);
                        setShowVocabDrawer(false);
                        stopSpeaking();
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 px-3.5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-white/30 cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      {stageCopy.unitsBack(grade)}
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      {nextUnfinished && !showVocabDrawer && (
                        <button
                          type="button"
                          onClick={() => {
                            const targetTheme = activeGroup.themes[nextUnfinished.themeIndex];
                            if (targetTheme) setExpandedThemeId(targetTheme.id);
                            setActiveCircleId(nextUnfinished.id);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-300 px-3.5 py-2 text-xs sm:text-sm font-extrabold text-amber-950 hover:bg-amber-200 cursor-pointer shadow-xs"
                        >
                          <Play className="h-4 w-4 fill-current" />
                          {gDone > 0 ? stageCopy.continuePart : stageCopy.startFirst}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setShowVocabDrawer((v) => !v)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs sm:text-sm font-extrabold text-slate-900 hover:bg-slate-100 cursor-pointer shadow-xs"
                      >
                        <Layers className="h-4 w-4 text-[#065666]" />
                        {showVocabDrawer ? stageCopy.backToTree : stageCopy.vocabBtn}
                      </button>
                    </div>
                  </div>

                  <p className="text-xs font-extrabold uppercase tracking-wider text-white/90 inline-flex items-center gap-1.5">
                    <LanguageFlag lang={lang} size="xs" />
                    <span>
                      {langLabel} · {lang === 'en' ? `Grade ${grade}` : `${grade}. Klasse`} · UNIT {activeGroup.groupNumber} / {groups.length}
                    </span>
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                    UNIT {activeGroup.groupNumber}: {activeGroup.titleTr}
                  </h2>
                  <p className="text-sm text-white/90 mt-1">{activeGroup.subtitleTr}</p>

                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex-1 h-3 rounded-full bg-white/25 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-amber-300 transition-all duration-500"
                        style={{ width: `${gPct}%` }}
                      />
                    </div>
                    <span className="text-xs font-extrabold text-white tabular-nums shrink-0">
                      {gDone} / {gTotal} PART
                    </span>
                  </div>
                </div>
              </section>

              {showVocabDrawer ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-sm font-bold text-slate-700">
                      {stageCopy.vocabNote}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowVocabDrawer(false)}
                      className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      {stageCopy.closeBtn}
                    </button>
                  </div>
                  <UnitVocabLab
                    unitKey={activeGroup.units[0].id}
                    topic={`${grade}. Sınıf ${activeGroup.units[0].titleTarget}`}
                    lang={lang}
                    level={activeGroup.level}
                    stage={stage}
                    seedWords={activeGroup.units[0].vocab.map((v) => ({
                      word: v.word,
                      tr: v.tr,
                      example: v.example,
                    }))}
                    onXpEarned={(amount) =>
                      awardXp({
                        amount,
                        stage,
                        lang,
                        vocabDelta: 1,
                      })
                    }
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Quick Theme Jump Strip (T1–T10) */}
                  <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs">
                    {activeGroup.themes.map((t) => {
                      const tDone = t.circles.filter((c) => getCircleProgress(c.id)?.completed).length;
                      const tFull = tDone === t.circles.length && t.circles.length > 0;
                      const firstGlobalIdx = globalIndexById.get(t.circles[0]?.id ?? '') ?? 0;
                      const tUnlocked = isCircleUnlocked(activeGroup, firstGlobalIdx);
                      const fallbackOpenId =
                        nextUnfinished
                          ? activeGroup.themes[nextUnfinished.themeIndex]?.id
                          : activeGroup.themes[0]?.id;
                      const isOpen = (expandedThemeId ?? fallbackOpenId) === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setExpandedThemeId(t.id);
                            document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                          }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer border ${
                            isOpen
                              ? `${gStyle.banner} border-transparent`
                              : tFull
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                              : tUnlocked
                              ? 'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300'
                              : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-600'
                          }`}
                        >
                          <span>{lang === 'en' ? `T${t.index}` : `T${t.index}`}</span>
                          <span className="tabular-nums opacity-85">{tDone}/{t.circles.length}</span>
                        </button>
                      );
                    })}
                  </div>

                  {activeGroup.themes.map((theme) => {
                    const tDone = theme.circles.filter((c) => getCircleProgress(c.id)?.completed).length;
                    const tTotal = theme.circles.length;
                    const tFull = tDone === tTotal && tTotal > 0;
                    const fallbackOpenId =
                      nextUnfinished
                        ? activeGroup.themes[nextUnfinished.themeIndex]?.id
                        : activeGroup.themes[0]?.id;
                    const isOpen = (expandedThemeId ?? fallbackOpenId) === theme.id;

                    return (
                    <section
                      id={theme.id}
                      key={theme.id}
                      className={`overflow-hidden border border-slate-200/80 bg-white shadow-xs ${
                        isPrimary ? 'rounded-[2rem]' : 'rounded-3xl'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedThemeId(isOpen ? '' : theme.id)}
                        className={`w-full text-left flex items-center justify-between gap-3 px-6 py-4 cursor-pointer transition hover:brightness-[0.98] ${gStyle.softBg} ${isOpen ? `border-b ${gStyle.border}` : ''}`}
                      >
                        <div className="min-w-0">
                          <p
                            className={`text-[11px] font-extrabold uppercase tracking-wider ${gStyle.text}`}
                          >
                            {theme.titleTr}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5 truncate">
                            {theme.subtitleTr}
                          </p>
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0">
                          <span
                            className={`rounded-xl px-3 py-1 text-xs font-extrabold tabular-nums ${
                              tFull ? 'bg-emerald-100 text-emerald-800' : gStyle.badge
                            }`}
                          >
                            {tDone}/{tTotal} PART
                          </span>
                          <ChevronDown
                            className={`h-5 w-5 text-slate-500 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </div>
                      </button>

                      {isOpen && (
                      <div className="py-10 px-4 flex flex-col items-center gap-6">
                        {theme.circles.map((circle, localIdx) => {
                          const globalIdx = globalIndexById.get(circle.id) ?? 0;
                          const prog = getCircleProgress(circle.id);
                          const isDone = Boolean(prog?.completed);
                          const unlocked = isCircleUnlocked(activeGroup, globalIdx);
                          const isCurrent = unlocked && !isDone;
                          const isTrophy = circle.kind === 'trophy';
                          const Icon = CIRCLE_ICON[circle.kind];
                          const offsetX =
                            WINDING_OFFSETS[globalIdx % WINDING_OFFSETS.length];
                          const shaking = lockedShakeId === circle.id;

                          return (
                            <div
                              key={circle.id}
                              className="relative flex flex-col items-center w-full max-w-sm"
                            >
                              {localIdx > 0 && (
                                <div
                                  aria-hidden="true"
                                  className={`-mt-6 mb-2 h-6 w-1.5 rounded-full ${
                                    isDone || unlocked ? gStyle.connector : 'bg-slate-200'
                                  }`}
                                />
                              )}

                              <div
                                className={`flex flex-col items-center transition-transform duration-300 ${
                                  shaking ? 'animate-shake' : ''
                                }`}
                                style={
                                  offsetX
                                    ? { transform: `translateX(${offsetX}px)` }
                                    : undefined
                                }
                              >
                                {isCurrent && (
                                  <div className="mb-2 rounded-xl border-2 border-slate-200 bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#065666] shadow-sm animate-float-slow">
                                    {stageCopy.startBadge(circle.xpReward)}
                                  </div>
                                )}

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleSelectCircle(activeGroup, circle, globalIdx)
                                  }
                                  aria-label={`${circle.labelTr} - ${
                                    !unlocked
                                      ? lang === 'en' ? 'Locked' : 'Gesperrt'
                                      : isDone
                                      ? stageCopy.completedBadge
                                      : 'Start'
                                  }`}
                                  className={`relative flex items-center justify-center rounded-full border-b-[6px] transition-all duration-150 cursor-pointer ${
                                    isTrophy
                                      ? 'w-[92px] h-[92px] sm:w-[98px] sm:h-[98px]'
                                      : 'w-[76px] h-[76px] sm:w-[84px] sm:h-[84px]'
                                  } ${
                                    !unlocked
                                      ? 'bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed'
                                      : isDone
                                      ? isTrophy
                                        ? 'bg-gradient-to-b from-amber-300 to-amber-500 border-amber-700 text-white shadow-md hover:-translate-y-0.5'
                                        : 'bg-emerald-500 border-emerald-700 text-white shadow-md hover:-translate-y-0.5'
                                      : isTrophy
                                      ? 'bg-amber-400 border-amber-600 text-amber-950 shadow-lg ring-[8px] ring-amber-200/80 hover:-translate-y-1'
                                      : `${gStyle.circleActive} shadow-lg ring-[8px] ${gStyle.circleRing} hover:-translate-y-1 active:translate-y-0.5`
                                  }`}
                                >
                                  {!unlocked ? (
                                    <Lock className="w-7 h-7" />
                                  ) : isDone && !isTrophy ? (
                                    <Check className="w-9 h-9 stroke-[3]" />
                                  ) : (
                                    <Icon className={isTrophy ? 'w-10 h-10' : 'w-8 h-8'} />
                                  )}

                                  {unlocked && (
                                    <span
                                      aria-hidden="true"
                                      className="absolute top-2 left-4 w-5 h-2 rounded-full bg-white/30 rotate-[-20deg]"
                                    />
                                  )}
                                </button>

                                <div className="mt-2.5 text-center max-w-[210px]">
                                  <div className="flex items-center justify-center gap-1">
                                    <span
                                      className={`text-xs font-extrabold uppercase tracking-wider ${
                                        !unlocked
                                          ? 'text-slate-400'
                                          : isDone
                                          ? 'text-emerald-700'
                                          : 'text-slate-900'
                                      }`}
                                    >
                                      {circle.labelTr}
                                    </span>
                                    {isDone && (
                                      <span className="inline-flex items-center">
                                        {[1, 2, 3].map((s) => (
                                          <Star
                                            key={s}
                                            className={`h-3 w-3 ${
                                              s <= (prog?.stars ?? 0)
                                                ? 'fill-amber-400 text-amber-400'
                                                : 'text-slate-200'
                                            }`}
                                          />
                                        ))}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[11px] font-medium text-slate-500 mt-0.5 leading-snug">
                                    {circle.subtitleTr}
                                  </p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      )}
                    </section>
                    );
                  })}

                  {/* Prev / Next UNIT navigation */}
                  {(prevGroup || nextGroup) && (
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      {prevGroup ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedGroupId(prevGroup.id);
                            setExpandedThemeId(null);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 hover:border-[#065666] hover:text-[#065666] cursor-pointer"
                        >
                          <ArrowLeft className="h-4 w-4" />
                          UNIT {prevGroup.groupNumber}: {prevGroup.titleTr}
                        </button>
                      ) : (
                        <span />
                      )}
                      {nextGroup && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedGroupId(nextGroup.id);
                            setExpandedThemeId(null);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-2 rounded-2xl bg-[#065666] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#04414D] cursor-pointer"
                        >
                          UNIT {nextGroup.groupNumber}: {nextGroup.titleTr}
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })()
      )}

      {/* Duolingo Interactive Lesson Modal */}
      {activeCircle && (
        <DuolingoLessonModal
          key={activeCircle.id}
          circle={activeCircle}
          hasNextCircle={Boolean(nextCircleInGroup)}
          onClose={() => setActiveCircleId(null)}
          onComplete={(result) => handleCompleteCircle(activeCircle, result)}
          onNextCircle={() => {
            if (nextCircleInGroup) {
              const targetTheme = activeGroup?.themes[nextCircleInGroup.themeIndex];
              if (targetTheme) setExpandedThemeId(targetTheme.id);
              setActiveCircleId(nextCircleInGroup.id);
            } else {
              setActiveCircleId(null);
            }
          }}
        />
      )}
    </div>
  );
};
