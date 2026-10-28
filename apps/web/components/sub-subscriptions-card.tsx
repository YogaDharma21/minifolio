'use client';

import { useState } from "react";
import { Bell, Pause, Play } from "lucide-react";
import { SubBrandIcon, type SubBrandId } from "@/components/sub-brand-icon";

type Sub = {
  id: SubBrandId;
  name: string;
  price: string;
  cycle: string;
  status: "active" | "trial" | "suspended";
  trialNote?: string;
  renews: string;
};

const subs: Sub[] = [
  {
    id: "netflix",
    name: "Netflix",
    price: "Rp 186.000",
    cycle: "Monthly",
    status: "active",
    renews: "Renews Oct 18",
  },
  {
    id: "spotify",
    name: "Spotify",
    price: "Rp 71.000",
    cycle: "Monthly",
    status: "active",
    renews: "Renews Oct 22",
  },
  {
    id: "chatgpt",
    name: "ChatGPT Plus",
    price: "$20.00",
    cycle: "Monthly",
    status: "trial",
    trialNote: "Trial ends Oct 14",
    renews: "Renews Oct 14",
  },
  {
    id: "icloud",
    name: "iCloud+",
    price: "Rp 45.000",
    cycle: "Monthly",
    status: "active",
    renews: "Renews Nov 02",
  },
  {
    id: "steam",
    name: "Steam Backlog",
    price: "Rp 120.000",
    cycle: "Yearly",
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
    <div className="w-full rounded-2xl border border-border bg-background p-3 select-none sm:p-6">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-4 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)] sm:p-5">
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
                className={`rounded-md px-2 py-1 transition-colors ${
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
          {shown.map((s) => {
            const isOff = suspended.includes(s.name);
            return (
              <div
                key={s.name}
                className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface-inset px-3 py-2.5"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <SubBrandIcon id={s.id} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="min-w-0 flex-1 truncate text-xs font-bold">
                        {s.name}
                      </p>
                      {s.status === "trial" && !isOff && (
                        <span className="shrink-0 rounded bg-amber-bg px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-amber">
                          Trial
                        </span>
                      )}
                      {isOff && (
                        <span className="shrink-0 rounded bg-surface px-1.5 py-0.5 font-mono text-[9px] uppercase text-muted-foreground">
                          Off
                        </span>
                      )}
                    </div>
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
                    className="rounded-lg border border-border bg-surface-inset p-1.5 text-muted-foreground hover:bg-surface hover:text-foreground transition-colors"
                  >
                    {isOff ? <Play size={13} /> : <Pause size={13} />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
