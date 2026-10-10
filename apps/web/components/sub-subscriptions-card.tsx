'use client';

import { useState } from "react";
import { Bell, Pause, Play } from "lucide-react";

type Sub = {
  name: string;
  price: string;
  cycle: string;
  dot: string;
  status: "active" | "trial" | "suspended";
  trialNote?: string;
  renews: string;
};

const subs: Sub[] = [
  {
    name: "Netflix",
    price: "Rp 186.000",
    cycle: "Monthly",
    dot: "bg-red-500",
    status: "active",
    renews: "Renews Oct 18",
  },
  {
    name: "Spotify",
    price: "Rp 71.000",
    cycle: "Monthly",
    dot: "bg-emerald-400",
    status: "active",
    renews: "Renews Oct 22",
  },
  {
    name: "ChatGPT Plus",
    price: "$20.00",
    cycle: "Monthly",
    dot: "bg-teal-300",
    status: "trial",
    trialNote: "Trial ends Oct 14",
    renews: "Renews Oct 14",
  },
  {
    name: "iCloud+",
    price: "Rp 45.000",
    cycle: "Monthly",
    dot: "bg-sky-400",
    status: "active",
    renews: "Renews Nov 02",
  },
  {
    name: "Steam Backlog",
    price: "Rp 120.000",
    cycle: "Yearly",
    dot: "bg-zinc-400",
    status: "suspended",
    renews: "Suspended",
  },
];

type Filter = "all" | "active" | "trial";

export function SubSubscriptionsCard() {
  const [filter, setFilter] = useState<Filter>("all");
  const [suspended, setSuspended] = useState<string[]>(["Steam Backlog"]);

  const shown = subs.filter((s) => {
    if (suspended.includes(s.name)) return filter === "all";
    if (filter === "all") return true;
    if (filter === "active") return s.status === "active";
    return s.status === "trial";
  });

  function toggleSuspend(name: string) {
    setSuspended((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name],
    );
  }

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-zinc-950 p-3 select-none sm:p-6">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900 p-4 shadow-2xl sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Subscriptions
          </p>
          <div className="flex gap-1 font-mono text-[10px]">
            {(
              [
                { id: "all", label: "All" },
                { id: "active", label: "Active" },
                { id: "trial", label: "Trial" },
              ] as Array<{ id: Filter; label: string }>
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-md px-2 py-1 ${
                  filter === f.id
                    ? "bg-emerald-300 font-bold text-zinc-950"
                    : "text-muted-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-3 space-y-2">
          {shown.map((s) => {
            const isOff = suspended.includes(s.name);
            return (
              <div
                key={s.name}
                className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className={`h-8 w-8 shrink-0 rounded-lg ${s.dot}`} />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold">
                      {s.name}{" "}
                      {s.status === "trial" && !isOff && (
                        <span className="ml-1 rounded bg-emerald-300/15 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-emerald-300">
                          Trial
                        </span>
                      )}
                      {isOff && (
                        <span className="ml-1 rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] uppercase text-muted-foreground">
                          Off
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[10px] text-muted-foreground">
                      {s.price} - {s.cycle} -{" "}
                      {isOff ? "Suspended" : (s.trialNote ?? s.renews)}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="hidden items-center gap-1 font-mono text-[10px] text-muted-foreground sm:flex">
                    <Bell size={12} />
                    3d
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSuspend(s.name)}
                    aria-label={isOff ? `Resume ${s.name}` : `Suspend ${s.name}`}
                    className="rounded-lg border border-white/10 p-1.5 text-muted-foreground hover:text-foreground"
                  >
                    {isOff ? <Play size={13} /> : <Pause size={13} />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-3 rounded-xl border border-emerald-300/20 bg-emerald-300/[0.06] px-3 py-2 font-mono text-[10px] text-emerald-200">
          Recording a payment logs the expense transaction at once.
        </p>
      </div>
    </div>
  );
}
