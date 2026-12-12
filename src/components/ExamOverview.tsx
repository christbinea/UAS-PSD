import { ArrowRight, Clock, BookOpen, RotateCcw } from 'lucide-react';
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
    <main className="mx-auto w-full max-w-6xl px-6 py-8 sm:py-10 space-y-9">
      <section className="max-w-3xl space-y-3">
        <p className="text-sm font-medium text-blue-700">
          Pengantar Sistem Dijital · Fakultas Ilmu Komputer
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          Interactive UTS &amp; UAS Practice Simulator
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          Work through every question from the UAS 2025, UAS 2024, UAS 2022, and UTS 2023 exams
          with original circuit schematics, timing diagrams, interactive state tables, and Karnaugh
          maps. All answers and Boolean equations are automatically verified against mathematically
          checked solutions.
        </p>
      </section>

      <section aria-label="Available exams" className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {exams.map((exam) => {
          const session = sessions[exam.id];
          const answeredQuestions = exam.questions.filter(
            (q) => countQuestionProgress(q, session?.answers[q.id]).answered > 0
          ).length;
          const hasProgress = answeredQuestions > 0 || session?.submitted;
          const topicsPreview = Array.from(new Set(exam.questions.map((q) => q.topic))).slice(0, 5);

          return (
            <article
              key={exam.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
            >
              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>{exam.term}</span>
                    <span aria-hidden="true">·</span>
                    <span>{exam.questions.length} Questions</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{exam.totalMarks.toFixed(2)} Marks</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{exam.durationMinutes} mins</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">{exam.title}</h2>
                  <p className="text-sm text-slate-600">{exam.course}</p>
                </div>

                <div className="border-t border-slate-100 pt-4 space-y-2">
                  <p className="text-xs font-medium text-slate-500">Key Topics Covered</p>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {topicsPreview.join(' · ')}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-xs text-slate-500">Progress</p>
                    <p className="mt-0.5 font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {answeredQuestions}/{exam.questions.length}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Best Score</p>
                    <p className="mt-0.5 font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {session?.bestScore !== null && session?.bestScore !== undefined
                        ? `${session.bestScore.toFixed(2)}`
                        : '—'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Status</p>
                    <p className="mt-0.5 text-sm font-medium text-slate-800">
                      {session?.submitted
                        ? 'Submitted'
                        : hasProgress
                          ? 'In Progress'
                          : 'Not Started'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => onStartExam(exam.id, 'practice')}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 whitespace-nowrap"
                >
                  <BookOpen className="h-4 w-4" />
                  {hasProgress ? `Resume ${exam.shortTitle}` : `Practice ${exam.shortTitle}`}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onStartExam(exam.id, 'exam')}
                  aria-label={`Timed Exam ${exam.shortTitle}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 whitespace-nowrap"
                >
                  <Clock className="h-4 w-4 text-slate-600" />
                  Timed Exam
                </button>
                {hasProgress && (
                  <button
                    type="button"
                    onClick={() => onResetExam(exam.id)}
                    aria-label={`Reset all answers for ${exam.shortTitle}`}
                    className="ml-auto inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 whitespace-nowrap"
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

      <section className="border-t border-slate-200 pt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-600">
        <div className="space-y-1.5">
          <h3 className="text-sm font-semibold text-slate-900">Exact PDF Fidelity</h3>
          <p className="leading-relaxed">
            Every question prompt, table layout, Karnaugh map, and original circuit schematic is
            preserved verbatim from all four UTS and UAS exam papers.
          </p>
        </div>
        <div className="space-y-1.5">
          <h3 className="text-sm font-semibold text-slate-900">Boolean & Partial Credit Grading</h3>
          <p className="leading-relaxed">
            Boolean equations are checked via truth-table equivalence (including don&apos;t-cares
            and term order), and multi-part tables award accurate partial marks.
          </p>
        </div>
        <div className="space-y-1.5">
          <h3 className="text-sm font-semibold text-slate-900">Verified Answer Keys</h3>
          <p className="leading-relaxed">
            Every answer—including questions that were missed in the original attempt reviews—has
            been independently derived and verified against circuit logic.
          </p>
        </div>
      </section>
    </main>
  );
}
