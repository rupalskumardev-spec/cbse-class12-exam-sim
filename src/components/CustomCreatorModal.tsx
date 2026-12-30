import React, { useState } from 'react';
import { Plus, Trash2, Upload, X } from 'lucide-react';
import type {
  ExamCategory,
  ExamQuestion,
  QuestionType,
  SamplePaper,
  SubjectConfig,
} from '../types/exam';

interface CustomCreatorModalProps {
  mode: 'category' | 'stream' | 'subject' | 'paper';
  categories: ExamCategory[];
  activeCategoryId: string;
  activeStreamId: string;
  subjects: SubjectConfig[];
  activeSubjectId: string;
  existingPaperCountForSubject: number;
  onClose: () => void;
  onAddCategory: (category: ExamCategory) => void;
  onAddStream: (categoryId: string, streamName: string) => void;
  onAddSubject: (subject: SubjectConfig) => void;
  onAddPaper: (paper: SamplePaper) => void;
}

export const CustomCreatorModal: React.FC<CustomCreatorModalProps> = ({
  mode,
  categories,
  activeCategoryId,
  activeStreamId,
  subjects,
  activeSubjectId,
  existingPaperCountForSubject,
  onClose,
  onAddCategory,
  onAddStream,
  onAddSubject,
  onAddPaper,
}) => {
  // Category form state
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('Custom Section & Sample Paper Collection');
  const [catDefaultStream, setCatDefaultStream] = useState('Core Subjects');

  // Stream form state
  const [streamCatId, setStreamCatId] = useState(activeCategoryId);
  const [streamName, setStreamName] = useState('');

  // Subject form state
  const [subCategoryId, setSubCategoryId] = useState(activeCategoryId);
  const [subStreamId, setSubStreamId] = useState(activeStreamId);
  const [subName, setSubName] = useState('');
  const [subCode, setSubCode] = useState('SUB-101');
  const [subMaxMarks, setSubMaxMarks] = useState(80);
  const [subDuration, setSubDuration] = useState(180);
  const [subTagline, setSubTagline] = useState('Custom Exam Practice & Sample Papers');

  // Paper form state
  const [targetSubjectId, setTargetSubjectId] = useState(activeSubjectId);
  const [paperTitle, setPaperTitle] = useState(
    `Custom Sample Paper ${existingPaperCountForSubject + 1}`
  );
  const [paperDuration, setPaperDuration] = useState<number>(180);
  const [builderTab, setBuilderTab] = useState<'form' | 'json'>('form');
  const [jsonInput, setJsonInput] = useState('');
  const [jsonError, setJsonError] = useState('');

  // Question draft list
  const [questions, setQuestions] = useState<ExamQuestion[]>(() => [
    {
      id: `custom-q-${Date.now()}-1`,
      number: 1,
      section: 'Section A',
      marks: 1,
      type: 'mcq',
      chapter: 'Custom Chapter',
      pyqTag: 'User Added',
      primary: {
        prompt: 'Sample MCQ: Enter your question text here...',
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correctOptionIndex: 0,
        solution: 'Explain why Option A is correct.',
        markingPoints: ['1 mark for correct option.'],
      },
    },
  ]);

  const activeCategoryForSub =
    categories.find((c) => c.id === subCategoryId) || categories[0];

  const addDraftQuestion = (qType: QuestionType) => {
    const nextNum = questions.length + 1;
    const isMcq = qType === 'mcq' || qType === 'assertion';
    const newQ: ExamQuestion = {
      id: `custom-q-${Date.now()}-${nextNum}`,
      number: nextNum,
      section: isMcq ? 'Section A' : qType === 'short' ? 'Section B' : 'Section C',
      marks: isMcq ? 1 : qType === 'short' ? 3 : 5,
      type: qType,
      chapter: 'Custom Topic',
      pyqTag: 'User Added',
      primary: isMcq
        ? {
            prompt: '',
            options: ['', '', '', ''],
            correctOptionIndex: 0,
            solution: '',
            markingPoints: ['1 mark for correct option.'],
          }
        : {
            prompt: '',
            solution: '',
            markingPoints: ['Step-wise marking as per official scheme.'],
          },
    };
    setQuestions((prev) => [...prev, newQ]);
  };

  const updateDraftQuestion = (idx: number, patch: Partial<ExamQuestion>) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === idx ? { ...q, ...patch } : q))
    );
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    const catId = `custom-cat-${catName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
    const streamId = `${catId}-stream-1`;
    onAddCategory({
      id: catId,
      name: catName.trim(),
      description: catDesc.trim() || 'User-created Exam Section',
      streams: [{ id: streamId, name: catDefaultStream.trim() || 'All Subjects', isCustom: true }],
      isCustom: true,
    });
    onClose();
  };

  const handleSaveStream = (e: React.FormEvent) => {
    e.preventDefault();
    if (!streamName.trim()) return;
    onAddStream(streamCatId, streamName.trim());
    onClose();
  };

  const handleSaveSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subName.trim()) return;
    const id = `custom-sub-${subName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
    const validStreamId =
      activeCategoryForSub.streams.some((s) => s.id === subStreamId)
        ? subStreamId
        : activeCategoryForSub.streams[0]?.id || 'core';

    onAddSubject({
      id,
      categoryId: subCategoryId,
      streamId: validStreamId,
      name: subName.trim(),
      code: subCode.trim() || 'CUSTOM',
      maxMarks: subMaxMarks,
      defaultDurationMinutes: subDuration,
      tagline: subTagline.trim() || 'Custom Exam Practice Subject',
      accentColor: 'teal',
      badgeText: `Custom • ${subMaxMarks}M`,
      isCustom: true,
    });
    onClose();
  };

  const handleSavePaper = () => {
    const sub = subjects.find((s) => s.id === targetSubjectId) || subjects[0];
    if (builderTab === 'json') {
      try {
        const parsed = JSON.parse(jsonInput);
        const parsedQuestions: ExamQuestion[] = Array.isArray(parsed)
          ? parsed
          : parsed.questions;
        if (!Array.isArray(parsedQuestions) || parsedQuestions.length === 0) {
          setJsonError('JSON must be an array of questions or { "questions": [...] }');
          return;
        }
        const totalM = parsedQuestions.reduce((acc, q) => acc + (Number(q.marks) || 1), 0);
        const secNames = Array.from(new Set(parsedQuestions.map((q) => q.section || 'Section A')));
        const paperId = `custom-paper-${Date.now()}`;
        onAddPaper({
          id: paperId,
          subjectId: sub.id,
          paperNumber: existingPaperCountForSubject + 1,
          title: paperTitle.trim() || `Custom Paper ${existingPaperCountForSubject + 1}`,
          subtitle: 'User Imported Sample Paper',
          yearCoverage: 'Custom Set',
          difficulty: 'Standard',
          maxMarks: totalM,
          recommendedMinutes: paperDuration,
          sourceTag: 'Custom Builder',
          generalInstructions: [
            `Custom practice paper with ${parsedQuestions.length} questions.`,
            'All questions are compulsory.',
          ],
          sections: secNames.map((name) => ({
            name,
            title: name,
            instructions: `${parsedQuestions.filter((q) => (q.section || 'Section A') === name).length} Qs`,
          })),
          questions: parsedQuestions.map((q, idx) => ({
            ...q,
            id: q.id || `${paperId}-q${idx + 1}`,
            number: idx + 1,
            section: q.section || 'Section A',
          })),
          isCustom: true,
        });
        onClose();
      } catch (err) {
        setJsonError((err as Error).message || 'Invalid JSON format');
      }
      return;
    }

    const validQs = questions.filter((q) => q.primary.prompt.trim().length > 0);
    if (validQs.length === 0) return;

    const totalMarks = validQs.reduce((sum, q) => sum + Number(q.marks || 1), 0);
    const secNames = Array.from(new Set(validQs.map((q) => q.section)));
    const paperId = `custom-paper-${Date.now()}`;

    onAddPaper({
      id: paperId,
      subjectId: sub.id,
      paperNumber: existingPaperCountForSubject + 1,
      title: `${sub.name} — ${paperTitle.trim() || 'Custom Sample Paper'}`,
      subtitle: 'User Created Sample Paper & Answer Key',
      yearCoverage: 'Custom Set',
      difficulty: 'Standard',
      maxMarks: totalMarks,
      recommendedMinutes: paperDuration,
      sourceTag: 'Custom Builder',
      generalInstructions: [
        `This custom paper contains ${validQs.length} questions totalling ${totalMarks} marks.`,
        `Time allowed: ${paperDuration === 180 ? '3 Hours' : '2½ Hours'}.`,
      ],
      sections: secNames.map((name) => ({
        name,
        title: name,
        instructions: `${validQs
          .filter((q) => q.section === name)
          .reduce((a, b) => a + b.marks, 0)} Marks`,
      })),
      questions: validQs.map((q, i) => ({
        ...q,
        id: `${paperId}-q${i + 1}`,
        number: i + 1,
      })),
      isCustom: true,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 className="text-lg font-bold text-slate-900">
            {mode === 'category'
              ? 'Add New Section / Course (e.g. B.Tech 2nd Sem, Class 10, JEE)'
              : mode === 'stream'
              ? 'Add New Stream / Sub-Section (e.g. Humanities, AIML)'
              : mode === 'subject'
              ? 'Add New Subject'
              : 'Create / Add Sample Paper Manually'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {mode === 'category' && (
          <form onSubmit={handleSaveCategory} className="p-6 space-y-4 overflow-y-auto">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Section / Course Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., B.Tech 2nd Semester, Class 10 CBSE, NEET Mock"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  First Sub-Section / Stream Name
                </label>
                <input
                  type="text"
                  value={catDefaultStream}
                  onChange={(e) => setCatDefaultStream(e.target.value)}
                  placeholder="e.g., All Subjects or CSE"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Description
                </label>
                <input
                  type="text"
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold cursor-pointer"
              >
                Create Section
              </button>
            </div>
          </form>
        )}

        {mode === 'stream' && (
          <form onSubmit={handleSaveStream} className="p-6 space-y-4 overflow-y-auto">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Parent Section
              </label>
              <select
                value={streamCatId}
                onChange={(e) => setStreamCatId(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Sub-Section / Stream Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Humanities / Arts, CSE Branch, Electronics"
                value={streamName}
                onChange={(e) => setStreamName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold cursor-pointer"
              >
                Add Sub-Section
              </button>
            </div>
          </form>
        )}

        {mode === 'subject' && (
          <form onSubmit={handleSaveSubject} className="p-6 space-y-4 overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Section / Course
                </label>
                <select
                  value={subCategoryId}
                  onChange={(e) => {
                    const nextCatId = e.target.value;
                    setSubCategoryId(nextCatId);
                    const found = categories.find((c) => c.id === nextCatId);
                    if (found?.streams[0]) setSubStreamId(found.streams[0].id);
                  }}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Stream / Sub-Section
                </label>
                <select
                  value={subStreamId}
                  onChange={(e) => setSubStreamId(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  {activeCategoryForSub.streams.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Subject Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Biology, Applied Maths, Data Structures"
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Subject Code
                </label>
                <input
                  type="text"
                  value={subCode}
                  onChange={(e) => setSubCode(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Maximum Marks
                </label>
                <select
                  value={subMaxMarks}
                  onChange={(e) => setSubMaxMarks(Number(e.target.value))}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                >
                  <option value={80}>80 Marks</option>
                  <option value={70}>70 Marks</option>
                  <option value={100}>100 Marks</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Default Exam Time
                </label>
                <select
                  value={subDuration}
                  onChange={(e) => setSubDuration(Number(e.target.value))}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                >
                  <option value={180}>3 Hours (180 mins)</option>
                  <option value={150}>2½ Hours (150 mins)</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Subject Description / Syllabus Focus
              </label>
              <input
                type="text"
                value={subTagline}
                onChange={(e) => setSubTagline(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold cursor-pointer"
              >
                Save Subject
              </button>
            </div>
          </form>
        )}

        {mode === 'paper' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="p-5 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                  <select
                    value={targetSubjectId}
                    onChange={(e) => setTargetSubjectId(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.code})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Sample Paper Title
                  </label>
                  <input
                    type="text"
                    value={paperTitle}
                    onChange={(e) => setPaperTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Default Duration
                  </label>
                  <select
                    value={paperDuration}
                    onChange={(e) => setPaperDuration(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  >
                    <option value={180}>3 Hours (180 mins)</option>
                    <option value={150}>2½ Hours (150 mins)</option>
                  </select>
                </div>
              </div>

              {/* Builder vs JSON Import Switch */}
              <div className="flex gap-2 border-b border-slate-200 pb-2">
                <button
                  type="button"
                  onClick={() => setBuilderTab('form')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    builderTab === 'form'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  Interactive Question Builder
                </button>
                <button
                  type="button"
                  onClick={() => setBuilderTab('json')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                    builderTab === 'json'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  Bulk JSON Import
                </button>
              </div>

              {builderTab === 'form' ? (
                <div className="space-y-4">
                  {questions.map((q, idx) => (
                    <div
                      key={q.id}
                      className="border border-slate-200 rounded-xl p-4 bg-slate-50/70 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-slate-900 text-white text-xs font-bold">
                            Q{idx + 1}
                          </span>
                          <input
                            type="text"
                            value={q.section}
                            onChange={(e) =>
                              updateDraftQuestion(idx, { section: e.target.value })
                            }
                            placeholder="Section"
                            className="w-28 px-2 py-1 rounded border border-slate-300 bg-white text-xs"
                          />
                          <select
                            value={q.marks}
                            onChange={(e) =>
                              updateDraftQuestion(idx, { marks: Number(e.target.value) })
                            }
                            className="px-2 py-1 rounded border border-slate-300 bg-white text-xs font-bold"
                          >
                            {[1, 2, 3, 4, 5, 6, 10].map((m) => (
                              <option key={m} value={m}>
                                {m} {m === 1 ? 'Mark' : 'Marks'}
                              </option>
                            ))}
                          </select>
                        </div>

                        {questions.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setQuestions((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="text-rose-600 hover:text-rose-800 p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      <textarea
                        rows={2}
                        placeholder="Enter question statement..."
                        value={q.primary.prompt}
                        onChange={(e) =>
                          updateDraftQuestion(idx, {
                            primary: { ...q.primary, prompt: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                      />

                      {q.primary.options && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.primary.options.map((opt, oIdx) => (
                            <div key={oIdx} className="flex items-center gap-1.5">
                              <input
                                type="radio"
                                name={`correct-${q.id}`}
                                checked={q.primary.correctOptionIndex === oIdx}
                                onChange={() =>
                                  updateDraftQuestion(idx, {
                                    primary: { ...q.primary, correctOptionIndex: oIdx },
                                  })
                                }
                              />
                              <input
                                type="text"
                                placeholder={`Option ${String.fromCharCode(65 + oIdx)}`}
                                value={opt}
                                onChange={(e) => {
                                  const nextOpts = [...(q.primary.options || [])];
                                  nextOpts[oIdx] = e.target.value;
                                  updateDraftQuestion(idx, {
                                    primary: { ...q.primary, options: nextOpts },
                                  });
                                }}
                                className="flex-1 px-2.5 py-1.5 rounded border border-slate-300 bg-white text-xs"
                              />
                            </div>
                          ))}
                        </div>
                      )}

                      <textarea
                        rows={2}
                        placeholder="Official Answer / Marking Scheme explanation..."
                        value={q.primary.solution}
                        onChange={(e) =>
                          updateDraftQuestion(idx, {
                            primary: { ...q.primary, solution: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-emerald-300 bg-emerald-50/40 text-xs"
                      />
                    </div>
                  ))}

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => addDraftQuestion('mcq')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-indigo-300 bg-indigo-50 text-indigo-700 text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add 1M MCQ
                    </button>
                    <button
                      type="button"
                      onClick={() => addDraftQuestion('short')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Short Q
                    </button>
                    <button
                      type="button"
                      onClick={() => addDraftQuestion('long')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Long Q
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs text-slate-600">
                    Paste a JSON array of questions matching the simulator format:
                  </p>
                  <textarea
                    rows={10}
                    value={jsonInput}
                    onChange={(e) => {
                      setJsonInput(e.target.value);
                      setJsonError('');
                    }}
                    placeholder={`[\n  {\n    "section": "Section A",\n    "marks": 1,\n    "type": "mcq",\n    "chapter": "Chapter 1",\n    "pyqTag": "2024 PYQ",\n    "primary": {\n      "prompt": "Your question?",\n      "options": ["A", "B", "C", "D"],\n      "correctOptionIndex": 0,\n      "solution": "Explanation",\n      "markingPoints": ["1 mark"]\n    }\n  }\n]`}
                    className="w-full code-mono text-xs p-3 rounded-xl border border-slate-300 bg-slate-900 text-emerald-300"
                  />
                  {jsonError && <p className="text-xs text-rose-600 font-semibold">{jsonError}</p>}
                </div>
              )}
            </div>

            <div className="px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Total: {questions.length} Qs •{' '}
                {questions.reduce((s, q) => s + Number(q.marks || 1), 0)} Marks
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSavePaper}
                  className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                >
                  Save & Add Sample Paper
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
