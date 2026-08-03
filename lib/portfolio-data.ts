export interface DetailData {
  title: string
  content: React.ReactNode
}

export const details: Record<string, DetailData> = {
  intro: {
    title: "Hi, I'm Yoga Dharma",
    content: "intro",
  },
  about: {
    title: "About Me",
    content: "about",
  },
  profile: {
    title: "Profile",
    content: "profile",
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
    name: "Twitter",
    url: "https://x.com/YogaDharma21",
    label: "Twitter",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/yogadharmaputra_/",
    label: "Instagram",
  },
]

export const techStack = [
  { name: "Laravel", color: "#ff2d20" },
  { name: "Express.js", color: "#ffffff" },
  { name: "Next.js", color: "#ffffff" },
  { name: "Python", color: "#3776ab" },
  { name: "Golang", color: "#00add8" },
  { name: "Figma", color: "#ffffff" },
]

export const projects = [
  {
    key: "project1",
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce web application with user authentication, product management, shopping cart, and secure payment processing.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    features: [
      "User registration and authentication",
      "Product catalog with search and filtering",
      "Shopping cart with persistent storage",
      "Secure checkout with Stripe integration",
    ],
  },
  {
    key: "project2",
    title: "Task Dashboard",
    description:
      "A productivity-focused task management dashboard with drag-and-drop functionality and team collaboration features.",
    tags: ["JavaScript", "WebSocket", "CSS Grid"],
    features: [
      "Drag-and-drop task organization",
      "Real-time team collaboration",
      "Custom labels and priority levels",
      "Dark mode support",
    ],
  },
  {
    key: "project3",
    title: "Chat App",
    description:
      "A real-time chat application supporting private messaging, group channels, and file sharing.",
    tags: ["Socket.io", "Express", "PostgreSQL"],
    features: [
      "Real-time private messaging",
      "Group chat channels",
      "File and image sharing",
      "Online status indicators",
    ],
  },
  {
    key: "project4",
    title: "Weather App",
    description:
      "A location-based weather application providing current conditions, forecasts, and interactive weather maps.",
    tags: ["JavaScript", "REST API", "Geolocation"],
    features: [
      "Current weather conditions",
      "5-day forecast",
      "Interactive weather maps",
      "Automatic location detection",
    ],
  },
]
