import type { CurriculumUnit, GradeLevel } from '../types';
import { PRIMARY_UNITS } from './curriculumPrimary';
import { MIDDLE_UNITS } from './curriculumMiddle';
import { HIGH_SCHOOL_UNITS } from './curriculumHighSchool';

export const ALL_GRADES: GradeLevel[] = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export type LevelGroupId = 'primary' | 'middle' | 'high';

export interface LevelGroup {
  id: LevelGroupId;
  labelTr: string;
  rangeLabel: string;
  grades: GradeLevel[];
  descriptionTr: string;
}

export const LEVEL_GROUPS: LevelGroup[] = [
  {
    id: 'primary',
    labelTr: 'İlkokul',
    rangeLabel: '2–4. Sınıf',
    grades: [2, 3, 4],
    descriptionTr: '2–3. sınıflarda 6 tema, 4. sınıfta 10 ünite.',
  },
  {
    id: 'middle',
    labelTr: 'Ortaokul',
    rangeLabel: '5–8. Sınıf',
    grades: [5, 6, 7, 8],
    descriptionTr: '5–6. sınıflarda 8 tema, 7–8. sınıflarda 10 ünite.',
  },
  {
    id: 'high',
    labelTr: 'Lise',
    rangeLabel: '9–12. Sınıf',
    grades: [9, 10, 11, 12],
    descriptionTr: '9–10. sınıflarda 8 tema, 11–12. sınıflarda 10 tema.',
  },
];

export interface GradeMeta {
  grade: GradeLevel;
  label: string;
  stageTr: string;
  levelGroup: LevelGroupId;
  programType: 'TYMM' | 'MEB 2018';
  labelPrefix: 'Theme' | 'Unit';
  cefrLabel: string;
  cefr?: string;
  themeCount: number;
  weeklyHours: number;
  descriptionTr: string;
}

export const GRADE_META: Record<GradeLevel, GradeMeta> = {
  2: {
    grade: 2,
    label: '2. Sınıf',
    stageTr: 'İlkokul',
    levelGroup: 'primary',
    programType: 'TYMM',
    labelPrefix: 'Theme',
    cefrLabel: 'Pre-A1',
    themeCount: 6,
    weeklyHours: 2,
    descriptionTr: 'Okul, sınıf, kişisel yaşam, aile, ev ve yemek temalarıyla ilk İngilizce adımları.',
  },
  3: {
    grade: 3,
    label: '3. Sınıf',
    stageTr: 'İlkokul',
    levelGroup: 'primary',
    programType: 'TYMM',
    labelPrefix: 'Theme',
    cefrLabel: 'A1',
    themeCount: 6,
    weeklyHours: 2,
    descriptionTr: 'Okul içi rutinler, sınıf dili, kırsal yaşam ve dışarıda sipariş verme.',
  },
  4: {
    grade: 4,
    label: '4. Sınıf',
    stageTr: 'İlkokul',
    levelGroup: 'primary',
    programType: 'MEB 2018',
    labelPrefix: 'Unit',
    cefrLabel: 'A1',
    themeCount: 10,
    weeklyHours: 2,
    descriptionTr: 'Sınıf kuralları, ülkeler, yetenekler, günlük rutinler, meslekler ve hava durumu.',
  },
  5: {
    grade: 5,
    label: '5. Sınıf',
    stageTr: 'Ortaokul',
    levelGroup: 'middle',
    programType: 'TYMM',
    labelPrefix: 'Theme',
    cefrLabel: 'A1+',
    themeCount: 8,
    weeklyHours: 3,
    descriptionTr: 'Okul kulüpleri, şehir ve dünya kültürü, yaban hayatı ve gezegenimiz.',
  },
  6: {
    grade: 6,
    label: '6. Sınıf',
    stageTr: 'Ortaokul',
    levelGroup: 'middle',
    programType: 'TYMM',
    labelPrefix: 'Theme',
    cefrLabel: 'A2',
    themeCount: 8,
    weeklyHours: 3,
    descriptionTr: 'Sorumluluklar, meslekler, festivaller, çevre sorunları ve evren.',
  },
  7: {
    grade: 7,
    label: '7. Sınıf',
    stageTr: 'Ortaokul',
    levelGroup: 'middle',
    programType: 'MEB 2018',
    labelPrefix: 'Unit',
    cefrLabel: 'A2+',
    themeCount: 10,
    weeklyHours: 4,
    descriptionTr: 'Kişilik, spor, biyografiler, vahşi hayvanlar, çevre ve gezegenler.',
  },
  8: {
    grade: 8,
    label: '8. Sınıf',
    stageTr: 'Ortaokul · LGS',
    levelGroup: 'middle',
    programType: 'MEB 2018',
    labelPrefix: 'Unit',
    cefrLabel: 'B1',
    themeCount: 10,
    weeklyHours: 4,
    descriptionTr: 'Arkadaşlık, mutfak, internet, macera, turizm, bilim ve doğal afetler.',
  },
  9: {
    grade: 9,
    label: '9. Sınıf',
    stageTr: 'Lise',
    levelGroup: 'high',
    programType: 'TYMM',
    labelPrefix: 'Theme',
    cefrLabel: 'A2+',
    themeCount: 8,
    weeklyHours: 4,
    descriptionTr: 'Ülkeler, çalışma alışkanlıkları, kişilik, konutlar, yemek festivalleri ve bilim kurgu.',
  },
  10: {
    grade: 10,
    label: '10. Sınıf',
    stageTr: 'Lise',
    levelGroup: 'high',
    programType: 'TYMM',
    labelPrefix: 'Theme',
    cefrLabel: 'B1',
    themeCount: 8,
    weeklyHours: 4,
    descriptionTr: 'Eğitim sistemleri, dijital detoks, şehir içi ulaşım, kültür ve uzay keşifleri.',
  },
  11: {
    grade: 11,
    label: '11. Sınıf',
    stageTr: 'Lise',
    levelGroup: 'high',
    programType: 'MEB 2018',
    labelPrefix: 'Theme',
    cefrLabel: 'B1+',
    themeCount: 10,
    weeklyHours: 4,
    descriptionTr: 'Gelecek meslekleri, biyografiler, Türkiye’nin mirası, spor ve toplumsal değerler.',
  },
  12: {
    grade: 12,
    label: '12. Sınıf',
    stageTr: 'Lise · YKS',
    levelGroup: 'high',
    programType: 'MEB 2018',
    labelPrefix: 'Theme',
    cefrLabel: 'B2',
    themeCount: 10,
    weeklyHours: 4,
    descriptionTr: 'Müzik, insan hakları, psikoloji, alternatif enerji, teknoloji ve nezaket kuralları.',
  },
};

export const ALL_UNITS: CurriculumUnit[] = [
  ...PRIMARY_UNITS,
  ...MIDDLE_UNITS,
  ...HIGH_SCHOOL_UNITS,
];

export function getUnitsByGrade(grade: GradeLevel): CurriculumUnit[] {
  return ALL_UNITS.filter((unit) => unit.grade === grade);
}

export function getUnitByKey(unitKey: string): CurriculumUnit | undefined {
  return ALL_UNITS.find((unit) => unit.unitKey === unitKey);
}

export function getUnitDisplayLabel(grade: GradeLevel, unitNumber: number): string {
  const prefix = GRADE_META[grade]?.labelPrefix ?? 'Theme';
  return `${prefix} ${unitNumber}`;
}
