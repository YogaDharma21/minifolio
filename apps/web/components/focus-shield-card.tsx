'use client';

import { useState } from "react";
import { Pause, ShieldAlert, X, XCircle } from "lucide-react";

type Violation = {
  kind: "site" | "app";
  match: string;
  sub: string;
};

const initial: Violation[] = [
  { kind: "site", match: "youtube.com", sub: "Blocked site detected" },
  { kind: "app", match: "discord.exe", sub: "Blocked app is running" },
];

export function FocusShieldCard() {
  const [violations, setViolations] = useState<Violation[]>(initial);
  const [shieldOff, setShieldOff] = useState(false);
  const [paused, setPaused] = useState(false);

  function restore() {
    setViolations(initial);
    setShieldOff(false);
    setPaused(false);
  }

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-zinc-950 p-3 select-none sm:p-6">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900 p-4 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 text-rose-400">
              <ShieldAlert size={20} />
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Focus Shield blocked
              </p>
              <p className="text-sm font-bold text-foreground">
                {violations.length === 0
                  ? "Back in Flow"
                  : "Distraction detected during Flow"}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
          <span className="font-mono text-[10px] uppercase text-muted-foreground">
            Flow time
          </span>
          <span className="font-mono text-base font-bold">
            {paused ? "Paused" : "21:34"}
          </span>
        </div>

        <div className="mt-2 space-y-2">
          {violations.map((v) => (
            <div
              key={v.match}
              className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold">{v.match}</p>
                <p className="truncate font-mono text-[10px] text-muted-foreground">
                  {v.sub}
                </p>
              </div>
              <div className="flex items-center gap-2">
              {v.kind === "app" ? (
                <button
                  type="button"
                  onClick={() =>
                    setViolations((l) =>
                      l.filter((x) => x.match !== v.match),
                    )
                  }
                  className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-rose-500/30 bg-rose-600/15 px-3 py-1.5 text-[11px] font-bold text-rose-400"
                >
                  <XCircle size={14} />
                  Close app
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setViolations((l) =>
                      l.filter((x) => x.match !== v.match),
                    )
                  }
                  className="shrink-0 whitespace-nowrap rounded-lg border border-white/10 px-3 py-1.5 font-mono text-[11px] text-muted-foreground"
                >
                  Dismiss
                </button>
              )}
              <button
                type="button"
                aria-label={`Snooze ${v.match}`}
                onClick={() =>
                  setViolations((l) => l.filter((x) => x.match !== v.match))
                }
                className="shrink-0 rounded-md p-1 text-muted-foreground hover:text-foreground"
              >
                <X size={14} />
              </button>
              </div>
            </div>
          ))}
          {violations.length === 0 && (
            <div className="rounded-xl border border-white/10 px-4 py-3 text-[11px] text-muted-foreground">
              No active blocks.
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-3 sm:flex-row sm:items-center sm:justify-end sm:gap-2.5">
          {violations.length === 0 ? (
            <button
              type="button"
              onClick={restore}
              className="rounded-xl bg-zinc-100 px-4 py-2 text-xs font-bold text-zinc-900"
            >
              Restore
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setShieldOff((s) => !s)}
                className="rounded-xl px-4 py-2.5 text-center text-xs text-muted-foreground hover:text-foreground sm:py-2 sm:text-left"
              >
                {shieldOff ? "Enable Shield" : "Disable Shield"}
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2.5 text-xs font-bold sm:py-2"
              >
                <Pause size={14} />
                {paused ? "Resume" : "Pause Timer"}
              </button>
              <button
                type="button"
                onClick={() => setViolations([])}
                className="whitespace-nowrap rounded-xl bg-zinc-100 px-4 py-2.5 text-xs font-bold text-zinc-900 sm:py-2"
              >
                Keep Focusing
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
