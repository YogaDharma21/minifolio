import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { projects, ProjectCaseStudy, ProjectMockup } from "@/lib/portfolio-data"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Clock,
  Briefcase,
  Layers,
  FolderGit2,
  ImageIcon,
} from "lucide-react"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug || p.key === slug)
  if (!project) return { title: "Project Not Found" }

  return {
    title: `${project.title} — Project | Yoga Dharma`,
    description: project.tagline || project.description,
  }
}

function GithubIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

/* Elegant Browser Mockup Frame with Real Image support */
function BrowserMockupFrame({
  src,
  alt,
  title,
  subtitle,
  children,
  aspectRatio = "aspect-video",
}: {
  src?: string
  alt?: string
  title?: string
  subtitle?: string
  children?: React.ReactNode
  aspectRatio?: string
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#333333] bg-[#262626] shadow-xl">
      {/* Window Controls Header */}
      <div className="flex items-center justify-between border-b border-[#333333] bg-[#1f1f1f] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <div className="size-2.5 rounded-full bg-neutral-600/80" />
          <div className="size-2.5 rounded-full bg-neutral-600/80" />
          <div className="size-2.5 rounded-full bg-neutral-600/80" />
        </div>

        <div className="flex items-center gap-2 rounded-md bg-[#171717] px-3 py-1 text-[11px] font-mono text-neutral-400">
          <span className="size-1.5 rounded-full bg-accent" />
          <span>{title || "preview.app"}</span>
        </div>

        <div className="text-[10px] text-neutral-500 font-mono hidden sm:block">
          {subtitle || "1920 × 1080"}
        </div>
      </div>

      {/* Frame Content */}
      <div className={`relative ${aspectRatio} w-full overflow-hidden bg-[#171717]`}>
        {src ? (
          <Image
            src={src}
            alt={alt || "Project Screenshot"}
            fill
            className="object-cover"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
        ) : children ? (
          children
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl border border-neutral-800 bg-[#1f1f1f] text-neutral-400 mb-3">
              <ImageIcon className="size-5 text-neutral-500" />
            </div>
            <p className="text-sm font-semibold text-white mb-1">
              {title || "Interface Screenshot Preview"}
            </p>
            <p className="max-w-md text-xs text-neutral-500">
              Add screenshot to <code className="rounded bg-neutral-800 px-1.5 py-0.5 font-mono text-[11px] text-neutral-300">/public/images/projects/{title?.toLowerCase().replace(/\s+/g, "-")}.png</code>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

/* Unique Signature Visual Showcase Component per Project */
function SignatureProjectShowcase({ project }: { project: ProjectCaseStudy }) {
  switch (project.layoutVariant) {
    case "storefront":
      return (
        <BrowserMockupFrame
          src={project.heroImage}
          alt={project.title}
          title="pocketcheck.app"
          subtitle="EDC Checklist & Weather Intelligence"
          aspectRatio="aspect-[16/9]"
        >
          <div className="flex h-full flex-col justify-between p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <div>
                <div className="text-sm font-semibold text-white">Departure Intelligence Hub</div>
                <div className="text-xs text-neutral-400">Next.js 16 + Convex Reactive Sync + Open-Meteo</div>
              </div>
              <div className="text-xs font-mono text-neutral-400">🌧️ Rain Forecast Alert</div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-auto">
              {["Work EDC Routine", "Rain Alert: Umbrella", "Auto-Reset (07:00 AM)", "Keyboard: Space / J,K"].map((item, i) => (
                <div key={i} className="rounded-lg border border-neutral-800 bg-[#262626] p-3 text-left">
                  <div className="text-xs font-semibold text-white">{item}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between rounded-lg border border-neutral-800 bg-[#1f1f1f] px-4 py-2.5 text-xs text-neutral-400">
              <span>Sync Speed: <strong>&lt;30ms (Convex)</strong></span>
              <span className="text-neutral-300 font-mono">Zero Left-Behind Essentials</span>
            </div>
          </div>
        </BrowserMockupFrame>
      )

    case "kanban":
      return (
        <BrowserMockupFrame
          src={project.heroImage}
          alt={project.title}
          title="focus.flow.app"
          subtitle="Flow Timer & Task Ecosystem"
          aspectRatio="aspect-[16/9]"
        >
          <div className="flex h-full flex-col justify-between p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <div>
                <div className="text-sm font-semibold text-white">Flow State & Timer Architecture</div>
                <div className="text-xs text-neutral-400">Next.js + Expo + Electron Monorepo with Zustand</div>
              </div>
              <div className="text-xs font-mono text-neutral-400">0 Drift Accuracy</div>
            </div>

            <div className="grid grid-cols-3 gap-3 my-auto">
              {[
                { name: "Flow Stopwatch", tasks: ["1/5th Rest Ratio", "Deep Focus (F)"] },
                { name: "Session Tasks", tasks: ["Estimated Intervals", "Auto-Complete"] },
                { name: "Ambient Media", tasks: ["Audio Loop Mixer", "Dynamic Themes"] },
              ].map((col, i) => (
                <div key={i} className="rounded-lg border border-neutral-800 bg-[#262626] p-3 text-left">
                  <div className="text-xs font-semibold text-neutral-300 mb-2">
                    {col.name}
                  </div>
                  <div className="space-y-1.5">
                    {col.tasks.map((t, tIdx) => (
                      <div key={tIdx} className="rounded border border-neutral-700/60 bg-[#1f1f1f] p-2 text-xs text-neutral-300">
                        {t}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between rounded-lg border border-neutral-800 bg-[#1f1f1f] px-4 py-2.5 text-xs text-neutral-400">
              <span>Ecosystem: <strong>Web, Mobile, Desktop, Extension</strong></span>
              <span className="text-neutral-300 font-mono">100% Offline-First</span>
            </div>
          </div>
        </BrowserMockupFrame>
      )

    case "messenger":
      return (
        <BrowserMockupFrame
          src={project.heroImage}
          alt={project.title}
          title="devflow.cloud"
          subtitle="Container Sandboxes & Terminal Stream"
          aspectRatio="aspect-[16/9]"
        >
          <div className="flex h-full flex-col justify-between p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <div>
                <div className="text-sm font-semibold text-white">Edge Container Orchestration</div>
                <div className="text-xs text-neutral-400">Go + Kubernetes + WebAssembly Terminal</div>
              </div>
              <div className="text-xs font-mono text-neutral-400">&lt;1s Spin-Up</div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-auto">
              <div className="rounded-lg border border-neutral-800 bg-[#262626] p-3 text-left space-y-2">
                <div className="text-xs font-mono text-neutral-400">#terminal-stream-01</div>
                <div className="rounded bg-[#1f1f1f] p-2 text-xs text-neutral-300">
                  <span className="font-semibold text-white">dev@workspace:~$ </span>
                  go build ./cmd/server &amp;&amp; ./server --port=8080
                </div>
                <div className="rounded bg-[#1f1f1f] border border-[#333333] p-2 text-xs text-neutral-300 text-right">
                  Binary WebSocket multiplexed. Session locked.
                </div>
              </div>
              <div className="rounded-lg border border-neutral-800 bg-[#262626] p-3 text-left space-y-2">
                <div className="text-xs font-mono text-neutral-400">Cluster Telemetry</div>
                <div className="space-y-1 text-xs text-neutral-300">
                  <div className="flex justify-between"><span>Node Runtimes:</span><strong className="text-white">Kubernetes Pods</strong></div>
                  <div className="flex justify-between"><span>Terminal Lag:</span><strong className="text-neutral-300">&lt;20ms PTY</strong></div>
                  <div className="flex justify-between"><span>Echo Prediction:</span><strong className="text-white">0ms Keystroke</strong></div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-neutral-800 bg-[#1f1f1f] px-4 py-2.5 text-xs text-neutral-400">
              <span>Provisioning: <strong>Pre-Warmed Pool</strong></span>
              <span className="text-neutral-300 font-mono">100% Kernel Isolation</span>
            </div>
          </div>
        </BrowserMockupFrame>
      )

    case "dashboard":
      return (
        <BrowserMockupFrame
          src={project.heroImage}
          alt={project.title}
          title="subkeep.app"
          subtitle="Subscription Lifecycle & Spend Analytics"
          aspectRatio="aspect-[16/9]"
        >
          <div className="flex h-full flex-col justify-between p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <div>
                <div className="text-sm font-semibold text-white">Subscription Telemetry Matrix</div>
                <div className="text-xs text-neutral-400">Next.js 16 + Convex Cloud + Clerk Auth</div>
              </div>
              <div className="text-xs font-mono text-neutral-400">Monthly Normalized</div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-auto">
              {[
                { label: "Active Services", val: "12", sub: "Cloud, AI, Dev" },
                { label: "Monthly Burn", val: "$148.50", sub: "Normalized rate" },
                { label: "Next Renewal", val: "3 Days", sub: "GitHub Copilot" },
                { label: "Optimization", val: "$34/mo", sub: "Unused tier alert" },
              ].map((item, i) => (
                <div key={i} className="rounded-lg border border-neutral-800 bg-[#262626] p-3 text-left">
                  <div className="text-[10px] text-neutral-400">{item.label}</div>
                  <div className="text-base font-bold text-white font-mono my-0.5">{item.val}</div>
                  <div className="text-[10px] text-neutral-400">{item.sub}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between rounded-lg border border-neutral-800 bg-[#1f1f1f] px-4 py-2.5 text-xs text-neutral-400">
              <span>Calendar Engine: <strong>Multi-Month Projection</strong></span>
              <span className="text-neutral-300 font-mono">100% Billing Accuracy</span>
            </div>
          </div>
        </BrowserMockupFrame>
      )
  }
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const projectIndex = projects.findIndex(
    (p) => p.slug === slug || p.key === slug
  )
  if (projectIndex === -1) notFound()

  const project = projects[projectIndex]
  const nextProject = projects[(projectIndex + 1) % projects.length]

  return (
    <div className="min-h-svh bg-[#171717] text-white antialiased selection:bg-neutral-800 selection:text-white">
      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-40 w-full border-b border-[#333333] bg-[#171717]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="group flex items-center gap-2 text-sm font-medium text-neutral-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="hidden items-center gap-2 md:flex">
            <span className="text-xs text-neutral-500">Project</span>
            <span className="text-xs text-neutral-700">/</span>
            <span className="text-sm font-medium text-neutral-200">
              {project.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                size="sm"
                className="border-[#333333] bg-[#262626] text-xs text-neutral-300 hover:bg-[#333333] hover:text-white"
              >
                <GithubIcon className="size-3.5" />
                <span className="hidden sm:inline">Source Code</span>
              </Button>
            </a>
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="sm"
                className="border border-[#333333] bg-[#262626] text-xs font-medium text-white hover:bg-[#333333] hover:text-white"
              >
                <ExternalLink className="size-3.5" />
                <span>Live Demo</span>
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Hero Section */}
        <section className="mb-10 border-b border-[#333333] pb-10">
          <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-white">
            {project.title}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-neutral-300 sm:text-lg mb-8">
            {project.tagline}
          </p>

          {/* Large Hero Visual Showcase Frame */}
          <div className="mb-8">
            <SignatureProjectShowcase project={project} />
          </div>

          {/* Clean Metadata Grid */}
          <div className="grid grid-cols-2 gap-4 rounded-xl border border-[#333333] bg-[#262626] p-4 sm:grid-cols-4 sm:p-5">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-neutral-400 mb-1">
                <Briefcase className="size-3.5 text-neutral-500" />
                <span>Role</span>
              </div>
              <p className="text-sm font-semibold text-white">{project.role}</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs text-neutral-400 mb-1">
                <Clock className="size-3.5 text-neutral-500" />
                <span>Timeline</span>
              </div>
              <p className="text-sm font-semibold text-white">
                {project.timeline}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs text-neutral-400 mb-1">
                <Layers className="size-3.5 text-neutral-500" />
                <span>Primary Stack</span>
              </div>
              <p className="text-sm font-semibold text-white">
                {project.tags.slice(0, 3).join(", ")}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs text-neutral-400 mb-1">
                <FolderGit2 className="size-3.5 text-neutral-500" />
                <span>Deliverables</span>
              </div>
              <p className="text-sm font-semibold text-white">Full Stack App</p>
            </div>
          </div>
        </section>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          {/* Main Column */}
          <div className="space-y-12 lg:col-span-2">
            {/* Section 1: Overview */}
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-white">
                The Vision & Mission
              </h2>
              <p className="text-sm leading-relaxed text-neutral-300 sm:text-base">
                {project.overview}
              </p>
            </section>

            {/* Section 2: Problem & Solution */}
            <section className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Problem Card */}
              <div className="rounded-xl border border-[#333333] bg-[#262626] p-5">
                <h3 className="text-sm font-bold text-white mb-2">
                  The Problem: {project.problem.title}
                </h3>
                <p className="text-xs leading-relaxed text-neutral-400 mb-4">
                  {project.problem.description}
                </p>
                <ul className="space-y-2">
                  {project.problem.painPoints.map((pain, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-neutral-300"
                    >
                      <span className="size-1.5 rounded-full bg-neutral-500 mt-1.5 shrink-0" />
                      <span>{pain}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solution Card */}
              <div className="rounded-xl border border-[#333333] bg-[#262626] p-5">
                <h3 className="text-sm font-bold text-white mb-2">
                  The Solution: {project.solution.title}
                </h3>
                <p className="text-xs leading-relaxed text-neutral-400 mb-4">
                  {project.solution.description}
                </p>
                <ul className="space-y-2">
                  {project.solution.keyDecisions.map((decision, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-neutral-300"
                    >
                      <span className="size-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0" />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Section 3: Architecture & Data Flow */}
            <section className="space-y-4 rounded-xl border border-[#333333] bg-[#262626] p-6">
              <h2 className="text-xl font-bold text-white">
                System Architecture & Data Flow
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {project.architecture.summary}
              </p>

              <div className="mt-4 space-y-3 pt-2">
                {project.architecture.flow.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-lg border border-[#333333] bg-[#1f1f1f] p-3.5"
                  >
                    <div className="flex size-6 shrink-0 items-center justify-center rounded-full border border-neutral-700 bg-[#262626] text-xs font-mono text-neutral-300">
                      {idx + 1}
                    </div>
                    <p className="text-xs leading-relaxed text-neutral-300 sm:text-sm">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 4: Visual Feature Mockups Gallery */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-white">
                Interface & Visual Showcase
              </h2>

              <div className="space-y-6">
                {project.mockups.map((mockup: ProjectMockup, idx: number) => (
                  <div key={idx} className="space-y-3">
                    <h3 className="text-sm font-bold text-white">
                      {mockup.title}
                    </h3>

                    <BrowserMockupFrame
                      src={mockup.image}
                      alt={mockup.title}
                      title={mockup.title}
                      subtitle={mockup.tag}
                      aspectRatio="aspect-[16/9]"
                    />

                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {mockup.caption}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5: Engineering Challenges */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-white">
                Engineering Challenges & Problem Solving
              </h2>

              <div className="space-y-4">
                {project.challenges.map((ch, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#333333] bg-[#262626] p-5 space-y-3"
                  >
                    <h3 className="text-base font-bold text-white">
                      {ch.title}
                    </h3>
                    <div className="space-y-2 text-xs">
                      <div className="rounded-md border border-[#333333] bg-[#1f1f1f] p-3">
                        <span className="font-semibold text-neutral-300">Problem: </span>
                        <span className="text-neutral-400">{ch.problem}</span>
                      </div>
                      <div className="rounded-md border border-[#333333] bg-[#1f1f1f] p-3">
                        <span className="font-semibold text-neutral-200">Solution: </span>
                        <span className="text-neutral-300">{ch.solution}</span>
                      </div>
                      <div className="rounded-md border border-[#333333] bg-[#1f1f1f] p-3">
                        <span className="font-semibold text-white">Impact: </span>
                        <span className="text-neutral-300">{ch.impact}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 6: Key Learnings */}
            <section className="space-y-4 rounded-xl border border-[#333333] bg-[#262626] p-6">
              <h2 className="text-xl font-bold text-white">
                Key Takeaways
              </h2>
              <ul className="space-y-2.5">
                {project.learnings.map((learning, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs leading-relaxed text-neutral-300 sm:text-sm"
                  >
                    <span className="size-1.5 rounded-full bg-neutral-400 mt-2 shrink-0" />
                    <span>{learning}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Sticky Sidebar */}
          <div className="space-y-6 lg:sticky lg:top-20 lg:h-fit">
            {/* Impact Metrics Card */}
            <div className="rounded-xl border border-[#333333] bg-[#262626] p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-4 font-mono">
                Measurable Results
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {project.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[#333333] bg-[#1f1f1f] p-3 text-center"
                  >
                    <div className="text-xl font-bold text-white font-mono">
                      {m.value}
                    </div>
                    <div className="text-[11px] font-semibold text-neutral-200 mt-0.5">
                      {m.label}
                    </div>
                    <div className="text-[10px] text-neutral-400 mt-1 leading-tight">
                      {m.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Breakdown Card */}
            <div className="rounded-xl border border-[#333333] bg-[#262626] p-5 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">
                Technologies Used
              </h3>

              {project.stackCategories.map((cat, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider font-mono">
                    {cat.category}
                  </div>
                  <div className="space-y-1.5">
                    {cat.technologies.map((t, tIdx) => (
                      <div
                        key={tIdx}
                        className="flex items-baseline justify-between gap-2 rounded-md bg-[#1f1f1f] border border-[#333333] px-2.5 py-1.5 text-xs"
                      >
                        <span className="font-semibold text-white">{t.name}</span>
                        <span className="text-[10px] text-neutral-400 text-right">
                          {t.purpose}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Contact / Hire Me CTA */}
            <div className="rounded-xl border border-[#333333] bg-[#262626] p-5 text-center space-y-3">
              <h3 className="text-base font-bold text-white">
                Interested in building something similar?
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                I specialize in high-performance web applications, resilient backend architectures, and clean UI design.
              </p>
              <div className="pt-2 flex flex-col gap-2">
                <a href="mailto:yogadharma@email.com">
                  <Button className="w-full bg-white text-black font-semibold hover:bg-neutral-200 text-xs">
                    Send Email Inquiry
                  </Button>
                </a>
                <a
                  href="https://www.linkedin.com/in/ida-bagus-yoga-dharma-putra/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    className="w-full border-[#333333] hover:bg-[#1f1f1f] text-white text-xs"
                  >
                    Connect on LinkedIn
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Switcher: Next Project */}
        <section className="mt-16 border-t border-[#333333] pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="size-4" />
              <span>Back to Home Portfolio</span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex items-center gap-3 rounded-xl border border-[#333333] bg-[#262626] p-4 transition-all hover:border-neutral-600 hover:bg-[#2b2b2b]"
            >
              <div className="text-right">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 font-mono">
                  Next Project
                </div>
                <div className="text-sm font-bold text-white">
                  {nextProject.title}
                </div>
              </div>
              <div className="flex size-8 items-center justify-center rounded-full bg-neutral-800 text-neutral-300 transition-colors group-hover:bg-white group-hover:text-black">
                <ArrowRight className="size-4" />
              </div>
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
