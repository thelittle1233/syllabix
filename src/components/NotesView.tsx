import { useMemo, useState } from 'react';
import { ArrowLeft, FileText, Search, Trash2, X } from 'lucide-react';
import { SYLLABUS } from '../data/syllabus';
import { NotesState, SubjectId } from '../types';
import { NoteEditor } from './NoteEditor';

interface NotesViewProps {
  notes: NotesState;
  onSetChapterNote: (chapterId: string, text: string) => void;
  onSetSubjectNote: (subjectId: SubjectId, text: string) => void;
  onSelectSubject: (subjectId: SubjectId) => void;
  onGoDashboard: () => void;
}

export function NotesView({
  notes,
  onSetChapterNote,
  onSetSubjectNote,
  onSelectSubject,
  onGoDashboard,
}: NotesViewProps) {
  const [query, setQuery] = useState('');

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SYLLABUS.map((subject) => {
      const subjectNote = notes.subject[subject.id] ?? '';
      const chapterNotes = subject.chapters
        .map((chapter) => ({ chapter, text: notes.chapter[chapter.id] ?? '' }))
        .filter((entry) => entry.text.length > 0);

      const matchesSubject = !q || subjectNote.toLowerCase().includes(q);
      const matchingChapters = q
        ? chapterNotes.filter(
            (entry) =>
              entry.text.toLowerCase().includes(q) ||
              entry.chapter.title.toLowerCase().includes(q)
          )
        : chapterNotes;

      return {
        subject,
        subjectNote: matchesSubject ? subjectNote : '',
        chapterNotes: matchingChapters,
        total: (matchesSubject ? 1 : 0) + matchingChapters.length,
      };
    }).filter((section) => section.total > 0);
  }, [notes, query]);

  const totalNotes = useMemo(() => {
    const chapters = Object.values(notes.chapter).filter((text) => text.trim().length > 0).length;
    const subjects = Object.values(notes.subject).filter((text) => text.trim().length > 0).length;
    return chapters + subjects;
  }, [notes]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            My Notes
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Every chapter note and subject note in one place — saved on this device automatically.
          </p>
        </div>
        <span className="font-mono-num rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          {totalNotes} {totalNotes === 1 ? 'note' : 'notes'}
        </span>
      </div>

      <div className="relative max-w-xl">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search inside your notes..."
          aria-label="Search notes"
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear note search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {sections.length === 0 ? (
        <div className="surface px-6 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
            <FileText className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-bold text-slate-900 dark:text-slate-100">
            {query ? 'No notes match that search' : 'No notes yet'}
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
            Open any subject and tap the note icon on a chapter, or use the subject notes box, to
            start writing.
          </p>
          <button
            type="button"
            onClick={onGoDashboard}
            className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Browse subjects
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {sections.map(({ subject, subjectNote, chapterNotes }) => (
            <section key={subject.id} className="surface overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3.5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => onSelectSubject(subject.id)}
                  className={`text-sm font-bold text-slate-900 hover:text-indigo-700 dark:text-slate-100 dark:hover:text-indigo-300 ${
                    subject.isOdia ? 'font-odia' : ''
                  }`}
                >
                  {subject.name}
                </button>
                <span className="font-mono-num text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {chapterNotes.length + (subjectNote ? 1 : 0)} note
                  {chapterNotes.length + (subjectNote ? 1 : 0) === 1 ? '' : 's'}
                </span>
              </div>

              <div className="space-y-4 px-5 py-4">
                {subjectNote && (
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-3">
                      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-indigo-600 dark:text-indigo-300">
                        Subject note
                      </span>
                      <button
                        type="button"
                        onClick={() => onSetSubjectNote(subject.id, '')}
                        className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[11px] font-semibold text-slate-400 transition-colors hover:text-rose-600 dark:hover:text-rose-400"
                      >
                        <Trash2 className="h-3 w-3" />
                        Delete
                      </button>
                    </div>
                    <NoteEditor
                      value={subjectNote}
                      onChange={(text) => onSetSubjectNote(subject.id, text)}
                      placeholder="Subject note"
                      ariaLabel={`${subject.shortName} subject note`}
                      minRows={2}
                    />
                  </div>
                )}

                {chapterNotes.map(({ chapter, text }) => (
                  <div key={chapter.id}>
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div
                          className={`truncate text-sm font-semibold text-slate-800 dark:text-slate-100 ${
                            subject.isOdia ? 'font-odia' : ''
                          }`}
                        >
                          {chapter.title}
                        </div>
                        <div className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          {chapter.exam} · {chapter.month}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSetChapterNote(chapter.id, '')}
                        className="inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-1 text-[11px] font-semibold text-slate-400 transition-colors hover:text-rose-600 dark:hover:text-rose-400"
                      >
                        <Trash2 className="h-3 w-3" />
                        Delete
                      </button>
                    </div>
                    <NoteEditor
                      value={text}
                      onChange={(next) => onSetChapterNote(chapter.id, next)}
                      placeholder="Chapter note"
                      ariaLabel={`Note for ${chapter.title}`}
                      minRows={2}
                    />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
