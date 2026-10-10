'use client';

import { useState } from "react";
import { Disc3, Pause, Play, Volume2, VolumeX } from "lucide-react";

export function FocusMusicCard() {
  const [playing, setPlaying] = useState(true);
  const [volume, setVolume] = useState(70);
  const [muted, setMuted] = useState(false);

  const display = muted ? "Muted" : `${volume}%`;

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-zinc-950 p-3 select-none sm:p-6">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900 p-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Lofi-Beats
          </p>
          <p className="font-mono text-[10px] text-muted-foreground">
            Chill vibes
          </p>
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-2xl bg-white/[0.03] p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-900">
            <Disc3 size={18} className={playing ? "animate-spin" : ""} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold">Lofi-Beats</p>
            <p className="font-mono text-[10px] text-muted-foreground">
              {playing ? "Now playing" : "Paused"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-pressed={playing}
            aria-label={playing ? "Pause music" : "Play music"}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-900"
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>
        <div className="mt-3 px-1">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase text-muted-foreground">
            <span>Music volume</span>
            <span>{display}</span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={(e) => {
                setVolume(Number(e.target.value));
                setMuted(false);
              }}
              aria-label="Music volume"
              className="w-full accent-white"
            />
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-pressed={muted}
              aria-label={muted ? "Unmute" : "Mute"}
              className="rounded-md p-1.5 text-muted-foreground hover:text-foreground"
            >
              {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
