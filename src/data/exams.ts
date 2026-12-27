import type { ExamQuestion, ExamScenario, GradeLevel } from '../types';
import { ALL_GRADES, GRADE_META, getUnitsByGrade } from './curriculum';

function getOutcomePrefix(grade: GradeLevel): string {
  return GRADE_META[grade].programType === 'TYMM' ? `ENG.${grade}` : `E${grade}`;
}

function buildScenarioQuestions(grade: GradeLevel, scenario: 1 | 2 | 3): ExamQuestion[] {
  const units = getUnitsByGrade(grade);
  const startIdx = scenario === 1 ? 0 : scenario === 2 ? 1 : 2;
  const uA = units[startIdx % units.length];
  const uB = units[(startIdx + 1) % units.length];
  const uC = units[(startIdx + 2) % units.length];

  const readingText = [
    uA.dialogue.map((d) => `${d.name}: "${d.en}"`).join(' '),
    uB.vocab[0].exampleEn,
  ].join(' ');

  const q1: ExamQuestion = {
    id: `g${grade}_s${scenario}_q1`,
    sectionTitle: 'Dinleme ve Anlama (Listening)',
    points: 20,
    type: 'listening_mcq',
    outcomeCode: `${getOutcomePrefix(grade)}.${uA.themeNumber}.L1`,
    listeningScript: `${uA.dialogue[0].en} ${uA.dialogue[1].en}`,
    prompt: `Dinleme kaydını dinleyiniz. "${uA.vocab[0].word}" veya diyalogdaki ana fikre en uygun ifade hangisidir?`,
    options: [
      uA.dialogue[1].en,
      uB.vocab[2].exampleEn,
      uC.vocab[1].exampleEn,
      `I am looking for a ${uC.vocab[0].word.toLowerCase()}.`,
    ],
    correctAnswer: uA.dialogue[1].en,
    rubricHintTr: 'Ses kaydındaki ikinci konuşmacının doğrudan yanıtını ayırt etmesi beklenir (20 tam puan).',
  };

  const q2: ExamQuestion = {
    id: `g${grade}_s${scenario}_q2`,
    sectionTitle: 'Okuduğunu Anlama (Reading)',
    points: 20,
    type: 'mcq',
    outcomeCode: `${getOutcomePrefix(grade)}.${uB.themeNumber}.R1`,
    readingPassage: readingText,
    prompt: `Yukarıdaki kısa metne göre "${uB.vocab[0].word}" kelimesinin Türkçe anlamı nedir?`,
    options: Array.from(
      new Set([uB.vocab[0].tr, uA.vocab[2].tr, uC.vocab[3].tr, uB.vocab[4].tr])
    ).slice(0, 4).sort(),
    correctAnswer: uB.vocab[0].tr,
    rubricHintTr: 'Bağlamdan hareketle anahtar kelimenin anlamını doğru belirleme (20 tam puan).',
  };

  const q3: ExamQuestion = {
    id: `g${grade}_s${scenario}_q3`,
    sectionTitle: 'Boşluk Doldurma (Language Use)',
    points: 20,
    type: 'fill',
    outcomeCode: `${getOutcomePrefix(grade)}.${uB.themeNumber}.G1`,
    prompt: `Aşağıdaki cümleyi uygun kelime ile tamamlayınız:\n"${uB.writingTask.fillBlankSentence}"  (İpucu: ${uB.writingTask.hintTr})`,
    correctAnswer: uB.writingTask.missingWord,
    rubricHintTr: `Doğru kelime: "${uB.writingTask.missingWord}". Büyük/küçük harf duyarsız tam puan (20 puan).`,
  };

  const q4: ExamQuestion = {
    id: `g${grade}_s${scenario}_q4`,
    sectionTitle: 'İletişimsel Tepki (Dialogue)',
    points: 20,
    type: 'mcq',
    outcomeCode: `${getOutcomePrefix(grade)}.${uC.themeNumber}.S1`,
    prompt: `${uC.speakingPrompt.contextTr}\n"${uC.speakingPrompt.questionEn}"`,
    options: uC.speakingPrompt.options.map((o) => o.text),
    correctAnswer: uC.speakingPrompt.options.find((o) => o.correct)?.text || uC.speakingPrompt.options[0].text,
    rubricHintTr: 'Günlük yaşam durumuna uygun ve nazik tepki seçimi (20 tam puan).',
  };

  const q5: ExamQuestion = {
    id: `g${grade}_s${scenario}_q5`,
    sectionTitle: 'Açık Uçlu Yazma (Writing Task)',
    points: 20,
    type: 'open',
    outcomeCode: `${getOutcomePrefix(grade)}.${uA.themeNumber}.W1`,
    prompt: `Açık uçlu yazma görevi: "${uA.themeTitleEn}" temasıyla ilgili en az 2 anlamlı İngilizce cümle yazınız. (İpucu yapı: ${uA.grammarFormula})`,
    correctAnswer: `${uA.writingTask.sentence}. ${uA.vocab[0].exampleEn}`,
    rubricHintTr: 'İçerik uygunluğu (8 p), dil bilgisi doğruluğu (6 p), kelime zenginliği ve yazım (6 p).',
  };

  return [q1, q2, q3, q4, q5];
}

export const BUILTIN_EXAMS: ExamScenario[] = ALL_GRADES.flatMap((grade) => {
  const units = getUnitsByGrade(grade);
  return ([1, 2, 3] as (1 | 2 | 3)[]).map((scenario) => {
    const startIdx = scenario === 1 ? 0 : scenario === 2 ? 1 : 2;
    const focusA = units[startIdx % units.length];
    const focusB = units[(startIdx + 1) % units.length];
    const term: ExamScenario['term'] =
      scenario === 3 ? '1. Dönem 2. Yazılı' : '1. Dönem 1. Yazılı';
    return {
      id: `exam_g${grade}_s${scenario}`,
      grade,
      term,
      scenario,
      title: `${grade}. Sınıf İngilizce — Senaryo ${scenario}`,
      subtitle: `${focusA.themeTitleEn} ve ${focusB.themeTitleEn} odaklı yeni nesil açık uçlu ve dinleme destekli örnek yazılı.`,
      durationMinutes: 40,
      totalPoints: 100,
      outcomes: [
        `${getOutcomePrefix(grade)}.${focusA.themeNumber}: ${focusA.outcomesTr[0]}`,
        `${getOutcomePrefix(grade)}.${focusB.themeNumber}: ${focusB.outcomesTr[0]}`,
        'Dinleme, okuma, dil kullanımı ve açık uçlu yazma becerilerini bütüncül ölçer.',
      ],
      updatedDateLabel: 'Güncel',
      questions: buildScenarioQuestions(grade, scenario),
    };
  });
});

export function getExamsByGrade(grade: GradeLevel): ExamScenario[] {
  return BUILTIN_EXAMS.filter((e) => e.grade === grade);
}
