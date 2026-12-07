import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  FileText,
  Search,
  X,
} from 'lucide-react';
import { EXAM_SCHEDULE } from '../data/syllabus';
import {
  ChapterItem,
  ExamId,
  GroupMode,
  NotesState,
  StatusFilter,
  SubjectData,
  SubjectId,
  ThemeMode,
} from '../types';
import { getSubjectStats } from '../utils/stats';
import { NoteEditor } from './NoteEditor';
import { SubjectIcon } from './SubjectIcon';

interface SubjectViewProps {
  subject: SubjectData;
  completed: Record<string, boolean>;
  revision: Record<string, boolean>;
  bonusDone: Record<string, boolean>;
  notes: NotesState;
  collapsed: Record<string, boolean>;
  groupMode: GroupMode;
  statusFilter: StatusFilter;
  examFilter: ExamId | 'ALL';
  searchQuery: string;
  theme: ThemeMode;
  onBack: () => void;
  onSetGroupMode: (mode: GroupMode) => void;
  onSetStatusFilter: (status: StatusFilter) => void;
  onSetExamFilter: (exam: ExamId | 'ALL') => void;
  onSetSearchQuery: (query: string) => void;
  onToggleChapter: (chapterId: string, subjectId: SubjectId) => void;
  onToggleRevision: (chapterId: string) => void;
  onToggleGroupCollapse: (groupKey: string) => void;
  onToggleWholeGroup: (chapterIds: string[], markDone: boolean) => void;
  onToggleBonus: (key: string) => void;
  onSetChapterNote: (chapterId: string, text: string) => void;
  onSetSubjectNote: (subjectId: SubjectId, text: string) => void;
}

export function SubjectView({
  subject,
  completed,
  revision,
  bonusDone,
  notes,
  collapsed,
  groupMode,
  statusFilter,
  examFilter,
  searchQuery,
  theme,
  onBack,
  onSetGroupMode,
  onSetStatusFilter,
  onSetExamFilter,
  onSetSearchQuery,
  onToggleChapter,
  onToggleRevision,
  onToggleGroupCollapse,
  onToggleWholeGroup,
  onToggleBonus,
  onSetChapterNote,
  onSetSubjectNote,
}: SubjectViewProps) {
  const stats = getSubjectStats(subject, completed);
  const accent = theme === 'dark' ? subject.accentDarkHex : subject.accentHex;
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);
  const [subjectNotesOpen, setSubjectNotesOpen] = useState(false);

  useEffect(() => {
    setOpenNoteId(null);
    setSubjectNotesOpen(false);
  }, [subject.id]);

  const subjectNote = notes.subject[subject.id] ?? '';
  const chapterNoteCount = subject.chapters.filter(
    (chapter) => (notes.chapter[chapter.id] ?? '').trim().length > 0
  ).length;

  const groupedChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = subject.chapters.filter((ch) => {
      const isDone = Boolean(completed[ch.id]);
      if (statusFilter === 'done' && !isDone) return false;
      if (statusFilter === 'pending' && isDone) return false;
      if (examFilter !== 'ALL' && ch.exam !== examFilter) return false;
      if (
        q &&
        !(
          ch.title.toLowerCase().includes(q) ||
          (ch.topics && ch.topics.toLowerCase().includes(q)) ||
          ch.group.toLowerCase().includes(q) ||
          ch.month.toLowerCase().includes(q) ||
          ch.exam.toLowerCase().includes(q) ||
          (notes.chapter[ch.id] ?? '').toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return true;
    });

    const groups: Array<{ name: string; subtitle?: string; items: ChapterItem[] }> = [];

    if (groupMode === 'exam') {
      for (const exObj of EXAM_SCHEDULE) {
        const items = filtered.filter((c) => c.exam === exObj.id);
        if (items.length > 0) {
          groups.push({ name: exObj.name, subtitle: exObj.dates, items });
        }
      }
    } else {
      const map = new Map<string, ChapterItem[]>();
      for (const ch of filtered) {
        const existing = map.get(ch.group);
        if (existing) {
          existing.push(ch);
        } else {
          map.set(ch.group, [ch]);
        }
      }
      map.forEach((items, name) => {
        groups.push({ name, items });
      });
    }

    return groups;
  }, [subject.chapters, completed, statusFilter, examFilter, searchQuery, groupMode, notes]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 || statusFilter !== 'all' || examFilter !== 'ALL';

  const actDoneCount = subject.bonusActivities
    ? subject.bonusActivities.filter((_, i) => Boolean(bonusDone[`act-${i}`])).length
    : 0;
  const projDoneCount = subject.bonusProjects
    ? subject.bonusProjects.filter((_, i) => Boolean(bonusDone[`proj-${i}`])).length
    : 0;

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 font-semibold text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Dashboard</span>
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">{subject.shortName}</span>
      </div>

      {/* Subject summary */}
      <section className="animate-rise relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800 dark:bg-[#0f172a]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-24 h-56 w-56 rounded-full opacity-[0.12] blur-3xl"
          style={{ backgroundColor: accent }}
        />
        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
              style={{ color: accent, backgroundColor: `${accent}16` }}
            >
              <SubjectIcon subjectId={subject.id} className="h-6 w-6" />
            </div>
            <div>
              <h1
                className={`text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50 ${
                  subject.isOdia ? 'font-odia' : ''
                }`}
              >
                {subject.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                Textbook: {subject.textbook}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {subject.code}
                </span>
                {chapterNoteCount > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-amber-700 ring-1 ring-inset ring-amber-200/70 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/25">
                    <FileText className="h-3 w-3" />
                    {chapterNoteCount} chapter {chapterNoteCount === 1 ? 'note' : 'notes'}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="sm:text-right">
            <div
              className="font-mono-num text-3xl font-extrabold leading-none"
              style={{ color: accent }}
            >
              {stats.pct}%
            </div>
            <div className="font-mono-num mt-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              {stats.done} of {stats.total} chapters completed
            </div>
          </div>
        </div>

        <div className="relative mt-5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${stats.pct}%`,
              background: `linear-gradient(90deg, ${accent}, ${theme === 'dark' ? subject.accentDarkHex : subject.accentHex})`,
            }}
          />
        </div>
      </section>

      {/* Subject notes */}
      <section className="overflow-hidden rounded-2xl border border-amber-200/70 bg-amber-50/40 dark:border-amber-500/20 dark:bg-amber-500/[0.06]">
        <button
          type="button"
          onClick={() => setSubjectNotesOpen((prev) => !prev)}
          aria-expanded={subjectNotesOpen}
          className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
              <FileText className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-bold text-slate-900 dark:text-slate-100">
                {subject.shortName} notes
              </span>
              <span className="block truncate text-xs font-medium text-slate-500 dark:text-slate-400">
                {subjectNote.trim()
                  ? `${subjectNote.trim().slice(0, 90)}${subjectNote.trim().length > 90 ? '…' : ''}`
                  : 'Formulas, doubts and reminders for this subject'}
              </span>
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            {subjectNote.trim() ? 'Saved' : 'Write a note'}
            {subjectNotesOpen ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </span>
        </button>

        {subjectNotesOpen && (
          <div className="border-t border-amber-200/70 px-5 py-4 dark:border-amber-500/20">
            <NoteEditor
              value={subjectNote}
              onChange={(text) => onSetSubjectNote(subject.id, text)}
              placeholder={`Write anything about ${subject.shortName}: formulas, doubts, teacher tips, revision reminders...`}
              ariaLabel={`${subject.shortName} subject notes`}
              minRows={4}
            />
          </div>
        )}
      </section>

      {/* Grouping & filters */}
      <div className="flex flex-col justify-between gap-3 xl:flex-row xl:items-center">
        <div
          role="tablist"
          aria-label="Chapter grouping mode"
          className="inline-flex w-fit rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#0f172a]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={groupMode === 'section'}
            onClick={() => onSetGroupMode('section')}
            className={`shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              groupMode === 'section'
                ? 'bg-indigo-600 text-white shadow-sm dark:bg-indigo-500'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            Group by Unit / Section
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={groupMode === 'exam'}
            onClick={() => onSetGroupMode('exam')}
            className={`shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              groupMode === 'exam'
                ? 'bg-indigo-600 text-white shadow-sm dark:bg-indigo-500'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            Group by Exam Term
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-60 sm:flex-none">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => onSetSearchQuery(event.target.value)}
              placeholder="Search chapter, topic or note..."
              aria-label={`Search ${subject.shortName} chapters`}
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-8 text-xs font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-800 dark:bg-[#0f172a] dark:text-slate-100 dark:placeholder:text-slate-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSetSearchQuery('')}
                aria-label="Clear subject search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <select
            aria-label="Filter by completion status"
            value={statusFilter}
            onChange={(event) => onSetStatusFilter(event.target.value as StatusFilter)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-[#0f172a] dark:text-slate-200"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending Only</option>
            <option value="done">Completed Only</option>
          </select>

          <select
            aria-label="Filter by exam term"
            value={examFilter}
            onChange={(event) => onSetExamFilter(event.target.value as ExamId | 'ALL')}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-[#0f172a] dark:text-slate-200"
          >
            <option value="ALL">All Exams</option>
            {EXAM_SCHEDULE.map((exam) => (
              <option key={exam.id} value={exam.id}>
                {exam.id}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                onSetSearchQuery('');
                onSetStatusFilter('all');
                onSetExamFilter('ALL');
              }}
              className="whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-500/10"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Chapter groups */}
      {groupedChapters.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-[#0f172a]">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            No chapters match your current filters.
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Try clearing the search term or switching exam and status filters.
          </p>
          <button
            type="button"
            onClick={() => {
              onSetSearchQuery('');
              onSetStatusFilter('all');
              onSetExamFilter('ALL');
            }}
            className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {groupedChapters.map((group) => {
            const gKey = `${subject.id}::${groupMode}::${group.name}`;
            const isCollapsed = Boolean(collapsed[gKey]);
            const gDone = group.items.filter((c) => Boolean(completed[c.id])).length;
            const gPct = Math.round((gDone / group.items.length) * 100);
            const allDone = gDone === group.items.length;

            return (
              <section
                key={gKey}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-[#0f172a]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50/70 px-5 py-3.5 dark:bg-slate-900/50">
                  <button
                    type="button"
                    onClick={() => onToggleGroupCollapse(gKey)}
                    aria-expanded={!isCollapsed}
                    className="flex min-w-0 flex-1 items-center gap-2.5 rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  >
                    <span className="shrink-0 text-slate-400 dark:text-slate-500">
                      {isCollapsed ? (
                        <ChevronRight className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`text-sm font-bold text-slate-900 dark:text-slate-100 ${
                          subject.isOdia ? 'font-odia' : ''
                        }`}
                      >
                        {group.name}
                      </span>
                      {group.subtitle && (
                        <span className="ml-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                          · {group.subtitle}
                        </span>
                      )}
                    </div>
                  </button>

                  <div className="flex shrink-0 items-center gap-4">
                    <div className="flex items-center gap-2.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="font-mono-num font-semibold text-slate-700 dark:text-slate-200">
                        {gPct}%
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">
                        {gDone}/{group.items.length}
                      </span>
                    </div>

                    <div className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 sm:block">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${gPct}%`, backgroundColor: accent }}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onToggleWholeGroup(
                          group.items.map((item) => item.id),
                          !allDone
                        )
                      }
                      className="whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
                    >
                      {allDone ? 'Undo Group' : 'Mark All Done'}
                    </button>
                  </div>
                </div>

                {!isCollapsed && (
                  <div className="divide-y divide-slate-100 border-t border-slate-200 dark:divide-slate-800/80 dark:border-slate-800">
                    {group.items.map((chapter) => {
                      const isDone = Boolean(completed[chapter.id]);
                      const isFlagged = Boolean(revision[chapter.id]);
                      const chapterNote = notes.chapter[chapter.id] ?? '';
                      const hasNote = chapterNote.trim().length > 0;
                      const isNoteOpen = openNoteId === chapter.id;

                      return (
                        <div
                          key={chapter.id}
                          className={`transition-colors ${
                            isDone ? 'bg-emerald-50/35 dark:bg-emerald-950/15' : ''
                          }`}
                        >
                          <div className="flex items-start gap-3.5 px-5 py-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/25">
                            <button
                              type="button"
                              onClick={() => onToggleChapter(chapter.id, subject.id)}
                              aria-label={
                                isDone
                                  ? `Mark ${chapter.title} incomplete`
                                  : `Mark ${chapter.title} completed`
                              }
                              aria-pressed={isDone}
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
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
                                className={`text-left text-sm font-semibold leading-snug transition-colors ${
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
                                  {chapter.month}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                                  {chapter.exam}
                                </span>
                                {chapter.weight && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-mono-num font-medium text-emerald-700 dark:text-emerald-400">
                                      {chapter.weight}
                                    </span>
                                  </>
                                )}
                                {groupMode === 'exam' && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className={subject.isOdia ? 'font-odia' : ''}>
                                      {chapter.group}
                                    </span>
                                  </>
                                )}
                              </div>

                              {hasNote && !isNoteOpen && (
                                <button
                                  type="button"
                                  onClick={() => setOpenNoteId(chapter.id)}
                                  className="mt-2 flex w-full items-start gap-1.5 rounded-lg border border-amber-200/70 bg-amber-50/60 px-2.5 py-1.5 text-left text-xs leading-relaxed text-amber-900 transition-colors hover:bg-amber-100/70 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-200 dark:hover:bg-amber-500/15"
                                >
                                  <FileText className="mt-0.5 h-3 w-3 shrink-0" />
                                  <span className="line-clamp-2">{chapterNote}</span>
                                </button>
                              )}
                            </div>

                            <div className="flex shrink-0 items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenNoteId(isNoteOpen ? null : chapter.id)
                                }
                                aria-expanded={isNoteOpen}
                                aria-label={hasNote ? 'Edit chapter note' : 'Add chapter note'}
                                title={hasNote ? 'Edit note' : 'Add note'}
                                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
                                  hasNote
                                    ? 'bg-amber-100 text-amber-800 hover:bg-amber-200/80 dark:bg-amber-500/20 dark:text-amber-300 dark:hover:bg-amber-500/30'
                                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                                }`}
                              >
                                <FileText className="h-3.5 w-3.5" />
                                <span className="hidden sm:inline">
                                  {hasNote ? 'Note' : 'Add note'}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() => onToggleRevision(chapter.id)}
                                aria-pressed={isFlagged}
                                title={isFlagged ? 'Remove revision flag' : 'Flag for revision'}
                                className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                                  isFlagged
                                    ? 'bg-amber-100 text-amber-800 hover:bg-amber-200/80 dark:bg-amber-500/20 dark:text-amber-300 dark:hover:bg-amber-500/30'
                                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                                }`}
                              >
                                <span className="inline-flex items-center gap-1.5">
                                  <Bookmark
                                    className="h-3.5 w-3.5"
                                    fill={isFlagged ? 'currentColor' : 'none'}
                                  />
                                  <span className="hidden sm:inline">
                                    {isFlagged ? 'Revise' : 'Flag'}
                                  </span>
                                </span>
                              </button>
                            </div>
                          </div>

                          {isNoteOpen && (
                            <div className="px-5 pb-4 pl-[3.25rem]">
                              <NoteEditor
                                value={chapterNote}
                                onChange={(text) => onSetChapterNote(chapter.id, text)}
                                placeholder="Write your note for this chapter: key points, formulas, questions to ask..."
                                ariaLabel={`Note for ${chapter.title}`}
                                minRows={3}
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* Marking scheme */}
      {subject.markingScheme.length > 0 && (
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-[#0f172a]">
          <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Weightage &amp; Marking Scheme — {subject.shortName}
            </h2>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {subject.markingScheme.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 px-5 py-3 text-sm"
              >
                <span
                  className={`font-medium text-slate-700 dark:text-slate-300 ${
                    subject.isOdia ? 'font-odia' : ''
                  }`}
                >
                  {row.label}
                </span>
                <span className="font-mono-num shrink-0 font-semibold text-indigo-700 dark:text-indigo-300">
                  {row.marks}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Maths activities */}
      {subject.bonusActivities && (
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-[#0f172a]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Maths Suggested Activities
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                OAVS target: complete at least 10 out of {subject.bonusActivities.length} laboratory
                activities
              </p>
            </div>
            <div className="font-mono-num text-xs font-semibold text-slate-700 dark:text-slate-200">
              {actDoneCount} / {subject.bonusActivities.length} done
              {actDoneCount >= 10 && (
                <span className="ml-2 text-emerald-600 dark:text-emerald-400">· Target met</span>
              )}
            </div>
          </div>

          <div className="grid max-h-[380px] grid-cols-1 divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800/80 md:grid-cols-2 md:divide-y-0">
            {subject.bonusActivities.map((text, idx) => {
              const key = `act-${idx}`;
              const isDone = Boolean(bonusDone[key]);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onToggleBonus(key)}
                  aria-pressed={isDone}
                  className={`flex items-start gap-3 border-b border-slate-100 px-5 py-3 text-left text-xs transition-colors hover:bg-slate-50 dark:border-slate-800/80 dark:hover:bg-slate-800/40 md:odd:border-r ${
                    isDone ? 'bg-emerald-50/40 dark:bg-emerald-950/20' : ''
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      isDone
                        ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500'
                        : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                    }`}
                  >
                    {isDone && <Check className="h-3 w-3" strokeWidth={2.75} />}
                  </span>
                  <span
                    className={`leading-relaxed ${
                      isDone
                        ? 'text-slate-400 line-through dark:text-slate-500'
                        : 'font-medium text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {text}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {subject.bonusProjects && (
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-[#0f172a]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Maths Projects
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                OAVS target: complete at least 3 out of {subject.bonusProjects.length} project
                topics
              </p>
            </div>
            <div className="font-mono-num text-xs font-semibold text-slate-700 dark:text-slate-200">
              {projDoneCount} / {subject.bonusProjects.length} done
              {projDoneCount >= 3 && (
                <span className="ml-2 text-emerald-600 dark:text-emerald-400">· Target met</span>
              )}
            </div>
          </div>

          <div className="grid max-h-[380px] grid-cols-1 divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800/80 md:grid-cols-2 md:divide-y-0">
            {subject.bonusProjects.map((text, idx) => {
              const key = `proj-${idx}`;
              const isDone = Boolean(bonusDone[key]);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onToggleBonus(key)}
                  aria-pressed={isDone}
                  className={`flex items-start gap-3 border-b border-slate-100 px-5 py-3 text-left text-xs transition-colors hover:bg-slate-50 dark:border-slate-800/80 dark:hover:bg-slate-800/40 md:odd:border-r ${
                    isDone ? 'bg-emerald-50/40 dark:bg-emerald-950/20' : ''
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      isDone
                        ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500'
                        : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                    }`}
                  >
                    {isDone && <Check className="h-3 w-3" strokeWidth={2.75} />}
                  </span>
                  <span
                    className={`leading-relaxed ${
                      isDone
                        ? 'text-slate-400 line-through dark:text-slate-500'
                        : 'font-medium text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {text}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
