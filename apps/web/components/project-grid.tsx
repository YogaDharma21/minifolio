import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "FocusTrackers",
    href: "/projects/focustrackers",
    stack: ["Next.js", "Python"],
  },
  {
    title: "SubKeeps",
    href: "/projects/subkeeps",
    stack: ["Laravel", "Expo"],
  },
  {
    title: "PocketChecker",
    href: "/projects/pocketchecker",
    stack: ["NestJS", "Next.js"],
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
            className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
          >
            <div className="aspect-[16/9] w-full bg-gradient-to-br from-zinc-800 via-zinc-900 to-black" />
            <div className="absolute inset-x-3 bottom-3 translate-y-2 rounded-xl bg-zinc-100 px-5 py-4 text-zinc-900 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              <span className="flex items-center justify-between gap-4">
                <span>
                  <span className="block text-base font-medium">
                    {project.title}
                  </span>
                  <span className="mt-2 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-black/15 px-2 py-0.5 text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </span>
                </span>
                <ArrowUpRight size={18} className="shrink-0" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
