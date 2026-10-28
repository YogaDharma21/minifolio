'use client';

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";

const months = {
  october: {
    label: "October 2026",
    net: "Rp 8.42 jt",
    income: "Rp 6.50 jt",
    expense: "Rp 3.18 jt",
    subs: "Rp 0.41 jt",
  },
  september: {
    label: "September 2026",
    net: "Rp 8.10 jt",
    income: "Rp 6.20 jt",
    expense: "Rp 3.02 jt",
    subs: "Rp 0.39 jt",
  },
} as const;

type MonthKey = keyof typeof months;

const categories = [
  { name: "Food", amount: "Rp 980 rb", pct: "w-[62%]" },
  { name: "Transport", amount: "Rp 420 rb", pct: "w-[28%]" },
  { name: "Entertainment", amount: "Rp 412 rb", pct: "w-[26%]" },
];

export function SubDashboardCard() {
  const [month, setMonth] = useState<MonthKey>("october");
  const m = months[month];

  return (
    <div className="w-full rounded-2xl border border-border bg-background p-3 select-none sm:p-6">
      <div className="mx-auto w-full max-w-md space-y-3">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)]">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              <Wallet size={13} />
              Net worth
            </p>
            <div className="flex gap-1 font-mono text-[10px]">
              {(
                [
                  { id: "october", label: "Oct" },
                  { id: "september", label: "Sep" },
                ] as Array<{ id: MonthKey; label: string }>
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setMonth(t.id)}
                  className={`rounded-md px-2 py-1 transition-colors ${
                    month === t.id
                      ? "bg-primary font-bold text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-2 font-mono text-3xl font-bold tabular-nums">
            {m.net}
          </p>
          <p className="mt-0.5 font-mono text-[10px] uppercase text-muted-foreground">
            {m.label} - 4 accounts
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-border bg-surface-inset p-3">
              <p className="flex items-center gap-1 font-mono text-[10px] uppercase text-muted-foreground">
                <ArrowUpRight size={12} className="text-emerald" />
                Income
              </p>
              <p className="mt-1 text-sm font-bold tabular-nums">{m.income}</p>
            </div>
            <div className="rounded-xl border border-border bg-surface-inset p-3">
              <p className="flex items-center gap-1 font-mono text-[10px] uppercase text-muted-foreground">
                <ArrowDownRight size={12} className="text-crimson" />
                Expense
              </p>
              <p className="mt-1 text-sm font-bold tabular-nums">{m.expense}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Top categories
            </p>
            <span className="rounded-md border border-border bg-surface-inset px-2 py-1 font-mono text-[10px] font-bold text-muted-foreground">
              Subs {m.subs}
            </span>
          </div>
          <div className="mt-3 space-y-2.5">
            {categories.map((c) => (
              <div key={c.name}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium">{c.name}</span>
                  <span className="font-mono tabular-nums text-muted-foreground">
                    {c.amount}
                  </span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-surface-inset">
                  <div className={`h-1.5 rounded-full bg-primary ${c.pct}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
