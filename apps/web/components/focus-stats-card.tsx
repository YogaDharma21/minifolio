'use client';

import { useState } from "react";
import { Flame, TrendingUp } from "lucide-react";

type Session = {
  title: string;
  meta: string;
  tag: "today" | "yesterday";
};

const history: Session[] = [
  { title: "Deep work", meta: "50m - Today 09:12", tag: "today" },
  { title: "Reading", meta: "25m - Today 08:30", tag: "today" },
  { title: "Deep work", meta: "45m - Yesterday", tag: "yesterday" },
  { title: "Review", meta: "30m - Yesterday", tag: "yesterday" },
];

const trend = [
  { day: "Sun", value: 45, height: "h-8" },
  { day: "Mon", value: 90, height: "h-14" },
  { day: "Tue", value: 60, height: "h-10" },
  { day: "Wed", value: 120, height: "h-20" },
  { day: "Thu", value: 80, height: "h-12" },
  { day: "Fri", value: 105, height: "h-16" },
  { day: "Sat", value: 30, height: "h-6" },
];

const distractions = [
  { label: "Social media", detail: "4 (50%)" },
  { label: "Phone", detail: "2 (25%)" },
];

type Filter = "all" | "today" | "yesterday";

export function FocusStatsCard() {
  const [filter, setFilter] = useState<Filter>("all");
  const [inMinutes, setInMinutes] = useState(true);

  const shown = history.filter((s) => filter === "all" || s.tag === filter);

  return (
    <div className="w-full rounded-2xl border border-border bg-background p-3 select-none sm:p-6">
      <div className="mx-auto w-full max-w-md space-y-3">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)]">
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="whitespace-nowrap font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Session history
            </p>
            <div className="flex gap-1 font-mono text-[10px]">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "today", label: "Today" },
                  { id: "yesterday", label: "Yday" },
                ] as Array<{ id: Filter; label: string }>
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`whitespace-nowrap rounded-md px-2 py-1 transition-all duration-300 active:scale-95 ${
                    filter === f.id
                      ? "bg-primary font-bold text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-3 space-y-2">
            {shown.map((s, i) => (
              <div
                key={`${s.title}-${i}`}
                className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface-inset px-3 py-2.5 sm:px-4"
              >
                <span className="truncate text-xs font-bold">{s.title}</span>
                <span className="shrink-0 whitespace-nowrap font-mono text-[9px] text-muted-foreground sm:text-[10px]">
                  {s.meta}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-center">
            <div className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-border bg-surface-inset p-3 text-[11px] font-bold sm:text-xs">
              <Flame size={14} className="shrink-0 text-amber" />
              7-day streak
            </div>
            <div className="whitespace-nowrap rounded-xl border border-border bg-surface-inset p-3 text-[11px] font-bold sm:text-xs">
              12h this week
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-3 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)]">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase text-muted-foreground">
              Units
            </p>
            <button
              type="button"
              onClick={() => setInMinutes((v) => !v)}
              className="rounded-lg bg-primary px-3 py-1 font-mono text-[10px] font-bold text-primary-foreground shadow-sm transition-all duration-300 hover:bg-primary/90 active:scale-95"
            >
              {inMinutes ? "Minutes" : "Hours"}
            </button>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 text-center">
            {[
              { top: inMinutes ? "204m" : "3.4h", sub: "Today" },
              { top: "7 days", sub: "Streak" },
              { top: inMinutes ? "720m" : "12h", sub: "This week" },
            ].map((m) => (
              <div
                key={m.sub}
                className="rounded-xl border border-border bg-surface-inset p-2 sm:p-3"
              >
                <p className="whitespace-nowrap text-[13px] font-bold tabular-nums sm:text-sm">{m.top}</p>
                <p className="mt-0.5 whitespace-nowrap font-mono text-[9px] uppercase text-muted-foreground sm:text-[10px]">
                  {m.sub}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)]">
          <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            <TrendingUp size={13} />
            Focus trend
          </p>
          <div className="mt-3 flex h-24 items-end justify-between gap-2">
            {trend.map((t) => (
              <div key={t.day} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className={`w-full rounded-md bg-emerald ${t.height}`}
                  title={`${t.day}: ${t.value} mins`}
                />
                <span className="font-mono text-[9px] text-muted-foreground">
                  {t.day}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-1.5 border-t border-border pt-3">
            {distractions.map((d) => (
              <div
                key={d.label}
                className="flex items-center justify-between text-[11px]"
              >
                <span className="text-muted-foreground">{d.label}</span>
                <span className="font-mono tabular-nums">{d.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
