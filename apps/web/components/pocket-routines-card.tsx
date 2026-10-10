'use client';

import { useState } from "react";
import {
  BookOpen,
  Briefcase,
  CupSoda,
  FileText,
  GraduationCap,
  Headphones,
  IdCard,
  Laptop,
  Mouse,
  Plane,
  Plug,
  Shirt,
  Sparkles,
  Tag,
  Wallet,
} from "lucide-react";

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

function iconForItem(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("laptop")) return Laptop;
  if (lower.includes("charger") || lower.includes("plug")) return Plug;
  if (lower.includes("mouse")) return Mouse;
  if (lower.includes("earphone")) return Headphones;
  if (lower.includes("wallet")) return Wallet;
  if (lower.includes("bottle")) return CupSoda;
  if (lower.includes("id card") || lower.includes("badge")) return IdCard;
  if (lower.includes("notebook") || lower.includes("book")) return BookOpen;
  if (lower.includes("passport") || lower.includes("ticket")) return FileText;
  if (lower.includes("clothes") || lower.includes("shirt")) return Shirt;
  if (lower.includes("toiletries") || lower.includes("skincare")) return Sparkles;
  return Tag;
}

export function PocketRoutinesCard() {
  const [selected, setSelected] = useState("work");
  const active: Routine =
    routines.find((r) => r.id === selected) ?? (routines[0] as Routine);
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
        <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-900">
              <ActiveIcon size={15} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <p className="truncate text-xs font-bold">
                  {active.name} routine
                </p>
                <span className="shrink-0 rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-muted-foreground">
                  {active.items.length} items
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                {active.description}
              </p>
            </div>
          </div>
          <ul className="mt-3 space-y-1.5">
            {active.items.map((name, index) => {
              const ItemIcon = iconForItem(name);
              return (
                <li
                  key={name}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-zinc-950 px-3 py-2"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-muted-foreground">
                    <ItemIcon size={14} />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-xs font-medium">
                    {name}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
