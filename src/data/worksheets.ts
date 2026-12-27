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

  const q2Options = [v2.word, v0.word, v1.word, v3.word];

  const q1: WorksheetQuestion = {
    id: `${unit.unitKey}_q1`,
    type: 'mcq',
    instructionTr: 'Aşağıdaki kelimenin Türkçe karşılığını seçiniz.',
    prompt: `"${v0.word}" (${v0.exampleEn})`,
    options: uniqueQ1Options.slice(0, 4).sort(),
    answer: v0.tr,
    explanationTr: `"${v0.word}" kelimesi "${v0.tr}" anlamına gelir. Örnek: ${v0.exampleTr}`,
  };

  const q2: WorksheetQuestion = {
    id: `${unit.unitKey}_q2`,
    type: 'mcq',
    instructionTr: 'Anlama uygun İngilizce kelimeyi işaretleyiniz.',
    prompt: `"${v2.tr}" anlamına gelen kelime hangisidir?`,
    options: Array.from(new Set(q2Options)).slice(0, 4).sort(),
    answer: v2.word,
    explanationTr: `"${v2.tr}" ifadesinin İngilizcesi "${v2.word}" şeklindedir.`,
  };

  const q3: WorksheetQuestion = {
    id: `${unit.unitKey}_q3`,
    type: 'fill',
    instructionTr: 'Cümledeki boşluğu ünite kelimesiyle tamamlayınız.',
    prompt: `${unit.writingTask.fillBlankSentence}  (İpucu: ${unit.writingTask.hintTr})`,
    answer: unit.writingTask.missingWord,
    explanationTr: `Boşluğa "${unit.writingTask.missingWord}" kelimesi gelmelidir.`,
  };

  const q4: WorksheetQuestion = {
    id: `${unit.unitKey}_q4`,
    type: 'match',
    instructionTr: 'İngilizce kelimeleri doğru Türkçe anlamlarıyla eşleştiriniz.',
    prompt: `${unit.themeTitleEn} ünitesi temel kelimeleri:`,
    pairs: [
      { left: v0.word, right: v0.tr },
      { left: v1.word, right: v1.tr },
      { left: v3.word, right: v3.tr },
      { left: v4.word, right: v4.tr },
    ],
    answer: `${v0.word} → ${v0.tr}, ${v1.word} → ${v1.tr}, ${v3.word} → ${v3.tr}, ${v4.word} → ${v4.tr}`,
    explanationTr: `Kelime çiftleri: ${v0.word} (${v0.tr}), ${v1.word} (${v1.tr}), ${v3.word} (${v3.tr}), ${v4.word} (${v4.tr}).`,
  };

  const q5: WorksheetQuestion = {
    id: `${unit.unitKey}_q5`,
    type: 'mcq',
    instructionTr: 'Verilen duruma en uygun cevabı seçiniz.',
    prompt: `${unit.speakingPrompt.contextTr} — "${unit.speakingPrompt.questionEn}"`,
    options: unit.speakingPrompt.options.map((o) => o.text),
    answer: unit.speakingPrompt.options.find((o) => o.correct)?.text || unit.speakingPrompt.options[0].text,
    explanationTr: unit.speakingPrompt.options.find((o) => o.correct)?.feedbackTr || '',
  };

  return [q1, q2, q3, q4, q5];
}

export const BUILTIN_WORKSHEETS: WorksheetItem[] = ALL_GRADES.flatMap((grade) => {
  const units = getUnitsByGrade(grade);
  return units.map((unit, idx) => ({
    id: `ws_${unit.unitKey}`,
    grade,
    themeNumber: unit.themeNumber,
    themeLabel: `${getUnitDisplayLabel(grade, unit.themeNumber)}: ${unit.themeTitleEn}`,
    title: `${unit.themeTitleEn} Çalışma Kağıdı`,
    summary: `${unit.themeTitleEn} teması için kelime, boşluk doldurma, eşleştirme ve iletişim soruları.`,
    skillFocus: idx % 2 === 0 ? 'Kelime & Okuma' : 'Dil Yapısı & Yazma',
    difficulty: idx < 2 ? 'Temel' : idx < 4 ? 'Orta' : 'İleri',
    estimatedMinutes: grade <= 4 ? 12 : grade <= 8 ? 18 : 22,
    updatedDateLabel: 'Güncel',
    questions: buildWorksheetQuestions(grade, idx),
  }));
});

export function getWorksheetsByGrade(grade: GradeLevel): WorksheetItem[] {
  return BUILTIN_WORKSHEETS.filter((w) => w.grade === grade);
}
