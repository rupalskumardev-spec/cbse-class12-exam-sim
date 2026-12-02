import { useCallback, useEffect, useMemo, useState } from 'react';
import { CustomCreatorModal } from './components/CustomCreatorModal';
import { Dashboard } from './components/Dashboard';
import { ExamSimulator } from './components/ExamSimulator';
import { PreExamBriefing } from './components/PreExamBriefing';
import { SolutionReview } from './components/SolutionReview';
import { DEFAULT_SAMPLE_PAPERS } from './data/allPapers';
import { DEFAULT_SUBJECTS } from './data/subjects';
import type { ExamAttempt, SamplePaper, SubjectConfig } from './types/exam';
import {
  loadAttempts,
  loadCustomPapers,
  loadCustomSubjects,
  saveAttempt,
  saveCustomPapers,
  saveCustomSubjects,
} from './utils/storage';

type ScreenState =
  | { view: 'dashboard' }
  | { view: 'briefing'; paper: SamplePaper }
  | {
      view: 'exam';
      paper: SamplePaper;
      attempt: ExamAttempt;
      hidePyqTags: boolean;
      readingSeconds: number;
      rollNumber: string;
    }
  | { view: 'review'; paper: SamplePaper };

export function App() {
  const [customSubjects, setCustomSubjects] = useState<SubjectConfig[]>(() =>
    loadCustomSubjects()
  );
  const [customPapers, setCustomPapers] = useState<SamplePaper[]>(() =>
    loadCustomPapers()
  );
  const [attempts, setAttempts] = useState<Record<string, ExamAttempt>>(() =>
    loadAttempts()
  );

  const allSubjects = useMemo(
    () => [...DEFAULT_SUBJECTS, ...customSubjects],
    [customSubjects]
  );

  const allPapers = useMemo(
    () => [...DEFAULT_SAMPLE_PAPERS, ...customPapers],
    [customPapers]
  );

  const [activeSubjectId, setActiveSubjectId] = useState<string>(DEFAULT_SUBJECTS[0].id);
  const [screen, setScreen] = useState<ScreenState>({ view: 'dashboard' });
  const [creatorModal, setCreatorModal] = useState<'subject' | 'paper' | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen.view]);

  const papersForActiveSubject = useMemo(
    () => allPapers.filter((p) => p.subjectId === activeSubjectId),
    [allPapers, activeSubjectId]
  );

  const getSubjectForPaper = (paper: SamplePaper): SubjectConfig =>
    allSubjects.find((s) => s.id === paper.subjectId) || allSubjects[0];

  const handleAddSubject = (subject: SubjectConfig) => {
    const next = [...customSubjects, subject];
    setCustomSubjects(next);
    saveCustomSubjects(next);
    setActiveSubjectId(subject.id);
  };

  const handleAddPaper = (paper: SamplePaper) => {
    const next = [...customPapers, paper];
    setCustomPapers(next);
    saveCustomPapers(next);
    setActiveSubjectId(paper.subjectId);
  };

  const handleDeleteCustomPaper = (paperId: string) => {
    const next = customPapers.filter((p) => p.id !== paperId);
    setCustomPapers(next);
    saveCustomPapers(next);
  };

  const handleSaveAttempt = useCallback((attempt: ExamAttempt) => {
    saveAttempt(attempt);
    setAttempts((prev) => ({ ...prev, [attempt.paperId]: attempt }));
  }, []);

  const handleSubmitExamFromSim = useCallback(
    (finalAttempt: ExamAttempt) => {
      handleSaveAttempt(finalAttempt);
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
      setScreen((prev) =>
        prev.view === 'exam' ? { view: 'review', paper: prev.paper } : prev
      );
    },
    [handleSaveAttempt]
  );

  const handleStartExamFromBriefing = (
    paper: SamplePaper,
    options: {
      durationMinutes: number;
      includeReadingTime: boolean;
      hidePyqTags: boolean;
      rollNumber: string;
      enterFullscreen: boolean;
    }
  ) => {
    if (options.enterFullscreen) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    }
    const freshAttempt: ExamAttempt = {
      id: `attempt-${paper.id}-${Date.now()}`,
      paperId: paper.id,
      subjectId: paper.subjectId,
      startedAt: Date.now(),
      durationMinutes: options.durationMinutes,
      timeRemainingSeconds: options.durationMinutes * 60,
      responses: {},
      isSubmitted: false,
    };
    handleSaveAttempt(freshAttempt);
    setScreen({
      view: 'exam',
      paper,
      attempt: freshAttempt,
      hidePyqTags: options.hidePyqTags,
      readingSeconds: options.includeReadingTime ? 15 * 60 : 0,
      rollNumber: options.rollNumber || '12648902',
    });
  };

  const handleResumePaper = (paper: SamplePaper) => {
    const existing = attempts[paper.id];
    if (!existing) {
      setScreen({ view: 'briefing', paper });
      return;
    }
    setScreen({
      view: 'exam',
      paper,
      attempt: existing,
      hidePyqTags: true,
      readingSeconds: 0,
      rollNumber: '12648902',
    });
  };

  return (
    <>
      {screen.view === 'dashboard' && (
        <Dashboard
          subjects={allSubjects}
          activeSubjectId={activeSubjectId}
          papersForSubject={papersForActiveSubject}
          allPapersCount={allPapers.length}
          attempts={attempts}
          onSelectSubject={setActiveSubjectId}
          onLaunchPaper={(paper) => setScreen({ view: 'briefing', paper })}
          onResumePaper={handleResumePaper}
          onViewAnswers={(paper) => setScreen({ view: 'review', paper })}
          onOpenAddSubject={() => setCreatorModal('subject')}
          onOpenAddPaper={() => setCreatorModal('paper')}
          onDeleteCustomPaper={handleDeleteCustomPaper}
        />
      )}

      {screen.view === 'briefing' && (
        <PreExamBriefing
          subject={getSubjectForPaper(screen.paper)}
          paper={screen.paper}
          onBack={() => setScreen({ view: 'dashboard' })}
          onStartExam={(opts) => handleStartExamFromBriefing(screen.paper, opts)}
        />
      )}

      {screen.view === 'exam' && (
        <ExamSimulator
          subject={getSubjectForPaper(screen.paper)}
          paper={screen.paper}
          initialAttempt={screen.attempt}
          initialHidePyqTags={screen.hidePyqTags}
          readingTimeSecondsInitial={screen.readingSeconds}
          rollNumber={screen.rollNumber}
          onSaveAttempt={handleSaveAttempt}
          onSubmitExam={handleSubmitExamFromSim}
          onExitToDashboard={() => {
            if (document.fullscreenElement) {
              document.exitFullscreen?.().catch(() => {});
            }
            setAttempts(loadAttempts());
            setScreen({ view: 'dashboard' });
          }}
        />
      )}

      {screen.view === 'review' && (
        <SolutionReview
          subject={getSubjectForPaper(screen.paper)}
          paper={screen.paper}
          attempt={attempts[screen.paper.id]}
          onUpdateAttempt={handleSaveAttempt}
          onRetake={() => setScreen({ view: 'briefing', paper: screen.paper })}
          onBack={() => setScreen({ view: 'dashboard' })}
        />
      )}

      {creatorModal && (
        <CustomCreatorModal
          mode={creatorModal}
          subjects={allSubjects}
          activeSubjectId={activeSubjectId}
          existingPaperCountForSubject={papersForActiveSubject.length}
          onClose={() => setCreatorModal(null)}
          onAddSubject={handleAddSubject}
          onAddPaper={handleAddPaper}
        />
      )}
    </>
  );
}

export default App;
