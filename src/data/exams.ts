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

  const dialogue = uA.dialogue ?? uA.listeningDialogue ?? [];
  const d0 = dialogue[0];
  const d1 = dialogue[1];
  const wA = typeof uA.writingTask === 'object' ? uA.writingTask : undefined;
  const wB = typeof uB.writingTask === 'object' ? uB.writingTask : undefined;
  const spC = typeof uC.speakingPrompt === 'object' ? uC.speakingPrompt : undefined;
  const spOpts = spC?.options ?? [];

  const uANum = uA.themeNumber ?? uA.unitNumber;
  const uBNum = uB.themeNumber ?? uB.unitNumber;
  const uCNum = uC.themeNumber ?? uC.unitNumber;
  const uATitle = uA.themeTitleEn ?? uA.titleEn;
  const uAWord0 = uA.vocab[0].word ?? uA.vocab[0].en;
  const uBWord0 = uB.vocab[0].word ?? uB.vocab[0].en;
  const uCWord0 = uC.vocab[0].word ?? uC.vocab[0].en;
  const uAEx0 = uA.vocab[0].exampleEn ?? uA.vocab[0].example ?? '';
  const uBEx0 = uB.vocab[0].exampleEn ?? uB.vocab[0].example ?? '';
  const uBEx2 = uB.vocab[2].exampleEn ?? uB.vocab[2].example ?? '';
  const uCEx1 = uC.vocab[1].exampleEn ?? uC.vocab[1].example ?? '';
  const d1Text = d1?.en ?? d1?.line ?? '';

  const readingText = [
    dialogue.map((d) => `${d.name ?? d.speaker}: "${d.en ?? d.line}"`).join(' '),
    uBEx0,
  ].join(' ');

  const q1: ExamQuestion = {
    id: `g${grade}_s${scenario}_q1`,
    sectionTitle: 'Dinleme ve Anlama (Listening)',
    points: 20,
    type: 'listening_mcq',
    outcomeCode: `${getOutcomePrefix(grade)}.${uANum}.L1`,
    listeningScript: `${d0?.en ?? d0?.line ?? ''} ${d1Text}`.trim(),
    prompt: `Dinleme kaydını dinleyiniz. "${uAWord0}" veya diyalogdaki ana fikre en uygun ifade hangisidir?`,
    options: [
      d1Text,
      uBEx2,
      uCEx1,
      `I am looking for a ${uCWord0.toLowerCase()}.`,
    ],
    correctAnswer: d1Text,
    rubricHintTr: 'Ses kaydındaki ikinci konuşmacının doğrudan yanıtını ayırt etmesi beklenir (20 tam puan).',
  };

  const q2: ExamQuestion = {
    id: `g${grade}_s${scenario}_q2`,
    sectionTitle: 'Okuduğunu Anlama (Reading)',
    points: 20,
    type: 'mcq',
    outcomeCode: `${getOutcomePrefix(grade)}.${uBNum}.R1`,
    readingPassage: readingText,
    prompt: `Yukarıdaki kısa metne göre "${uBWord0}" kelimesinin Türkçe anlamı nedir?`,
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
    outcomeCode: `${getOutcomePrefix(grade)}.${uBNum}.G1`,
    prompt: `Aşağıdaki cümleyi uygun kelime ile tamamlayınız:\n"${wB?.fillBlankSentence ?? ''}"  (İpucu: ${wB?.hintTr ?? ''})`,
    correctAnswer: wB?.missingWord ?? '',
    rubricHintTr: `Doğru kelime: "${wB?.missingWord ?? ''}". Büyük/küçük harf duyarsız tam puan (20 puan).`,
  };

  const q4: ExamQuestion = {
    id: `g${grade}_s${scenario}_q4`,
    sectionTitle: 'İletişimsel Tepki (Dialogue)',
    points: 20,
    type: 'mcq',
    outcomeCode: `${getOutcomePrefix(grade)}.${uCNum}.S1`,
    prompt: `${spC?.contextTr ?? spC?.scenario ?? ''}\n"${spC?.questionEn ?? ''}"`,
    options: spOpts.map((o) => o.text),
    correctAnswer: spOpts.find((o) => o.correct)?.text || spOpts[0]?.text || '',
    rubricHintTr: 'Günlük yaşam durumuna uygun ve nazik tepki seçimi (20 tam puan).',
  };

  const q5: ExamQuestion = {
    id: `g${grade}_s${scenario}_q5`,
    sectionTitle: 'Açık Uçlu Yazma (Writing Task)',
    points: 20,
    type: 'open',
    outcomeCode: `${getOutcomePrefix(grade)}.${uANum}.W1`,
    prompt: `Açık uçlu yazma görevi: "${uATitle}" temasıyla ilgili en az 2 anlamlı İngilizce cümle yazınız. (İpucu yapı: ${uA.grammarFormula ?? ''})`,
    correctAnswer: `${wA?.sentence ?? wA?.modelAnswer ?? ''}. ${uAEx0}`,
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
      subtitle: `${focusA.themeTitleEn ?? focusA.titleEn} ve ${focusB.themeTitleEn ?? focusB.titleEn} odaklı yeni nesil açık uçlu ve dinleme destekli örnek yazılı.`,
      durationMinutes: 40,
      totalPoints: 100,
      outcomes: [
        `${getOutcomePrefix(grade)}.${focusA.themeNumber ?? focusA.unitNumber}: ${focusA.outcomesTr?.[0] ?? focusA.objectives[0] ?? ''}`,
        `${getOutcomePrefix(grade)}.${focusB.themeNumber ?? focusB.unitNumber}: ${focusB.outcomesTr?.[0] ?? focusB.objectives[0] ?? ''}`,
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
