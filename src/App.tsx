import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Flag,
  LayoutGrid,
  Moon,
  RotateCcw,
  Sun,
  X,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { EXAMS, getExamById } from './data/exams';
import type { ExamData, ImageItem } from './types/quiz';
import {
  buildSolutionAnswers,
  countQuestionProgress,
  gradeExam,
  gradeQuestion,
} from './utils/grader';
import {
  createEmptySession,
  loadExamSession,
  loadNavState,
  saveExamSession,
  saveNavState,
  type ExamSessionState,
  type QuizMode,
} from './utils/storage';
import { applyTheme, getInitialTheme, saveTheme, type Theme } from './utils/theme';
import { ExamOverview } from './components/ExamOverview';
import { QuestionRenderer } from './components/QuestionRenderer';
import { AttemptReview } from './components/AttemptReview';
import { DiagramLightbox } from './components/DiagramLightbox';

type AppView = 'overview' | 'quiz' | 'review';

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function App() {
  const initialNav = useMemo(() => {
    if (typeof window === 'undefined') {
      return { view: 'overview' as AppView, activeExamId: 'uas-2025' as ExamData['id'] };
    }
    const saved = loadNavState();
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return { view: 'quiz' as AppView, activeExamId: saved.activeExamId };
    }
    return saved;
  }, []);

  const [view, setView] = useState<AppView>(initialNav.view);
  const [activeExamId, setActiveExamId] = useState<ExamData['id']>(initialNav.activeExamId);
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme());

  useEffect(() => {
    applyTheme(theme);
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveNavState({ view, activeExamId });
  }, [view, activeExamId]);

  const [sessions, setSessions] = useState<Record<string, ExamSessionState>>(() =>
    Object.fromEntries(EXAMS.map((e) => [e.id, loadExamSession(e.id)]))
  );
  const [lightboxImage, setLightboxImage] = useState<ImageItem | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const exam = useMemo(() => getExamById(activeExamId), [activeExamId]);
  const session = sessions[activeExamId] ?? createEmptySession();
  const currentQuestion = exam.questions[session.currentIndex] ?? exam.questions[0];

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const updateSession = (
    examId: ExamData['id'],
    updater: (prev: ExamSessionState) => ExamSessionState
  ) => {
    setSessions((prevAll) => {
      const prev = prevAll[examId] ?? createEmptySession();
      const next = updater(prev);
      saveExamSession(examId, next);
      return { ...prevAll, [examId]: next };
    });
  };

  // Live elapsed timer while taking a quiz that hasn't been submitted
  useEffect(() => {
    if (view !== 'quiz' || session.submitted) return;
    const id = window.setInterval(() => {
      setSessions((prevAll) => {
        const cur = prevAll[activeExamId];
        if (!cur || cur.submitted) return prevAll;
        const next = { ...cur, elapsedSeconds: cur.elapsedSeconds + 1 };
        saveExamSession(activeExamId, next);
        return { ...prevAll, [activeExamId]: next };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [view, activeExamId, session.submitted]);

  const handleStartExam = (examId: ExamData['id'], mode: QuizMode) => {
    setActiveExamId(examId);
    updateSession(examId, (prev) => ({
      ...prev,
      mode,
      startedAt: prev.startedAt ?? Date.now(),
    }));
    setView('quiz');
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleResetExam = (examId: ExamData['id']) => {
    updateSession(examId, (prev) => ({
      ...createEmptySession(prev.mode),
      bestScore: prev.bestScore,
    }));
  };

  const handleFieldChange = (fieldId: string, value: string) => {
    const qId = currentQuestion.id;
    updateSession(activeExamId, (prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [qId]: {
          ...(prev.answers[qId] ?? {}),
          [fieldId]: value,
        },
      },
      // Un-check question when edited in practice mode so user can re-check cleanly
      checkedIds: prev.submitted ? prev.checkedIds : prev.checkedIds.filter((id) => id !== qId),
    }));
  };

  const handleChoiceChange = (choiceId: string, selected: string[]) => {
    const qId = currentQuestion.id;
    updateSession(activeExamId, (prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [qId]: {
          ...(prev.answers[qId] ?? {}),
          [choiceId]: selected,
        },
      },
      checkedIds: prev.submitted ? prev.checkedIds : prev.checkedIds.filter((id) => id !== qId),
    }));
  };

  const handleCheckQuestion = () => {
    const qId = currentQuestion.id;
    updateSession(activeExamId, (prev) => ({
      ...prev,
      checkedIds: prev.checkedIds.includes(qId) ? prev.checkedIds : [...prev.checkedIds, qId],
    }));
  };

  const handleRevealSolution = () => {
    const qId = currentQuestion.id;
    const solution = buildSolutionAnswers(currentQuestion);
    updateSession(activeExamId, (prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [qId]: solution,
      },
      checkedIds: prev.checkedIds.includes(qId) ? prev.checkedIds : [...prev.checkedIds, qId],
      revealedIds: prev.revealedIds.includes(qId) ? prev.revealedIds : [...prev.revealedIds, qId],
    }));
  };

  const handleResetQuestion = () => {
    const qId = currentQuestion.id;
    updateSession(activeExamId, (prev) => {
      const nextAnswers = { ...prev.answers };
      delete nextAnswers[qId];
      return {
        ...prev,
        answers: nextAnswers,
        checkedIds: prev.checkedIds.filter((id) => id !== qId),
        revealedIds: prev.revealedIds.filter((id) => id !== qId),
      };
    });
  };

  const handleToggleFlag = () => {
    const qId = currentQuestion.id;
    updateSession(activeExamId, (prev) => ({
      ...prev,
      flaggedIds: prev.flaggedIds.includes(qId)
        ? prev.flaggedIds.filter((id) => id !== qId)
        : [...prev.flaggedIds, qId],
    }));
  };

  const handleJumpToQuestion = (index: number) => {
    const clamped = Math.max(0, Math.min(exam.questions.length - 1, index));
    updateSession(activeExamId, (prev) => ({
      ...prev,
      currentIndex: clamped,
    }));
    setView('quiz');
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleFinishAttempt = () => {
    const graded = gradeExam(exam, session.answers);
    updateSession(activeExamId, (prev) => ({
      ...prev,
      submitted: true,
      checkedIds: exam.questions.map((q) => q.id),
      bestScore:
        prev.bestScore === null ? graded.totalEarned : Math.max(prev.bestScore, graded.totalEarned),
    }));
    setView('review');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSwitchMode = (nextMode: QuizMode) => {
    updateSession(activeExamId, (prev) => ({
      ...prev,
      mode: nextMode,
    }));
  };

  const isQuestionChecked =
    session.submitted ||
    (session.mode === 'practice' && session.checkedIds.includes(currentQuestion.id));
  const currentAnswers = session.answers[currentQuestion.id] ?? {};
  const currentGrade = useMemo(
    () => (isQuestionChecked ? gradeQuestion(currentQuestion, currentAnswers) : null),
    [isQuestionChecked, currentQuestion, currentAnswers]
  );

  const examSummary = useMemo(() => {
    let answeredQs = 0;
    for (const q of exam.questions) {
      if (countQuestionProgress(q, session.answers[q.id]).answered > 0) answeredQs++;
    }
    const graded = gradeExam(exam, session.answers);
    return { answeredQs, graded };
  }, [exam, session.answers]);

  const isFlagged = session.flaggedIds.includes(currentQuestion.id);
  const remainingSeconds = Math.max(0, exam.durationMinutes * 60 - session.elapsedSeconds);

  const renderNavigatorGrid = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-sans text-sm font-semibold text-[var(--ink)]">Questions</h2>
        <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
          {examSummary.answeredQs}/{exam.questions.length}
        </span>
      </div>

      <div className="grid grid-cols-5 gap-1.5">
        {exam.questions.map((q, idx) => {
          const isCurrent = idx === session.currentIndex;
          const prog = countQuestionProgress(q, session.answers[q.id]);
          const qChecked =
            session.submitted || (session.mode === 'practice' && session.checkedIds.includes(q.id));
          const qGrade = qChecked ? examSummary.graded.questionGrades[q.id] : null;
          const qFlagged = session.flaggedIds.includes(q.id);

          let btnStyle =
            'border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--ink)]';
          if (qGrade) {
            if (qGrade.status === 'correct') {
              btnStyle =
                'border-[var(--ok-border)] bg-[var(--ok-bg)] text-[var(--ok-ink)]';
            } else if (qGrade.status === 'partial') {
              btnStyle =
                'border-[var(--warn-border)] bg-[var(--warn-bg)] text-[var(--warn-ink)]';
            } else if (qGrade.status === 'incorrect') {
              btnStyle =
                'border-[var(--err-border)] bg-[var(--err-bg)] text-[var(--err-ink)]';
            }
          } else if (prog.answered > 0) {
            btnStyle =
              'border-[var(--ink)]/40 bg-[var(--surface-strong)] text-[var(--ink)]';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => handleJumpToQuestion(idx)}
              aria-label={`Question ${q.number}${qFlagged ? ', flagged' : ''}${
                prog.answered > 0 ? ', answered' : ''
              }`}
              aria-current={isCurrent ? 'step' : undefined}
              className={`relative flex h-9 items-center justify-center rounded-[4px] border font-mono text-xs font-medium tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-[var(--ink)] ${btnStyle} ${
                isCurrent ? 'ring-2 ring-[var(--ink)] ring-offset-1 ring-offset-[var(--bg)]' : ''
              }`}
            >
              {q.number}
              {qFlagged && (
                <Flag
                  className="absolute right-0.5 top-0.5 h-2.5 w-2.5 fill-[var(--ink)] text-[var(--ink)]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="border-t border-[var(--line)] pt-4 space-y-2.5 text-xs text-[var(--muted)]">
        <div className="flex items-center justify-between">
          <span>Mode</span>
          <div className="inline-flex rounded-[4px] bg-[var(--surface)] p-0.5">
            <button
              type="button"
              onClick={() => handleSwitchMode('practice')}
              className={`rounded-[3px] border px-2.5 py-1 text-xs font-medium transition-colors ${
                session.mode === 'practice'
                  ? 'border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]'
                  : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              Practice
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('exam')}
              className={`rounded-[3px] border px-2.5 py-1 text-xs font-medium transition-colors ${
                session.mode === 'exam'
                  ? 'border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]'
                  : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              Exam
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[var(--muted)]" />
            {session.mode === 'exam' ? 'Time Left' : 'Elapsed'}
          </span>
          <span className="font-mono font-medium text-[var(--ink)] tabular-nums">
            {session.mode === 'exam'
              ? formatTimer(remainingSeconds)
              : formatTimer(session.elapsedSeconds)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span>Marks</span>
          <span className="font-mono font-medium text-[var(--ink)] tabular-nums">
            {examSummary.graded.totalEarned.toFixed(2)} / {exam.totalMarks.toFixed(2)}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleFinishAttempt}
        className="btn-secondary w-full h-10 px-4 text-xs font-medium"
      >
        {session.submitted ? 'View Review' : 'Finish & Review'}
      </button>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Monochrome Opaque Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--bg)]">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <button
            type="button"
            onClick={() => setView('overview')}
            className="font-display text-[20px] font-medium tracking-[-0.02em] text-[var(--ink)] hover:opacity-70 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2 rounded-[4px]"
          >
            UAS PSD
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex h-full items-center gap-6 text-sm"
          >
            <button
              type="button"
              onClick={() => setView('overview')}
              aria-current={view === 'overview' ? 'page' : undefined}
              className="nav-link"
            >
              Overview
            </button>
            {EXAMS.map((item) => {
              const isActive = (view === 'quiz' || view === 'review') && activeExamId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveExamId(item.id);
                    setView('quiz');
                    setMobileNavOpen(false);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className="nav-link"
                >
                  {item.shortTitle}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            {view !== 'overview' && (
              <button
                type="button"
                onClick={() => setView('overview')}
                className="md:hidden text-xs font-medium text-[var(--muted)] hover:text-[var(--ink)] whitespace-nowrap"
              >
                Exams
              </button>
            )}
            {view === 'quiz' && (
              <button
                type="button"
                onClick={handleFinishAttempt}
                className="btn-secondary h-9 px-3.5 text-xs font-medium whitespace-nowrap shrink-0"
              >
                {session.submitted ? 'Review' : 'Finish'}
              </button>
            )}
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="btn-secondary inline-flex h-9 w-9 items-center justify-center shrink-0"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {view === 'overview' && (
        <ExamOverview
          exams={EXAMS}
          sessions={sessions}
          onStartExam={handleStartExam}
          onResetExam={handleResetExam}
        />
      )}

      {view === 'review' && (
        <AttemptReview
          exam={exam}
          answers={session.answers}
          elapsedSeconds={session.elapsedSeconds}
          onJumpToQuestion={handleJumpToQuestion}
          onRetakeExam={() => {
            handleResetExam(activeExamId);
            setView('quiz');
          }}
          onBackToOverview={() => setView('overview')}
        />
      )}

      {view === 'quiz' && (
        <div className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8 py-8 view-enter">
          <div className="mb-6 pb-5 border-b border-[var(--line)] flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl sm:text-[28px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                {exam.title}
              </h1>
              <p className="mt-1 font-mono text-xs text-[var(--muted)]">
                {exam.term} · {exam.examDate}
              </p>
            </div>
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileNavOpen((o) => !o)}
                aria-expanded={mobileNavOpen}
                className="btn-secondary inline-flex h-10 items-center gap-1.5 px-3 text-xs font-medium whitespace-nowrap"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Questions ({session.currentIndex + 1}/{exam.questions.length})
              </button>
            </div>
          </div>

          {mobileNavOpen && (
            <div className="mb-6 rounded-[6px] border border-[var(--line)] bg-[var(--bg)] p-5 lg:hidden">
              {renderNavigatorGrid()}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] gap-8 lg:gap-10 items-start">
            {/* Sticky Desktop Question Navigator */}
            <aside
              aria-label="Question navigator"
              className="hidden lg:block sticky top-20 rounded-[6px] border border-[var(--line)] bg-[var(--bg)] p-5"
            >
              {renderNavigatorGrid()}
            </aside>

            {/* Primary Question Stage */}
            <main id="main-content" className="min-w-0">
              <article className="space-y-6">
                {/* Question Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--line)]">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
                    <span className="font-mono font-semibold text-[var(--ink)] tabular-nums">
                      Q{currentQuestion.number} / {exam.questions.length}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {currentGrade
                        ? `${currentGrade.earnedMarks.toFixed(2)} / ${currentQuestion.maxMarks.toFixed(2)} marks`
                        : `${currentQuestion.maxMarks.toFixed(2)} marks`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{currentQuestion.topic}</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleFlag}
                    aria-pressed={isFlagged}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-[4px] border px-2.5 text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[var(--ink)] ${
                      isFlagged
                        ? 'border-[var(--ink)] bg-[var(--surface-strong)] text-[var(--ink)]'
                        : 'border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <Flag
                      className={`h-3.5 w-3.5 ${isFlagged ? 'fill-[var(--ink)] text-[var(--ink)]' : ''}`}
                    />
                    {isFlagged ? 'Flagged' : 'Flag'}
                  </button>
                </div>

                {/* Exact Question Prompt, Diagrams & Interactive Inputs */}
                <QuestionRenderer
                  question={currentQuestion}
                  answers={currentAnswers}
                  grade={currentGrade}
                  showFeedback={isQuestionChecked}
                  locked={session.submitted}
                  onChangeField={handleFieldChange}
                  onChangeChoice={handleChoiceChange}
                  onOpenDiagram={setLightboxImage}
                />

                {/* Grading Result & Verified Solution Explanation */}
                {isQuestionChecked && currentGrade && (
                  <div
                    role="status"
                    className={`rounded-[6px] border p-4 sm:p-5 space-y-2 ${
                      currentGrade.status === 'correct'
                        ? 'border-[var(--ok-border-soft)] bg-[var(--ok-bg)]'
                        : currentGrade.status === 'partial'
                          ? 'border-[var(--warn-border-soft)] bg-[var(--warn-bg)]'
                          : 'border-[var(--err-border-soft)] bg-[var(--err-bg)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-semibold text-sm">
                        {currentGrade.status === 'correct' ? (
                          <>
                            <Check className="h-4 w-4 text-[var(--ok-ink)]" />
                            <span className="text-[var(--ok-ink)]">Correct</span>
                          </>
                        ) : currentGrade.status === 'partial' ? (
                          <>
                            <AlertCircle className="h-4 w-4 text-[var(--warn-ink)]" />
                            <span className="text-[var(--warn-ink)]">
                              Partially correct ({currentGrade.correctCount} of{' '}
                              {currentGrade.totalItems} items)
                            </span>
                          </>
                        ) : (
                          <>
                            <X className="h-4 w-4 text-[var(--err-ink)]" />
                            <span className="text-[var(--err-ink)]">Incorrect</span>
                          </>
                        )}
                      </div>
                      <span className="font-mono text-xs font-semibold text-[var(--ink)] tabular-nums">
                        {currentGrade.earnedMarks.toFixed(2)} / {currentGrade.maxMarks.toFixed(2)}{' '}
                        marks
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--ink)]/85">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                )}

                {/* Action Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {session.mode === 'practice' && !session.submitted && (
                      <>
                        <button
                          type="button"
                          onClick={handleCheckQuestion}
                          className="btn-primary inline-flex h-10 items-center gap-1.5 px-4 text-sm font-medium whitespace-nowrap"
                        >
                          <Check className="h-4 w-4" />
                          Check
                        </button>
                        <button
                          type="button"
                          onClick={handleRevealSolution}
                          className="btn-secondary inline-flex h-10 items-center gap-1.5 px-3.5 text-sm font-medium whitespace-nowrap"
                        >
                          <Eye className="h-4 w-4 text-[var(--muted)]" />
                          Solution
                        </button>
                        <button
                          type="button"
                          onClick={handleResetQuestion}
                          className="btn-ghost inline-flex h-10 items-center gap-1.5 px-3 text-sm font-medium whitespace-nowrap"
                        >
                          <RotateCcw className="h-4 w-4" />
                          Clear
                        </button>
                      </>
                    )}
                    {session.mode === 'exam' && !session.submitted && (
                      <p className="font-mono text-xs text-[var(--muted)]">Graded when finished</p>
                    )}
                    {session.submitted && (
                      <button
                        type="button"
                        onClick={() => setView('review')}
                        className="btn-secondary inline-flex h-10 items-center px-4 text-sm font-medium whitespace-nowrap"
                      >
                        Back to Review
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={session.currentIndex === 0}
                      onClick={() => handleJumpToQuestion(session.currentIndex - 1)}
                      className="btn-secondary inline-flex h-10 items-center gap-1 px-3.5 text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </button>
                    {session.currentIndex < exam.questions.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => handleJumpToQuestion(session.currentIndex + 1)}
                        className={`${
                          session.mode === 'exam' || session.submitted
                            ? 'btn-primary'
                            : 'btn-secondary'
                        } inline-flex h-10 items-center gap-1 px-4 text-sm font-medium whitespace-nowrap`}
                      >
                        Next
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleFinishAttempt}
                        className="btn-primary inline-flex h-10 items-center gap-1 px-4 text-sm font-medium whitespace-nowrap"
                      >
                        Finish
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </main>
          </div>
        </div>
      )}

      <DiagramLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </div>
  );
}
