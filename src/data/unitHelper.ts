import { CurriculumUnit, GradeLevel, VocabItem, DialogueTurn } from '../types';

export type VocabTuple = [word: string, phonetic: string, tr: string, exampleEn: string, exampleTr: string, category: string];
export type DialogueTuple = [speaker: 'A' | 'B', name: string, en: string, tr: string];

export interface CompactUnitInput {
  g: GradeLevel;
  n: number;
  en: string;
  cefr: CurriculumUnit['cefr'];
  prog: 'TYMM' | 'MEB 2018';
  pre: 'Theme' | 'Unit';
  min: number;
  sum: string;
  out: string[];
  gt: string;
  gf: string;
  gn: string;
  v: VocabTuple[];
  d: DialogueTuple[];
  w: [promptTr: string, sentence: string, fillBlankSentence: string, missingWord: string, hintTr: string];
  s: [contextTr: string, questionEn: string, opts: [string, boolean, string][], speakEn: string, speakTr: string];
}

export function buildUnit(u: CompactUnitInput): CurriculumUnit {
  const vocab: VocabItem[] = u.v.map(([word, phonetic, tr, exampleEn, exampleTr, category]) => ({
    en: word,
    word,
    phonetic,
    tr,
    example: exampleEn,
    exampleEn,
    exampleTr,
    category,
  }));
  const dialogue: DialogueTurn[] = u.d.map(([speaker, name, en, tr]) => ({
    speaker,
    name,
    line: en,
    en,
    tr,
  }));
  const writingTask = {
    title: u.en,
    prompt: u.w[0],
    modelAnswer: u.w[1],
    checklist: [] as string[],
    promptTr: u.w[0],
    sentence: u.w[1],
    fillBlankSentence: u.w[2],
    missingWord: u.w[3],
    hintTr: u.w[4],
  };
  const speakingPrompt = {
    scenario: u.s[0],
    targetPhrases: [u.s[3]],
    modelAnswer: u.s[3],
    contextTr: u.s[0],
    questionEn: u.s[1],
    options: u.s[2].map(([text, correct, feedbackTr]) => ({ text, correct, feedbackTr })),
    speakTargetEn: u.s[3],
    speakTargetTr: u.s[4],
  };
  return {
    unitKey: `g${u.g}_t${u.n}`,
    grade: u.g,
    unitNumber: u.n,
    titleEn: u.en,
    titleTr: '',
    subTheme: '',
    colorHex: '#065666',
    objectives: u.out,
    grammarTitle: u.gt,
    grammarSummary: u.gn,
    grammarFormulas: [u.gf],
    grammarExamples: [],
    readingTitle: u.en,
    readingText: '',
    readingQuestions: [],
    listeningTitle: u.en,
    listeningDialogue: dialogue,
    listeningQuestion: { q: '', options: [], answer: 0 },
    speaking: speakingPrompt,
    writing: writingTask,
    quiz: [],
    themeNumber: u.n,
    themeTitleEn: u.en,
    themeTitleTr: '',
    cefr: u.cefr,
    programType: u.prog,
    labelPrefix: u.pre,
    estimatedMinutes: u.min,
    summaryTr: u.sum,
    outcomesTr: u.out,
    grammarTitleTr: u.gt,
    grammarFormula: u.gf,
    grammarNoteTr: u.gn,
    vocab,
    dialogue,
    writingTask,
    speakingPrompt,
  };
}
