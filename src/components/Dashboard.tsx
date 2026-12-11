import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileCheck2,
  GraduationCap,
  Play,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { ExamAttempt, SamplePaper, SubjectConfig } from '../types/exam';
import { evaluatePaperAttempt } from '../utils/scoring';
import { formatDurationHMS } from '../utils/storage';

interface DashboardProps {
  subjects: SubjectConfig[];
  activeSubjectId: string;
  papersForSubject: SamplePaper[];
  allPapersCount: number;
  attempts: Record<string, ExamAttempt>;
  onSelectSubject: (subjectId: string) => void;
  onLaunchPaper: (paper: SamplePaper) => void;
  onResumePaper: (paper: SamplePaper) => void;
  onViewAnswers: (paper: SamplePaper) => void;
  onOpenAddSubject: () => void;
  onOpenAddPaper: () => void;
  onDeleteCustomPaper: (paperId: string) => void;
}

const ACCENT_MAP: Record<string, string> = {
  indigo: 'border-indigo-600 bg-indigo-50 text-indigo-900',
  emerald: 'border-emerald-600 bg-emerald-50 text-emerald-900',
  violet: 'border-violet-600 bg-violet-50 text-violet-900',
  amber: 'border-amber-600 bg-amber-50 text-amber-900',
  sky: 'border-sky-600 bg-sky-50 text-sky-900',
  teal: 'border-teal-600 bg-teal-50 text-teal-900',
};

export const Dashboard: React.FC<DashboardProps> = ({
  subjects,
  activeSubjectId,
  papersForSubject,
  allPapersCount,
  attempts,
  onSelectSubject,
  onLaunchPaper,
  onResumePaper,
  onViewAnswers,
  onOpenAddSubject,
  onOpenAddPaper,
  onDeleteCustomPaper,
}) => {
  const activeSubject =
    subjects.find((s) => s.id === activeSubjectId) || subjects[0];

  const completedCount = Object.values(attempts).filter((a) => a.isSubmitted).length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Hero Header */}
      <header className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold mb-3">
                <GraduationCap className="w-4 h-4" />
                CBSE Class 12 Board Exam Pattern • Most Repeated PYQs (2015–2025)
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Class 12 Board Exam Simulator
              </h1>
              <p className="text-sm text-slate-300 mt-1.5 max-w-2xl">
                Real 3-hour / 2½-hour exam hall experience with official CBSE section blueprints, internal OR choices, and step-wise Marking Scheme solutions at the end.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={onOpenAddSubject}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs sm:text-sm font-bold transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Subject
              </button>
              <button
                onClick={onOpenAddPaper}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs sm:text-sm font-bold shadow-lg shadow-indigo-900/40 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Sample Paper
              </button>
            </div>
          </div>

          {/* Quick Stats Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/10 text-xs">
            <div className="bg-white/5 rounded-xl px-4 py-2.5">
              <span className="text-slate-400">Subjects Available</span>
              <p className="text-lg font-bold text-white">{subjects.length} Subjects</p>
            </div>
            <div className="bg-white/5 rounded-xl px-4 py-2.5">
              <span className="text-slate-400">Sample Papers Bank</span>
              <p className="text-lg font-bold text-white">{allPapersCount} Full Papers</p>
            </div>
            <div className="bg-white/5 rounded-xl px-4 py-2.5">
              <span className="text-slate-400">Exam Timer Modes</span>
              <p className="text-lg font-bold text-amber-300">3 Hrs / 2½ Hrs</p>
            </div>
            <div className="bg-white/5 rounded-xl px-4 py-2.5">
              <span className="text-slate-400">Papers Completed</span>
              <p className="text-lg font-bold text-emerald-400">{completedCount} Submitted</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-7">
        {/* Subject Selector Grid */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600">
              Select Subject
            </h2>
            <span className="text-xs text-slate-500">
              15 Non-Repeating Board-Pattern Model Papers per Subject
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
            {subjects.map((sub) => {
              const isActive = sub.id === activeSubject.id;
              const accent = ACCENT_MAP[sub.accentColor] || ACCENT_MAP.indigo;
              return (
                <button
                  key={sub.id}
                  onClick={() => onSelectSubject(sub.id)}
                  className={`text-left p-4 rounded-xl border-2 transition cursor-pointer ${
                    isActive
                      ? `${accent} shadow-sm`
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-white/80 border border-slate-200 text-slate-700">
                      Code {sub.code}
                    </span>
                    <span className="text-[11px] font-bold text-slate-600">
                      {sub.maxMarks} Marks
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 mt-2">{sub.name}</h3>
                  <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">{sub.badgeText}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Selected Subject Banner */}
        <section className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              <h2 className="text-xl font-bold text-slate-900">
                {activeSubject.name} — {papersForSubject.length} Sample Papers
              </h2>
            </div>
            <p className="text-sm text-slate-600 mt-1">{activeSubject.tagline}</p>
          </div>
          <button
            onClick={onOpenAddPaper}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Paper to {activeSubject.name}
          </button>
        </section>

        {/* 10 Sample Papers Grid */}
        {papersForSubject.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center">
            <p className="text-slate-600 font-medium">
              No sample papers added yet for {activeSubject.name}.
            </p>
            <button
              onClick={onOpenAddPaper}
              className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Create First Sample Paper
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {papersForSubject.map((paper) => {
              const att = attempts[paper.id];
              const isSubmitted = att?.isSubmitted;
              const isInProgress = att && !att.isSubmitted;
              const scoreSummary = isSubmitted ? evaluatePaperAttempt(paper, att) : null;

              return (
                <div
                  key={paper.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold">
                          Paper {paper.paperNumber}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
                          <Sparkles className="w-3 h-3" />
                          {paper.yearCoverage}
                        </span>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          {paper.difficulty}
                        </span>
                      </div>

                      {paper.isCustom && (
                        <button
                          onClick={() => onDeleteCustomPaper(paper.id)}
                          title="Delete Custom Paper"
                          className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-slate-900 mt-3">{paper.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{paper.subtitle}</p>

                    <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <FileCheck2 className="w-3.5 h-3.5 text-indigo-600" />
                        {paper.questions.length} Questions • {paper.maxMarks} Marks
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        3h / 2½h Timer
                      </span>
                    </div>

                    {/* Attempt Status Pill */}
                    {isInProgress && (
                      <div className="mt-3 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium">
                        In Progress — {formatDurationHMS(att.timeRemainingSeconds)} left
                      </div>
                    )}
                    {isSubmitted && scoreSummary && (
                      <div className="mt-3 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-semibold flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          Submitted
                        </span>
                        <span>
                          Score: {scoreSummary.totalObtainedMarks}/{scoreSummary.totalMaxMarks} (MCQs:{' '}
                          {scoreSummary.correctMcqCount}/{scoreSummary.totalMcqCount})
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Actions */}
                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
                    {isInProgress ? (
                      <button
                        onClick={() => onResumePaper(paper)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        Resume Exam
                      </button>
                    ) : (
                      <button
                        onClick={() => onLaunchPaper(paper)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        {isSubmitted ? 'Retake Exam' : 'Start Exam (3h / 2.5h)'}
                      </button>
                    )}

                    <button
                      onClick={() => onViewAnswers(paper)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                    >
                      <Award className="w-3.5 h-3.5 text-emerald-600" />
                      Answers & Key
                    </button>
                  </div>
                </div>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
};
