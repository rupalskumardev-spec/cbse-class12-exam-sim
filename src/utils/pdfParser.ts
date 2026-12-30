import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { ExamQuestion, QuestionType, SamplePaper, SubjectConfig } from '../types/exam';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

/**
 * Extracts readable line-by-line text from an uploaded PDF file in the browser.
 */
export async function extractTextFromPdfFile(file: File): Promise<{
  text: string;
  pageCount: number;
}> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;

  const pageTexts: string[] = [];
  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();

    // Group text items by vertical Y coordinate to reconstruct real lines
    const linesMap = new Map<number, Array<{ x: number; str: string }>>();
    for (const item of content.items) {
      if (!('str' in item)) continue;
      const textItem = item as { str: string; transform: number[] };
      const y = Math.round(textItem.transform[5] / 4) * 4;
      const x = textItem.transform[4];
      const bucket = linesMap.get(y) || [];
      bucket.push({ x, str: textItem.str });
      linesMap.set(y, bucket);
    }

    const sortedYs = Array.from(linesMap.keys()).sort((a, b) => b - a);
    const pageLines = sortedYs
      .map((y) => {
        const parts = linesMap.get(y) || [];
        parts.sort((a, b) => a.x - b.x);
        return parts.map((p) => p.str).join(' ').replace(/\s+/g, ' ').trim();
      })
      .filter(Boolean);

    pageTexts.push(pageLines.join('\n'));
  }

  return {
    text: pageTexts.join('\n\n'),
    pageCount: pdf.numPages,
  };
}

function detectMarks(block: string): number {
  const patterns = [
    /\[\s*(\d{1,2})\s*(?:marks?|m)?\s*\]/i,
    /\(\s*(\d{1,2})\s*(?:marks?|m)\s*\)/i,
    /(\d{1,2})\s*(?:marks?)\s*$/im,
    /\b(\d{1,2})\s*x\s*1\s*=\s*\d+/i,
  ];
  for (const pat of patterns) {
    const m = block.match(pat);
    if (m && m[1]) {
      const val = Number(m[1]);
      if (val >= 1 && val <= 20) return val;
    }
  }
  return 0;
}

function extractMcqOptions(text: string): {
  stem: string;
  options?: string[];
} {
  // Match (a) ... (b) ... (c) ... (d) ... OR A. ... B. ... C. ... D. ...
  const optRegex = /(?:^|\n|\s)(?:\(([a-dA-D])\)|([a-dA-D])[).])\s+/g;
  const matches = Array.from(text.matchAll(optRegex));
  const filtered: Array<{ letter: string; idx: number; end: number }> = [];

  for (const m of matches) {
    const letter = (m[1] || m[2] || '').toUpperCase();
    const pos = m.index ?? 0;
    if (filtered.length === 0 && letter === 'A') {
      filtered.push({ letter, idx: pos, end: pos + m[0].length });
    } else if (
      filtered.length > 0 &&
      letter.charCodeAt(0) === filtered[filtered.length - 1].letter.charCodeAt(0) + 1
    ) {
      filtered.push({ letter, idx: pos, end: pos + m[0].length });
    }
  }

  if (filtered.length >= 4) {
    const first4 = filtered.slice(0, 4);
    const stem = text.slice(0, first4[0].idx).trim();
    const options = first4.map((cur, i) => {
      const nextIdx = i < 3 ? first4[i + 1].idx : text.length;
      return text.slice(cur.end, nextIdx).trim();
    });
    if (stem.length > 5 && options.every((o) => o.length > 0)) {
      return { stem, options };
    }
  }

  return { stem: text.trim() };
}

function parseAnswerKeyBlock(ansText: string): Record<number, { answerText: string; mcqIndex?: number }> {
  const map: Record<number, { answerText: string; mcqIndex?: number }> = {};
  if (!ansText.trim()) return map;

  const chunks = ansText.split(/(?=(?:^|\n)\s*(?:Q\.?\s*|Ans\.?\s*)?(\d{1,2})[.)\]:\s])/i);
  for (const chunk of chunks) {
    const m = chunk.match(/^\s*(?:Q\.?\s*|Ans\.?\s*)?(\d{1,2})[.)\]:\s]+([\s\S]+)/i);
    if (!m) continue;
    const qNum = Number(m[1]);
    const body = m[2].trim();
    if (!qNum || !body) continue;

    const optMatch = body.match(/^\(?([a-dA-D])\)?(?:\s|$|[.):-])/);
    const mcqIndex = optMatch ? optMatch[1].toUpperCase().charCodeAt(0) - 65 : undefined;
    map[qNum] = { answerText: body, mcqIndex };
  }
  return map;
}

/**
 * Offline smart parser converting extracted PDF / pasted text into a full playable SamplePaper.
 */
export function parseRawTextToPaper(params: {
  rawText: string;
  title: string;
  subject: SubjectConfig;
  durationMinutes: number;
  paperNumber: number;
  sourceTag?: 'PDF Upload' | 'AI Generated' | 'Custom Builder';
}): SamplePaper {
  const { rawText, title, subject, durationMinutes, paperNumber, sourceTag = 'PDF Upload' } = params;

  // Separate trailing Answer Key / Marking Scheme if present
  const ansSplit = rawText.split(/\n\s*(?:ANSWER\s*KEY|MARKING\s*SCHEME|SOLUTIONS|ANSWERS)\s*:?\s*\n/i);
  const questionsText = ansSplit[0] || rawText;
  const answerMap = parseAnswerKeyBlock(ansSplit.slice(1).join('\n'));

  const lines = questionsText.split('\n');
  let currentSection = 'Section A';

  interface RawBlock {
    num: number;
    section: string;
    raw: string;
  }

  const blocks: RawBlock[] = [];
  let activeBlock: RawBlock | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    // Detect Section header
    const secMatch = line.match(/^(SECTION\s*[-–:]?\s*[A-Z0-9]+|PART\s*[-–:]?\s*[A-Z0-9]+)\b(.*)$/i);
    if (secMatch && line.length < 75) {
      currentSection = secMatch[1].toUpperCase().replace(/\s+/g, ' ');
      continue;
    }

    // Detect new question start (Q1., Q.1, 1., 1), Question 1)
    const qStart = line.match(/^(?:Question\s+|Q\.?\s*)(\d{1,2})[.):]\s*(.*)$/i) ||
      line.match(/^(\d{1,2})[.)]\s+(.+)$/);

    if (qStart) {
      const qNum = Number(qStart[1]);
      if (qNum >= 1 && qNum <= 60) {
        if (activeBlock) blocks.push(activeBlock);
        activeBlock = {
          num: qNum,
          section: currentSection,
          raw: qStart[2] || '',
        };
        continue;
      }
    }

    if (activeBlock) {
      activeBlock.raw += '\n' + line;
    }
  }
  if (activeBlock) blocks.push(activeBlock);

  // Fallback if PDF had unnumbered paragraphs
  if (blocks.length === 0) {
    const paragraphs = questionsText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter((p) => p.length > 20)
      .slice(0, 20);
    paragraphs.forEach((p, idx) => {
      blocks.push({ num: idx + 1, section: 'Section A', raw: p });
    });
  }

  const questions: ExamQuestion[] = blocks.map((blk, i) => {
    const orParts = blk.raw.split(/\n\s*OR\s*\n/i);
    const primaryRaw = orParts[0].trim();
    const orRaw = orParts[1]?.trim();

    const parsedPrimary = extractMcqOptions(primaryRaw);
    const detectedM = detectMarks(primaryRaw);
    const marks = detectedM > 0 ? detectedM : parsedPrimary.options ? 1 : 3;
    const qType: QuestionType = parsedPrimary.options
      ? 'mcq'
      : marks >= 5
      ? 'long'
      : 'short';

    const ansEntry = answerMap[blk.num];
    const correctOpt =
      parsedPrimary.options && ansEntry?.mcqIndex !== undefined && ansEntry.mcqIndex >= 0 && ansEntry.mcqIndex < 4
        ? ansEntry.mcqIndex
        : parsedPrimary.options
        ? 0
        : undefined;

    const solutionText = ansEntry?.answerText
      ? ansEntry.answerText
      : parsedPrimary.options
      ? `Suggested Key: Option ${String.fromCharCode(65 + (correctOpt ?? 0))} (${parsedPrimary.options[correctOpt ?? 0]}). Connect an AI key in AI Settings to auto-verify and explain every answer from your PDF.`
      : `Structured Answer Key (${marks} Marks): Address the core concepts asked in "${parsedPrimary.stem.slice(0, 90)}..." with definitions, equations/examples, and concluding points. (Connect an AI key in AI Settings to auto-generate full step-wise answers.)`;

    const primaryVariant = {
      prompt: parsedPrimary.stem,
      options: parsedPrimary.options,
      correctOptionIndex: correctOpt,
      solution: solutionText,
      markingPoints: [`${marks} ${marks === 1 ? 'mark' : 'marks'} allocated as per paper pattern.`],
    };

    const orParsed = orRaw ? extractMcqOptions(orRaw) : null;
    const orVariant = orParsed
      ? {
          prompt: orParsed.stem,
          options: orParsed.options,
          correctOptionIndex: orParsed.options ? 0 : undefined,
          solution: `Alternative (OR) Question Solution (${marks} Marks): Outline key principles, steps, and conclusion clearly.`,
          markingPoints: [`${marks} marks for complete OR response.`],
        }
      : undefined;

    return {
      id: `pdf-q-${Date.now()}-${i + 1}`,
      number: i + 1,
      section: blk.section,
      marks,
      type: qType,
      chapter: subject.name,
      pyqTag: sourceTag,
      primary: primaryVariant,
      orChoice: orVariant,
    };
  });

  const totalMarks = questions.reduce((s, q) => s + q.marks, 0);
  const secNames = Array.from(new Set(questions.map((q) => q.section)));

  return {
    id: `custom-paper-${Date.now()}`,
    subjectId: subject.id,
    paperNumber,
    title: title.trim() || `${subject.name} — Imported Paper ${paperNumber}`,
    subtitle: `${sourceTag} • ${questions.length} Questions (${totalMarks} Marks)`,
    yearCoverage: sourceTag,
    difficulty: 'Standard',
    maxMarks: totalMarks,
    recommendedMinutes: durationMinutes,
    sourceTag,
    isCustom: true,
    generalInstructions: [
      `Imported into ${subject.name} (${questions.length} questions, ${totalMarks} marks).`,
      `Duration: ${durationMinutes === 180 ? '3 Hours' : durationMinutes === 150 ? '2½ Hours' : `${durationMinutes} Minutes`}.`,
    ],
    sections: secNames.map((name) => ({
      name,
      title: name,
      instructions: `${questions
        .filter((q) => q.section === name)
        .reduce((a, b) => a + b.marks, 0)} Marks`,
    })),
    questions,
  };
}
