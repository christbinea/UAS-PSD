import type {
  ChoiceBlock,
  ExamAnswers,
  ExamData,
  FieldGrade,
  FieldSpec,
  QuestionAnswers,
  QuestionGrade,
  QuizQuestion,
} from '../types/quiz';
import { areBooleanExpressionsEquivalent } from './booleanEval';

export function normalizeTextAnswer(raw: string, caseSensitive = false): string {
  const cleaned = raw
    .trim()
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ');
  return caseSensitive ? cleaned : cleaned.toUpperCase();
}

export function extractQuestionItems(question: QuizQuestion): {
  fields: FieldSpec[];
  choices: ChoiceBlock[];
} {
  const fields: FieldSpec[] = [];
  const choices: ChoiceBlock[] = [];

  for (const block of question.blocks) {
    if (block.type === 'table') {
      for (const row of block.rows) {
        for (const cell of row) {
          if (cell.type === 'field') fields.push(cell.field);
        }
      }
    } else if (block.type === 'kmap_group') {
      for (const map of block.maps) {
        for (const row of map.cells) {
          for (const cell of row) {
            fields.push(cell);
          }
        }
        if (map.equationField) fields.push(map.equationField);
      }
    } else if (block.type === 'inline_cloze') {
      for (const line of block.lines) {
        for (const seg of line.segments) {
          if (seg.type === 'field') fields.push(seg.field);
        }
      }
    } else if (block.type === 'matching') {
      for (const row of block.rows) {
        fields.push(row.field);
      }
    } else if (block.type === 'choice') {
      choices.push(block);
    }
  }

  return { fields, choices };
}

export function isSingleFieldCorrect(rawUser: string, field: FieldSpec): boolean {
  const trimmed = rawUser.trim();
  if (!trimmed) return false;

  const normUser = normalizeTextAnswer(trimmed, field.caseSensitive);
  const candidates = [field.answer, ...(field.acceptedAnswers ?? [])];

  for (const cand of candidates) {
    if (normUser === normalizeTextAnswer(cand, field.caseSensitive)) {
      return true;
    }
  }

  // Compact whitespace comparison for binary/state strings like "0010 1010" or "4 to 16"
  const compactUser = normUser.replace(/\s+/g, '');
  if (!field.booleanEquiv) {
    for (const cand of candidates) {
      if (compactUser === normalizeTextAnswer(cand, field.caseSensitive).replace(/\s+/g, '')) {
        return true;
      }
    }
  }

  if (field.booleanEquiv) {
    return areBooleanExpressionsEquivalent(trimmed, field.answer, field.booleanEquiv);
  }

  return false;
}

export function gradeQuestion(
  question: QuizQuestion,
  answers: QuestionAnswers = {}
): QuestionGrade {
  const { fields, choices } = extractQuestionItems(question);
  const fieldGrades: Record<string, FieldGrade> = {};

  let totalWeight = 0;
  let earnedWeight = 0;
  let answeredCount = 0;
  let correctCount = 0;
  const totalItems = fields.length + choices.length;

  // Group unordered fields (e.g. two terms of a Boolean sum T1 = termA + termB)
  const grouped = new Map<string, FieldSpec[]>();
  const standalone: FieldSpec[] = [];
  for (const field of fields) {
    if (field.unorderedGroup) {
      const arr = grouped.get(field.unorderedGroup) ?? [];
      arr.push(field);
      grouped.set(field.unorderedGroup, arr);
    } else {
      standalone.push(field);
    }
  }

  // Grade standalone fields
  for (const field of standalone) {
    const w = field.weight ?? 1;
    totalWeight += w;
    const raw = typeof answers[field.id] === 'string' ? (answers[field.id] as string) : '';
    if (raw.trim().length > 0) answeredCount++;
    const ok = isSingleFieldCorrect(raw, field);
    if (ok) {
      earnedWeight += w;
      correctCount++;
    }
    fieldGrades[field.id] = {
      id: field.id,
      correct: ok,
      userValue: raw,
      expectedDisplay: field.answer,
      weight: w,
      earnedWeight: ok ? w : 0,
    };
  }

  // Grade unordered groups via bipartite/best matching (typically 2 items)
  for (const [, groupFields] of grouped) {
    const usedTargets = new Set<number>();
    const results = groupFields.map((f) => ({
      field: f,
      raw: typeof answers[f.id] === 'string' ? (answers[f.id] as string) : '',
      ok: false,
      expected: f.answer,
    }));

    // First pass: exact-position match
    for (let i = 0; i < groupFields.length; i++) {
      if (results[i].raw.trim().length > 0) answeredCount++;
      if (isSingleFieldCorrect(results[i].raw, groupFields[i])) {
        results[i].ok = true;
        usedTargets.add(i);
      }
    }

    // Second pass: match remaining user inputs against unmatched targets
    for (let i = 0; i < groupFields.length; i++) {
      if (results[i].ok || !results[i].raw.trim()) continue;
      for (let j = 0; j < groupFields.length; j++) {
        if (usedTargets.has(j)) continue;
        if (isSingleFieldCorrect(results[i].raw, groupFields[j])) {
          results[i].ok = true;
          results[i].expected = groupFields[j].answer;
          usedTargets.add(j);
          break;
        }
      }
    }

    for (const r of results) {
      const w = r.field.weight ?? 1;
      totalWeight += w;
      if (r.ok) {
        earnedWeight += w;
        correctCount++;
      }
      fieldGrades[r.field.id] = {
        id: r.field.id,
        correct: r.ok,
        userValue: r.raw,
        expectedDisplay: r.expected,
        weight: w,
        earnedWeight: r.ok ? w : 0,
      };
    }
  }

  // Grade choice blocks
  for (const choice of choices) {
    const w = choice.weight ?? 1;
    totalWeight += w;
    const raw = answers[choice.id];
    const selected = Array.isArray(raw) ? raw : typeof raw === 'string' && raw ? [raw] : [];
    if (selected.length > 0) answeredCount++;

    const correctSet = new Set(choice.correctOptions);
    let earned = 0;
    let isPerfect = false;

    if (choice.mode === 'single') {
      isPerfect = selected.length === 1 && correctSet.has(selected[0]);
      earned = isPerfect ? w : 0;
    } else {
      const hits = selected.filter((opt) => correctSet.has(opt)).length;
      const misses = selected.filter((opt) => !correctSet.has(opt)).length;
      isPerfect = hits === choice.correctOptions.length && misses === 0;
      const ratio = Math.max(0, (hits - misses) / choice.correctOptions.length);
      earned = w * ratio;
    }

    earnedWeight += earned;
    if (isPerfect) correctCount++;

    fieldGrades[choice.id] = {
      id: choice.id,
      correct: isPerfect,
      userValue: selected,
      expectedDisplay: choice.correctOptions.join(', '),
      weight: w,
      earnedWeight: earned,
    };
  }

  const rawMarks = totalWeight > 0 ? (earnedWeight / totalWeight) * question.maxMarks : 0;
  const earnedMarks = Math.round(rawMarks * 100) / 100;

  let status: QuestionGrade['status'];
  if (answeredCount === 0) {
    status = 'unanswered';
  } else if (Math.abs(earnedMarks - question.maxMarks) < 0.005) {
    status = 'correct';
  } else if (earnedMarks > 0) {
    status = 'partial';
  } else {
    status = 'incorrect';
  }

  return {
    questionId: question.id,
    earnedMarks,
    maxMarks: question.maxMarks,
    status,
    fieldGrades,
    correctCount,
    totalItems,
  };
}

export function gradeExam(
  exam: ExamData,
  allAnswers: ExamAnswers
): {
  totalEarned: number;
  totalMax: number;
  percentage: number;
  questionGrades: Record<string, QuestionGrade>;
  correctQuestions: number;
  partialQuestions: number;
  incorrectQuestions: number;
  unansweredQuestions: number;
} {
  const questionGrades: Record<string, QuestionGrade> = {};
  let totalEarned = 0;
  let correctQuestions = 0;
  let partialQuestions = 0;
  let incorrectQuestions = 0;
  let unansweredQuestions = 0;

  for (const q of exam.questions) {
    const g = gradeQuestion(q, allAnswers[q.id]);
    questionGrades[q.id] = g;
    totalEarned += g.earnedMarks;
    if (g.status === 'correct') correctQuestions++;
    else if (g.status === 'partial') partialQuestions++;
    else if (g.status === 'incorrect') incorrectQuestions++;
    else unansweredQuestions++;
  }

  totalEarned = Math.round(totalEarned * 100) / 100;
  const percentage = Math.round((totalEarned / exam.totalMarks) * 10000) / 100;

  return {
    totalEarned,
    totalMax: exam.totalMarks,
    percentage,
    questionGrades,
    correctQuestions,
    partialQuestions,
    incorrectQuestions,
    unansweredQuestions,
  };
}

export function buildSolutionAnswers(question: QuizQuestion): QuestionAnswers {
  const { fields, choices } = extractQuestionItems(question);
  const sol: QuestionAnswers = {};
  for (const f of fields) {
    sol[f.id] = f.answer;
  }
  for (const c of choices) {
    sol[c.id] = [...c.correctOptions];
  }
  return sol;
}

export function countQuestionProgress(
  question: QuizQuestion,
  answers: QuestionAnswers = {}
): { answered: number; total: number } {
  const { fields, choices } = extractQuestionItems(question);
  let answered = 0;
  for (const f of fields) {
    const val = answers[f.id];
    if (typeof val === 'string' && val.trim().length > 0) answered++;
  }
  for (const c of choices) {
    const val = answers[c.id];
    if (Array.isArray(val) && val.length > 0) answered++;
  }
  return { answered, total: fields.length + choices.length };
}
