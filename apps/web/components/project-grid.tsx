import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FocusCardPreview } from "@/components/focus-card-preview";
import { SubCardPreview } from "@/components/sub-card-preview";
import { PocketCardPreview } from "@/components/pocket-card-preview";

const projects = [
  {
    title: "FocusTrackers",
    href: "/projects/focustrackers",
    stack: ["Next.js", "Electron", "Expo"],
  },
  {
    title: "SubKeeps",
    href: "/projects/subkeeps",
    stack: ["Next.js", "Expo"],
  },
  {
    title: "PocketChecker",
    href: "/projects/pocketchecker",
    stack: ["Next.js", "Electron", "Expo"],
  },
];

export function ProjectGrid() {
  return (
    <section className="mt-16 md:mt-24">
      <div className="grid grid-cols-1 gap-5">
        {projects.map((project) => (
          <Link
            key={project.href}
            href={project.href}
            data-reveal
            className="group block overflow-hidden rounded-2xl border border-border bg-card shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)] transition-colors hover:border-border/80"
          >
            <div className="overflow-hidden">
              {project.title === "FocusTrackers" ? (
                <FocusCardPreview />
              ) : project.title === "SubKeeps" ? (
                <SubCardPreview />
              ) : project.title === "PocketChecker" ? (
                <PocketCardPreview />
              ) : (
                <div className="aspect-[4/3] w-full bg-background sm:aspect-[16/9] lg:aspect-[21/10]" />
              )}
            </div>
            <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
              <span className="truncate text-sm font-medium">
                {project.title}
              </span>
              <span className="flex min-w-0 items-center gap-2">
                <span className="truncate text-xs text-muted-foreground">
                  {project.stack.join(" · ")}
                </span>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
