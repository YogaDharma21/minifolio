import React from "react";

export default function Skills() {
    const skills = [
        "JavaScript",
        "React.js",
        "TypeScript",
        "Next.js",
        "Tailwind",
        "Node.js",
        "Supabase",
        "Figma",
    ];
    return (
        <section className="max-w-4xl mx-auto px-5 pb-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {skills.map((skill) => (
                    <div
                        key={skill}
                        className="bg-secondary border border-border rounded-lg p-4 flex items-center gap-3 hover:border-accent hover:bg-secondary/50 transition-all cursor-pointer group dark:hover:text-accent"
                    >
                        <div className="w-2 h-2 rounded-full bg-accent group-hover:scale-125 transition-transform" />
                        <span className="text-sm font-medium">{skill}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
