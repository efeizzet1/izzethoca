import type { CefrLevelId, CourseLanguage, CourseQuizItem, CourseVocabItem } from './cefrCourses';
import {
  buildTenByTenThemes,
  type CefrGroup,
  type GroupColorKey,
} from './cefrDuolingoEngine';
import type { CefrTreeUnit, LifeDomainId } from './cefrTrees';
import { getUnitsByGrade } from './curriculum';
import { GERMAN_SCHOOL_UNITS, type GermanSchoolUnit, type SchoolStageId } from './germanSchoolData';
import type { CurriculumUnit, GradeLevel } from '../types';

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

function mapToCefrLevel(raw?: string, grade?: number): CefrLevelId {
  const s = (raw || '').toUpperCase();
  if (s.includes('C2')) return 'C2';
  if (s.includes('C1')) return 'C1';
  if (s.includes('B2')) return 'B2';
  if (s.includes('B1')) return 'B1';
  if (s.includes('A2')) return 'A2';
  if (s.includes('A1')) return 'A1';
  if (grade !== undefined) {
    if (grade <= 4) return 'A1';
    if (grade <= 7) return 'A2';
    if (grade <= 10) return 'B1';
    return 'B2';
  }
  return 'A1';
}

function guessDomain(grade: number): LifeDomainId {
  if (grade <= 4) return 'daily';
  if (grade <= 6) return 'travel';
  if (grade <= 8) return 'culture';
  if (grade <= 10) return 'science';
  return 'academy';
}

function countWords(sentence: string): number {
  return sentence.replace(/[.!?]+$/g, '').trim().split(/\s+/).filter(Boolean).length;
}

function makePrimarySimpleSentence(word: string, lang: CourseLanguage): string {
  const clean = word.replace(/[.!?]+$/g, '').trim();
  if (!clean) return lang === 'en' ? 'I am happy.' : 'Ich bin froh.';
  if (lang === 'en') {
    return countWords(clean) === 1 ? `This is ${clean}.` : `${clean}!`;
  }
  return countWords(clean) === 1 ? `Das ist ${clean}.` : `${clean}!`;
}

function makeFallbackFill(
  vocab: CourseVocabItem[],
  titleTarget: string,
  lang: CourseLanguage,
  isPrimary = false
): { sentence: string; answer: string; hintTr: string } {
  const pool = isPrimary
    ? vocab.filter((v) => v.example && countWords(v.example) <= 6)
    : vocab;
  const candidate = pool.find(
    (v) => v.example && v.word && v.example.toLowerCase().includes(v.word.split(' ')[0].toLowerCase())
  );
  if (candidate) {
    const token = candidate.word.split(' ')[0].replace(/[.,!?]/g, '');
    if (token.length >= 2) {
      const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const sentence = candidate.example.replace(new RegExp(`\\b${escaped}\\b`, 'i'), '_____');
      if (sentence.includes('_____')) {
        return {
          sentence,
          answer: token,
          hintTr: `Türkçe karşılığı: "${candidate.tr}"`,
        };
      }
    }
  }
  const first = vocab[0];
  if (first) {
    return {
      sentence: isPrimary
        ? lang === 'en'
          ? 'This is _____.'
          : 'Das ist _____.'
        : lang === 'en'
        ? `We learned the word _____ ("${first.tr}") in ${titleTarget}.`
        : `Im Thema "${titleTarget}" lernen wir _____ ("${first.tr}").`,
      answer: first.word,
      hintTr: `"${first.tr}" anlamındaki sözcüğü seç.`,
    };
  }
  return {
    sentence: lang === 'en' ? 'This is _____ easy lesson.' : 'Das ist _____ gute Übung.',
    answer: lang === 'en' ? 'an' : 'eine',
    hintTr: 'Uygun tanımlığı seç.',
  };
}

function convertEnglishUnit(unit: CurriculumUnit): CefrTreeUnit {
  const level = mapToCefrLevel(unit.cefr, unit.grade);
  const vocab: CourseVocabItem[] = (unit.vocab || []).map((v) => {
    const word = v.en || v.word || '';
    const example = v.exampleEn || v.example || `I use "${word}" in class.`;
    return {
      word,
      tr: v.tr || '',
      example,
    };
  });

  const safeVocab =
    vocab.length > 0
      ? vocab
      : [{ word: 'hello', tr: 'merhaba', example: 'Hello, welcome to class!' }];

  const v0 = safeVocab[0];
  const v1 = safeVocab[1] ?? v0;

  const grammarQuiz: CourseQuizItem[] = (unit.quiz || []).slice(0, 3).map((q) => ({
    q: q.q,
    options: q.options,
    answer: q.answer,
    explanationTr: q.explanation || 'Doğru seçeneği incele ve tekrar dene.',
  }));

  if (grammarQuiz.length === 0) {
    grammarQuiz.push({
      q: `What is the Turkish meaning of "${v0.word}"?`,
      options: [v0.tr, 'bilinmiyor', 'dün', 'hiçbiri'],
      answer: 0,
      explanationTr: `"${v0.word}" → "${v0.tr}".`,
    });
  }

  const readingQuestions: CourseQuizItem[] = (unit.readingQuestions || []).map((q) => ({
    q: q.q,
    options: q.options,
    answer: q.answer,
    explanationTr: q.explanation || unit.titleTr,
  }));

  if (readingQuestions.length === 0) {
    readingQuestions.push({
      q: `What is the main topic of "${unit.readingTitle || unit.titleEn}"?`,
      options: [unit.titleTr, 'Uzay tarihi', 'Antik denizcilik', 'Kutup iklimi'],
      answer: 0,
      explanationTr: `Bu metin "${unit.titleTr}" teması üzerinedir.`,
    });
  }

  const listeningScript = (unit.listeningDialogue || [])
    .map((d) => `${d.speaker || d.name || 'Speaker'}: ${d.line || d.en || ''}`)
    .join(' ');

  const listeningQuestions: CourseQuizItem[] = unit.listeningQuestion
    ? [
        {
          q: unit.listeningQuestion.q,
          options: unit.listeningQuestion.options,
          answer: unit.listeningQuestion.answer,
          explanationTr: `Dinleme konusu: ${unit.titleTr}`,
        },
      ]
    : [
        {
          q: `Which word did you hear in "${unit.listeningTitle || unit.titleEn}"?`,
          options: [v0.word, 'submarine', 'volcano', 'pyramid'],
          answer: 0,
          explanationTr: `"${v0.word}" (${v0.tr}) bu ünitenin temel sözcüğüdür.`,
        },
      ];

  const speakingModel =
    unit.speaking?.modelAnswer ||
    unit.speaking?.speakTargetEn ||
    v0.example ||
    `Let's talk about ${unit.titleEn}!`;

  const speakingPrompt =
    unit.speaking?.questionEn ||
    unit.speaking?.scenario ||
    `Tell me about ${unit.titleEn}.`;

  const speakingQuiz: CourseQuizItem[] =
    unit.speaking?.options && unit.speaking.options.length >= 2
      ? [
          {
            q: speakingPrompt,
            options: unit.speaking.options.map((o) => o.text),
            answer: Math.max(
              0,
              unit.speaking.options.findIndex((o) => o.correct)
            ),
            explanationTr:
              unit.speaking.options.find((o) => o.correct)?.feedbackTr ||
              `Örnek yanıt: ${speakingModel}`,
          },
        ]
      : [
          {
            q: `Choose the most natural reply to: "${speakingPrompt}"`,
            options: [
              speakingModel,
              'I am seven blue tables.',
              'Yesterday is a banana.',
              'Please close the river.',
            ],
            answer: 0,
            explanationTr: `Doğal ifade: "${speakingModel}"`,
          },
        ];

  const isPrimary = unit.grade <= 4;
  const fillBlank =
    unit.writing?.fillBlankSentence &&
    unit.writing?.missingWord &&
    (!isPrimary || countWords(unit.writing.fillBlankSentence) <= 6)
      ? {
          sentence: unit.writing.fillBlankSentence,
          answer: unit.writing.missingWord,
          hintTr: unit.writing.hintTr || `"${unit.writing.missingWord}" boşluğa gelir.`,
        }
      : makeFallbackFill(safeVocab, unit.titleEn, 'en', isPrimary);

  const shortVocabExample = safeVocab.find(
    (v) => v.example && countWords(v.example) >= 3 && countWords(v.example) <= 5
  )?.example;

  const rawScramble = isPrimary
    ? unit.writing?.sentence && countWords(unit.writing.sentence) >= 3 && countWords(unit.writing.sentence) <= 5
      ? unit.writing.sentence
      : shortVocabExample || makePrimarySimpleSentence(v0.word, 'en')
    : unit.writing?.sentence ||
      (v0.example && v0.example.split(' ').length >= 3 && v0.example.split(' ').length <= 8
        ? v0.example
        : `I like learning about ${unit.titleEn.split(' ')[0].toLowerCase()}`);

  const checkpointExtras: CourseQuizItem[] = [
    ...grammarQuiz,
    {
      q: `Which expression matches "${v1.tr}"?`,
      options: [v1.word, 'tomorrow', 'window', 'quietly'].filter(
        (val, idx, arr) => arr.indexOf(val) === idx
      ),
      answer: 0,
      explanationTr: `"${v1.word}" → "${v1.tr}".`,
    },
  ];

  return {
    id: unit.unitKey,
    lang: 'en',
    level,
    unitNumber: unit.unitNumber,
    domain: guessDomain(unit.grade),
    titleTarget: unit.titleEn,
    titleTr: unit.titleTr,
    focusTr: unit.summaryTr || unit.subTheme || `${unit.grade}. Sınıf ${unit.titleTr}`,
    estimatedMinutes: unit.estimatedMinutes || 18,
    vocab: safeVocab,
    grammar: {
      titleTr: unit.grammarTitleTr || unit.grammarTitle || `${unit.titleTr} Dil Bilgisi`,
      formula: unit.grammarFormula || unit.grammarFormulas?.[0] || unit.titleEn,
      explanationTr:
        unit.grammarNoteTr || unit.grammarSummary || `${unit.titleTr} konusu için temel yapılar.`,
      examples: (unit.grammarExamples || []).slice(0, 4).map((ex) => ({
        target: ex,
        tr: unit.titleTr,
      })),
      quiz: grammarQuiz,
    },
    reading: {
      title: unit.readingTitle || unit.titleEn,
      passage: unit.readingText || safeVocab.map((v) => v.example).slice(0, 3).join(' '),
      trSummary: unit.summaryTr || unit.titleTr,
      questions: readingQuestions,
    },
    listening: {
      title: unit.listeningTitle || `${unit.titleEn} Dialogue`,
      script: listeningScript || safeVocab.map((v) => v.example).slice(0, 3).join(' '),
      questions: listeningQuestions,
    },
    speaking: {
      contextTr: unit.speaking?.contextTr || unit.titleTr,
      promptTarget: speakingPrompt,
      sampleReply: speakingModel,
      tipsTr: unit.speaking?.targetPhrases?.length
        ? `Kullanabileceğin kalıplar: ${unit.speaking.targetPhrases.slice(0, 3).join(', ')}`
        : `Sesli olarak "${speakingModel}" cümlesini tekrar et.`,
      quiz: speakingQuiz,
    },
    writing: {
      promptTr: unit.writing?.promptTr || unit.writing?.prompt || `${unit.titleTr} hakkında kısa bir cümle yaz.`,
      modelText: unit.writing?.modelAnswer || speakingModel,
      fillBlank,
      scrambleSentence: rawScramble,
    },
    checkpointExtras,
  };
}

function convertGermanUnit(unit: GermanSchoolUnit): CefrTreeUnit {
  const level = mapToCefrLevel(undefined, unit.grade);
  const vocab: CourseVocabItem[] = unit.vocab.map((v) => ({
    word: v.de,
    tr: v.tr,
    example: v.exampleDe,
  }));

  const safeVocab =
    vocab.length > 0
      ? vocab
      : [{ word: 'Hallo!', tr: 'Merhaba!', example: 'Hallo! Ich lerne Deutsch.' }];

  const v0 = safeVocab[0];
  const v1 = safeVocab[1] ?? v0;

  const grammarQuiz: CourseQuizItem[] = unit.quiz.map((q) => ({
    q: q.q,
    options: q.options,
    answer: q.answer,
    explanationTr: q.explanationTr,
  }));

  const dialogueText = unit.dialogue.map((d) => `${d.speaker}: ${d.textDe}`).join(' ');
  const firstPrompt = unit.dialogue[0]?.textDe || `Hallo! ${unit.titleDe}`;
  const firstReply = unit.dialogue[1]?.textDe || unit.vocab[0]?.exampleDe || 'Gut, danke!';

  const isPrimary = unit.grade <= 4;
  const fillBlank = makeFallbackFill(safeVocab, unit.titleDe, 'de', isPrimary);

  const shortDeExample = safeVocab.find(
    (v) => v.example && countWords(v.example) >= 3 && countWords(v.example) <= 5
  )?.example;

  const rawScramble = isPrimary
    ? shortDeExample || makePrimarySimpleSentence(v0.word, 'de')
    : v0.example && v0.example.split(' ').length >= 3 && v0.example.split(' ').length <= 8
    ? v0.example
    : 'Ich lerne heute sehr gerne Deutsch';

  const checkpointExtras: CourseQuizItem[] = [
    ...grammarQuiz,
    {
      q: `"${v1.tr}" ifadesinin Almancası hangisidir?`,
      options: [v1.word, 'morgen', 'immer', 'danke'].filter(
        (val, idx, arr) => arr.indexOf(val) === idx
      ),
      answer: 0,
      explanationTr: `"${v1.word}" → "${v1.tr}".`,
    },
  ];

  return {
    id: unit.id,
    lang: 'de',
    level,
    unitNumber: unit.unitNumber,
    domain: guessDomain(unit.grade),
    titleTarget: unit.titleDe,
    titleTr: unit.titleDe,
    focusTr: unit.focusTr,
    estimatedMinutes: 16,
    vocab: safeVocab,
    grammar: {
      titleTr: `${unit.titleDe} — Dil Bilgisi`,
      formula: unit.titleDe,
      explanationTr: unit.grammarNoteTr,
      examples: safeVocab.slice(0, 4).map((v) => ({
        target: v.example,
        tr: `${v.word}: ${v.tr}`,
      })),
      quiz: grammarQuiz,
    },
    reading: {
      title: unit.titleDe,
      passage: dialogueText || safeVocab.map((v) => v.example).slice(0, 3).join(' '),
      trSummary: unit.focusTr,
      questions: [
        {
          q: `"${unit.titleDe}" metninin ana konusu nedir?`,
          options: [unit.focusTr, 'Uzay araştırmaları', 'Derin deniz canlıları', 'Eski tarih'],
          answer: 0,
          explanationTr: `Konu: ${unit.focusTr}`,
        },
      ],
    },
    listening: {
      title: `${unit.titleDe} — Diyalog`,
      script: dialogueText,
      questions: grammarQuiz.slice(0, 1),
    },
    speaking: {
      contextTr: unit.focusTr,
      promptTarget: firstPrompt,
      sampleReply: firstReply,
      tipsTr: `Diyaloğu sesli okuyarak "${firstReply}" yanıtını tekrar et.`,
      quiz: [
        {
          q: `"${firstPrompt}" ifadesine en doğal yanıt hangisidir?`,
          options: [
            firstReply,
            'Bitte sieben blaue Tische.',
            'Gestern ist ein roter Apfel.',
            'Ich habe zwanzig Fenster.',
          ],
          answer: 0,
          explanationTr: `Doğal yanıt: "${firstReply}"`,
        },
      ],
    },
    writing: {
      promptTr: `${unit.focusTr} üzerine 1–2 Almanca cümle kur.`,
      modelText: v0.example,
      fillBlank,
      scrambleSentence: rawScramble,
    },
    checkpointExtras,
  };
}

function buildSchoolGroupFromTreeUnit(
  unit: CefrTreeUnit,
  lang: CourseLanguage,
  grade: GradeLevel,
  idx: number
): CefrGroup {
  const isEn = lang === 'en';
  const groupNumber = unit.unitNumber || idx + 1;
  const groupId = `school-duol-${lang}-g${grade}-u${groupNumber}`;
  const color = COLOR_ORDER[idx % COLOR_ORDER.length];

  const { themes, allCircles } = buildTenByTenThemes({
    groupId,
    lang,
    level: unit.level,
    grade,
    primaryUnit: unit,
  });

  return {
    id: groupId,
    lang,
    level: unit.level,
    groupNumber,
    titleTr: unit.titleTarget,
    subtitleTr: isEn
      ? `Grade ${grade} · ${unit.level} · 10 Themes · 100 PART`
      : `${grade}. Klasse · ${unit.level} · 10 Themen · 100 PART`,
    color,
    domainLabels: [isEn ? `Grade ${grade}` : `${grade}. Klasse`, unit.level],
    units: [unit],
    themes,
    allCircles,
  };
}

export function getSchoolDuolingoGroups(
  stage: SchoolStageId,
  lang: CourseLanguage,
  grade: GradeLevel
): CefrGroup[] {
  if (lang === 'en') {
    const rawUnits = getUnitsByGrade(grade);
    return rawUnits.map((u, idx) =>
      buildSchoolGroupFromTreeUnit(convertEnglishUnit(u), 'en', grade, idx)
    );
  }
  const deUnits = GERMAN_SCHOOL_UNITS.filter(
    (u) => u.stage === stage && u.grade === grade
  ).sort((a, b) => a.unitNumber - b.unitNumber);
  return deUnits.map((u, idx) =>
    buildSchoolGroupFromTreeUnit(convertGermanUnit(u), 'de', grade, idx)
  );
}
