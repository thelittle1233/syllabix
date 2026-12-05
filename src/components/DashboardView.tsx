import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  Search,
  X,
} from 'lucide-react';
import { EXAM_SCHEDULE, SYLLABUS } from '../data/syllabus';
import { ExamId, SubjectId, ThemeMode } from '../types';
import {
  getExamStats,
  getMilestoneLabel,
  getOverallStats,
  getSubjectStats,
} from '../utils/stats';
import { SubjectIcon } from './SubjectIcon';

interface DashboardViewProps {
  completed: Record<string, boolean>;
  revision: Record<string, boolean>;
  theme: ThemeMode;
  onSelectSubject: (subjectId: SubjectId) => void;
  onOpenExam: (examId: ExamId) => void;
  onOpenRevision: () => void;
  onToggleChapter: (chapterId: string, subjectId: SubjectId) => void;
  onToggleRevision: (chapterId: string) => void;
}

export function DashboardView({
  completed,
  revision,
  theme,
  onSelectSubject,
  onOpenExam,
  onOpenRevision,
  onToggleChapter,
  onToggleRevision,
}: DashboardViewProps) {
  const [globalQuery, setGlobalQuery] = useState('');
  const overall = getOverallStats(completed, revision);
  const milestone = getMilestoneLabel(overall.pct);

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (overall.pct / 100) * circumference;

  const searchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return [];
    const matches: Array<{
      subjectId: SubjectId;
      subjectName: string;
      isOdia?: boolean;
      chapterId: string;
      title: string;
      group: string;
      month: string;
      exam: ExamId;
      topics?: string;
    }> = [];

    for (const sub of SYLLABUS) {
      for (const ch of sub.chapters) {
        if (
          ch.title.toLowerCase().includes(q) ||
          (ch.topics && ch.topics.toLowerCase().includes(q)) ||
          ch.group.toLowerCase().includes(q) ||
          ch.month.toLowerCase().includes(q) ||
          ch.exam.toLowerCase().includes(q) ||
          sub.name.toLowerCase().includes(q)
        ) {
          matches.push({
            subjectId: sub.id,
            subjectName: sub.shortName,
            isOdia: sub.isOdia,
            chapterId: ch.id,
            title: ch.title,
            group: ch.group,
            month: ch.month,
            exam: ch.exam,
            topics: ch.topics,
          });
        }
      }
    }
    return matches;
  }, [globalQuery]);

  return (
    <div className="space-y-8">
      {/* Primary Hero Anchor */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#11192b]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              <span>OAVS Split-Up Syllabus 2026–27</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
              <span>{milestone}</span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50 [text-wrap:balance]">
              Class IX Syllabus Progress
            </h1>

            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              Track every chapter, practical, and exam unit across English, Odia, Mathematics,
              Science, Social Science, and Information Technology.
            </p>

            {/* Clean Typographic Metric Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
              <div>
                <div className="font-mono-num text-xl font-bold text-slate-900 dark:text-slate-50">
                  {overall.done}
                  <span className="text-sm font-medium text-slate-400 dark:text-slate-500">
                    /{overall.total}
                  </span>
                </div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Chapters completed
                </div>
              </div>

              <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" aria-hidden="true" />

              <div>
                <div className="font-mono-num text-xl font-bold text-slate-900 dark:text-slate-50">
                  {overall.total - overall.done}
                </div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Remaining
                </div>
              </div>

              <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" aria-hidden="true" />

              <button
                type="button"
                onClick={onOpenRevision}
                className="group text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 rounded-md"
              >
                <div className="font-mono-num text-xl font-bold text-amber-600 transition-colors group-hover:text-amber-700 dark:text-amber-400 dark:group-hover:text-amber-300">
                  {overall.revCount}
                </div>
                <div className="text-xs font-medium text-slate-500 group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-slate-200">
                  Flagged for revision
                </div>
              </button>
            </div>
          </div>

          {/* Overall Completion Ring */}
          <div className="flex items-center gap-5 self-start md:self-center">
            <div className="relative h-32 w-32 shrink-0">
              <svg viewBox="0 0 124 124" className="h-full w-full -rotate-90">
                <circle
                  cx="62"
                  cy="62"
                  r={radius}
                  fill="none"
                  strokeWidth="10"
                  className="stroke-slate-100 dark:stroke-slate-800"
                />
                <circle
                  cx="62"
                  cy="62"
                  r={radius}
                  fill="none"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="stroke-indigo-600 transition-all duration-500 ease-out dark:stroke-indigo-400"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono-num text-2xl font-bold text-slate-900 dark:text-slate-50">
                  {overall.pct}%
                </span>
                <span className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Overall
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Global Quick Search */}
        <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800/80">
          <div className="relative max-w-xl">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={globalQuery}
              onChange={(e) => setGlobalQuery(e.target.value)}
              placeholder="Search any chapter, topic, Odia lesson, or exam across all 6 subjects..."
              aria-label="Search across all 6 subjects"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-900"
            />
            {globalQuery && (
              <button
                type="button"
                onClick={() => setGlobalQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Live Cross-Subject Search Results */}
      {globalQuery.trim().length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11192b] overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Search Results
            </h2>
            <span className="font-mono-num text-xs font-medium text-slate-500 dark:text-slate-400">
              {searchResults.length} match{searchResults.length === 1 ? '' : 'es'}
            </span>
          </div>

          {searchResults.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No chapters found matching &ldquo;{globalQuery}&rdquo;. Try searching by chapter name,
              unit, month, or exam term like UT-1.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80 max-h-[420px] overflow-y-auto">
              {searchResults.map((item) => {
                const isDone = Boolean(completed[item.chapterId]);
                const isFlagged = Boolean(revision[item.chapterId]);
                return (
                  <div
                    key={item.chapterId}
                    className={`flex items-start gap-3.5 px-5 py-3.5 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40 ${
                      isDone ? 'bg-emerald-50/30 dark:bg-emerald-950/15' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleChapter(item.chapterId, item.subjectId)}
                      aria-label={isDone ? 'Mark as incomplete' : 'Mark as completed'}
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
                        onClick={() => onToggleChapter(item.chapterId, item.subjectId)}
                        className={`text-left text-sm font-semibold transition-colors ${
                          item.isOdia ? 'font-odia' : ''
                        } ${
                          isDone
                            ? 'text-slate-400 line-through dark:text-slate-500'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {item.title}
                      </button>

                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                        <button
                          type="button"
                          onClick={() => onSelectSubject(item.subjectId)}
                          className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                        >
                          {item.subjectName}
                        </button>
                        <span aria-hidden="true">·</span>
                        <span className={item.isOdia ? 'font-odia' : ''}>{item.group}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.month}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                          {item.exam}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleRevision(item.chapterId)}
                      className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        isFlagged
                          ? 'bg-amber-100/80 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                          : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1">
                        <Bookmark
                          className="h-3.5 w-3.5"
                          fill={isFlagged ? 'currentColor' : 'none'}
                        />
                        {isFlagged ? 'Flagged' : 'Revise'}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* All 6 Subjects Grid */}
      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Subjects
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Select a subject to inspect units, exam terms, and practical trackers
            </p>
          </div>
          <span className="font-mono-num hidden text-xs font-medium text-slate-500 dark:text-slate-400 sm:inline">
            6 subjects · {overall.total} items
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {SYLLABUS.map((subject) => {
            const stats = getSubjectStats(subject, completed);
            const groupCount = new Set(subject.chapters.map((c) => c.group)).size;
            const accent = theme === 'dark' ? subject.accentDarkHex : subject.accentHex;

            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onSelectSubject(subject.id)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-all duration-150 hover:border-slate-300 hover:shadow-sm dark:border-slate-800 dark:bg-[#11192b] dark:hover:border-slate-700 focus-visible:outline-2 focus-visible:outline-indigo-600"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800/90"
                      style={{ color: accent }}
                    >
                      <SubjectIcon subjectId={subject.id} className="h-5 w-5" />
                    </div>
                    <span
                      className="font-mono-num text-lg font-bold"
                      style={{ color: accent }}
                    >
                      {stats.pct}%
                    </span>
                  </div>

                  <h3
                    className={`mt-4 text-base font-bold text-slate-900 group-hover:text-indigo-700 dark:text-slate-50 dark:group-hover:text-indigo-300 transition-colors ${
                      subject.isOdia ? 'font-odia' : ''
                    }`}
                  >
                    {subject.name}
                  </h3>

                  <p className="mt-1 line-clamp-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {subject.textbook}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full transition-all duration-300 ease-out"
                      style={{ width: `${stats.pct}%`, backgroundColor: accent }}
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono-num font-medium">
                      {stats.done} / {stats.total} completed
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-600 transition-transform group-hover:translate-x-0.5 dark:text-slate-300">
                      <span>{groupCount} sections</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* OAVS 2026-27 Exam Calendar & Readiness */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
            OAVS 2026–27 Exam Calendar & Readiness
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Click any assessment to review its exact syllabus across all six subjects
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {EXAM_SCHEDULE.map((exam) => {
            const stats = getExamStats(exam.id, completed);
            return (
              <button
                key={exam.id}
                type="button"
                onClick={() => onOpenExam(exam.id)}
                className="group rounded-xl border border-slate-200 bg-white p-4 text-left transition-all duration-150 hover:border-indigo-300 dark:border-slate-800 dark:bg-[#11192b] dark:hover:border-indigo-500/50 focus-visible:outline-2 focus-visible:outline-indigo-600"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-slate-900 group-hover:text-indigo-700 dark:text-slate-50 dark:group-hover:text-indigo-300">
                      {exam.name}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {exam.dates}
                    </div>
                  </div>
                  <span className="font-mono-num text-sm font-bold text-slate-900 dark:text-slate-100">
                    {stats.pct}%
                  </span>
                </div>

                <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all duration-300 dark:bg-indigo-400"
                    style={{ width: `${stats.pct}%` }}
                  />
                </div>

                <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono-num">
                    {stats.done} / {stats.total} chapters ready
                  </span>
                  {exam.id === 'Annual' && <span>Full syllabus</span>}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
