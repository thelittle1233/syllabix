import { ChangeEvent, useCallback, useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun } from 'lucide-react';
import { DashboardView } from './components/DashboardView';
import { ExamReadinessView } from './components/ExamReadinessView';
import { FocusMusicChip } from './components/FocusMusicPanel';
import { NotesView } from './components/NotesView';
import { ResetModal } from './components/ResetModal';
import { RevisionView } from './components/RevisionView';
import { Sidebar } from './components/Sidebar';
import { SubjectView } from './components/SubjectView';
import { SYLLABUS } from './data/syllabus';
import {
  ActiveView,
  ExamId,
  GroupMode,
  MusicSettings,
  MusicTrackId,
  NotesState,
  PersistedState,
  StatusFilter,
  SubjectId,
  ThemeMode,
} from './types';
import { MUSIC_TRACKS } from './utils/audio';
import { getSubjectStats } from './utils/stats';

const STORAGE_KEY = 'syllabix_oavs_ix_2026_v1';

const DEFAULT_MUSIC: MusicSettings = { enabled: false, track: 'focus', volume: 0.55 };
const DEFAULT_NOTES: NotesState = { chapter: {}, subject: {} };

const VIEW_META: Record<ActiveView, { eyebrow: string; title: string }> = {
  dashboard: { eyebrow: 'Overview', title: 'Dashboard' },
  exams: { eyebrow: 'Overview', title: 'Exam Readiness' },
  revision: { eyebrow: 'Overview', title: 'Revision List' },
  notes: { eyebrow: 'Overview', title: 'My Notes' },
  english: { eyebrow: 'Subject', title: 'English' },
  odia: { eyebrow: 'Subject', title: 'Odia' },
  maths: { eyebrow: 'Subject', title: 'Mathematics' },
  science: { eyebrow: 'Subject', title: 'Science' },
  social: { eyebrow: 'Subject', title: 'Social Science' },
  it: { eyebrow: 'Subject', title: 'Information Technology' },
};

function isMusicTrack(value: unknown): value is MusicTrackId {
  return typeof value === 'string' && MUSIC_TRACKS.some((track) => track.id === value);
}

function readStringRecord(value: unknown): Record<string, string> {
  if (!value || typeof value !== 'object') return {};
  const result: Record<string, string> = {};
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    if (typeof entry === 'string' && entry.length > 0) {
      result[key] = entry;
    }
  }
  return result;
}

function readPersistedState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      const music = parsed.music ?? DEFAULT_MUSIC;
      const notes = parsed.notes;
      return {
        completed: parsed.completed && typeof parsed.completed === 'object' ? parsed.completed : {},
        revision: parsed.revision && typeof parsed.revision === 'object' ? parsed.revision : {},
        bonusDone: parsed.bonusDone && typeof parsed.bonusDone === 'object' ? parsed.bonusDone : {},
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        notes: {
          chapter: readStringRecord(notes?.chapter),
          subject: readStringRecord(notes?.subject),
        },
        music: {
          enabled: music.enabled === true,
          track: isMusicTrack(music.track) ? music.track : DEFAULT_MUSIC.track,
          volume:
            typeof music.volume === 'number' && Number.isFinite(music.volume)
              ? Math.min(1, Math.max(0, music.volume))
              : DEFAULT_MUSIC.volume,
        },
      };
    }
  } catch {
    // Fall back to empty state if localStorage is unavailable or malformed
  }
  return {
    completed: {},
    revision: {},
    bonusDone: {},
    theme: 'light',
    notes: DEFAULT_NOTES,
    music: DEFAULT_MUSIC,
  };
}

export default function App() {
  const initial = useRef<PersistedState | null>(null);
  if (initial.current === null) {
    initial.current = readPersistedState();
  }

  const [completed, setCompleted] = useState<Record<string, boolean>>(initial.current.completed);
  const [revision, setRevision] = useState<Record<string, boolean>>(initial.current.revision);
  const [bonusDone, setBonusDone] = useState<Record<string, boolean>>(initial.current.bonusDone);
  const [notes, setNotes] = useState<NotesState>(initial.current.notes);
  const [music, setMusic] = useState<MusicSettings>(initial.current.music);
  const [theme, setTheme] = useState<ThemeMode>(initial.current.theme);

  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [selectedExam, setSelectedExam] = useState<ExamId>('UT-1');
  const [groupMode, setGroupMode] = useState<GroupMode>('section');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [examFilter, setExamFilter] = useState<ExamId | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2400);
  }, []);

  // Sync theme to document root for Tailwind v4 dark variant and PWA status bar
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#0b111e' : '#4f46e5');
    }
  }, [theme]);

  // Persist progress, notes, music preference and theme automatically
  useEffect(() => {
    try {
      const payload: PersistedState = {
        completed,
        revision,
        bonusDone,
        theme,
        notes,
        music,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [completed, revision, bonusDone, theme, notes, music]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleNavigate = useCallback((view: ActiveView) => {
    setActiveView(view);
    setSearchQuery('');
    setStatusFilter('all');
    setExamFilter('ALL');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenExam = useCallback((examId: ExamId) => {
    setSelectedExam(examId);
    setActiveView('exams');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleChapter = useCallback(
    (chapterId: string, subjectId: SubjectId) => {
      setCompleted((prev) => {
        const wasDone = Boolean(prev[chapterId]);
        const next = { ...prev };
        if (wasDone) {
          delete next[chapterId];
        } else {
          next[chapterId] = true;
        }

        const sub = SYLLABUS.find((s) => s.id === subjectId);
        if (sub && !wasDone) {
          const st = getSubjectStats(sub, next);
          if (st.pct === 100) {
            showToast(`Completed 100% of ${sub.shortName}`);
          } else {
            showToast(`Marked done · ${sub.shortName} is now ${st.pct}% complete`);
          }
        }
        return next;
      });
    },
    [showToast]
  );

  const handleToggleRevision = useCallback(
    (chapterId: string) => {
      setRevision((prev) => {
        const next = { ...prev };
        if (next[chapterId]) {
          delete next[chapterId];
          showToast('Removed from Revision List');
        } else {
          next[chapterId] = true;
          showToast('Added to Revision List');
        }
        return next;
      });
    },
    [showToast]
  );

  const handleToggleGroupCollapse = useCallback((groupKey: string) => {
    setCollapsed((prev) => ({
      ...prev,
      [groupKey]: !prev[groupKey],
    }));
  }, []);

  const handleToggleWholeGroup = useCallback(
    (chapterIds: string[], markDone: boolean) => {
      setCompleted((prev) => {
        const next = { ...prev };
        for (const id of chapterIds) {
          if (markDone) {
            next[id] = true;
          } else {
            delete next[id];
          }
        }
        return next;
      });
      showToast(markDone ? 'Marked entire section completed' : 'Unchecked section');
    },
    [showToast]
  );

  const handleToggleBonus = useCallback((key: string) => {
    setBonusDone((prev) => {
      const next = { ...prev };
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = true;
      }
      return next;
    });
  }, []);

  const handleSetChapterNote = useCallback((chapterId: string, text: string) => {
    setNotes((prev) => {
      const chapter = { ...prev.chapter };
      if (text.length === 0) {
        delete chapter[chapterId];
      } else {
        chapter[chapterId] = text;
      }
      return { ...prev, chapter };
    });
  }, []);

  const handleSetSubjectNote = useCallback((subjectId: SubjectId, text: string) => {
    setNotes((prev) => {
      const subject = { ...prev.subject };
      if (text.length === 0) {
        delete subject[subjectId];
      } else {
        subject[subjectId] = text;
      }
      return { ...prev, subject };
    });
  }, []);

  const handleUpdateMusic = useCallback((patch: Partial<MusicSettings>) => {
    setMusic((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleExport = useCallback(() => {
    const payload: PersistedState = {
      completed,
      revision,
      bonusDone,
      theme,
      notes,
      music,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'syllabix-class9-backup.json';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Backup file downloaded');
  }, [completed, revision, bonusDone, theme, notes, music, showToast]);

  const handleImportChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result)) as Partial<PersistedState>;
          setCompleted(
            parsed.completed && typeof parsed.completed === 'object' ? parsed.completed : {}
          );
          setRevision(
            parsed.revision && typeof parsed.revision === 'object' ? parsed.revision : {}
          );
          setBonusDone(
            parsed.bonusDone && typeof parsed.bonusDone === 'object' ? parsed.bonusDone : {}
          );
          if (parsed.notes) {
            setNotes({
              chapter: readStringRecord(parsed.notes.chapter),
              subject: readStringRecord(parsed.notes.subject),
            });
          }
          if (parsed.music) {
            setMusic({
              enabled: parsed.music.enabled === true,
              track: isMusicTrack(parsed.music.track) ? parsed.music.track : DEFAULT_MUSIC.track,
              volume:
                typeof parsed.music.volume === 'number'
                  ? Math.min(1, Math.max(0, parsed.music.volume))
                  : DEFAULT_MUSIC.volume,
            });
          }
          if (parsed.theme === 'dark' || parsed.theme === 'light') {
            setTheme(parsed.theme);
          }
          showToast('Progress and notes restored from backup');
        } catch {
          showToast('Invalid JSON backup file');
        }
      };
      reader.readAsText(file);
      event.target.value = '';
    },
    [showToast]
  );

  const handleConfirmReset = useCallback(() => {
    setCompleted({});
    setRevision({});
    setBonusDone({});
    setResetModalOpen(false);
    showToast('All syllabus progress reset');
  }, [showToast]);

  const activeSubject = SYLLABUS.find((s) => s.id === activeView);
  const viewMeta = VIEW_META[activeView];

  return (
    <div className="app-bg min-h-screen text-slate-900 dark:text-slate-100">
      {/* Mobile header */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#0b1220]/85 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open navigation menu"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <Menu className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => handleNavigate('dashboard')}
          className="flex shrink-0 items-center gap-2 text-base font-extrabold tracking-tight text-slate-900 dark:text-slate-50"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-violet-700 text-[10px] font-extrabold text-white">
            IX
          </span>
          SyllabIX
        </button>

        <div className="flex shrink-0 items-center gap-2">
          <FocusMusicChip music={music} onChange={handleUpdateMusic} />
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <div className="flex min-h-screen">
        <Sidebar
          activeView={activeView}
          completed={completed}
          revision={revision}
          notes={notes}
          music={music}
          theme={theme}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onNavigate={handleNavigate}
          onToggleTheme={handleToggleTheme}
          onUpdateMusic={handleUpdateMusic}
          onExport={handleExport}
          onImportClick={() => importInputRef.current?.click()}
          onRequestReset={() => {
            setMobileMenuOpen(false);
            setResetModalOpen(true);
          }}
        />

        <main className="w-full flex-1 lg:pl-[272px]">
          {/* Desktop top bar */}
          <header className="sticky top-0 z-30 hidden h-16 items-center justify-between border-b border-slate-200/70 bg-white/70 px-8 backdrop-blur-xl dark:border-slate-800/70 dark:bg-[#0b1220]/70 lg:flex">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                {viewMeta.eyebrow}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                /
              </span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                {viewMeta.title}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <FocusMusicChip music={music} onChange={handleUpdateMusic} />
              <button
                type="button"
                onClick={handleToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-slate-100"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </header>

          <div className="mx-auto max-w-[1180px] px-4 py-6 sm:px-8 sm:py-8 lg:py-10">
            {activeView === 'dashboard' && (
              <DashboardView
                completed={completed}
                revision={revision}
                notes={notes}
                onSelectSubject={(id) => handleNavigate(id)}
                onOpenExam={handleOpenExam}
                onOpenRevision={() => handleNavigate('revision')}
                onOpenNotes={() => handleNavigate('notes')}
                onToggleChapter={handleToggleChapter}
                onToggleRevision={handleToggleRevision}
              />
            )}

            {activeView === 'exams' && (
              <ExamReadinessView
                selectedExam={selectedExam}
                completed={completed}
                revision={revision}
                theme={theme}
                onSelectExam={setSelectedExam}
                onToggleChapter={handleToggleChapter}
                onToggleRevision={handleToggleRevision}
                onSelectSubject={(id) => handleNavigate(id)}
              />
            )}

            {activeView === 'revision' && (
              <RevisionView
                completed={completed}
                revision={revision}
                theme={theme}
                onToggleChapter={handleToggleChapter}
                onToggleRevision={handleToggleRevision}
                onSelectSubject={(id) => handleNavigate(id)}
                onGoDashboard={() => handleNavigate('dashboard')}
              />
            )}

            {activeView === 'notes' && (
              <NotesView
                notes={notes}
                onSetChapterNote={handleSetChapterNote}
                onSetSubjectNote={handleSetSubjectNote}
                onSelectSubject={(id) => handleNavigate(id)}
                onGoDashboard={() => handleNavigate('dashboard')}
              />
            )}

            {activeSubject && (
              <SubjectView
                subject={activeSubject}
                completed={completed}
                revision={revision}
                bonusDone={bonusDone}
                notes={notes}
                collapsed={collapsed}
                groupMode={groupMode}
                statusFilter={statusFilter}
                examFilter={examFilter}
                searchQuery={searchQuery}
                theme={theme}
                onBack={() => handleNavigate('dashboard')}
                onSetGroupMode={setGroupMode}
                onSetStatusFilter={setStatusFilter}
                onSetExamFilter={setExamFilter}
                onSetSearchQuery={setSearchQuery}
                onToggleChapter={handleToggleChapter}
                onToggleRevision={handleToggleRevision}
                onToggleGroupCollapse={handleToggleGroupCollapse}
                onToggleWholeGroup={handleToggleWholeGroup}
                onToggleBonus={handleToggleBonus}
                onSetChapterNote={handleSetChapterNote}
                onSetSubjectNote={handleSetSubjectNote}
              />
            )}
          </div>
        </main>
      </div>

      {/* Hidden JSON Restore File Input */}
      <input
        ref={importInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleImportChange}
        className="hidden"
      />

      <ResetModal
        open={resetModalOpen}
        onCancel={() => setResetModalOpen(false)}
        onConfirm={handleConfirmReset}
      />

      {/* Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-5 right-5 z-50 rounded-xl border border-slate-700/60 bg-slate-900/95 px-4 py-2.5 text-xs font-semibold text-white shadow-xl transition-all duration-200 dark:border-slate-700 dark:bg-slate-800/95 ${
          toastMsg ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        {toastMsg}
      </div>
    </div>
  );
}
