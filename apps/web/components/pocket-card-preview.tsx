'use client';

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

type Task = { id: string; name: string; packed: boolean };

const base: Task[] = [
  { id: "keys", name: "House and car keys", packed: true },
  { id: "wallet", name: "Wallet and transit card", packed: true },
  { id: "badge", name: "Work ID and office badge", packed: false },
];

const walletDef: Task = {
  id: "wallet",
  name: "Wallet and transit card",
  packed: false,
};

export function PocketCardPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const alive = useRef(true);
  const [tasks, setTasks] = useState<Task[]>(base);
  const pendingEnter = useRef<string | null>(null);

  const packed = tasks.filter((t) => t.packed).length;
  const total = tasks.length;
  const pct = total === 0 ? 0 : Math.round((packed / total) * 100);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  // Slide in a newly added row after React commits it.
  useEffect(() => {
    if (pendingEnter.current) {
      const id = pendingEnter.current;
      pendingEnter.current = null;
      const el = ref.current?.querySelector(`[data-task="${id}"]`);
      if (el) {
        gsap.set(el, { overflow: "hidden" });
        gsap.fromTo(
          el,
          { height: 0, opacity: 0, y: -12 },
          {
            height: "auto",
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power3.out",
            overwrite: "auto",
            clearProps: "height,overflow,opacity,transform",
          }
        );
      }
    }
  }, [tasks]);

  useGSAP(
    () => {
      const q = (sel: string) => ref.current?.querySelector(sel);

      const flip = (id: string, toPacked: boolean) => {
        const apply = () =>
          setTasks((prev) =>
            prev.map((t) => (t.id === id ? { ...t, packed: toPacked } : t))
          );
        const check = q(`[data-task="${id}"] .pocket-check`);
        if (!check) {
          apply();
          return;
        }
        gsap
          .timeline()
          .to(check, { scale: 1.4, duration: 0.15, ease: "power2.out" })
          .call(apply)
          .to(check, { scale: 1, duration: 0.35, ease: "back.out(3)" });
      };

      const remove = (id: string, after?: () => void) => {
        const row = q(`[data-task="${id}"]`);
        const done = () => {
          if (!alive.current) return;
          setTasks((prev) => prev.filter((t) => t.id !== id));
          after?.();
        };
        if (!row) {
          done();
          return;
        }
        gsap.set(row, { overflow: "hidden" });
        gsap.to(row, {
          x: 56,
          opacity: 0,
          height: 0,
          duration: 0.4,
          ease: "power2.in",
          overwrite: "auto",
          onComplete: done,
        });
      };

      const add = (task: Task, index: number) => {
        pendingEnter.current = task.id;
        setTasks((prev) => {
          const next = prev.filter((t) => t.id !== task.id);
          next.splice(index, 0, task);
          return next;
        });
      };

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2 });

      // Beat 1: check "Work ID and office badge", 2 of 3 goes 3 of 3.
      tl.call(() => {
        if (alive.current) flip("badge", true);
      }, [], 0.6);
      // Beat 2: delete "Wallet and transit card".
      tl.call(() => {
        if (alive.current) remove("wallet");
      }, [], 1.8);
      // Beat 3: add it back unchecked, in its original slot.
      tl.call(() => {
        if (alive.current) add(walletDef, 1);
      }, [], 3.0);
      // Beat 4: check it again, back to 3 of 3.
      tl.call(() => {
        if (alive.current) flip("wallet", true);
      }, [], 4.2);
      // Beat 5: uncheck "Work ID", the loop restarts on its start frame.
      tl.call(() => {
        if (alive.current) flip("badge", false);
      }, [], 5.4);
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="relative aspect-[4/3] w-full overflow-hidden bg-background sm:aspect-[16/9] lg:aspect-[21/10]">
      <div className="absolute inset-0 flex flex-col gap-2 p-3 sm:p-6">
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:gap-2">
          <Image
            src="/pocketchecker-icon.png"
            alt="PocketChecker app icon"
            width={28}
            height={28}
            className="h-5 w-5 rounded-md border border-border sm:h-6 sm:w-6 md:h-8 md:w-8"
            loading="lazy"
          />
          <span className="rounded-md border border-border bg-surface-inset px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-muted-foreground sm:px-2 sm:text-[10px] md:px-3 md:py-1 md:text-xs">
            Work routine
          </span>
          <span className="rounded-md border border-border bg-surface-inset px-1.5 py-0.5 font-mono tabular-nums text-[9px] uppercase tracking-widest text-muted-foreground sm:px-2 sm:text-[10px] md:px-3 md:py-1 md:text-xs">
            {pct}% ready
          </span>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <div className="w-full max-w-[230px] rounded-2xl border border-border bg-card p-2.5 text-left shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)] sm:max-w-[320px] sm:p-4 md:max-w-[440px] md:p-6">
            <p className="font-mono text-[8px] font-bold uppercase tracking-widest text-muted-foreground sm:text-[9px] md:text-[11px]">
              {packed} of {total} packed
            </p>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-inset sm:mt-2 md:mt-3">
              <div
                className="h-full rounded-full bg-emerald transition-[width] duration-500 ease-out"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-1.5 space-y-1.5 sm:mt-3 md:mt-4 md:space-y-2">
              {tasks.map((item) => (
                <div
                  key={item.id}
                  data-task={item.id}
                  className="flex items-center gap-2 rounded-lg border border-border bg-surface-inset px-2 py-1 text-[9px] sm:px-3 sm:py-2 sm:text-xs md:px-4 md:py-2.5 md:text-sm"
                >
                  <span
                    className={`pocket-check flex h-4 w-4 shrink-0 items-center justify-center rounded-md border md:h-6 md:w-6 ${
                      item.packed
                        ? "border-emerald bg-emerald-bg text-emerald"
                        : "border-border text-transparent"
                    }`}
                  >
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span
                    className={`min-w-0 flex-1 truncate font-medium ${
                      item.packed
                        ? "text-muted-foreground line-through"
                        : ""
                    }`}
                  >
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
