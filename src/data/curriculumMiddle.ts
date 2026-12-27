import { CurriculumUnit } from '../types';
import { G5_UNITS } from './curriculumG5';
import { G6_UNITS } from './curriculumG6';
import { G7_UNITS } from './curriculumG7';
import { G8_UNITS } from './curriculumG8';

export const MIDDLE_UNITS: CurriculumUnit[] = [
  ...G5_UNITS,
  ...G6_UNITS,
  ...G7_UNITS,
  ...G8_UNITS,
];
