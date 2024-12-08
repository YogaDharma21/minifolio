import About from "@/components/About";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Major from "@/components/Major";
import Work from "@/components/Work";

export default function Home() {
    return (
        <div className="py-20">
            <Hero/>
            <About/>
            <Work/>
            <Experience/>
            <Major/>
        </div>
    );
}
