export type GradeLevel = 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type AppView = 'home' | 'units' | 'lesson' | 'games' | 'worksheets' | 'exams' | 'profile' | 'primary' | 'middle' | 'high' | 'english' | 'german';

export interface VocabItem {
  word: string;
  phonetic: string;
  tr: string;
  exampleEn: string;
  exampleTr: string;
  category: string;
}

export interface DialogueTurn {
  speaker: 'A' | 'B';
  name: string;
  en: string;
  tr: string;
}

export interface WritingTask {
  promptTr: string;
  sentence: string; // correct English sentence for word-ordering
  fillBlankSentence: string; // e.g. "I ___ my teeth every morning."
  missingWord: string;
  hintTr: string;
}

export interface SpeakingPrompt {
  contextTr: string;
  questionEn: string;
  options: { text: string; correct: boolean; feedbackTr: string }[];
  speakTargetEn: string;
  speakTargetTr: string;
}

export interface CurriculumUnit {
  unitKey: string; // e.g. "g2_t1"
  grade: GradeLevel;
  themeNumber: number;
  themeTitleEn: string;
  themeTitleTr: string;
  cefr: 'Pre-A1' | 'A1' | 'A1+' | 'A2' | 'A2+' | 'B1' | 'B1+' | 'B2';
  programType?: 'TYMM' | 'MEB 2018';
  labelPrefix?: 'Theme' | 'Unit';
  estimatedMinutes: number;
  summaryTr: string;
  outcomesTr: string[];
  grammarTitleTr: string;
  grammarFormula: string;
  grammarNoteTr: string;
  vocab: VocabItem[];
  dialogue: DialogueTurn[];
  writingTask: WritingTask;
  speakingPrompt: SpeakingPrompt;
}

export interface WorksheetQuestion {
  id: string;
  type: 'mcq' | 'fill' | 'match';
  instructionTr: string;
  prompt: string;
  options?: string[];
  answer: string;
  pairs?: { left: string; right: string }[];
  explanationTr: string;
}

export interface WorksheetItem {
  id: string;
  grade: GradeLevel;
  themeNumber: number;
  themeLabel: string;
  title: string;
  summary: string;
  skillFocus: string;
  difficulty: 'Temel' | 'Orta' | 'İleri';
  estimatedMinutes: number;
  updatedDateLabel: string;
  isCustom?: boolean;
  questions: WorksheetQuestion[];
}

export interface ExamQuestion {
  id: string;
  sectionTitle: string;
  points: number;
  type: 'mcq' | 'open' | 'listening_mcq' | 'fill';
  outcomeCode: string;
  readingPassage?: string;
  listeningScript?: string;
  prompt: string;
  options?: string[];
  correctAnswer: string;
  rubricHintTr: string;
}

export interface ExamScenario {
  id: string;
  grade: GradeLevel;
  term: '1. Dönem 1. Yazılı' | '1. Dönem 2. Yazılı' | '2. Dönem 1. Yazılı' | '2. Dönem 2. Yazılı';
  scenario: 1 | 2 | 3;
  title: string;
  subtitle: string;
  durationMinutes: number;
  totalPoints: number;
  outcomes: string[];
  updatedDateLabel: string;
  isCustom?: boolean;
  questions: ExamQuestion[];
}

export interface UserProfile {
  uid: string;
  displayName: string;
  selectedGrade: GradeLevel;
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  completedCount: number;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface UnitProgress {
  uid: string;
  unitKey: string;
  grade: GradeLevel;
  themeNumber: number;
  visualDone: boolean;
  listeningDone: boolean;
  readingDone: boolean;
  writingDone: boolean;
  speakingDone: boolean;
  bestScore: number;
  attempts: number;
  completed: boolean;
  updatedAt: unknown;
}
