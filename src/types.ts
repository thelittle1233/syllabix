export type ExamId = 'UT-1' | 'UT-2' | 'Half-Yearly' | 'UT-3' | 'UT-4' | 'Annual';

export type SubjectId = 'english' | 'odia' | 'maths' | 'science' | 'social' | 'it';

export type ActiveView = 'dashboard' | 'exams' | 'revision' | 'notes' | SubjectId;

export type GroupMode = 'section' | 'exam';

export type StatusFilter = 'all' | 'pending' | 'done';

export type ThemeMode = 'light' | 'dark';

export type MusicTrackId = 'focus' | 'lofi' | 'rain' | 'ocean' | 'night' | 'noise';

export interface MusicSettings {
  enabled: boolean;
  track: MusicTrackId;
  volume: number;
}

export interface NotesState {
  /** Chapter id -> freeform note text */
  chapter: Record<string, string>;
  /** Subject id -> freeform note text */
  subject: Record<string, string>;
}

export interface ExamScheduleItem {
  id: ExamId;
  name: string;
  dates: string;
  start: string;
}

export interface MarkingSchemeItem {
  label: string;
  marks: string;
}

export interface ChapterItem {
  id: string;
  group: string;
  title: string;
  month: string;
  exam: ExamId;
  weight?: string;
  topics?: string;
}

export interface SubjectData {
  id: SubjectId;
  name: string;
  shortName: string;
  code: string;
  textbook: string;
  accentHex: string;
  accentDarkHex: string;
  isOdia?: boolean;
  markingScheme: MarkingSchemeItem[];
  chapters: ChapterItem[];
  bonusActivities?: string[];
  bonusProjects?: string[];
}

export interface PersistedState {
  completed: Record<string, boolean>;
  revision: Record<string, boolean>;
  bonusDone: Record<string, boolean>;
  theme: ThemeMode;
  notes: NotesState;
  music: MusicSettings;
}

export interface ProgressStats {
  total: number;
  done: number;
  pct: number;
}
