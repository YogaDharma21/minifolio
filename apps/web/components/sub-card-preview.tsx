'use client';

import { useRef } from "react";
import Image from "next/image";
import { Repeat } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SubBrandIcon } from "@/components/sub-brand-icon";

export function SubCardPreview() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.to(
        ".sub-row",
        {
          y: -4,
          duration: 1.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: { each: 0.25, yoyo: true },
        }
      );
      gsap.to(".sub-total", {
        scale: 1.02,
        duration: 1.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        transformOrigin: "left center",
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950 sm:aspect-[16/9] lg:aspect-[21/10]">
      <div className="absolute inset-0 flex flex-col gap-2 p-3 sm:p-6">
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:gap-2">
          <Image
            src="/subkeeps-icon.png"
            alt="SubKeeps app icon"
            width={28}
            height={28}
            className="h-5 w-5 rounded-md sm:h-6 sm:w-6 md:h-8 md:w-8"
            loading="lazy"
          />
          <span className="flex items-center gap-1 rounded-md border border-white/10 bg-black/50 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-zinc-300 sm:px-2 sm:text-[10px] md:px-3 md:py-1 md:text-xs">
            <Repeat size={10} />
            6 active
          </span>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <div className="w-full max-w-[230px] rounded-2xl border border-white/10 bg-zinc-900 p-2.5 text-left shadow-2xl sm:max-w-[320px] sm:p-4 md:max-w-[440px] md:p-6">
            <p className="font-mono text-[8px] font-bold uppercase tracking-widest text-muted-foreground sm:text-[9px] md:text-[11px]">
              Monthly sub spend
            </p>
            <p className="sub-total mt-0.5 font-mono text-base font-bold tabular-nums sm:text-xl md:text-3xl">
              Rp 412.000
            </p>
            <div className="mt-1.5 space-y-1.5 sm:mt-3 md:mt-4 md:space-y-2">
              {[
                { id: "netflix", name: "Netflix", price: "Rp 186.000" },
                { id: "spotify", name: "Spotify", price: "Rp 71.000" },
                { id: "icloud", name: "iCloud+", price: "Rp 45.000" },
              ].map((s) => (
                <div
                  key={s.name}
                  className="sub-row flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-[9px] sm:px-3 sm:py-2 sm:text-xs md:px-4 md:py-2.5 md:text-sm"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <SubBrandIcon
                      id={s.id as "netflix" | "spotify" | "icloud"}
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
