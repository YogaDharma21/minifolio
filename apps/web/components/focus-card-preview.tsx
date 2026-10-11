'use client';

import { useRef } from "react";
import Image from "next/image";
import { ShieldAlert, Timer } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function formatTime(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export function FocusCardPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      let remaining = 21 * 60 + 34;
      const tick = () => {
        remaining -= 1;
        if (remaining < 21 * 60 + 20) remaining = 21 * 60 + 34;
        if (timeRef.current) timeRef.current.textContent = formatTime(remaining);
        gsap.delayedCall(1, tick);
      };
      const tickCall = gsap.delayedCall(1, tick);

      gsap.to(badgeRef.current, {
        scale: 1.06,
        duration: 0.9,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      gsap.to(cardRef.current, {
        y: -6,
        duration: 2.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      return () => {
        tickCall.kill();
      };
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950 sm:aspect-[16/9] lg:aspect-[21/10]">
      <div className="absolute inset-0 flex flex-col gap-2 p-3 sm:p-6">
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:gap-2.5">
          <Image
            src="/focustrackers-icon.png"
            alt="FocusTrackers app icon"
            width={28}
            height={28}
            className="h-5 w-5 rounded-md sm:h-6 sm:w-6 md:h-8 md:w-8"
            loading="lazy"
          />
          <span
            ref={badgeRef}
            className="rounded-md border border-white/10 bg-black/50 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-zinc-300 sm:px-2 sm:text-[10px] md:px-3 md:py-1 md:text-xs"
          >
            Flow active
          </span>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <div
            ref={cardRef}
            className="w-full max-w-[230px] rounded-2xl border border-white/10 bg-zinc-900 p-3 text-center shadow-2xl sm:max-w-[320px] sm:p-4 md:max-w-[440px] md:p-6"
          >
            <div className="mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900 sm:mb-2 sm:h-9 sm:w-9 md:h-11 md:w-11">
              <ShieldAlert size={16} className="md:hidden" />
              <ShieldAlert size={22} className="hidden md:block" />
            </div>
            <p className="font-mono text-[8px] font-bold uppercase tracking-widest text-muted-foreground sm:text-[9px] md:text-[11px]">
              Focus Shield blocked
            </p>
            <p className="mt-0.5 truncate text-xs font-bold sm:text-sm md:mt-1 md:text-xl">
              youtube.com blocked
            </p>
            <div className="mt-2 flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-left sm:mt-3 sm:px-3 sm:py-2 md:mt-4 md:gap-3 md:px-4 md:py-3">
              <Timer size={13} className="shrink-0 text-muted-foreground md:hidden" />
              <Timer size={18} className="hidden shrink-0 text-muted-foreground md:block" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-mono text-[7px] uppercase text-muted-foreground sm:text-[8px] md:text-[10px]">
                  Session time remaining
                </p>
                <p ref={timeRef} className="font-mono text-xs font-bold sm:text-sm md:text-xl">
                  21:34
                </p>
              </div>
              <div className="shrink-0 whitespace-nowrap rounded-md bg-zinc-100 px-1.5 py-1 text-[9px] font-bold text-zinc-900 sm:px-2 sm:text-[10px] md:px-4 md:py-2 md:text-xs">
                Keep Focusing
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
