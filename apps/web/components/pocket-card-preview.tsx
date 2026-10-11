'use client';

import { useRef } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const items = [
  { name: "House and car keys", packed: true },
  { name: "Wallet and transit card", packed: true },
  { name: "Smartphone and earbuds", packed: true },
  { name: "Work ID and office badge", packed: false },
];

export function PocketCardPreview() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.to(".pocket-row", {
        y: -3,
        duration: 1.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.2, yoyo: true },
      });
      gsap.to(".pocket-bar", {
        scaleX: 0.92,
        duration: 1.4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        transformOrigin: "left center",
      });
      gsap.to(".pocket-check", {
        scale: 1.12,
        duration: 0.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.3, yoyo: true },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950 sm:aspect-[16/9] lg:aspect-[21/10]">
      <div className="absolute inset-0 flex flex-col gap-2 p-3 sm:p-6">
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:gap-2">
          <Image
            src="/pocketchecker-icon.png"
            alt="PocketChecker app icon"
            width={28}
            height={28}
            className="h-5 w-5 rounded-md sm:h-6 sm:w-6 md:h-8 md:w-8"
            loading="lazy"
          />
          <span className="rounded-md border border-white/10 bg-black/50 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-zinc-300 sm:px-2 sm:text-[10px] md:px-3 md:py-1 md:text-xs">
            Work routine
          </span>
          <span className="rounded-md border border-white/10 bg-black/50 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-zinc-300 sm:px-2 sm:text-[10px] md:px-3 md:py-1 md:text-xs">
            75% ready
          </span>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <div className="w-full max-w-[230px] rounded-2xl border border-white/10 bg-zinc-900 p-2.5 text-left shadow-2xl sm:max-w-[320px] sm:p-4 md:max-w-[440px] md:p-6">
            <p className="font-mono text-[8px] font-bold uppercase tracking-widest text-muted-foreground sm:text-[9px] md:text-[11px]">
              3 of 4 packed
            </p>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10 sm:mt-2 md:mt-3">
              <div className="pocket-bar h-full w-3/4 rounded-full bg-zinc-100" />
            </div>
            <div className="mt-1.5 space-y-1.5 sm:mt-3 md:mt-4 md:space-y-2">
              {items.map((item) => (
                <div
                  key={item.name}
                  className="pocket-row flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-[9px] sm:px-3 sm:py-2 sm:text-xs md:px-4 md:py-2.5 md:text-sm"
                >
                  <span
                    className={`pocket-check flex h-4 w-4 shrink-0 items-center justify-center rounded-md border md:h-6 md:w-6 ${
                      item.packed
                        ? "border-zinc-100 bg-zinc-100 text-zinc-900"
                        : "border-white/20 text-transparent"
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
