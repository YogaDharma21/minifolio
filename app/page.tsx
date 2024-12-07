import About from "@/components/About";
import Hero from "@/components/Hero";
import Work from "@/components/Work";

export default function Home() {
    return (
        <div className="py-20">
            <Hero/>
            <About/>
            <Work/>
        </div>
    );
}
