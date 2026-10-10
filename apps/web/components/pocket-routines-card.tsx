'use client';

import { useState } from "react";
import { Briefcase, GraduationCap, Plane } from "lucide-react";

type Routine = {
  id: string;
  name: string;
  description: string;
  items: string[];
};

const routines: Routine[] = [
  {
    id: "work",
    name: "Work",
    description: "Daily office gear for meetings and desk work.",
    items: ["Laptop", "Charger", "ID Card", "Notebook", "Wallet"],
  },
  {
    id: "campus",
    name: "Campus",
    description: "Gear for classes, study, and student life.",
    items: [
      "Laptop",
      "Laptop Charger",
      "Mouse",
      "Earphones",
      "Wallet",
      "Water Bottle",
    ],
  },
  {
    id: "travel",
    name: "Travel",
    description: "Packing list for flights and weekend trips.",
    items: ["Passport", "Wallet", "Charger", "Clothes", "Toiletries"],
  },
];

const icons: Record<string, typeof Briefcase> = {
  work: Briefcase,
  campus: GraduationCap,
  travel: Plane,
};

export function PocketRoutinesCard() {
  const [selected, setSelected] = useState("work");
  const active: Routine = routines.find((r) => r.id === selected) ?? routines[0] as Routine;
  const ActiveIcon = icons[active.id] ?? Briefcase;

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-zinc-950 p-3 select-none sm:p-6">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900 p-4 shadow-2xl sm:p-5">
        <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          Destinations
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {routines.map((r) => {
            const Icon = icons[r.id] ?? Briefcase;
            const isActive = r.id === selected;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelected(r.id)}
                aria-pressed={isActive}
                className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-3 ${
                  isActive
                    ? "border-zinc-100 bg-zinc-100 text-zinc-900"
                    : "border-white/10 bg-white/[0.03] text-muted-foreground"
                }`}
              >
                <Icon size={16} />
                <span className="text-xs font-bold">{r.name}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? "text-zinc-600" : "text-muted-foreground"
                  }`}
                >
                  {r.items.length} items
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <div className="flex items-center gap-2">
            <ActiveIcon size={14} className="shrink-0 text-muted-foreground" />
            <p className="text-xs font-bold">{active.name} routine</p>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {active.description}
          </p>
          <ul className="mt-2 space-y-1">
            {active.items.map((name) => (
              <li
                key={name}
                className="rounded-lg border border-white/10 bg-zinc-950 px-2.5 py-1.5 text-xs"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
