import type {
  AiSettings,
  ExamQuestion,
  PatternRow,
  QuestionType,
  SamplePaper,
  SubjectConfig,
} from '../types/exam';
import { parseRawTextToPaper } from './pdfParser';

interface AiRawQuestion {
  number?: number;
  section?: string;
  marks?: number;
  type?: QuestionType;
  chapter?: string;
  pyqTag?: string;
  primary?: {
    prompt?: string;
    contextBox?: string;
    codeSnippet?: string;
    options?: string[];
    correctOptionIndex?: number;
    solution?: string;
    markingPoints?: string[];
  };
  orChoice?: {
    prompt?: string;
    options?: string[];
    correctOptionIndex?: number;
    solution?: string;
    markingPoints?: string[];
  } | null;
}

function normalizeAiQuestions(
  rawList: AiRawQuestion[],
  paperId: string,
  subjectName: string,
  sourceTag: string
): ExamQuestion[] {
  return rawList.map((rq, idx) => {
    const marks = Math.max(1, Number(rq.marks) || 1);
    const opts =
      Array.isArray(rq.primary?.options) && rq.primary!.options!.length >= 2
        ? rq.primary!.options!.slice(0, 4)
        : undefined;
    const qType: QuestionType =
      rq.type || (opts ? 'mcq' : marks >= 5 ? 'long' : 'short');

    return {
      id: `${paperId}-q${idx + 1}`,
      number: idx + 1,
      section: rq.section || 'Section A',
      marks,
      type: qType,
      chapter: rq.chapter || subjectName,
      pyqTag: rq.pyqTag || sourceTag,
      primary: {
        prompt: rq.primary?.prompt || `Question ${idx + 1}`,
        contextBox: rq.primary?.contextBox,
        codeSnippet: rq.primary?.codeSnippet,
        options: opts,
        correctOptionIndex: opts
          ? Math.min(opts.length - 1, Math.max(0, Number(rq.primary?.correctOptionIndex) || 0))
          : undefined,
        solution: rq.primary?.solution || 'Refer to standard marking scheme.',
        markingPoints:
          Array.isArray(rq.primary?.markingPoints) && rq.primary!.markingPoints!.length > 0
            ? rq.primary!.markingPoints!
            : [`${marks} mark(s) for accurate step-wise answer.`],
      },
      orChoice: rq.orChoice?.prompt
        ? {
            prompt: rq.orChoice.prompt,
            options:
              Array.isArray(rq.orChoice.options) && rq.orChoice.options.length >= 2
                ? rq.orChoice.options.slice(0, 4)
                : undefined,
            correctOptionIndex: rq.orChoice.options
              ? Math.min(
                  rq.orChoice.options.length - 1,
                  Math.max(0, Number(rq.orChoice.correctOptionIndex) || 0)
                )
              : undefined,
            solution: rq.orChoice.solution || 'Step-wise OR choice solution.',
            markingPoints:
              Array.isArray(rq.orChoice.markingPoints) && rq.orChoice.markingPoints.length > 0
                ? rq.orChoice.markingPoints
                : [`${marks} mark(s).`],
          }
        : undefined,
    };
  });
}

async function callLlmForJson(promptText: string, aiSettings: AiSettings): Promise<{ questions: AiRawQuestion[] }> {
  const apiKey = aiSettings.apiKey.trim();
  if (!apiKey) {
    throw new Error('NO_API_KEY');
  }

  if (aiSettings.provider === 'gemini') {
    const model = aiSettings.model.trim() || 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }],
        generationConfig: {
          temperature: 0.3,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Gemini API Error (${res.status}): ${errText.slice(0, 180)}`);
    }

    const data = await res.json();
    const rawContent: string =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const cleaned = rawContent.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    return Array.isArray(parsed) ? { questions: parsed } : parsed;
  }

  // OpenAI-compatible chat completions
  const model = aiSettings.model.trim() || 'gpt-4o-mini';
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: 'You are an expert academic exam-paper setter. Always return valid JSON only.',
        },
        { role: 'user', content: promptText },
      ],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI API Error (${res.status}): ${errText.slice(0, 180)}`);
  }

  const data = await res.json();
  const rawContent: string = data?.choices?.[0]?.message?.content || '';
  const parsed = JSON.parse(rawContent);
  return Array.isArray(parsed) ? { questions: parsed } : parsed;
}

const JSON_SCHEMA_GUIDE = `Return STRICT JSON in this shape:
{
  "questions": [
    {
      "number": 1,
      "section": "Section A",
      "marks": 1,
      "type": "mcq" | "assertion" | "short" | "case" | "long",
      "chapter": "Topic name",
      "pyqTag": "AI / PYQ Tag",
      "primary": {
        "prompt": "Full clear question text",
        "contextBox": "Optional passage/table/data",
        "codeSnippet": "Optional code block",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctOptionIndex": 0,
        "solution": "Complete step-by-step answer and explanation",
        "markingPoints": ["1 mark for ...", "2 marks for ..."]
      },
      "orChoice": null
    }
  ]
}
Rules:
- Omit "options" and "correctOptionIndex" on subjective (short/long) questions.
- Every single question MUST have a complete, accurate "solution" and "markingPoints".
- If an internal OR option exists, populate "orChoice" with prompt, solution, and markingPoints.`;

/**
 * Parses extracted PDF text using AI (generating full answers & marking scheme),
 * or falls back cleanly to the offline heuristic parser if no API key is configured.
 */
export async function buildPaperFromPdfText(params: {
  rawText: string;
  title: string;
  subject: SubjectConfig;
  durationMinutes: number;
  paperNumber: number;
  aiSettings: AiSettings;
}): Promise<{ paper: SamplePaper; usedAi: boolean; notice?: string }> {
  const { rawText, title, subject, durationMinutes, paperNumber, aiSettings } = params;

  if (!aiSettings.apiKey.trim()) {
    const paper = parseRawTextToPaper({
      rawText,
      title,
      subject,
      durationMinutes,
      paperNumber,
      sourceTag: 'PDF Upload',
    });
    return {
      paper,
      usedAi: false,
      notice:
        'Parsed using built-in smart PDF extractor. Add a free Gemini or OpenAI key in AI Settings anytime to auto-solve every subjective & MCQ answer.',
    };
  }

  const trimmedText = rawText.slice(0, 28000);
  const prompt = `Convert the following extracted question paper text for "${subject.name}" into structured questions AND generate accurate, complete step-by-step answers and marking points for EVERY question (even if the PDF did not include an answer key).

${JSON_SCHEMA_GUIDE}

EXTRACTED PDF TEXT:
"""
${trimmedText}
"""`;

  const res = await callLlmForJson(prompt, aiSettings);
  const paperId = `pdf-ai-paper-${Date.now()}`;
  const questions = normalizeAiQuestions(
    res.questions || [],
    paperId,
    subject.name,
    'PDF + AI Answer Key'
  );

  if (questions.length === 0) {
    const fallback = parseRawTextToPaper({
      rawText,
      title,
      subject,
      durationMinutes,
      paperNumber,
      sourceTag: 'PDF Upload',
    });
    return { paper: fallback, usedAi: false, notice: 'Used offline parser fallback.' };
  }

  const totalMarks = questions.reduce((s, q) => s + q.marks, 0);
  const secNames = Array.from(new Set(questions.map((q) => q.section)));

  return {
    usedAi: true,
    paper: {
      id: paperId,
      subjectId: subject.id,
      paperNumber,
      title: title.trim() || `${subject.name} — PDF Paper ${paperNumber}`,
      subtitle: `PDF Auto-Parsed + AI Answer Key (${questions.length} Qs • ${totalMarks}M)`,
      yearCoverage: 'PDF + AI Key',
      difficulty: 'Standard',
      maxMarks: totalMarks,
      recommendedMinutes: durationMinutes,
      sourceTag: 'PDF Upload',
      isCustom: true,
      generalInstructions: [
        `Parsed from uploaded PDF for ${subject.name} (${questions.length} questions, ${totalMarks} marks).`,
        'Complete AI-verified Answer Key & Marking Scheme unlocks after submission.',
      ],
      sections: secNames.map((name) => ({
        name,
        title: name,
        instructions: `${questions
          .filter((q) => q.section === name)
          .reduce((a, b) => a + b.marks, 0)} Marks`,
      })),
      questions,
    },
  };
}

/**
 * Generates an original Question Paper + Complete Answers from Syllabus + Exam Pattern.
 */
export async function generatePaperFromSyllabus(params: {
  subject: SubjectConfig;
  title: string;
  syllabusText: string;
  patternRows: PatternRow[];
  difficulty: 'Standard' | 'Moderate-High' | 'Board Challenger';
  durationMinutes: number;
  paperNumber: number;
  aiSettings: AiSettings;
}): Promise<{ paper: SamplePaper; usedAi: boolean; notice?: string }> {
  const {
    subject,
    title,
    syllabusText,
    patternRows,
    difficulty,
    durationMinutes,
    paperNumber,
    aiSettings,
  } = params;

  const cleanTopics = syllabusText
    .split(/[\n,;•]+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 2);
  const topics = cleanTopics.length > 0 ? cleanTopics : [subject.name];

  const paperId = `gen-paper-${Date.now()}`;
  const totalPatternMarks = patternRows.reduce(
    (sum, r) => sum + r.count * r.marksEach,
    0
  );

  // If AI API Key is present, call Gemini / OpenAI to author real original questions + solutions
  if (aiSettings.apiKey.trim()) {
    const patternSummary = patternRows
      .map(
        (r) =>
          `- ${r.sectionName}: ${r.count} question(s) of type "${r.questionType}", ${r.marksEach} mark(s) each${
            r.hasOrChoice ? ' (include internal orChoice)' : ''
          }`
      )
      .join('\n');

    const prompt = `Create a complete, original, high-quality "${subject.name}" (${subject.code}) examination paper at "${difficulty}" difficulty covering the syllabus below and strictly matching the exact question paper pattern.

SYLLABUS / TOPICS:
${syllabusText}

EXACT REQUIRED PAPER PATTERN (Total ${totalPatternMarks} Marks):
${patternSummary}

${JSON_SCHEMA_GUIDE}`;

    const res = await callLlmForJson(prompt, aiSettings);
    const questions = normalizeAiQuestions(
      res.questions || [],
      paperId,
      subject.name,
      'AI Generated'
    );
    if (questions.length > 0) {
      const actualMarks = questions.reduce((s, q) => s + q.marks, 0);
      const secNames = Array.from(new Set(questions.map((q) => q.section)));
      return {
        usedAi: true,
        paper: {
          id: paperId,
          subjectId: subject.id,
          paperNumber,
          title: title.trim() || `${subject.name} — AI Paper ${paperNumber}`,
          subtitle: `AI Generated from Syllabus (${questions.length} Qs • ${actualMarks}M)`,
          yearCoverage: 'AI Custom Paper',
          difficulty,
          maxMarks: actualMarks,
          recommendedMinutes: durationMinutes,
          sourceTag: 'AI Generated',
          isCustom: true,
          generalInstructions: [
            `AI-generated examination paper for ${subject.name} following your exact syllabus & pattern.`,
            `Total Questions: ${questions.length} | Maximum Marks: ${actualMarks} | Time: ${durationMinutes} mins.`,
          ],
          sections: secNames.map((name) => ({
            name,
            title: name,
            instructions: `${questions
              .filter((q) => q.section === name)
              .reduce((a, b) => a + b.marks, 0)} Marks`,
          })),
          questions,
        },
      };
    }
  }

  // Offline Smart Blueprint Mode (when no AI key is set yet)
  const questions: ExamQuestion[] = [];
  let qCounter = 1;
  for (const row of patternRows) {
    for (let i = 0; i < row.count; i++) {
      const topic = topics[(qCounter - 1) % topics.length];
      const altTopic = topics[(qCounter + 2) % topics.length];
      const isMcq = row.questionType === 'mcq' || row.questionType === 'assertion';

      const primary = isMcq
        ? {
            prompt: `[${topic}] Which statement/concept is most accurate regarding ${topic} in ${subject.name}? (Blueprint Practice Q${qCounter})`,
            options: [
              `Core principle & standard application of ${topic}`,
              `Inverse exception unrelated to ${topic}`,
              `Out-of-scope assumption contradicting ${topic}`,
              `None of the above`,
            ],
            correctOptionIndex: 0,
            solution: `Concept Check (${topic}): Review the definition, key formula/rule, and standard applications of ${topic}. (Add a free Gemini API key in AI Settings to auto-author full unique conceptual/numerical MCQs!)`,
            markingPoints: [`${row.marksEach} mark(s) for correct concept identification.`],
          }
        : {
            prompt:
              row.marksEach >= 5
                ? `Explain the theory, derivation/procedure, and practical applications of "${topic}" in ${subject.name} with a neat diagram or solved example. (${row.marksEach} Marks)`
                : `Define "${topic}" and explain its key principles or working steps briefly. (${row.marksEach} Marks)`,
            solution: `Model Marking Scheme (${topic} — ${row.marksEach} Marks):\n1. Definition & Core Concept (${Math.max(1, Math.floor(row.marksEach * 0.3))}M)\n2. Detailed Explanation / Derivation / Steps (${Math.max(1, Math.floor(row.marksEach * 0.5))}M)\n3. Example / Diagram / Conclusion (${Math.max(1, row.marksEach - Math.floor(row.marksEach * 0.3) - Math.floor(row.marksEach * 0.5))}M).`,
            markingPoints: [
              `Cover definition, key steps, and example/diagram for "${topic}" (${row.marksEach}M).`,
            ],
          };

      const orChoice =
        row.hasOrChoice && !isMcq
          ? {
              prompt: `OR: Discuss "${altTopic}" in ${subject.name} with suitable examples/steps. (${row.marksEach} Marks)`,
              solution: `Alternative (OR) Key for "${altTopic}": Present definition, core analytical points, and worked illustration.`,
              markingPoints: [`${row.marksEach} marks for complete answer on ${altTopic}.`],
            }
          : undefined;

      questions.push({
        id: `${paperId}-q${qCounter}`,
        number: qCounter,
        section: row.sectionName,
        marks: row.marksEach,
        type: row.questionType,
        chapter: topic,
        pyqTag: `Blueprint (${difficulty})`,
        primary,
        orChoice,
      });
      qCounter++;
    }
  }

  const secNames = Array.from(new Set(questions.map((q) => q.section)));
  return {
    usedAi: false,
    notice:
      'Generated using Offline Blueprint Mode from your syllabus & pattern. Add a free Gemini API key in AI Settings to let AI write complete original questions, numericals & exact solved answers!',
    paper: {
      id: paperId,
      subjectId: subject.id,
      paperNumber,
      title: title.trim() || `${subject.name} — Blueprint Paper ${paperNumber}`,
      subtitle: `Syllabus Blueprint (${questions.length} Qs • ${totalPatternMarks}M)`,
      yearCoverage: 'Custom Blueprint',
      difficulty,
      maxMarks: totalPatternMarks,
      recommendedMinutes: durationMinutes,
      sourceTag: 'AI Generated',
      isCustom: true,
      generalInstructions: [
        `Generated from ${topics.length} syllabus topics for ${subject.name} (${totalPatternMarks} marks).`,
        'Configure a Gemini or OpenAI API key in AI Settings for full AI-authored questions & solved answer keys.',
      ],
      sections: secNames.map((name) => ({
        name,
        title: name,
        instructions: `${questions
          .filter((q) => q.section === name)
          .reduce((a, b) => a + b.marks, 0)} Marks`,
      })),
      questions,
    },
  };
}
