"use client"

export function IntroCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      className="bento-card bento-card--intro text-left"
      onClick={onClick}
    >
      <h1 className="text-xl sm:text-2xl font-bold leading-tight mb-2 text-foreground">
        Hi, I&apos;m Yoga Dharma
      </h1>
      <p className="text-sm text-muted-foreground leading-relaxed max-w-[320px]">
        Web developer who loves building clean, responsive, and user-friendly websites.
      </p>
    </button>
  )
}


