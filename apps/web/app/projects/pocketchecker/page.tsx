import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "PocketChecker - Yoga Dharma Portfolio",
};

const stack = ["NestJS", "Next.js"];

export default function PocketCheckerPage() {
  return (
    <main className="mx-auto w-full max-w-[1000px] px-6 pb-10 pt-4">
      <Navbar />
      <section className="pt-10 md:pt-14">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft size={15} />
          Back
        </Link>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">
          PocketChecker
        </h1>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-xs text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-6 aspect-[16/9] w-full rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black" />
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">
          Details for PocketChecker will go here.
        </p>
      </section>
      <Footer />
    </main>
  );
}
