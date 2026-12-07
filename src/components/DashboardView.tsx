import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  FileText,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { EXAM_SCHEDULE, SYLLABUS } from '../data/syllabus';
import { ExamId, NotesState, SubjectId } from '../types';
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
  notes: NotesState;
  onSelectSubject: (subjectId: SubjectId) => void;
  onOpenExam: (examId: ExamId) => void;
  onOpenRevision: () => void;
  onOpenNotes: () => void;
  onToggleChapter: (chapterId: string, subjectId: SubjectId) => void;
  onToggleRevision: (chapterId: string) => void;
}

export function DashboardView({
  completed,
  revision,
  notes,
  onSelectSubject,
  onOpenExam,
  onOpenRevision,
  onOpenNotes,
  onToggleChapter,
  onToggleRevision,
}: DashboardViewProps) {
  const [globalQuery, setGlobalQuery] = useState('');
  const overall = getOverallStats(completed, revision);
  const milestone = getMilestoneLabel(overall.pct);

  const noteCounts = useMemo(() => {
    const map = new Map<SubjectId, number>();
    for (const subject of SYLLABUS) {
      const count =
        subject.chapters.filter((chapter) => (notes.chapter[chapter.id] ?? '').trim().length > 0)
          .length + ((notes.subject[subject.id] ?? '').trim().length > 0 ? 1 : 0);
      map.set(subject.id, count);
    }
    return map;
  }, [notes]);

  const totalNotes = useMemo(
    () => Array.from(noteCounts.values()).reduce((sum, value) => sum + value, 0),
    [noteCounts]
  );

  const radius = 54;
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
          sub.name.toLowerCase().includes(q) ||
          (notes.chapter[ch.id] ?? '').toLowerCase().includes(q)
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
  }, [globalQuery, notes]);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="animate-rise relative overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 px-6 py-7 text-white shadow-[0_30px_70px_-40px_rgba(49,46,129,0.9)] sm:px-9 sm:py-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-white/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 left-1/4 h-72 w-72 rounded-full bg-fuchsia-400/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(circle_at_20%_0%,black,transparent_70%)]"
        />

        <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ring-1 ring-inset ring-white/25">
                <Sparkles className="h-3 w-3" />
                OAVS 2026–27
              </span>
              <span className="rounded-full bg-white/12 px-3 py-1 text-[11px] font-semibold ring-1 ring-inset ring-white/20">
                {milestone}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-[2.6rem]">
              Your whole syllabus, finally under control.
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-indigo-100/90 sm:text-[15px]">
              Track every chapter across six subjects, keep notes right where you study them, and
              switch on calm focus sound when it is time to sit down and work.
            </p>

            {/* Metric tiles */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="rounded-xl bg-white/10 px-3.5 py-3 ring-1 ring-inset ring-white/15">
                <div className="font-mono-num text-xl font-bold leading-none">
                  {overall.done}
                  <span className="text-sm font-medium text-indigo-200/80">/{overall.total}</span>
                </div>
                <div className="mt-1.5 text-[11px] font-medium text-indigo-100/80">
                  Chapters done
                </div>
              </div>
              <div className="rounded-xl bg-white/10 px-3.5 py-3 ring-1 ring-inset ring-white/15">
                <div className="font-mono-num text-xl font-bold leading-none">
                  {overall.total - overall.done}
                </div>
                <div className="mt-1.5 text-[11px] font-medium text-indigo-100/80">Remaining</div>
              </div>
              <button
                type="button"
                onClick={onOpenRevision}
                className="rounded-xl bg-white/10 px-3.5 py-3 text-left ring-1 ring-inset ring-white/15 transition-colors hover:bg-white/20"
              >
                <div className="font-mono-num text-xl font-bold leading-none text-amber-200">
                  {overall.revCount}
                </div>
                <div className="mt-1.5 text-[11px] font-medium text-indigo-100/80">
                  Flagged to revise
                </div>
              </button>
              <button
                type="button"
                onClick={onOpenNotes}
                className="rounded-xl bg-white/10 px-3.5 py-3 text-left ring-1 ring-inset ring-white/15 transition-colors hover:bg-white/20"
              >
                <div className="font-mono-num text-xl font-bold leading-none text-emerald-200">
                  {totalNotes}
                </div>
                <div className="mt-1.5 text-[11px] font-medium text-indigo-100/80">
                  Notes written
                </div>
              </button>
            </div>

            {/* Search */}
            <div className="relative mt-5 max-w-xl">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-200/80" />
              <input
                type="text"
                value={globalQuery}
                onChange={(event) => setGlobalQuery(event.target.value)}
                placeholder="Search any chapter, topic or note across all subjects..."
                aria-label="Search across all subjects"
                className="w-full rounded-xl border border-white/25 bg-white/12 py-2.5 pl-10 pr-9 text-sm text-white placeholder:text-indigo-200/70 outline-none transition focus:border-white/50 focus:bg-white/20 focus:ring-4 focus:ring-white/10"
              />
              {globalQuery && (
                <button
                  type="button"
                  onClick={() => setGlobalQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-indigo-100/80 hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Completion ring */}
          <div className="flex shrink-0 items-center justify-center">
            <div className="relative h-36 w-36 sm:h-40 sm:w-40">
              <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  strokeWidth="9"
                  className="stroke-white/20"
                />
                <circle
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="stroke-white transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono-num text-3xl font-extrabold leading-none">
                  {overall.pct}%
                </span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-200/90">
                  Overall
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search results */}
      {globalQuery.trim().length > 0 && (
        <section className="surface animate-rise overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">Search results</h2>
            <span className="font-mono-num text-xs font-medium text-slate-500 dark:text-slate-400">
              {searchResults.length} match{searchResults.length === 1 ? '' : 'es'}
            </span>
          </div>

          {searchResults.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              Nothing found for &ldquo;{globalQuery}&rdquo;. Try a chapter name, unit, month, or exam
              term like UT-1.
            </div>
          ) : (
            <div className="max-h-[420px] divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800/80">
              {searchResults.map((item) => {
                const isDone = Boolean(completed[item.chapterId]);
                const isFlagged = Boolean(revision[item.chapterId]);
                const chapterNote = (notes.chapter[item.chapterId] ?? '').trim();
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

                      {chapterNote && (
                        <p className="mt-1.5 flex items-start gap-1.5 rounded-lg bg-amber-50/70 px-2 py-1.5 text-xs leading-relaxed text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
                          <FileText className="mt-0.5 h-3 w-3 shrink-0" />
                          <span className="line-clamp-2">{chapterNote}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleRevision(item.chapterId)}
                      className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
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

      {/* Subjects */}
      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Subjects
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Open a subject to mark chapters, flag revision topics and write notes
            </p>
          </div>
          <span className="font-mono-num hidden text-xs font-medium text-slate-500 dark:text-slate-400 sm:inline">
            6 subjects · {overall.total} items
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {SYLLABUS.map((subject) => {
            const stats = getSubjectStats(subject, completed);
            const groupCount = new Set(subject.chapters.map((chapter) => chapter.group)).size;
            const accent = subject.accentHex;
            const accentDark = subject.accentDarkHex;
            const noteCount = noteCounts.get(subject.id) ?? 0;

            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onSelectSubject(subject.id)}
                className="surface surface-hover group flex flex-col justify-between p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105"
                      style={{
                        color: accent,
                        backgroundColor: `${accent}14`,
                      }}
                    >
                      <SubjectIcon subjectId={subject.id} className="h-5 w-5" />
                    </div>
                    <div className="text-right">
                      <div
                        className="font-mono-num text-lg font-bold leading-none dark:hidden"
                        style={{ color: accent }}
                      >
                        {stats.pct}%
                      </div>
                      <div
                        className="font-mono-num hidden text-lg font-bold leading-none dark:block"
                        style={{ color: accentDark }}
                      >
                        {stats.pct}%
                      </div>
                      <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500">
                       complete
                      </div>
                    </div>
                  </div>

                  <h3
                    className={`mt-4 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-indigo-700 dark:text-slate-50 dark:group-hover:text-indigo-300 ${
                      subject.isOdia ? 'font-odia' : ''
                    }`}
                  >
                    {subject.name}
                  </h3>

                  <p className="mt-1 line-clamp-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {subject.textbook}
                  </p>

                  {noteCount > 0 && (
                    <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700 ring-1 ring-inset ring-amber-200/70 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/25">
                      <FileText className="h-3 w-3" />
                      {noteCount} {noteCount === 1 ? 'note' : 'notes'}
                    </span>
                  )}
                </div>

                <div className="mt-5">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full transition-all duration-500 ease-out"
                      style={{
                        width: `${stats.pct}%`,
                        background: `linear-gradient(90deg, ${accent}, ${accentDark})`,
                      }}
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

      {/* Exam calendar */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Exam calendar &amp; readiness
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Tap any assessment to review its exact syllabus across all six subjects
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
                className="surface surface-hover group p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-slate-900 transition-colors group-hover:text-indigo-700 dark:text-slate-50 dark:group-hover:text-indigo-300">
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
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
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
