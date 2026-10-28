'use client';

import { useRef } from "react";
import Image from "next/image";
import { Download } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { IndonesiaFlag } from "@/components/indonesia-flag";
import { TechStack } from "@/components/tech-stack";
import { GithubIcon, LinkedinIcon } from "@/components/social-icons";

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set('.hero-item', { opacity: 1, y: 0, clearProps: 'transform' });
        return;
      }
      const tween = gsap.to('.hero-item', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.09,
        overwrite: 'auto',
      });
      const fallback = setTimeout(() => {
        gsap.set('.hero-item', { opacity: 1, y: 0, clearProps: 'transform' });
      }, 2500);
      tween.eventCallback('onComplete', () => clearTimeout(fallback));
      return () => clearTimeout(fallback);
    },
    { scope: ref }
  );

  return (
    <section
      id="about"
      ref={ref}
      className="flex scroll-mt-24 flex-col gap-8 pt-10 md:flex-row md:gap-10 md:pt-14"
    >
      <div className="hero-item flex shrink-0 flex-col items-start gap-4">
        <div className="relative h-[293px] w-[220px] overflow-hidden">
          <Image
            src="/photo.jpg"
            alt="Portrait of Yoga Dharma"
            fill
            sizes="220px"
            className="object-cover [mask-image:radial-gradient(ellipse_90%_90%_at_50%_45%,black_55%,transparent_78%)]"
            priority
          />
        </div>
        <a
          href="/yoga-dharma-resume.pdf"
          download="yoga-dharma-resume.pdf"
          className="hidden w-[220px] items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:bg-primary/90 active:scale-95 md:inline-flex"
        >
          <Download size={15} />
          Download Resume
        </a>
      </div>
      <div className="min-w-0">
        <h1 className="hero-item text-2xl font-semibold tracking-tight">
          Hi, I&apos;m Yoga Dharma
        </h1>
        <p className="hero-item mt-1 text-lg text-muted-foreground">Software Engineer</p>

        <p className="hero-item mt-4 text-base leading-relaxed text-muted-foreground">
          Fullstack Web Developer at{" "}
          <a
            href="https://siap.stikom-bali.ac.id/"
            target="_blank"
            rel="noreferrer"
            className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            ITB Stikom Bali
          </a>
          .
        </p>

        <ul className="hero-item mt-6 space-y-2 text-sm">
          <li>
            <a
              href="https://github.com/yogaDharma21/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <GithubIcon />
              github.com/yogaDharma21
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/ida-bagus-yoga-dharma-putra/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <LinkedinIcon />
              linkedin.com/in/ida-bagus-yoga-dharma-putra
            </a>
          </li>
        </ul>

        <p className="hero-item mt-6 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
          <span>1 Year experience</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            Bali, Indonesia <IndonesiaFlag className="align-middle" />
          </span>
        </p>

        <a
          href="/yoga-dharma-resume.pdf"
          download="yoga-dharma-resume.pdf"
          className="hero-item mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:bg-primary/90 active:scale-95 md:hidden"
        >
          <Download size={15} />
          Download Resume
        </a>

        <div className="hero-item">
          <TechStack />
        </div>
      </div>
    </section>
  );
}
