import { useState } from 'react';
import { Check, X, AlertCircle, RotateCcw, ArrowRight } from 'lucide-react';
import type { ExamAnswers, ExamData } from '../types/quiz';
import { gradeExam } from '../utils/grader';

interface AttemptReviewProps {
  exam: ExamData;
  answers: ExamAnswers;
  elapsedSeconds: number;
  onJumpToQuestion: (index: number) => void;
  onRetakeExam: () => void;
  onBackToOverview: () => void;
}

function formatDuration(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hrs > 0) return `${hrs}h ${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

export function AttemptReview({
  exam,
  answers,
  elapsedSeconds,
  onJumpToQuestion,
  onRetakeExam,
  onBackToOverview,
}: AttemptReviewProps) {
  const [filter, setFilter] = useState<'all' | 'needs_review' | 'correct'>('all');
  const result = gradeExam(exam, answers);

  const filteredQuestions = exam.questions.filter((q) => {
    const g = result.questionGrades[q.id];
    if (filter === 'correct') return g.status === 'correct';
    if (filter === 'needs_review') return g.status !== 'correct';
    return true;
  });

  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8 py-10 view-enter space-y-10"
    >
      <section className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--ink)]">
              {exam.title}
            </h1>
            <p className="mt-1 font-mono text-xs text-[var(--muted)]">
              Attempt Review · {exam.term} · {exam.examDate}
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onRetakeExam}
              className="btn-secondary inline-flex h-10 items-center gap-1.5 px-4 text-sm font-medium whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" />
              Retake
            </button>
            <button
              type="button"
              onClick={onBackToOverview}
              className="btn-primary inline-flex h-10 items-center px-4 text-sm font-medium whitespace-nowrap"
            >
              All Exams
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-[var(--line)] py-6">
          <div>
            <p className="text-xs text-[var(--muted)]">Grade</p>
            <p className="mt-1 font-mono text-3xl font-semibold text-[var(--ink)] tabular-nums">
              {result.totalEarned.toFixed(2)}
              <span className="text-sm font-normal text-[var(--muted)]">
                {' '}
                / {result.totalMax.toFixed(2)}
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--muted)]">Full Marks</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-[var(--ok-ink)] tabular-nums">
              {result.correctQuestions}
              <span className="text-sm font-normal text-[var(--muted)]"> / {exam.questions.length}</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--muted)]">Partial / Wrong</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-[var(--ink)] tabular-nums">
              {result.partialQuestions} / {result.incorrectQuestions + result.unansweredQuestions}
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--muted)]">Time</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-[var(--ink)] tabular-nums">
              {formatDuration(elapsedSeconds)}
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-[var(--ink)]">
            Question Breakdown
          </h2>
          <div
            role="tablist"
            aria-label="Filter questions by result"
            className="inline-flex items-center gap-1 rounded-[4px] bg-[var(--surface)] p-0.5"
          >
            {(
              [
                { id: 'all', label: `All (${exam.questions.length})` },
                {
                  id: 'needs_review',
                  label: `Needs Review (${exam.questions.length - result.correctQuestions})`,
                },
                { id: 'correct', label: `Correct (${result.correctQuestions})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-[3px] border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]'
                    : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-[6px] border border-[var(--line)] bg-[var(--bg)]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--line)] bg-[var(--surface)] text-left text-xs font-semibold text-[var(--muted)]">
                <th className="px-4 py-3">Question</th>
                <th className="px-4 py-3">Topic</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Mark</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {filteredQuestions.map((q) => {
                const g = result.questionGrades[q.id];
                const qIndex = exam.questions.findIndex((item) => item.id === q.id);
                return (
                  <tr key={q.id} className="hover:bg-[var(--surface-hover)] transition-colors">
                    <td className="px-4 py-3 font-mono font-semibold text-[var(--ink)] tabular-nums whitespace-nowrap">
                      Q{q.number}
                    </td>
                    <td className="px-4 py-3 text-[var(--ink)]">{q.topic}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {g.status === 'correct' && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ok-ink)]">
                          <Check className="h-4 w-4" /> Correct
                        </span>
                      )}
                      {g.status === 'partial' && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--warn-ink)]">
                          <AlertCircle className="h-4 w-4" /> Partially correct ({g.correctCount}/
                          {g.totalItems})
                        </span>
                      )}
                      {g.status === 'incorrect' && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--err-ink)]">
                          <X className="h-4 w-4" /> Incorrect
                        </span>
                      )}
                      {g.status === 'unanswered' && (
                        <span className="text-xs font-medium text-[var(--muted)]">Not answered</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-[var(--ink)] whitespace-nowrap">
                      {g.earnedMarks.toFixed(2)} / {g.maxMarks.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onJumpToQuestion(qIndex)}
                        className="group inline-flex items-center gap-1 text-xs font-medium text-[var(--ink)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--ink)] rounded-[4px]"
                      >
                        Review{' '}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-[2px] motion-reduce:transition-none" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filteredQuestions.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-sm text-[var(--muted)]">
                    No questions match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
