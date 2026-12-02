import type { ExamAttempt, SamplePaper, SubjectConfig } from '../types/exam';

const KEYS = {
  CUSTOM_SUBJECTS: 'cbse12_custom_subjects_v1',
  CUSTOM_PAPERS: 'cbse12_custom_papers_v1',
  ATTEMPTS: 'cbse12_exam_attempts_v1',
};

export function loadCustomSubjects(): SubjectConfig[] {
  try {
    const raw = localStorage.getItem(KEYS.CUSTOM_SUBJECTS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomSubjects(subjects: SubjectConfig[]): void {
  localStorage.setItem(KEYS.CUSTOM_SUBJECTS, JSON.stringify(subjects));
}

export function loadCustomPapers(): SamplePaper[] {
  try {
    const raw = localStorage.getItem(KEYS.CUSTOM_PAPERS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomPapers(papers: SamplePaper[]): void {
  localStorage.setItem(KEYS.CUSTOM_PAPERS, JSON.stringify(papers));
}

export function loadAttempts(): Record<string, ExamAttempt> {
  try {
    const raw = localStorage.getItem(KEYS.ATTEMPTS);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveAttempt(attempt: ExamAttempt): void {
  const all = loadAttempts();
  all[attempt.paperId] = attempt;
  localStorage.setItem(KEYS.ATTEMPTS, JSON.stringify(all));
}

export function deleteAttempt(paperId: string): void {
  const all = loadAttempts();
  delete all[paperId];
  localStorage.setItem(KEYS.ATTEMPTS, JSON.stringify(all));
}

export function formatDurationHMS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
}
