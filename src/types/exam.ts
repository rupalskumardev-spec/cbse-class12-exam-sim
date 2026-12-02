export type QuestionType = 'mcq' | 'assertion' | 'short' | 'case' | 'long';

export interface SubQuestion {
  id: string;
  label: string;
  prompt: string;
  marks: number;
  options?: string[];
  correctOptionIndex?: number;
  answer: string;
}

export interface QuestionVariant {
  prompt: string;
  contextBox?: string; // Passage, Case Study, Balance Sheet, Table, or Data
  codeSnippet?: string; // Python / SQL / Output code block
  options?: string[];
  correctOptionIndex?: number;
  subQuestions?: SubQuestion[];
  solution: string;
  markingPoints: string[];
  pyqTag?: string;
}

export interface ExamQuestion {
  id: string;
  number: number;
  section: string;
  marks: number;
  type: QuestionType;
  chapter: string;
  pyqTag: string;
  primary: QuestionVariant;
  orChoice?: QuestionVariant;
}

export interface SectionInfo {
  name: string;
  title: string;
  instructions: string;
}

export interface SamplePaper {
  id: string;
  subjectId: string;
  paperNumber: number;
  title: string;
  subtitle: string;
  yearCoverage: string;
  difficulty: 'Standard' | 'Moderate-High' | 'Board Challenger';
  maxMarks: number;
  recommendedMinutes: number;
  generalInstructions: string[];
  sections: SectionInfo[];
  questions: ExamQuestion[];
  isCustom?: boolean;
}

export interface SubjectConfig {
  id: string;
  name: string;
  code: string;
  maxMarks: number;
  defaultDurationMinutes: number;
  tagline: string;
  accentColor: string; // tailwind/hex token
  badgeText: string;
  isCustom?: boolean;
}

export type QuestionStatus =
  | 'not_visited'
  | 'not_answered'
  | 'answered'
  | 'marked'
  | 'answered_marked';

export interface StudentResponse {
  selectedVariant: 'primary' | 'or';
  selectedOption?: number;
  subMcqAnswers?: Record<string, number>;
  writtenAnswer?: string;
  status: QuestionStatus;
  selfAwardedMarks?: number;
}

export interface ExamAttempt {
  id: string;
  paperId: string;
  subjectId: string;
  startedAt: number;
  submittedAt?: number;
  durationMinutes: number;
  timeRemainingSeconds: number;
  responses: Record<string, StudentResponse>;
  isSubmitted: boolean;
}
