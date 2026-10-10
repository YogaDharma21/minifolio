'use client';

import { useState } from "react";
import { TrendingUp } from "lucide-react";

const byCost = [
  { label: "Entertainment", detail: "Rp 412 rb (48%)", width: "w-[48%]" },
  { label: "Work tools", detail: "Rp 310 rb (36%)", width: "w-[36%]" },
  { label: "Cloud", detail: "Rp 135 rb (16%)", width: "w-[16%]" },
];

const byCount = [
  { label: "Entertainment", detail: "3 subs (50%)", width: "w-[50%]" },
  { label: "Work tools", detail: "2 subs (33%)", width: "w-[33%]" },
  { label: "Cloud", detail: "1 sub (17%)", width: "w-[17%]" },
];

const trend = [
  { m: "May", h: "h-8" },
  { m: "Jun", h: "h-10" },
  { m: "Jul", h: "h-12" },
  { m: "Aug", h: "h-14" },
  { m: "Sep", h: "h-16" },
  { m: "Oct", h: "h-20" },
];

const budgets = [
  { name: "Food", used: "Rp 980 rb / Rp 1.2 jt", pct: "w-[82%]", over: false },
  { name: "Subs", used: "Rp 412 rb / Rp 450 rb", pct: "w-[91%]", over: false },
  { name: "Fun", used: "Rp 620 rb / Rp 500 rb", pct: "w-full", over: true },
];

export function SubStatsCard() {
  const [mode, setMode] = useState<"cost" | "count">("cost");
  const rows = mode === "cost" ? byCost : byCount;

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-zinc-950 p-3 select-none sm:p-6">
      <div className="mx-auto w-full max-w-md space-y-3">
        <div className="rounded-2xl border border-white/10 bg-zinc-900 p-4 shadow-2xl">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              <TrendingUp size={13} />
              Sub spend trend
            </p>
            <div className="flex gap-1 font-mono text-[10px]">
              {(
                [
                  { id: "cost", label: "By cost" },
                  { id: "count", label: "By count" },
                ] as Array<{ id: "cost" | "count"; label: string }>
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setMode(t.id)}
                  className={`rounded-md px-2 py-1 ${
                    mode === t.id
                      ? "bg-emerald-300 font-bold text-zinc-950"
                      : "text-muted-foreground"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-3 flex h-24 items-end justify-between gap-2">
            {trend.map((t) => (
              <div key={t.m} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className={`w-full rounded-md bg-emerald-300/80 ${t.h}`}
                  title={`${t.m}`}
                />
                <span className="font-mono text-[9px] text-muted-foreground">
                  {t.m}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-2 border-t border-white/10 pt-3">
            {rows.map((r) => (
              <div key={r.label}>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">{r.label}</span>
                  <span className="font-mono">{r.detail}</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-white/[0.06]">
                  <div
                    className={`h-1.5 rounded-full bg-emerald-300 ${r.width}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-zinc-900 p-4">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Budgets, October
          </p>
          <div className="mt-3 space-y-2.5">
            {budgets.map((b) => (
              <div
                key={b.name}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold">{b.name}</span>
                  {b.over && (
                    <span className="rounded bg-red-400/15 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-red-300">
                      Over
                    </span>
                  )}
                </div>
                <p className="mt-0.5 font-mono text-[10px] tabular-nums text-muted-foreground">
                  {b.used}
                </p>
                <div className="mt-2 h-1.5 rounded-full bg-white/[0.06]">
                  <div
                    className={`h-1.5 rounded-full ${b.over ? "bg-red-400" : "bg-zinc-100"} ${b.pct}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
