import { CurriculumUnit } from '../types';
import { G23_UNITS } from './curriculumG23';
import { G4_UNITS } from './curriculumG4';

export const PRIMARY_UNITS: CurriculumUnit[] = [...G23_UNITS, ...G4_UNITS];
