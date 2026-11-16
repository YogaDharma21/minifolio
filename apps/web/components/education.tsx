const schools = [
  {
    name: "Institut Teknologi dan Bisnis STIKOM Bali",
    detail: null as string | null,
    period: "Aug 2024 - Present",
  },
  {
    name: "SMK TI Bali Global Denpasar",
    detail: "High school",
    period: "Jul 2021 - Jun 2024",
  },
];

export function Education() {
  return (
    <section data-reveal className="mt-16 md:mt-24">
      <h2 className="text-xs uppercase tracking-widest text-muted-foreground">
        Education
      </h2>
      <ul className="mt-4 space-y-3">
        {schools.map((school) => (
          <li
            key={school.name}
            className="flex flex-wrap items-baseline justify-between gap-2 rounded-2xl border border-border bg-card px-5 py-4 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)]"
          >
            <p className="text-sm">
              <span className="font-medium text-foreground">{school.name}</span>
              {school.detail && (
                <>
                  <span
                    aria-hidden="true"
                    className="mx-2 text-muted-foreground"
                  >
                    ·
                  </span>
                  <span className="text-muted-foreground">{school.detail}</span>
                </>
              )}
            </p>
            <p className="text-sm text-muted-foreground">{school.period}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
