import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Clock,
  EyeOff,
  FileText,
  Maximize2,
  Play,
  ShieldCheck,
} from 'lucide-react';
import type { SamplePaper, SubjectConfig } from '../types/exam';

interface PreExamBriefingProps {
  subject: SubjectConfig;
  paper: SamplePaper;
  onBack: () => void;
  onStartExam: (options: {
    durationMinutes: number;
    includeReadingTime: boolean;
    hidePyqTags: boolean;
    rollNumber: string;
    enterFullscreen: boolean;
  }) => void;
}

export const PreExamBriefing: React.FC<PreExamBriefingProps> = ({
  subject,
  paper,
  onBack,
  onStartExam,
}) => {
  const [durationMinutes, setDurationMinutes] = useState<number>(paper.recommendedMinutes || 180);
  const [includeReadingTime, setIncludeReadingTime] = useState<boolean>(false);
  const [hidePyqTags, setHidePyqTags] = useState<boolean>(true);
  const [enterFullscreen, setEnterFullscreen] = useState<boolean>(false);
  const [rollNumber, setRollNumber] = useState<string>('12648902');

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 mb-5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {subject.name} Papers
        </button>

        {/* Official CBSE Cover Sheet Look */}
        <div className="bg-white border-2 border-slate-800 rounded-xl shadow-lg overflow-hidden">
          {/* Top Board Banner */}
          <div className="border-b-2 border-slate-800 bg-slate-50 px-6 py-5">
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-700 mb-3">
              <span className="px-2.5 py-1 border border-slate-700 font-bold uppercase tracking-wider">
                Series: CBSE-PYQ / XII-{paper.paperNumber}
              </span>
              <span className="px-2.5 py-1 border border-slate-700 font-bold">
                Subject Code: {subject.code}
              </span>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Roll No.:</span>
                <input
                  type="text"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  className="w-28 px-2 py-0.5 border border-slate-700 bg-white font-mono text-center font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  maxLength={12}
                />
              </div>
            </div>

            <div className="text-center exam-paper-serif">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500 font-sans font-semibold">
                Central Board of Secondary Education • Class XII Board Simulation
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 uppercase tracking-wide">
                {subject.name}
              </h1>
              <p className="text-sm text-slate-600 font-sans mt-1">{paper.title} — {paper.subtitle}</p>
            </div>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-300 text-sm font-semibold text-slate-800 exam-paper-serif">
              <span>Time allowed : {durationMinutes === 180 ? '3 Hours' : '2½ Hours'}</span>
              <span>Maximum Marks : {paper.maxMarks}</span>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* General Instructions */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2 mb-3">
                <FileText className="w-4 h-4 text-indigo-600" />
                General Instructions (Official Pattern)
              </h2>
              <ul className="space-y-2 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-4">
                {paper.generalInstructions.map((inst, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-slate-500 mt-0.5">
                      {idx + 1}.
                    </span>
                    <span>{inst}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Paper Structure Table */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Question Paper Blueprint ({paper.questions.length} Questions)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {paper.sections.map((sec) => (
                  <div
                    key={sec.name}
                    className="flex items-center justify-between px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-xs"
                  >
                    <div>
                      <p className="font-semibold text-slate-800">{sec.name}</p>
                      <p className="text-slate-500">{sec.title}</p>
                    </div>
                    <span className="font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-1 rounded shrink-0 ml-2">
                      {sec.instructions}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Exam Hall Configuration */}
            <div className="bg-indigo-50/60 border border-indigo-200 rounded-xl p-5 space-y-4">
              <h2 className="text-sm font-bold text-indigo-950 flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-600" />
                Configure Your Exam Hall Timer & Environment
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDurationMinutes(180)}
                  className={`p-3.5 rounded-lg border-2 text-left transition cursor-pointer ${
                    durationMinutes === 180
                      ? 'border-indigo-600 bg-white shadow-sm'
                      : 'border-slate-200 bg-white/60 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">3 Hours (180 Mins)</span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                      Official CBSE
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Standard full board exam duration for {paper.maxMarks} marks.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setDurationMinutes(150)}
                  className={`p-3.5 rounded-lg border-2 text-left transition cursor-pointer ${
                    durationMinutes === 150
                      ? 'border-indigo-600 bg-white shadow-sm'
                      : 'border-slate-200 bg-white/60 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">2½ Hours (150 Mins)</span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      Speed Challenge
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Tighter 2.5 hr clock to leave 30 mins for final revision in boards.
                  </p>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 bg-white p-3 rounded-lg border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeReadingTime}
                    onChange={(e) => setIncludeReadingTime(e.target.checked)}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>+15 Min CBSE Reading Time</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 bg-white p-3 rounded-lg border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hidePyqTags}
                    onChange={(e) => setHidePyqTags(e.target.checked)}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <EyeOff className="w-4 h-4 text-slate-600 shrink-0" />
                  <span>Blind Exam Mode (Hide PYQ tags)</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 bg-white p-3 rounded-lg border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enterFullscreen}
                    onChange={(e) => setEnterFullscreen(e.target.checked)}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <Maximize2 className="w-4 h-4 text-slate-600 shrink-0" />
                  <span>Launch in Fullscreen</span>
                </label>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>
                  Answers & full CBSE Marking Scheme unlock immediately upon submitting. Auto-saves every second.
                </span>
              </div>

              <button
                onClick={() =>
                  onStartExam({
                    durationMinutes,
                    includeReadingTime,
                    hidePyqTags,
                    rollNumber,
                    enterFullscreen,
                  })
                }
                className="w-full sm:w-auto whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-200 transition cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                Begin Examination Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
