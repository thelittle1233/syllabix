import {
  Bookmark,
  CalendarDays,
  Download,
  LayoutDashboard,
  Moon,
  RotateCcw,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import { SYLLABUS } from '../data/syllabus';
import { ActiveView, ThemeMode } from '../types';
import { getOverallStats, getSubjectStats } from '../utils/stats';
import { SubjectIcon } from './SubjectIcon';

interface SidebarProps {
  activeView: ActiveView;
  completed: Record<string, boolean>;
  revision: Record<string, boolean>;
  theme: ThemeMode;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNavigate: (view: ActiveView) => void;
  onToggleTheme: () => void;
  onExport: () => void;
  onImportClick: () => void;
  onRequestReset: () => void;
}

export function Sidebar({
  activeView,
  completed,
  revision,
  theme,
  mobileOpen,
  onCloseMobile,
  onNavigate,
  onToggleTheme,
  onExport,
  onImportClick,
  onRequestReset,
}: SidebarProps) {
  const overall = getOverallStats(completed, revision);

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
        className={`fixed inset-y-0 left-0 z-50 flex w-[268px] flex-col border-r border-slate-200 bg-white transition-transform duration-200 ease-out dark:border-slate-800/90 dark:bg-[#0f172a] lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-5 dark:border-slate-800/90">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 rounded-lg"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-sm font-extrabold tracking-tight text-white dark:bg-indigo-500">
              IX
            </span>
            <span className="flex flex-col">
              <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-none">
                SyllabIX
              </span>
              <span className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400 leading-none">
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
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="px-3 pb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Overview
          </div>

          <div className="space-y-0.5">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-indigo-600 ${
                activeView === 'dashboard'
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <LayoutDashboard className="h-4 w-4 shrink-0" />
                <span>Dashboard</span>
              </span>
              <span className="font-mono-num text-xs font-semibold opacity-80">
                {overall.pct}%
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('exams')}
              className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-indigo-600 ${
                activeView === 'exams'
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <CalendarDays className="h-4 w-4 shrink-0" />
                <span>Exam Readiness</span>
              </span>
              <span className="font-mono-num text-xs font-semibold opacity-80">
                6
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('revision')}
              className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-indigo-600 ${
                activeView === 'revision'
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Bookmark className="h-4 w-4 shrink-0" />
                <span>Revision List</span>
              </span>
              <span className="font-mono-num text-xs font-semibold opacity-80">
                {overall.revCount}
              </span>
            </button>
          </div>

          <div className="mt-6 px-3 pb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Subjects (6)
          </div>

          <div className="space-y-0.5">
            {SYLLABUS.map((subject) => {
              const stats = getSubjectStats(subject, completed);
              const isActive = activeView === subject.id;
              return (
                <button
                  key={subject.id}
                  type="button"
                  onClick={() => onNavigate(subject.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-indigo-600 ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="shrink-0"
                      style={{
                        color: theme === 'dark' ? subject.accentDarkHex : subject.accentHex,
                      }}
                    >
                      <SubjectIcon subjectId={subject.id} className="h-4 w-4" />
                    </span>
                    <span className="truncate">{subject.shortName}</span>
                  </span>
                  <span className="font-mono-num shrink-0 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {stats.pct}%
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Footer Controls */}
        <div className="border-t border-slate-200 p-3 space-y-2 dark:border-slate-800/90">
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" />
                <span>Dark Mode</span>
              </>
            )}
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onExport}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Backup</span>
            </button>
            <button
              type="button"
              onClick={onImportClick}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Restore</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onRequestReset}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Progress</span>
          </button>
        </div>
      </aside>
    </>
  );
}
