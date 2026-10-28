'use client';

import { useRef } from "react";
import Image from "next/image";
import { ShieldAlert, Timer } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const domains = ["youtube.com", "instagram.com", "tiktok.com", "x.com"];

function formatTime(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export function FocusCardPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLParagraphElement>(null);
  const domainRef = useRef<HTMLSpanElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // The session timer ticks down forever.
      let remaining = 21 * 60 + 34;
      const tick = (): void => {
        remaining -= 1;
        if (remaining < 21 * 60 + 20) remaining = 21 * 60 + 34;
        if (timeRef.current)
          timeRef.current.textContent = formatTime(remaining);
        gsap.delayedCall(1, tick);
      };
      gsap.delayedCall(1, tick);

      // A new blocked site slams in every few seconds.
      let domainIndex = 0;
      const slam = (): void => {
        domainIndex = (domainIndex + 1) % domains.length;
        const next = domains[domainIndex] ?? "youtube.com";
        const card = cardRef.current;
        if (card) {
          gsap
            .timeline()
            .to(card, { scale: 0.95, duration: 0.14, ease: "power2.in" })
            .call(() => {
              if (domainRef.current) domainRef.current.textContent = next;
            })
            .to(card, { scale: 1, duration: 0.55, ease: "elastic.out(1, 0.5)" })
            .fromTo(
              card,
              { x: 0 },
              {
                keyframes: [{ x: -7 }, { x: 6 }, { x: -3 }, { x: 0 }],
                duration: 0.35,
                ease: "power1.out",
              },
              "<"
            );
        } else if (domainRef.current) {
          domainRef.current.textContent = next;
        }
        gsap.delayedCall(2.8, slam);
      };
      gsap.delayedCall(2.2, slam);

      gsap.to(badgeRef.current, {
        scale: 1.06,
        duration: 0.9,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="relative aspect-[4/3] w-full overflow-hidden bg-background sm:aspect-[16/9] lg:aspect-[21/10]">
      <div className="absolute inset-0 flex flex-col gap-2 p-3 sm:p-6">
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:gap-2.5">
          <Image
            src="/focustrackers-icon.png"
            alt="FocusTrackers app icon"
            width={28}
            height={28}
            className="h-5 w-5 rounded-md border border-border sm:h-6 sm:w-6 md:h-8 md:w-8"
            loading="lazy"
          />
          <span
            ref={badgeRef}
            className="rounded-md border border-border bg-surface-inset px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-muted-foreground sm:px-2 sm:text-[10px] md:px-3 md:py-1 md:text-xs"
          >
            Flow active
          </span>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <div
            ref={cardRef}
            className="w-full max-w-[230px] rounded-2xl border border-border bg-card p-3 text-center shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)] sm:max-w-[320px] sm:p-4 md:max-w-[440px] md:p-6"
          >
            <div className="mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-xl bg-crimson-bg text-crimson sm:mb-2 sm:h-9 sm:w-9 md:h-11 md:w-11">
              <ShieldAlert size={16} className="md:hidden" />
              <ShieldAlert size={22} className="hidden md:block" />
            </div>
            <p className="font-mono text-[8px] font-bold uppercase tracking-widest text-muted-foreground sm:text-[9px] md:text-[11px]">
              Focus Shield blocked
            </p>
            <p className="mt-0.5 truncate text-xs font-bold sm:text-sm md:mt-1 md:text-xl">
              <span ref={domainRef}>youtube.com</span> blocked
            </p>
            <div className="mt-2 flex items-center gap-2 rounded-lg border border-border bg-surface-inset px-2.5 py-1.5 text-left sm:mt-3 sm:px-3 sm:py-2 md:mt-4 md:gap-3 md:px-4 md:py-3">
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
              <div className="shrink-0 whitespace-nowrap rounded-md bg-primary px-1.5 py-1 text-[9px] font-bold text-primary-foreground sm:px-2 sm:text-[10px] md:px-4 md:py-2 md:text-xs">
                Keep Focusing
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
