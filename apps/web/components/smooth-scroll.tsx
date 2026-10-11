'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const isPop = useRef(false);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    ScrollTrigger.refresh();

    const onPop = () => {
      isPop.current = true;
    };
    window.addEventListener('popstate', onPop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('popstate', onPop);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Each route change lands on top. Hash links jump to their
  // section instead. Back and forward keep the stored spot.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isPop.current) {
      isPop.current = false;
      return;
    }
    const hash = window.location.hash;
    if (hash) {
      lenis.scrollTo(hash, { offset: -100, duration: 1.1 });
    } else {
      lenis.scrollTo(0, { immediate: true });
    }
    ScrollTrigger.refresh();
  }, [pathname]);

  return <>{children}</>;
}
