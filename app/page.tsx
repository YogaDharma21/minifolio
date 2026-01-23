import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Profile from "@/components/Profile";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Page() {
    return (
        <>
            <Navbar />
            <main>
                <Profile />
                <Skills />
                <Experience />
                <Projects />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
