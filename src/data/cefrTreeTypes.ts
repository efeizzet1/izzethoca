import type {
  CefrLevelId,
  CourseGrammarSection,
  CourseLanguage,
  CourseListeningSection,
  CourseQuizItem,
  CourseReadingSection,
  CourseSpeakingSection,
  CourseVocabItem,
  CourseWritingSection,
} from './cefrCourses';

export type LifeDomainId =
  | 'daily'
  | 'travel'
  | 'health'
  | 'work'
  | 'finance'
  | 'science'
  | 'culture'
  | 'academy';

export interface LifeDomainMeta {
  id: LifeDomainId;
  labelTr: string;
  accentClass: string;
  badgeClass: string;
}

export const LIFE_DOMAINS: LifeDomainMeta[] = [
  {
    id: 'daily',
    labelTr: 'Günlük Yaşam',
    accentClass: 'text-emerald-700',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  {
    id: 'travel',
    labelTr: 'Seyahat & Şehir',
    accentClass: 'text-sky-700',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  {
    id: 'health',
    labelTr: 'Sağlık & Yaşam',
    accentClass: 'text-rose-700',
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
  },
  {
    id: 'work',
    labelTr: 'İş & Kariyer',
    accentClass: 'text-indigo-700',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  {
    id: 'finance',
    labelTr: 'Finans & Hukuk',
    accentClass: 'text-amber-700',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  {
    id: 'science',
    labelTr: 'Bilim & Teknoloji',
    accentClass: 'text-cyan-700',
    badgeClass: 'bg-cyan-50 text-cyan-800 border-cyan-200',
  },
  {
    id: 'culture',
    labelTr: 'Kültür & İletişim',
    accentClass: 'text-violet-700',
    badgeClass: 'bg-violet-50 text-violet-800 border-violet-200',
  },
  {
    id: 'academy',
    labelTr: 'Akademi & İfade',
    accentClass: 'text-slate-700',
    badgeClass: 'bg-slate-100 text-slate-800 border-slate-200',
  },
];

export const LIFE_DOMAIN_MAP: Record<LifeDomainId, LifeDomainMeta> =
  LIFE_DOMAINS.reduce((acc, item) => {
    acc[item.id] = item;
    return acc;
  }, {} as Record<LifeDomainId, LifeDomainMeta>);

export interface CefrTreeUnitSeed {
  slug: string;
  level: CefrLevelId;
  unitNumber: number;
  domain: LifeDomainId;
  titleTarget: string;
  titleTr: string;
  focusTr: string;
  estimatedMinutes: number;
  grammarTitleTr: string;
  formula: string;
  explanationTr: string;
  vocab: [string, string, string][]; // [word, tr, example]
  readingTitle: string;
  readingPassage: string;
  readingSummaryTr: string;
  listeningTitle: string;
  listeningScript: string;
  speakingPrompt: string;
  speakingSample: string;
  speakingTipTr: string;
  writingPromptTr: string;
  fillSentence: string;
  fillAnswer: string;
  fillHintTr: string;
  scrambleSentence: string;
  modelText: string;
}

export interface CefrTreeUnit {
  id: string;
  lang: CourseLanguage;
  level: CefrLevelId;
  unitNumber: number;
  domain: LifeDomainId;
  titleTarget: string;
  titleTr: string;
  focusTr: string;
  estimatedMinutes: number;
  vocab: CourseVocabItem[];
  grammar: CourseGrammarSection;
  reading: CourseReadingSection;
  listening: CourseListeningSection;
  speaking: CourseSpeakingSection;
  writing: CourseWritingSection;
  checkpointExtras: CourseQuizItem[];
}

function pickDistractors(pool: string[], correct: string, count = 3): string[] {
  const unique = Array.from(new Set(pool.filter((p) => p && p !== correct)));
  return unique.slice(0, count);
}

function makeChoiceQuiz(
  q: string,
  correct: string,
  distractors: string[],
  explanationTr: string,
  seed: number
): CourseQuizItem {
  const cleanD = distractors.slice(0, 3);
  const options = [...cleanD, correct];
  // deterministic rotation based on seed
  const shift = seed % options.length;
  const rotated = [...options.slice(shift), ...options.slice(0, shift)];
  return {
    q,
    options: rotated,
    answer: rotated.indexOf(correct),
    explanationTr,
  };
}

export function hydrateCefrTreeUnit(
  lang: CourseLanguage,
  seed: CefrTreeUnitSeed
): CefrTreeUnit {
  const vocab: CourseVocabItem[] = seed.vocab.map(([word, tr, example]) => ({
    word,
    tr,
    example,
  }));

  const trPool = vocab.map((v) => v.tr);
  const wordPool = vocab.map((v) => v.word);
  const v0 = vocab[0] ?? { word: 'example', tr: 'örnek', example: '' };
  const v1 = vocab[1] ?? v0;
  const v2 = vocab[2] ?? v0;
  const v3 = vocab[3] ?? v1;
  const v4 = vocab[4] ?? v2;
  const v5 = vocab[5] ?? v3;

  const isEn = lang === 'en';
  const grammarQuiz: CourseQuizItem[] = [
    makeChoiceQuiz(
      isEn
        ? `Which expression correctly matches "${v0.tr}" in "${seed.titleTarget}"?`
        : `"${seed.titleTarget}" ünitesinde "${v0.tr}" anlamını hangi ifade karşılar?`,
      v0.word,
      pickDistractors(wordPool, v0.word),
      `"${v0.word}" kelimesi Türkçede "${v0.tr}" anlamına gelir. Örnek: ${v0.example}`,
      seed.unitNumber + 1
    ),
    makeChoiceQuiz(
      isEn
        ? `Complete the key grammar blank: ${seed.fillSentence}`
        : `Temel dil bilgisi boşluğunu doldur: ${seed.fillSentence}`,
      seed.fillAnswer,
      isEn
        ? ['always', 'nothing', 'yesterday'].filter((x) => x !== seed.fillAnswer.toLowerCase())
        : ['nicht', 'gestern', 'keine'].filter((x) => x !== seed.fillAnswer.toLowerCase()),
      `${seed.fillHintTr} Doğru yanıt: "${seed.fillAnswer}".`,
      seed.unitNumber + 2
    ),
    makeChoiceQuiz(
      isEn
        ? `What is the Turkish meaning of "${v1.word}"?`
        : `"${v1.word}" ifadesinin Türkçe karşılığı nedir?`,
      v1.tr,
      pickDistractors(trPool, v1.tr),
      `"${v1.word}" → "${v1.tr}". Örnek: ${v1.example}`,
      seed.unitNumber + 3
    ),
  ];

  const readingQuestions: CourseQuizItem[] = [
    makeChoiceQuiz(
      isEn
        ? `What is the main topic of "${seed.readingTitle}"?`
        : `"${seed.readingTitle}" metninin ana konusu nedir?`,
      seed.titleTr,
      isEn
        ? ['Space exploration history', 'Deep sea biology', 'Ancient pottery trade']
        : ['Uzay araştırmaları tarihi', 'Derin deniz biyolojisi', 'Antik çömlek ticareti'],
      `Metin özeti: ${seed.readingSummaryTr}`,
      seed.unitNumber + 4
    ),
    makeChoiceQuiz(
      isEn
        ? `Which word belongs directly to this unit's reading theme?`
        : `Aşağıdaki sözcüklerden hangisi bu okuma parçasının temasıyla doğrudan ilgilidir?`,
      v2.word,
      isEn
        ? ['volcano', 'telescope', 'submarine']
        : ['Vulkan', 'Teleskop', 'U-Boot'],
      `"${v2.word}" (${v2.tr}) bu ünitenin temel sözcüklerinden biridir.`,
      seed.unitNumber + 5
    ),
  ];

  const listeningQuestions: CourseQuizItem[] = [
    makeChoiceQuiz(
      isEn
        ? `In "${seed.listeningTitle}", what does "${v3.word}" mean?`
        : `"${seed.listeningTitle}" dinleme parçasındaki "${v3.word}" ne anlama gelir?`,
      v3.tr,
      pickDistractors(trPool, v3.tr),
      `"${v3.word}" → "${v3.tr}".`,
      seed.unitNumber + 6
    ),
    makeChoiceQuiz(
      isEn
        ? `Which skill/situation is practiced in this listening dialogue?`
        : `Bu dinleme diyaloğunda hangi gerçek yaşam durumu çalışılmaktadır?`,
      seed.focusTr,
      isEn
        ? ['Sadece tarih ezberleme', 'Sessiz harf kodlama', 'Matematiksel denklem çözme']
        : ['Sadece tarih ezberleme', 'Sessiz harf kodlama', 'Matematiksel denklem çözme'],
      `Bu ünitenin odak noktası: ${seed.focusTr}`,
      seed.unitNumber + 7
    ),
  ];

  const speakingQuiz: CourseQuizItem[] = [
    makeChoiceQuiz(
      isEn
        ? `Choose the most natural reply to: "${seed.speakingPrompt}"`
        : `"${seed.speakingPrompt}" ifadesine en doğal yanıt hangisidir?`,
      seed.speakingSample,
      isEn
        ? [
            'I do not know what day it is yesterday.',
            'Please close every window in the street.',
            'There are seventeen blue chairs on the roof.',
          ]
        : [
            'Gestern ist vielleicht ein blauer Stuhl im Garten.',
            'Bitte schließen Sie alle Fenster auf der Straße.',
            'Ich habe siebzehn grüne Hefte im Bahnhof.',
          ],
      `İpucu: ${seed.speakingTipTr}`,
      seed.unitNumber + 8
    ),
    makeChoiceQuiz(
      isEn
        ? `Which vocabulary item helps you explain "${v4.tr}" while speaking?`
        : `Konuşurken "${v4.tr}" kavramını anlatmak için hangi sözcüğü kullanırsın?`,
      v4.word,
      pickDistractors(wordPool, v4.word),
      `"${v4.word}" (${v4.tr}) konuşma bölümünde akıcılık sağlar.`,
      seed.unitNumber + 9
    ),
  ];

  const checkpointExtras: CourseQuizItem[] = [
    makeChoiceQuiz(
      isEn
        ? `[${seed.level}] Select the exact meaning of "${v5.word}".`
        : `[${seed.level}] "${v5.word}" ifadesinin doğru anlamını seç.`,
      v5.tr,
      pickDistractors(trPool, v5.tr),
      `"${v5.word}" → "${v5.tr}". Örnek: ${v5.example}`,
      seed.unitNumber + 10
    ),
    makeChoiceQuiz(
      isEn
        ? `[${seed.level}] Grammar check: ${seed.fillSentence}`
        : `[${seed.level}] Dil bilgisi kontrolü: ${seed.fillSentence}`,
      seed.fillAnswer,
      isEn
        ? ['never', 'wrong', 'broken'].filter((x) => x !== seed.fillAnswer.toLowerCase())
        : ['falsch', 'niemals', 'später'].filter((x) => x !== seed.fillAnswer.toLowerCase()),
      `${seed.fillHintTr}`,
      seed.unitNumber + 11
    ),
    makeChoiceQuiz(
      isEn
        ? `[${seed.level}] Which word translates "${v0.tr}"?`
        : `[${seed.level}] "${v0.tr}" sözcüğünün karşılığı hangisidir?`,
      v0.word,
      pickDistractors(wordPool, v0.word),
      `"${v0.word}" = "${v0.tr}".`,
      seed.unitNumber + 12
    ),
  ];

  return {
    id: `${lang}-${seed.level.toLowerCase()}-${seed.slug}`,
    lang,
    level: seed.level,
    unitNumber: seed.unitNumber,
    domain: seed.domain,
    titleTarget: seed.titleTarget,
    titleTr: seed.titleTr,
    focusTr: seed.focusTr,
    estimatedMinutes: seed.estimatedMinutes,
    vocab,
    grammar: {
      titleTr: seed.grammarTitleTr,
      formula: seed.formula,
      explanationTr: seed.explanationTr,
      examples: vocab.slice(0, 4).map((v) => ({
        target: v.example,
        tr: `${v.word}: ${v.tr}`,
      })),
      quiz: grammarQuiz,
    },
    reading: {
      title: seed.readingTitle,
      passage: seed.readingPassage,
      trSummary: seed.readingSummaryTr,
      questions: readingQuestions,
    },
    listening: {
      title: seed.listeningTitle,
      script: seed.listeningScript,
      questions: listeningQuestions,
    },
    speaking: {
      contextTr: seed.focusTr,
      promptTarget: seed.speakingPrompt,
      sampleReply: seed.speakingSample,
      tipsTr: seed.speakingTipTr,
      quiz: speakingQuiz,
    },
    writing: {
      promptTr: seed.writingPromptTr,
      modelText: seed.modelText,
      fillBlank: {
        sentence: seed.fillSentence,
        answer: seed.fillAnswer,
        hintTr: seed.fillHintTr,
      },
      scrambleSentence: seed.scrambleSentence,
    },
    checkpointExtras,
  };
}
