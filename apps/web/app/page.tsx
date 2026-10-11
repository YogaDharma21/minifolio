import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { ProjectGrid } from "@/components/project-grid";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-[1000px] px-6 pb-10 pt-4">
      <Navbar />
      <Hero />
      <ProjectGrid />
      <Footer />
    </main>
  );
}
