import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Globe } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { GithubIcon } from "@/components/social-icons";
import { PocketChecklistCard } from "@/components/pocket-checklist-card";
import { PocketRoutinesCard } from "@/components/pocket-routines-card";
import { PocketScheduleCard } from "@/components/pocket-schedule-card";

export const metadata = {
  title: "PocketChecker - Yoga Dharma MiniFolio",
};

const stack = ["Next.js", "Electron", "Expo"];

export default function PocketCheckerPage() {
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
            src="/pocketchecker-icon.png"
            alt="PocketChecker app icon"
            width={40}
            height={40}
            className="rounded-xl border border-border"
            loading="lazy"
          />
          <h1 className="text-2xl font-semibold tracking-tight">
            PocketChecker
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
            href="https://www.pocketchecker.my.id/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:bg-primary/90 active:scale-95"
          >
            <Globe size={15} />
            Website
          </a>
          <a
            href="https://github.com/YogaDharma21/pocket-check"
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
              PocketChecker is a departure checklist for everyday carry. It
              holds destination routines such as Work, Campus, and Travel.
              Each routine holds its own items. Users tap items to mark them
              packed or missing and read progress at a glance. See the live
              product at pocketchecker.my.id.
            </p>
          </section>

          <section data-reveal>
            <h2 className="text-lg font-semibold tracking-tight">
              Departure checklist
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              The Work routine holds 5 items. Tap a row to toggle packed
              state. Progress, counts, and the headline update at once. At
              100 percent the app says you are ready to leave. Filters split
              all, missing, and packed.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border">
              <PocketChecklistCard />
            </div>
          </section>

          <section data-reveal>
            <h2 className="text-lg font-semibold tracking-tight">
              Destination routines
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              Routines start from smart presets. Work holds office gear.
              Campus holds class gear. Travel holds trip gear. Pick a routine
              to see its items and description.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border">
              <PocketRoutinesCard />
            </div>
          </section>

          <section data-reveal>
            <h2 className="text-lg font-semibold tracking-tight">
              Reset, export, and share
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              Each routine resets on its own schedule. Pick a time and days.
              Export copies the list as Markdown or JSON. Share copies a link
              with the list packed into an import parameter.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border">
              <PocketScheduleCard />
            </div>
          </section>

          <section data-reveal>
            <h2 className="text-lg font-semibold tracking-tight">
              See more of my works
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { title: "FocusTrackers", href: "/projects/focustrackers" },
                { title: "SubKeeps", href: "/projects/subkeeps" },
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
