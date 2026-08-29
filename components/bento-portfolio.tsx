"use client"

import * as React from "react"
import Link from "next/link"
import { IntroCard } from "@/components/cards/info-cards"
import { ProfileCard } from "@/components/cards/profile-card"
import { ExperienceCard } from "@/components/cards/experience-card"
import { StackCard } from "@/components/cards/stack-card"
import { HireCard, SocialCard } from "@/components/cards/social-cards"
import { DetailModal } from "@/components/detail-modal"
import { projects } from "@/lib/portfolio-data"
import { FolderGit2, ArrowUpRight } from "lucide-react"

function ProjectCard({ projectKey }: { projectKey: string }) {
  const project = projects.find((p) => p.key === projectKey)
  if (!project) return null

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="bento-card bento-card--project group"
    >
      <div className="project__placeholder">
        <FolderGit2 className="size-8 opacity-20 transition-transform duration-300 group-hover:scale-110 group-hover:opacity-35" />
      </div>
      <div className="project__label flex items-center justify-between">
        <span>{project.title}</span>
        <ArrowUpRight className="size-3.5 text-accent opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
      </div>
    </Link>
  )
}

export function BentoPortfolio() {
  const [modalOpen, setModalOpen] = React.useState(false)
  const [activeDetail, setActiveDetail] = React.useState<string | null>(null)

  const openDetail = React.useCallback((key: string) => {
    setActiveDetail(key)
    setModalOpen(true)
  }, [])

  return (
    <>
      <div className="bento-wrapper">
        {/* Row 1: Intro (Cols 1-2) | Project 1 (Col 3) | Project 2 (Col 4) */}
        <IntroCard onClick={() => openDetail("about")} />
        <ProjectCard projectKey="project1" />
        <ProjectCard projectKey="project2" />

        {/* Row 2: Profile (Col 1) | Hire (Col 2) | Project 3 (Col 3) | Project 4 (Col 4) */}
        <ProfileCard />
        <HireCard onClick={() => openDetail("hire")} />
        <ProjectCard projectKey="project3" />
        <ProjectCard projectKey="project4" />

        {/* Row 3: Experience (Cols 1-2) | Social (Col 3) | Stack (Col 4) */}
        <ExperienceCard onClick={() => openDetail("experience")} />
        <SocialCard />
        <StackCard />
      </div>
      <DetailModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        detailKey={activeDetail}
      />
    </>
  )
}

