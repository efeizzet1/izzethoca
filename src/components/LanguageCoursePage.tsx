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
  CEFR_LEVELS,
  ENGLISH_COURSES,
  GERMAN_COURSES,
  type CefrLevelId,
  type CourseLanguage,
} from '../data/cefrCourses';
import {
  GROUP_COLORS,
  getCefrGroups,
  getLevelStats,
  type CefrCircleNode,
  type CefrGroup,
  type CircleKind,
} from '../data/cefrDuolingoEngine';
import { useAuth } from '../context/AuthContext';
import { stopSpeaking } from '../lib/audio';
import { DuolingoLessonModal } from './DuolingoLessonModal';
import { UnitVocabLab } from './UnitVocabLab';
import { LeaderboardWidget } from './LeaderboardWidget';
import { LanguageFlag } from './LanguageFlag';
import { COURSE_LEVEL_COPY, COURSE_UI_COPY } from '../data/targetLangLabels';
import type { NodeKind } from '../types';

interface LanguageCoursePageProps {
  lang: CourseLanguage;
}

const PROGRESS_KEY = 'izzet_hoca_duolingo_circles_v1';

type LocalCircleProgress = Record<
  string,
  { completed: boolean; score: number; stars: number; xpEarned: number }
>;

function loadLocalCircleProgress(): LocalCircleProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as LocalCircleProgress;
  } catch {
    return {};
  }
}

function saveLocalCircleProgress(data: LocalCircleProgress) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}

const LEVEL_ACCENTS: Record<CefrLevelId, string> = {
  A1: 'border-emerald-200 hover:border-emerald-500 bg-gradient-to-br from-emerald-50/90 to-white',
  A2: 'border-sky-200 hover:border-sky-500 bg-gradient-to-br from-sky-50/90 to-white',
  B1: 'border-indigo-200 hover:border-indigo-500 bg-gradient-to-br from-indigo-50/90 to-white',
  B2: 'border-violet-200 hover:border-violet-500 bg-gradient-to-br from-violet-50/90 to-white',
  C1: 'border-amber-200 hover:border-amber-500 bg-gradient-to-br from-amber-50/90 to-white',
  C2: 'border-rose-200 hover:border-rose-500 bg-gradient-to-br from-rose-50/90 to-white',
};

const LEVEL_BADGE: Record<CefrLevelId, string> = {
  A1: 'bg-emerald-600 text-white',
  A2: 'bg-sky-600 text-white',
  B1: 'bg-indigo-600 text-white',
  B2: 'bg-violet-600 text-white',
  C1: 'bg-amber-600 text-white',
  C2: 'bg-rose-600 text-white',
};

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

// Smooth winding S-curve offsets for Duolingo circles
const WINDING_OFFSETS = [0, 56, 86, 56, 0, -56, -86, -56];

export const LanguageCoursePage: React.FC<LanguageCoursePageProps> = ({
  lang,
}) => {
  const courses = lang === 'en' ? ENGLISH_COURSES : GERMAN_COURSES;
  const ui = COURSE_UI_COPY[lang];
  const langLabel = ui.langName;
  const { nodeProgressMap, markNodeComplete, awardXp } = useAuth();

  const [selectedLevelId, setSelectedLevelId] = useState<CefrLevelId | null>(null);
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [expandedThemeId, setExpandedThemeId] = useState<string | null>(null);
  const [activeCircleId, setActiveCircleId] = useState<string | null>(null);
  const [showVocabDrawer, setShowVocabDrawer] = useState(false);
  const [lockedShakeId, setLockedShakeId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [localProgress, setLocalProgress] = useState<LocalCircleProgress>(() =>
    loadLocalCircleProgress()
  );

  // Reset navigation when language tab switches
  useEffect(() => {
    setSelectedLevelId(null);
    setSelectedGroupId(null);
    setExpandedThemeId(null);
    setActiveCircleId(null);
    setShowVocabDrawer(false);
    setToastMsg(null);
    stopSpeaking();
  }, [lang]);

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
        xpEarned: cloud.xpEarned ?? 20,
      };
    }
    if (local?.completed) return local;
    return null;
  };

  const levelGroups: CefrGroup[] = useMemo(() => {
    if (!selectedLevelId) return [];
    return getCefrGroups(lang, selectedLevelId);
  }, [lang, selectedLevelId]);

  const activeGroup: CefrGroup | null = useMemo(
    () => levelGroups.find((g) => g.id === selectedGroupId) ?? null,
    [levelGroups, selectedGroupId]
  );

  const activeGroupIndex = useMemo(() => {
    if (!activeGroup) return -1;
    return levelGroups.findIndex((g) => g.id === activeGroup.id);
  }, [levelGroups, activeGroup]);

  const prevGroup = activeGroupIndex > 0 ? levelGroups[activeGroupIndex - 1] : null;
  const nextGroup =
    activeGroupIndex >= 0 && activeGroupIndex < levelGroups.length - 1
      ? levelGroups[activeGroupIndex + 1]
      : null;

  const activeCircle: CefrCircleNode | null = useMemo(() => {
    if (!activeGroup || !activeCircleId) return null;
    return activeGroup.allCircles.find((c) => c.id === activeCircleId) ?? null;
  }, [activeGroup, activeCircleId]);

  const nextCircleInGroup: CefrCircleNode | null = useMemo(() => {
    if (!activeGroup || !activeCircle) return null;
    const idx = activeGroup.allCircles.findIndex((c) => c.id === activeCircle.id);
    if (idx >= 0 && idx < activeGroup.allCircles.length - 1) {
      return activeGroup.allCircles[idx + 1];
    }
    return null;
  }, [activeGroup, activeCircle]);

  // Language-wide overview counts
  const langTotals = useMemo(() => {
    let totalGroups = 0;
    let totalCircles = 0;
    let completedCircles = 0;
    CEFR_LEVELS.forEach((lvl) => {
      const groups = getCefrGroups(lang, lvl);
      totalGroups += groups.length;
      groups.forEach((g) => {
        totalCircles += g.allCircles.length;
        g.allCircles.forEach((c) => {
          if (getCircleProgress(c.id)?.completed) completedCircles += 1;
        });
      });
    });
    return { totalGroups, totalCircles, completedCircles };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, nodeProgressMap, localProgress]);

  const isCircleUnlocked = (group: CefrGroup, circleIdx: number): boolean => {
    if (circleIdx === 0) return true;
    const prev = group.allCircles[circleIdx - 1];
    return Boolean(getCircleProgress(prev.id)?.completed);
  };

  const getGroupDoneCount = (group: CefrGroup): number =>
    group.allCircles.filter((c) => getCircleProgress(c.id)?.completed).length;

  const getGroupEarnedXp = (group: CefrGroup): number =>
    group.allCircles.reduce(
      (sum, c) => sum + (getCircleProgress(c.id)?.xpEarned ?? 0),
      0
    );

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
      saveLocalCircleProgress(next);
      return next;
    });

    try {
      await markNodeComplete({
        nodeId: circle.id,
        trackKey: `duol-${lang}-${circle.level}`,
        stage: 'cefr',
        lang,
        kind: circleKindToNodeKind(circle.kind),
        score: result.score,
        xpReward: result.xpEarned,
      });
    } catch {
      // Local progress already saved safely
    }
  };

  const handleContinueNext = () => {
    for (const g of levelGroups) {
      for (let i = 0; i < g.allCircles.length; i++) {
        const c = g.allCircles[i];
        if (!getCircleProgress(c.id)?.completed) {
          setSelectedGroupId(g.id);
          setActiveCircleId(c.id);
          return;
        }
      }
    }
    if (levelGroups[0]) {
      setSelectedGroupId(levelGroups[0].id);
      setActiveCircleId(levelGroups[0].allCircles[0]?.id ?? null);
    }
  };

  const handleSelectCircle = (group: CefrGroup, circle: CefrCircleNode, idx: number) => {
    if (!isCircleUnlocked(group, idx)) {
      setLockedShakeId(circle.id);
      const prevPartLocal = idx > 0 ? ((idx - 1) % 10) + 1 : 1;
      showTempToast(ui.lockedToast(prevPartLocal));
      setTimeout(() => setLockedShakeId(null), 420);
      return;
    }
    setActiveCircleId(circle.id);
  };

  const levelDoneCircles = useMemo(
    () => levelGroups.reduce((s, g) => s + getGroupDoneCount(g), 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [levelGroups, nodeProgressMap, localProgress]
  );
  const levelTotalCircles = useMemo(
    () => levelGroups.reduce((s, g) => s + g.allCircles.length, 0),
    [levelGroups]
  );

  return (
    <div className="min-h-screen bg-[#F1F6F8]">
      <div className="page-container py-8 space-y-6">
        {/* Toast notification */}
        {toastMsg && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-slate-900 text-white text-sm font-bold shadow-xl flex items-center gap-2 animate-pop-in">
            <Lock className="w-4 h-4 text-amber-400 shrink-0" />
            {toastMsg}
          </div>
        )}

        {!selectedLevelId ? (
          /* ================= 1. LEVEL SELECTION (A1–C2) ================= */
          <>
            <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#065666]">
                    {ui.eyebrow}
                  </p>
                  <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
                    <LanguageFlag lang={lang} size="lg" />
                    <span>{ui.pageTitle}</span>
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <div className="rounded-2xl bg-[#E0F2F4] px-4 py-3 text-center min-w-[96px]">
                    <p className="text-2xl font-extrabold text-[#065666] tabular-nums">
                      {langTotals.totalGroups}
                    </p>
                    <p className="text-xs text-[#065666] font-semibold">UNIT</p>
                  </div>
                  <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-center min-w-[104px]">
                    <p className="text-2xl font-extrabold text-emerald-700 tabular-nums">
                      {langTotals.totalCircles}
                    </p>
                    <p className="text-xs text-emerald-700 font-semibold">PART</p>
                  </div>
                  <div className="rounded-2xl bg-amber-50 px-4 py-3 text-center min-w-[104px]">
                    <p className="text-2xl font-extrabold text-amber-700 tabular-nums">
                      {langTotals.completedCircles}
                    </p>
                    <p className="text-xs text-amber-800 font-semibold">{ui.completedStat}</p>
                  </div>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
              <div className="xl:col-span-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {courses.map((course) => {
                    const stats = getLevelStats(lang, course.id);
                    const groups = getCefrGroups(lang, course.id);
                    const done = groups.reduce((s, g) => s + getGroupDoneCount(g), 0);
                    const pct =
                      stats.totalCircles > 0
                        ? Math.round((done / stats.totalCircles) * 100)
                        : 0;

                    return (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() => {
                          setSelectedLevelId(course.id);
                          setSelectedGroupId(null);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`group text-left p-5 border-2 border-b-[5px] rounded-3xl transition hover:-translate-y-0.5 hover:shadow-md cursor-pointer flex flex-col justify-between ${LEVEL_ACCENTS[course.id]}`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <span
                              className={`px-3.5 py-1 rounded-xl text-base font-extrabold ${LEVEL_BADGE[course.id]}`}
                            >
                              {course.id}
                            </span>
                            <ChevronRight className="w-5 h-5 text-slate-400 transition-transform group-hover:translate-x-1" />
                          </div>
                          <p className="text-xs font-bold text-[#065666] mb-1">
                            {COURSE_LEVEL_COPY[lang][course.id].band}
                          </p>
                          <p className="font-display font-bold text-slate-900 text-base">
                            {COURSE_LEVEL_COPY[lang][course.id].title}
                          </p>
                          <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                            {COURSE_LEVEL_COPY[lang][course.id].goal}
                          </p>
                        </div>

                        <div className="mt-5 pt-3 border-t border-slate-200/70 space-y-2">
                          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                            <span>{stats.groupCount} UNIT · {stats.totalCircles} PART</span>
                            <span className="tabular-nums text-[#065666]">%{pct}</span>
                          </div>
                          <div className="h-2.5 w-full rounded-full bg-slate-200/80 overflow-hidden">
                            <div
                              className="h-full bg-[#065666] rounded-full transition-all"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <aside className="xl:col-span-4 space-y-6">
                <LeaderboardWidget
                  variant="inline"
                  schoolStage="cefr"
                  orderByField={lang === 'en' ? 'englishXp' : 'germanXp'}
                  maxResults={5}
                  title={ui.leaderboardTitle}
                  subtitle={ui.leaderboardSubtitle}
                />
              </aside>
            </div>
          </>
        ) : !activeGroup ? (
          /* ================= 2. LEVEL GROUPS GRID (e.g., A1 -> 10 GROUPS) ================= */
          <div className="space-y-6">
            <section className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLevelId(null);
                    setSelectedGroupId(null);
                    stopSpeaking();
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-bold rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {ui.allLevels}
                </button>

                <div className="flex flex-wrap items-center gap-1.5">
                  {CEFR_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        setSelectedLevelId(lvl);
                        setSelectedGroupId(null);
                      }}
                      className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                        lvl === selectedLevelId
                          ? LEVEL_BADGE[lvl]
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#065666] inline-flex items-center gap-1.5">
                    <LanguageFlag lang={lang} size="xs" />
                    <span>{ui.levelSuffix(selectedLevelId, levelGroups.length)}</span>
                  </p>
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                    {selectedLevelId} — UNIT 1–{levelGroups.length}
                  </h1>
                  <p className="text-sm text-slate-600 mt-1">
                    {ui.levelSubtitle(levelDoneCircles, levelTotalCircles)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleContinueNext}
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-emerald-500 border-b-4 border-emerald-700 hover:bg-emerald-600 text-white text-sm font-extrabold shadow-sm cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {ui.continueBtn}
                </button>
              </div>
            </section>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
              {/* 10 Thematic Group Cards */}
              <div className="xl:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {levelGroups.map((group) => {
                  const style = GROUP_COLORS[group.color];
                  const done = getGroupDoneCount(group);
                  const total = group.allCircles.length;
                  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                  const earnedXp = getGroupEarnedXp(group);
                  const completed = done === total && total > 0;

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
                      className={`group text-left bg-white border-2 ${style.border} rounded-3xl overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition cursor-pointer flex flex-col justify-between`}
                    >
                      {/* Colored Group Header */}
                      <div className={`px-5 py-3.5 ${style.banner} flex items-center justify-between gap-2`}>
                        <div className="min-w-0">
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-white/90">
                            {selectedLevelId} · UNIT {group.groupNumber}
                          </span>
                          <h2 className="font-display font-extrabold text-base text-white truncate">
                            {group.titleTr}
                          </h2>
                        </div>
                        {completed ? (
                          <span className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center shrink-0">
                            <Trophy className="w-4 h-4 text-amber-200" />
                          </span>
                        ) : (
                          <ChevronRight className="w-5 h-5 text-white/90 shrink-0 transition-transform group-hover:translate-x-0.5" />
                        )}
                      </div>

                      {/* Body & Mini Circular Path Preview */}
                      <div className="p-5 space-y-4">
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {group.subtitleTr}
                        </p>

                        {/* Compact 10-theme progress indicators */}
                        <div className="grid grid-cols-5 gap-1.5">
                          {group.themes.map((theme) => {
                            const tDone = theme.circles.filter((c) => getCircleProgress(c.id)?.completed).length;
                            const tTotal = theme.circles.length;
                            const tFull = tDone === tTotal && tTotal > 0;
                            const tFirstIdx = group.allCircles.findIndex((c) => c.id === theme.circles[0]?.id);
                            const tUnlocked = tFirstIdx >= 0 && isCircleUnlocked(group, tFirstIdx);
                            return (
                              <span
                                key={theme.id}
                                title={`${theme.titleTr}: ${tDone}/${tTotal} PART`}
                                className={`px-1.5 py-1 rounded-lg border text-[10px] font-extrabold text-center tabular-nums ${
                                  tFull
                                    ? 'bg-emerald-500 border-emerald-600 text-white'
                                    : tUnlocked
                                    ? `${style.softBg} ${style.border} ${style.text}`
                                    : 'bg-slate-50 border-slate-200 text-slate-400'
                                }`}
                              >
                                T{theme.index} · {tDone}/{tTotal}
                              </span>
                            );
                          })}
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span className={style.text}>
                              {ui.themesCount(group.themes.length, total)}
                            </span>
                            <span className="text-slate-600 tabular-nums">
                              {done}/{total} {earnedXp > 0 ? `· +${earnedXp} XP` : ''}
                            </span>
                          </div>
                          <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${style.progressBar}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <aside className="xl:col-span-4 space-y-6">
                <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-[#065666]">
                    <Flame className="w-5 h-5 fill-amber-400 text-amber-500" />
                    <h3 className="font-display font-extrabold text-slate-900">
                      {ui.howTitle}
                    </h3>
                  </div>
                  <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
                    {ui.howSteps(levelGroups.length).map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </div>

                <LeaderboardWidget
                  variant="inline"
                  schoolStage="cefr"
                  orderByField={lang === 'en' ? 'englishXp' : 'germanXp'}
                  maxResults={5}
                  title={ui.leaderboardTitle}
                  subtitle={ui.leaderboardSubtitle}
                />
              </aside>
            </div>
          </div>
        ) : (
          /* ================= 3. GROUP WINDING CIRCULAR DUOLINGO PATH ================= */
          <div className="space-y-6">
            {(() => {
              const gStyle = GROUP_COLORS[activeGroup.color];
              const gDone = getGroupDoneCount(activeGroup);
              const gTotal = activeGroup.allCircles.length;
              const gPct = gTotal > 0 ? Math.round((gDone / gTotal) * 100) : 0;
              const globalIndexById = new Map(
                activeGroup.allCircles.map((c, idx) => [c.id, idx])
              );

              return (
                <>
                  {/* Group Sticky-like Header Banner */}
                  <section className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-xs">
                    <div className={`px-6 py-5 ${gStyle.banner}`}>
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedGroupId(null);
                            setShowVocabDrawer(false);
                            stopSpeaking();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs sm:text-sm font-bold cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          {ui.backToUnits(selectedLevelId)}
                        </button>

                        <button
                          type="button"
                          onClick={() => setShowVocabDrawer((v) => !v)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs sm:text-sm font-extrabold cursor-pointer shadow-xs"
                        >
                          <Layers className="w-4 h-4 text-[#065666]" />
                          {showVocabDrawer ? ui.backToTree : ui.vocabLabBtn}
                        </button>
                      </div>

                      <p className="text-xs font-extrabold uppercase tracking-wider text-white/90 inline-flex items-center gap-1.5">
                        <LanguageFlag lang={lang} size="xs" />
                        <span>{langLabel} · {selectedLevelId} · UNIT {activeGroup.groupNumber} / {levelGroups.length}</span>
                      </p>
                      <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                        UNIT {activeGroup.groupNumber}: {activeGroup.titleTr}
                      </h1>
                      <p className="text-sm text-white/90 mt-1">
                        {activeGroup.subtitleTr}
                      </p>

                      <div className="mt-4 flex items-center gap-3">
                        <div className="flex-1 h-3 rounded-full bg-white/25 overflow-hidden">
                          <div
                            className="h-full bg-amber-300 rounded-full transition-all duration-500"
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
                    /* Optional On-Demand Vocabulary Reference */
                    <div className="space-y-4">
                      <div className="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-4">
                        <p className="text-sm font-bold text-slate-700">
                          {ui.vocabLabNote}
                        </p>
                        <button
                          type="button"
                          onClick={() => setShowVocabDrawer(false)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          {ui.closeBtn}
                        </button>
                      </div>
                      <UnitVocabLab
                        unitKey={activeGroup.units[0].id}
                        topic={`${activeGroup.level} ${activeGroup.units[0].titleTarget}`}
                        lang={lang}
                        level={activeGroup.level}
                        stage="cefr"
                        seedWords={activeGroup.units[0].vocab.map((v) => ({
                          word: v.word,
                          tr: v.tr,
                          example: v.example,
                        }))}
                        onXpEarned={(amount) =>
                          awardXp({
                            amount,
                            stage: 'cefr',
                            lang,
                            vocabDelta: 1,
                          })
                        }
                      />
                    </div>
                  ) : (
                    /* Winding Circular Duolingo Path */
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                      <div className="xl:col-span-8 space-y-4">
                        {/* Quick Theme Jump Strip (T1–T10) */}
                        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs">
                          {activeGroup.themes.map((t) => {
                            const tDone = t.circles.filter((c) => getCircleProgress(c.id)?.completed).length;
                            const tFirstIdx = globalIndexById.get(t.circles[0]?.id ?? '') ?? 0;
                            const tUnlocked = isCircleUnlocked(activeGroup, tFirstIdx);
                            const tFull = tDone === t.circles.length && t.circles.length > 0;
                            const nextUnfinished = activeGroup.allCircles.find((c) => !getCircleProgress(c.id)?.completed);
                            const fallbackOpenId = nextUnfinished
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
                                <span>T{t.index}</span>
                                <span className="tabular-nums opacity-85">{tDone}/{t.circles.length}</span>
                              </button>
                            );
                          })}
                        </div>

                        {activeGroup.themes.map((theme) => {
                          const tDone = theme.circles.filter((c) => getCircleProgress(c.id)?.completed).length;
                          const tTotal = theme.circles.length;
                          const tFull = tDone === tTotal && tTotal > 0;
                          const nextUnfinished = activeGroup.allCircles.find((c) => !getCircleProgress(c.id)?.completed);
                          const fallbackOpenId = nextUnfinished
                            ? activeGroup.themes[nextUnfinished.themeIndex]?.id
                            : activeGroup.themes[0]?.id;
                          const isOpen = (expandedThemeId ?? fallbackOpenId) === theme.id;

                          return (
                          <section
                            id={theme.id}
                            key={theme.id}
                            className="bg-white border border-slate-200/80 rounded-3xl shadow-xs overflow-hidden"
                          >
                            {/* Theme Accordion Header */}
                            <button
                              type="button"
                              onClick={() => setExpandedThemeId(isOpen ? '' : theme.id)}
                              className={`w-full text-left px-6 py-4 ${gStyle.softBg} ${isOpen ? `border-b ${gStyle.border}` : ''} flex items-center justify-between gap-3 cursor-pointer transition hover:brightness-[0.98]`}
                            >
                              <div className="min-w-0">
                                <p className={`text-[11px] font-extrabold uppercase tracking-wider ${gStyle.text}`}>
                                  {theme.titleTr}
                                </p>
                                <p className="text-xs text-slate-600 mt-0.5 truncate">
                                  {theme.subtitleTr}
                                </p>
                              </div>
                              <div className="flex items-center gap-2.5 shrink-0">
                                <span className={`px-3 py-1 rounded-xl text-xs font-extrabold tabular-nums ${tFull ? 'bg-emerald-100 text-emerald-800' : gStyle.badge}`}>
                                  {tDone}/{tTotal} PART
                                </span>
                                <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                              </div>
                            </button>

                            {/* Round Circular Nodes Path */}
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
                                    {/* Connector dot trail */}
                                    {localIdx > 0 && (
                                      <div
                                        aria-hidden="true"
                                        className={`-mt-6 mb-2 h-6 w-1.5 rounded-full ${
                                          isDone || unlocked
                                            ? gStyle.connector
                                            : 'bg-slate-200'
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
                                      {/* Floating "BAŞLA" bubble above current unlocked circle */}
                                      {isCurrent && (
                                        <div className="mb-2 px-3 py-1 rounded-xl bg-white border-2 border-slate-200 shadow-sm text-[11px] font-extrabold uppercase tracking-wider text-[#065666] animate-float-slow">
                                          {ui.startBadge(circle.xpReward)}
                                        </div>
                                      )}

                                      {/* Round 3D Circle Button */}
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleSelectCircle(activeGroup, circle, globalIdx)
                                        }
                                        aria-label={`${circle.labelTr} - ${
                                          !unlocked
                                            ? lang === 'en' ? 'Locked' : 'Gesperrt'
                                            : isDone
                                            ? ui.completedStat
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
                                            ? `bg-amber-400 border-amber-600 text-amber-950 shadow-lg ring-[8px] ring-amber-200/80 hover:-translate-y-1`
                                            : `${gStyle.circleActive} shadow-lg ring-[8px] ${gStyle.circleRing} hover:-translate-y-1 active:translate-y-0.5`
                                        }`}
                                      >
                                        {!unlocked ? (
                                          <Lock className="w-7 h-7" />
                                        ) : isDone && !isTrophy ? (
                                          <Check className="w-9 h-9 stroke-[3]" />
                                        ) : (
                                          <Icon
                                            className={
                                              isTrophy ? 'w-10 h-10' : 'w-8 h-8'
                                            }
                                          />
                                        )}

                                        {/* Inner gloss highlight */}
                                        {unlocked && (
                                          <span
                                            aria-hidden="true"
                                            className="absolute top-2 left-4 w-5 h-2 rounded-full bg-white/30 rotate-[-20deg]"
                                          />
                                        )}
                                      </button>

                                      {/* Stars row for completed circle */}
                                      {isDone && (
                                        <div className="mt-2 flex items-center gap-0.5">
                                          {[1, 2, 3].map((s) => (
                                            <Star
                                              key={s}
                                              className={`w-3.5 h-3.5 ${
                                                s <= (prog?.stars ?? 2)
                                                  ? 'fill-amber-400 text-amber-500'
                                                  : 'fill-slate-200 text-slate-300'
                                              }`}
                                            />
                                          ))}
                                        </div>
                                      )}

                                      {/* Concise Label */}
                                      <p
                                        className={`mt-1.5 text-sm font-extrabold text-center ${
                                          !unlocked
                                            ? 'text-slate-400'
                                            : 'text-slate-900'
                                        }`}
                                      >
                                        {circle.labelTr}
                                      </p>
                                      <p className="text-[11px] font-medium text-slate-500 text-center max-w-[160px]">
                                        {!unlocked
                                          ? lang === 'en' ? 'Locked' : 'Gesperrt'
                                          : isDone
                                          ? `${lang === 'en' ? 'Review' : 'Wiederholen'} · %${prog?.score ?? 100}`
                                          : circle.subtitleTr}
                                      </p>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                            )}
                          </section>
                          );
                        })}

                        {/* Prev / Next UNIT Navigation */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                          {prevGroup ? (
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedGroupId(prevGroup.id);
                                setExpandedThemeId(null);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white border border-slate-200 hover:border-[#065666] text-sm font-bold text-slate-800 cursor-pointer"
                            >
                              <ArrowLeft className="w-4 h-4" />
                              UNIT {prevGroup.groupNumber}: {prevGroup.titleTr}
                            </button>
                          ) : (
                            <div />
                          )}
                          {nextGroup && (
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedGroupId(nextGroup.id);
                                setExpandedThemeId(null);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#065666] hover:bg-[#04414D] text-white text-sm font-bold cursor-pointer"
                            >
                              UNIT {nextGroup.groupNumber}: {nextGroup.titleTr}
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      <aside className="xl:col-span-4 space-y-6">
                        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs space-y-3">
                          <h3 className="font-display font-extrabold text-slate-900">
                            UNIT {activeGroup.groupNumber} {lang === 'en' ? 'Summary' : 'Übersicht'}
                          </h3>
                          <div className="grid grid-cols-2 gap-3 text-center">
                            <div className={`p-3 rounded-2xl ${gStyle.softBg}`}>
                              <p className={`text-xl font-extrabold tabular-nums ${gStyle.text}`}>
                                {gDone}/{gTotal}
                              </p>
                              <p className="text-xs font-semibold text-slate-600">
                                {ui.completedStat}
                              </p>
                            </div>
                            <div className="p-3 rounded-2xl bg-amber-50">
                              <p className="text-xl font-extrabold text-amber-600 tabular-nums">
                                +{getGroupEarnedXp(activeGroup)}
                              </p>
                              <p className="text-xs font-semibold text-amber-800">
                                {lang === 'en' ? 'XP Earned' : 'Gesammelte XP'}
                              </p>
                            </div>
                          </div>
                        </div>

                        <LeaderboardWidget
                          variant="inline"
                          schoolStage="cefr"
                          orderByField={lang === 'en' ? 'englishXp' : 'germanXp'}
                          maxResults={5}
                          title={ui.leaderboardTitle}
                          subtitle={ui.leaderboardSubtitle}
                        />
                      </aside>
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        )}
      </div>

      {/* ================= FULLSCREEN DUOLINGO LESSON RUNNER ================= */}
      {activeCircle && activeGroup && (
        <DuolingoLessonModal
          key={activeCircle.id}
          circle={activeCircle}
          hasNextCircle={Boolean(nextCircleInGroup)}
          onClose={() => {
            setActiveCircleId(null);
            stopSpeaking();
          }}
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

export default LanguageCoursePage;
