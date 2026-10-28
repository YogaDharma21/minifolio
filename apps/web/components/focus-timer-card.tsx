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
    <div className="w-full rounded-2xl border border-border bg-background p-3 select-none sm:p-6">
      <div className="mx-auto flex w-full max-w-md flex-col items-center rounded-2xl border border-border bg-card p-4 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)] sm:p-6">
        <div className="flex items-center gap-2 rounded-full border border-border bg-surface-inset px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          <Clock size={12} />
          Flow {running ? "active" : ""}
        </div>
        <p className="mt-4 font-mono text-7xl font-bold tabular-nums tracking-tighter">
          {formatTime(elapsed)}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">Deep work</p>
        <div className="mt-3 flex items-center gap-1.5 rounded-lg border border-border bg-surface-inset px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
          <Calculator size={13} />
          Calculated break: {breakMins} min
        </div>
        <div className="mt-5 flex w-full items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            aria-pressed={running}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-sm transition-all duration-300 hover:bg-primary/90 active:scale-95"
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
            className="flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-border px-4 py-2.5 text-xs text-muted-foreground transition-all duration-300 hover:bg-surface hover:text-foreground active:scale-95"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
