import { useCallback, useEffect, useMemo, useState } from 'react';
import { CustomCreatorModal } from './components/CustomCreatorModal';
import { Dashboard } from './components/Dashboard';
import { ExamSimulator } from './components/ExamSimulator';
import { PdfAndAiModal } from './components/PdfAndAiModal';
import { PreExamBriefing } from './components/PreExamBriefing';
import { SolutionReview } from './components/SolutionReview';
import { DEFAULT_SAMPLE_PAPERS } from './data/allPapers';
import { DEFAULT_CATEGORIES, DEFAULT_SUBJECTS } from './data/subjects';
import type {
  AiSettings,
  ExamAttempt,
  ExamCategory,
  SamplePaper,
  SubjectConfig,
} from './types/exam';
import {
  loadAiSettings,
  loadAttempts,
  loadCustomCategories,
  loadCustomPapers,
  loadCustomStreams,
  loadCustomSubjects,
  saveAiSettings,
  saveAttempt,
  saveCustomCategories,
  saveCustomPapers,
  saveCustomStreams,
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
  const [customCategories, setCustomCategories] = useState<ExamCategory[]>(() =>
    loadCustomCategories()
  );
  const [customStreams, setCustomStreams] = useState<
    Record<string, Array<{ id: string; name: string; isCustom?: boolean }>>
  >(() => loadCustomStreams());
  const [customSubjects, setCustomSubjects] = useState<SubjectConfig[]>(() =>
    loadCustomSubjects()
  );
  const [customPapers, setCustomPapers] = useState<SamplePaper[]>(() =>
    loadCustomPapers()
  );
  const [attempts, setAttempts] = useState<Record<string, ExamAttempt>>(() =>
    loadAttempts()
  );
  const [aiSettings, setAiSettings] = useState<AiSettings>(() => loadAiSettings());

  const allCategories = useMemo(() => {
    const merged = [...DEFAULT_CATEGORIES, ...customCategories];
    return merged.map((cat) => {
      const extraStreams = customStreams[cat.id] || [];
      return {
        ...cat,
        streams: [...cat.streams, ...extraStreams],
      };
    });
  }, [customCategories, customStreams]);

  const allSubjects = useMemo(
    () => [...DEFAULT_SUBJECTS, ...customSubjects],
    [customSubjects]
  );

  const allPapers = useMemo(
    () => [...DEFAULT_SAMPLE_PAPERS, ...customPapers],
    [customPapers]
  );

  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    DEFAULT_CATEGORIES[0].id
  );
  const [activeStreamId, setActiveStreamId] = useState<string>(
    DEFAULT_CATEGORIES[0].streams[0].id
  );
  const [activeSubjectId, setActiveSubjectId] = useState<string>(
    DEFAULT_SUBJECTS[0].id
  );

  const [screen, setScreen] = useState<ScreenState>({ view: 'dashboard' });
  const [creatorModal, setCreatorModal] = useState<
    'category' | 'stream' | 'subject' | 'paper' | null
  >(null);
  const [pdfAiModalTab, setPdfAiModalTab] = useState<'pdf' | 'ai' | 'settings' | null>(
    null
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen.view]);

  const subjectsInActiveStream = useMemo(
    () =>
      allSubjects.filter(
        (s) => s.categoryId === activeCategoryId && s.streamId === activeStreamId
      ),
    [allSubjects, activeCategoryId, activeStreamId]
  );

  const effectiveActiveSubjectId = useMemo(() => {
    if (subjectsInActiveStream.some((s) => s.id === activeSubjectId)) {
      return activeSubjectId;
    }
    return subjectsInActiveStream[0]?.id || '';
  }, [subjectsInActiveStream, activeSubjectId]);

  const papersForActiveSubject = useMemo(
    () => allPapers.filter((p) => p.subjectId === effectiveActiveSubjectId),
    [allPapers, effectiveActiveSubjectId]
  );

  const getSubjectForPaper = (paper: SamplePaper): SubjectConfig =>
    allSubjects.find((s) => s.id === paper.subjectId) || allSubjects[0];

  const handleSelectCategory = (categoryId: string) => {
    setActiveCategoryId(categoryId);
    const cat = allCategories.find((c) => c.id === categoryId);
    const firstStreamId = cat?.streams[0]?.id || '';
    setActiveStreamId(firstStreamId);
    const firstSub = allSubjects.find(
      (s) => s.categoryId === categoryId && s.streamId === firstStreamId
    );
    if (firstSub) setActiveSubjectId(firstSub.id);
  };

  const handleSelectStream = (streamId: string) => {
    setActiveStreamId(streamId);
    const firstSub = allSubjects.find(
      (s) => s.categoryId === activeCategoryId && s.streamId === streamId
    );
    if (firstSub) setActiveSubjectId(firstSub.id);
  };

  const handleAddCategory = (category: ExamCategory) => {
    const next = [...customCategories, category];
    setCustomCategories(next);
    saveCustomCategories(next);
    setActiveCategoryId(category.id);
    setActiveStreamId(category.streams[0]?.id || '');
  };

  const handleAddStream = (categoryId: string, streamName: string) => {
    const streamId = `stream-${streamName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
    const prevList = customStreams[categoryId] || [];
    const next = {
      ...customStreams,
      [categoryId]: [...prevList, { id: streamId, name: streamName, isCustom: true }],
    };
    setCustomStreams(next);
    saveCustomStreams(next);
    setActiveCategoryId(categoryId);
    setActiveStreamId(streamId);
  };

  const handleAddSubject = (subject: SubjectConfig) => {
    const next = [...customSubjects, subject];
    setCustomSubjects(next);
    saveCustomSubjects(next);
    setActiveCategoryId(subject.categoryId);
    setActiveStreamId(subject.streamId);
    setActiveSubjectId(subject.id);
  };

  const handleAddPaper = (paper: SamplePaper, launchNow = false) => {
    const next = [...customPapers, paper];
    setCustomPapers(next);
    saveCustomPapers(next);
    const sub = allSubjects.find((s) => s.id === paper.subjectId);
    if (sub) {
      setActiveCategoryId(sub.categoryId);
      setActiveStreamId(sub.streamId);
      setActiveSubjectId(sub.id);
    }
    if (launchNow) {
      setScreen({ view: 'briefing', paper });
    }
  };

  const handleDeleteCustomPaper = (paperId: string) => {
    const next = customPapers.filter((p) => p.id !== paperId);
    setCustomPapers(next);
    saveCustomPapers(next);
  };

  const handleSaveAiSettings = (settings: AiSettings) => {
    setAiSettings(settings);
    saveAiSettings(settings);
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
          categories={allCategories}
          activeCategoryId={activeCategoryId}
          activeStreamId={activeStreamId}
          subjectsInStream={subjectsInActiveStream}
          activeSubjectId={effectiveActiveSubjectId}
          papersForSubject={papersForActiveSubject}
          allPapersCount={allPapers.length}
          allSubjectsCount={allSubjects.length}
          attempts={attempts}
          aiSettings={aiSettings}
          onSelectCategory={handleSelectCategory}
          onSelectStream={handleSelectStream}
          onSelectSubject={setActiveSubjectId}
          onLaunchPaper={(paper) => setScreen({ view: 'briefing', paper })}
          onResumePaper={handleResumePaper}
          onViewAnswers={(paper) => setScreen({ view: 'review', paper })}
          onOpenAddCategory={() => setCreatorModal('category')}
          onOpenAddStream={() => setCreatorModal('stream')}
          onOpenAddSubject={() => setCreatorModal('subject')}
          onOpenAddPaperManual={() => setCreatorModal('paper')}
          onOpenPdfOrAi={(tab) => setPdfAiModalTab(tab)}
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
          categories={allCategories}
          activeCategoryId={activeCategoryId}
          activeStreamId={activeStreamId}
          subjects={allSubjects}
          activeSubjectId={effectiveActiveSubjectId}
          existingPaperCountForSubject={papersForActiveSubject.length}
          onClose={() => setCreatorModal(null)}
          onAddCategory={handleAddCategory}
          onAddStream={handleAddStream}
          onAddSubject={handleAddSubject}
          onAddPaper={(paper) => handleAddPaper(paper, false)}
        />
      )}

      {pdfAiModalTab && (
        <PdfAndAiModal
          initialTab={pdfAiModalTab}
          categories={allCategories}
          subjects={allSubjects}
          activeSubjectId={effectiveActiveSubjectId}
          aiSettings={aiSettings}
          existingPapers={allPapers}
          onSaveAiSettings={handleSaveAiSettings}
          onSavePaper={(paper, launchNow) => handleAddPaper(paper, launchNow)}
          onClose={() => setPdfAiModalTab(null)}
        />
      )}
    </>
  );
}

export default App;
