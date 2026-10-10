'use client';

import { useState } from "react";

const days: Array<{ n: number | null; subs: string[] }> = [
  { n: null, value: [] } as unknown as { n: number | null; subs: string[] },
  { n: null, value: [] } as unknown as { n: number | null; subs: string[] },
  { n: null, value: [] } as unknown as { n: number | null; subs: string[] },
  { n: 1, subs: [] },
  { n: 2, subs: ["iCloud+"] },
  { n: 3, subs: [] },
  { n: 4, subs: [] },
  { n: 5, subs: [] },
  { n: 6, subs: [] },
  { n: 7, subs: [] },
  { n: 8, subs: [] },
  { n: 9, subs: [] },
  { n: 10, subs: ["Trial"] },
  { n: 11, subs: [] },
  { n: 12, subs: [] },
  { n: 13, subs: [] },
  { n: 14, subs: ["ChatGPT"] },
  { n: 15, subs: [] },
  { n: 16, subs: [] },
  { n: 17, subs: [] },
  { n: 18, subs: ["Netflix"] },
  { n: 19, subs: [] },
  { n: 20, subs: [] },
  { n: 21, subs: [] },
  { n: 22, subs: ["Spotify"] },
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

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-zinc-950 p-3 select-none sm:p-6">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900 p-4 shadow-2xl sm:p-5">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            October 2026
          </p>
          <span className="rounded-md bg-white/[0.06] px-2 py-1 font-mono text-[10px] text-muted-foreground">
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
                className={`flex aspect-square flex-col items-center justify-center gap-0.5 rounded-lg border text-xs tabular-nums ${
                  selected === d.n
                    ? "border-emerald-300/50 bg-emerald-300/10 font-bold"
                    : "border-transparent hover:border-white/10"
                } ${d.n === 10 ? "font-bold" : ""}`}
              >
                {d.n}
                {d.subs.length > 0 && (
                  <span className="flex gap-0.5">
                    {d.subs.map((s) => (
                      <span
                        key={s}
                        className={`h-1 w-1 rounded-full ${
                          s === "Trial" || s === "ChatGPT"
                            ? "bg-emerald-300"
                            : "bg-zinc-100"
                        }`}
                      />
                    ))}
                  </span>
                )}
              </button>
            ),
          )}
        </div>
        <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <p className="font-mono text-[10px] uppercase text-muted-foreground">
            Oct {selected}
          </p>
          <p className="mt-0.5 text-xs font-bold">
            {active && active.subs.length > 0
              ? active.subs.join(", ") + " bills today"
              : "No billing. Daily cash flow stays flat."}
          </p>
        </div>
      </div>
    </div>
  );
}
