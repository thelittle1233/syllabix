import { Bookmark, CalendarDays, Check } from 'lucide-react';
import { EXAM_SCHEDULE, SYLLABUS } from '../data/syllabus';
import { ExamId, SubjectId, ThemeMode } from '../types';
import { getExamStats } from '../utils/stats';
import { SubjectIcon } from './SubjectIcon';

interface ExamReadinessViewProps {
  selectedExam: ExamId;
  completed: Record<string, boolean>;
  revision: Record<string, boolean>;
  theme: ThemeMode;
  onSelectExam: (examId: ExamId) => void;
  onToggleChapter: (chapterId: string, subjectId: SubjectId) => void;
  onToggleRevision: (chapterId: string) => void;
  onSelectSubject: (subjectId: SubjectId) => void;
}

export function ExamReadinessView({
  selectedExam,
  completed,
  revision,
  theme,
  onSelectExam,
  onToggleChapter,
  onToggleRevision,
  onSelectSubject,
}: ExamReadinessViewProps) {
  const examObj = EXAM_SCHEDULE.find((e) => e.id === selectedExam) || EXAM_SCHEDULE[0];
  const examStats = getExamStats(examObj.id, completed);

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#11192b]">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
              <CalendarDays className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
                {examObj.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                Scheduled: {examObj.dates}
                {examObj.id === 'Annual' ? ' · Full Class IX Syllabus Included' : ''}
              </p>
            </div>
          </div>

          <div className="sm:text-right">
            <div className="font-mono-num text-3xl font-extrabold leading-none text-indigo-600 dark:text-indigo-400">
              {examStats.pct}%
            </div>
            <div className="font-mono-num mt-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              {examStats.done} / {examStats.total} chapters ready
            </div>
          </div>
        </div>

        <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300 dark:bg-indigo-400"
            style={{ width: `${examStats.pct}%` }}
          />
        </div>
      </section>

      {/* Exam Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Select OAVS exam"
        className="flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#11192b]"
      >
        {EXAM_SCHEDULE.map((exam) => {
          const isActive = exam.id === selectedExam;
          const st = getExamStats(exam.id, completed);
          return (
            <button
              key={exam.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectExam(exam.id)}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
              }`}
            >
              <span>{exam.id}</span>
              <span
                className={`font-mono-num text-[11px] ${
                  isActive ? 'text-indigo-100' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {st.pct}%
              </span>
            </button>
          );
        })}
      </div>

      {/* Subject-wise Breakdown for Selected Exam */}
      <div className="space-y-4">
        {SYLLABUS.map((subject) => {
          const items = subject.chapters.filter(
            (c) => examObj.id === 'Annual' || c.exam === examObj.id
          );
          if (items.length === 0) return null;

          const done = items.filter((c) => Boolean(completed[c.id])).length;
          const pct = Math.round((done / items.length) * 100);
          const accent = theme === 'dark' ? subject.accentDarkHex : subject.accentHex;

          return (
            <section
              key={subject.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11192b]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                <button
                  type="button"
                  onClick={() => onSelectSubject(subject.id)}
                  className="flex items-center gap-2.5 text-left hover:opacity-80"
                >
                  <span style={{ color: accent }}>
                    <SubjectIcon subjectId={subject.id} className="h-4 w-4" />
                  </span>
                  <span
                    className={`text-sm font-bold text-slate-900 dark:text-slate-100 ${
                      subject.isOdia ? 'font-odia' : ''
                    }`}
                  >
                    {subject.name}
                  </span>
                </button>

                <div className="flex items-center gap-3 text-xs">
                  <span className="font-mono-num font-semibold text-slate-700 dark:text-slate-200">
                    {pct}% ready
                  </span>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                    ·
                  </span>
                  <span className="font-mono-num text-slate-500 dark:text-slate-400">
                    {done} / {items.length}
                  </span>
                  <div className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 sm:block">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: accent }}
                    />
                  </div>
                </div>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {items.map((chapter) => {
                  const isDone = Boolean(completed[chapter.id]);
                  const isFlagged = Boolean(revision[chapter.id]);

                  return (
                    <div
                      key={chapter.id}
                      className={`flex items-start gap-3.5 px-5 py-3.5 transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/30 ${
                        isDone ? 'bg-emerald-50/35 dark:bg-emerald-950/15' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleChapter(chapter.id, subject.id)}
                        aria-label={isDone ? 'Mark incomplete' : 'Mark completed'}
                        aria-pressed={isDone}
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          isDone
                            ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500'
                            : 'border-slate-300 bg-white hover:border-emerald-500 dark:border-slate-600 dark:bg-slate-900'
                        }`}
                      >
                        {isDone && <Check className="h-3.5 w-3.5" strokeWidth={2.75} />}
                      </button>

                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => onToggleChapter(chapter.id, subject.id)}
                          className={`text-left text-sm font-semibold transition-colors ${
                            subject.isOdia ? 'font-odia text-[15px]' : ''
                          } ${
                            isDone
                              ? 'text-slate-400 line-through dark:text-slate-500'
                              : 'text-slate-900 hover:text-indigo-700 dark:text-slate-100 dark:hover:text-indigo-300'
                          }`}
                        >
                          {chapter.title}
                        </button>

                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                          <span className={subject.isOdia ? 'font-odia' : ''}>{chapter.group}</span>
                          <span aria-hidden="true">·</span>
                          <span className={subject.isOdia ? 'font-odia' : ''}>{chapter.month}</span>
                          {examObj.id === 'Annual' && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                                {chapter.exam}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleRevision(chapter.id)}
                        aria-pressed={isFlagged}
                        className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                          isFlagged
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                            : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1">
                          <Bookmark
                            className="h-3.5 w-3.5"
                            fill={isFlagged ? 'currentColor' : 'none'}
                          />
                          <span>{isFlagged ? 'Revise' : 'Flag'}</span>
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
