'use client';

import { useState } from "react";
import { Check, Clock, Link2 } from "lucide-react";

const days = [
  { id: 1, label: "Mon" },
  { id: 2, label: "Tue" },
  { id: 3, label: "Wed" },
  { id: 4, label: "Thu" },
  { id: 5, label: "Fri" },
  { id: 6, label: "Sat" },
  { id: 0, label: "Sun" },
];

const markdown = `- [x] Laptop
- [x] Charger
- [ ] ID Card
- [x] Notebook
- [ ] Wallet`;

const json = `{
  "routine": "Work",
  "packed": 3,
  "total": 5
}`;

export function PocketScheduleCard() {
  const [time, setTime] = useState("07:00");
  const [activeDays, setActiveDays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [tab, setTab] = useState<"markdown" | "json" | "share">("markdown");
  const [copied, setCopied] = useState(false);

  function toggleDay(id: number) {
    setActiveDays((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id],
    );
  }

  function textFor(tab: string) {
    if (tab === "json") return json;
    if (tab === "share")
      return "https://www.pocketchecker.my.id/?import=work-list";
    return markdown;
  }

  function copy() {
    const text = textFor(tab);
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(text);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-zinc-950 p-3 select-none sm:p-6">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900 p-4 shadow-2xl sm:p-5">
        <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          <Clock size={13} />
          Auto reset
        </p>
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <span className="text-xs font-bold">Reset time</span>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="rounded-md border border-white/10 bg-zinc-950 px-2 py-1 font-mono text-xs"
          />
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {days.map((d) => {
            const on = activeDays.includes(d.id);
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => toggleDay(d.id)}
                aria-pressed={on}
                className={`rounded-md px-2 py-1 font-mono text-[10px] ${
                  on
                    ? "bg-zinc-100 font-bold text-zinc-900"
                    : "border border-white/10 text-muted-foreground"
                }`}
              >
                {d.label}
              </button>
            );
          })}
        </div>
        <p className="mt-2 font-mono text-[10px] text-muted-foreground">
          Work resets at {time} on {activeDays.length} days.
        </p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            <Link2 size={13} />
            Export and share
          </p>
          <div className="flex gap-1 font-mono text-[10px]">
            {(
              [
                { id: "markdown", label: "MD" },
                { id: "json", label: "JSON" },
                { id: "share", label: "Link" },
              ] as Array<{ id: typeof tab; label: string }>
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-md px-2 py-1 ${
                  tab === t.id
                    ? "bg-zinc-100 font-bold text-zinc-900"
                    : "text-muted-foreground"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <pre className="mt-2 overflow-x-auto rounded-xl border border-white/10 bg-zinc-950 p-3 font-mono text-[11px] leading-relaxed text-muted-foreground">
          {textFor(tab)}
        </pre>
        <button
          type="button"
          onClick={copy}
          className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl bg-zinc-100 px-4 py-2.5 text-xs font-bold text-zinc-900 hover:bg-white"
        >
          <Check size={14} />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
