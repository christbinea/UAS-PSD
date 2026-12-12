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
    <main className="mx-auto w-full max-w-6xl px-6 py-8 sm:py-10 space-y-8">
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500">
              Attempt Review · {exam.term} · {exam.examDate}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{exam.title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onRetakeExam}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" />
              Retake Exam
            </button>
            <button
              type="button"
              onClick={onBackToOverview}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              All Exams
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 border-t border-slate-200 pt-6">
          <div>
            <p className="text-xs text-slate-500">Final Grade</p>
            <p className="mt-1 font-mono text-3xl font-bold text-slate-900 tabular-nums">
              {result.totalEarned.toFixed(2)}
              <span className="text-base font-normal text-slate-500">
                {' '}
                / {result.totalMax.toFixed(2)}
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Full Marks</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-emerald-700 tabular-nums">
              {result.correctQuestions}
              <span className="text-sm font-normal text-slate-500"> / {exam.questions.length}</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Partial / Incorrect</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {result.partialQuestions} / {result.incorrectQuestions + result.unansweredQuestions}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Time Taken</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {formatDuration(elapsedSeconds)}
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-slate-900">Question Breakdown</h2>
          <div
            role="tablist"
            aria-label="Filter questions by result"
            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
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
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left text-xs font-semibold text-slate-600">
                <th className="px-4 py-3">Question</th>
                <th className="px-4 py-3">Topic</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Mark</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredQuestions.map((q) => {
                const g = result.questionGrades[q.id];
                const qIndex = exam.questions.findIndex((item) => item.id === q.id);
                return (
                  <tr key={q.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-4 py-3 font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                      Q{q.number}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{q.topic}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {g.status === 'correct' && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                          <Check className="h-4 w-4" /> Correct
                        </span>
                      )}
                      {g.status === 'partial' && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                          <AlertCircle className="h-4 w-4" /> Partially correct ({g.correctCount}/
                          {g.totalItems})
                        </span>
                      )}
                      {g.status === 'incorrect' && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700">
                          <X className="h-4 w-4" /> Incorrect
                        </span>
                      )}
                      {g.status === 'unanswered' && (
                        <span className="text-xs font-medium text-slate-500">Not answered</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-900 whitespace-nowrap">
                      {g.earnedMarks.toFixed(2)} / {g.maxMarks.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onJumpToQuestion(qIndex)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 hover:underline"
                      >
                        Review <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filteredQuestions.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-sm text-slate-500">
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
