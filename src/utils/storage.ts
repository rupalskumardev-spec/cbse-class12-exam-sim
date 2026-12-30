import type {
  AiSettings,
  ExamAttempt,
  ExamCategory,
  SamplePaper,
  SubjectConfig,
} from '../types/exam';

const KEYS = {
  CUSTOM_CATEGORIES: 'exam_sim_custom_categories_v1',
  CUSTOM_STREAMS: 'exam_sim_custom_streams_v1',
  CUSTOM_SUBJECTS: 'cbse12_custom_subjects_v1',
  CUSTOM_PAPERS: 'cbse12_custom_papers_v1',
  ATTEMPTS: 'cbse12_exam_attempts_v1',
  AI_SETTINGS: 'exam_sim_ai_settings_v1',
};

export function loadCustomCategories(): ExamCategory[] {
  try {
    const raw = localStorage.getItem(KEYS.CUSTOM_CATEGORIES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomCategories(cats: ExamCategory[]): void {
  localStorage.setItem(KEYS.CUSTOM_CATEGORIES, JSON.stringify(cats));
}

export function loadCustomStreams(): Record<string, Array<{ id: string; name: string; isCustom?: boolean }>> {
  try {
    const raw = localStorage.getItem(KEYS.CUSTOM_STREAMS);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveCustomStreams(
  map: Record<string, Array<{ id: string; name: string; isCustom?: boolean }>>
): void {
  localStorage.setItem(KEYS.CUSTOM_STREAMS, JSON.stringify(map));
}

export function loadCustomSubjects(): SubjectConfig[] {
  try {
    const raw = localStorage.getItem(KEYS.CUSTOM_SUBJECTS);
    if (!raw) return [];
    const parsed: SubjectConfig[] = JSON.parse(raw);
    return parsed.map((s) => ({
      ...s,
      categoryId: s.categoryId || 'class-12',
      streamId: s.streamId || 'commerce',
    }));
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

export function loadAiSettings(): AiSettings {
  try {
    const raw = localStorage.getItem(KEYS.AI_SETTINGS);
    return raw
      ? JSON.parse(raw)
      : { provider: 'gemini', apiKey: '', model: 'gemini-2.5-flash' };
  } catch {
    return { provider: 'gemini', apiKey: '', model: 'gemini-2.5-flash' };
  }
}

export function saveAiSettings(settings: AiSettings): void {
  localStorage.setItem(KEYS.AI_SETTINGS, JSON.stringify(settings));
}

export function formatDurationHMS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
}
