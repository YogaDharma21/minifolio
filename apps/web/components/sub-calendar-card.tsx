'use client';

import { useState } from "react";
import { SubBrandIcon, type SubBrandId } from "@/components/sub-brand-icon";

type BillingEvent = {
  id: SubBrandId;
  name: string;
  price: string;
  note: string;
};

const events: Record<string, BillingEvent> = {
  netflix: { id: "netflix", name: "Netflix", price: "Rp 186.000", note: "Monthly" },
  spotify: { id: "spotify", name: "Spotify", price: "Rp 71.000", note: "Monthly" },
  chatgpt: { id: "chatgpt", name: "ChatGPT Plus", price: "$20.00", note: "Trial ends" },
  icloud: { id: "icloud", name: "iCloud+", price: "Rp 45.000", note: "Monthly" },
};

const days: Array<{ n: number | null; subs: string[] }> = [
  { n: null, subs: [] },
  { n: null, subs: [] },
  { n: null, subs: [] },
  { n: 1, subs: [] },
  { n: 2, subs: ["icloud"] },
  { n: 3, subs: [] },
  { n: 4, subs: [] },
  { n: 5, subs: [] },
  { n: 6, subs: [] },
  { n: 7, subs: [] },
  { n: 8, subs: [] },
  { n: 9, subs: [] },
  { n: 10, subs: ["chatgpt"] },
  { n: 11, subs: [] },
  { n: 12, subs: [] },
  { n: 13, subs: [] },
  { n: 14, subs: ["chatgpt"] },
  { n: 15, subs: [] },
  { n: 16, subs: [] },
  { n: 17, subs: [] },
  { n: 18, subs: ["netflix"] },
  { n: 19, subs: [] },
  { n: 20, subs: [] },
  { n: 21, subs: [] },
  { n: 22, subs: ["spotify"] },
  { n: 23, subs: [] },
  { n: 24, subs: [] },
  { n: 25, subs: [] },
  { n: 26, subs: [] },
  { n: 27, subs: [] },
  { n: 28, subs: [] },
  { n: 29, subs: [] },
  { n: 30, subs: [] },
  { n: 31, subs: [] },
];

export function SubCalendarCard() {
  const [selected, setSelected] = useState(14);
  const active = days.find((d) => d.n === selected);
  const activeEvents = (active?.subs ?? []).flatMap((s) => {
    const e = events[s];
    return e ? [e] : [];
  });

  return (
    <div className="w-full rounded-2xl border border-border bg-background p-3 select-none sm:p-6">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-4 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)] sm:p-5">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            October 2026
          </p>
          <span className="rounded-md border border-border bg-surface-inset px-2 py-1 font-mono text-[10px] text-muted-foreground">
            5 billings
          </span>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1 text-center font-mono text-[9px] uppercase text-muted-foreground">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <span key={`${d}-${i}`} className="py-1">
              {d}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {days.map((d, i) =>
            d.n === null ? (
              <span key={`e-${i}`} />
            ) : (
              <button
                key={d.n}
                type="button"
                onClick={() => setSelected(d.n as number)}
                className={`flex aspect-square flex-col items-center justify-center gap-0.5 rounded-lg border text-xs tabular-nums transition-colors ${
                  selected === d.n
                    ? "border-primary bg-primary text-primary-foreground font-bold"
                    : "border-transparent text-foreground hover:bg-surface"
                } ${d.n === 10 ? "font-bold" : ""}`}
              >
                {d.n}
                {d.subs.length > 0 && (
                  <span className="flex gap-0.5">
                    {d.subs.map((s) => (
                      <span
                        key={s}
                        className={`h-1 w-1 rounded-full ${
                          selected === d.n ? "bg-primary-foreground" : "bg-primary"
                        }`}
                      />
                    ))}
                  </span>
                )}
              </button>
            ),
          )}
        </div>
        <div className="mt-3 rounded-xl border border-border bg-surface-inset px-3 py-2.5">
          <p className="font-mono text-[10px] uppercase text-muted-foreground">
            Oct {selected}
          </p>
          {activeEvents.length > 0 ? (
            <div className="mt-2 space-y-1.5">
              {activeEvents.map((e) => (
                <div
                  key={e.id + e.name}
                  className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card px-2.5 py-2"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <SubBrandIcon id={e.id} size={20} />
                    <span className="truncate text-xs font-bold">{e.name}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[10px] tabular-nums text-muted-foreground">
                    {e.price} - {e.note}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-0.5 text-xs font-bold">
              No billing. Daily cash flow stays flat.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
