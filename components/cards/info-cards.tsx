"use client"

import { ArrowUpRight, MapPin } from "lucide-react"

export function IntroCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      className="bento-card bento-card--intro"
      onClick={onClick}
    >
      <h1 className="text-xl font-bold leading-tight mb-2.5">
        Hi, I&apos;m Yoga Dharma
      </h1>
      <p className="text-sm text-muted-foreground leading-relaxed max-w-[280px]">
        Web developer who loves building clean, responsive, and user-friendly
        websites.
      </p>
    </button>
  )
}

export function InfoCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      className="bento-card bento-card--info"
      onClick={onClick}
    >
      <p className="text-5xl font-extrabold leading-none">
        20
        <span className="text-lg font-semibold text-muted-foreground ml-0.5">
          yo
        </span>
      </p>
      <p className="text-sm text-muted-foreground font-medium flex items-center gap-1">
        <MapPin className="size-3.5" />
        Bali, Indonesia
      </p>
      <p className="text-xs text-accent font-semibold mt-1">
        3+ years experience
      </p>
    </button>
  )
}

export function AboutCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      className="bento-card bento-card--about"
      onClick={onClick}
    >
      <p className="text-base font-medium leading-relaxed text-foreground flex items-center flex-1">
        Passionate about code and enjoy solving complex problems with elegant
        solutions.
      </p>
      <p className="text-xs text-accent font-semibold mt-2">
        ITB Stikom Bali
      </p>
      <div className="self-end text-muted-foreground mt-2">
        <ArrowUpRight className="size-5" />
      </div>
    </button>
  )
}
