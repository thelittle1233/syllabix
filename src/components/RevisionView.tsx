import { Bookmark, Check, X } from 'lucide-react';
import { SYLLABUS } from '../data/syllabus';
import { SubjectId, ThemeMode } from '../types';
import { SubjectIcon } from './SubjectIcon';

interface RevisionViewProps {
  completed: Record<string, boolean>;
  revision: Record<string, boolean>;
  theme: ThemeMode;
  onToggleChapter: (chapterId: string, subjectId: SubjectId) => void;
  onToggleRevision: (chapterId: string) => void;
  onSelectSubject: (subjectId: SubjectId) => void;
  onGoDashboard: () => void;
}

export function RevisionView({
  completed,
  revision,
  theme,
  onToggleChapter,
  onToggleRevision,
  onSelectSubject,
  onGoDashboard,
}: RevisionViewProps) {
  const flaggedSubjects = SYLLABUS.map((subject) => ({
    subject,
    items: subject.chapters.filter((ch) => Boolean(revision[ch.id])),
  })).filter((entry) => entry.items.length > 0);

  const totalFlagged = flaggedSubjects.reduce((acc, s) => acc + s.items.length, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Revision Watchlist
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Chapters flagged for focused review before unit tests, mid-term, and annual exams
          </p>
        </div>
        <span className="font-mono-num text-xs font-semibold text-slate-500 dark:text-slate-400">
          {totalFlagged} chapter{totalFlagged === 1 ? '' : 's'} flagged
        </span>
      </div>

      {flaggedSubjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center dark:border-slate-700 dark:bg-[#11192b]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
            <Bookmark className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-bold text-slate-900 dark:text-slate-100">
            No chapters flagged for revision yet
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
            Open any subject and select Flag on challenging chapters to collect them here for rapid
            pre-exam review.
          </p>
          <button
            type="button"
            onClick={onGoDashboard}
            className="mt-5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            Browse Subjects
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {flaggedSubjects.map(({ subject, items }) => {
            const accent = theme === 'dark' ? subject.accentDarkHex : subject.accentHex;
            return (
              <section
                key={subject.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#11192b]"
              >
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/60">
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

                  <span className="font-mono-num text-xs font-semibold text-amber-700 dark:text-amber-400">
                    {items.length} to revise
                  </span>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {items.map((chapter) => {
                    const isDone = Boolean(completed[chapter.id]);
                    return (
                      <div
                        key={chapter.id}
                        className={`flex items-start gap-3.5 px-5 py-4 transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/30 ${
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

                          {chapter.topics && (
                            <p
                              className={`mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400 ${
                                subject.isOdia ? 'font-odia text-[13px]' : ''
                              }`}
                            >
                              {chapter.topics}
                            </p>
                          )}

                          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                            <span className={subject.isOdia ? 'font-odia' : ''}>
                              {chapter.group}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                              {chapter.exam}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className={subject.isOdia ? 'font-odia' : ''}>
                              {chapter.month}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleRevision(chapter.id)}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-rose-400 whitespace-nowrap"
                        >
                          <X className="h-3.5 w-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
