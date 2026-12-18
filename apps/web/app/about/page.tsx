import { Navbar } from "@/components/navbar";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "About - Yoga Dharma MiniFolio",
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-[1000px] px-6 pb-10 pt-4">
      <Navbar />
      <section className="pt-10 md:pt-14">
        <h1 className="text-2xl font-semibold tracking-tight">About Me</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          I&apos;m Yoga Dharma, a software engineer based in Bali, Indonesia.
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          I enjoy turning ideas into working software.
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          I like reading manga when I&apos;m bored.
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          That&apos;s about it.
        </p>
      </section>
      <Education />
      <Experience />
      <Footer />
    </main>
  );
}
