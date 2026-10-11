'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(el, { opacity: 1, y: 0, clearProps: 'transform' });
        return;
      }
      const tween = gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto',
      });
      const fallback = setTimeout(() => {
        gsap.set(el, { opacity: 1, y: 0, clearProps: 'transform' });
      }, 2500);
      tween.eventCallback('onComplete', () => clearTimeout(fallback));
      return () => clearTimeout(fallback);
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="page-transition">
      {children}
    </div>
  );
}
