"use client"

import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { projects } from "@/lib/portfolio-data"

interface DetailModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  detailKey: string | null
}

const detailContent: Record<string, React.ReactNode> = {
  intro: (
    <>
      <h2 className="text-lg font-bold mb-1.5">Hi, I&apos;m Yoga Dharma</h2>
      <p className="text-sm text-muted-foreground leading-tight mb-1">
        A 20-year-old web developer based in Bali, Indonesia who loves building
        clean, responsive, and user-friendly websites.
      </p>
      <p className="text-sm text-muted-foreground leading-tight">
        I enjoy turning complex problems into simple, elegant solutions.
        Currently focused on frontend development with modern JavaScript
        frameworks, but I&apos;m also comfortable working with backend
        technologies.
      </p>
    </>
  ),
  about: (
    <>
      <h2 className="text-lg font-bold mb-1.5">About Me</h2>
      <p className="text-sm text-muted-foreground leading-tight mb-1">
        20 years old, based in Bali, Indonesia
      </p>
      <p className="text-sm text-muted-foreground leading-tight mb-1">
        3+ years of experience in web development
      </p>
      <p className="text-sm text-muted-foreground leading-tight mb-1">
        Currently attending ITB Stikom Bali, studying Information Technology.
      </p>
      <p className="text-sm text-muted-foreground leading-tight mb-1">
        Passionate about code and enjoy solving complex problems with elegant
        solutions. I believe in writing clean, maintainable code that makes a
        difference.
      </p>
      <p className="text-sm text-muted-foreground leading-tight">
        When I&apos;m not coding, you can find me exploring new technologies,
        contributing to open-source projects, or learning something new.
      </p>
    </>
  ),
  profile: (
    <>
      <h2 className="text-lg font-bold mb-1.5">Yoga Dharma</h2>
      <p className="text-sm text-muted-foreground leading-tight mb-1">
        20-year-old Web Developer based in Bali, Indonesia
      </p>
      <p className="text-sm text-muted-foreground leading-tight mb-2">
        I build digital experiences that are both beautiful and functional.
      </p>
      <div className="flex flex-wrap gap-1.5">
        <Badge variant="outline" className="bg-background border-border text-foreground rounded-lg h-6 px-2.5">Frontend</Badge>
        <Badge variant="outline" className="bg-background border-border text-foreground rounded-lg h-6 px-2.5">Backend</Badge>
        <Badge variant="outline" className="bg-background border-border text-foreground rounded-lg h-6 px-2.5">Full Stack</Badge>
      </div>
    </>
  ),
  hire: (
    <>
      <h2 className="text-lg font-bold mb-1.5">Have a project in mind?</h2>
      <p className="text-sm text-muted-foreground leading-tight mb-1">
        I&apos;m always open to discussing new projects, creative ideas, or
        opportunities to be part of your vision.
      </p>
      <p className="text-sm text-muted-foreground leading-tight mb-2">
        Let&apos;s build something great together.
      </p>
      <div className="flex gap-2.5">
        <a href="mailto:yogadharma@email.com" className="flex-1">
          <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Send Email</Button>
        </a>
        <a
          href="https://www.linkedin.com/in/ida-bagus-yoga-dharma-putra/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1"
        >
          <Button variant="outline" className="w-full">
            LinkedIn
          </Button>
        </a>
      </div>
    </>
  ),
}

function ProjectDetail({ projectKey }: { projectKey: string }) {
  const project = projects.find((p) => p.key === projectKey)
  if (!project) return null

  return (
    <>
      <h2 className="text-lg font-bold mb-1.5">{project.title}</h2>
      <p className="text-sm text-muted-foreground leading-tight mb-2">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-1.5 mb-2">
        {project.tags.map((tag) => (
          <Badge key={tag} variant="outline" className="bg-background border-border text-foreground rounded-lg h-6 px-2.5">
            {tag}
          </Badge>
        ))}
      </div>
      <ul className="modal__features">
        {project.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <div className="flex gap-2.5 mt-2">
        <a href="#" className="flex-1">
          <Button variant="outline" className="w-full">
            GitHub
          </Button>
        </a>
        <a href="#" className="flex-1">
          <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Live Demo</Button>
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
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogTitle className="sr-only">
          {isProject
            ? projects.find((p) => p.key === detailKey)?.title ?? "Project"
            : detailKey.charAt(0).toUpperCase() + detailKey.slice(1)}
        </DialogTitle>
        {isProject ? (
          <ProjectDetail projectKey={detailKey} />
        ) : (
          detailContent[detailKey]
        )}
      </DialogContent>
    </Dialog>
  )
}
