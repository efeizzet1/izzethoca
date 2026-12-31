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

/**
 * Splits a level's CefrTreeUnits into exactly 10 balanced thematic groups (for A1–B2)
 * or 8 groups (for C1–C2). When there are 12 units for 10 groups, groups 9 & 10 hold 2
 * complementary themed units each — creating even richer 12–14 circle trees!
 */
export function getCefrGroups(
  lang: CourseLanguage,
  level: CefrLevelId
): CefrGroup[] {
  const units = getCefrTreeUnits(lang, level);
  const groupCount = getTargetGroupCount(level, units.length);
  const buckets: CefrTreeUnit[][] = Array.from({ length: groupCount }, () => []);

  if (units.length === 12 && groupCount === 10) {
    // 1..8 single unit, 9 gets units[8]+units[9], 10 gets units[10]+units[11]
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
      ? `${primary.level} · ${primary.estimatedMinutes + secondary.estimatedMinutes} ${isEn ? 'min' : 'Min.'} · ${primary.reading.title} & ${secondary.reading.title}`
      : `${primary.level} · ${primary.estimatedMinutes} ${isEn ? 'min' : 'Min.'} · ${primary.reading.title}`;

    const domainLabels = Array.from(
      new Set(groupUnits.map((u) => LIFE_DOMAIN_MAP[u.domain].labelTr))
    );

    const themes: CefrGroupTheme[] = [];
    const allCircles: CefrCircleNode[] = [];
    let circleOrder = 1;

    if (!secondary) {
      // Single-unit group → 3 rich thematic sections, 11 round Duolingo circles!
      const themeDefs: {
        titleTr: string;
        subtitleTr: string;
        specs: {
          kind: CircleKind;
          labelTr: string;
          subtitleTr: string;
          xp: number;
          offset: number;
        }[];
      }[] = isEn
        ? [
            {
              titleTr: 'Theme 1: Core Vocabulary & Listening',
              subtitleTr: 'Discover, listen, and match words step by step',
              specs: [
                { kind: 'vocab', labelTr: 'Vocabulary 1', subtitleTr: 'Learn core words', xp: 15, offset: 0 },
                { kind: 'match', labelTr: 'Matching', subtitleTr: 'Match meanings quickly', xp: 15, offset: 0 },
                { kind: 'vocab', labelTr: 'Vocabulary 2', subtitleTr: 'New word set', xp: 15, offset: 4 },
                { kind: 'listen', labelTr: 'Listening 1', subtitleTr: 'Pick what you hear', xp: 20, offset: 2 },
              ],
            },
            {
              titleTr: 'Theme 2: Grammar & Sentence Building',
              subtitleTr: primary.grammar.formula,
              specs: [
                { kind: 'grammar', labelTr: 'Grammar', subtitleTr: primary.grammar.formula, xp: 20, offset: 6 },
                { kind: 'sentence', labelTr: 'Sentences', subtitleTr: 'Build sentences with tiles', xp: 20, offset: 8 },
                { kind: 'vocab', labelTr: 'Vocabulary 3', subtitleTr: 'Expanded vocabulary', xp: 15, offset: 10 },
              ],
            },
            {
              titleTr: 'Theme 3: Dialogue, Reading & Trophy',
              subtitleTr: 'Real-life practice and UNIT final challenge',
              specs: [
                { kind: 'reading', labelTr: 'Short Reading', subtitleTr: 'Read & understand', xp: 25, offset: 12 },
                { kind: 'speaking', labelTr: 'Dialogue', subtitleTr: 'Choose natural replies', xp: 25, offset: 14 },
                { kind: 'marathon', labelTr: 'Quick Review', subtitleTr: 'Mixed mastery round', xp: 25, offset: 16 },
                { kind: 'trophy', labelTr: 'UNIT Trophy', subtitleTr: 'Complete the final quiz', xp: 50, offset: 0 },
              ],
            },
          ]
        : [
            {
              titleTr: 'Thema 1: Grundwortschatz & Hören',
              subtitleTr: 'Wörter einzeln entdecken, hören und zuordnen',
              specs: [
                { kind: 'vocab', labelTr: 'Wortschatz 1', subtitleTr: 'Erste Wörter lernen', xp: 15, offset: 0 },
                { kind: 'match', labelTr: 'Zuordnung', subtitleTr: 'Bedeutungen zuordnen', xp: 15, offset: 0 },
                { kind: 'vocab', labelTr: 'Wortschatz 2', subtitleTr: 'Neues Wortset', xp: 15, offset: 4 },
                { kind: 'listen', labelTr: 'Hören 1', subtitleTr: 'Gehörtes auswählen', xp: 20, offset: 2 },
              ],
            },
            {
              titleTr: 'Thema 2: Grammatik & Satzbau',
              subtitleTr: primary.grammar.formula,
              specs: [
                { kind: 'grammar', labelTr: 'Grammatik', subtitleTr: primary.grammar.formula, xp: 20, offset: 6 },
                { kind: 'sentence', labelTr: 'Satzbau', subtitleTr: 'Sätze mit Bausteinen', xp: 20, offset: 8 },
                { kind: 'vocab', labelTr: 'Wortschatz 3', subtitleTr: 'Erweiterter Wortschatz', xp: 15, offset: 10 },
              ],
            },
            {
              titleTr: 'Thema 3: Dialog, Lesen & Pokal',
              subtitleTr: 'Alltagspraxis und UNIT-Abschlussprüfung',
              specs: [
                { kind: 'reading', labelTr: 'Kurzes Lesen', subtitleTr: 'Lesen & verstehen', xp: 25, offset: 12 },
                { kind: 'speaking', labelTr: 'Dialog', subtitleTr: 'Natürliche Antwort wählen', xp: 25, offset: 14 },
                { kind: 'marathon', labelTr: 'Schnelltest', subtitleTr: 'Gemischte Wiederholung', xp: 25, offset: 16 },
                { kind: 'trophy', labelTr: 'UNIT-Pokal', subtitleTr: 'Abschluss bestehen', xp: 50, offset: 0 },
              ],
            },
          ];

      themeDefs.forEach((tDef, tIdx) => {
        const circles: CefrCircleNode[] = tDef.specs.map((spec) => {
          const partNo = circleOrder++;
          const node: CefrCircleNode = {
            id: `${groupId}-c${partNo}`,
            groupId,
            order: partNo,
            themeIndex: tIdx,
            kind: spec.kind,
            labelTr: `PART ${partNo}`,
            subtitleTr: `${spec.labelTr} · ${spec.subtitleTr}`,
            xpReward: spec.xp,
            vocabOffset: spec.offset,
            unit: primary,
            lang,
            level,
          };
          allCircles.push(node);
          return node;
        });

        themes.push({
          id: `${groupId}-t${tIdx + 1}`,
          index: tIdx + 1,
          titleTr: tDef.titleTr,
          subtitleTr: tDef.subtitleTr,
          unit: primary,
          circles,
        });
      });
    } else {
      // Two-unit combined group → 3 rich thematic sections, 12 round Duolingo circles!
      const combinedDefs = isEn
        ? [
            {
              titleTr: `Theme 1: ${primary.titleTarget}`,
              subtitleTr: primary.reading.title,
              unit: primary,
              specs: [
                { kind: 'vocab' as CircleKind, labelTr: 'Vocabulary 1', subtitleTr: 'First word set', xp: 15, offset: 0 },
                { kind: 'match' as CircleKind, labelTr: 'Match', subtitleTr: 'Quick matching', xp: 15, offset: 2 },
                { kind: 'grammar' as CircleKind, labelTr: 'Grammar 1', subtitleTr: primary.grammar.formula, xp: 20, offset: 4 },
                { kind: 'listen' as CircleKind, labelTr: 'Listening 1', subtitleTr: 'Ear training', xp: 20, offset: 6 },
              ],
            },
            {
              titleTr: `Theme 2: ${secondary.titleTarget}`,
              subtitleTr: secondary.reading.title,
              unit: secondary,
              specs: [
                { kind: 'vocab' as CircleKind, labelTr: 'Vocabulary 2', subtitleTr: 'New theme words', xp: 15, offset: 0 },
                { kind: 'sentence' as CircleKind, labelTr: 'Sentences', subtitleTr: 'Arrange the tiles', xp: 20, offset: 3 },
                { kind: 'grammar' as CircleKind, labelTr: 'Grammar 2', subtitleTr: secondary.grammar.formula, xp: 20, offset: 6 },
                { kind: 'speaking' as CircleKind, labelTr: 'Dialogue', subtitleTr: 'Pick the natural reply', xp: 25, offset: 8 },
              ],
            },
            {
              titleTr: 'Theme 3: Mixed Reading & UNIT Trophy',
              subtitleTr: 'Combine and master both themes',
              unit: primary,
              specs: [
                { kind: 'reading' as CircleKind, labelTr: 'Reading 1', subtitleTr: primary.titleTarget, xp: 25, offset: 10 },
                { kind: 'reading' as CircleKind, labelTr: 'Reading 2', subtitleTr: secondary.titleTarget, xp: 25, offset: 10, altUnit: secondary },
                { kind: 'marathon' as CircleKind, labelTr: 'Word Marathon', subtitleTr: 'Mixed speed round', xp: 30, offset: 14 },
                { kind: 'trophy' as CircleKind, labelTr: 'UNIT Trophy', subtitleTr: 'Final mastery quiz', xp: 60, offset: 0 },
              ],
            },
          ]
        : [
            {
              titleTr: `Thema 1: ${primary.titleTarget}`,
              subtitleTr: primary.reading.title,
              unit: primary,
              specs: [
                { kind: 'vocab' as CircleKind, labelTr: 'Wortschatz 1', subtitleTr: 'Erstes Wortset', xp: 15, offset: 0 },
                { kind: 'match' as CircleKind, labelTr: 'Zuordnen', subtitleTr: 'Schnell zuordnen', xp: 15, offset: 2 },
                { kind: 'grammar' as CircleKind, labelTr: 'Grammatik 1', subtitleTr: primary.grammar.formula, xp: 20, offset: 4 },
                { kind: 'listen' as CircleKind, labelTr: 'Hören 1', subtitleTr: 'Hörtraining', xp: 20, offset: 6 },
              ],
            },
            {
              titleTr: `Thema 2: ${secondary.titleTarget}`,
              subtitleTr: secondary.reading.title,
              unit: secondary,
              specs: [
                { kind: 'vocab' as CircleKind, labelTr: 'Wortschatz 2', subtitleTr: 'Neue Themenwörter', xp: 15, offset: 0 },
                { kind: 'sentence' as CircleKind, labelTr: 'Satzbau', subtitleTr: 'Wörter ordnen', xp: 20, offset: 3 },
                { kind: 'grammar' as CircleKind, labelTr: 'Grammatik 2', subtitleTr: secondary.grammar.formula, xp: 20, offset: 6 },
                { kind: 'speaking' as CircleKind, labelTr: 'Dialog', subtitleTr: 'Natürliche Antwort', xp: 25, offset: 8 },
              ],
            },
            {
              titleTr: 'Thema 3: Lesen & UNIT-Pokal',
              subtitleTr: 'Beide Themen verbinden und meistern',
              unit: primary,
              specs: [
                { kind: 'reading' as CircleKind, labelTr: 'Lesen 1', subtitleTr: primary.titleTarget, xp: 25, offset: 10 },
                { kind: 'reading' as CircleKind, labelTr: 'Lesen 2', subtitleTr: secondary.titleTarget, xp: 25, offset: 10, altUnit: secondary },
                { kind: 'marathon' as CircleKind, labelTr: 'Wort-Marathon', subtitleTr: 'Gemischte Schnellrunde', xp: 30, offset: 14 },
                { kind: 'trophy' as CircleKind, labelTr: 'UNIT-Pokal', subtitleTr: 'Abschlussprüfung', xp: 60, offset: 0 },
              ],
            },
          ];

      combinedDefs.forEach((tDef, tIdx) => {
        const circles: CefrCircleNode[] = tDef.specs.map((spec) => {
          const targetUnit = 'altUnit' in spec && spec.altUnit ? spec.altUnit : tDef.unit;
          const partNo = circleOrder++;
          const node: CefrCircleNode = {
            id: `${groupId}-c${partNo}`,
            groupId,
            order: partNo,
            themeIndex: tIdx,
            kind: spec.kind,
            labelTr: `PART ${partNo}`,
            subtitleTr: `${spec.labelTr} · ${spec.subtitleTr}`,
            xpReward: spec.xp,
            vocabOffset: spec.offset,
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
          titleTr: tDef.titleTr,
          subtitleTr: tDef.subtitleTr,
          unit: tDef.unit,
          circles,
        });
      });
    }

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
      explanationTr: string;
    }
  | {
      id: string;
      type: 'match_pairs';
      badgeTr: string;
      instructionTr: string;
      pairs: { id: string; left: string; right: string }[];
    }
  | {
      id: string;
      type: 'word_bank';
      badgeTr: string;
      promptTr: string;
      targetSentence: string;
      speakSentence: string;
      tiles: string[];
      explanationTr: string;
    }
  | {
      id: string;
      type: 'fill_blank';
      badgeTr: string;
      sentence: string;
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
  // deterministic Fisher-Yates
  let s = Math.abs(seed * 2654435761) % 2147483647 || 13;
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
  const distractors = Array.from(
    new Set(pool.filter((p) => p && p.trim().toLowerCase() !== correct.trim().toLowerCase()))
  ).slice(0, count - 1);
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

function getWordWindow(
  allWords: ExpandedVocabWord[],
  start: number,
  count: number
): ExpandedVocabWord[] {
  if (allWords.length === 0) return [];
  const out: ExpandedVocabWord[] = [];
  for (let i = 0; i < count; i++) {
    out.push(allWords[(start + i) % allWords.length]);
  }
  return out;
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
    explanationTr: `Duyduğun ifade: "${w.word}" (${w.tr}).`,
  };
}

function buildMatchStep(
  id: string,
  words: ExpandedVocabWord[],
  seed: number
): DuolingoStep {
  // Ensure unique Turkish labels
  const picked: ExpandedVocabWord[] = [];
  const seenTr = new Set<string>();
  const seenW = new Set<string>();
  for (const w of seededRotate(words, seed)) {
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
    })),
  };
}

function buildWordBankStep(
  id: string,
  sentence: string,
  promptTr: string,
  extraWords: string[],
  seed: number,
  explanationTr: string
): DuolingoStep {
  const cleanTokens = splitSentenceTokens(sentence);
  const distractors = extraWords
    .filter((w) => !cleanTokens.map((t) => t.toLowerCase()).includes(w.toLowerCase()))
    .slice(0, 2);
  const tiles = seededRotate([...cleanTokens, ...distractors], seed);
  return {
    id,
    type: 'word_bank',
    badgeTr: 'Cümleyi Oluştur',
    promptTr,
    targetSentence: cleanTokens.join(' '),
    speakSentence: sentence,
    tiles,
    explanationTr,
  };
}

export function buildCircleLessonSteps(circle: CefrCircleNode): DuolingoStep[] {
  const { unit, lang, level, vocabOffset, kind, order } = circle;
  const fullBank = getUnitVocabulary100(
    unit.id,
    `${level} ${unit.titleTarget}`,
    lang,
    level,
    unit.vocab.map((v) => ({ word: v.word, tr: v.tr }))
  );

  // Put unit's curated seed words right at the front so early circles teach core theme words first!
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

  const win = getWordWindow(bank, vocabOffset, 8);
  const w0 = win[0];
  const w1 = win[1];
  const w2 = win[2];
  const w3 = win[3];
  const w4 = win[4];
  const w5 = win[5];

  const distractExtra = bank
    .slice(vocabOffset + 8, vocabOffset + 14)
    .map((w) => w.word.split(' ')[0])
    .filter((w) => w.length > 2);

  const seed = order * 31 + unit.unitNumber * 17 + (lang === 'de' ? 101 : 13);

  const buildUnitFillBlank = (id: string, qSeed: number): DuolingoStep => {
    const fb = unit.writing.fillBlank;
    const fallbacks =
      lang === 'en'
        ? ['always', 'never', 'quickly', 'really', 'is', 'are', 'do', 'does']
        : ['immer', 'nicht', 'gerne', 'sehr', 'ist', 'sind', 'habe', 'kann'];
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

  const buildDynamicReading = (id: string, qSeed: number): DuolingoStep => {
    const q = unit.reading.questions[qSeed % unit.reading.questions.length];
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
    const q = unit.speaking.quiz[qSeed % unit.speaking.quiz.length];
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

  switch (kind) {
    case 'vocab':
      return [
        buildVocabIntroStep(`${circle.id}-s1`, w0, 'Yeni Sözcük 1'),
        buildTranslateStep(`${circle.id}-s2`, w0, bank, 'to_tr', seed + 1),
        buildVocabIntroStep(`${circle.id}-s3`, w1, 'Yeni Sözcük 2'),
        buildTranslateStep(`${circle.id}-s4`, w1, bank, 'to_target', seed + 2),
        buildVocabIntroStep(`${circle.id}-s5`, w2, 'Yeni Sözcük 3'),
        buildListenStep(`${circle.id}-s6`, w2, bank, seed + 3),
        buildMatchStep(`${circle.id}-s7`, [w0, w1, w2, w3], seed + 4),
      ];

    case 'match':
      return [
        buildMatchStep(`${circle.id}-s1`, [w0, w1, w2, w3], seed + 1),
        buildTranslateStep(`${circle.id}-s2`, w0, bank, 'to_target', seed + 2),
        buildListenStep(`${circle.id}-s3`, w1, bank, seed + 3),
        buildMatchStep(`${circle.id}-s4`, [w2, w3, w4, w5], seed + 4),
        buildTranslateStep(`${circle.id}-s5`, w4, bank, 'to_tr', seed + 5),
        buildListenStep(`${circle.id}-s6`, w5, bank, seed + 6),
      ];

    case 'listen':
      return [
        buildListenStep(`${circle.id}-s1`, w0, bank, seed + 1),
        buildListenStep(`${circle.id}-s2`, w1, bank, seed + 2),
        buildTranslateStep(`${circle.id}-s3`, w2, bank, 'to_tr', seed + 3),
        buildListenStep(`${circle.id}-s4`, w3, bank, seed + 4),
        buildMatchStep(`${circle.id}-s5`, [w0, w1, w2, w3], seed + 5),
        buildWordBankStep(
          `${circle.id}-s6`,
          w0.example || unit.writing.scrambleSentence,
          `"${w0.tr}" içeren bu cümleyi kur:`,
          distractExtra,
          seed + 6,
          `Örnek cümle: ${w0.example}`
        ),
      ];

    case 'grammar':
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
        buildUnitFillBlank(`${circle.id}-s2`, seed + 1),
        {
          id: `${circle.id}-s3`,
          type: 'fill_blank',
          badgeTr: 'Yapı Kontrolü',
          sentence: unit.grammar.quiz[0]?.q || unit.writing.fillBlank.sentence,
          options: unit.grammar.quiz[0]?.options || [w0.word, w1.word, w2.word, w3.word],
          answerIndex: unit.grammar.quiz[0]?.answer ?? 0,
          explanationTr: unit.grammar.quiz[0]?.explanationTr || unit.grammar.explanationTr,
        },
        buildTranslateStep(`${circle.id}-s4`, w0, bank, 'to_target', seed + 3),
        buildWordBankStep(
          `${circle.id}-s5`,
          unit.writing.scrambleSentence,
          'Doğru sıra ile cümleyi oluştur:',
          distractExtra,
          seed + 4,
          `Doğru cümle: ${unit.writing.scrambleSentence}`
        ),
        buildUnitFillBlank(`${circle.id}-s6`, seed + 5),
      ];

    case 'sentence':
      return [
        buildWordBankStep(
          `${circle.id}-s1`,
          unit.writing.scrambleSentence,
          'Sözcük taşlarıyla doğru cümleyi kur:',
          distractExtra,
          seed + 1,
          `Hedef cümle: ${unit.writing.scrambleSentence}`
        ),
        buildTranslateStep(`${circle.id}-s2`, w1, bank, 'to_target', seed + 2),
        buildWordBankStep(
          `${circle.id}-s3`,
          w0.example || unit.writing.scrambleSentence,
          `"${w0.word}" (${w0.tr}) kullanarak cümle kur:`,
          distractExtra,
          seed + 3,
          `Örnek cümle: ${w0.example}`
        ),
        buildUnitFillBlank(`${circle.id}-s4`, seed + 4),
        buildMatchStep(`${circle.id}-s5`, [w0, w1, w2, w3], seed + 5),
        buildWordBankStep(
          `${circle.id}-s6`,
          w2.example || unit.writing.scrambleSentence,
          `"${w2.word}" (${w2.tr}) içeren cümleyi sırala:`,
          distractExtra,
          seed + 6,
          `Örnek cümle: ${w2.example}`
        ),
      ];

    case 'reading':
      return [
        buildDynamicReading(`${circle.id}-s1`, 0),
        buildTranslateStep(`${circle.id}-s2`, w0, bank, 'to_tr', seed + 2),
        buildDynamicReading(`${circle.id}-s3`, 1),
        buildListenStep(`${circle.id}-s4`, w1, bank, seed + 4),
        buildMatchStep(`${circle.id}-s5`, [w0, w1, w2, w3], seed + 5),
        buildUnitFillBlank(`${circle.id}-s6`, seed + 6),
      ];

    case 'speaking':
      return [
        buildDynamicSpeaking(`${circle.id}-s1`, 0),
        buildListenStep(`${circle.id}-s2`, w0, bank, seed + 2),
        buildDynamicSpeaking(`${circle.id}-s3`, 1),
        buildTranslateStep(`${circle.id}-s4`, w2, bank, 'to_target', seed + 4),
        buildWordBankStep(
          `${circle.id}-s5`,
          unit.speaking.sampleReply.split(/[.!?]/)[0] || unit.writing.scrambleSentence,
          'Doğal bir yanıt cümlesi kur:',
          distractExtra,
          seed + 5,
          `Örnek yanıt: ${unit.speaking.sampleReply}`
        ),
      ];

    case 'marathon':
      return [
        buildMatchStep(`${circle.id}-s1`, [w0, w1, w2, w3], seed + 1),
        buildTranslateStep(`${circle.id}-s2`, w0, bank, 'to_tr', seed + 2),
        buildListenStep(`${circle.id}-s3`, w1, bank, seed + 3),
        buildTranslateStep(`${circle.id}-s4`, w2, bank, 'to_target', seed + 4),
        buildUnitFillBlank(`${circle.id}-s5`, seed + 5),
        buildMatchStep(`${circle.id}-s6`, [w2, w3, w4, w5], seed + 6),
        buildWordBankStep(
          `${circle.id}-s7`,
          unit.writing.scrambleSentence,
          'Son hız sorusu: cümleyi kur!',
          distractExtra,
          seed + 7,
          `Doğru cümle: ${unit.writing.scrambleSentence}`
        ),
      ];

    case 'trophy':
    default:
      return [
        buildMatchStep(`${circle.id}-s1`, [w0, w1, w2, w3], seed + 1),
        buildTranslateStep(`${circle.id}-s2`, w0, bank, 'to_tr', seed + 2),
        buildListenStep(`${circle.id}-s3`, w1, bank, seed + 3),
        buildUnitFillBlank(`${circle.id}-s4`, seed + 4),
        buildDynamicReading(`${circle.id}-s5`, 0),
        buildDynamicSpeaking(`${circle.id}-s6`, 0),
        buildWordBankStep(
          `${circle.id}-s7`,
          unit.writing.scrambleSentence,
          'Final cümle sorusu:',
          distractExtra,
          seed + 7,
          `Hedef cümle: ${unit.writing.scrambleSentence}`
        ),
        buildTranslateStep(`${circle.id}-s8`, w4, bank, 'to_target', seed + 8),
      ];
  }
}
