'use client';

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Repeat } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SubBrandIcon, type SubBrandId } from "@/components/sub-brand-icon";

type Charge = { id: SubBrandId; name: string; price: string; amount: number };

const netflixDef: Charge = {
  id: "netflix",
  name: "Netflix",
  price: "Rp 186.000",
  amount: 186,
};
const spotifyDef: Charge = {
  id: "spotify",
  name: "Spotify",
  price: "Rp 71.000",
  amount: 71,
};
const icloudDef: Charge = {
  id: "icloud",
  name: "iCloud+",
  price: "Rp 45.000",
  amount: 45,
};
const steamDef: Charge = {
  id: "steam",
  name: "Steam",
  price: "Rp 65.000",
  amount: 65,
};

const base: Charge[] = [netflixDef, spotifyDef, icloudDef];

const BASE_TOTAL = 186 + 71 + 45;
const WITHOUT_SPOTIFY = 186 + 45;
const WITH_STEAM = 186 + 45 + 65;

function fmt(total: number) {
  const grouped = Math.round(total)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Rp ${grouped}.000`;
}

export function SubCardPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const alive = useRef(true);
  const totalRef = useRef<HTMLParagraphElement>(null);
  const totalObj = useRef({ val: BASE_TOTAL });
  const [rows, setRows] = useState<Charge[]>(base);
  const [active, setActive] = useState(3);
  const pendingEnter = useRef<string | null>(null);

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
      const el = ref.current?.querySelector(`[data-charge="${id}"]`);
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
  }, [rows]);

  useGSAP(
    () => {
      const q = (sel: string) => ref.current?.querySelector(sel);

      const rollTo = (to: number, duration = 0.6) => {
        gsap.to(totalObj.current, {
          val: to,
          duration,
          ease: "power2.out",
          overwrite: "auto",
          onUpdate: () => {
            if (totalRef.current)
              totalRef.current.textContent = fmt(totalObj.current.val);
          },
        });
      };

      const remove = (id: SubBrandId, to: number, toActive: number) => {
        const apply = () => {
          setRows((prev) => prev.filter((c) => c.id !== id));
          setActive(toActive);
          rollTo(to);
        };
        const row = q(`[data-charge="${id}"]`);
        if (!row) {
          apply();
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
          onComplete: () => {
            if (alive.current) apply();
          },
        });
      };

      const add = (charge: Charge, index: number, to: number, toActive: number) => {
        pendingEnter.current = charge.id;
        setRows((prev) => {
          const next = prev.filter((c) => c.id !== charge.id);
          next.splice(index, 0, charge);
          return next;
        });
        setActive(toActive);
        rollTo(to);
      };

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2 });

      // Beat 1: cancel Spotify, the row swipes out and totals drop.
      tl.call(() => {
        if (alive.current) remove("spotify", WITHOUT_SPOTIFY, 2);
      }, [], 0.8);
      // Beat 2: Steam slides in as the replacement.
      tl.call(() => {
        if (alive.current) add(steamDef, 1, WITH_STEAM, 3);
      }, [], 2.0);
      // Beat 3: Steam is removed.
      tl.call(() => {
        if (alive.current) remove("steam", WITHOUT_SPOTIFY, 2);
      }, [], 3.2);
      // Beat 4: Spotify returns, the loop restarts on its start frame.
      tl.call(() => {
        if (alive.current) add(spotifyDef, 1, BASE_TOTAL, 3);
      }, [], 4.4);
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="relative aspect-[4/3] w-full overflow-hidden bg-background sm:aspect-[16/9] lg:aspect-[21/10]">
      <div className="absolute inset-0 flex flex-col gap-2 p-3 sm:p-6">
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:gap-2">
          <Image
            src="/subkeeps-icon.png"
            alt="SubKeeps app icon"
            width={28}
            height={28}
            className="h-5 w-5 rounded-md border border-border sm:h-6 sm:w-6 md:h-8 md:w-8"
            loading="lazy"
          />
          <span className="flex items-center gap-1 rounded-md border border-border bg-surface-inset px-1.5 py-0.5 font-mono tabular-nums text-[9px] uppercase tracking-widest text-muted-foreground sm:px-2 sm:text-[10px] md:px-3 md:py-1 md:text-xs">
            <Repeat size={10} />
            {active} active
          </span>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <div className="w-full max-w-[230px] rounded-2xl border border-border bg-card p-2.5 text-left shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)] sm:max-w-[320px] sm:p-4 md:max-w-[440px] md:p-6">
            <p className="font-mono text-[8px] font-bold uppercase tracking-widest text-muted-foreground sm:text-[9px] md:text-[11px]">
              Monthly sub spend
            </p>
            <p
              ref={totalRef}
              className="mt-0.5 font-mono text-base font-bold tabular-nums sm:text-xl md:text-3xl"
            >
              Rp 302.000
            </p>
            <div className="mt-1.5 space-y-1.5 sm:mt-3 md:mt-4 md:space-y-2">
              {rows.map((s) => (
                <div
                  key={s.id}
                  data-charge={s.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface-inset px-2 py-1 text-[9px] sm:px-3 sm:py-2 sm:text-xs md:px-4 md:py-2.5 md:text-sm"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <SubBrandIcon
                      id={s.id}
                      tileClassName="h-5 w-5 rounded-md md:h-7 md:w-7 md:rounded-lg"
                    />
                    <span className="truncate font-medium">{s.name}</span>
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-mono tabular-nums text-muted-foreground">
                    {s.price}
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
