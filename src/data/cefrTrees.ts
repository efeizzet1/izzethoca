import type { CefrLevelId, CourseLanguage } from './cefrCourses';
import { ENGLISH_TREES_A1_A2_B1 } from './cefrTreesEnA1A2B1';
import { ENGLISH_TREES_B2_C1_C2 } from './cefrTreesEnB2C1C2';
import { GERMAN_TREES_A1_A2_B1 } from './cefrTreesDeA1A2B1';
import { GERMAN_TREES_B2_C1_C2 } from './cefrTreesDeB2C1C2';
import {
  LIFE_DOMAINS,
  LIFE_DOMAIN_MAP,
  type CefrTreeUnit,
  type LifeDomainId,
  type LifeDomainMeta,
} from './cefrTreeTypes';

export { LIFE_DOMAINS, LIFE_DOMAIN_MAP };
export type { CefrTreeUnit, LifeDomainId, LifeDomainMeta };

export const ENGLISH_TREE_UNITS: CefrTreeUnit[] = [
  ...ENGLISH_TREES_A1_A2_B1,
  ...ENGLISH_TREES_B2_C1_C2,
];

export const GERMAN_TREE_UNITS: CefrTreeUnit[] = [
  ...GERMAN_TREES_A1_A2_B1,
  ...GERMAN_TREES_B2_C1_C2,
];

export function getCefrTreeUnits(
  lang: CourseLanguage,
  level?: CefrLevelId
): CefrTreeUnit[] {
  const all = lang === 'en' ? ENGLISH_TREE_UNITS : GERMAN_TREE_UNITS;
  if (!level) return all;
  return all
    .filter((u) => u.level === level)
    .sort((a, b) => a.unitNumber - b.unitNumber);
}
