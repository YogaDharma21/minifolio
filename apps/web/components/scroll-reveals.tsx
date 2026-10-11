'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ScrollReveals() {
  const pathname = usePathname();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      els.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            overwrite: 'auto',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        );
      });
      ScrollTrigger.refresh();
    });
    return () => ctx.revert();
  }, [pathname]);

  return null;
}
