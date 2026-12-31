import type { CefrLevelId, CourseLanguage } from './cefrCourses';
import type { SchoolStageId } from './germanSchoolData';

export interface CourseLevelCopy {
  band: string;
  title: string;
  goal: string;
}

export const COURSE_LEVEL_COPY: Record<
  CourseLanguage,
  Record<CefrLevelId, CourseLevelCopy>
> = {
  en: {
    A1: {
      band: 'Beginner',
      title: 'Everyday Communication Basics',
      goal: 'Build core skills in introductions, telling time, daily routines, and simple sentences.',
    },
    A2: {
      band: 'Elementary',
      title: 'Daily Stories & Plans',
      goal: 'Talk about past experiences, handle shopping and travel dialogues, and make comparisons.',
    },
    B1: {
      band: 'Intermediate',
      title: 'Experiences, Opinions & Conditionals',
      goal: 'Express life experiences clearly, give reasons, and suggest practical solutions.',
    },
    B2: {
      band: 'Upper Intermediate',
      title: 'Critical Thinking & Media',
      goal: 'Discuss abstract topics, analyze cause and effect, and form well-structured arguments.',
    },
    C1: {
      band: 'Advanced',
      title: 'Academic Precision & Nuance',
      goal: 'Master advanced connectors, emphasis structures, and fluent academic expression.',
    },
    C2: {
      band: 'Mastery',
      title: 'Rhetoric, Idiom & Fluency',
      goal: 'Interpret literary and formal texts, adjust tone precisely, and speak with native-like ease.',
    },
  },
  de: {
    A1: {
      band: 'Anfänger',
      title: 'Begrüßung & Alltag',
      goal: 'Vorstellung, Zahlen, Uhrzeit, Artikel (der/die/das) und Grundlagen im Präsens.',
    },
    A2: {
      band: 'Grundlagen',
      title: 'Unterwegs & Geschichten',
      goal: 'Vergangene Erlebnisse im Perfekt, Einkaufen, Reisen und Wegbeschreibungen.',
    },
    B1: {
      band: 'Mittelstufe',
      title: 'Meinung & Zukunft',
      goal: 'Nebensätze mit weil, dass und wenn sicher bilden sowie Pläne und Tipps äußern.',
    },
    B2: {
      band: 'Obere Mittelstufe',
      title: 'Argumente & Passiv',
      goal: 'Überzeugend argumentieren, Passiv und Konjunktiv II souverän anwenden.',
    },
    C1: {
      band: 'Fortgeschritten',
      title: 'Präzision & Stil',
      goal: 'Akademischer Ausdruck, komplexe Nebensätze und Nomen-Verb-Verbindungen.',
    },
    C2: {
      band: 'Meisterstufe',
      title: 'Nuance & Eloquenz',
      goal: 'Feine Bedeutungsnuancen, flexible Syntax und stilsichere Kommunikation.',
    },
  },
};

export interface CourseUiCopy {
  langName: string;
  eyebrow: string;
  pageTitle: string;
  completedStat: string;
  allLevels: string;
  levelSuffix: (lvl: CefrLevelId, count: number) => string;
  levelSubtitle: (done: number, total: number) => string;
  continueBtn: string;
  backToUnits: (lvl: CefrLevelId) => string;
  backToTree: string;
  vocabLabBtn: string;
  vocabLabNote: string;
  closeBtn: string;
  themesCount: (themes: number, parts: number) => string;
  startBadge: (xp: number) => string;
  lockedToast: (part: number) => string;
  howTitle: string;
  howSteps: (count: number) => string[];
  leaderboardTitle: string;
  leaderboardSubtitle: string;
}

export const COURSE_UI_COPY: Record<CourseLanguage, CourseUiCopy> = {
  en: {
    langName: 'English',
    eyebrow: 'Interactive Learning Path · A1 — C2',
    pageTitle: 'English Learning Trees',
    completedStat: 'Completed',
    allLevels: 'All Levels',
    levelSuffix: (lvl, count) => `English · ${lvl} Level · ${count} Units`,
    levelSubtitle: (done, total) => `Pick a UNIT and complete each PART in order · ${done}/${total} PART completed`,
    continueBtn: 'Continue Where I Left Off',
    backToUnits: (lvl) => `Back to ${lvl} Units`,
    backToTree: 'Back to Path',
    vocabLabBtn: 'Vocabulary (100+ Words)',
    vocabLabNote: 'Full vocabulary bank for this UNIT (optional review).',
    closeBtn: 'Close',
    themesCount: (themes, parts) => `${themes} Themes · ${parts} PART`,
    startBadge: (xp) => `Start · +${xp} XP`,
    lockedToast: (part) => `Complete PART ${part} first!`,
    howTitle: 'How It Works',
    howSteps: (count) => [
      `1. Choose any UNIT (${count} units ready).`,
      '2. Complete the PART circles in order.',
      '3. Learn words one by one with audio, matching, and sentences.',
      '4. Finish each PART to unlock the next and earn XP!',
    ],
    leaderboardTitle: 'English Course Leaders',
    leaderboardSubtitle: 'Top learners by English XP',
  },
  de: {
    langName: 'Deutsch',
    eyebrow: 'Interaktiver Lernpfad · A1 — C2',
    pageTitle: 'Deutsch Lernbäume',
    completedStat: 'Abgeschlossen',
    allLevels: 'Alle Stufen',
    levelSuffix: (lvl, count) => `Deutsch · Stufe ${lvl} · ${count} Einheiten`,
    levelSubtitle: (done, total) => `Wähle eine UNIT und schließe die PARTs der Reihe nach ab · ${done}/${total} PART`,
    continueBtn: 'Weiterlernen',
    backToUnits: (lvl) => `Zurück zu ${lvl} Einheiten`,
    backToTree: 'Zurück zum Pfad',
    vocabLabBtn: 'Wortschatz (100+ Wörter)',
    vocabLabNote: 'Vollständiger Wortschatz dieser UNIT (optional).',
    closeBtn: 'Schließen',
    themesCount: (themes, parts) => `${themes} Themen · ${parts} PART`,
    startBadge: (xp) => `Start · +${xp} XP`,
    lockedToast: (part) => `Schließe zuerst PART ${part} ab!`,
    howTitle: 'So funktioniert es',
    howSteps: (count) => [
      `1. Wähle eine UNIT (${count} Einheiten bereit).`,
      '2. Bearbeite die PART-Kreise der Reihe nach.',
      '3. Lerne Wörter einzeln mit Audio, Zuordnung und Satzbau.',
      '4. Jeder abgeschlossene PART schaltet den nächsten frei und bringt XP!',
    ],
    leaderboardTitle: 'Deutsch Kurs-Rangliste',
    leaderboardSubtitle: 'Beste Lernende nach Deutsch-XP',
  },
};

export interface SchoolStageLangCopy {
  label: string;
  rangeLabel: string;
  eyebrow: string;
  title: string;
  gradePill: (grade: number) => string;
  pathTitle: (grade: number) => string;
  unitsBack: (grade: number) => string;
  startFirst: string;
  continuePart: string;
  vocabBtn: string;
  backToTree: string;
  vocabNote: string;
  closeBtn: string;
  completedBadge: string;
  emptyTitle: (grade: number) => string;
  emptySub: string;
  startBadge: (xp: number) => string;
  lockedToast: (part: number) => string;
  classicBtn: string;
  leaderboardTitle: string;
  leaderboardSubtitle: string;
}

export const SCHOOL_STAGE_COPY: Record<
  SchoolStageId,
  Record<CourseLanguage, SchoolStageLangCopy>
> = {
  primary: {
    en: {
      label: 'Primary School',
      rangeLabel: 'Grades 2–4',
      eyebrow: 'Curriculum Aligned · Step-by-Step Path',
      title: 'Primary School English Center',
      gradePill: (g) => `Grade ${g} English`,
      pathTitle: (g) => `Grade ${g} English · Step-by-Step Path`,
      unitsBack: (g) => `Grade ${g} Units`,
      startFirst: 'Start PART 1',
      continuePart: 'Continue',
      vocabBtn: 'Vocabulary (100+ Words)',
      backToTree: 'Back to Path',
      vocabNote: 'Full vocabulary bank for this unit (optional review).',
      closeBtn: 'Close',
      completedBadge: 'Completed',
      emptyTitle: (g) => `No units found for Grade ${g} English.`,
      emptySub: 'Choose another grade or language to continue.',
      startBadge: (xp) => `Start · +${xp} XP`,
      lockedToast: (part) => `Complete PART ${part} first!`,
      classicBtn: 'Classic List & Exams',
      leaderboardTitle: 'Primary School Leaders',
      leaderboardSubtitle: 'Top XP learners in Grades 2–4',
    },
    de: {
      label: 'Grundschule',
      rangeLabel: 'Klasse 2–4',
      eyebrow: 'Lehrplanorientiert · Schritt für Schritt',
      title: 'Grundschule Deutschzentrum',
      gradePill: (g) => `${g}. Klasse Deutsch`,
      pathTitle: (g) => `${g}. Klasse Deutsch · Lernpfad`,
      unitsBack: (g) => `${g}. Klasse Einheiten`,
      startFirst: 'PART 1 starten',
      continuePart: 'Weiterlernen',
      vocabBtn: 'Wortschatz (100+ Wörter)',
      backToTree: 'Zurück zum Pfad',
      vocabNote: 'Vollständiger Wortschatz dieser Einheit (optional).',
      closeBtn: 'Schließen',
      completedBadge: 'Abgeschlossen',
      emptyTitle: (g) => `Keine Einheiten für die ${g}. Klasse Deutsch gefunden.`,
      emptySub: 'Wähle eine andere Klasse oder Sprache.',
      startBadge: (xp) => `Start · +${xp} XP`,
      lockedToast: (part) => `Schließe zuerst PART ${part} ab!`,
      classicBtn: 'Klassische Ansicht',
      leaderboardTitle: 'Grundschule Rangliste',
      leaderboardSubtitle: 'Beste XP-Lernende (Klasse 2–4)',
    },
  },
  middle: {
    en: {
      label: 'Middle School',
      rangeLabel: 'Grades 5–8',
      eyebrow: 'Curriculum Aligned · Step-by-Step Path',
      title: 'Middle School English Center',
      gradePill: (g) => `Grade ${g} English`,
      pathTitle: (g) => `Grade ${g} English · Step-by-Step Path`,
      unitsBack: (g) => `Grade ${g} Units`,
      startFirst: 'Start PART 1',
      continuePart: 'Continue',
      vocabBtn: 'Vocabulary (100+ Words)',
      backToTree: 'Back to Path',
      vocabNote: 'Full vocabulary bank for this unit (optional review).',
      closeBtn: 'Close',
      completedBadge: 'Completed',
      emptyTitle: (g) => `No units found for Grade ${g} English.`,
      emptySub: 'Choose another grade or language to continue.',
      startBadge: (xp) => `Start · +${xp} XP`,
      lockedToast: (part) => `Complete PART ${part} first!`,
      classicBtn: 'Classic List & Exams',
      leaderboardTitle: 'Middle School Leaders',
      leaderboardSubtitle: 'Top XP learners in Grades 5–8',
    },
    de: {
      label: 'Sekundarstufe I',
      rangeLabel: 'Klasse 5–8',
      eyebrow: 'Lehrplanorientiert · Schritt für Schritt',
      title: 'Mittelstufe Deutschzentrum',
      gradePill: (g) => `${g}. Klasse Deutsch`,
      pathTitle: (g) => `${g}. Klasse Deutsch · Lernpfad`,
      unitsBack: (g) => `${g}. Klasse Einheiten`,
      startFirst: 'PART 1 starten',
      continuePart: 'Weiterlernen',
      vocabBtn: 'Wortschatz (100+ Wörter)',
      backToTree: 'Zurück zum Pfad',
      vocabNote: 'Vollständiger Wortschatz dieser Einheit (optional).',
      closeBtn: 'Schließen',
      completedBadge: 'Abgeschlossen',
      emptyTitle: (g) => `Keine Einheiten für die ${g}. Klasse Deutsch gefunden.`,
      emptySub: 'Wähle eine andere Klasse oder Sprache.',
      startBadge: (xp) => `Start · +${xp} XP`,
      lockedToast: (part) => `Schließe zuerst PART ${part} ab!`,
      classicBtn: 'Klassische Ansicht',
      leaderboardTitle: 'Mittelstufe Rangliste',
      leaderboardSubtitle: 'Beste XP-Lernende (Klasse 5–8)',
    },
  },
  high: {
    en: {
      label: 'High School',
      rangeLabel: 'Grades 9–12',
      eyebrow: 'Curriculum Aligned · Step-by-Step Path',
      title: 'High School English Center',
      gradePill: (g) => `Grade ${g} English`,
      pathTitle: (g) => `Grade ${g} English · Step-by-Step Path`,
      unitsBack: (g) => `Grade ${g} Units`,
      startFirst: 'Start PART 1',
      continuePart: 'Continue',
      vocabBtn: 'Vocabulary (100+ Words)',
      backToTree: 'Back to Path',
      vocabNote: 'Full vocabulary bank for this unit (optional review).',
      closeBtn: 'Close',
      completedBadge: 'Completed',
      emptyTitle: (g) => `No units found for Grade ${g} English.`,
      emptySub: 'Choose another grade or language to continue.',
      startBadge: (xp) => `Start · +${xp} XP`,
      lockedToast: (part) => `Complete PART ${part} first!`,
      classicBtn: 'Classic List & Exams',
      leaderboardTitle: 'High School Leaders',
      leaderboardSubtitle: 'Top XP learners in Grades 9–12',
    },
    de: {
      label: 'Oberstufe',
      rangeLabel: 'Klasse 9–12',
      eyebrow: 'Lehrplanorientiert · Schritt für Schritt',
      title: 'Oberstufe Deutschzentrum',
      gradePill: (g) => `${g}. Klasse Deutsch`,
      pathTitle: (g) => `${g}. Klasse Deutsch · Lernpfad`,
      unitsBack: (g) => `${g}. Klasse Einheiten`,
      startFirst: 'PART 1 starten',
      continuePart: 'Weiterlernen',
      vocabBtn: 'Wortschatz (100+ Wörter)',
      backToTree: 'Zurück zum Pfad',
      vocabNote: 'Vollständiger Wortschatz dieser Einheit (optional).',
      closeBtn: 'Schließen',
      completedBadge: 'Abgeschlossen',
      emptyTitle: (g) => `Keine Einheiten für die ${g}. Klasse Deutsch gefunden.`,
      emptySub: 'Wähle eine andere Klasse oder Sprache.',
      startBadge: (xp) => `Start · +${xp} XP`,
      lockedToast: (part) => `Schließe zuerst PART ${part} ab!`,
      classicBtn: 'Klassische Ansicht',
      leaderboardTitle: 'Oberstufe Rangliste',
      leaderboardSubtitle: 'Beste XP-Lernende (Klasse 9–12)',
    },
  },
};
