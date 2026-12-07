import { useEffect } from 'react';
import { Music2, Pause, Play, Volume2 } from 'lucide-react';
import { MusicSettings, MusicTrackId } from '../types';
import { focusAudio, MUSIC_TRACKS } from '../utils/audio';

interface FocusMusicPanelProps {
  music: MusicSettings;
  onChange: (patch: Partial<MusicSettings>) => void;
}

function Equalizer({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`eq ${active ? 'text-indigo-500 dark:text-indigo-300' : 'text-slate-300 dark:text-slate-600'}`}
    >
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

export function FocusMusicPanel({ music, onChange }: FocusMusicPanelProps) {
  // Start / stop the synth engine whenever the user flips the switch or the track.
  useEffect(() => {
    if (music.enabled) {
      void focusAudio.play(music.track, music.volume);
    } else {
      focusAudio.stop();
    }
    // Volume changes are handled by the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [music.enabled, music.track]);

  useEffect(() => {
    focusAudio.setVolume(music.volume);
  }, [music.volume]);

  const activeTrack = MUSIC_TRACKS.find((track) => track.id === music.track) ?? MUSIC_TRACKS[0];

  return (
    <div className="rounded-xl border border-slate-200/90 bg-gradient-to-br from-indigo-50/90 to-slate-50 p-3 dark:border-slate-700/70 dark:from-indigo-500/10 dark:to-slate-900/40">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onChange({ enabled: !music.enabled })}
          aria-pressed={music.enabled}
          className="group flex min-w-0 items-center gap-2 text-left"
          title={music.enabled ? 'Turn focus sound off' : 'Turn focus sound on'}
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200 group-hover:text-indigo-700 dark:bg-slate-800 dark:text-indigo-300 dark:ring-slate-700">
            <Music2 className="h-3.5 w-3.5" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-xs font-bold text-slate-800 dark:text-slate-100">
              Focus sound
            </span>
            <span className="block truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {music.enabled ? activeTrack.name : 'Off · tap to enable'}
            </span>
          </span>
        </button>

        {/* Switch */}
        <button
          type="button"
          role="switch"
          aria-checked={music.enabled}
          aria-label="Toggle focus music"
          onClick={() => onChange({ enabled: !music.enabled })}
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
            music.enabled ? 'bg-indigo-600 dark:bg-indigo-500' : 'bg-slate-300 dark:bg-slate-700'
          }`}
        >
          <span
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
              music.enabled ? 'translate-x-[1.375rem]' : 'translate-x-0.5'
            }`}
          />
        </button>
      </div>

      {music.enabled && (
        <div className="mt-3 space-y-2.5 border-t border-indigo-100/80 pt-3 dark:border-slate-700/60">
          <div className="flex items-center gap-2">
            <Equalizer active />
            <select
              value={music.track}
              onChange={(event) => onChange({ track: event.target.value as MusicTrackId })}
              aria-label="Choose focus sound"
              className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 outline-none focus:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              {MUSIC_TRACKS.map((track) => (
                <option key={track.id} value={track.id}>
                  {track.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => onChange({ enabled: false })}
              aria-label="Stop focus sound"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-slate-500 ring-1 ring-slate-200 hover:text-rose-600 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700 dark:hover:text-rose-400"
            >
              <Pause className="h-3 w-3" />
            </button>
          </div>

          <p className="text-[11px] leading-snug text-slate-500 dark:text-slate-400">
            {activeTrack.description}
          </p>

          <label className="flex items-center gap-2">
            <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={music.volume}
              onChange={(event) => onChange({ volume: Number(event.target.value) })}
              aria-label="Focus sound volume"
              className="h-1.5 w-full cursor-pointer accent-indigo-600"
            />
            <span className="font-mono-num w-7 shrink-0 text-right text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              {Math.round(music.volume * 100)}
            </span>
          </label>
        </div>
      )}
    </div>
  );
}

interface FocusMusicChipProps {
  music: MusicSettings;
  onChange: (patch: Partial<MusicSettings>) => void;
}

/** Compact play/stop chip used in the header bars. */
export function FocusMusicChip({ music, onChange }: FocusMusicChipProps) {
  useEffect(() => {
    if (music.enabled) {
      void focusAudio.play(music.track, music.volume);
    } else {
      focusAudio.stop();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [music.enabled, music.track]);

  const activeTrack = MUSIC_TRACKS.find((track) => track.id === music.track) ?? MUSIC_TRACKS[0];

  return (
    <button
      type="button"
      onClick={() => onChange({ enabled: !music.enabled })}
      aria-pressed={music.enabled}
      aria-label={music.enabled ? 'Turn focus sound off' : 'Turn focus sound on'}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
        music.enabled
          ? 'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-200'
          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
      }`}
    >
      {music.enabled ? <Equalizer active /> : <Play className="h-3.5 w-3.5" />}
      <span className="hidden sm:inline">
        {music.enabled ? activeTrack.name : 'Focus sound'}
      </span>
    </button>
  );
}
