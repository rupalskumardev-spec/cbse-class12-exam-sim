import type { SamplePaper } from '../types/exam';
import { ACCOUNTANCY_PAPERS } from './accountancyData';
import { BST_PAPERS } from './bstData';
import { CS_PAPERS } from './csData';
import { ECONOMICS_PAPERS } from './economicsData';
import { ENGLISH_PAPERS } from './englishData';
import { SCIENCE_AND_BTECH_STARTER_PAPERS } from './scienceAndBtechPapers';
import { BTECH_CNSS_PAPERS } from './btech/cnssPapers';
import { BTECH_M1_PAPERS } from './btech/m1Papers';
import { BTECH_CPL_PAPERS } from './btech/cplPapers';
import { BTECH_ENV_CHEM_PAPERS } from './btech/envChemPapers';
import { BTECH_CLE_PAPERS } from './btech/clePapers';
import { BTECH_ICC_PAPERS } from './btech/iccPapers';

const SCIENCE_STARTER_PAPERS = SCIENCE_AND_BTECH_STARTER_PAPERS.filter(
  (p) => !p.subjectId.startsWith('btech-')
);

export const DEFAULT_SAMPLE_PAPERS: SamplePaper[] = [
  ...ACCOUNTANCY_PAPERS,
  ...BST_PAPERS,
  ...CS_PAPERS,
  ...ENGLISH_PAPERS,
  ...ECONOMICS_PAPERS,
  ...SCIENCE_STARTER_PAPERS,
  ...BTECH_ENV_CHEM_PAPERS,
  ...BTECH_CPL_PAPERS,
  ...BTECH_ICC_PAPERS,
  ...BTECH_CLE_PAPERS,
  ...BTECH_M1_PAPERS,
  ...BTECH_CNSS_PAPERS,
];
