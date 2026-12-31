import type { GradeLevel, WorksheetItem, WorksheetQuestion } from '../types';
import { ALL_GRADES, getUnitDisplayLabel, getUnitsByGrade } from './curriculum';

function buildWorksheetQuestions(grade: GradeLevel, themeIndex: number): WorksheetQuestion[] {
  const units = getUnitsByGrade(grade);
  const unit = units[themeIndex % units.length];
  const otherUnits = units.filter((u) => u.unitKey !== unit.unitKey);
  const distractorWords = otherUnits.flatMap((u) => u.vocab.map((v) => v.tr)).slice(0, 12);

  const v0 = unit.vocab[0];
  const v1 = unit.vocab[1];
  const v2 = unit.vocab[2];
  const v3 = unit.vocab[3];
  const v4 = unit.vocab[4];

  const q1Options = [v0.tr, distractorWords[0] || v1.tr, distractorWords[1] || v2.tr, distractorWords[2] || v3.tr];
  const uniqueQ1Options = Array.from(new Set(q1Options));
  while (uniqueQ1Options.length < 4) uniqueQ1Options.push(v4.tr);

  const w0 = v0.word ?? v0.en;
  const w1 = v1.word ?? v1.en;
  const w2 = v2.word ?? v2.en;
  const w3 = v3.word ?? v3.en;
  const w4 = v4.word ?? v4.en;
  const wTask = typeof unit.writingTask === 'object' ? unit.writingTask : undefined;
  const sp = typeof unit.speakingPrompt === 'object' ? unit.speakingPrompt : undefined;
  const spOpts = sp?.options ?? [];
  const tTitle = unit.themeTitleEn ?? unit.titleEn;

  const q2Options = [w2, w0, w1, w3];

  const q1: WorksheetQuestion = {
    id: `${unit.unitKey}_q1`,
    type: 'mcq',
    instructionTr: 'Aşağıdaki kelimenin Türkçe karşılığını seçiniz.',
    prompt: `"${w0}" (${v0.exampleEn ?? v0.example ?? ''})`,
    options: uniqueQ1Options.slice(0, 4).sort(),
    answer: v0.tr,
    explanationTr: `"${w0}" kelimesi "${v0.tr}" anlamına gelir. Örnek: ${v0.exampleTr ?? ''}`,
  };

  const q2: WorksheetQuestion = {
    id: `${unit.unitKey}_q2`,
    type: 'mcq',
    instructionTr: 'Anlama uygun İngilizce kelimeyi işaretleyiniz.',
    prompt: `"${v2.tr}" anlamına gelen kelime hangisidir?`,
    options: Array.from(new Set(q2Options)).slice(0, 4).sort(),
    answer: w2,
    explanationTr: `"${v2.tr}" ifadesinin İngilizcesi "${w2}" şeklindedir.`,
  };

  const q3: WorksheetQuestion = {
    id: `${unit.unitKey}_q3`,
    type: 'fill',
    instructionTr: 'Cümledeki boşluğu ünite kelimesiyle tamamlayınız.',
    prompt: `${wTask?.fillBlankSentence ?? ''}  (İpucu: ${wTask?.hintTr ?? ''})`,
    answer: wTask?.missingWord ?? '',
    explanationTr: `Boşluğa "${wTask?.missingWord ?? ''}" kelimesi gelmelidir.`,
  };

  const q4: WorksheetQuestion = {
    id: `${unit.unitKey}_q4`,
    type: 'match',
    instructionTr: 'İngilizce kelimeleri doğru Türkçe anlamlarıyla eşleştiriniz.',
    prompt: `${tTitle} ünitesi temel kelimeleri:`,
    pairs: [
      { left: w0, right: v0.tr },
      { left: w1, right: v1.tr },
      { left: w3, right: v3.tr },
      { left: w4, right: v4.tr },
    ],
    answer: `${w0} → ${v0.tr}, ${w1} → ${v1.tr}, ${w3} → ${v3.tr}, ${w4} → ${v4.tr}`,
    explanationTr: `Kelime çiftleri: ${w0} (${v0.tr}), ${w1} (${v1.tr}), ${w3} (${v3.tr}), ${w4} (${v4.tr}).`,
  };

  const q5: WorksheetQuestion = {
    id: `${unit.unitKey}_q5`,
    type: 'mcq',
    instructionTr: 'Verilen duruma en uygun cevabı seçiniz.',
    prompt: `${sp?.contextTr ?? sp?.scenario ?? ''} — "${sp?.questionEn ?? ''}"`,
    options: spOpts.map((o) => o.text),
    answer: spOpts.find((o) => o.correct)?.text || spOpts[0]?.text || '',
    explanationTr: spOpts.find((o) => o.correct)?.feedbackTr || '',
  };

  return [q1, q2, q3, q4, q5];
}

export const BUILTIN_WORKSHEETS: WorksheetItem[] = ALL_GRADES.flatMap((grade) => {
  const units = getUnitsByGrade(grade);
  const group: WorksheetItem['group'] =
    grade <= 4 ? 'primary' : grade <= 8 ? 'middle' : 'high';
  return units.map((unit, idx) => {
    const tNum = unit.themeNumber ?? unit.unitNumber;
    const tTitle = unit.themeTitleEn ?? unit.titleEn;
    return {
      id: `ws_${unit.unitKey}`,
      grade,
      lang: 'en',
      group,
      themeNumber: tNum,
      themeLabel: `${getUnitDisplayLabel(grade, tNum)}: ${tTitle}`,
      title: `${tTitle} Çalışma Kağıdı`,
      summary: `${tTitle} teması için kelime, boşluk doldurma, eşleştirme ve iletişim soruları.`,
      skillFocus: idx % 2 === 0 ? 'Kelime & Okuma' : 'Dil Yapısı & Yazma',
      difficulty: idx < 2 ? 'Temel' : idx < 4 ? 'Orta' : 'İleri',
      estimatedMinutes: grade <= 4 ? 12 : grade <= 8 ? 18 : 22,
      updatedDateLabel: 'Güncel',
      questions: buildWorksheetQuestions(grade, idx),
    };
  });
});

export function getWorksheetsByGrade(grade: GradeLevel): WorksheetItem[] {
  return BUILTIN_WORKSHEETS.filter((w) => w.grade === grade);
}
