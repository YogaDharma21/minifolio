'use client';

import { useEffect } from 'react';
import gsap from 'gsap';

export function PlayfulPress() {
  useEffect(() => {
    const onDown = (e: Event) => {
      const t = (e.target as HTMLElement).closest('button, a');
      if (!t) return;
      gsap.to(t, { scale: 0.96, duration: 0.12, ease: 'power2.out', overwrite: 'auto' });
    };
    const onUp = (e: Event) => {
      const t = (e.target as HTMLElement).closest('button, a');
      if (!t) return;
      gsap.to(t, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.45)', overwrite: 'auto' });
    };
    document.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('pointercancel', onUp, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointercancel', onUp);
    };
  }, []);

  return null;
}
