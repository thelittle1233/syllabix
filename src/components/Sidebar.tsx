import {
  Bookmark,
  CalendarDays,
  Download,
  FileText,
  LayoutDashboard,
  Moon,
  RotateCcw,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { SYLLABUS } from '../data/syllabus';
import { ActiveView, MusicSettings, NotesState, ThemeMode } from '../types';
import { getOverallStats, getSubjectStats } from '../utils/stats';
import { FocusMusicPanel } from './FocusMusicPanel';
import { SubjectIcon } from './SubjectIcon';

interface SidebarProps {
  activeView: ActiveView;
  completed: Record<string, boolean>;
  revision: Record<string, boolean>;
  notes: NotesState;
  music: MusicSettings;
  theme: ThemeMode;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNavigate: (view: ActiveView) => void;
  onToggleTheme: () => void;
  onUpdateMusic: (patch: Partial<MusicSettings>) => void;
  onExport: () => void;
  onImportClick: () => void;
  onRequestReset: () => void;
}

interface NavItemProps {
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  label: string;
  meta?: string;
}

function NavItem({ active, onClick, icon, label, meta }: NavItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`group relative flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
        active
          ? 'bg-gradient-to-r from-indigo-50 to-indigo-50/40 text-indigo-700 shadow-[inset_0_0_0_1px_rgba(99,102,241,0.18)] dark:from-indigo-500/20 dark:to-indigo-500/5 dark:text-indigo-200 dark:shadow-[inset_0_0_0_1px_rgba(129,140,248,0.25)]'
          : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-slate-50'
      }`}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <span
          className={`shrink-0 transition-colors ${
            active ? 'text-indigo-600 dark:text-indigo-300' : 'text-slate-400 dark:text-slate-500'
          }`}
        >
          {icon}
        </span>
        <span className="truncate">{label}</span>
      </span>
      {meta && (
        <span
          className={`font-mono-num shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
            active
              ? 'bg-white/70 text-indigo-700 dark:bg-slate-900/50 dark:text-indigo-200'
              : 'text-slate-400 dark:text-slate-500'
          }`}
        >
          {meta}
        </span>
      )}
      {active && (
        <span
          aria-hidden="true"
          className="absolute -left-3 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-indigo-600 dark:bg-indigo-400"
        />
      )}
    </button>
  );
}

export function Sidebar({
  activeView,
  completed,
  revision,
  notes,
  music,
  theme,
  mobileOpen,
  onCloseMobile,
  onNavigate,
  onToggleTheme,
  onUpdateMusic,
  onExport,
  onImportClick,
  onRequestReset,
}: SidebarProps) {
  const overall = getOverallStats(completed, revision);
  const noteCount =
    Object.values(notes.chapter).filter((text) => text.trim().length > 0).length +
    Object.values(notes.subject).filter((text) => text.trim().length > 0).length;

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[2px] lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Primary navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col border-r border-slate-200/80 bg-white/95 backdrop-blur-xl transition-transform duration-200 ease-out dark:border-slate-800/80 dark:bg-[#0b1220]/95 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between px-4 py-5">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-3 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-violet-700 text-sm font-extrabold tracking-tight text-white shadow-lg shadow-indigo-600/25">
              IX
            </span>
            <span className="flex flex-col">
              <span className="text-base font-extrabold leading-none tracking-tight text-slate-900 dark:text-slate-50">
                SyllabIX
              </span>
              <span className="mt-1.5 text-[11px] font-semibold leading-none text-slate-500 dark:text-slate-400">
                OAVS Class IX · 2026–27
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 pb-4">
          <div className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
            Overview
          </div>

          <div className="space-y-1">
            <NavItem
              active={activeView === 'dashboard'}
              onClick={() => onNavigate('dashboard')}
              icon={<LayoutDashboard className="h-4 w-4" />}
              label="Dashboard"
              meta={`${overall.pct}%`}
            />
            <NavItem
              active={activeView === 'exams'}
              onClick={() => onNavigate('exams')}
              icon={<CalendarDays className="h-4 w-4" />}
              label="Exam Readiness"
              meta="6"
            />
            <NavItem
              active={activeView === 'revision'}
              onClick={() => onNavigate('revision')}
              icon={<Bookmark className="h-4 w-4" />}
              label="Revision List"
              meta={String(overall.revCount)}
            />
            <NavItem
              active={activeView === 'notes'}
              onClick={() => onNavigate('notes')}
              icon={<FileText className="h-4 w-4" />}
              label="My Notes"
              meta={String(noteCount)}
            />
          </div>

          <div className="px-3 pb-2 pt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
            Subjects
          </div>

          <div className="space-y-1">
            {SYLLABUS.map((subject) => {
              const stats = getSubjectStats(subject, completed);
              return (
                <NavItem
                  key={subject.id}
                  active={activeView === subject.id}
                  onClick={() => onNavigate(subject.id)}
                  icon={
                    <span
                      style={{
                        color: theme === 'dark' ? subject.accentDarkHex : subject.accentHex,
                      }}
                    >
                      <SubjectIcon subjectId={subject.id} className="h-4 w-4" />
                    </span>
                  }
                  label={subject.shortName}
                  meta={`${stats.pct}%`}
                />
              );
            })}
          </div>
        </nav>

        {/* Footer Controls */}
        <div className="space-y-2 border-t border-slate-200/80 p-3 dark:border-slate-800/80">
          <FocusMusicPanel music={music} onChange={onUpdateMusic} />

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span>Dark</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onExport}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Backup</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onImportClick}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Restore</span>
            </button>
            <button
              type="button"
              onClick={onRequestReset}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-transparent px-2.5 py-2 text-[11px] font-semibold text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
