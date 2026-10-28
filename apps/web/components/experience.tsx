const entries = [
  {
    role: "Fullstack Web Developer",
    place: "ITB Stikom Bali",
    href: "https://siap.stikom-bali.ac.id/",
    period: "Dec 2025 - Present",
    type: "Community service program",
    summary:
      "Contributed to a community service program focused on digitalizing the education system. Responsible for designing and developing a school management system to improve administrative efficiency.",
    points: [
      "Designed and developed a web-based school management system using Laravel to digitize student and teacher records.",
      "Streamlined school administrative processes by transitioning from manual to integrated digital system.",
    ],
  },
  {
    role: "Software Engineer Intern",
    place: "Balitop Digima Solutions",
    href: "https://baliprivatecomputer.com/",
    period: "Jul 2022 - Nov 2022",
    type: "Internship",
    summary:
      "Participated in a professional internship program via SMK TI Bali Global Denpasar. During this period I specialized in building responsive websites using WordPress and Elementor. I also expanded my front-end development skills by learning React.js and used Canva and Figma to design engaging promotional materials.",
    points: [],
  },
];

export function Experience() {
  return (
    <section data-reveal id="experience" className="mt-16 scroll-mt-24 md:mt-24">
      <h2 className="text-xs uppercase tracking-widest text-muted-foreground">
        Experience
      </h2>
      <ul className="mt-4 space-y-3">
        {entries.map((entry) => (
          <li
            key={`${entry.role}-${entry.place}`}
            className="rounded-2xl border border-border bg-card px-5 py-4 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm">
                <span className="font-medium text-foreground">
                  {entry.role}
                </span>
                <span aria-hidden="true" className="mx-2 text-muted-foreground">
                  ·
                </span>
                <a
                  href={entry.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-foreground"
                >
                  {entry.place}
                </a>
              </p>
              <p className="text-sm text-muted-foreground">{entry.period}</p>
            </div>
            <p className="mt-2 inline-block rounded-md bg-surface-inset px-2 py-0.5 text-xs text-muted-foreground">
              {entry.type}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {entry.summary}
            </p>
            {entry.points.length > 0 && (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground">
                {entry.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
