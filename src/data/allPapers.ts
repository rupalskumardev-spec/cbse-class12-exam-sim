import type { SamplePaper } from '../types/exam';
import { ACCOUNTANCY_PAPERS } from './accountancyData';
import { BST_PAPERS } from './bstData';
import { CS_PAPERS } from './csData';
import { ECONOMICS_PAPERS } from './economicsData';
import { ENGLISH_PAPERS } from './englishData';

export const DEFAULT_SAMPLE_PAPERS: SamplePaper[] = [
  ...ACCOUNTANCY_PAPERS,
  ...BST_PAPERS,
  ...CS_PAPERS,
  ...ENGLISH_PAPERS,
  ...ECONOMICS_PAPERS,
];
