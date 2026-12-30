import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileUp,
  KeyRound,
  Loader2,
  Play,
  Plus,
  Sparkles,
  Trash2,
  Wand2,
  X,
} from 'lucide-react';
import type {
  AiSettings,
  ExamCategory,
  PatternRow,
  QuestionType,
  SamplePaper,
  SubjectConfig,
} from '../types/exam';
import { buildPaperFromPdfText, generatePaperFromSyllabus } from '../utils/aiGenerator';
import { extractTextFromPdfFile } from '../utils/pdfParser';

interface PdfAndAiModalProps {
  initialTab: 'pdf' | 'ai' | 'settings';
  categories: ExamCategory[];
  subjects: SubjectConfig[];
  activeSubjectId: string;
  aiSettings: AiSettings;
  existingPapers: SamplePaper[];
  onSaveAiSettings: (settings: AiSettings) => void;
  onSavePaper: (paper: SamplePaper, launchNow?: boolean) => void;
  onClose: () => void;
}

const PATTERN_PRESETS: Array<{ label: string; rows: PatternRow[] }> = [
  {
    label: 'B.Tech End-Sem (70M: 10×2M + 5×10M)',
    rows: [
      { sectionName: 'Part A (2M Short)', questionType: 'short', count: 10, marksEach: 2, hasOrChoice: false },
      { sectionName: 'Part B (10M Long)', questionType: 'long', count: 5, marksEach: 10, hasOrChoice: true },
    ],
  },
  {
    label: 'CBSE Class 12 (80M: 20×1M + 4×3M + 6×4M + 4×6M)',
    rows: [
      { sectionName: 'Section A (1M MCQs)', questionType: 'mcq', count: 20, marksEach: 1, hasOrChoice: false },
      { sectionName: 'Section B (3M)', questionType: 'short', count: 4, marksEach: 3, hasOrChoice: true },
      { sectionName: 'Section C (4M)', questionType: 'short', count: 6, marksEach: 4, hasOrChoice: false },
      { sectionName: 'Section D (6M)', questionType: 'long', count: 4, marksEach: 6, hasOrChoice: true },
    ],
  },
  {
    label: 'CBSE Science/CS (70M: 16×1M + 5×2M + 7×3M + 2×4M + 3×5M)',
    rows: [
      { sectionName: 'Section A (1M MCQs)', questionType: 'mcq', count: 16, marksEach: 1, hasOrChoice: false },
      { sectionName: 'Section B (2M)', questionType: 'short', count: 5, marksEach: 2, hasOrChoice: true },
      { sectionName: 'Section C (3M)', questionType: 'short', count: 7, marksEach: 3, hasOrChoice: false },
      { sectionName: 'Section D (4M)', questionType: 'case', count: 2, marksEach: 4, hasOrChoice: false },
      { sectionName: 'Section E (5M)', questionType: 'long', count: 3, marksEach: 5, hasOrChoice: true },
    ],
  },
  {
    label: 'Quick Practice Mock (30M: 10×1M + 4×5M)',
    rows: [
      { sectionName: 'Section A (1M MCQs)', questionType: 'mcq', count: 10, marksEach: 1, hasOrChoice: false },
      { sectionName: 'Section B (5M Long)', questionType: 'long', count: 4, marksEach: 5, hasOrChoice: true },
    ],
  },
];

export const PdfAndAiModal: React.FC<PdfAndAiModalProps> = ({
  initialTab,
  categories,
  subjects,
  activeSubjectId,
  aiSettings,
  existingPapers,
  onSaveAiSettings,
  onSavePaper,
  onClose,
}) => {
  const [tab, setTab] = useState<'pdf' | 'ai' | 'settings'>(initialTab);
  const [targetSubjectId, setTargetSubjectId] = useState<string>(activeSubjectId || subjects[0]?.id || '');

  const selectedSubject = useMemo(
    () => subjects.find((s) => s.id === targetSubjectId) || subjects[0],
    [subjects, targetSubjectId]
  );

  const nextPaperNum = useMemo(
    () => existingPapers.filter((p) => p.subjectId === selectedSubject?.id).length + 1,
    [existingPapers, selectedSubject?.id]
  );

  // PDF Tab State
  const [pdfFileName, setPdfFileName] = useState('');
  const [pdfPages, setPdfPages] = useState(0);
  const [extractedText, setExtractedText] = useState('');
  const [pdfTitle, setPdfTitle] = useState('');
  const [pdfDuration, setPdfDuration] = useState(180);
  const [isReadingPdf, setIsReadingPdf] = useState(false);
  const [isConvertingPdf, setIsConvertingPdf] = useState(false);

  // AI Syllabus Tab State
  const [aiTitle, setAiTitle] = useState('');
  const [syllabusText, setSyllabusText] = useState(selectedSubject?.defaultSyllabus || '');
  const [difficulty, setDifficulty] = useState<'Standard' | 'Moderate-High' | 'Board Challenger'>('Standard');
  const [aiDuration, setAiDuration] = useState(180);
  const [patternRows, setPatternRows] = useState<PatternRow[]>(() =>
    selectedSubject?.categoryId === 'btech-sem1'
      ? PATTERN_PRESETS[0].rows
      : selectedSubject?.maxMarks === 70
      ? PATTERN_PRESETS[2].rows
      : PATTERN_PRESETS[1].rows
  );
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // AI Settings Tab State
  const [provider, setProvider] = useState<'gemini' | 'openai'>(aiSettings.provider);
  const [apiKey, setApiKey] = useState(aiSettings.apiKey);
  const [model, setModel] = useState(aiSettings.model);
  const [savedKeyMsg, setSavedKeyMsg] = useState(false);

  // Shared preview & feedback
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [generatedPreview, setGeneratedPreview] = useState<SamplePaper | null>(null);

  const handleSubjectChange = (newId: string) => {
    setTargetSubjectId(newId);
    const sub = subjects.find((s) => s.id === newId);
    if (sub) {
      setSyllabusText(sub.defaultSyllabus || '');
      if (sub.categoryId === 'btech-sem1') setPatternRows(PATTERN_PRESETS[0].rows);
      else if (sub.maxMarks === 70) setPatternRows(PATTERN_PRESETS[2].rows);
      else setPatternRows(PATTERN_PRESETS[1].rows);
    }
  };

  const handlePdfSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    setInfoMsg('');
    setGeneratedPreview(null);
    setIsReadingPdf(true);
    setPdfFileName(file.name);
    if (!pdfTitle) {
      setPdfTitle(file.name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' '));
    }

    try {
      const { text, pageCount } = await extractTextFromPdfFile(file);
      setPdfPages(pageCount);
      setExtractedText(text);
      if (!text.trim()) {
        setErrorMsg(
          'No selectable text found in this PDF (it may be a scanned image PDF). You can paste text manually below or use AI Syllabus Generator.'
        );
      } else {
        setInfoMsg(`Extracted ${pageCount} page(s) from "${file.name}". Ready to build simulator!`);
      }
    } catch (err) {
      setErrorMsg(`Could not read PDF: ${(err as Error).message}`);
    } finally {
      setIsReadingPdf(false);
    }
  };

  const handleConvertPdf = async () => {
    if (!selectedSubject || !extractedText.trim()) {
      setErrorMsg('Please upload a PDF (or paste paper text) first.');
      return;
    }
    setErrorMsg('');
    setInfoMsg('');
    setIsConvertingPdf(true);
    try {
      const result = await buildPaperFromPdfText({
        rawText: extractedText,
        title: pdfTitle || `${selectedSubject.name} — PDF Paper ${nextPaperNum}`,
        subject: selectedSubject,
        durationMinutes: pdfDuration,
        paperNumber: nextPaperNum,
        aiSettings,
      });
      setGeneratedPreview(result.paper);
      setInfoMsg(
        result.usedAi
          ? `Converted ${result.paper.questions.length} questions (${result.paper.maxMarks} Marks) and auto-generated complete AI Answer Key!`
          : result.notice || 'Converted PDF into interactive Exam Paper Simulator!'
      );
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setIsConvertingPdf(false);
    }
  };

  const handleGenerateFromSyllabus = async () => {
    if (!selectedSubject || !syllabusText.trim()) {
      setErrorMsg('Please enter your syllabus or topics first.');
      return;
    }
    if (patternRows.length === 0) {
      setErrorMsg('Add at least one section row to the paper pattern.');
      return;
    }
    setErrorMsg('');
    setInfoMsg('');
    setIsGeneratingAi(true);
    try {
      const result = await generatePaperFromSyllabus({
        subject: selectedSubject,
        title: aiTitle || `${selectedSubject.name} — Custom Paper ${nextPaperNum}`,
        syllabusText,
        patternRows,
        difficulty,
        durationMinutes: aiDuration,
        paperNumber: nextPaperNum,
        aiSettings,
      });
      setGeneratedPreview(result.paper);
      setInfoMsg(
        result.usedAi
          ? `AI generated ${result.paper.questions.length} original questions (${result.paper.maxMarks} Marks) with complete solved Answer Key!`
          : result.notice || 'Generated practice blueprint!'
      );
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveAiSettings({ provider, apiKey: apiKey.trim(), model: model.trim() });
    setSavedKeyMsg(true);
    setTimeout(() => setSavedKeyMsg(false), 2500);
  };

  const totalPatternMarks = patternRows.reduce((s, r) => s + r.count * r.marksEach, 0);
  const totalPatternQs = patternRows.reduce((s, r) => s + r.count, 0);

  const renderSubjectDropdown = () => (
    <div>
      <label className="block text-xs font-bold text-slate-700 mb-1">
        Save Inside Section / Subject
      </label>
      <select
        value={targetSubjectId}
        onChange={(e) => handleSubjectChange(e.target.value)}
        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
      >
        {categories.map((cat) =>
          cat.streams.map((st) => {
            const subs = subjects.filter(
              (s) => s.categoryId === cat.id && s.streamId === st.id
            );
            if (subs.length === 0) return null;
            return (
              <optgroup key={`${cat.id}-${st.id}`} label={`${cat.name} → ${st.name}`}>
                {subs.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.code})
                  </option>
                ))}
              </optgroup>
            );
          })
        )}
      </select>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header & Tabs */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setTab('pdf');
                setGeneratedPreview(null);
                setErrorMsg('');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                tab === 'pdf'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <FileUp className="w-4 h-4" />
              Upload PDF → Exam Simulator
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('ai');
                setGeneratedPreview(null);
                setErrorMsg('');
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                tab === 'ai'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Wand2 className="w-4 h-4" />
              AI Paper from Syllabus & Pattern
            </button>
            <button
              type="button"
              onClick={() => setTab('settings')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                tab === 'settings'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              AI Key {aiSettings.apiKey ? '✓' : '(Optional)'}
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {errorMsg && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {infoMsg && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              <span>{infoMsg}</span>
            </div>
          )}

          {/* TAB 1: PDF UPLOAD */}
          {tab === 'pdf' && (
            <div className="space-y-4">
              <div className="bg-indigo-50/60 border border-indigo-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-indigo-950">
                    Upload Sample Paper PDF → Auto-Build Exam & Answer Key
                  </h3>
                  <p className="text-xs text-indigo-800 mt-0.5">
                    Extracts sections, MCQs, marks & OR choices right in your browser.{' '}
                    {aiSettings.apiKey
                      ? 'AI Answer Key Generator is ACTIVE.'
                      : 'Tip: Add a free Gemini key in "AI Key" tab to auto-solve every question!'}
                  </p>
                </div>
                {!aiSettings.apiKey && (
                  <button
                    type="button"
                    onClick={() => setTab('settings')}
                    className="px-3 py-1.5 rounded-lg bg-white border border-indigo-300 text-indigo-700 text-xs font-bold shrink-0 cursor-pointer"
                  >
                    Connect Free AI Key
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {renderSubjectDropdown()}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Paper Title
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., B.Tech M1 End-Sem 2024"
                    value={pdfTitle}
                    onChange={(e) => setPdfTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Exam Duration
                  </label>
                  <select
                    value={pdfDuration}
                    onChange={(e) => setPdfDuration(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                  >
                    <option value={180}>3 Hours (180 mins)</option>
                    <option value={150}>2½ Hours (150 mins)</option>
                    <option value={120}>2 Hours (120 mins)</option>
                    <option value={90}>1½ Hours (90 mins)</option>
                  </select>
                </div>
              </div>

              {/* File Upload Dropzone */}
              <label className="block border-2 border-dashed border-slate-300 hover:border-indigo-500 rounded-2xl p-6 text-center bg-slate-50 hover:bg-indigo-50/30 transition cursor-pointer">
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handlePdfSelect}
                  className="hidden"
                />
                {isReadingPdf ? (
                  <div className="flex items-center justify-center gap-2 text-indigo-600 font-bold text-sm">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Extracting text from PDF...
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <FileUp className="w-8 h-8 text-indigo-600 mx-auto" />
                    <p className="text-sm font-bold text-slate-800">
                      {pdfFileName
                        ? `${pdfFileName} (${pdfPages} pages extracted)`
                        : 'Click to Upload Any Sample Paper PDF'}
                    </p>
                    <p className="text-xs text-slate-500">
                      Works 100% locally in your browser — CBSE, B.Tech, College or Custom PDFs
                    </p>
                  </div>
                )}
              </label>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700">
                    Extracted Paper Text (or paste question paper text directly)
                  </label>
                  <span className="text-[11px] text-slate-400">
                    {extractedText.length} chars
                  </span>
                </div>
                <textarea
                  rows={6}
                  value={extractedText}
                  onChange={(e) => setExtractedText(e.target.value)}
                  placeholder="Upload a PDF above or paste any sample paper text here (e.g. Q1. ... [1 Mark], Q2. ... [5 Marks])..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono bg-white"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={isConvertingPdf || !extractedText.trim()}
                  onClick={handleConvertPdf}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-bold cursor-pointer"
                >
                  {isConvertingPdf ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                  {aiSettings.apiKey
                    ? 'Convert PDF & Auto-Generate AI Answer Key'
                    : 'Build Exam Simulator from PDF'}
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: AI SYLLABUS + PATTERN GENERATOR */}
          {tab === 'ai' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {renderSubjectDropdown()}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Paper Title
                  </label>
                  <input
                    type="text"
                    placeholder={`e.g., ${selectedSubject?.name} Mock ${nextPaperNum}`}
                    value={aiTitle}
                    onChange={(e) => setAiTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Difficulty
                    </label>
                    <select
                      value={difficulty}
                      onChange={(e) =>
                        setDifficulty(e.target.value as typeof difficulty)
                      }
                      className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                    >
                      <option value="Standard">Standard</option>
                      <option value="Moderate-High">Moderate-High</option>
                      <option value="Board Challenger">Hard / Challenger</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Time
                    </label>
                    <select
                      value={aiDuration}
                      onChange={(e) => setAiDuration(Number(e.target.value))}
                      className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                    >
                      <option value={180}>3 Hours</option>
                      <option value={150}>2½ Hours</option>
                      <option value={120}>2 Hours</option>
                      <option value={60}>1 Hour</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Syllabus / Units / Topics (paste your syllabus here)
                </label>
                <textarea
                  rows={4}
                  value={syllabusText}
                  onChange={(e) => setSyllabusText(e.target.value)}
                  placeholder="Enter chapters, units, or topics (e.g., Unit 1: Matrices & Eigenvalues, Unit 2: Partial Differentiation, Unit 3: Multiple Integrals)..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs leading-relaxed"
                />
              </div>

              {/* Paper Pattern Builder */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Question Paper Pattern ({totalPatternQs} Qs • {totalPatternMarks} Marks)
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {PATTERN_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setPatternRows(preset.rows.map((r) => ({ ...r })))}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:border-indigo-500 text-slate-700 cursor-pointer"
                      >
                        {preset.label.split(':')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  {patternRows.map((row, rIdx) => (
                    <div
                      key={rIdx}
                      className="grid grid-cols-12 gap-2 items-center bg-white p-2 rounded-lg border border-slate-200 text-xs"
                    >
                      <input
                        type="text"
                        value={row.sectionName}
                        onChange={(e) =>
                          setPatternRows((prev) =>
                            prev.map((r, i) =>
                              i === rIdx ? { ...r, sectionName: e.target.value } : r
                            )
                          )
                        }
                        className="col-span-4 px-2 py-1 rounded border border-slate-300"
                        placeholder="Section"
                      />
                      <select
                        value={row.questionType}
                        onChange={(e) =>
                          setPatternRows((prev) =>
                            prev.map((r, i) =>
                              i === rIdx
                                ? { ...r, questionType: e.target.value as QuestionType }
                                : r
                            )
                          )
                        }
                        className="col-span-3 px-2 py-1 rounded border border-slate-300"
                      >
                        <option value="mcq">MCQ</option>
                        <option value="short">Short Answer</option>
                        <option value="case">Case Study</option>
                        <option value="long">Long Answer</option>
                      </select>
                      <input
                        type="number"
                        min={1}
                        max={40}
                        value={row.count}
                        onChange={(e) =>
                          setPatternRows((prev) =>
                            prev.map((r, i) =>
                              i === rIdx ? { ...r, count: Math.max(1, Number(e.target.value)) } : r
                            )
                          )
                        }
                        className="col-span-2 px-2 py-1 rounded border border-slate-300 text-center"
                        title="Number of questions"
                      />
                      <input
                        type="number"
                        min={1}
                        max={20}
                        value={row.marksEach}
                        onChange={(e) =>
                          setPatternRows((prev) =>
                            prev.map((r, i) =>
                              i === rIdx
                                ? { ...r, marksEach: Math.max(1, Number(e.target.value)) }
                                : r
                            )
                          )
                        }
                        className="col-span-1 px-1 py-1 rounded border border-slate-300 text-center"
                        title="Marks per question"
                      />
                      <label className="col-span-1 flex items-center justify-center gap-1 cursor-pointer" title="Include OR choices">
                        <input
                          type="checkbox"
                          checked={row.hasOrChoice}
                          onChange={(e) =>
                            setPatternRows((prev) =>
                              prev.map((r, i) =>
                                i === rIdx ? { ...r, hasOrChoice: e.target.checked } : r
                              )
                            )
                          }
                        />
                        <span className="text-[10px] font-bold">OR</span>
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setPatternRows((prev) => prev.filter((_, i) => i !== rIdx))
                        }
                        className="col-span-1 text-rose-500 hover:text-rose-700 flex justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setPatternRows((prev) => [
                      ...prev,
                      {
                        sectionName: `Section ${String.fromCharCode(65 + prev.length)}`,
                        questionType: 'short',
                        count: 4,
                        marksEach: 3,
                        hasOrChoice: false,
                      },
                    ])
                  }
                  className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Pattern Section Row
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Mode:{' '}
                  <strong className={aiSettings.apiKey ? 'text-emerald-700' : 'text-amber-700'}>
                    {aiSettings.apiKey
                      ? `Live AI (${aiSettings.provider.toUpperCase()} • ${aiSettings.model})`
                      : 'Offline Smart Blueprint (Add Gemini/OpenAI Key in AI Key tab for full AI questions)'}
                  </strong>
                </span>
                <button
                  type="button"
                  disabled={isGeneratingAi}
                  onClick={handleGenerateFromSyllabus}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-bold cursor-pointer"
                >
                  {isGeneratingAi ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Wand2 className="w-4 h-4" />
                  )}
                  Generate Question Paper & Answers
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: AI SETTINGS */}
          {tab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-700 space-y-1.5">
                <p className="font-bold text-slate-900 text-sm">
                  Connect Your Own AI Key (Stored Locally in Your Browser)
                </p>
                <p>
                  Your API key stays strictly inside your browser’s <code>localStorage</code> and talks directly to Google Gemini or OpenAI—never stored on any server.
                </p>
                <p>
                  Get a free Google Gemini API key from{' '}
                  <a
                    href="https://aistudio.google.com/apikey"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 font-semibold underline"
                  >
                    Google AI Studio
                  </a>{' '}
                  and paste it below to unlock automatic AI answers for uploaded PDFs and full syllabus question generation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    AI Provider
                  </label>
                  <select
                    value={provider}
                    onChange={(e) => {
                      const nextProv = e.target.value as 'gemini' | 'openai';
                      setProvider(nextProv);
                      setModel(nextProv === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini');
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                  >
                    <option value="gemini">Google Gemini (Recommended / Free Tier)</option>
                    <option value="openai">OpenAI (GPT-4o-mini / GPT-4.1-mini)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Model ID
                  </label>
                  <input
                    type="text"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  API Key
                </label>
                <input
                  type="password"
                  placeholder={provider === 'gemini' ? 'AIzaSy...' : 'sk-...'}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                {savedKeyMsg ? (
                  <span className="text-xs font-bold text-emerald-700">
                    ✓ AI Settings saved locally!
                  </span>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                >
                  Save AI Settings
                </button>
              </div>
            </form>
          )}

          {/* Generated Paper Preview Box */}
          {generatedPreview && tab !== 'settings' && (
            <div className="border-2 border-emerald-500 bg-emerald-50/40 rounded-2xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-bold text-emerald-950 text-sm">
                    Ready: {generatedPreview.title}
                  </h4>
                  <p className="text-xs text-emerald-800">
                    {generatedPreview.questions.length} Questions • {generatedPreview.maxMarks} Marks •{' '}
                    {generatedPreview.recommendedMinutes} mins • Answers & Key Included
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSavePaper(generatedPreview, false);
                      onClose();
                    }}
                    className="px-4 py-2 rounded-xl border border-emerald-600 text-emerald-800 bg-white hover:bg-emerald-50 text-xs font-bold cursor-pointer"
                  >
                    Save to {selectedSubject?.name}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSavePaper(generatedPreview, true);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Save & Start Exam Now
                  </button>
                </div>
              </div>

              <div className="max-h-40 overflow-y-auto space-y-1.5 bg-white rounded-xl p-3 border border-emerald-200 text-xs">
                {generatedPreview.questions.slice(0, 6).map((q) => (
                  <div key={q.id} className="border-b border-slate-100 pb-1 last:border-0">
                    <span className="font-bold text-slate-800">
                      Q{q.number} [{q.marks}M]:
                    </span>{' '}
                    <span className="text-slate-600">{q.primary.prompt.slice(0, 120)}</span>
                  </div>
                ))}
                {generatedPreview.questions.length > 6 && (
                  <p className="text-[11px] text-slate-400 italic">
                    + {generatedPreview.questions.length - 6} more questions ready in the simulator...
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
