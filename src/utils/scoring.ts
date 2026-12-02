import type { ExamAttempt, ExamQuestion, SamplePaper, StudentResponse } from '../types/exam';

export interface QuestionEvaluation {
  question: ExamQuestion;
  variantKey: 'primary' | 'or';
  maxMarks: number;
  isObjectiveAutoGraded: boolean;
  autoAwardedMarks: number;
  selfAwardedMarks: number;
  effectiveMarks: number;
  isCorrectMcq?: boolean;
  hasSubMcqs: boolean;
}

export interface PaperScoreSummary {
  totalMaxMarks: number;
  autoObjectiveMaxMarks: number;
  autoObjectiveObtained: number;
  subjectiveMaxMarks: number;
  subjectiveSelfEvaluatedMarks: number;
  totalObtainedMarks: number;
  attemptedCount: number;
  correctMcqCount: number;
  totalMcqCount: number;
  evaluations: QuestionEvaluation[];
}

export function isQuestionAttempted(_q: ExamQuestion, resp?: StudentResponse): boolean {
  if (!resp) return false;
  if (resp.selectedOption !== undefined) return true;
  if (resp.subMcqAnswers && Object.keys(resp.subMcqAnswers).length > 0) return true;
  if (resp.writtenAnswer && resp.writtenAnswer.trim().length > 0) return true;
  return resp.status === 'answered' || resp.status === 'answered_marked';
}

export function evaluatePaperAttempt(
  paper: SamplePaper,
  attempt?: ExamAttempt
): PaperScoreSummary {
  let totalMaxMarks = 0;
  let autoObjectiveMaxMarks = 0;
  let autoObjectiveObtained = 0;
  let subjectiveMaxMarks = 0;
  let subjectiveSelfEvaluatedMarks = 0;
  let attemptedCount = 0;
  let correctMcqCount = 0;
  let totalMcqCount = 0;

  const evaluations: QuestionEvaluation[] = paper.questions.map((q) => {
    totalMaxMarks += q.marks;
    const resp = attempt?.responses[q.id];
    const variantKey = resp?.selectedVariant || 'primary';
    const variant = variantKey === 'or' && q.orChoice ? q.orChoice : q.primary;

    if (isQuestionAttempted(q, resp)) {
      attemptedCount++;
    }

    // Pure 1M MCQ / Assertion-Reason
    if (variant.options && variant.correctOptionIndex !== undefined && !variant.subQuestions?.length) {
      totalMcqCount++;
      autoObjectiveMaxMarks += q.marks;
      const isCorrect = resp?.selectedOption === variant.correctOptionIndex;
      const awarded = isCorrect ? q.marks : 0;
      if (isCorrect) correctMcqCount++;
      autoObjectiveObtained += awarded;
      return {
        question: q,
        variantKey,
        maxMarks: q.marks,
        isObjectiveAutoGraded: true,
        autoAwardedMarks: awarded,
        selfAwardedMarks: awarded,
        effectiveMarks: awarded,
        isCorrectMcq: isCorrect,
        hasSubMcqs: false,
      };
    }

    // Sub-questions (could be mixed MCQ + short answers, like English Reading/Literature!)
    if (variant.subQuestions && variant.subQuestions.length > 0) {
      let subAutoMax = 0;
      let subAutoGot = 0;
      let anySubMcq = false;
      for (const sq of variant.subQuestions) {
        if (sq.options && sq.correctOptionIndex !== undefined) {
          anySubMcq = true;
          totalMcqCount++;
          subAutoMax += sq.marks;
          if (resp?.subMcqAnswers?.[sq.id] === sq.correctOptionIndex) {
            subAutoGot += sq.marks;
            correctMcqCount++;
          }
        }
      }
      const remainingSubjMax = Math.max(0, q.marks - subAutoMax);
      autoObjectiveMaxMarks += subAutoMax;
      autoObjectiveObtained += subAutoGot;
      subjectiveMaxMarks += remainingSubjMax;

      // Default selfAwardedMarks covers subjective portion (user sets 0..remainingSubjMax, or total)
      const selfSubj =
        resp?.selfAwardedMarks !== undefined
          ? Math.min(remainingSubjMax, Math.max(0, resp.selfAwardedMarks))
          : 0;
      subjectiveSelfEvaluatedMarks += selfSubj;

      return {
        question: q,
        variantKey,
        maxMarks: q.marks,
        isObjectiveAutoGraded: remainingSubjMax === 0 && anySubMcq,
        autoAwardedMarks: subAutoGot,
        selfAwardedMarks: selfSubj,
        effectiveMarks: subAutoGot + selfSubj,
        hasSubMcqs: anySubMcq,
      };
    }

    // Pure Subjective question (2M, 3M, 4M, 5M, 6M)
    subjectiveMaxMarks += q.marks;
    const selfGot =
      resp?.selfAwardedMarks !== undefined
        ? Math.min(q.marks, Math.max(0, resp.selfAwardedMarks))
        : 0;
    subjectiveSelfEvaluatedMarks += selfGot;

    return {
      question: q,
      variantKey,
      maxMarks: q.marks,
      isObjectiveAutoGraded: false,
      autoAwardedMarks: 0,
      selfAwardedMarks: selfGot,
      effectiveMarks: selfGot,
      hasSubMcqs: false,
    };
  });

  return {
    totalMaxMarks,
    autoObjectiveMaxMarks,
    autoObjectiveObtained,
    subjectiveMaxMarks,
    subjectiveSelfEvaluatedMarks,
    totalObtainedMarks: autoObjectiveObtained + subjectiveSelfEvaluatedMarks,
    attemptedCount,
    correctMcqCount,
    totalMcqCount,
    evaluations,
  };
}
