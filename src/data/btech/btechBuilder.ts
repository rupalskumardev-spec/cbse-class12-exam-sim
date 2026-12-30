import type { ExamQuestion, SamplePaper } from '../../types/exam';

export interface BtechPartSpec {
  label: '(a)' | '(b)' | '(c)' | '(d)';
  prompt: string;
  marks: number;
  answer: string;
}

export interface BtechUnitSpec {
  unitTitle: string;
  parts: BtechPartSpec[];
}

export interface BtechPaperSpec {
  paperNumber: number;
  focusSubtitle: string;
  units: BtechUnitSpec[];
}

export function buildCsvtuPaper(params: {
  idPrefix: string;
  subjectId: string;
  subjectTitle: string;
  code: string;
  maxMarks: 100 | 50;
  minPassMarks: 35 | 17;
  patternType: '4_8_8' | '2_4_4' | 'any_two_5';
  spec: BtechPaperSpec;
}): SamplePaper {
  const { idPrefix, subjectId, subjectTitle, code, maxMarks, minPassMarks, patternType, spec } =
    params;
  const paperId = `${idPrefix}-paper-${spec.paperNumber}`;
  const unitMarks = maxMarks / 5;

  const unitInstruction =
    patternType === '4_8_8'
      ? 'Attempt Part (a) compulsory [4 Marks] and ANY TWO parts from (b), (c), and (d) [8 Marks each].'
      : patternType === '2_4_4'
      ? 'Attempt Part (a) compulsory [2 Marks] and ANY TWO parts from (b), (c), and (d) [4 Marks each].'
      : 'Attempt ANY TWO questions out of (a), (b), and (c) [5 Marks each].';

  const questions: ExamQuestion[] = spec.units.map((u, uIdx) => ({
    id: `${paperId}-q${uIdx + 1}`,
    number: uIdx + 1,
    section: u.unitTitle,
    marks: unitMarks,
    type: 'long',
    chapter: u.unitTitle,
    pyqTag: `CSVTU NEP 2025–26 • Paper ${spec.paperNumber}`,
    primary: {
      prompt: `${u.unitTitle}\nInstruction: ${unitInstruction}`,
      subQuestions: u.parts.map((pt, pIdx) => ({
        id: `${paperId}-u${uIdx + 1}-p${pIdx + 1}`,
        label: pt.label,
        prompt: pt.prompt,
        marks: pt.marks,
        answer: pt.answer,
      })),
      solution: u.parts
        .map((pt) => `${pt.label} [${pt.marks}M]: ${pt.answer}`)
        .join('\n\n'),
      markingPoints:
        patternType === '4_8_8'
          ? ['Part (a) compulsory = 4 Marks', 'Any two from (b), (c), (d) = 2 × 8 = 16 Marks', 'Unit Total = 20 Marks']
          : patternType === '2_4_4'
          ? ['Part (a) compulsory = 2 Marks', 'Any two from (b), (c), (d) = 2 × 4 = 8 Marks', 'Unit Total = 10 Marks']
          : ['Any two from (a), (b), (c) = 2 × 5 = 10 Marks', 'Unit Total = 10 Marks'],
    },
  }));

  const generalNote =
    patternType === '4_8_8'
      ? 'Attempt all five units. Part (a) of each unit is compulsory (4 marks). Attempt any two parts from (b), (c), and (d) (8 marks each).'
      : patternType === '2_4_4'
      ? 'Attempt all five units. Part (a) of each unit is compulsory (2 marks). Attempt any two parts from (b), (c), and (d) (4 marks each).'
      : 'Attempt any two questions out of the three questions in each unit. All questions carry equal marks (5 marks each).';

  return {
    id: paperId,
    subjectId,
    paperNumber: spec.paperNumber,
    title: `${subjectTitle} — Sample Paper ${spec.paperNumber}`,
    subtitle: `${spec.focusSubtitle} • CSVTU (${code})`,
    yearCoverage: 'CSVTU NEP 2025–26',
    difficulty: spec.paperNumber >= 4 ? 'Board Challenger' : spec.paperNumber >= 2 ? 'Moderate-High' : 'Standard',
    maxMarks,
    recommendedMinutes: 180,
    sourceTag: 'Builtin PYQ',
    generalInstructions: [
      `Chhattisgarh Swami Vivekanand Technical University, Bhilai (CG) — Code: ${code}`,
      `Time Allowed: 3 Hours | Maximum Marks: ${maxMarks} | Minimum Pass Marks: ${minPassMarks}`,
      generalNote,
      'Draw neat labeled diagrams wherever required.',
    ],
    sections: spec.units.map((u) => ({
      name: u.unitTitle,
      title: u.unitTitle,
      instructions: `${unitMarks} Marks`,
    })),
    questions,
  };
}
