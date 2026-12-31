import type { CefrLevelId, CourseLanguage } from './cefrCourses';
import { getCefrTreeUnits, LIFE_DOMAIN_MAP, type CefrTreeUnit } from './cefrTrees';
import { getUnitVocabulary100 } from './vocabBankExpanded';
import type { ExpandedVocabWord } from '../types';

export type GroupColorKey =
  | 'emerald'
  | 'sky'
  | 'amber'
  | 'indigo'
  | 'rose'
  | 'teal'
  | 'violet'
  | 'orange'
  | 'cyan'
  | 'lime';

export interface GroupThemeStyle {
  banner: string;
  circleActive: string;
  circleRing: string;
  badge: string;
  progressBar: string;
  softBg: string;
  border: string;
  text: string;
  connector: string;
}

export const GROUP_COLORS: Record<GroupColorKey, GroupThemeStyle> = {
  emerald: {
    banner: 'bg-emerald-600 text-white border-b-4 border-emerald-700',
    circleActive: 'bg-emerald-500 border-emerald-700 text-white',
    circleRing: 'ring-emerald-200',
    badge: 'bg-emerald-100 text-emerald-800',
    progressBar: 'bg-emerald-500',
    softBg: 'bg-emerald-50/70',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    connector: 'bg-emerald-400',
  },
  sky: {
    banner: 'bg-sky-600 text-white border-b-4 border-sky-700',
    circleActive: 'bg-sky-500 border-sky-700 text-white',
    circleRing: 'ring-sky-200',
    badge: 'bg-sky-100 text-sky-800',
    progressBar: 'bg-sky-500',
    softBg: 'bg-sky-50/70',
    border: 'border-sky-200',
    text: 'text-sky-700',
    connector: 'bg-sky-400',
  },
  amber: {
    banner: 'bg-amber-500 text-white border-b-4 border-amber-600',
    circleActive: 'bg-amber-500 border-amber-700 text-white',
    circleRing: 'ring-amber-200',
    badge: 'bg-amber-100 text-amber-800',
    progressBar: 'bg-amber-500',
    softBg: 'bg-amber-50/70',
    border: 'border-amber-200',
    text: 'text-amber-700',
    connector: 'bg-amber-400',
  },
  indigo: {
    banner: 'bg-indigo-600 text-white border-b-4 border-indigo-700',
    circleActive: 'bg-indigo-500 border-indigo-700 text-white',
    circleRing: 'ring-indigo-200',
    badge: 'bg-indigo-100 text-indigo-800',
    progressBar: 'bg-indigo-500',
    softBg: 'bg-indigo-50/70',
    border: 'border-indigo-200',
    text: 'text-indigo-700',
    connector: 'bg-indigo-400',
  },
  rose: {
    banner: 'bg-rose-600 text-white border-b-4 border-rose-700',
    circleActive: 'bg-rose-500 border-rose-700 text-white',
    circleRing: 'ring-rose-200',
    badge: 'bg-rose-100 text-rose-800',
    progressBar: 'bg-rose-500',
    softBg: 'bg-rose-50/70',
    border: 'border-rose-200',
    text: 'text-rose-700',
    connector: 'bg-rose-400',
  },
  teal: {
    banner: 'bg-[#065666] text-white border-b-4 border-[#04414D]',
    circleActive: 'bg-[#0D9488] border-[#0F766E] text-white',
    circleRing: 'ring-teal-200',
    badge: 'bg-teal-100 text-teal-800',
    progressBar: 'bg-[#0D9488]',
    softBg: 'bg-teal-50/70',
    border: 'border-teal-200',
    text: 'text-[#065666]',
    connector: 'bg-teal-400',
  },
  violet: {
    banner: 'bg-violet-600 text-white border-b-4 border-violet-700',
    circleActive: 'bg-violet-500 border-violet-700 text-white',
    circleRing: 'ring-violet-200',
    badge: 'bg-violet-100 text-violet-800',
    progressBar: 'bg-violet-500',
    softBg: 'bg-violet-50/70',
    border: 'border-violet-200',
    text: 'text-violet-700',
    connector: 'bg-violet-400',
  },
  orange: {
    banner: 'bg-orange-500 text-white border-b-4 border-orange-600',
    circleActive: 'bg-orange-500 border-orange-700 text-white',
    circleRing: 'ring-orange-200',
    badge: 'bg-orange-100 text-orange-800',
    progressBar: 'bg-orange-500',
    softBg: 'bg-orange-50/70',
    border: 'border-orange-200',
    text: 'text-orange-700',
    connector: 'bg-orange-400',
  },
  cyan: {
    banner: 'bg-cyan-600 text-white border-b-4 border-cyan-700',
    circleActive: 'bg-cyan-500 border-cyan-700 text-white',
    circleRing: 'ring-cyan-200',
    badge: 'bg-cyan-100 text-cyan-800',
    progressBar: 'bg-cyan-500',
    softBg: 'bg-cyan-50/70',
    border: 'border-cyan-200',
    text: 'text-cyan-700',
    connector: 'bg-cyan-400',
  },
  lime: {
    banner: 'bg-lime-600 text-white border-b-4 border-lime-700',
    circleActive: 'bg-lime-500 border-lime-700 text-white',
    circleRing: 'ring-lime-200',
    badge: 'bg-lime-100 text-lime-800',
    progressBar: 'bg-lime-500',
    softBg: 'bg-lime-50/70',
    border: 'border-lime-200',
    text: 'text-lime-700',
    connector: 'bg-lime-400',
  },
};

const COLOR_ORDER: GroupColorKey[] = [
  'emerald',
  'sky',
  'amber',
  'indigo',
  'rose',
  'teal',
  'violet',
  'orange',
  'cyan',
  'lime',
];

export type CircleKind =
  | 'vocab'
  | 'match'
  | 'listen'
  | 'grammar'
  | 'sentence'
  | 'reading'
  | 'speaking'
  | 'marathon'
  | 'trophy';

export interface CefrCircleNode {
  id: string;
  groupId: string;
  order: number; // 1-based inside group
  themeIndex: number;
  kind: CircleKind;
  labelTr: string;
  subtitleTr: string;
  xpReward: number;
  vocabOffset: number;
  unit: CefrTreeUnit;
  lang: CourseLanguage;
  level: CefrLevelId;
}

export interface CefrGroupTheme {
  id: string;
  index: number;
  titleTr: string;
  subtitleTr: string;
  unit: CefrTreeUnit;
  circles: CefrCircleNode[];
}

export interface CefrGroup {
  id: string;
  lang: CourseLanguage;
  level: CefrLevelId;
  groupNumber: number;
  titleTr: string;
  subtitleTr: string;
  color: GroupColorKey;
  domainLabels: string[];
  units: CefrTreeUnit[];
  themes: CefrGroupTheme[];
  allCircles: CefrCircleNode[];
}

// Target group counts: A1/A2/B1/B2 = 10 groups, C1/C2 = 8 groups
function getTargetGroupCount(level: CefrLevelId, unitCount: number): number {
  if (level === 'A1' || level === 'A2' || level === 'B1' || level === 'B2') {
    return Math.min(10, unitCount);
  }
  return Math.min(8, unitCount);
}

interface ThemeBlueprint {
  titleEn: string;
  subtitleEn: string;
  titleDe: string;
  subtitleDe: string;
  pattern: CircleKind[];
  labelsEn: string[];
  labelsDe: string[];
}

const TEN_THEME_BLUEPRINTS: ThemeBlueprint[] = [
  {
    titleEn: 'Theme 1: Core Vocabulary',
    subtitleEn: 'Key words, picture cues, listening & quick matches',
    titleDe: 'Thema 1: Grundwortschatz',
    subtitleDe: 'Schlüsselwörter, Bilder, Hören & Zuordnung',
    pattern: ['vocab', 'match', 'vocab', 'listen', 'vocab', 'match', 'listen', 'sentence', 'marathon', 'trophy'],
    labelsEn: ['Word Set 1', 'Quick Match', 'Word Set 2', 'Ear Check', 'Word Set 3', 'Pair Sprint', 'Sound Match', 'Mini Sentence', 'Theme Review', 'Theme Trophy'],
    labelsDe: ['Wortset 1', 'Zuordnung', 'Wortset 2', 'Hörcheck', 'Wortset 3', 'Paar-Sprint', 'Klangtest', 'Kurzsatz', 'Rückblick', 'Themen-Pokal'],
  },
  {
    titleEn: 'Theme 2: Everyday Words',
    subtitleEn: 'Expand your active word pool with visual practice',
    titleDe: 'Thema 2: Alltagswörter',
    subtitleDe: 'Aktiven Wortschatz mit Bildern erweitern',
    pattern: ['vocab', 'listen', 'match', 'vocab', 'sentence', 'match', 'vocab', 'listen', 'marathon', 'trophy'],
    labelsEn: ['Word Set 4', 'Audio Pick', 'Word Match', 'Word Set 5', 'Phrase Build', 'Speed Pairs', 'Word Set 6', 'Listen Drill', 'Theme Review', 'Theme Trophy'],
    labelsDe: ['Wortset 4', 'Hörwahl', 'Zuordnung', 'Wortset 5', 'Satzübung', 'Schnellpaar', 'Wortset 6', 'Hörtraining', 'Rückblick', 'Themen-Pokal'],
  },
  {
    titleEn: 'Theme 3: Listening Lab',
    subtitleEn: 'Sharpen ear recognition and pronunciation clarity',
    titleDe: 'Thema 3: Hörtraining',
    subtitleDe: 'Hörverstehen und Aussprache gezielt schärfen',
    pattern: ['listen', 'vocab', 'listen', 'match', 'listen', 'sentence', 'listen', 'speaking', 'marathon', 'trophy'],
    labelsEn: ['Listen 1', 'Key Terms', 'Listen 2', 'Sound Pairs', 'Listen 3', 'Hear & Build', 'Listen 4', 'Reply Check', 'Audio Sprint', 'Theme Trophy'],
    labelsDe: ['Hören 1', 'Schlüsselwörter', 'Hören 2', 'Klangpaare', 'Hören 3', 'Hören & Bauen', 'Hören 4', 'Antwortcheck', 'Hör-Sprint', 'Themen-Pokal'],
  },
  {
    titleEn: 'Theme 4: Grammar Foundations',
    subtitleEn: 'Master core structures, blanks & sentence accuracy',
    titleDe: 'Thema 4: Grammatik-Grundlagen',
    subtitleDe: 'Zentrale Strukturen, Lückentexte & Sicherheit',
    pattern: ['grammar', 'sentence', 'grammar', 'match', 'grammar', 'sentence', 'listen', 'grammar', 'marathon', 'trophy'],
    labelsEn: ['Rule Focus 1', 'Structure Build', 'Rule Focus 2', 'Form Match', 'Rule Focus 3', 'Pattern Lab', 'Audio Grammar', 'Accuracy Drill', 'Grammar Check', 'Theme Trophy'],
    labelsDe: ['Regel 1', 'Strukturbau', 'Regel 2', 'Formenpaar', 'Regel 3', 'Musterübung', 'Hörgrammatik', 'Präzision', 'Grammatiktest', 'Themen-Pokal'],
  },
  {
    titleEn: 'Theme 5: Sentence Builder',
    subtitleEn: 'Combine words naturally into confident sentences',
    titleDe: 'Thema 5: Satzbau',
    subtitleDe: 'Wörter sicher zu klaren Sätzen verbinden',
    pattern: ['sentence', 'vocab', 'sentence', 'grammar', 'sentence', 'listen', 'sentence', 'match', 'marathon', 'trophy'],
    labelsEn: ['Tile Order 1', 'Word Support', 'Tile Order 2', 'Frame Check', 'Tile Order 3', 'Audio Order', 'Tile Order 4', 'Link Match', 'Sentence Run', 'Theme Trophy'],
    labelsDe: ['Satzbau 1', 'Wortstütze', 'Satzbau 2', 'Satzrahmen', 'Satzbau 3', 'Hörreihenfolge', 'Satzbau 4', 'Zuordnung', 'Satz-Sprint', 'Themen-Pokal'],
  },
  {
    titleEn: 'Theme 6: Reading Comprehension',
    subtitleEn: 'Short texts, context clues & vocabulary check',
    titleDe: 'Thema 6: Leseverstehen',
    subtitleDe: 'Kurze Texte, Kontext & Wortschatzcheck',
    pattern: ['reading', 'vocab', 'reading', 'match', 'reading', 'listen', 'reading', 'sentence', 'marathon', 'trophy'],
    labelsEn: ['Mini Text 1', 'Story Words', 'Mini Text 2', 'Meaning Match', 'Mini Text 3', 'Listen Along', 'Mini Text 4', 'Summary Build', 'Reading Check', 'Theme Trophy'],
    labelsDe: ['Kurztext 1', 'Textwörter', 'Kurztext 2', 'Bedeutung', 'Kurztext 3', 'Mithören', 'Kurztext 4', 'Satzbildung', 'Lesetest', 'Themen-Pokal'],
  },
  {
    titleEn: 'Theme 7: Natural Dialogue',
    subtitleEn: 'Everyday conversations, prompts & natural replies',
    titleDe: 'Thema 7: Natürlicher Dialog',
    subtitleDe: 'Alltagsgespräche und natürliche Antworten',
    pattern: ['speaking', 'listen', 'speaking', 'match', 'speaking', 'sentence', 'speaking', 'vocab', 'marathon', 'trophy'],
    labelsEn: ['Dialogue 1', 'Hear Prompt', 'Dialogue 2', 'Reply Match', 'Dialogue 3', 'Build Reply', 'Dialogue 4', 'Useful Words', 'Speaking Run', 'Theme Trophy'],
    labelsDe: ['Dialog 1', 'Frage hören', 'Dialog 2', 'Antwortpaar', 'Dialog 3', 'Antwort bauen', 'Dialog 4', 'Redemittel', 'Dialog-Sprint', 'Themen-Pokal'],
  },
  {
    titleEn: 'Theme 8: Active Practice',
    subtitleEn: 'Mixed visual, audio, matching & sentence rounds',
    titleDe: 'Thema 8: Aktive Praxis',
    subtitleDe: 'Gemischte Bild-, Hör-, Paar- & Satzrunden',
    pattern: ['vocab', 'grammar', 'listen', 'reading', 'match', 'speaking', 'sentence', 'listen', 'marathon', 'trophy'],
    labelsEn: ['Visual Recall', 'Grammar Mix', 'Ear Drill', 'Context Read', 'Fast Match', 'Quick Chat', 'Build It', 'Audio Recall', 'Mixed Round', 'Theme Trophy'],
    labelsDe: ['Bildabruf', 'Grammatikmix', 'Hördrill', 'Kontextlesen', 'Schnellpaar', 'Kurzdialog', 'Satzbildung', 'Hörabruf', 'Mix-Runde', 'Themen-Pokal'],
  },
  {
    titleEn: 'Theme 9: Speed Mastery',
    subtitleEn: 'Rapid recall across the full 100+ word unit pool',
    titleDe: 'Thema 9: Schnelltraining',
    subtitleDe: 'Schnelle Wiederholung aus dem gesamten Wortpool',
    pattern: ['marathon', 'match', 'listen', 'sentence', 'marathon', 'grammar', 'reading', 'speaking', 'marathon', 'trophy'],
    labelsEn: ['Speed Mix 1', 'Rapid Match', 'Fast Audio', 'Quick Tiles', 'Speed Mix 2', 'Form Sprint', 'Fast Read', 'Fast Reply', 'Final Warmup', 'Theme Trophy'],
    labelsDe: ['Schnellmix 1', 'Blitzpaar', 'Schnellhören', 'Satztempo', 'Schnellmix 2', 'Form-Sprint', 'Schnelllesen', 'Blitzantwort', 'Endspurt', 'Themen-Pokal'],
  },
  {
    titleEn: 'Theme 10: UNIT Finale',
    subtitleEn: 'Complete every challenge to claim the UNIT Trophy',
    titleDe: 'Thema 10: UNIT-Finale',
    subtitleDe: 'Meistere alle Schritte für den großen UNIT-Pokal',
    pattern: ['match', 'listen', 'grammar', 'reading', 'speaking', 'sentence', 'vocab', 'marathon', 'marathon', 'trophy'],
    labelsEn: ['Final Match', 'Final Listen', 'Final Grammar', 'Final Reading', 'Final Dialogue', 'Final Writing', 'Full Word Pool', 'Mastery Run 1', 'Mastery Run 2', 'UNIT Trophy'],
    labelsDe: ['Final-Paar', 'Final-Hören', 'Final-Grammatik', 'Final-Lesen', 'Final-Dialog', 'Final-Satzbau', 'Wortpool-Check', 'Meisterrunde 1', 'Meisterrunde 2', 'UNIT-Pokal'],
  },
];

/**
 * Generates exactly 10 rich themes with exactly 10 PART circles each (100 PARTs per UNIT).
 * Shared by both CEFR courses (A1–C2 EN/DE) and school grades (Grades 2–12 EN/DE).
 */
export function buildTenByTenThemes(params: {
  groupId: string;
  lang: CourseLanguage;
  level: CefrLevelId;
  primaryUnit: CefrTreeUnit;
  secondaryUnit?: CefrTreeUnit;
}): { themes: CefrGroupTheme[]; allCircles: CefrCircleNode[] } {
  const { groupId, lang, level, primaryUnit, secondaryUnit } = params;
  const isEn = lang === 'en';
  const themes: CefrGroupTheme[] = [];
  const allCircles: CefrCircleNode[] = [];
  let globalOrder = 1;

  TEN_THEME_BLUEPRINTS.forEach((bp, tIdx) => {
    const targetUnit =
      secondaryUnit && tIdx >= 5 && tIdx < 9
        ? secondaryUnit
        : secondaryUnit && tIdx === 9
        ? primaryUnit
        : primaryUnit;

    const subtitleTr =
      tIdx === 3
        ? targetUnit.grammar.formula || (isEn ? bp.subtitleEn : bp.subtitleDe)
        : isEn
        ? bp.subtitleEn
        : bp.subtitleDe;

    const circles: CefrCircleNode[] = bp.pattern.map((kind, pIdx) => {
      const globalNo = globalOrder++;
      const localPartNo = pIdx + 1;
      const isGrandTrophy = tIdx === 9 && pIdx === 9;
      const isThemeTrophy = pIdx === 9;
      const xpReward = isGrandTrophy
        ? 60
        : isThemeTrophy
        ? 35
        : kind === 'marathon'
        ? 25
        : kind === 'reading' || kind === 'speaking'
        ? 20
        : kind === 'grammar' || kind === 'sentence' || kind === 'listen'
        ? 20
        : 15;

      const labelText = isEn ? bp.labelsEn[pIdx] : bp.labelsDe[pIdx];
      const themePrefix = isEn ? `Theme ${tIdx + 1}` : `Thema ${tIdx + 1}`;
      const node: CefrCircleNode = {
        id: `${groupId}-c${globalNo}`,
        groupId,
        order: globalNo,
        themeIndex: tIdx,
        kind,
        labelTr: `PART ${localPartNo}`,
        subtitleTr: `${themePrefix} · ${labelText}`,
        xpReward,
        vocabOffset: (tIdx * 10 + pIdx * 3) % 100,
        unit: targetUnit,
        lang,
        level,
      };
      allCircles.push(node);
      return node;
    });

    themes.push({
      id: `${groupId}-t${tIdx + 1}`,
      index: tIdx + 1,
      titleTr: isEn ? bp.titleEn : bp.titleDe,
      subtitleTr,
      unit: targetUnit,
      circles,
    });
  });

  return { themes, allCircles };
}

/**
 * Splits a level's CefrTreeUnits into balanced thematic groups (10 groups for A1–B2, 8 for C1–C2).
 * Every single UNIT contains exactly 10 themes × 10 PARTs = 100 PARTs.
 */
export function getCefrGroups(
  lang: CourseLanguage,
  level: CefrLevelId
): CefrGroup[] {
  const units = getCefrTreeUnits(lang, level);
  const groupCount = getTargetGroupCount(level, units.length);
  const buckets: CefrTreeUnit[][] = Array.from({ length: groupCount }, () => []);

  if (units.length === 12 && groupCount === 10) {
    for (let i = 0; i < 8; i++) buckets[i].push(units[i]);
    buckets[8].push(units[8], units[9]);
    buckets[9].push(units[10], units[11]);
  } else {
    units.forEach((u, idx) => {
      buckets[idx % groupCount].push(u);
    });
  }

  return buckets.map((groupUnits, idx) => {
    const groupNumber = idx + 1;
    const groupId = `duol-${lang}-${level}-g${groupNumber}`;
    const color = COLOR_ORDER[idx % COLOR_ORDER.length];
    const primary = groupUnits[0];
    const secondary = groupUnits[1];

    const isEn = lang === 'en';
    const titleTr = secondary
      ? `${primary.titleTarget} & ${secondary.titleTarget}`
      : primary.titleTarget;

    const subtitleTr = secondary
      ? `${primary.level} · 10 ${isEn ? 'Themes' : 'Themen'} · 100 PART · ${primary.reading.title} & ${secondary.reading.title}`
      : `${primary.level} · 10 ${isEn ? 'Themes' : 'Themen'} · 100 PART · ${primary.reading.title}`;

    const domainLabels = Array.from(
      new Set(groupUnits.map((u) => LIFE_DOMAIN_MAP[u.domain].labelTr))
    );

    const { themes, allCircles } = buildTenByTenThemes({
      groupId,
      lang,
      level,
      primaryUnit: primary,
      secondaryUnit: secondary,
    });

    return {
      id: groupId,
      lang,
      level,
      groupNumber,
      titleTr,
      subtitleTr,
      color,
      domainLabels,
      units: groupUnits,
      themes,
      allCircles,
    };
  });
}

export function getLevelStats(lang: CourseLanguage, level: CefrLevelId) {
  const groups = getCefrGroups(lang, level);
  const totalCircles = groups.reduce((s, g) => s + g.allCircles.length, 0);
  return { groupCount: groups.length, totalCircles };
}

/* ==================== DUOLINGO STEP TYPES & GENERATOR ==================== */

export type DuolingoStep =
  | {
      id: string;
      type: 'vocab_intro';
      badgeTr: string;
      word: string;
      tr: string;
      phonetic: string;
      pos: string;
      example: string;
      exampleTr: string;
      category?: string;
    }
  | {
      id: string;
      type: 'picture_choice';
      badgeTr: string;
      promptTr: string;
      visualWord: string;
      visualTr: string;
      visualCategory?: string;
      speakWord: string;
      options: string[];
      answerIndex: number;
      explanationTr: string;
    }
  | {
      id: string;
      type: 'grammar_tip';
      badgeTr: string;
      titleTr: string;
      formula: string;
      explanationTr: string;
      examples: { target: string; tr: string }[];
    }
  | {
      id: string;
      type: 'translate_choice';
      badgeTr: string;
      direction: 'to_tr' | 'to_target';
      prompt: string;
      speakPrompt?: string;
      visualWord?: string;
      visualTr?: string;
      visualCategory?: string;
      options: string[];
      answerIndex: number;
      explanationTr: string;
    }
  | {
      id: string;
      type: 'listening_pick';
      badgeTr: string;
      audioText: string;
      options: string[];
      answerIndex: number;
      meaningTr: string;
      visualWord?: string;
      visualTr?: string;
      visualCategory?: string;
      explanationTr: string;
    }
  | {
      id: string;
      type: 'match_pairs';
      badgeTr: string;
      instructionTr: string;
      pairs: { id: string; left: string; right: string; category?: string }[];
    }
  | {
      id: string;
      type: 'word_bank';
      badgeTr: string;
      promptTr: string;
      targetSentence: string;
      speakSentence: string;
      visualWord?: string;
      visualTr?: string;
      visualCategory?: string;
      tiles: string[];
      explanationTr: string;
    }
  | {
      id: string;
      type: 'fill_blank';
      badgeTr: string;
      sentence: string;
      visualWord?: string;
      visualTr?: string;
      visualCategory?: string;
      options: string[];
      answerIndex: number;
      explanationTr: string;
    }
  | {
      id: string;
      type: 'reading_mini';
      badgeTr: string;
      title: string;
      passage: string;
      question: string;
      options: string[];
      answerIndex: number;
      explanationTr: string;
    }
  | {
      id: string;
      type: 'speaking_shadow';
      badgeTr: string;
      promptTarget: string;
      tipTr: string;
      options: string[];
      answerIndex: number;
      explanationTr: string;
    };

function seededRotate<T>(arr: T[], seed: number): T[] {
  if (arr.length <= 1) return [...arr];
  const copy = [...arr];
  let s = Math.abs(Math.floor(seed) * 2654435761) % 2147483647 || 13;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 48271) % 2147483647;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeChoice(
  correct: string,
  pool: string[],
  seed: number,
  count = 4
): { options: string[]; answerIndex: number } {
  const uniquePool = Array.from(
    new Set(pool.filter((p) => p && p.trim().toLowerCase() !== correct.trim().toLowerCase()))
  );
  const distractors = seededRotate(uniquePool, seed + 97).slice(0, count - 1);
  const raw = [...distractors, correct];
  const options = seededRotate(raw, seed);
  return { options, answerIndex: options.indexOf(correct) };
}

function splitSentenceTokens(sentence: string): string[] {
  return sentence
    .replace(/[.!?]+$/g, '')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function stripLeadingArticle(word: string): string {
  return word.replace(/^(der|die|das|ein|eine|the|a|an)\s+/i, '').trim();
}

function buildVocabIntroStep(
  id: string,
  w: ExpandedVocabWord,
  badgeTr = 'Yeni Sözcük'
): DuolingoStep {
  return {
    id,
    type: 'vocab_intro',
    badgeTr,
    word: w.word,
    tr: w.tr,
    phonetic: w.phonetic,
    pos: w.pos,
    example: w.example,
    exampleTr: w.exampleTr,
    category: w.category,
  };
}

function buildPictureChoiceStep(
  id: string,
  w: ExpandedVocabWord,
  allWords: ExpandedVocabWord[],
  seed: number,
  askTr = false
): DuolingoStep {
  if (askTr) {
    const { options, answerIndex } = makeChoice(
      w.tr,
      allWords.filter((x) => x.word !== w.word).map((x) => x.tr),
      seed
    );
    return {
      id,
      type: 'picture_choice',
      badgeTr: 'Görseli Bul',
      promptTr: 'Bu görsel hangi anlama geliyor?',
      visualWord: w.word,
      visualTr: w.tr,
      visualCategory: w.category,
      speakWord: w.word,
      options,
      answerIndex,
      explanationTr: `Görsel: "${w.word}" → "${w.tr}". Örnek: ${w.example}`,
    };
  }
  const { options, answerIndex } = makeChoice(
    w.word,
    allWords.filter((x) => x.tr !== w.tr).map((x) => x.word),
    seed
  );
  return {
    id,
    type: 'picture_choice',
    badgeTr: 'Görseli Bul',
    promptTr: 'Görsele bak ve doğru kelimeyi seç!',
    visualWord: w.word,
    visualTr: w.tr,
    visualCategory: w.category,
    speakWord: w.word,
    options,
    answerIndex,
    explanationTr: `Görsel: "${w.word}" (${w.tr}). Örnek: ${w.example}`,
  };
}

function buildTranslateStep(
  id: string,
  w: ExpandedVocabWord,
  allWords: ExpandedVocabWord[],
  direction: 'to_tr' | 'to_target',
  seed: number
): DuolingoStep {
  if (direction === 'to_tr') {
    const { options, answerIndex } = makeChoice(
      w.tr,
      allWords.filter((x) => x.word !== w.word).map((x) => x.tr),
      seed
    );
    return {
      id,
      type: 'translate_choice',
      badgeTr: 'Doğru Anlamı Seç',
      direction,
      prompt: w.word,
      speakPrompt: w.word,
      visualWord: w.word,
      visualTr: w.tr,
      visualCategory: w.category,
      options,
      answerIndex,
      explanationTr: `"${w.word}" → "${w.tr}". Örnek: ${w.example}`,
    };
  }
  const { options, answerIndex } = makeChoice(
    w.word,
    allWords.filter((x) => x.tr !== w.tr).map((x) => x.word),
    seed
  );
  return {
    id,
    type: 'translate_choice',
    badgeTr: 'Hedef Dildeki Karşılığı',
    direction,
    prompt: w.tr,
    visualWord: w.word,
    visualTr: w.tr,
    visualCategory: w.category,
    options,
    answerIndex,
    explanationTr: `"${w.tr}" → "${w.word}". Örnek: ${w.example}`,
  };
}

function buildListenStep(
  id: string,
  w: ExpandedVocabWord,
  allWords: ExpandedVocabWord[],
  seed: number
): DuolingoStep {
  const { options, answerIndex } = makeChoice(
    w.word,
    allWords.filter((x) => x.word !== w.word).map((x) => x.word),
    seed
  );
  return {
    id,
    type: 'listening_pick',
    badgeTr: 'Dinle & Seç',
    audioText: w.word,
    options,
    answerIndex,
    meaningTr: w.tr,
    visualWord: w.word,
    visualTr: w.tr,
    visualCategory: w.category,
    explanationTr: `Duyduğun ifade: "${w.word}" (${w.tr}).`,
  };
}

function buildMatchStep(
  id: string,
  words: ExpandedVocabWord[],
  allWords: ExpandedVocabWord[],
  seed: number
): DuolingoStep {
  const picked: ExpandedVocabWord[] = [];
  const seenTr = new Set<string>();
  const seenW = new Set<string>();
  const candidates = [...seededRotate(words, seed), ...seededRotate(allWords, seed + 19)];
  for (const w of candidates) {
    if (picked.length >= 4) break;
    if (seenTr.has(w.tr.toLowerCase()) || seenW.has(w.word.toLowerCase())) continue;
    seenTr.add(w.tr.toLowerCase());
    seenW.add(w.word.toLowerCase());
    picked.push(w);
  }
  return {
    id,
    type: 'match_pairs',
    badgeTr: 'Çiftleri Eşleştir',
    instructionTr: 'Sol taraftaki sözcüğü sağdaki doğru Türkçe karşılığıyla eşleştir.',
    pairs: picked.map((w, i) => ({
      id: `${id}-p${i}`,
      left: w.word,
      right: w.tr,
      category: w.category,
    })),
  };
}

function buildWordBankStep(
  id: string,
  sentence: string,
  promptTr: string,
  extraWords: string[],
  seed: number,
  explanationTr: string,
  visual?: ExpandedVocabWord
): DuolingoStep {
  const cleanTokens = splitSentenceTokens(sentence);
  const lowerTokens = new Set(cleanTokens.map((t) => t.toLowerCase()));
  const distractors = seededRotate(
    extraWords.filter((w) => w.length > 2 && !lowerTokens.has(w.toLowerCase())),
    seed + 41
  ).slice(0, 2);
  const tiles = seededRotate([...cleanTokens, ...distractors], seed);
  return {
    id,
    type: 'word_bank',
    badgeTr: 'Cümleyi Oluştur',
    promptTr,
    targetSentence: cleanTokens.join(' '),
    speakSentence: sentence,
    visualWord: visual?.word,
    visualTr: visual?.tr,
    visualCategory: visual?.category,
    tiles,
    explanationTr,
  };
}

function buildDynamicFillBlankFromWord(
  id: string,
  w: ExpandedVocabWord,
  allWords: ExpandedVocabWord[],
  seed: number
): DuolingoStep | null {
  const example = w.example?.trim();
  if (!example || example.includes('___') || example.length < 10) return null;

  const bare = stripLeadingArticle(w.word);
  if (bare.length < 2 || bare.includes(' ')) return null;

  const regex = new RegExp(`\\b${escapeRegExp(bare)}\\b`, 'i');
  if (!regex.test(example)) return null;

  const blanked = example.replace(regex, '______');
  const distractorWords = allWords
    .filter((x) => x.word.toLowerCase() !== w.word.toLowerCase())
    .map((x) => stripLeadingArticle(x.word))
    .filter((x) => x.length >= 2 && !x.includes(' '));

  const { options, answerIndex } = makeChoice(bare, distractorWords, seed);
  if (options.length < 3) return null;

  return {
    id,
    type: 'fill_blank',
    badgeTr: 'Boşluğu Doldur',
    sentence: blanked,
    visualWord: w.word,
    visualTr: w.tr,
    visualCategory: w.category,
    options,
    answerIndex,
    explanationTr: `"${bare}" (${w.tr}) — ${w.exampleTr || w.example}`,
  };
}

function pickCleanSentenceWord(
  words: ExpandedVocabWord[],
  usedSentences: Set<string>,
  fallback: string
): { word?: ExpandedVocabWord; sentence: string } {
  for (const w of words) {
    const ex = w.example?.trim();
    if (!ex || usedSentences.has(ex.toLowerCase())) continue;
    const tokens = splitSentenceTokens(ex);
    if (tokens.length >= 3 && tokens.length <= 9) {
      usedSentences.add(ex.toLowerCase());
      return { word: w, sentence: ex };
    }
  }
  return { sentence: fallback };
}

export function buildCircleLessonSteps(
  circle: CefrCircleNode,
  sessionSeed?: number
): DuolingoStep[] {
  const { unit, lang, level, vocabOffset, kind, order } = circle;
  const fullBank = getUnitVocabulary100(
    unit.id,
    `${level} ${unit.titleTarget}`,
    lang,
    level,
    unit.vocab.map((v) => ({ word: v.word, tr: v.tr }))
  );

  // Merge unit curated seed words + full 100+ unit word pool (unique by lowercase word)
  const curated: ExpandedVocabWord[] = unit.vocab.map((v, i) => ({
    id: `${unit.id}-seed-${i}`,
    word: v.word,
    tr: v.tr,
    pos: 'kelime',
    phonetic: '',
    example: v.example,
    exampleTr: `${v.word}: ${v.tr}`,
    category: unit.titleTr,
    level,
  }));
  const seen = new Set(curated.map((c) => c.word.toLowerCase()));
  const bank: ExpandedVocabWord[] = [
    ...curated,
    ...fullBank.filter((w) => !seen.has(w.word.toLowerCase())),
  ];

  // Combine deterministic structural seed with live per-session seed so every user/replay gets fresh draws
  const baseSeed =
    order * 31 + unit.unitNumber * 17 + (lang === 'de' ? 101 : 13);
  const seed =
    typeof sessionSeed === 'number' && Number.isFinite(sessionSeed)
      ? Math.abs(Math.floor(sessionSeed) + baseSeed * 13) % 2147483000
      : baseSeed;

  // Dynamic shuffled session pool drawn from the entire 100+ word unit bank:
  // keep a blend of curated theme words (shifted by offset + sessionSeed) + random picks from the whole bank!
  const curatedShuffled = seededRotate(curated, seed + vocabOffset * 7);
  const restShuffled = seededRotate(
    bank.filter((w) => !seen.has(w.word.toLowerCase())),
    seed + 313 + vocabOffset * 11
  );
  const poolCursor: ExpandedVocabWord[] = [];
  const addedPool = new Set<string>();
  const pushUnique = (w: ExpandedVocabWord | undefined) => {
    if (!w) return;
    const key = w.word.toLowerCase();
    if (addedPool.has(key)) return;
    addedPool.add(key);
    poolCursor.push(w);
  };

  // Interleave curated unit words and random draws from the 100+ word pool so every lesson stays on-topic AND fresh
  const maxLen = Math.max(curatedShuffled.length, restShuffled.length);
  for (let i = 0; i < maxLen; i++) {
    if (i < curatedShuffled.length) pushUnique(curatedShuffled[i]);
    if (i * 2 < restShuffled.length) pushUnique(restShuffled[i * 2]);
    if (i * 2 + 1 < restShuffled.length) pushUnique(restShuffled[i * 2 + 1]);
  }
  const sessionPool = poolCursor.length > 0 ? poolCursor : bank;

  // Cycle cleanly across 16+ distinct words per lesson
  const pickWord = (idx: number): ExpandedVocabWord =>
    sessionPool[(idx + (seed % Math.min(7, sessionPool.length))) % sessionPool.length];

  const w = Array.from({ length: 14 }, (_, i) => pickWord(i));
  const usedSentences = new Set<string>();

  const distractExtra = seededRotate(bank, seed + 577)
    .slice(0, 24)
    .map((item) => stripLeadingArticle(item.word).split(' ')[0])
    .filter((tok) => tok.length > 2);

  const buildUnitFillBlank = (id: string, qSeed: number): DuolingoStep => {
    const fb = unit.writing.fillBlank;
    const fallbacks =
      lang === 'en'
        ? ['always', 'never', 'quickly', 'really', 'is', 'are', 'do', 'does', 'very', 'often']
        : ['immer', 'nicht', 'gerne', 'sehr', 'ist', 'sind', 'habe', 'kann', 'heute', 'oft'];
    const { options, answerIndex } = makeChoice(
      fb.answer,
      fallbacks.filter((f) => f.toLowerCase() !== fb.answer.toLowerCase()),
      qSeed
    );
    return {
      id,
      type: 'fill_blank',
      badgeTr: 'Boşluğu Doldur',
      sentence: fb.sentence,
      options,
      answerIndex,
      explanationTr: `${fb.hintTr} Doğru yanıt: "${fb.answer}".`,
    };
  };

  const buildAdaptiveFillBlank = (
    id: string,
    candidateWord: ExpandedVocabWord,
    qSeed: number
  ): DuolingoStep => {
    // Try dynamic sentence blank from the chosen word, then scan a few shuffled words, else fall back to unit fillBlank
    const direct = buildDynamicFillBlankFromWord(id, candidateWord, bank, qSeed);
    if (direct) return direct;
    for (let k = 0; k < Math.min(18, sessionPool.length); k++) {
      const alt = buildDynamicFillBlankFromWord(
        id,
        sessionPool[(k + (qSeed % sessionPool.length)) % sessionPool.length],
        bank,
        qSeed + k
      );
      if (alt) return alt;
    }
    return buildUnitFillBlank(id, qSeed);
  };

  const buildAdaptiveWordBank = (
    id: string,
    qSeed: number,
    preferUnitScramble = false
  ): DuolingoStep => {
    if (preferUnitScramble && unit.writing.scrambleSentence) {
      usedSentences.add(unit.writing.scrambleSentence.toLowerCase());
      return buildWordBankStep(
        id,
        unit.writing.scrambleSentence,
        'Doğru sıra ile cümleyi oluştur:',
        distractExtra,
        qSeed,
        `Doğru cümle: ${unit.writing.scrambleSentence}`
      );
    }
    const picked = pickCleanSentenceWord(
      seededRotate(sessionPool, qSeed),
      usedSentences,
      unit.writing.scrambleSentence
    );
    const promptTr = picked.word
      ? `"${picked.word.tr}" anlamına gelen ifadeyi içeren cümleyi kur:`
      : 'Sözcük taşlarıyla doğru cümleyi kur:';
    return buildWordBankStep(
      id,
      picked.sentence,
      promptTr,
      distractExtra,
      qSeed,
      `Doğru cümle: ${picked.sentence}`,
      picked.word
    );
  };

  const buildDynamicReading = (id: string, qSeed: number): DuolingoStep => {
    const qs = unit.reading.questions;
    const q = qs[qSeed % qs.length];
    return {
      id,
      type: 'reading_mini',
      badgeTr: 'Kısa Okuma',
      title: unit.reading.title,
      passage: unit.reading.passage,
      question: q.q,
      options: q.options,
      answerIndex: q.answer,
      explanationTr: q.explanationTr,
    };
  };

  const buildDynamicSpeaking = (id: string, qSeed: number): DuolingoStep => {
    const qs = unit.speaking.quiz;
    const q = qs[qSeed % qs.length];
    return {
      id,
      type: 'speaking_shadow',
      badgeTr: 'Doğal Diyalog',
      promptTarget: unit.speaking.promptTarget,
      tipTr: unit.speaking.tipsTr,
      options: q.options,
      answerIndex: q.answer,
      explanationTr: q.explanationTr,
    };
  };

  const buildGrammarQuizStep = (id: string, qIdx: number, fallbackWord: ExpandedVocabWord, qSeed: number): DuolingoStep => {
    const gq = unit.grammar.quiz[qIdx];
    if (gq) {
      return {
        id,
        type: 'fill_blank',
        badgeTr: 'Yapı Kontrolü',
        sentence: gq.q,
        options: gq.options,
        answerIndex: gq.answer,
        explanationTr: gq.explanationTr || unit.grammar.explanationTr,
      };
    }
    return buildAdaptiveFillBlank(id, fallbackWord, qSeed);
  };

  switch (kind) {
    case 'vocab':
      // 12 rich steps mixing intros, visuals, translations, listening, matching, fill-in & sentence building
      return [
        buildVocabIntroStep(`${circle.id}-s1`, w[0], 'Yeni Sözcük 1'),
        buildPictureChoiceStep(`${circle.id}-s2`, w[0], bank, seed + 1, false),
        buildVocabIntroStep(`${circle.id}-s3`, w[1], 'Yeni Sözcük 2'),
        buildTranslateStep(`${circle.id}-s4`, w[1], bank, 'to_tr', seed + 2),
        buildVocabIntroStep(`${circle.id}-s5`, w[2], 'Yeni Sözcük 3'),
        buildListenStep(`${circle.id}-s6`, w[2], bank, seed + 3),
        buildMatchStep(`${circle.id}-s7`, [w[0], w[1], w[2], w[3]], bank, seed + 4),
        buildPictureChoiceStep(`${circle.id}-s8`, w[4], bank, seed + 5, true),
        buildTranslateStep(`${circle.id}-s9`, w[5], bank, 'to_target', seed + 6),
        buildAdaptiveFillBlank(`${circle.id}-s10`, w[6], seed + 7),
        buildMatchStep(`${circle.id}-s11`, [w[4], w[5], w[6], w[7]], bank, seed + 8),
        buildAdaptiveWordBank(`${circle.id}-s12`, seed + 9),
      ];

    case 'match':
      // 12 steps centered on rapid pairing + visual recognition + audio + sentence check
      return [
        buildMatchStep(`${circle.id}-s1`, [w[0], w[1], w[2], w[3]], bank, seed + 1),
        buildPictureChoiceStep(`${circle.id}-s2`, w[0], bank, seed + 2, false),
        buildTranslateStep(`${circle.id}-s3`, w[1], bank, 'to_target', seed + 3),
        buildListenStep(`${circle.id}-s4`, w[2], bank, seed + 4),
        buildMatchStep(`${circle.id}-s5`, [w[4], w[5], w[6], w[7]], bank, seed + 5),
        buildPictureChoiceStep(`${circle.id}-s6`, w[4], bank, seed + 6, true),
        buildTranslateStep(`${circle.id}-s7`, w[5], bank, 'to_tr', seed + 7),
        buildAdaptiveFillBlank(`${circle.id}-s8`, w[6], seed + 8),
        buildListenStep(`${circle.id}-s9`, w[7], bank, seed + 9),
        buildMatchStep(`${circle.id}-s10`, [w[8], w[9], w[10], w[11]], bank, seed + 10),
        buildTranslateStep(`${circle.id}-s11`, w[9], bank, 'to_target', seed + 11),
        buildAdaptiveWordBank(`${circle.id}-s12`, seed + 12),
      ];

    case 'listen':
      // 12 ear-training & visual reinforcement steps
      return [
        buildListenStep(`${circle.id}-s1`, w[0], bank, seed + 1),
        buildPictureChoiceStep(`${circle.id}-s2`, w[1], bank, seed + 2, false),
        buildListenStep(`${circle.id}-s3`, w[2], bank, seed + 3),
        buildTranslateStep(`${circle.id}-s4`, w[3], bank, 'to_tr', seed + 4),
        buildMatchStep(`${circle.id}-s5`, [w[0], w[1], w[2], w[3]], bank, seed + 5),
        buildListenStep(`${circle.id}-s6`, w[4], bank, seed + 6),
        buildAdaptiveWordBank(`${circle.id}-s7`, seed + 7),
        buildPictureChoiceStep(`${circle.id}-s8`, w[5], bank, seed + 8, true),
        buildListenStep(`${circle.id}-s9`, w[6], bank, seed + 9),
        buildAdaptiveFillBlank(`${circle.id}-s10`, w[7], seed + 10),
        buildMatchStep(`${circle.id}-s11`, [w[4], w[5], w[6], w[7]], bank, seed + 11),
        buildAdaptiveWordBank(`${circle.id}-s12`, seed + 12),
      ];

    case 'grammar':
      // 12 steps: rule tip, grammar checks, dynamic blanks, visuals, translations, matching & word banks
      return [
        {
          id: `${circle.id}-s1`,
          type: 'grammar_tip',
          badgeTr: 'Dil Bilgisi İpucu',
          titleTr: unit.grammar.titleTr,
          formula: unit.grammar.formula,
          explanationTr: unit.grammar.explanationTr,
          examples: unit.grammar.examples.slice(0, 3),
        },
        buildGrammarQuizStep(`${circle.id}-s2`, 0, w[0], seed + 1),
        buildUnitFillBlank(`${circle.id}-s3`, seed + 2),
        buildTranslateStep(`${circle.id}-s4`, w[1], bank, 'to_target', seed + 3),
        buildAdaptiveWordBank(`${circle.id}-s5`, seed + 4, true),
        buildPictureChoiceStep(`${circle.id}-s6`, w[2], bank, seed + 5, false),
        buildGrammarQuizStep(`${circle.id}-s7`, 1, w[3], seed + 6),
        buildAdaptiveFillBlank(`${circle.id}-s8`, w[4], seed + 7),
        buildListenStep(`${circle.id}-s9`, w[5], bank, seed + 8),
        buildMatchStep(`${circle.id}-s10`, [w[2], w[3], w[4], w[5]], bank, seed + 9),
        buildAdaptiveFillBlank(`${circle.id}-s11`, w[6], seed + 10),
        buildAdaptiveWordBank(`${circle.id}-s12`, seed + 11),
      ];

    case 'sentence':
      // 12 sentence-construction & contextual practice steps
      return [
        buildAdaptiveWordBank(`${circle.id}-s1`, seed + 1, true),
        buildPictureChoiceStep(`${circle.id}-s2`, w[0], bank, seed + 2, false),
        buildTranslateStep(`${circle.id}-s3`, w[1], bank, 'to_target', seed + 3),
        buildAdaptiveWordBank(`${circle.id}-s4`, seed + 4),
        buildAdaptiveFillBlank(`${circle.id}-s5`, w[2], seed + 5),
        buildMatchStep(`${circle.id}-s6`, [w[0], w[1], w[2], w[3]], bank, seed + 6),
        buildAdaptiveWordBank(`${circle.id}-s7`, seed + 7),
        buildListenStep(`${circle.id}-s8`, w[4], bank, seed + 8),
        buildTranslateStep(`${circle.id}-s9`, w[5], bank, 'to_tr', seed + 9),
        buildAdaptiveFillBlank(`${circle.id}-s10`, w[6], seed + 10),
        buildMatchStep(`${circle.id}-s11`, [w[4], w[5], w[6], w[7]], bank, seed + 11),
        buildAdaptiveWordBank(`${circle.id}-s12`, seed + 12),
      ];

    case 'reading':
      // 12 reading comprehension + unit vocabulary reinforcement steps
      return [
        buildDynamicReading(`${circle.id}-s1`, seed),
        buildPictureChoiceStep(`${circle.id}-s2`, w[0], bank, seed + 2, false),
        buildTranslateStep(`${circle.id}-s3`, w[1], bank, 'to_tr', seed + 3),
        buildDynamicReading(`${circle.id}-s4`, seed + 1),
        buildListenStep(`${circle.id}-s5`, w[2], bank, seed + 5),
        buildMatchStep(`${circle.id}-s6`, [w[0], w[1], w[2], w[3]], bank, seed + 6),
        buildAdaptiveFillBlank(`${circle.id}-s7`, w[4], seed + 7),
        buildPictureChoiceStep(`${circle.id}-s8`, w[5], bank, seed + 8, true),
        buildAdaptiveWordBank(`${circle.id}-s9`, seed + 9),
        buildTranslateStep(`${circle.id}-s10`, w[6], bank, 'to_target', seed + 10),
        buildMatchStep(`${circle.id}-s11`, [w[4], w[5], w[6], w[7]], bank, seed + 11),
        buildUnitFillBlank(`${circle.id}-s12`, seed + 12),
      ];

    case 'speaking':
      // 12 dialogue, listening & active recall steps
      return [
        buildDynamicSpeaking(`${circle.id}-s1`, seed),
        buildListenStep(`${circle.id}-s2`, w[0], bank, seed + 2),
        buildPictureChoiceStep(`${circle.id}-s3`, w[1], bank, seed + 3, false),
        buildDynamicSpeaking(`${circle.id}-s4`, seed + 1),
        buildTranslateStep(`${circle.id}-s5`, w[2], bank, 'to_target', seed + 5),
        buildWordBankStep(
          `${circle.id}-s6`,
          unit.speaking.sampleReply.split(/[.!?]/)[0] || unit.writing.scrambleSentence,
          'Doğal bir yanıt cümlesi kur:',
          distractExtra,
          seed + 6,
          `Örnek yanıt: ${unit.speaking.sampleReply}`
        ),
        buildMatchStep(`${circle.id}-s7`, [w[0], w[1], w[2], w[3]], bank, seed + 7),
        buildListenStep(`${circle.id}-s8`, w[4], bank, seed + 8),
        buildPictureChoiceStep(`${circle.id}-s9`, w[5], bank, seed + 9, true),
        buildAdaptiveFillBlank(`${circle.id}-s10`, w[6], seed + 10),
        buildTranslateStep(`${circle.id}-s11`, w[7], bank, 'to_tr', seed + 11),
        buildAdaptiveWordBank(`${circle.id}-s12`, seed + 12),
      ];

    case 'marathon':
      // 13 fast-paced mixed mastery steps across the entire 100+ word pool
      return [
        buildMatchStep(`${circle.id}-s1`, [w[0], w[1], w[2], w[3]], bank, seed + 1),
        buildPictureChoiceStep(`${circle.id}-s2`, w[0], bank, seed + 2, false),
        buildTranslateStep(`${circle.id}-s3`, w[1], bank, 'to_tr', seed + 3),
        buildListenStep(`${circle.id}-s4`, w[2], bank, seed + 4),
        buildAdaptiveFillBlank(`${circle.id}-s5`, w[3], seed + 5),
        buildTranslateStep(`${circle.id}-s6`, w[4], bank, 'to_target', seed + 6),
        buildMatchStep(`${circle.id}-s7`, [w[4], w[5], w[6], w[7]], bank, seed + 7),
        buildPictureChoiceStep(`${circle.id}-s8`, w[5], bank, seed + 8, true),
        buildAdaptiveWordBank(`${circle.id}-s9`, seed + 9),
        buildListenStep(`${circle.id}-s10`, w[8], bank, seed + 10),
        buildUnitFillBlank(`${circle.id}-s11`, seed + 11),
        buildMatchStep(`${circle.id}-s12`, [w[8], w[9], w[10], w[11]], bank, seed + 12),
        buildAdaptiveWordBank(`${circle.id}-s13`, seed + 13, true),
      ];

    case 'trophy':
    default:
      // 14 grand unit finale steps covering every skill type
      return [
        buildMatchStep(`${circle.id}-s1`, [w[0], w[1], w[2], w[3]], bank, seed + 1),
        buildPictureChoiceStep(`${circle.id}-s2`, w[0], bank, seed + 2, false),
        buildTranslateStep(`${circle.id}-s3`, w[1], bank, 'to_tr', seed + 3),
        buildListenStep(`${circle.id}-s4`, w[2], bank, seed + 4),
        buildGrammarQuizStep(`${circle.id}-s5`, 0, w[3], seed + 5),
        buildDynamicReading(`${circle.id}-s6`, seed),
        buildPictureChoiceStep(`${circle.id}-s7`, w[4], bank, seed + 6, true),
        buildAdaptiveFillBlank(`${circle.id}-s8`, w[5], seed + 7),
        buildDynamicSpeaking(`${circle.id}-s9`, seed),
        buildMatchStep(`${circle.id}-s10`, [w[6], w[7], w[8], w[9]], bank, seed + 8),
        buildListenStep(`${circle.id}-s11`, w[7], bank, seed + 9),
        buildAdaptiveWordBank(`${circle.id}-s12`, seed + 10, true),
        buildTranslateStep(`${circle.id}-s13`, w[10], bank, 'to_target', seed + 11),
        buildAdaptiveWordBank(`${circle.id}-s14`, seed + 12),
      ];
  }
}
