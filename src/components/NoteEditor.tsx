import { Check } from 'lucide-react';

interface NoteEditorProps {
  value: string;
  onChange: (text: string) => void;
  placeholder: string;
  ariaLabel?: string;
  minRows?: number;
}

export function NoteEditor({
  value,
  onChange,
  placeholder,
  ariaLabel,
  minRows = 3,
}: NoteEditorProps) {
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-1.5">
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder}
        rows={minRows}
        className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400"
      />
      <div className="flex items-center justify-between gap-3 text-[11px] font-medium text-slate-400 dark:text-slate-500">
        <span className="inline-flex items-center gap-1">
          <Check className="h-3 w-3" />
          Saved automatically
        </span>
        <span className="font-mono-num">
          {words} {words === 1 ? 'word' : 'words'}
        </span>
      </div>
    </div>
  );
}
