import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Globe } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { GithubIcon } from "@/components/social-icons";
import { FocusTimerCard } from "@/components/focus-timer-card";
import { FocusShieldSystem } from "@/components/focus-shield-system";
import { FocusShieldCard } from "@/components/focus-shield-card";
import { FocusMusicCard } from "@/components/focus-music-card";
import { FocusStatsCard } from "@/components/focus-stats-card";

export const metadata = {
  title: "FocusTrackers - Yoga Dharma MiniFolio",
};

const stack = ["Next.js", "Electron", "Expo"];

export default function FocusTrackersPage() {
  return (
    <main className="mx-auto w-full max-w-[1000px] px-6 pb-10 pt-4">
      <Navbar />
      <section className="pt-10 md:pt-14">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft size={15} />
          Back
        </Link>
        <div className="mt-4 flex items-center gap-3">
          <Image
            src="/focustrackers-icon.png"
            alt="FocusTrackers app icon"
            width={40}
            height={40}
            className="rounded-xl border border-border"
            loading="lazy"
          />
          <h1 className="text-2xl font-semibold tracking-tight">
            FocusTrackers
          </h1>
        </div>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-border bg-surface-inset px-2 py-0.5 text-xs text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href="https://www.focustrackers.my.id/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:bg-primary/90 active:scale-95"
          >
            <Globe size={15} />
            Website
          </a>
          <a
            href="https://github.com/YogaDharma21/focus"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-all duration-300 hover:bg-surface hover:text-foreground active:scale-95"
          >
            <GithubIcon />
            GitHub
          </a>
        </div>

        <div className="mt-10 space-y-12">
          <section data-reveal>
            <h2 className="text-lg font-semibold tracking-tight">Context</h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              FocusTrackers is a minimalist productivity suite built to keep
              work in a Flow state. It runs on web, desktop, mobile, and as a
              browser extension. The suite has a Flow timer, Focus Shield
              blocking, lofi audio, and session history with stats. See the
              live product at focustrackers.my.id.
            </p>
          </section>

          <section data-reveal>
            <h2 className="text-lg font-semibold tracking-tight">Flow timer</h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              The timer counts up instead of down. When Flow ends, the app sets
              the break to 1/5th of Flow time. A 25 min session gives a 5 min
              break. A 50 min session gives a 10 min break. Controls stay
              minimal. Start, pause, reset, complete, log distraction, and Deep
              Focus Mode.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border">
              <FocusTimerCard />
            </div>
          </section>

          <section data-reveal>
            <h2 className="text-lg font-semibold tracking-tight">
              Shield system
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              Shield settings live in the extension, desktop, and mobile apps.
              Users add blocked domains, allowed overrides, and blocked apps.
              Allowed always wins over blocked. The rule is plain. Shield on
              plus timer in Flow means block. Default sites include
              facebook.com, twitter.com, x.com, instagram.com, reddit.com,
              tiktok.com, and youtube.com.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border">
              <FocusShieldSystem />
            </div>
          </section>

          <section data-reveal>
            <h2 className="text-lg font-semibold tracking-tight">
              How blocking looks
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              youtube.com stands in for blocked sites. discord.exe stands in
              for blocked desktop apps such as discord.exe, steam.exe, and
              spotify.exe. The same card appears on web as a redirect, on
              desktop as an always on top overlay, and on mobile as a
              fullscreen block. Each detection is logged as a distraction.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border">
              <FocusShieldCard />
            </div>
          </section>

          <section data-reveal>
            <h2 className="text-lg font-semibold tracking-tight">
              Built-in music
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              The player ships one curated track called Lofi-Beats. It syncs
              across devices, with volume control and a collapsed pill when
              idle. Desktop pauses it when external audio starts, then fades it
              back in.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border">
              <FocusMusicCard />
            </div>
          </section>

          <section data-reveal>
            <h2 className="text-lg font-semibold tracking-tight">
              Session history and stats
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              Each session is logged automatically with title, length, and
              timestamp. History feeds day progress, minutes today, longest
              streak, a 7-day focus trend from Sun to Sat, and a distraction
              breakdown by category. Streaks count consecutive days with at
              least one session.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border">
              <FocusStatsCard />
            </div>
          </section>

          <section data-reveal>
            <h2 className="text-lg font-semibold tracking-tight">
              See more of my works
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { title: "SubKeeps", href: "/projects/subkeeps" },
                { title: "PocketChecker", href: "/projects/pocketchecker" },
              ].map((project) => (
                <Link
                  key={project.href}
                  href={project.href}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)] transition-colors hover:border-border/80"
                >
                  <span className="text-sm font-medium">{project.title}</span>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </section>
      <Footer />
    </main>
  );
}
