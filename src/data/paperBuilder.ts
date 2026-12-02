import type { ExamQuestion, QuestionType, QuestionVariant } from '../types/exam';

export const AR_OPTIONS: string[] = [
  'Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).',
  'Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).',
  'Assertion (A) is true, but Reason (R) is false.',
  'Assertion (A) is false, but Reason (R) is true.',
];

export interface PoolQuestion {
  chapter: string;
  pyqTag: string;
  type: QuestionType;
  marks: number;
  primary: QuestionVariant;
  orChoice?: QuestionVariant;
}

/**
 * Picks `count` unique items from `pool` deterministically for `paperIndex` (0..9),
 * shifting windows cleanly across papers so consecutive papers present fresh questions.
 */
export function pickFromPool<T>(pool: T[], count: number, paperIndex: number, stride = 1): T[] {
  if (pool.length === 0) return [];
  const result: T[] = [];
  const used = new Set<number>();
  const start = (paperIndex * Math.max(1, Math.floor(pool.length / 10) || count)) % pool.length;

  let idx = start;
  let attempts = 0;
  while (result.length < count && attempts < pool.length * 2) {
    if (!used.has(idx)) {
      used.add(idx);
      result.push(pool[idx]);
    }
    idx = (idx + stride) % pool.length;
    attempts++;
    if (used.size === pool.length && result.length < count) {
      used.clear();
    }
  }
  return result;
}

export function buildQuestion(
  paperId: string,
  number: number,
  section: string,
  item: PoolQuestion
): ExamQuestion {
  return {
    id: `${paperId}-q${number}`,
    number,
    section,
    marks: item.marks,
    type: item.type,
    chapter: item.chapter,
    pyqTag: item.pyqTag,
    primary: item.primary,
    orChoice: item.orChoice,
  };
}

export const PAPER_META_THEMES: Array<{
  titleSuffix: string;
  subtitle: string;
  yearCoverage: string;
  difficulty: 'Standard' | 'Moderate-High' | 'Board Challenger';
}> = [
  {
    titleSuffix: 'Most Repeated PYQ Set 1',
    subtitle: 'Top High-Frequency Board Questions (2015–2025)',
    yearCoverage: '2015–2025 PYQs',
    difficulty: 'Standard',
  },
  {
    titleSuffix: 'Most Repeated PYQ Set 2',
    subtitle: 'Delhi & All-India Set Repeated Questions',
    yearCoverage: '2016–2025 PYQs',
    difficulty: 'Standard',
  },
  {
    titleSuffix: 'Most Repeated PYQ Set 3',
    subtitle: 'CBSE Compartment & Main Board Mix',
    yearCoverage: '2017–2025 PYQs',
    difficulty: 'Moderate-High',
  },
  {
    titleSuffix: 'Most Repeated PYQ Set 4',
    subtitle: 'Competency & Assertion-Reason Special',
    yearCoverage: '2019–2025 PYQs',
    difficulty: 'Moderate-High',
  },
  {
    titleSuffix: 'Most Repeated PYQ Set 5',
    subtitle: 'Case-Based & Analytical Board Pattern',
    yearCoverage: '2018–2025 PYQs',
    difficulty: 'Moderate-High',
  },
  {
    titleSuffix: 'Most Repeated PYQ Set 6',
    subtitle: 'Foreign & Outside Delhi Board Archive',
    yearCoverage: '2016–2024 PYQs',
    difficulty: 'Standard',
  },
  {
    titleSuffix: 'Most Repeated PYQ Set 7',
    subtitle: 'CBSE Sample Question Paper Pattern Drill',
    yearCoverage: '2020–2025 SQP + PYQ',
    difficulty: 'Moderate-High',
  },
  {
    titleSuffix: 'Most Repeated PYQ Set 8',
    subtitle: 'High-Weightage Numericals & Long Answers',
    yearCoverage: '2015–2025 PYQs',
    difficulty: 'Board Challenger',
  },
  {
    titleSuffix: 'Most Repeated PYQ Set 9',
    subtitle: 'Pre-Board Full Syllabus Revision Test',
    yearCoverage: '2018–2025 PYQs',
    difficulty: 'Board Challenger',
  },
  {
    titleSuffix: 'Most Repeated PYQ Set 10',
    subtitle: 'Grand Final 100% Board Simulation',
    yearCoverage: '2015–2025 Master PYQs',
    difficulty: 'Board Challenger',
  },
];
