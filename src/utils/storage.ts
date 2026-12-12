import type { ExamAnswers, ExamId } from '../types/quiz';

export type QuizMode = 'practice' | 'exam';

export interface ExamSessionState {
  answers: ExamAnswers;
  checkedIds: string[];
  revealedIds: string[];
  flaggedIds: string[];
  currentIndex: number;
  mode: QuizMode;
  startedAt: number | null;
  elapsedSeconds: number;
  submitted: boolean;
  bestScore: number | null;
}

const STORAGE_KEY_PREFIX = 'psd_exam_studio_v1_';

export function createEmptySession(mode: QuizMode = 'practice'): ExamSessionState {
  return {
    answers: {},
    checkedIds: [],
    revealedIds: [],
    flaggedIds: [],
    currentIndex: 0,
    mode,
    startedAt: Date.now(),
    elapsedSeconds: 0,
    submitted: false,
    bestScore: null,
  };
}

export function loadExamSession(examId: string): ExamSessionState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_PREFIX + examId);
    if (!raw) return createEmptySession();
    const parsed = JSON.parse(raw) as Partial<ExamSessionState>;
    return {
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      checkedIds: Array.isArray(parsed.checkedIds) ? parsed.checkedIds : [],
      revealedIds: Array.isArray(parsed.revealedIds) ? parsed.revealedIds : [],
      flaggedIds: Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds : [],
      currentIndex: typeof parsed.currentIndex === 'number' ? parsed.currentIndex : 0,
      mode: parsed.mode === 'exam' ? 'exam' : 'practice',
      startedAt: typeof parsed.startedAt === 'number' ? parsed.startedAt : Date.now(),
      elapsedSeconds: typeof parsed.elapsedSeconds === 'number' ? parsed.elapsedSeconds : 0,
      submitted: Boolean(parsed.submitted),
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : null,
    };
  } catch {
    return createEmptySession();
  }
}

export function saveExamSession(examId: string, state: ExamSessionState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY_PREFIX + examId, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export interface NavState {
  view: 'overview' | 'quiz' | 'review';
  activeExamId: ExamId;
}

const VALID_EXAM_IDS = new Set<ExamId>(['uas-2025', 'uas-2024', 'uas-2022', 'uts-2023']);
const NAV_STORAGE_KEY = STORAGE_KEY_PREFIX + 'nav';

export function loadNavState(): NavState {
  try {
    const raw = window.localStorage.getItem(NAV_STORAGE_KEY);
    if (!raw) return { view: 'overview', activeExamId: 'uas-2025' };
    const parsed = JSON.parse(raw) as Partial<NavState>;
    const view =
      parsed.view === 'quiz' || parsed.view === 'review' || parsed.view === 'overview'
        ? parsed.view
        : 'overview';
    const activeExamId: ExamId =
      parsed.activeExamId && VALID_EXAM_IDS.has(parsed.activeExamId as ExamId)
        ? (parsed.activeExamId as ExamId)
        : 'uas-2025';
    return { view, activeExamId };
  } catch {
    return { view: 'overview', activeExamId: 'uas-2025' };
  }
}

export function saveNavState(state: NavState): void {
  try {
    window.localStorage.setItem(NAV_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}
