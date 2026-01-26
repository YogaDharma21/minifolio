import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/data";

export default function ProjectsPage() {
    return (
        <>
            <Navbar />
            <main className="max-w-4xl mx-auto px-5 py-10 pb-20">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold border-l-4 border-accent pl-4">
                        All Projects
                    </h1>
                    <p className="text-muted-foreground mt-2 pl-5">
                        Explore all my work and projects.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.map((project) => (
                        <Link
                            key={project.id}
                            href={`/study-case/${project.id}`}
                        >
                            <div className="bg-secondary border border-border rounded-xl overflow-hidden hover:border-accent hover:-translate-y-1 hover:shadow-lg transition-all cursor-pointer group">
                                <div className="relative overflow-hidden h-60 bg-muted">
                                    <Image
                                        src={
                                            project.image || "/placeholder.svg"
                                        }
                                        alt={project.title}
                                        width={400}
                                        height={250}
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                                    />
                                </div>
                                <div className="p-5">
                                    <h3 className="text-xl font-bold mb-2">
                                        {project.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm">
                                        {project.description}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
            <Footer />
        </>
    );
}
