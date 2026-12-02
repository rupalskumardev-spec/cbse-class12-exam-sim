import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  FileText,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Send,
  Sparkles,
} from 'lucide-react';
import type {
  ExamAttempt,
  ExamQuestion,
  QuestionStatus,
  SamplePaper,
  StudentResponse,
  SubjectConfig,
} from '../types/exam';
import { formatDurationHMS } from '../utils/storage';
import { isQuestionAttempted } from '../utils/scoring';

interface ExamSimulatorProps {
  subject: SubjectConfig;
  paper: SamplePaper;
  initialAttempt: ExamAttempt;
  initialHidePyqTags: boolean;
  readingTimeSecondsInitial: number;
  rollNumber: string;
  onSaveAttempt: (attempt: ExamAttempt) => void;
  onSubmitExam: (attempt: ExamAttempt) => void;
  onExitToDashboard: () => void;
}

export const ExamSimulator: React.FC<ExamSimulatorProps> = ({
  subject,
  paper,
  initialAttempt,
  initialHidePyqTags,
  readingTimeSecondsInitial,
  rollNumber,
  onSaveAttempt,
  onSubmitExam,
  onExitToDashboard,
}) => {
  const [attempt, setAttempt] = useState<ExamAttempt>(() => {
    const firstQ = paper.questions[0];
    if (firstQ && !initialAttempt.responses[firstQ.id]) {
      return {
        ...initialAttempt,
        responses: {
          ...initialAttempt.responses,
          [firstQ.id]: { selectedVariant: 'primary', status: 'not_answered' },
        },
      };
    }
    return initialAttempt;
  });
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'cbt' | 'paper'>('cbt');
  const [hidePyqTags, setHidePyqTags] = useState<boolean>(initialHidePyqTags);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [readingSecondsLeft, setReadingSecondsLeft] = useState<number>(readingTimeSecondsInitial);
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(!!document.fullscreenElement);

  const currentQuestion = paper.questions[currentIdx];

  const navigateToIndex = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(paper.questions.length - 1, nextIdx));
    setCurrentIdx(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const targetQ = paper.questions[clamped];
    if (targetQ) {
      setAttempt((prev) => {
        if (prev.responses[targetQ.id]) return prev;
        return {
          ...prev,
          responses: {
            ...prev.responses,
            [targetQ.id]: { selectedVariant: 'primary', status: 'not_answered' },
          },
        };
      });
    }
  };

  // Persist attempt changes safely: always write to localStorage, and sync parent state when responses/submission change
  const responseSignature = JSON.stringify(attempt.responses);
  useEffect(() => {
    onSaveAttempt(attempt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [responseSignature, attempt.isSubmitted]);

  useEffect(() => {
    if (attempt.timeRemainingSeconds % 5 === 0) {
      onSaveAttempt(attempt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt.timeRemainingSeconds]);

  // Countdown tick (reading time first if > 0, then exam writing clock)
  useEffect(() => {
    if (isPaused || attempt.isSubmitted) return;
    const timer = window.setInterval(() => {
      if (readingSecondsLeft > 0) {
        setReadingSecondsLeft((r) => Math.max(0, r - 1));
        return;
      }
      setAttempt((prev) => {
        if (prev.timeRemainingSeconds <= 1) {
          return {
            ...prev,
            timeRemainingSeconds: 0,
            isSubmitted: true,
            submittedAt: Date.now(),
          };
        }
        return { ...prev, timeRemainingSeconds: prev.timeRemainingSeconds - 1 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPaused, readingSecondsLeft, attempt.isSubmitted]);

  // Auto-transition to review when timer hits 0 and marks attempt submitted
  useEffect(() => {
    if (attempt.isSubmitted) {
      onSubmitExam(attempt);
    }
  }, [attempt.isSubmitted, attempt, onSubmitExam]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Ignore if blocked by browser
    }
  };

  const updateResponse = (
    q: ExamQuestion,
    updater: (prev: StudentResponse) => StudentResponse
  ) => {
    setAttempt((prev) => {
      const current = prev.responses[q.id] || {
        selectedVariant: 'primary',
        status: 'not_answered',
      };
      const next = updater(current);
      const hasContent = isQuestionAttempted(q, next);
      const isMarked = current.status === 'marked' || current.status === 'answered_marked';
      const autoStatus: QuestionStatus = hasContent
        ? isMarked
          ? 'answered_marked'
          : 'answered'
        : isMarked
        ? 'marked'
        : 'not_answered';

      const finalized: StudentResponse = { ...next, status: autoStatus };
      return {
        ...prev,
        responses: { ...prev.responses, [q.id]: finalized },
      };
    });
  };

  const handleClearResponse = (q: ExamQuestion) => {
    setAttempt((prev) => ({
      ...prev,
      responses: {
        ...prev.responses,
        [q.id]: { selectedVariant: 'primary', status: 'not_answered' },
      },
    }));
  };

  const handleToggleMark = (q: ExamQuestion) => {
    setAttempt((prev) => {
      const current = prev.responses[q.id] || {
        selectedVariant: 'primary',
        status: 'not_answered',
      };
      const hasContent = isQuestionAttempted(q, current);
      const currentlyMarked = current.status === 'marked' || current.status === 'answered_marked';
      const nextStatus: QuestionStatus = currentlyMarked
        ? hasContent
          ? 'answered'
          : 'not_answered'
        : hasContent
        ? 'answered_marked'
        : 'marked';
      return {
        ...prev,
        responses: { ...prev.responses, [q.id]: { ...current, status: nextStatus } },
      };
    });
  };

  const stats = useMemo(() => {
    let answered = 0;
    let marked = 0;
    let notAnswered = 0;
    let notVisited = 0;
    for (const q of paper.questions) {
      const r = attempt.responses[q.id];
      if (!r || r.status === 'not_visited') notVisited++;
      else if (r.status === 'answered') answered++;
      else if (r.status === 'marked' || r.status === 'answered_marked') marked++;
      else notAnswered++;
    }
    return { answered, marked, notAnswered, notVisited };
  }, [paper.questions, attempt.responses]);

  const timeWarning =
    readingSecondsLeft === 0 && attempt.timeRemainingSeconds <= 300
      ? 'critical'
      : readingSecondsLeft === 0 && attempt.timeRemainingSeconds <= 900
      ? 'low'
      : 'normal';

  const confirmFinalSubmit = () => {
    const finalAttempt: ExamAttempt = {
      ...attempt,
      isSubmitted: true,
      submittedAt: Date.now(),
    };
    onSaveAttempt(finalAttempt);
    onSubmitExam(finalAttempt);
  };

  const renderQuestionInteractive = (q: ExamQuestion, compact = false) => {
    const resp = attempt.responses[q.id] || {
      selectedVariant: 'primary',
      status: 'not_answered',
    };
    const activeVariant =
      resp.selectedVariant === 'or' && q.orChoice ? q.orChoice : q.primary;
    const isMarked = resp.status === 'marked' || resp.status === 'answered_marked';

    return (
      <div
        key={q.id}
        className={`bg-white border border-slate-200 rounded-xl shadow-sm ${
          compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
        }`}
      >
        {/* Question Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center justify-center px-3 py-1 rounded-lg bg-slate-900 text-white font-bold text-sm">
              Q{q.number}
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
              {q.section}
            </span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700">
              {q.marks} {q.marks === 1 ? 'Mark' : 'Marks'}
            </span>
            {!hidePyqTags && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                <Sparkles className="w-3 h-3" />
                {q.pyqTag}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {!hidePyqTags && (
              <span className="text-[11px] text-slate-500 font-medium">{q.chapter}</span>
            )}
            <button
              type="button"
              onClick={() => handleToggleMark(q)}
              className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg border transition cursor-pointer ${
                isMarked
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              {isMarked ? 'Marked' : 'Mark Review'}
            </button>
          </div>
        </div>

        {/* Internal OR Switcher */}
        {q.orChoice && (
          <div className="mt-4 flex flex-wrap items-center gap-2 bg-amber-50/70 border border-amber-200 rounded-lg p-2.5">
            <span className="text-xs font-bold text-amber-900 uppercase tracking-wider px-1">
              Internal Choice (Attempt Any One):
            </span>
            <button
              type="button"
              onClick={() =>
                updateResponse(q, (prev) => ({
                  ...prev,
                  selectedVariant: 'primary',
                  selectedOption: undefined,
                }))
              }
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition cursor-pointer ${
                resp.selectedVariant === 'primary'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              Option A (Main)
            </button>
            <span className="text-xs font-bold text-amber-800">OR</span>
            <button
              type="button"
              onClick={() =>
                updateResponse(q, (prev) => ({
                  ...prev,
                  selectedVariant: 'or',
                  selectedOption: undefined,
                }))
              }
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition cursor-pointer ${
                resp.selectedVariant === 'or'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              Option B (OR Choice)
            </button>
          </div>
        )}

        {/* Question Prompt */}
        <div className="mt-5 space-y-4">
          <div className="exam-paper-serif text-[16px] sm:text-[17px] leading-relaxed text-slate-900 whitespace-pre-line">
            {activeVariant.prompt}
          </div>

          {activeVariant.contextBox && (
            <div className="bg-slate-50 border-l-4 border-slate-700 rounded-r-lg p-4 text-sm leading-relaxed text-slate-800 whitespace-pre-line font-serif">
              {activeVariant.contextBox}
            </div>
          )}

          {activeVariant.codeSnippet && (
            <pre className="code-mono bg-slate-900 text-emerald-300 rounded-xl p-4 text-xs sm:text-sm overflow-x-auto leading-relaxed">
              <code>{activeVariant.codeSnippet}</code>
            </pre>
          )}

          {/* Pure MCQ Options */}
          {activeVariant.options && !activeVariant.subQuestions?.length && (
            <div className="space-y-2.5 pt-2">
              {activeVariant.options.map((opt, idx) => {
                const isSelected = resp.selectedOption === idx;
                const letter = String.fromCharCode(65 + idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      updateResponse(q, (prev) => ({ ...prev, selectedOption: idx }))
                    }
                    className={`w-full flex items-start gap-3.5 p-3.5 rounded-xl border-2 text-left transition cursor-pointer ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/70'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm sm:text-[15px] text-slate-800 leading-snug">
                      {opt}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Sub-questions (Case Studies / English Reading & Literature) */}
          {activeVariant.subQuestions && activeVariant.subQuestions.length > 0 && (
            <div className="space-y-4 pt-2 border-t border-slate-100">
              {activeVariant.subQuestions.map((sq) => {
                const selectedSubOpt = resp.subMcqAnswers?.[sq.id];
                return (
                  <div key={sq.id} className="bg-slate-50/80 border border-slate-200 rounded-xl p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <p className="text-sm font-medium text-slate-900">
                        <span className="font-bold mr-1.5">{sq.label}</span>
                        {sq.prompt}
                      </p>
                      <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded shrink-0">
                        {sq.marks}M
                      </span>
                    </div>

                    {sq.options ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                        {sq.options.map((opt, oIdx) => {
                          const active = selectedSubOpt === oIdx;
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() =>
                                updateResponse(q, (prev) => ({
                                  ...prev,
                                  subMcqAnswers: { ...(prev.subMcqAnswers || {}), [sq.id]: oIdx },
                                }))
                              }
                              className={`flex items-center gap-2 p-2.5 rounded-lg border text-left text-xs sm:text-sm transition cursor-pointer ${
                                active
                                  ? 'border-indigo-600 bg-indigo-50 font-semibold text-indigo-950'
                                  : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                              }`}
                            >
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                                  active ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                                }`}
                              >
                                {String.fromCharCode(65 + oIdx)}
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          )}

          {/* Subjective Answer Sheet Box */}
          {(!activeVariant.options || (activeVariant.subQuestions && activeVariant.subQuestions.some((s) => !s.options))) && (
            <div className="pt-3">
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Your Answer Sheet / Rough Working Pad
                </label>
                <span className="text-[11px] text-slate-500">
                  Words:{' '}
                  {(resp.writtenAnswer || '')
                    .trim()
                    .split(/\s+/)
                    .filter(Boolean).length}{' '}
                  • (Writing on physical paper? Leave notes or blank & self-evaluate after submit)
                </span>
              </div>
              <textarea
                rows={q.marks >= 5 ? 7 : 4}
                value={resp.writtenAnswer || ''}
                onChange={(e) =>
                  updateResponse(q, (prev) => ({ ...prev, writtenAnswer: e.target.value }))
                }
                placeholder="Write your answer, key points, journal entries, Python/SQL code, or working notes here..."
                className="w-full rounded-xl border border-slate-300 bg-amber-50/20 px-4 py-3 text-sm text-slate-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Top Exam Hall Header */}
      <header className="sticky top-0 z-30 bg-slate-900 text-white shadow-md">
        <div className="max-w-[1440px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onExitToDashboard}
              className="text-xs font-medium px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
            >
              Save & Exit
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base font-bold">{subject.name}</span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  Code {subject.code} • Roll {rollNumber}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                {paper.title} • Max Marks: {paper.maxMarks}
              </p>
            </div>
          </div>

          {/* Center Live Clock */}
          <div className="flex items-center gap-2">
            {readingSecondsLeft > 0 ? (
              <div className="flex items-center gap-2 bg-amber-500 text-slate-950 px-3.5 py-1.5 rounded-xl font-bold text-sm">
                <Clock className="w-4 h-4" />
                <span>Reading Time: {formatDurationHMS(readingSecondsLeft)}</span>
                <button
                  onClick={() => setReadingSecondsLeft(0)}
                  className="ml-2 text-xs underline hover:no-underline cursor-pointer"
                >
                  Start Writing
                </button>
              </div>
            ) : (
              <div
                className={`flex items-center gap-2 px-4 py-1.5 rounded-xl font-mono font-bold text-base border ${
                  timeWarning === 'critical'
                    ? 'bg-red-600 border-red-400 text-white animate-pulse'
                    : timeWarning === 'low'
                    ? 'bg-amber-500 border-amber-300 text-slate-950'
                    : 'bg-slate-800 border-slate-700 text-emerald-400'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{formatDurationHMS(attempt.timeRemainingSeconds)}</span>
              </div>
            )}

            <button
              onClick={() => setIsPaused((p) => !p)}
              title={isPaused ? 'Resume Timer' : 'Pause Timer'}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
            >
              {isPaused ? <Play className="w-4 h-4 text-emerald-400" /> : <Pause className="w-4 h-4" />}
            </button>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <div className="hidden md:flex bg-slate-800 rounded-lg p-0.5 text-xs">
              <button
                onClick={() => setViewMode('cbt')}
                className={`px-2.5 py-1.5 rounded-md flex items-center gap-1.5 font-medium cursor-pointer ${
                  viewMode === 'cbt' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                CBT View
              </button>
              <button
                onClick={() => setViewMode('paper')}
                className={`px-2.5 py-1.5 rounded-md flex items-center gap-1.5 font-medium cursor-pointer ${
                  viewMode === 'paper' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Full Board Paper
              </button>
            </div>

            <button
              onClick={() => setHidePyqTags((h) => !h)}
              title="Toggle PYQ Frequency Tags"
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
            >
              {hidePyqTags ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5 text-amber-400" />}
              <span className="hidden sm:inline">{hidePyqTags ? 'Blind Mode' : 'PYQ Tags On'}</span>
            </button>

            <button
              onClick={toggleFullscreen}
              title="Toggle Fullscreen"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setShowSubmitModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Submit Exam
            </button>
          </div>
        </div>

        {/* Paused Overlay Banner */}
        {isPaused && (
          <div className="bg-amber-500 text-slate-950 text-center py-1.5 text-xs font-bold">
            EXAM TIMER PAUSED — Click Play to resume your board examination.
          </div>
        )}
      </header>

      {/* Main Content */}
      {viewMode === 'cbt' ? (
        <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Question Workspace */}
          <div className="lg:col-span-8 xl:col-span-9 flex flex-col justify-between gap-4">
            {currentQuestion && renderQuestionInteractive(currentQuestion)}

            {/* Bottom Navigation Bar */}
            <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => navigateToIndex(currentIdx - 1)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => handleClearResponse(currentQuestion)}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Clear Response
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleToggleMark(currentQuestion);
                    if (currentIdx < paper.questions.length - 1) navigateToIndex(currentIdx + 1);
                  }}
                  className="px-3.5 py-2 rounded-lg bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100 text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  Mark & Next
                </button>
                {currentIdx < paper.questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => navigateToIndex(currentIdx + 1)}
                    className="inline-flex items-center gap-1 px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    Save & Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowSubmitModal(true)}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    Finish & Submit
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Question Palette */}
          <aside className="lg:col-span-4 xl:col-span-3 space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm lg:sticky lg:top-24">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                Question Palette ({paper.questions.length} Qs)
              </h3>

              {/* Legend */}
              <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 pb-3 mb-3 border-b border-slate-100">
                <div className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded bg-emerald-500 inline-block" />
                  Answered ({stats.answered})
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded bg-rose-500 inline-block" />
                  Unanswered ({stats.notAnswered})
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded bg-purple-600 inline-block" />
                  Marked ({stats.marked})
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded bg-slate-200 inline-block" />
                  Not Visited ({stats.notVisited})
                </div>
              </div>

              {/* Section-wise Question Buttons */}
              <div className="max-h-[420px] overflow-y-auto pr-1 space-y-3">
                {paper.sections.map((sec) => {
                  const secQs = paper.questions.filter((q) => q.section === sec.name);
                  return (
                    <div key={sec.name}>
                      <p className="text-[11px] font-bold text-slate-500 mb-1.5">{sec.name}</p>
                      <div className="grid grid-cols-6 gap-1.5">
                        {secQs.map((q) => {
                          const qIdx = paper.questions.findIndex((item) => item.id === q.id);
                          const r = attempt.responses[q.id];
                          const isCurr = qIdx === currentIdx;
                          let bg = 'bg-slate-100 text-slate-700 hover:bg-slate-200';
                          if (r?.status === 'answered') bg = 'bg-emerald-500 text-white';
                          else if (r?.status === 'marked' || r?.status === 'answered_marked')
                            bg = 'bg-purple-600 text-white';
                          else if (r?.status === 'not_answered') bg = 'bg-rose-500 text-white';

                          return (
                            <button
                              key={q.id}
                              type="button"
                              onClick={() => navigateToIndex(qIdx)}
                              className={`h-8 rounded-lg text-xs font-bold transition cursor-pointer ${bg} ${
                                isCurr ? 'ring-2 ring-offset-1 ring-slate-900' : ''
                              }`}
                            >
                              {q.number}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      ) : (
        /* Full Printed CBSE Board Paper View */
        <div className="max-w-4xl w-full mx-auto px-4 py-8 space-y-6">
          <div className="bg-white border-2 border-slate-800 rounded-xl p-6 text-center exam-paper-serif shadow-sm">
            <p className="text-xs font-sans uppercase tracking-widest text-slate-500">
              CBSE Class XII Board Simulation • Roll No: {rollNumber}
            </p>
            <h2 className="text-2xl font-bold uppercase mt-1">{subject.name} (Code {subject.code})</h2>
            <p className="text-sm text-slate-600 font-sans">{paper.title}</p>
            <div className="flex justify-between text-xs font-bold mt-3 pt-2 border-t border-slate-300">
              <span>Allowed: {attempt.durationMinutes === 180 ? '3 Hours' : '2½ Hours'}</span>
              <span>Maximum Marks: {paper.maxMarks}</span>
            </div>
          </div>

          {paper.sections.map((sec) => {
            const secQs = paper.questions.filter((q) => q.section === sec.name);
            return (
              <div key={sec.name} className="space-y-4">
                <div className="bg-slate-800 text-white px-5 py-3 rounded-xl flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sm sm:text-base">{sec.title}</h3>
                  </div>
                  <span className="text-xs font-mono bg-slate-700 px-2.5 py-1 rounded">
                    {sec.instructions}
                  </span>
                </div>
                {secQs.map((q) => renderQuestionInteractive(q, true))}
              </div>
            );
          })}
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center gap-3 text-amber-600 mb-3">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-lg font-bold text-slate-900">Submit Board Examination?</h3>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              Once submitted, your answers will be locked and the complete <strong>CBSE Marking Scheme & Answer Key</strong> will open for scoring and review.
            </p>
            <div className="grid grid-cols-2 gap-2.5 bg-slate-50 p-3.5 rounded-xl text-xs mb-5">
              <div>
                <span className="text-slate-500">Answered:</span>{' '}
                <strong className="text-emerald-700">{stats.answered}</strong>
              </div>
              <div>
                <span className="text-slate-500">Marked for Review:</span>{' '}
                <strong className="text-purple-700">{stats.marked}</strong>
              </div>
              <div>
                <span className="text-slate-500">Unanswered:</span>{' '}
                <strong className="text-rose-600">{stats.notAnswered + stats.notVisited}</strong>{' '}
                <span className="text-[11px] text-slate-400">({stats.notVisited} not visited)</span>
              </div>
              <div>
                <span className="text-slate-500">Time Left:</span>{' '}
                <strong className="font-mono">{formatDurationHMS(attempt.timeRemainingSeconds)}</strong>
              </div>
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Continue Writing
              </button>
              <button
                onClick={confirmFinalSubmit}
                className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer"
              >
                Confirm & View Answers
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
