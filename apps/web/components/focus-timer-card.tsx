'use client';

import { useEffect, useState } from "react";
import { Calculator, Clock, Pause, Play, RotateCcw } from "lucide-react";

function formatTime(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
}

export function FocusTimerCard() {
  const [elapsed, setElapsed] = useState(1500);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const breakMins = Math.max(1, Math.round(elapsed / 5 / 60));

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-zinc-950 p-3 select-none sm:p-6">
      <div className="mx-auto flex w-full max-w-md flex-col items-center rounded-2xl border border-white/10 bg-zinc-900 p-4 shadow-2xl sm:p-6">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          <Clock size={12} />
          Flow {running ? "active" : ""}
        </div>
        <p className="mt-4 font-mono text-7xl font-bold tabular-nums tracking-tighter">
          {formatTime(elapsed)}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">Deep work</p>
        <div className="mt-3 flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
          <Calculator size={13} />
          Calculated break: {breakMins} min
        </div>
        <div className="mt-5 flex w-full items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            aria-pressed={running}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-zinc-100 px-5 py-2.5 text-xs font-bold text-zinc-900 hover:bg-white"
          >
            {running ? <Pause size={14} /> : <Play size={14} />}
            {running ? "Pause" : "Start"}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setElapsed(1500);
            }}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 px-4 py-2.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
