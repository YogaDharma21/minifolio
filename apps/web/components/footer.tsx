import { GithubIcon, LinkedinIcon } from "@/components/social-icons";

export function Footer() {
  return (
    <footer className="mt-20 pb-10 md:mt-28">
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm">
        <a
          href="https://www.linkedin.com/in/ida-bagus-yoga-dharma-putra/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          <LinkedinIcon />
          linkedin.com/in/ida-bagus-yoga-dharma-putra
        </a>
        <a
          href="https://github.com/yogaDharma21/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          <GithubIcon />
          github.com/yogaDharma21
        </a>
      </div>
    </footer>
  );
}
