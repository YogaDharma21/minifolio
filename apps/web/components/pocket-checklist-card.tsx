'use client';

import { useState } from "react";
import { Check, RotateCcw, ShieldCheck } from "lucide-react";

type Item = {
  name: string;
  packed: boolean;
};

const initial: Item[] = [
  { name: "Laptop", packed: true },
  { name: "Charger", packed: true },
  { name: "ID Card", packed: false },
  { name: "Notebook", packed: true },
  { name: "Wallet", packed: false },
];

type Filter = "all" | "missing" | "packed";

function headline(packed: number, total: number) {
  if (total === 0) return "Your pocket list is empty.";
  const pct = packed / total;
  if (pct === 1) return "Excellent! You are 100% prepared to leave!";
  if (pct >= 0.5) return "Looking good! A few items left to pack.";
  return "Let's double-check before you step out.";
}

export function PocketChecklistCard() {
  const [items, setItems] = useState<Item[]>(initial);
  const [filter, setFilter] = useState<Filter>("all");

  const packed = items.filter((i) => i.packed).length;
  const total = items.length;
  const pct = total === 0 ? 0 : Math.round((packed / total) * 100);

  const shown = items.filter((i) => {
    if (filter === "all") return true;
    if (filter === "packed") return i.packed;
    return !i.packed;
  });

  function toggle(name: string) {
    setItems((prev) =>
      prev.map((i) => (i.name === name ? { ...i, packed: !i.packed } : i)),
    );
  }

  function reset() {
    setItems((prev) => prev.map((i) => ({ ...i, packed: false })));
  }

  return (
    <div className="w-full rounded-2xl border border-border bg-background p-3 select-none sm:p-6">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-4 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)] sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            <ShieldCheck size={13} />
            Pocket status
          </p>
          <span className="rounded-md bg-primary px-2 py-0.5 font-mono text-[10px] font-bold text-primary-foreground">
            {pct}%
          </span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-inset">
          <div
            className="h-full rounded-full bg-emerald transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-2 text-xs font-medium">{headline(packed, total)}</p>
        <p className="mt-0.5 font-mono text-[10px] tabular-nums text-muted-foreground">
          {packed} of {total} packed - {total - packed} missing
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex gap-1 font-mono text-[10px]">
            {(
              [
                { id: "all", label: "All" },
                { id: "missing", label: "Missing" },
                { id: "packed", label: "Packed" },
              ] as Array<{ id: Filter; label: string }>
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-md px-2 py-1 transition-all duration-300 active:scale-95 ${
                  filter === f.id
                    ? "bg-primary font-bold text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={reset}
            className="flex items-center gap-1 rounded-md border border-border px-2 py-1 font-mono text-[10px] text-muted-foreground transition-all duration-300 hover:bg-surface hover:text-foreground active:scale-95"
          >
            <RotateCcw size={11} />
            Reset
          </button>
        </div>
        <div className="mt-3 space-y-2">
          {shown.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => toggle(item.name)}
              aria-pressed={item.packed}
              className="flex w-full items-center gap-2.5 rounded-xl border border-border bg-surface-inset px-3 py-2.5 text-left transition-colors hover:bg-surface"
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                  item.packed
                    ? "border-emerald bg-emerald-bg text-emerald"
                    : "border-border text-transparent"
                }`}
              >
                <Check size={13} strokeWidth={3} />
              </span>
              <span
                className={`min-w-0 flex-1 truncate text-xs font-bold ${
                  item.packed ? "text-muted-foreground line-through" : ""
                }`}
              >
                {item.name}
              </span>
              <span className="shrink-0 font-mono text-[9px] uppercase text-muted-foreground">
                {item.packed ? "Packed" : "Missing"}
              </span>
            </button>
          ))}
          {shown.length === 0 && (
            <p className="rounded-xl border border-border px-3 py-4 text-center font-mono text-[10px] text-muted-foreground">
              No items match this filter.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
