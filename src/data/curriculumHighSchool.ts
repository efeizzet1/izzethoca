import type { CurriculumUnit } from '../types';
import { G9_UNITS } from './curriculumG9';
import { G10_UNITS } from './curriculumG10';
import { G11_UNITS } from './curriculumG11';
import { G12_UNITS } from './curriculumG12';

export const HIGH_SCHOOL_UNITS: CurriculumUnit[] = [
  ...G9_UNITS,
  ...G10_UNITS,
  ...G11_UNITS,
  ...G12_UNITS,
];
