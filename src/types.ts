export type GradeLevel = 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type AppView =
  | 'home'
  | 'units'
  | 'lesson'
  | 'games'
  | 'worksheets'
  | 'exams'
  | 'profile'
  | 'grammar'
  | 'business'
  | 'resources'
  | 'school_primary'
  | 'school_middle'
  | 'school_high'
  | 'english'
  | 'german'
  | 'tools'
  | 'leaderboard'
  | 'classes'
  | 'about';

export type UserRole = 'student' | 'teacher' | 'member';
export type SchoolStage = 'primary' | 'middle' | 'high' | 'cefr';
export type TrackLang = 'en' | 'de';
export type NodeKind =
  | 'vocab'
  | 'grammar'
  | 'reading'
  | 'listening'
  | 'speaking'
  | 'writing'
  | 'checkpoint';

export type SubmissionStatus = 'completed' | 'in_progress' | 'not_started';

export interface VocabItem {
  en: string;
  tr: string;
  phonetic?: string;
  example?: string;
  pos?: string;
  word?: string;
  exampleEn?: string;
  exampleTr?: string;
  category?: string;
}

export interface ExpandedVocabWord {
  id: string;
  word: string;
  tr: string;
  pos: string;
  phonetic: string;
  example: string;
  exampleTr: string;
  category: string;
  level: string;
}

export interface DialogueTurn {
  speaker: string;
  line: string;
  tr: string;
  name?: string;
  en?: string;
}

export interface WritingTask {
  title: string;
  prompt: string;
  modelAnswer: string;
  checklist: string[];
  promptTr?: string;
  sentence?: string;
  fillBlankSentence?: string;
  hintTr?: string;
  missingWord?: string;
}

export interface SpeakingPrompt {
  scenario: string;
  targetPhrases: string[];
  modelAnswer: string;
  contextTr?: string;
  questionEn?: string;
  options?: { text: string; correct: boolean; feedbackTr: string }[];
  speakTargetEn?: string;
  speakTargetTr?: string;
}

export interface GrammarFormulaRow {
  form: string;
  structure: string;
  example: string;
  tr: string;
}

export interface GrammarGuideSection {
  title: string;
  summary: string;
  rules: string[];
  table: GrammarFormulaRow[];
  commonMistakes: { wrong: string; right: string; note: string }[];
  extraExamples: { text: string; tr: string }[];
}

export interface ExpandedComprehensionQuestion {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface ExpandedUnitContent {
  grammarGuide: GrammarGuideSection;
  readingTitle: string;
  readingParagraphs: string[];
  readingQuestions: ExpandedComprehensionQuestion[];
  listeningTitle: string;
  listeningDialogue: DialogueTurn[];
  listeningQuestions: ExpandedComprehensionQuestion[];
  speakingTasks: {
    title: string;
    scenario: string;
    roleA: string;
    roleB: string;
    keyPhrases: string[];
    modelAnswer: string;
    tip: string;
  }[];
  writingWorkshop: {
    title: string;
    prompt: string;
    minWords: number;
    connectors: string[];
    outline: string[];
    modelText: string;
    rubric: string[];
  };
  checkpointQuiz: ExpandedComprehensionQuestion[];
}

export interface CurriculumUnit {
  unitKey: string;
  grade: GradeLevel;
  unitNumber: number;
  programType?: 'TYMM' | 'MEB 2018';
  titleEn: string;
  titleTr: string;
  subTheme: string;
  cefr: 'Pre-A1' | 'A1' | 'A1+' | 'A2' | 'A2+' | 'B1' | 'B1+' | 'B2';
  colorHex: string;
  objectives: string[];
  grammarTitle: string;
  grammarSummary: string;
  grammarFormulas: string[];
  grammarExamples: string[];
  vocab: VocabItem[];
  readingTitle: string;
  readingText: string;
  readingQuestions: {
    q: string;
    options: string[];
    answer: number;
    explanation: string;
  }[];
  listeningTitle: string;
  listeningDialogue: DialogueTurn[];
  listeningQuestion: {
    q: string;
    options: string[];
    answer: number;
  };
  speaking: SpeakingPrompt;
  writing: WritingTask;
  quiz: {
    q: string;
    options: string[];
    answer: number;
    explanation: string;
  }[];
  themeNumber?: number;
  themeTitleEn?: string;
  themeTitleTr?: string;
  labelPrefix?: 'Theme' | 'Unit';
  estimatedMinutes?: number;
  summaryTr?: string;
  grammarTitleTr?: string;
  grammarNoteTr?: string;
  dialogue?: DialogueTurn[];
  grammarFormula?: string;
  outcomesTr?: string[];
  speakingPrompt?: string | SpeakingPrompt;
  writingTask?: string | WritingTask;
}

export interface WorksheetQuestion {
  id?: string;
  q?: string;
  type?: string;
  instructionTr?: string;
  prompt?: string;
  options?: string[];
  hint?: string;
  pairs?: { left: string; right: string }[];
  answer: string;
  explanationTr?: string;
}

export interface WorksheetItem {
  id: string;
  grade?: GradeLevel;
  lang?: TrackLang;
  group?: SchoolStage;
  cefrLevel?: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  unitNumber?: number;
  themeNumber?: number;
  themeLabel?: string;
  title: string;
  summary?: string;
  skillFocus?: string;
  difficulty?: string;
  estimatedMinutes?: number;
  updatedDateLabel?: string;
  category?: 'Vocabulary' | 'Grammar' | 'Reading' | 'Writing' | string;
  durationMinutes?: number;
  questions: WorksheetQuestion[];
  teacherNote?: string;
  createdBy?: string;
  isCustom?: boolean;
}

export interface ExamQuestion {
  id?: string;
  section?: 'Reading' | 'Vocabulary' | 'Grammar' | 'Writing' | string;
  sectionTitle?: string;
  outcomeCode?: string;
  type?: string;
  points: number;
  prompt: string;
  options?: string[];
  readingPassage?: string;
  listeningScript?: string;
  correctAnswer?: string | number;
  answerKey?: string;
  rubricHintTr?: string;
}

export interface ExamScenario {
  id: string;
  grade: GradeLevel;
  term: 1 | 2 | string;
  examNo?: 1 | 2;
  scenario: string | number;
  title: string;
  subtitle?: string;
  durationMinutes: number;
  totalPoints: number;
  outcomes?: string[];
  updatedDateLabel?: string;
  questions: ExamQuestion[];
  createdBy?: string;
  isCustom?: boolean;
}

export interface UnitProgress {
  unitKey: string;
  grade: GradeLevel;
  completedTabs: string[];
  quizScore: number;
  bestScore: number;
  xpEarned: number;
  completed: boolean;
  updatedAt?: string;
}

export interface SkillNode {
  id: string;
  trackKey: string;
  order: number;
  unitNumber: number;
  unitTitle: string;
  title: string;
  subtitle: string;
  kind: NodeKind;
  xpReward: number;
  lang: TrackLang;
  stage: SchoolStage;
  grade?: GradeLevel;
  cefr?: string;
  targetTab?: string;
}

export interface NodeProgress {
  nodeId: string;
  uid: string;
  trackKey: string;
  stage: SchoolStage;
  lang: TrackLang;
  kind: NodeKind;
  score: number;
  xpEarned: number;
  stars: number;
  completed: boolean;
  updatedAt?: string;
}

export interface UserProfile {
  uid: string;
  username?: string;
  displayName: string;
  selectedGrade: GradeLevel;
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  completedCount: number;
  role?: UserRole;
  fullName?: string;
  age?: number;
  schoolStage?: SchoolStage;
  subjectBranch?: string;
  primaryXp?: number;
  middleXp?: number;
  highXp?: number;
  cefrXp?: number;
  englishXp?: number;
  germanXp?: number;
  completedNodesCount?: number;
  vocabMasteredCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface LeaderboardEntry {
  uid: string;
  displayName: string;
  role: UserRole;
  schoolStage: SchoolStage;
  selectedGrade: GradeLevel;
  xp: number;
  primaryXp: number;
  middleXp: number;
  highXp: number;
  cefrXp: number;
  englishXp: number;
  germanXp: number;
  streakDays: number;
  completedNodesCount: number;
  vocabMasteredCount: number;
  updatedAt?: string;
}

export interface JoinCodeEntry {
  code: string;
  classId: string;
  className: string;
  teacherUid: string;
  teacherName: string;
  gradeLevel: GradeLevel;
  schoolStage: SchoolStage;
  createdAt?: string;
}

export interface Classroom {
  id: string;
  teacherUid: string;
  teacherName: string;
  name: string;
  gradeLevel: GradeLevel;
  schoolStage: SchoolStage;
  language: TrackLang | 'both';
  joinCode: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ClassEnrollment {
  classId: string;
  uid: string;
  className: string;
  teacherName: string;
  joinCode: string;
  gradeLevel: GradeLevel;
  schoolStage: SchoolStage;
  enrolledAt?: string;
}

export interface ClassMember {
  uid: string;
  classId: string;
  joinCode: string;
  displayName: string;
  gradeLevel: GradeLevel;
  xp: number;
  completedAssignments: number;
  joinedAt?: string;
  updatedAt?: string;
}

export interface ClassMaterial {
  id: string;
  classId: string;
  teacherUid: string;
  title: string;
  content: string;
  category: 'grammar' | 'vocabulary' | 'reading' | 'listening' | 'video' | 'link';
  linkUrl?: string;
  targetView?: AppView;
  targetGrade?: GradeLevel;
  targetUnitKey?: string;
  createdAt?: string;
}

export interface ClassAssignment {
  id: string;
  classId: string;
  teacherUid: string;
  title: string;
  instructions: string;
  targetType: 'unit' | 'vocab' | 'game' | 'course' | 'exam' | 'custom';
  targetView: AppView;
  targetGrade?: GradeLevel;
  targetUnitKey?: string;
  targetLang?: TrackLang;
  dueDate: string;
  xpReward: number;
  createdAt?: string;
}

export interface AssignmentSubmission {
  studentUid: string;
  classId: string;
  assignmentId: string;
  studentName: string;
  status: SubmissionStatus;
  score: number;
  completedAt?: string;
  updatedAt?: string;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  message: string;
  status: 'unread' | 'read';
  senderUid?: string;
  createdAt?: string;
}
