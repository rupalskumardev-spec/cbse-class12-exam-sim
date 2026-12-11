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
 * Picks a strictly disjoint slice of `count` items for `paperIndex` (0..14).
 * Throws if the pool is smaller than `(paperIndex + 1) * count` during dev verification
 * so no question is ever silently repeated across model papers.
 */
export function pickDisjoint<T>(pool: T[], count: number, paperIndex: number): T[] {
  const start = paperIndex * count;
  const end = start + count;
  if (end > pool.length) {
    throw new Error(
      `Pool too small for disjoint slice: need ${end} items, have ${pool.length}`
    );
  }
  return pool.slice(start, end);
}

function shuffleVariantOptions(variant: QuestionVariant, seedBase: number): QuestionVariant {
  const permute4 = (opts: string[], correctIdx: number, seed: number): { options: string[]; correctOptionIndex: number } => {
    if (opts.length !== 4 || opts === AR_OPTIONS) {
      return { options: opts, correctOptionIndex: correctIdx };
    }
    const orders = [
      [0, 1, 2, 3],
      [1, 0, 3, 2],
      [2, 3, 0, 1],
      [3, 2, 1, 0],
      [1, 2, 3, 0],
      [2, 0, 1, 3],
      [3, 1, 0, 2],
      [0, 3, 2, 1],
    ];
    const order = orders[Math.abs(seed) % orders.length];
    const newOpts = order.map((oldPos) => opts[oldPos]);
    const newCorrect = order.indexOf(correctIdx);
    return { options: newOpts, correctOptionIndex: newCorrect >= 0 ? newCorrect : correctIdx };
  };

  let next = { ...variant };
  if (next.options && next.correctOptionIndex !== undefined) {
    const res = permute4(next.options, next.correctOptionIndex, seedBase);
    next = { ...next, options: res.options, correctOptionIndex: res.correctOptionIndex };
  }
  if (next.subQuestions) {
    next = {
      ...next,
      subQuestions: next.subQuestions.map((sq, idx) => {
        if (sq.options && sq.correctOptionIndex !== undefined) {
          const res = permute4(sq.options, sq.correctOptionIndex, seedBase + idx * 13 + 5);
          return { ...sq, options: res.options, correctOptionIndex: res.correctOptionIndex };
        }
        return sq;
      }),
    };
  }
  return next;
}

export function buildQuestion(
  paperId: string,
  number: number,
  section: string,
  item: PoolQuestion
): ExamQuestion {
  let hash = number * 17;
  for (let i = 0; i < paperId.length; i++) {
    hash = (hash * 31 + paperId.charCodeAt(i)) | 0;
  }
  return {
    id: `${paperId}-q${number}`,
    number,
    section,
    marks: item.marks,
    type: item.type,
    chapter: item.chapter,
    pyqTag: item.pyqTag,
    primary: shuffleVariantOptions(item.primary, hash),
    orChoice: item.orChoice ? shuffleVariantOptions(item.orChoice, hash + 99) : undefined,
  };
}

export const PAPER_META_THEMES: Array<{
  titleSuffix: string;
  subtitle: string;
  yearCoverage: string;
  difficulty: 'Standard' | 'Moderate-High' | 'Board Challenger';
}> = [
  { titleSuffix: 'Model Paper 1 (Most Repeated PYQs)', subtitle: 'High-Frequency Board Questions Set 1', yearCoverage: '2015–2025 PYQs', difficulty: 'Standard' },
  { titleSuffix: 'Model Paper 2 (Delhi Set PYQs)', subtitle: 'Delhi Region Repeated Board Questions', yearCoverage: '2016–2025 PYQs', difficulty: 'Standard' },
  { titleSuffix: 'Model Paper 3 (All-India PYQs)', subtitle: 'Outside Delhi & All-India Board Set', yearCoverage: '2016–2025 PYQs', difficulty: 'Standard' },
  { titleSuffix: 'Model Paper 4 (Competency Special)', subtitle: 'Case-Based & Analytical Board Drill', yearCoverage: '2020–2025 PYQs', difficulty: 'Moderate-High' },
  { titleSuffix: 'Model Paper 5 (Assertion & Reasoning)', subtitle: 'Concept Precision & Statement Evaluation', yearCoverage: '2021–2025 PYQs', difficulty: 'Moderate-High' },
  { titleSuffix: 'Model Paper 6 (Foreign & Compartment)', subtitle: 'Unique Board Archive Questions', yearCoverage: '2017–2024 PYQs', difficulty: 'Standard' },
  { titleSuffix: 'Model Paper 7 (CBSE SQP Pattern)', subtitle: 'Official Sample Question Paper Blueprint', yearCoverage: '2022–2025 SQP', difficulty: 'Moderate-High' },
  { titleSuffix: 'Model Paper 8 (High-Weightage Numericals)', subtitle: 'Application & Numerical Mastery Set', yearCoverage: '2015–2025 PYQs', difficulty: 'Board Challenger' },
  { titleSuffix: 'Model Paper 9 (Pre-Board Series I)', subtitle: 'Full Syllabus Mock Assessment', yearCoverage: '2018–2025 PYQs', difficulty: 'Moderate-High' },
  { titleSuffix: 'Model Paper 10 (Pre-Board Series II)', subtitle: 'Advanced Board Readiness Test', yearCoverage: '2018–2025 PYQs', difficulty: 'Board Challenger' },
  { titleSuffix: 'Model Paper 11 (Toppers Choice)', subtitle: 'Tricky & High-Scoring PYQ Selection', yearCoverage: '2019–2025 PYQs', difficulty: 'Board Challenger' },
  { titleSuffix: 'Model Paper 12 (Speed Drill Set)', subtitle: 'Ideal for 2½-Hour Timed Practice', yearCoverage: '2016–2025 PYQs', difficulty: 'Moderate-High' },
  { titleSuffix: 'Model Paper 13 (Revision Marathon I)', subtitle: 'Full Coverage Mixed Difficulty Set', yearCoverage: '2015–2025 PYQs', difficulty: 'Standard' },
  { titleSuffix: 'Model Paper 14 (Revision Marathon II)', subtitle: 'Board Final Countdown Practice', yearCoverage: '2019–2025 PYQs', difficulty: 'Board Challenger' },
  { titleSuffix: 'Model Paper 15 (Grand Board Mock)', subtitle: '100% Exam-Hall Final Simulation', yearCoverage: '2015–2025 Master', difficulty: 'Board Challenger' },
];
