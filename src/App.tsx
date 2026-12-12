import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Flag,
  LayoutGrid,
  RotateCcw,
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
    if (typeof window === 'undefined') return { view: 'overview' as AppView, activeExamId: 'uas-2025' as ExamData['id'] };
    const saved = loadNavState();
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return { view: 'quiz' as AppView, activeExamId: saved.activeExamId };
    }
    return saved;
  }, []);

  const [view, setView] = useState<AppView>(initialNav.view);
  const [activeExamId, setActiveExamId] = useState<ExamData['id']>(initialNav.activeExamId);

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
        <h2 className="text-sm font-semibold text-slate-900">Quiz Navigation</h2>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {examSummary.answeredQs}/{exam.questions.length}
        </span>
      </div>

      <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-4 xl:grid-cols-5 gap-2">
        {exam.questions.map((q, idx) => {
          const isCurrent = idx === session.currentIndex;
          const prog = countQuestionProgress(q, session.answers[q.id]);
          const qChecked =
            session.submitted || (session.mode === 'practice' && session.checkedIds.includes(q.id));
          const qGrade = qChecked ? examSummary.graded.questionGrades[q.id] : null;
          const qFlagged = session.flaggedIds.includes(q.id);

          let btnStyle = 'border-slate-200 bg-white text-slate-700 hover:border-slate-400';
          if (qGrade) {
            if (qGrade.status === 'correct') {
              btnStyle = 'border-emerald-600 bg-emerald-50 text-emerald-900';
            } else if (qGrade.status === 'partial') {
              btnStyle = 'border-amber-500 bg-amber-50 text-amber-900';
            } else if (qGrade.status === 'incorrect') {
              btnStyle = 'border-red-500 bg-red-50 text-red-900';
            }
          } else if (prog.answered > 0) {
            btnStyle = 'border-blue-300 bg-blue-50 text-blue-900';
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
              className={`relative flex h-10 items-center justify-center rounded-lg border font-mono text-xs font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${btnStyle} ${
                isCurrent ? 'ring-2 ring-blue-700 ring-offset-1' : ''
              }`}
            >
              {q.number}
              {qFlagged && (
                <Flag
                  className="absolute right-1 top-1 h-2.5 w-2.5 fill-amber-500 text-amber-600"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="border-t border-slate-200 pt-3 space-y-2 text-xs text-slate-600">
        <div className="flex items-center justify-between">
          <span>Mode</span>
          <div className="inline-flex rounded-md bg-slate-100 p-0.5">
            <button
              type="button"
              onClick={() => handleSwitchMode('practice')}
              className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
                session.mode === 'practice'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Practice
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('exam')}
              className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
                session.mode === 'exam'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Exam
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-slate-500" />
            {session.mode === 'exam' ? 'Time Left' : 'Elapsed'}
          </span>
          <span className="font-mono font-semibold text-slate-900 tabular-nums">
            {session.mode === 'exam'
              ? formatTimer(remainingSeconds)
              : formatTimer(session.elapsedSeconds)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span>Current Marks</span>
          <span className="font-mono font-semibold text-slate-900 tabular-nums">
            {examSummary.graded.totalEarned.toFixed(2)} / {exam.totalMarks.toFixed(2)}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleFinishAttempt}
        className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        {session.submitted ? 'View Attempt Review' : 'Finish & Review Attempt'}
      </button>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => setView('overview')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            PSD Exam Studio
          </button>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => setView('overview')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                view === 'overview'
                  ? 'text-blue-700 underline underline-offset-8 decoration-2'
                  : 'hover:text-slate-900'
              }`}
            >
              Overview
            </button>
            {EXAMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveExamId(item.id);
                  setView('quiz');
                }}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                  (view === 'quiz' || view === 'review') && activeExamId === item.id
                    ? 'text-blue-700 underline underline-offset-8 decoration-2'
                    : 'hover:text-slate-900'
                }`}
              >
                {item.shortTitle}
              </button>
            ))}
          </nav>

          {/* Zone 3: Single primary CTA */}
          <div className="flex items-center shrink-0">
            {view === 'quiz' ? (
              <button
                type="button"
                onClick={handleFinishAttempt}
                className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                Finish & Review
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleStartExam(activeExamId, 'practice')}
                className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                Start Practice
              </button>
            )}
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
        <div className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 py-6 sm:py-8">
          {/* Exam Switcher & Mobile Drawer Trigger */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-xs text-slate-500">
                {exam.course} · {exam.examDate}
              </p>
              <h1 className="text-xl font-bold text-slate-900">{exam.title}</h1>
            </div>
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileNavOpen((o) => !o)}
                aria-expanded={mobileNavOpen}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
              >
                <LayoutGrid className="h-4 w-4" />
                Questions ({session.currentIndex + 1}/{exam.questions.length})
              </button>
            </div>
          </div>

          {mobileNavOpen && (
            <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 lg:hidden">
              {renderNavigatorGrid()}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-6 items-start">
            {/* Sticky Desktop Question Navigator */}
            <aside
              aria-label="Question navigator"
              className="hidden lg:block sticky top-24 rounded-xl border border-slate-200 bg-white p-5"
            >
              {renderNavigatorGrid()}
            </aside>

            {/* Primary Question Stage */}
            <main className="space-y-6 min-w-0">
              <article className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6">
                {/* Question Header Bar */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-slate-900">
                        Question {currentQuestion.number} of {exam.questions.length}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        Mark{' '}
                        {currentGrade
                          ? `${currentGrade.earnedMarks.toFixed(2)} out of ${currentQuestion.maxMarks.toFixed(2)}`
                          : `${currentQuestion.maxMarks.toFixed(2)}`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{currentQuestion.topic}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleFlag}
                    aria-pressed={isFlagged}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      isFlagged
                        ? 'border-amber-400 bg-amber-50 text-amber-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <Flag
                      className={`h-3.5 w-3.5 ${isFlagged ? 'fill-amber-500 text-amber-600' : ''}`}
                    />
                    {isFlagged ? 'Flagged' : 'Flag Question'}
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
                    className={`rounded-xl border p-4 sm:p-5 space-y-2 ${
                      currentGrade.status === 'correct'
                        ? 'border-emerald-200 bg-emerald-50/60'
                        : currentGrade.status === 'partial'
                          ? 'border-amber-200 bg-amber-50/60'
                          : 'border-red-200 bg-red-50/60'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-semibold text-sm">
                        {currentGrade.status === 'correct' ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-700" />
                            <span className="text-emerald-900">Correct</span>
                          </>
                        ) : currentGrade.status === 'partial' ? (
                          <>
                            <AlertCircle className="h-4 w-4 text-amber-700" />
                            <span className="text-amber-900">
                              Partially correct ({currentGrade.correctCount} of{' '}
                              {currentGrade.totalItems} items)
                            </span>
                          </>
                        ) : (
                          <>
                            <X className="h-4 w-4 text-red-700" />
                            <span className="text-red-900">Incorrect</span>
                          </>
                        )}
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-800 tabular-nums">
                        {currentGrade.earnedMarks.toFixed(2)} / {currentGrade.maxMarks.toFixed(2)}{' '}
                        marks
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                )}

                {/* Action Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {session.mode === 'practice' && !session.submitted && (
                      <>
                        <button
                          type="button"
                          onClick={handleCheckQuestion}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 whitespace-nowrap"
                        >
                          <Check className="h-4 w-4" />
                          Check Answer
                        </button>
                        <button
                          type="button"
                          onClick={handleRevealSolution}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 whitespace-nowrap"
                        >
                          <Eye className="h-4 w-4 text-slate-600" />
                          Show Solution
                        </button>
                        <button
                          type="button"
                          onClick={handleResetQuestion}
                          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap"
                        >
                          <RotateCcw className="h-4 w-4" />
                          Clear
                        </button>
                      </>
                    )}
                    {session.mode === 'exam' && !session.submitted && (
                      <p className="text-xs text-slate-500">
                        Exam mode active — answers will be graded when you click Finish &amp;
                        Review.
                      </p>
                    )}
                    {session.submitted && (
                      <button
                        type="button"
                        onClick={() => setView('review')}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
                      >
                        Back to Attempt Review
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={session.currentIndex === 0}
                      onClick={() => handleJumpToQuestion(session.currentIndex - 1)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </button>
                    {session.currentIndex < exam.questions.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => handleJumpToQuestion(session.currentIndex + 1)}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap"
                      >
                        Next
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleFinishAttempt}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap"
                      >
                        Finish Attempt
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
