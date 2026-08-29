"use client"

import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { projects, experiences } from "@/lib/portfolio-data"
import { Briefcase } from "lucide-react"

interface DetailModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  detailKey: string | null
}

function AboutDetail() {
  return (
    <>
      <h2 className="text-xl font-bold mb-2">About Me</h2>
      <p className="text-sm text-neutral-300 leading-relaxed mb-3">
        20 years old, based in Bali, Indonesia. Studying Information Technology at ITB Stikom Bali with 3+ years of experience in web development.
      </p>
      <p className="text-sm text-neutral-300 leading-relaxed mb-4">
        Passionate about code and enjoy solving complex problems with elegant solutions. I believe in writing clean, maintainable code that makes a difference.
      </p>
      <div className="flex flex-wrap gap-2 pt-2 border-t border-neutral-800">
        <span className="text-xs px-2.5 py-1 rounded-md bg-neutral-800 text-neutral-300 font-medium">Frontend</span>
        <span className="text-xs px-2.5 py-1 rounded-md bg-neutral-800 text-neutral-300 font-medium">Backend</span>
        <span className="text-xs px-2.5 py-1 rounded-md bg-neutral-800 text-neutral-300 font-medium">Full Stack</span>
      </div>
    </>
  )
}

function ExperienceDetail() {
  return (
    <div className="flex flex-col">
      {/* Sticky / Pinned Header */}
      <div className="flex items-center gap-2.5 mb-3 pb-3 border-b border-neutral-800 pr-8">
        <div className="p-1.5 rounded-md bg-accent/10 text-accent">
          <Briefcase className="size-4 text-accent" />
        </div>
        <h2 className="text-xl font-bold text-white">Work Experience</h2>
      </div>

      {/* Scrollable Container with Inset Sleek Scrollbar */}
      <div className="max-h-[60vh] overflow-y-auto custom-scrollbar pr-2 space-y-3">
        {experiences.map((exp, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-lg bg-neutral-900/70 border border-neutral-800 hover:border-neutral-700/80 transition-colors"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
              <h3 className="text-sm font-bold text-white">
                {exp.role}
              </h3>
              <span className="text-xs text-neutral-400 font-mono">
                {exp.period}
              </span>
            </div>
            <p className="text-xs text-accent font-medium mb-2">
              {exp.company}
            </p>
            <p className="text-xs text-neutral-300 leading-relaxed mb-2.5">
              {exp.description}
            </p>

            <ul className="space-y-1">
              {exp.highlights.map((highlight, hIdx) => (
                <li
                  key={hIdx}
                  className="text-xs text-neutral-400 flex items-start gap-1.5"
                >
                  <span className="size-1 rounded-full bg-accent mt-1.5 shrink-0" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

function HireDetail() {
  return (
    <>
      <h2 className="text-lg font-bold mb-2">Have a project in mind?</h2>
      <p className="text-sm text-neutral-300 leading-relaxed mb-4">
        I&apos;m always open to discussing new projects, creative ideas, or
        opportunities to be part of your vision. Let&apos;s build something great together.
      </p>
      <div className="flex gap-2.5">
        <a href="mailto:yogadharma@email.com" className="flex-1">
          <Button className="w-full bg-accent text-black font-semibold hover:bg-accent/90">
            Send Email
          </Button>
        </a>
        <a
          href="https://www.linkedin.com/in/ida-bagus-yoga-dharma-putra/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1"
        >
          <Button variant="outline" className="w-full border-neutral-700 hover:bg-neutral-800 text-white">
            LinkedIn
          </Button>
        </a>
      </div>
    </>
  )
}

function ProjectDetail({ projectKey }: { projectKey: string }) {
  const project = projects.find((p) => p.key === projectKey || p.slug === projectKey)
  if (!project) return null

  return (
    <>
      <h2 className="text-lg font-bold mb-1.5">{project.title}</h2>
      <p className="text-sm text-neutral-300 leading-relaxed mb-3">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-sm bg-neutral-800 border border-neutral-700/50 text-neutral-300"
          >
            {tag}
          </span>
        ))}
      </div>
      <ul className="modal__features mb-4 space-y-1">
        {project.features.map((feature) => (
          <li key={feature} className="text-xs text-neutral-400 flex items-start gap-1.5">
            <span className="size-1 rounded-full bg-accent mt-1.5 shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="flex gap-2.5 mt-2">
        <a
          href={`/projects/${project.slug}`}
          className="flex-1"
        >
          <Button className="w-full bg-accent text-black font-semibold hover:bg-accent/90">
            View Project
          </Button>
        </a>
      </div>
    </>
  )
}

export function DetailModal({ open, onOpenChange, detailKey }: DetailModalProps) {
  if (!detailKey) return null

  const isProject = detailKey.startsWith("project")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={detailKey === "experience" ? "sm:max-w-lg" : "sm:max-w-md"}>
        <DialogTitle className="sr-only">
          {isProject
            ? projects.find((p) => p.key === detailKey)?.title ?? "Project"
            : detailKey.charAt(0).toUpperCase() + detailKey.slice(1)}
        </DialogTitle>
        {isProject ? (
          <ProjectDetail projectKey={detailKey} />
        ) : detailKey === "experience" ? (
          <ExperienceDetail />
        ) : detailKey === "hire" ? (
          <HireDetail />
        ) : (
          <AboutDetail />
        )}
      </DialogContent>
    </Dialog>
  )
}

