export const experiences = [
    {
        title: "Fullstack Web Developer",
        program: "Community Service",
        company: "Institut Teknologi dan Bisnis STIKOM Bali",
        period: "December 2025 - Present",
        description:
            "Contributed to an educational digitalization initiative by developing a web-based school management system using Laravel. This project streamlined administrative processes by transitioning manual student and teacher records into an integrated digital solution, significantly improving overall efficiency",
        technologies: ["Laravel", "MySQL", "Tabler"],
    },
    {
        title: "Fullstack Web Developer",
        program: "Internship Program",
        company: "Balitop Digima Solutions",
        period: "July 2022 - November 2022",
        description:
            "Participated in a professional internship program via SMK TI Bali Global Denpasar. During this period i specialized in building responsive websites using WordPress and Elementor. I also expanded my front-end development skills by learning React.js and utilized Canva and Figma to design engaging promotional materials.",
        technologies: ["WordPress", "Elementor", "Canva", "React.js", "Figma"],
    },
];

export const educations = [
    {
        title: "Information Technology",
        company: "Institut Teknologi dan Bisnis STIKOM Bali",
        period: "August 2024 - Present",
    },
    {
        title: "Vocational High School",
        company: "SMK TI Bali Global Denpasar",
        period: "July 2021 - June 2024",
    },
];

export const projects = [
    {
        id: "realtime-sudoku",
        title: "Realtime Sudoku",
        description:
            "A modern, interactive Sudoku game with real-time multiplayer capabilities.",
        image: "https://placehold.co/400x250/111/333?text=Sudoku+App",
        featured: true,
        challenge:
            "Creating a Sudoku game that feels responsive and engaging with real-time multiplayer features while maintaining performance.",
        solution:
            "Built with Next.js and Supabase for real-time updates. Implemented optimistic UI updates for instant feedback and WebSocket integration for live player interactions.",
        results: [
            "Reduced board load time to under 500ms",
            "Supported 100+ concurrent players per game",
            "Achieved 95+ Lighthouse performance score",
        ],
        technologies: [
            "Next.js",
            "React",
            "Supabase",
            "TypeScript",
            "Tailwind CSS",
        ],
        gallery: [
            "https://placehold.co/800x400/222/444?text=Sudoku+Gameplay",
            "https://placehold.co/800x400/222/444?text=Multiplayer+Lobby",
            "https://placehold.co/800x400/222/444?text=Winner+Screen",
        ],
    },
    {
        id: "ecommerce-dashboard",
        title: "E-Commerce Dashboard",
        description:
            "Complete management system for online store administration and analytics.",
        image: "https://placehold.co/400x250/111/333?text=E-commerce",
        featured: true,
        challenge:
            "Building a comprehensive dashboard that handles large datasets, complex filtering, and real-time inventory updates without compromising performance.",
        solution:
            "Implemented React virtualization for efficient list rendering, server-side pagination, and caching strategies. Used Chart.js for real-time analytics visualization.",
        results: [
            "Improved data load time by 60%",
            "Reduced bundle size by 40%",
            "Enabled real-time inventory tracking",
        ],
        technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "Chart.js"],
        gallery: [
            "https://placehold.co/800x400/222/444?text=Dashboard+Overview",
            "https://placehold.co/800x400/222/444?text=Sales+Analytics",
            "https://placehold.co/800x400/222/444?text=Product+Management",
        ],
    },
    {
        id: "project-3",
        title: "Project Three",
        description: "Next.js, Framer Motion, TailwindCSS",
        image: "https://placehold.co/400x250/111/333?text=Project+3",
        featured: false,
        challenge:
            "Designing a fluid and interactive user interface that stands out.",
        solution:
            "Leveraged Framer Motion for complex animations and page transitions.",
        results: [
            "Increased user engagement by 25%",
            "Won design of the day award",
        ],
        technologies: ["Next.js", "Framer Motion", "TailwindCSS"],
        gallery: [],
    },
    {
        id: "project-4",
        title: "Project Four",
        description: "React Native, Expo, Firebase",
        image: "https://placehold.co/400x250/111/333?text=Project+4",
        featured: false,
        challenge:
            "Developing a cross-platform mobile application with offline capabilities.",
        solution:
            "Used React Native with Expo and Firebase for backend services and offline data persistence.",
        results: [
            "4.8 star rating on App Store",
            "10k+ downloads in first month",
        ],
        technologies: ["React Native", "Expo", "Firebase"],
        gallery: [],
    },
    {
        id: "project-5",
        title: "Project Five",
        description: "Vue.js, Nuxt, Supabase",
        image: "https://placehold.co/400x250/111/333?text=Project+5",
        featured: false,
        challenge: "Migrating a legacy application to a modern tech stack.",
        solution:
            "Rebuilt the application using Vue.js and Nuxt for better performance and SEO.",
        results: [
            "SEO ranking improved by 50%",
            "Page load speed increased by 3x",
        ],
        technologies: ["Vue.js", "Nuxt", "Supabase"],
        gallery: [],
    },
    {
        id: "project-6",
        title: "Project Six",
        description: "Svelte, SvelteKit, Vercel",
        image: "https://placehold.co/400x250/111/333?text=Project+6",
        featured: false,
        challenge:
            "Building a lightweight and fast application with minimal overhead.",
        solution:
            "Chose SvelteKit for its compiler-based approach to minimize runtime JavaScript.",
        results: ["Perfect 100 Lighthouse score", "Zero runtime overhead"],
        technologies: ["Svelte", "SvelteKit", "Vercel"],
        gallery: [],
    },
];
