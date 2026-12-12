import { ArrowRight, RotateCcw } from 'lucide-react';
import type { ExamData } from '../types/quiz';
import type { ExamSessionState, QuizMode } from '../utils/storage';
import { countQuestionProgress } from '../utils/grader';

interface ExamOverviewProps {
  exams: ExamData[];
  sessions: Record<string, ExamSessionState>;
  onStartExam: (examId: ExamData['id'], mode: QuizMode) => void;
  onResetExam: (examId: ExamData['id']) => void;
}

export function ExamOverview({
  exams,
  sessions,
  onStartExam,
  onResetExam,
}: ExamOverviewProps) {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8 py-10 sm:py-14 view-enter"
    >
      <div className="flex items-baseline justify-between border-b border-[var(--ink)]/15 pb-4">
        <h1 className="font-display text-3xl font-medium tracking-[-0.02em] text-[var(--ink)]">
          Exams
        </h1>
        <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
          {exams.length} papers
        </span>
      </div>

      <section
        aria-label="Available exams"
        className="divide-y divide-[var(--line)] border-b border-[var(--line)]"
      >
        {exams.map((exam) => {
          const session = sessions[exam.id];
          const answeredQuestions = exam.questions.filter(
            (q) => countQuestionProgress(q, session?.answers[q.id]).answered > 0
          ).length;
          const hasProgress = answeredQuestions > 0 || session?.submitted;

          return (
            <article
              key={exam.id}
              className="py-6 flex flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,1fr)_220px_auto] lg:items-center lg:gap-8 transition-colors hover:bg-[var(--surface-hover)] -mx-3 px-3 rounded-[4px]"
            >
              <div className="min-w-0">
                <h2 className="font-display text-[20px] font-medium leading-snug tracking-[-0.015em] text-[var(--ink)]">
                  {exam.title}
                </h2>
                <p className="mt-1.5 font-mono text-xs text-[var(--muted)] tabular-nums">
                  {exam.term} · {exam.questions.length} questions · {exam.totalMarks.toFixed(0)} marks · {exam.durationMinutes} min
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-[var(--muted)]">Progress</p>
                  <p className="mt-0.5 font-mono text-sm font-medium text-[var(--ink)] tabular-nums">
                    {answeredQuestions}/{exam.questions.length}
                    {session?.submitted && (
                      <span className="ml-2 font-sans text-xs font-medium text-[var(--muted)]">
                        Submitted
                      </span>
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[var(--muted)]">Best</p>
                  <p className="mt-0.5 font-mono text-sm font-medium text-[var(--ink)] tabular-nums">
                    {session?.bestScore !== null && session?.bestScore !== undefined
                      ? session.bestScore.toFixed(2)
                      : '—'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
                <button
                  type="button"
                  onClick={() => onStartExam(exam.id, 'practice')}
                  className="group btn-primary inline-flex min-h-[44px] items-center gap-2 px-4 text-sm font-medium whitespace-nowrap"
                >
                  {hasProgress ? 'Resume' : 'Practice'}
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-[3px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
                </button>
                <button
                  type="button"
                  onClick={() => onStartExam(exam.id, 'exam')}
                  aria-label={`Timed Exam ${exam.shortTitle}`}
                  className="btn-secondary inline-flex min-h-[44px] items-center px-4 text-sm font-medium whitespace-nowrap"
                >
                  Timed Exam
                </button>
                {hasProgress && (
                  <button
                    type="button"
                    onClick={() => onResetExam(exam.id)}
                    aria-label={`Reset all answers for ${exam.shortTitle}`}
                    className="btn-ghost inline-flex min-h-[44px] items-center gap-1.5 px-3 text-xs font-medium whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
