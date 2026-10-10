'use client';

import { useState } from "react";
import { ShieldAlert, X } from "lucide-react";

type Tab = "blocked" | "allowed" | "apps";

const quickAdd: Array<{ label: string; tab: Tab }> = [
  { label: "facebook.com", tab: "blocked" },
  { label: "instagram.com", tab: "blocked" },
  { label: "discord.exe", tab: "apps" },
];

export function FocusShieldSystem() {
  const [shieldOn, setShieldOn] = useState(true);
  const [tab, setTab] = useState<Tab>("blocked");
  const [blocked, setBlocked] = useState([
    "twitter.com",
    "reddit.com",
    "youtube.com",
  ]);
  const [allowed, setAllowed] = useState(["music.youtube.com"]);
  const [apps, setApps] = useState(["discord.exe", "steam.exe"]);

  const current =
    tab === "blocked" ? blocked : tab === "allowed" ? allowed : apps;

  function removeItem(item: string) {
    if (tab === "blocked") setBlocked((l) => l.filter((x) => x !== item));
    if (tab === "allowed") setAllowed((l) => l.filter((x) => x !== item));
    if (tab === "apps") setApps((l) => l.filter((x) => x !== item));
  }

  function addItem(label: string, target: Tab) {
    if (target === "blocked")
      setBlocked((l) => (l.includes(label) ? l : [...l, label]));
    if (target === "allowed")
      setAllowed((l) => (l.includes(label) ? l : [...l, label]));
    if (target === "apps")
      setApps((l) => (l.includes(label) ? l : [...l, label]));
    setTab(target);
  }

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-zinc-950 p-6 select-none">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900 p-6 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900">
            <ShieldAlert size={18} />
          </div>
          <div>
            <p className="text-sm font-bold">Focus Shield</p>
            <p className="text-[11px] text-muted-foreground">
              Blocks distracting apps and sites during Flow.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShieldOn((s) => !s)}
            aria-pressed={shieldOn}
            className={`ml-auto rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
              shieldOn
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                : "border-white/10 text-muted-foreground"
            }`}
          >
            {shieldOn ? "Armed" : "Off"}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-white/[0.03] p-1 text-center font-mono text-[10px]">
          {(
            [
              { id: "blocked", label: `Blocked (${blocked.length})` },
              { id: "allowed", label: `Allowed (${allowed.length})` },
              { id: "apps", label: `Apps (${apps.length})` },
            ] as Array<{ id: Tab; label: string }>
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-lg px-2 py-1.5 ${
                tab === t.id
                  ? "bg-zinc-100 font-bold text-zinc-900"
                  : "text-muted-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-3 space-y-2">
          {current.length === 0 && (
            <p className="rounded-xl border border-white/10 px-4 py-3 font-mono text-[11px] text-muted-foreground">
              List is empty. Add one below.
            </p>
          )}
          {current.map((site) => (
            <div
              key={site}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5"
            >
              <span className="font-mono text-xs">{site}</span>
              <button
                type="button"
                onClick={() => removeItem(site)}
                aria-label={`Remove ${site}`}
                className="rounded-md p-1 text-muted-foreground hover:text-foreground"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {quickAdd.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => addItem(item.label, item.tab)}
              className="rounded-md border border-white/10 px-2 py-1 font-mono text-[11px] text-muted-foreground hover:text-foreground"
            >
              + {item.label}
            </button>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/10 pt-4 text-center">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="text-lg font-bold">{blocked.length + 9}</p>
            <p className="font-mono text-[10px] uppercase text-muted-foreground">
              Sites blocked
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="text-lg font-bold">45m</p>
            <p className="font-mono text-[10px] uppercase text-muted-foreground">
              Focus saved
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
