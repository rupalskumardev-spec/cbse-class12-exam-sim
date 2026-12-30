import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Printer,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { ExamAttempt, SamplePaper, SubjectConfig } from '../types/exam';
import { evaluatePaperAttempt } from '../utils/scoring';
import { formatDurationHMS } from '../utils/storage';

interface SolutionReviewProps {
  subject: SubjectConfig;
  paper: SamplePaper;
  attempt?: ExamAttempt;
  onUpdateAttempt: (updated: ExamAttempt) => void;
  onRetake: () => void;
  onBack: () => void;
}

export const SolutionReview: React.FC<SolutionReviewProps> = ({
  subject,
  paper,
  attempt,
  onUpdateAttempt,
  onRetake,
  onBack,
}) => {
  const [filter, setFilter] = useState<'all' | 'mcq' | 'subjective' | 'wrong'>('all');

  const summary = useMemo(() => evaluatePaperAttempt(paper, attempt), [paper, attempt]);

  const percentage = Math.round((summary.totalObtainedMarks / summary.totalMaxMarks) * 100);
  const timeUsedSeconds = attempt
    ? Math.max(0, attempt.durationMinutes * 60 - attempt.timeRemainingSeconds)
    : 0;

  const handleSetSelfScore = (questionId: string, marks: number) => {
    const baseAttempt: ExamAttempt = attempt || {
      id: `review-${paper.id}`,
      paperId: paper.id,
      subjectId: subject.id,
      startedAt: Date.now(),
      submittedAt: Date.now(),
      durationMinutes: paper.recommendedMinutes,
      timeRemainingSeconds: paper.recommendedMinutes * 60,
      responses: {},
      isSubmitted: true,
    };
    const prevResp = baseAttempt.responses[questionId] || {
      selectedVariant: 'primary',
      status: 'not_answered',
    };
    const updated: ExamAttempt = {
      ...baseAttempt,
      responses: {
        ...baseAttempt.responses,
        [questionId]: { ...prevResp, selfAwardedMarks: marks },
      },
    };
    onUpdateAttempt(updated);
  };

  const filteredEvaluations = summary.evaluations.filter((ev) => {
    if (filter === 'mcq') return ev.isObjectiveAutoGraded || ev.hasSubMcqs;
    if (filter === 'subjective') return !ev.isObjectiveAutoGraded;
    if (filter === 'wrong') return ev.isObjectiveAutoGraded && !ev.isCorrectMcq;
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-100 pb-16">
      {/* Top Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 no-print">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              All Papers
            </button>
            <span className="text-slate-300">|</span>
            <div>
              <h1 className="text-sm sm:text-base font-bold text-slate-900">
                {subject.name} — Paper {paper.paperNumber} Answer Key & Marking Scheme
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Solutions
            </button>
            <button
              onClick={onRetake}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retake Exam
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 pt-6 space-y-6">
        {/* Scorecard Banner */}
        <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-300 mb-2">
                <Award className="w-4 h-4" />
                Exam Paper Simulator — Scorecard & Official Answer Key
              </div>
              <h2 className="text-2xl font-bold">{paper.title}</h2>
              <p className="text-sm text-slate-300 mt-1">
                {attempt
                  ? `Time Taken: ${formatDurationHMS(timeUsedSeconds)} • Attempted ${summary.attemptedCount}/${paper.questions.length} Questions`
                  : 'Viewing Official Answer Key & CBSE Marking Scheme (No active attempt recorded yet)'}
              </p>
            </div>

            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl px-5 py-4 shrink-0">
              <div className="text-center">
                <p className="text-xs text-indigo-200 uppercase font-semibold">Total Score</p>
                <p className="text-3xl font-extrabold">
                  {summary.totalObtainedMarks}
                  <span className="text-lg font-normal text-slate-300">
                    /{summary.totalMaxMarks}
                  </span>
                </p>
              </div>
              <div className="h-10 w-px bg-white/20" />
              <div className="text-center">
                <p className="text-xs text-indigo-200 uppercase font-semibold">Percentage</p>
                <p className="text-2xl font-bold text-emerald-400">{percentage}%</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5 pt-5 border-t border-white/10 text-xs">
            <div className="bg-white/5 rounded-lg p-3">
              <span className="text-slate-300">Objective MCQs (Auto-Graded):</span>
              <p className="text-base font-bold text-white mt-0.5">
                {summary.autoObjectiveObtained} / {summary.autoObjectiveMaxMarks} Marks{' '}
                <span className="text-xs font-normal text-indigo-200">
                  ({summary.correctMcqCount}/{summary.totalMcqCount} MCQs correct)
                </span>
              </p>
            </div>
            <div className="bg-white/5 rounded-lg p-3">
              <span className="text-slate-300">Subjective (Self-Evaluated):</span>
              <p className="text-base font-bold text-amber-300 mt-0.5">
                {summary.subjectiveSelfEvaluatedMarks} / {summary.subjectiveMaxMarks} Marks
              </p>
            </div>
            <div className="bg-white/5 rounded-lg p-3 flex items-center gap-2 text-indigo-100">
              <ClipboardCheck className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>
                Compare your written answers with CBSE Value Points below & click marks to update your Subjective Score!
              </span>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 no-print">
          {[
            { id: 'all', label: `All Questions (${summary.evaluations.length})` },
            { id: 'mcq', label: 'Objective / MCQs' },
            { id: 'subjective', label: 'Subjective & Self-Check' },
            { id: 'wrong', label: 'Incorrect / Missed MCQs' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as typeof filter)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                filter === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Questions + Complete Marking Scheme */}
        <div className="space-y-5">
          {filteredEvaluations.map((ev) => {
            const { question: q, variantKey } = ev;
            const resp = attempt?.responses[q.id];
            const activeVariant =
              variantKey === 'or' && q.orChoice ? q.orChoice : q.primary;

            // Subjective max marks for self-evaluation buttons
            const subAutoMax = activeVariant.subQuestions
              ? activeVariant.subQuestions
                  .filter((s) => s.options && s.correctOptionIndex !== undefined)
                  .reduce((acc, s) => acc + s.marks, 0)
              : 0;
            const subjectivePortionMax = ev.isObjectiveAutoGraded
              ? 0
              : Math.max(0, q.marks - subAutoMax);

            return (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden"
              >
                {/* Question Header */}
                <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-slate-900 text-white font-bold text-xs">
                      Q{q.number}
                    </span>
                    <span className="text-xs font-semibold text-slate-700">{q.section}</span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                      {q.marks} {q.marks === 1 ? 'Mark' : 'Marks'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                      <Sparkles className="w-3 h-3" />
                      {q.pyqTag}
                    </span>
                    {q.orChoice && (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                        Attempted: {variantKey === 'or' ? 'OR Choice' : 'Main Option'}
                      </span>
                    )}
                  </div>

                  <div>
                    {ev.isObjectiveAutoGraded ? (
                      ev.isCorrectMcq ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Correct (+{ev.effectiveMarks}/{q.marks})
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
                          <XCircle className="w-3.5 h-3.5" />
                          {resp?.selectedOption === undefined ? 'Unattempted' : 'Incorrect'} (0/{q.marks})
                        </span>
                      )
                    ) : (
                      <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                        Score: {ev.effectiveMarks} / {q.marks}
                      </span>
                    )}
                  </div>
                </div>

                {/* Question Body */}
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="exam-paper-serif text-[15px] sm:text-base text-slate-900 whitespace-pre-line">
                    {activeVariant.prompt}
                  </div>

                  {activeVariant.contextBox && (
                    <div className="bg-slate-50 border-l-4 border-slate-400 p-3.5 text-xs sm:text-sm text-slate-700 whitespace-pre-line font-serif">
                      {activeVariant.contextBox}
                    </div>
                  )}

                  {activeVariant.codeSnippet && (
                    <pre className="code-mono bg-slate-900 text-emerald-300 rounded-lg p-3.5 text-xs overflow-x-auto">
                      <code>{activeVariant.codeSnippet}</code>
                    </pre>
                  )}

                  {/* Pure MCQ options comparison */}
                  {activeVariant.options && !activeVariant.subQuestions?.length && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeVariant.options.map((opt, idx) => {
                        const isCorrect = idx === activeVariant.correctOptionIndex;
                        const isUserChoice = resp?.selectedOption === idx;
                        let style = 'border-slate-200 bg-white text-slate-700';
                        if (isCorrect)
                          style = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                        else if (isUserChoice && !isCorrect)
                          style = 'border-rose-400 bg-rose-50 text-rose-900';

                        return (
                          <div
                            key={idx}
                            className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-xs sm:text-sm ${style}`}
                          >
                            <span className="font-bold">{String.fromCharCode(65 + idx)}.</span>
                            <span className="flex-1">{opt}</span>
                            {isCorrect && (
                              <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-600 text-white shrink-0">
                                Answer
                              </span>
                            )}
                            {isUserChoice && !isCorrect && (
                              <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-rose-600 text-white shrink-0">
                                Yours
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Sub-question Answers */}
                  {activeVariant.subQuestions && activeVariant.subQuestions.length > 0 && (
                    <div className="space-y-2.5">
                      {activeVariant.subQuestions.map((sq) => {
                        const chosen = resp?.subMcqAnswers?.[sq.id];
                        const isSqMcq = sq.options && sq.correctOptionIndex !== undefined;
                        const sqRight = isSqMcq && chosen === sq.correctOptionIndex;
                        return (
                          <div
                            key={sq.id}
                            className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs sm:text-sm"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-semibold text-slate-900">
                                {sq.label} {sq.prompt}
                              </p>
                              <span className="font-bold text-indigo-700 shrink-0">
                                {sq.marks}M
                              </span>
                            </div>
                            {isSqMcq && (
                              <p className="mt-1 text-xs">
                                Your Choice:{' '}
                                <strong className={sqRight ? 'text-emerald-700' : 'text-rose-600'}>
                                  {chosen !== undefined
                                    ? `${String.fromCharCode(65 + chosen)} (${sq.options![chosen]})`
                                    : 'Not Answered'}
                                </strong>{' '}
                                • Correct:{' '}
                                <strong className="text-emerald-700">
                                  {String.fromCharCode(65 + sq.correctOptionIndex!)}
                                </strong>
                              </p>
                            )}
                            <p className="mt-1.5 text-emerald-900 bg-emerald-50/80 border border-emerald-200 rounded px-2.5 py-1.5">
                              <strong>CBSE Key:</strong> {sq.answer}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Student's Written Subjective Answer */}
                  {resp?.writtenAnswer && resp.writtenAnswer.trim() && (
                    <div className="bg-amber-50/60 border border-amber-200 rounded-lg p-3.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800 mb-1">
                        Your Written Answer:
                      </p>
                      <p className="text-sm text-slate-800 whitespace-pre-line">
                        {resp.writtenAnswer}
                      </p>
                    </div>
                  )}

                  {/* Official CBSE Marking Scheme & Full Solution */}
                  <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                      Official Solution & CBSE Marking Scheme
                    </p>
                    <div className="text-sm text-slate-800 whitespace-pre-line leading-relaxed font-mono sm:font-sans">
                      {activeVariant.solution}
                    </div>
                    {activeVariant.markingPoints.length > 0 && (
                      <div className="pt-2 border-t border-emerald-200/80">
                        <p className="text-[11px] font-bold text-emerald-800 mb-1">
                          Step-wise Value Points:
                        </p>
                        <ul className="list-disc list-inside space-y-0.5 text-xs text-emerald-950">
                          {activeVariant.markingPoints.map((mp, i) => (
                            <li key={i}>{mp}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Alternate OR Choice Solution Preview */}
                  {q.orChoice && (
                    <details className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs">
                      <summary className="font-bold text-slate-700 cursor-pointer">
                        View {variantKey === 'or' ? 'Main Question' : 'OR Choice'} Question & Solution
                      </summary>
                      <div className="mt-2.5 space-y-2 text-slate-700">
                        <p className="font-medium whitespace-pre-line">
                          {(variantKey === 'or' ? q.primary : q.orChoice).prompt}
                        </p>
                        <div className="bg-white border border-slate-200 rounded p-2.5 whitespace-pre-line">
                          <strong>Solution:</strong>{' '}
                          {(variantKey === 'or' ? q.primary : q.orChoice).solution}
                        </div>
                      </div>
                    </details>
                  )}

                  {/* Self-Evaluation Marks Picker for Subjective Questions */}
                  {subjectivePortionMax > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 no-print">
                      <span className="text-xs font-semibold text-slate-700">
                        Self-Evaluate Subjective Marks (out of {subjectivePortionMax}):
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {Array.from({ length: subjectivePortionMax + 1 }, (_, m) => m).map((m) => {
                          const active = (resp?.selfAwardedMarks ?? 0) === m && resp?.selfAwardedMarks !== undefined;
                          return (
                            <button
                              key={m}
                              type="button"
                              onClick={() => handleSetSelfScore(q.id, m)}
                              className={`min-w-8 h-8 px-2 rounded-lg text-xs font-bold border transition cursor-pointer ${
                                active
                                  ? 'bg-indigo-600 text-white border-indigo-600'
                                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                              }`}
                            >
                              {m}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
