"use client"

import { Briefcase } from "lucide-react"
import { experiences } from "@/lib/portfolio-data"

export function ExperienceCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      className="bento-card bento-card--experience text-left w-full h-full justify-between"
      onClick={onClick}
    >
      <div className="flex items-center gap-2 mb-2">
        <Briefcase className="size-4 text-accent" />
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Work Experience
        </span>
      </div>

      <div className="flex flex-col justify-around flex-1 gap-2.5">
        {experiences.map((exp, idx) => (
          <div key={idx} className="border-l-2 border-border pl-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-foreground">
                {exp.role}
              </h3>
              <span className="text-xs text-muted-foreground font-mono">
                {exp.period}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              {exp.company}
            </p>
          </div>
        ))}
      </div>
    </button>
  )
}

