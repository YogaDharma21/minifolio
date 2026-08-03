"use client"

import { projects } from "@/lib/portfolio-data"
import { ImageOff } from "lucide-react"

export function ProjectCards({
  onProjectClick,
}: {
  onProjectClick: (key: string) => void
}) {
  return (
    <>
      {projects.map((project) => (
        <button
          key={project.key}
          type="button"
          className="bento-card bento-card--project"
          onClick={() => onProjectClick(project.key)}
        >
          <div className="project__placeholder">
            <ImageOff className="size-10 opacity-20" />
          </div>
          <div className="project__label">{project.title}</div>
        </button>
      ))}
    </>
  )
}
