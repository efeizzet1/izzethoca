import type {
  GradeLevel,
  SchoolStage,
  TrackLang,
  WorksheetItem,
  WorksheetQuestion,
} from '../types';
import type { CefrLevelId } from './cefrCourses';
import { GERMAN_SCHOOL_UNITS, type GermanSchoolUnit } from './germanSchoolData';
import { getCefrTreeUnits, type CefrTreeUnit } from './cefrTrees';
import { BUILTIN_WORKSHEETS } from './worksheets';

const CEFR_LEVELS: CefrLevelId[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function deterministicSort<T>(items: T[], getKey: (item: T) => string): T[] {
  return [...items].sort((a, b) => getKey(a).localeCompare(getKey(b)));
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function blankWordInSentence(sentence: string, target: string): string | null {
  const cleanTarget = target
    .replace(/^(der|die|das|ein|eine|am)\s+/i, '')
    .replace(/[!?.,;:]+$/g, '')
    .trim();
  if (!cleanTarget || cleanTarget.length < 2) return null;
  const regex = new RegExp(`\\b${escapeRegExp(cleanTarget)}\\b`, 'i');
  if (!regex.test(sentence)) return null;
  return sentence.replace(regex, '______');
}

function getCleanGermanAnswer(de: string): string {
  return de
    .replace(/^(der|die|das|am)\s+/i, '')
    .replace(/[!?.,;:]+$/g, '')
    .trim();
}

function buildGermanSchoolWorksheets(unit: GermanSchoolUnit): WorksheetItem[] {
  const otherUnits = GERMAN_SCHOOL_UNITS.filter((u) => u.id !== unit.id);
  const distractorTr = otherUnits
    .flatMap((u) => u.vocab.map((v) => v.tr))
    .filter((tr) => !unit.vocab.some((v) => v.tr === tr));
  const distractorDe = otherUnits
    .flatMap((u) => u.vocab.map((v) => v.de))
    .filter((de) => !unit.vocab.some((v) => v.de === de));

  const v = unit.vocab;
  const v0 = v[0];
  const v1 = v[1] ?? v0;
  const v2 = v[2] ?? v0;
  const v3 = v[3] ?? v1;
  const v4 = v[4] ?? v2;
  const v5 = v[5] ?? v3;

  const q1Opts = Array.from(
    new Set([v0.tr, distractorTr[0] ?? v1.tr, distractorTr[1] ?? v2.tr, distractorTr[2] ?? v3.tr])
  ).slice(0, 4);
  while (q1Opts.length < 4) q1Opts.push(v4.tr);

  const q2Opts = Array.from(
    new Set([v2.de, v0.de, v1.de, distractorDe[0] ?? v3.de])
  ).slice(0, 4);
  while (q2Opts.length < 4) q2Opts.push(v4.de);

  // Build fill-in-the-blank from unit vocab example
  let fillPrompt = `"${v3.tr}" anlamındaki Almanca kelimeyi yazınız: (Örnek: ${v3.exampleDe})`;
  let fillAnswer = getCleanGermanAnswer(v3.de);
  for (const candidate of [v3, v4, v5, v0, v1, v2]) {
    const blanked = blankWordInSentence(candidate.exampleDe, candidate.de);
    if (blanked) {
      fillPrompt = `${blanked}  (İpucu: ${candidate.tr})`;
      fillAnswer = getCleanGermanAnswer(candidate.de);
      break;
    }
  }

  const vocabQuestions: WorksheetQuestion[] = [
    {
      id: `${unit.id}_vw_q1`,
      type: 'mcq',
      instructionTr: 'Aşağıdaki Almanca ifadenin Türkçe karşılığını seçiniz.',
      prompt: `"${v0.de}" — (${v0.exampleDe})`,
      options: deterministicSort(q1Opts, (s) => s),
      answer: v0.tr,
      explanationTr: `"${v0.de}" ifadesi Türkçede "${v0.tr}" anlamına gelir.`,
    },
    {
      id: `${unit.id}_vw_q2`,
      type: 'mcq',
      instructionTr: 'Türkçe anlama uygun Almanca ifadeyi işaretleyiniz.',
      prompt: `"${v2.tr}" anlamına gelen ifade hangisidir?`,
      options: deterministicSort(q2Opts, (s) => s),
      answer: v2.de,
      explanationTr: `"${v2.tr}" karşılığı "${v2.de}" şeklindedir.`,
    },
    {
      id: `${unit.id}_vw_q3`,
      type: 'fill',
      instructionTr: 'Boşluğa uygun Almanca kelimeyi (artikelsiz) yazınız.',
      prompt: fillPrompt,
      answer: fillAnswer,
      explanationTr: `Doğru kelime: "${fillAnswer}".`,
    },
    {
      id: `${unit.id}_vw_q4`,
      type: 'match',
      instructionTr: 'Almanca kelimeleri doğru Türkçe anlamlarıyla eşleştiriniz.',
      prompt: `${unit.titleDe} ünitesi temel kelimeleri:`,
      pairs: [
        { left: v0.de, right: v0.tr },
        { left: v1.de, right: v1.tr },
        { left: v3.de, right: v3.tr },
        { left: v4.de, right: v4.tr },
      ],
      answer: `${v0.de} → ${v0.tr}, ${v1.de} → ${v1.tr}, ${v3.de} → ${v3.tr}, ${v4.de} → ${v4.tr}`,
      explanationTr: `Doğru eşleştirme: ${v0.de} (${v0.tr}), ${v1.de} (${v1.tr}), ${v3.de} (${v3.tr}), ${v4.de} (${v4.tr}).`,
    },
  ];

  // Add unit's authentic quiz item to worksheet 1 if available
  const firstQuiz = unit.quiz[0];
  if (firstQuiz) {
    vocabQuestions.push({
      id: `${unit.id}_vw_q5`,
      type: 'mcq',
      instructionTr: 'Aşağıdaki ünite sorusunu cevaplayınız.',
      prompt: firstQuiz.q,
      options: firstQuiz.options,
      answer: firstQuiz.options[firstQuiz.answer] ?? firstQuiz.options[0],
      explanationTr: firstQuiz.explanationTr,
    });
  }

  // Worksheet 2: Dil Bilgisi & İletişim (Grammar, dialogue & remaining vocab)
  const q2MatchPairs = [
    { left: v2.de, right: v2.tr },
    { left: v3.de, right: v3.tr },
    { left: v4.de, right: v4.tr },
    { left: v5.de, right: v5.tr },
  ];

  const q5Opts = Array.from(
    new Set([v5.tr, distractorTr[3] ?? v0.tr, distractorTr[4] ?? v1.tr, distractorTr[5] ?? v2.tr])
  ).slice(0, 4);
  while (q5Opts.length < 4) q5Opts.push(v3.tr);

  let fillPrompt2 = `${v5.exampleDe.replace(getCleanGermanAnswer(v5.de), '______')}  (İpucu: ${v5.tr})`;
  let fillAnswer2 = getCleanGermanAnswer(v5.de);
  const blank2 = blankWordInSentence(v5.exampleDe, v5.de);
  if (blank2) {
    fillPrompt2 = `${blank2}  (İpucu: ${v5.tr})`;
  } else {
    fillPrompt2 = `"${v5.tr}" kelimesinin Almanca karşılığını (artikelsiz) yazınız.`;
  }

  const dialoguePreview = unit.dialogue
    .map((turn) => `${turn.speaker}: "${turn.textDe}"`)
    .join('  /  ');

  const grammarQuestions: WorksheetQuestion[] = [];

  // Put all unit quiz items into the grammar sheet
  unit.quiz.forEach((qz, idx) => {
    grammarQuestions.push({
      id: `${unit.id}_gw_qz${idx}`,
      type: 'mcq',
      instructionTr: idx === 0 ? 'Dil bilgisi sorusunu yanıtlayınız.' : 'Aşağıdaki cümleyi/soruyu tamamlayınız.',
      prompt: qz.q,
      options: qz.options,
      answer: qz.options[qz.answer] ?? qz.options[0],
      explanationTr: qz.explanationTr,
    });
  });

  grammarQuestions.push(
    {
      id: `${unit.id}_gw_vocab`,
      type: 'mcq',
      instructionTr: 'Diyalog ve okuma bağlamına göre doğru anlamı seçiniz.',
      prompt: `"${v5.de}" ne anlama gelir? (Diyalog: ${dialoguePreview})`,
      options: deterministicSort(q5Opts, (s) => s),
      answer: v5.tr,
      explanationTr: `"${v5.de}" ifadesi "${v5.tr}" anlamına gelir. Not: ${unit.grammarNoteTr}`,
    },
    {
      id: `${unit.id}_gw_fill`,
      type: 'fill',
      instructionTr: 'Cümledeki boşluğu doğru Almanca kelime ile tamamlayınız.',
      prompt: fillPrompt2,
      answer: fillAnswer2,
      explanationTr: `Boşluğa "${fillAnswer2}" gelmelidir. (${unit.grammarNoteTr})`,
    },
    {
      id: `${unit.id}_gw_match`,
      type: 'match',
      instructionTr: 'Kelime ve anlamlarını doğru biçimde eşleştiriniz.',
      prompt: `${unit.focusTr} — Kelime Tekrarı:`,
      pairs: q2MatchPairs,
      answer: q2MatchPairs.map((p) => `${p.left} → ${p.right}`).join(', '),
      explanationTr: q2MatchPairs.map((p) => `${p.left} (${p.right})`).join(', '),
    }
  );

  const stageLabel =
    unit.stage === 'primary' ? 'Temel' : unit.stage === 'middle' ? 'Orta' : 'İleri';

  return [
    {
      id: `ws_de_${unit.id}_vocab`,
      grade: unit.grade as GradeLevel,
      lang: 'de',
      group: unit.stage,
      themeNumber: unit.unitNumber,
      themeLabel: `Ünite ${unit.unitNumber}: ${unit.titleDe}`,
      title: `${unit.titleDe} — Kelime & Okuma`,
      summary: `${unit.focusTr}. Çoktan seçmeli, boşluk doldurma ve eşleştirme soruları.`,
      skillFocus: 'Kelime & Okuma',
      difficulty: stageLabel,
      estimatedMinutes: unit.grade <= 4 ? 10 : unit.grade <= 8 ? 15 : 18,
      updatedDateLabel: 'Güncel',
      questions: vocabQuestions,
    },
    {
      id: `ws_de_${unit.id}_grammar`,
      grade: unit.grade as GradeLevel,
      lang: 'de',
      group: unit.stage,
      themeNumber: unit.unitNumber,
      themeLabel: `Ünite ${unit.unitNumber}: ${unit.titleDe}`,
      title: `${unit.titleDe} — Dil Bilgisi & İletişim`,
      summary: `${unit.grammarNoteTr}`,
      skillFocus: 'Dil Bilgisi & İletişim',
      difficulty: unit.grade <= 4 ? 'Temel' : unit.grade <= 8 ? 'Orta' : 'İleri',
      estimatedMinutes: unit.grade <= 4 ? 12 : unit.grade <= 8 ? 16 : 20,
      updatedDateLabel: 'Güncel',
      questions: grammarQuestions,
    },
  ];
}

export const GERMAN_SCHOOL_WORKSHEETS: WorksheetItem[] = GERMAN_SCHOOL_UNITS.flatMap(
  buildGermanSchoolWorksheets
);

function buildCefrWorksheet(unit: CefrTreeUnit): WorksheetItem {
  const isDe = unit.lang === 'de';
  const v = unit.vocab;
  const v0 = v[0];
  const v1 = v[1] ?? v0;
  const v2 = v[2] ?? v0;
  const v3 = v[3] ?? v1;
  const v4 = v[4] ?? v2;

  const trPool = v.map((item) => item.tr);
  const wordPool = v.map((item) => item.word);

  const q1Opts = Array.from(
    new Set([v0.tr, ...trPool.filter((t) => t !== v0.tr).slice(0, 3)])
  ).slice(0, 4);

  const q2Opts = Array.from(
    new Set([v2.word, ...wordPool.filter((w) => w !== v2.word).slice(0, 3)])
  ).slice(0, 4);

  const spQuiz = unit.speaking.quiz[0];
  const questions: WorksheetQuestion[] = [
    {
      id: `${unit.id}_ws_q1`,
      type: 'mcq',
      instructionTr: isDe
        ? 'Aşağıdaki Almanca kelimenin Türkçe karşılığını seçiniz.'
        : 'Aşağıdaki İngilizce kelimenin Türkçe karşılığını seçiniz.',
      prompt: `"${v0.word}" — (${v0.example})`,
      options: deterministicSort(q1Opts, (s) => s),
      answer: v0.tr,
      explanationTr: `"${v0.word}" kelimesi Türkçede "${v0.tr}" anlamına gelir.`,
    },
    {
      id: `${unit.id}_ws_q2`,
      type: 'mcq',
      instructionTr: isDe
        ? 'Türkçe anlama karşılık gelen Almanca ifadeyi seçiniz.'
        : 'Türkçe anlama karşılık gelen İngilizce ifadeyi seçiniz.',
      prompt: `"${v2.tr}" anlamına gelen ifade hangisidir?`,
      options: deterministicSort(q2Opts, (s) => s),
      answer: v2.word,
      explanationTr: `"${v2.tr}" ifadesinin karşılığı "${v2.word}" şeklindedir.`,
    },
    {
      id: `${unit.id}_ws_q3`,
      type: 'fill',
      instructionTr: 'Cümledeki boşluğu doğru kelime ile doldurunuz.',
      prompt: `${unit.writing.fillBlank.sentence}  (İpucu: ${unit.writing.fillBlank.hintTr})`,
      answer: unit.writing.fillBlank.answer,
      explanationTr: `Boşluğa "${unit.writing.fillBlank.answer}" gelmelidir. (${unit.grammar.titleTr})`,
    },
    {
      id: `${unit.id}_ws_q4`,
      type: 'match',
      instructionTr: isDe
        ? 'Almanca kelimeleri doğru Türkçe anlamlarıyla eşleştiriniz.'
        : 'İngilizce kelimeleri doğru Türkçe anlamlarıyla eşleştiriniz.',
      prompt: `${unit.titleTarget} (${unit.titleTr}) temel kelimeleri:`,
      pairs: [
        { left: v0.word, right: v0.tr },
        { left: v1.word, right: v1.tr },
        { left: v3.word, right: v3.tr },
        { left: v4.word, right: v4.tr },
      ],
      answer: `${v0.word} → ${v0.tr}, ${v1.word} → ${v1.tr}, ${v3.word} → ${v3.tr}, ${v4.word} → ${v4.tr}`,
      explanationTr: `${v0.word} (${v0.tr}), ${v1.word} (${v1.tr}), ${v3.word} (${v3.tr}), ${v4.word} (${v4.tr}).`,
    },
  ];

  if (spQuiz) {
    questions.push({
      id: `${unit.id}_ws_q5`,
      type: 'mcq',
      instructionTr: 'Konuşma ve iletişim durumuna en uygun cevabı seçiniz.',
      prompt: spQuiz.q,
      options: spQuiz.options,
      answer: spQuiz.options[spQuiz.answer] ?? spQuiz.options[0],
      explanationTr: spQuiz.explanationTr,
    });
  }

  const difficulty =
    unit.level === 'A1' || unit.level === 'A2'
      ? 'Temel'
      : unit.level === 'B1' || unit.level === 'B2'
      ? 'Orta'
      : 'İleri';

  return {
    id: `ws_cefr_${unit.id}`,
    lang: unit.lang,
    group: 'cefr',
    cefrLevel: unit.level,
    themeNumber: unit.unitNumber,
    themeLabel: `${unit.level} · Ünite ${unit.unitNumber}`,
    title: `${unit.titleTarget} — ${unit.titleTr}`,
    summary: `${unit.focusTr} Dil bilgisi: ${unit.grammar.titleTr}.`,
    skillFocus: unit.unitNumber % 2 === 1 ? 'Kelime & Okuma' : 'Dil Bilgisi & Yazma',
    difficulty,
    estimatedMinutes: unit.estimatedMinutes || 15,
    updatedDateLabel: 'Güncel',
    questions,
  };
}

export const CEFR_ENGLISH_WORKSHEETS: WorksheetItem[] = CEFR_LEVELS.flatMap((level) =>
  getCefrTreeUnits('en', level).map(buildCefrWorksheet)
);

export const CEFR_GERMAN_WORKSHEETS: WorksheetItem[] = CEFR_LEVELS.flatMap((level) =>
  getCefrTreeUnits('de', level).map(buildCefrWorksheet)
);

export const ALL_WORKSHEETS: WorksheetItem[] = [
  ...BUILTIN_WORKSHEETS,
  ...GERMAN_SCHOOL_WORKSHEETS,
  ...CEFR_ENGLISH_WORKSHEETS,
  ...CEFR_GERMAN_WORKSHEETS,
];

export function getFilteredWorksheets(params: {
  lang: TrackLang;
  group: SchoolStage;
  grade?: GradeLevel | 'all';
  cefrLevel?: CefrLevelId | 'all';
}): WorksheetItem[] {
  const { lang, group, grade = 'all', cefrLevel = 'all' } = params;
  return ALL_WORKSHEETS.filter((ws) => {
    const wsLang = ws.lang ?? 'en';
    const wsGroup =
      ws.group ??
      (ws.grade ? (ws.grade <= 4 ? 'primary' : ws.grade <= 8 ? 'middle' : 'high') : 'cefr');
    if (wsLang !== lang || wsGroup !== group) return false;
    if (group === 'cefr') {
      return cefrLevel === 'all' || ws.cefrLevel === cefrLevel;
    }
    return grade === 'all' || ws.grade === grade;
  });
}

export { CEFR_LEVELS };
