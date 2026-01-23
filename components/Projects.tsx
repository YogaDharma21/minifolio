import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";

export default function Projects() {
    const projects = [
        {
            id: "realtime-sudoku",
            title: "Realtime Sudoku",
            techStack: "Next.js, React, TypeScript, WebSocket",
            image: "https://placehold.co/400x250/111/333?text=Sudoku+App",
        },
        {
            id: "ecommerce-dashboard",
            title: "E-Commerce Dashboard",
            techStack: "React, Node.js, MongoDB, Tailwind CSS",
            image: "https://placehold.co/400x250/111/333?text=E-commerce",
        },
    ];
    return (
        <section id="projects" className="max-w-4xl mx-auto px-5 py-20">
            <h2 className="text-3xl font-bold mb-8 border-l-4 border-accent pl-4">
                Featured Projects
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((project) => (
                    <Link key={project.id} href={`/study-case/${project.id}`}>
                        <div className="bg-secondary border border-border rounded-xl overflow-hidden hover:border-accent hover:-translate-y-1 hover:shadow-lg transition-all cursor-pointer group">
                            <div className="relative overflow-hidden h-60 bg-muted">
                                <Image
                                    src={project.image || "/placeholder.svg"}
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
                                    {project.techStack}
                                </p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="mt-10 flex justify-center">
                <Link href="/project">
                    <Button className="bg-accent text-accent-foreground hover:bg-accent/80">
                        View More
                    </Button>
                </Link>
            </div>
        </section>
    );
}
