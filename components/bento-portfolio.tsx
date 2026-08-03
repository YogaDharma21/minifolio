"use client"

import * as React from "react"
import { IntroCard, InfoCard, AboutCard } from "@/components/cards/info-cards"
import { ProfileCard } from "@/components/cards/profile-card"
import { StackCard } from "@/components/cards/stack-card"
import { HireCard, SocialCard } from "@/components/cards/social-cards"
import { DetailModal } from "@/components/detail-modal"
import { projects } from "@/lib/portfolio-data"
import { ImageOff } from "lucide-react"

function ProjectCard({
  projectKey,
  onClick,
}: {
  projectKey: string
  onClick: (key: string) => void
}) {
  const project = projects.find((p) => p.key === projectKey)
  return (
    <button
      type="button"
      className="bento-card bento-card--project"
      onClick={() => onClick(projectKey)}
    >
      <div className="project__placeholder">
        <ImageOff className="size-10 opacity-20" />
      </div>
      <div className="project__label">{project?.title}</div>
    </button>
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
        <IntroCard onClick={() => openDetail("intro")} />
        <ProjectCard projectKey="project1" onClick={openDetail} />
        <InfoCard onClick={() => openDetail("about")} />
        <ProfileCard onClick={() => openDetail("profile")} />
        <AboutCard onClick={() => openDetail("about")} />
        <ProjectCard projectKey="project2" onClick={openDetail} />
        <StackCard />
        <HireCard onClick={() => openDetail("hire")} />
        <SocialCard />
        <ProjectCard projectKey="project3" onClick={openDetail} />
        <ProjectCard projectKey="project4" onClick={openDetail} />
      </div>
      <DetailModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        detailKey={activeDetail}
      />
    </>
  )
}
