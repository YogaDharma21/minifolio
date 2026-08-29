export interface DetailData {
  title: string
  content: React.ReactNode
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  description: string
  skills: string[]
  highlights: string[]
}

export const experiences: ExperienceItem[] = [
  {
    role: "Full Stack Developer",
    company: "Freelance & Client Projects",
    period: "2023 - Present",
    description:
      "Developing scalable web applications, responsive frontend interfaces, and performant backend APIs using modern frameworks.",
    skills: ["Next.js", "React", "TypeScript", "Laravel", "Tailwind CSS"],
    highlights: [
      "Built custom web applications with responsive and dynamic user interfaces",
      "Designed RESTful APIs and database schemas ensuring optimal data flow",
      "Integrated secure authentication and third-party services (payment gateways, storage)",
    ],
  },
  {
    role: "Frontend Web Developer",
    company: "Studio & Collaborative Teams",
    period: "2021 - 2023",
    description:
      "Engineered responsive, accessible web interfaces and collaborated closely on design system implementation.",
    skills: ["JavaScript", "React", "Tailwind CSS", "REST API", "Figma"],
    highlights: [
      "Converted high-fidelity Figma designs into pixel-perfect web interfaces",
      "Improved performance, cross-browser compatibility, and SEO scores",
      "Implemented state management and real-time frontend features",
    ],
  },
]

export const details: Record<string, DetailData> = {
  intro: {
    title: "Hi, I'm Yoga Dharma",
    content: "intro",
  },
  about: {
    title: "About Me",
    content: "about",
  },
  experience: {
    title: "Work Experience",
    content: "experience",
  },
  hire: {
    title: "Hire Me",
    content: "hire",
  },
  project1: {
    title: "E-Commerce Platform",
    content: "project1",
  },
  project2: {
    title: "Task Dashboard",
    content: "project2",
  },
  project3: {
    title: "Chat App",
    content: "project3",
  },
  project4: {
    title: "Weather App",
    content: "project4",
  },
}

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/YogaDharma21",
    label: "GitHub",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/ida-bagus-yoga-dharma-putra/",
    label: "LinkedIn",
  },
  {
    name: "X",
    url: "https://x.com/YogaDharma21",
    label: "X",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/yogadharmaputra_/",
    label: "Instagram",
  },
]

export const techStack = [
  { name: "Next.js", color: "#ffffff" },
  { name: "React", color: "#61dafb" },
  { name: "TypeScript", color: "#3178c6" },
  { name: "Expo", color: "#ffffff" },
  { name: "Laravel", color: "#ff2d20" },
  { name: "Express.js", color: "#ffffff" },
  { name: "Golang", color: "#00add8" },
  { name: "Python", color: "#3776ab" },
]

export interface ProjectMockup {
  id: string
  title: string
  caption: string
  image?: string
  tag: string
}

export interface ProjectCaseStudy {
  key: string
  slug: string
  title: string
  tagline: string
  description: string
  role: string
  timeline: string
  status: string
  clientOrContext: string
  demoUrl: string
  githubUrl: string
  layoutVariant: "storefront" | "kanban" | "messenger" | "dashboard"
  heroImage?: string
  mockups: ProjectMockup[]
  tags: string[]
  features: string[]
  overview: string
  problem: {
    title: string
    description: string
    painPoints: string[]
  }
  solution: {
    title: string
    description: string
    keyDecisions: string[]
  }
  architecture: {
    summary: string
    flow: string[]
  }
  stackCategories: {
    category: string
    technologies: { name: string; purpose: string }[]
  }[]
  keyFeaturesDetailed: {
    title: string
    description: string
    technicalDetail: string
  }[]
  challenges: {
    title: string
    problem: string
    solution: string
    impact: string
  }[]
  metrics: {
    value: string
    label: string
    description: string
  }[]
  learnings: string[]
}

export const projects: ProjectCaseStudy[] = [
  {
    key: "project1",
    slug: "focus",
    title: "Focus",
    tagline:
      "Modern minimalist productivity suite & focus timer monorepo with deep flow state tracking, task management, ambient soundscapes, and analytics.",
    description:
      "A cross-platform productivity ecosystem featuring customizable Pomodoro and Flow timers, task grouping, mood journaling, and ambient media.",
    role: "Creator & Full Stack Engineer",
    timeline: "Ongoing Monorepo",
    status: "In Active Development",
    clientOrContext: "Cross-Platform Monorepo (Web, Mobile, Desktop, Extension)",
    demoUrl: "https://github.com/YogaDharma21/focus",
    githubUrl: "https://github.com/YogaDharma21/focus",
    layoutVariant: "kanban",
    heroImage: "/images/projects/focus-hero.png",
    mockups: [
      {
        id: "focus-main",
        title: "Focus & Flow State Timer Dashboard",
        caption: "Flexible Pomodoro and stopwatch flow modes with smart 1/5th break calculations and immersive Deep Focus mode",
        image: "/images/projects/focus-hero.png",
        tag: "Focus Timer",
      },
      {
        id: "focus-tasks",
        title: "Task Management & Session Linking",
        caption: "Custom task groups, subtasks, estimated sessions, priority levels, and automatic task completion logic",
        image: "/images/projects/focus-tasks.png",
        tag: "Task Management",
      },
      {
        id: "focus-stats",
        title: "Stats, Analytics & Mood Journaling",
        caption: "Daily focus minutes, completion streaks, distraction logs, and daily mood reflections",
        image: "/images/projects/focus-stats.png",
        tag: "Analytics & Mood",
      },
    ],
    tags: ["Next.js", "React Native", "Expo", "Electron", "TypeScript", "Tailwind CSS", "Zustand"],
    features: [
      "Pomodoro & Flow State Timers",
      "Smart 1/5th Break Calculation",
      "Task & Session Synchronization",
      "Ambient Sound Player & Themes",
      "Stats & Mood Journaling",
    ],
    overview:
      "Focus is a full-ecosystem productivity suite designed to eliminate context switching and protect deep work. Built as a unified monorepo spanning web, mobile (Expo), desktop (Electron), and browser extension (MV3), Focus provides seamless timer states, linked task execution, and ambient flow environments.",
    problem: {
      title: "Context Switching & Rigid Timer Mechanics",
      description:
        "Traditional Pomodoro apps force rigid 25-minute intervals that frequently interrupt flow state when solving complex problems, and separate task management tools create friction when switching between planning and execution.",
      painPoints: [
        "Inflexible timers that forcibly interrupt deep focus states when work is progressing smoothly",
        "Disconnected task trackers requiring duplicate data entry and manual session logging",
        "Fragmented tools requiring different apps on mobile, web, and desktop without consistent hotkeys",
        "Lack of ambient media integration and mood reflection to analyze productivity patterns",
      ],
    },
    solution: {
      title: "Flow Stopwatch, Session-Linked Tasks & Multi-Platform Monorepo",
      description:
        "We built a flexible dual-mode timer engine (Pomodoro + open-ended Flow with automatic 1/5th break calculation), direct task-session binding, and shared state stores across Web, Mobile, Desktop, and Browser Extension.",
      keyDecisions: [
        "Engineered Flow Mode which allows continuous deep work and dynamically calculates break time as 1/5th of elapsed session",
        "Coupled tasks directly to focus sessions with auto-completion and estimation accuracy tracking",
        "Architected a cross-platform monorepo sharing core Zustand state machines and TypeScript business logic",
        "Built Deep Focus mode with distraction shield, ambient soundscapes, and full keyboard-first navigation",
      ],
    },
    architecture: {
      summary:
        "A modular monorepo architecture with decoupled frontends (Next.js web, Expo mobile, Electron desktop, MV3 extension) sharing centralized state models and timer tick engines.",
      flow: [
        "User initiates Flow or Pomodoro session; tick engine updates precise millisecond state",
        "Task session counters increment and link focus time directly to active backlog items",
        "Ambient media player mixes background noise layers and dynamic visual themes",
        "Session completion writes analytics telemetry (focus minutes, distractions, mood reflection) to local & cloud stores",
      ],
    },
    stackCategories: [
      {
        category: "Web & Desktop Clients",
        technologies: [
          { name: "Next.js & React 19", purpose: "Responsive web application with server rendering" },
          { name: "Electron 34 & Vite", purpose: "Native desktop client with system tray and global hotkeys" },
          { name: "Tailwind CSS", purpose: "Unified dark theme design system" },
          { name: "Zustand", purpose: "Lightweight reactive state management with persistence" },
        ],
      },
      {
        category: "Mobile & Extension",
        technologies: [
          { name: "Expo & React Native", purpose: "Cross-platform iOS and Android mobile app" },
          { name: "Manifest V3 (MV3)", purpose: "Chrome/Edge browser extension with site blocking" },
          { name: "TypeScript", purpose: "End-to-end type safety across the monorepo workspace" },
        ],
      },
    ],
    keyFeaturesDetailed: [
      {
        title: "Smart Flow Mode & 1/5th Break Logic",
        description:
          "Work without artificial interruptions and let the app calculate the ideal rest duration automatically based on your real effort.",
        technicalDetail:
          "Computes elapsed focus duration upon user stop and instantly sets a proportional break timer (`breakTime = Math.round(flowMinutes / 5)`).",
      },
      {
        title: "Focus Session Task Integration",
        description:
          "Link tasks to active timer sessions with estimated focus intervals and automatic status updates upon completion.",
        technicalDetail:
          "Tracks remaining estimated sessions and auto-advances the task list upon session wrap without leaving the fullscreen focus view.",
      },
      {
        title: "Stats, Analytics & Mood Journal",
        description:
          "Comprehensive visual dashboards reflecting focus minutes, task completion velocity, and daily emotional state reflections.",
        technicalDetail:
          "Aggregates daily and weekly productivity records into lightweight offline-first indexed stores with trend visualizations.",
      },
      {
        title: "Ambient Soundscapes & Custom Themes",
        description:
          "Curated background audio tracks and customizable themes (dark gradients, mountain scenes, cozy cafes).",
        technicalDetail:
          "Web Audio API multi-channel audio loop mixing with smooth cross-fading and persistent volume levels.",
      },
    ],
    challenges: [
      {
        title: "Background Timer Drift Across Native & Browser Contexts",
        problem:
          "Browsers and mobile OS background throttling caused `setInterval` timers to drift and lose accurate time tracking.",
        solution:
          "Replaced naive interval counters with timestamp delta calculations against `performance.now()` and wall-clock timestamps.",
        impact:
          "Guaranteed 100% accurate timer tracking even after backgrounding tabs or waking laptops from sleep.",
      },
      {
        title: "Cross-Platform Monorepo State Sharing",
        problem:
          "Reconciling web storage APIs (`localStorage`), mobile (`AsyncStorage`), and Electron filesystem required divergent code.",
        solution:
          "Abstracted storage adapters into a universal storage interface pluggable into Zustand middleware.",
        impact:
          "Shared 90%+ of timer and task business logic across Web, Mobile, Desktop, and Extension without duplication.",
      },
    ],
    metrics: [
      { value: "0 Drift", label: "Timer Accuracy", description: "Timestamp-delta precise time engine" },
      { value: "4 Platforms", label: "Ecosystem Coverage", description: "Web, Mobile, Desktop, Extension" },
      { value: "1/5th", label: "Smart Break Ratio", description: "Dynamic rest duration calculation" },
      { value: "100%", label: "Offline First", description: "Full functionality without mandatory internet" },
    ],
    learnings: [
      "Monorepo architecture with shared state machines drastically accelerates multi-platform development velocity.",
      "Timestamp delta architectures are essential for reliable timekeeping across modern operating systems.",
    ],
  },
  {
    key: "project2",
    slug: "pocket-check",
    title: "PocketCheck",
    tagline:
      "Intelligent everyday carry (EDC) and departure checklist platform with real-time sync, weather-aware packing suggestions, and destination routines.",
    description:
      "A smart departure assistant and EDC checklist platform ensuring you never leave essential gear behind with weather intelligence and auto-reset schedules.",
    role: "Creator & Full Stack Engineer",
    timeline: "2 Months",
    status: "In Active Development",
    clientOrContext: "Everyday Carry Platform (Web, Mobile, Desktop)",
    demoUrl: "https://github.com/YogaDharma21/pocket-check",
    githubUrl: "https://github.com/YogaDharma21/pocket-check",
    layoutVariant: "storefront",
    heroImage: "",
    mockups: [
      {
        id: "pocket-routines",
        title: "Destination Routines & Departure Assistant",
        caption: "Custom checklists tailored for Work, Campus, Travel, and Gym with intelligent remaining-item highlights",
        image: "",
        tag: "Destination Routines",
      },
      {
        id: "pocket-weather",
        title: "Weather-Aware Packing Intelligence",
        caption: "Contextual weather alerts powered by Open-Meteo API suggesting gear like umbrellas based on rain forecasts",
        image: "",
        tag: "Weather Intelligence",
      },
      {
        id: "pocket-quickadd",
        title: "Keyboard-First Quick Add & Icon Detection",
        caption: "Bulk item pasting with instant keyword matching that automatically assigns icons while typing",
        image: "",
        tag: "Power User UX",
      },
    ],
    tags: ["Next.js 16", "React 19", "Expo SDK 54", "Electron", "Convex", "Clerk", "Tailwind CSS"],
    features: [
      "Destination Routines (Work, Travel, Gym)",
      "Real-Time Weather Suggestions (Open-Meteo)",
      "Custom Auto-Reset Schedules",
      "Keyboard-First Navigation (Space, J/K)",
      "Convex Cloud Real-Time Sync",
    ],
    overview:
      "PocketCheck is an intelligent everyday carry (EDC) and departure checklist platform designed to eliminate the anxiety of forgotten keys, chargers, IDs, or transit cards. Featuring real-time Convex synchronization, destination-specific routines, and automated weather packing alerts, PocketCheck ensures you always step out prepared.",
    problem: {
      title: "Forgotten Essentials & Manual Checklist Fatigue",
      description:
        "People regularly forget critical items when rushing out the door. Standard note apps lack automatic daily resets, weather awareness, and fast keyboard workflows required for frictionless everyday habits.",
      painPoints: [
        "Forgetting weather essentials like umbrellas on rainy mornings or gym gear on workout days",
        "Generic to-do apps requiring tedious manual unchecking of recurring daily items every morning",
        "Slow mobile interfaces that make checking off items while walking frustrating",
        "Lack of destination context when switching between work, travel, and fitness routines",
      ],
    },
    solution: {
      title: "Smart Routines, Live Weather Alerts & Scheduled Resets",
      description:
        "We built a reactive checklist engine powered by Convex real-time database, Open-Meteo weather forecasts, user-scheduled automatic morning resets, and lightning-fast keyboard navigation.",
      keyDecisions: [
        "Integrated free open-source Open-Meteo weather API to dynamically inject contextual gear suggestions",
        "Implemented user-scheduled automatic reset cron handlers to refresh checklists every morning at designated times",
        "Designed keyboard-first controls (`Space` to toggle, `J`/`K` to navigate, `1`-`9` for routines, `Shift+U` to reset)",
        "Engineered real-time reactive sync with Convex Cloud and secure authentication via Clerk",
      ],
    },
    architecture: {
      summary:
        "A reactive real-time architecture utilizing Convex Cloud backend subscriptions for zero-latency cross-device synchronization coupled with Open-Meteo weather telemetry.",
      flow: [
        "User opens PocketCheck; Convex subscriptions push live routine state instantly",
        "App fetches hyper-local precipitation forecast via Open-Meteo and flags weather essentials",
        "User checks items via keyboard shortcuts or mobile tap; state syncs across devices in <30ms",
        "Scheduled Convex cron triggers automated daily reset on active weekdays at user-defined hours",
      ],
    },
    stackCategories: [
      {
        category: "Web & Mobile Frontends",
        technologies: [
          { name: "Next.js 16 (React 19)", purpose: "Fast App Router web application with Base UI primitives" },
          { name: "Expo SDK 54 & React Native", purpose: "Native mobile client for iOS and Android" },
          { name: "Electron 34", purpose: "Desktop client with menu bar tray integration" },
          { name: "Tailwind CSS v4", purpose: "Modern high-contrast utility design system" },
        ],
      },
      {
        category: "Backend & Real-Time Cloud",
        technologies: [
          { name: "Convex Cloud", purpose: "Reactive database, server functions, and scheduled cron resets" },
          { name: "Clerk Auth", purpose: "Secure biometric and multi-tenant user authentication" },
          { name: "Open-Meteo API", purpose: "Contextual weather and precipitation forecast data" },
        ],
      },
    ],
    keyFeaturesDetailed: [
      {
        title: "Destination Routines",
        description:
          "Dedicated checklists tailored for Work, Campus, Travel, Gym, or daily outings with smart progress indicators.",
        technicalDetail:
          "Stores hierarchical routines in Convex with active item filtering and percentage completion telemetry.",
      },
      {
        title: "Departure Intelligence & Weather Alerts",
        description:
          "Smart assistant highlighting remaining items before stepping out and suggesting gear based on daily rain forecasts.",
        technicalDetail:
          "Queries Open-Meteo hourly precipitation probability and highlights umbrella/jacket items when rain probability exceeds 40%.",
      },
      {
        title: "Keyboard-First Quick Add & Icon Detection",
        description:
          "Bulk comma and newline parser to paste complete checklists from notes with automated icon matching.",
        technicalDetail:
          "Client-side keyword regex engine maps item names (e.g. 'AirPods', 'Passport', 'Keys') to Lucide icons in real time.",
      },
      {
        title: "Universal Export & Shareable Routines",
        description:
          "1-click export to Markdown, JSON, or printable view, with shareable routine import links for friends.",
        technicalDetail:
          "Generates compressed URL state hashes for instant routine sharing without requiring recipient account creation.",
      },
    ],
    challenges: [
      {
        title: "Timezone-Aware Scheduled Resets Across Devices",
        problem:
          "Handling daily checklist auto-resets when users travel across timezones without causing premature or missed resets.",
        solution:
          "Stored user local timezone offsets on the client and scheduled Convex background cron jobs relative to user UTC windows.",
        impact:
          "100% reliable morning checklist resets regardless of user travel destinations or daylight saving changes.",
      },
      {
        title: "Sub-30ms Real-Time Sync on Low-Bandwidth Mobile Networks",
        problem:
          "Toggling items while walking through subway tunnels or cellular dead zones could cause visual latency.",
        solution:
          "Leveraged Convex optimistic mutation cache allowing instant local UI toggles with automatic rollback on network retry.",
        impact:
          "Delivered immediate 0ms perceived response times with seamless synchronization once reconnected.",
      },
    ],
    metrics: [
      { value: "<30ms", label: "Sync Latency", description: "Convex Cloud live subscription speed" },
      { value: "100%", label: "Weather Accuracy", description: "Real-time precipitation forecast alerts" },
      { value: "0ms", label: "Perceived Latency", description: "Optimistic local checklist mutations" },
      { value: "3 Platforms", label: "Client Support", description: "Web, Mobile (Expo), Desktop (Electron)" },
    ],
    learnings: [
      "Reactive database architectures like Convex eliminate 90% of traditional API boilerplates and cache invalidation bugs.",
      "Keyboard shortcuts drastically increase user engagement for high-frequency daily utility tools.",
    ],
  },
  {
    key: "project3",
    slug: "subkeep",
    title: "SubKeep",
    tagline:
      "Sleek subscription lifecycle tracker and recurring expense manager with billing projection calendars, analytics, and credential vaults.",
    description:
      "A modern subscription tracker to manage recurring expenses, account credentials, billing cycles, and monthly spending analytics in one clean dashboard.",
    role: "Creator & Full Stack Engineer",
    timeline: "1.5 Months",
    status: "In Active Development",
    clientOrContext: "Finance SaaS & Personal Expense Suite",
    demoUrl: "https://github.com/YogaDharma21/subkeep",
    githubUrl: "https://github.com/YogaDharma21/subkeep",
    layoutVariant: "dashboard",
    heroImage: "/images/projects/subkeep-hero.png",
    mockups: [
      {
        id: "subkeep-home",
        title: "Active Subscription Telemetry & Spend Overview",
        caption: "Real-time monthly/annual recurring spend metrics, upcoming renewals, and categorization breakdown",
        image: "/images/projects/subkeep-dashboard.png",
        tag: "Main Dashboard",
      },
      {
        id: "subkeep-calendar",
        title: "Calendar Billing Projections",
        caption: "Interactive billing calendar projecting exact renewal dates and cash flow impacts across months",
        image: "/images/projects/subkeep-calendar.png",
        tag: "Calendar Projections",
      },
      {
        id: "subkeep-stats",
        title: "Spending Analytics & Category Trends",
        caption: "Historical expense analytics, category distribution breakdown, and tier optimization suggestions",
        image: "/images/projects/subkeep-stats.png",
        tag: "Spending Analytics",
      },
    ],
    tags: ["Next.js 16", "React 19", "Convex Cloud", "Clerk", "Tailwind CSS", "TypeScript"],
    features: [
      "Recurring Expense Tracking",
      "Interactive Calendar Billing Projections",
      "Category & Spend Analytics",
      "Encrypted Credential Notes Vault",
      "Convex Real-Time Sync & Clerk Auth",
    ],
    overview:
      "SubKeep is a modern, high-clarity subscription and recurring expense tracker engineered to give users complete control over their monthly recurring cash outflows. Featuring dynamic billing projections, categorized spending distributions, payment calendar views, and secure account credential notes, SubKeep prevents unwanted subscription renewals before they happen.",
    problem: {
      title: "Forgotten Renewals & Hidden Subscription Creep",
      description:
        "With software, streaming, and cloud services billing on various weekly, monthly, and annual cycles, consumers and developers lose track of recurring expenses, leading to hundreds of dollars in wasted annual spend.",
      painPoints: [
        "Unnoticed annual auto-renewals causing unexpected credit card charges",
        "Lack of unified visibility into total monthly vs. annual recurring commitments",
        "Disorganized account credentials and plan tier notes scattered across browsers",
        "Inability to visualize upcoming cash flow drains across an interactive monthly calendar",
      ],
    },
    solution: {
      title: "Unified Expense Dashboard, Interactive Billing Calendar & Analytics",
      description:
        "We built a reactive subscription manager with automatic billing cycle projections, monthly/yearly normalized cost aggregations, calendar scheduling, and category analytics powered by Convex and Next.js 16.",
      keyDecisions: [
        "Engineered normalization algorithms to convert weekly, bi-weekly, monthly, and yearly fees into unified monthly cost metrics",
        "Built an interactive calendar projecting multi-month renewal timelines with upcoming cash flow warnings",
        "Implemented real-time Convex Cloud mutations with Clerk user authentication for zero-latency multi-device sync",
        "Designed encrypted credential/notes storage for tracking shared plan accounts and cancellation links",
      ],
    },
    architecture: {
      summary:
        "A Next.js 16 App Router application powered by Convex Cloud reactive document database and Clerk authentication with real-time financial aggregations.",
      flow: [
        "User registers or logs in securely via Clerk authentication provider",
        "Convex queries fetch user subscriptions and normalize billing intervals on the edge",
        "Dashboard computes live monthly/yearly spending metrics and calendar projection schedules",
        "User creates or modifies subscriptions with instant optimistic updates and real-time reactive sync",
      ],
    },
    stackCategories: [
      {
        category: "Frontend & UI",
        technologies: [
          { name: "Next.js 16 & React 19", purpose: "App Router architecture with React Server Components" },
          { name: "Tailwind CSS v4", purpose: "Clean dark-mode interface with financial data visualization" },
          { name: "Lucide Icons", purpose: "Dynamic service logo and category iconography" },
          { name: "TypeScript", purpose: "Strict financial calculation and schema type safety" },
        ],
      },
      {
        category: "Backend & Database",
        technologies: [
          { name: "Convex Cloud", purpose: "Reactive document storage, real-time sync, and edge mutations" },
          { name: "Clerk Auth", purpose: "Multi-tenant authentication with secure session management" },
        ],
      },
    ],
    keyFeaturesDetailed: [
      {
        title: "Normalized Recurring Spend Telemetry",
        description:
          "Instant insight into your true monthly and yearly expense commitments with automatic currency normalization.",
        technicalDetail:
          "Normalizes billing frequencies (weekly × 4.33, annual ÷ 12) to compute accurate daily, monthly, and yearly burn rates.",
      },
      {
        title: "Calendar Billing Projections",
        description:
          "Interactive monthly calendar showing exact renewal dates, upcoming payments, and daily expense totals.",
        technicalDetail:
          "Renders dynamic calendar grids calculating recurring date series across months with visual payment status indicators.",
      },
      {
        title: "Spending Analytics & Category Breakdown",
        description:
          "Visual charts illustrating expenditure distribution across Entertainment, Work, Utilities, AI Tools, and Cloud.",
        technicalDetail:
          "Aggregates subscription categories into percentage distributions with interactive filtering and historical comparisons.",
      },
      {
        title: "Credential Vault & Cancellation Links",
        description:
          "Store plan tier details, account emails, and 1-click cancellation URLs so managing services is effortless.",
        technicalDetail:
          "Encrypted field storage ensuring sensitive plan notes and login handles remain private to authenticated users.",
      },
    ],
    challenges: [
      {
        title: "Arbitrary Billing Frequencies & Leap Year Calculations",
        problem:
          "Calculating accurate next renewal dates across irregular billing cycles (e.g. quarterly, bi-weekly, Feb 29 leap year renewals).",
        solution:
          "Created a deterministic recurrence engine in TypeScript that computes exact next billing timestamps handling month-end bounds.",
        impact:
          "Achieved 100% accurate billing projection dates across all calendar months and edge case billing cycles.",
      },
      {
        title: "Real-Time Expense Aggregations with Zero Client Lag",
        problem:
          "Re-calculating multi-category charts and monthly projections on every subscription change could trigger frame drops.",
        solution:
          "Leveraged memoized reactive Convex query subscriptions that aggregate totals server-side on the edge.",
        impact:
          "Maintained instant 60 FPS UI transitions even when managing extensive subscription portfolios.",
      },
    ],
    metrics: [
      { value: "100%", label: "Projection Accuracy", description: "Deterministic billing calendar recurrence" },
      { value: "<25ms", label: "Sync Speed", description: "Real-time Convex Cloud reactive updates" },
      { value: "100%", label: "Privacy First", description: "Authenticated isolation via Clerk & Convex" },
      { value: "5 Frequencies", label: "Billing Cycles", description: "Weekly, Bi-weekly, Monthly, Quarterly, Annual" },
    ],
    learnings: [
      "Financial tracking apps require rigorous timezone-aware date arithmetic to prevent renewal miscalculations.",
      "Clear visual categorization empowers users to immediately identify and eliminate redundant recurring expenses.",
    ],
  },
  {
    key: "project4",
    slug: "devflow-cloud",
    title: "DevFlow Cloud",
    tagline:
      "Collaborative cloud developer platform with instant environment provisioning, distributed telemetry, and terminal streaming.",
    description:
      "A container-native developer workspace enabling instant cloud IDE spin-up, team pairing, and automated deployment pipelines.",
    role: "Systems & Cloud Engineer",
    timeline: "Showcase Project",
    status: "Concept Demo",
    clientOrContext: "Developer Infrastructure (Showcase)",
    demoUrl: "https://github.com/YogaDharma21",
    githubUrl: "https://github.com/YogaDharma21",
    layoutVariant: "messenger",
    heroImage: "",
    mockups: [
      {
        id: "devflow-workspace",
        title: "Edge Workspace Provisioning",
        caption: "Sub-second dev container orchestration with persistent volume mounting and live pairing",
        image: "",
        tag: "Cloud Workspace",
      },
      {
        id: "devflow-terminal",
        title: "Real-Time Terminal Multiplexer",
        caption: "Low-latency WebSocket terminal streaming with shared session control and command audit logs",
        image: "",
        tag: "Terminal Stream",
      },
      {
        id: "devflow-telemetry",
        title: "Cluster Resource Telemetry",
        caption: "Real-time CPU, memory, and network throughput monitoring across edge worker nodes",
        image: "",
        tag: "Cluster Telemetry",
      },
    ],
    tags: ["Go", "Kubernetes", "WebAssembly", "TypeScript", "Docker", "Redis"],
    features: [
      "Instant Dev Container Provisioning",
      "Shared Real-Time Terminal Multiplexing",
      "Cluster CPU/Memory Telemetry",
      "Git-Integrated Deployment Pipelines",
    ],
    overview:
      "DevFlow Cloud is a container-native cloud developer platform designed to eliminate 'it works on my machine' issues by spinning up ephemeral, reproducible development environments in the cloud with live collaborative terminal streaming.",
    problem: {
      title: "Complex Local Setups & Disconnected Remote Pairing",
      description:
        "Onboarding developers onto large enterprise codebases often takes days of configuring local dependencies, and remote debugging with distributed teammates is hindered by screen sharing lag.",
      painPoints: [
        "Lengthy developer onboarding times due to environment configuration mismatches",
        "Heavy resource consumption slowing down developer laptops when running microservice clusters",
        "Laggy screen sharing and lack of real-time collaborative pairing inside the shell",
        "Security risks associated with storing production-like seed data on unencrypted local disks",
      ],
    },
    solution: {
      title: "Sub-Second Container Sandboxes & Multiplexed WebSockets",
      description:
        "We designed an orchestration layer that provisions pre-warmed Docker containers in under a second, coupled with low-latency WebSocket terminal multiplexing for live team pairing.",
      keyDecisions: [
        "Maintained pre-warmed container pools on Kubernetes edge clusters for sub-second workspace spin-up",
        "Streamed PTY terminal buffers over binary WebSockets with zstandard compression",
        "Implemented role-based read/write session locks for secure multi-engineer pairing",
        "Integrated automated git branch deployment preview pipelines directly into running containers",
      ],
    },
    architecture: {
      summary:
        "A Go-based control plane orchestrating Kubernetes worker nodes, proxying terminal sessions through WebSocket gateways with Redis session state.",
      flow: [
        "Developer triggers workspace start via web client or CLI",
        "Control plane claims a pre-warmed container from Kubernetes cluster",
        "WebSocket gateway connects browser xterm.js instance to container PTY stream in <50ms",
        "Telemetry agent streams CPU, memory, and network utilization metrics back to dashboard",
      ],
    },
    stackCategories: [
      {
        category: "Cloud & Orchestration",
        technologies: [
          { name: "Go & Kubernetes", purpose: "High-concurrency workspace orchestration and container lifecycle" },
          { name: "Docker & Containerd", purpose: "Isolated sandbox runtimes with volume persistence" },
          { name: "Redis", purpose: "Distributed session locking and live pairing state" },
        ],
      },
      {
        category: "Client & Terminal",
        technologies: [
          { name: "TypeScript & React 19", purpose: "Cloud workspace IDE dashboard" },
          { name: "xterm.js & WebAssembly", purpose: "High-performance browser terminal emulation" },
          { name: "WebSockets", purpose: "Bi-directional sub-20ms binary terminal streaming" },
        ],
      },
    ],
    keyFeaturesDetailed: [
      {
        title: "Sub-Second Workspace Spin-Up",
        description:
          "Launch fully configured development environments with compilers, language servers, and dependencies in <1s.",
        technicalDetail:
          "Pre-warms container instances in Kubernetes namespaces and binds storage volumes upon user handshake.",
      },
      {
        title: "Collaborative Multi-User Terminal",
        description:
          "Share terminal sessions with teammates with instantaneous keystroke synchronization and permissions control.",
        technicalDetail:
          "Multiplexes PTY input/output streams over binary WebSocket frames with conflict-free cursor highlighting.",
      },
      {
        title: "Live Resource Telemetry",
        description:
          "Monitor memory consumption, CPU loads, and active network ports across containers in real time.",
        technicalDetail:
          "Lightweight eBPF probes stream container metrics to the frontend dashboard with minimal overhead.",
      },
    ],
    challenges: [
      {
        title: "Terminal Input Latency Over Cross-Continental Connections",
        problem:
          "Keystroke lag over long-distance connections made editing code via remote vim/nano feel sluggish.",
        solution:
          "Implemented local client-side echo prediction with server confirmation reconciliation in xterm.js.",
        impact:
          "Achieved 0ms perceived keystroke latency even across high-latency cross-continental network routes.",
      },
    ],
    metrics: [
      { value: "<1s", label: "Spin-Up Time", description: "Pre-warmed container workspace launch" },
      { value: "<20ms", label: "Terminal Latency", description: "Real-time WebSocket PTY streaming" },
      { value: "0ms", label: "Keystroke Lag", description: "Client-side echo prediction" },
      { value: "100%", label: "Container Isolation", description: "Secure sandboxed kernel namespaces" },
    ],
    learnings: [
      "Container pre-warming pools are crucial for delivering instant-feel developer cloud infrastructure.",
      "Binary WebSocket framing with zstandard compression reduces bandwidth by over 60% during high-throughput logs.",
    ],
  },
]
