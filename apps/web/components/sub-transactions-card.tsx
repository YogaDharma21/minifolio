'use client';

import { useState } from "react";
import {
  ArrowLeftRight,
  Briefcase,
  Car,
  Gamepad2,
  Laptop,
  Search,
  ShoppingCart,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import { SubBrandIcon } from "@/components/sub-brand-icon";

type TxnType = "expense" | "income" | "transfer";

type Txn = {
  id: string;
  type: TxnType;
  amount: string;
  raw: number;
  category: string;
  date: string;
  note: string;
  account: string;
  subscription?: "netflix" | "spotify";
};

const txns: Txn[] = [
  {
    id: "t8",
    type: "expense",
    amount: "-Rp 199 rb",
    raw: -199000,
    category: "Entertainment",
    date: "Oct 10",
    note: "Spotify + Steam",
    account: "Credit Card",
    subscription: "spotify",
  },
  {
    id: "t7",
    type: "transfer",
    amount: "Rp 2.00 jt",
    raw: 0,
    category: "Transfer",
    date: "Oct 09",
    note: "Monthly savings",
    account: "BCA Checking to Savings",
  },
  {
    id: "t6",
    type: "income",
    amount: "+Rp 1.50 jt",
    raw: 1500000,
    category: "Freelance",
    date: "Oct 08",
    note: "Landing page gig",
    account: "BCA Checking",
  },
  {
    id: "t5",
    type: "expense",
    amount: "-Rp 85 rb",
    raw: -85000,
    category: "Transport",
    date: "Oct 06",
    note: "Gojek to office",
    account: "GoPay E-Wallet",
  },
  {
    id: "t4",
    type: "expense",
    amount: "-Rp 320 rb",
    raw: -320000,
    category: "Groceries",
    date: "Oct 05",
    note: "Weekly groceries",
    account: "BCA Checking",
  },
  {
    id: "t3",
    type: "expense",
    amount: "-Rp 65 rb",
    raw: -65000,
    category: "Food",
    date: "Oct 03",
    note: "Lunch with team",
    account: "Cash",
  },
  {
    id: "t2",
    type: "expense",
    amount: "-Rp 149 rb",
    raw: -149000,
    category: "Subscriptions",
    date: "Oct 02",
    note: "Netflix subscription payment",
    account: "GoPay E-Wallet",
    subscription: "netflix",
  },
  {
    id: "t1",
    type: "income",
    amount: "+Rp 8.50 jt",
    raw: 8500000,
    category: "Salary",
    date: "Oct 01",
    note: "October salary",
    account: "BCA Checking",
  },
];

function TxnIcon({ t }: { t: Txn }) {
  if (t.subscription) return <SubBrandIcon id={t.subscription} size={20} />;
  const cls = "text-muted-foreground";
  const size = 16;
  if (t.type === "transfer")
    return <ArrowLeftRight size={size} className="text-muted-foreground" />;
  if (t.category === "Salary") return <Briefcase size={size} className={cls} />;
  if (t.category === "Freelance") return <Laptop size={size} className={cls} />;
  if (t.category === "Food") return <UtensilsCrossed size={size} className={cls} />;
  if (t.category === "Groceries") return <ShoppingCart size={size} className={cls} />;
  if (t.category === "Transport") return <Car size={size} className={cls} />;
  if (t.category === "Entertainment") return <Gamepad2 size={size} className={cls} />;
  return <Wallet size={size} className={cls} />;
}

type Filter = "all" | TxnType;

export function SubTransactionsCard() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const shown = txns.filter((t) => {
    if (filter !== "all" && t.type !== filter) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return (t.note + t.category + t.account + t.date).toLowerCase().includes(q);
  });

  const income = shown.filter((t) => t.type === "income").reduce((s, t) => s + t.raw, 0);
  const expense = shown.filter((t) => t.type === "expense").reduce((s, t) => s + t.raw, 0);

  return (
    <div className="w-full rounded-2xl border border-border bg-background p-3 select-none sm:p-6">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-4 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)] sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            October 2026
          </p>
          <span className="rounded-md border border-border bg-surface-inset px-2 py-1 font-mono text-[10px] tabular-nums text-muted-foreground">
            Net +Rp 9.68 jt
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-border bg-surface-inset p-3">
            <p className="font-mono text-[10px] uppercase text-muted-foreground">Income</p>
            <p className="mt-1 text-sm font-bold tabular-nums text-emerald">
              +Rp {(income / 1000000).toFixed(2)} jt
            </p>
          </div>
          <div className="rounded-xl border border-border bg-surface-inset p-3">
            <p className="font-mono text-[10px] uppercase text-muted-foreground">Expense</p>
            <p className="mt-1 text-sm font-bold tabular-nums text-crimson">
              -Rp {(Math.abs(expense) / 1000000).toFixed(2)} jt
            </p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-border bg-surface-inset px-3 py-2">
          <Search size={14} className="shrink-0 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search note, category, account"
            className="w-full bg-transparent text-xs outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div className="mt-2 flex gap-1 font-mono text-[10px]">
          {(
            [
              { id: "all", label: "All" },
              { id: "expense", label: "Expenses" },
              { id: "income", label: "Income" },
              { id: "transfer", label: "Transfers" },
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
        <div className="mt-3 space-y-1.5">
          {shown.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface-inset px-3 py-2"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                <TxnIcon t={t} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="min-w-0 flex-1 truncate text-xs font-bold">
                      {t.note}
                    </p>
                    {t.subscription && (
                      <span className="shrink-0 rounded bg-surface px-1.5 py-0.5 font-mono text-[9px] uppercase text-muted-foreground">
                        Sub
                      </span>
                    )}
                    {t.type === "transfer" && (
                      <span className="shrink-0 rounded bg-surface px-1.5 py-0.5 font-mono text-[9px] uppercase text-muted-foreground">
                        Transfer
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 truncate font-mono text-[10px] text-muted-foreground">
                    {t.date} - {t.category} - {t.account}
                  </p>
                </div>
              </div>
              <span className={`shrink-0 whitespace-nowrap font-mono text-[11px] font-bold tabular-nums ${t.type === "income" ? "text-emerald" : "text-foreground"}`}>
                {t.amount}
              </span>
            </div>
          ))}
          {shown.length === 0 && (
            <p className="rounded-xl border border-border px-3 py-4 text-center text-xs text-muted-foreground">
              No transactions match. Tap + to log one in the app.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
