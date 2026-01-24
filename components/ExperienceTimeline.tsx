import { Building2, Calendar, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const experiences = [
    {
        title: "Fullstack Web Developer",
        program: "Community Service Program",
        company: "Institut Teknologi dan Bisnis STIKOM Bali",
        period: "December 2025 - Present",
        description:
            "Contributed to an educational digitalization initiative by developing a web-based school management system using Laravel. This project streamlined administrative processes by transitioning manual student and teacher records into an integrated digital solution, significantly improving overall efficiency",
        technologies: ["Laravel", "MySQL", "Tabler"],
    },
    {
        title: "Fullstack Web Developer",
        program: "Internship Program",
        company: "Balitop Digima Solutions",
        period: "July 2022 - November 2022",
        description:
            "Participated in a professional internship program via SMK TI Bali Global Denpasar. During this period i specialized in building responsive websites using WordPress and Elementor. I also expanded my front-end development skills by learning React.js and utilized Canva and Figma to design engaging promotional materials.",
        technologies: ["WordPress", "Elementor", "Canva", "React.js", "Figma"],
    },
];

export default function ExperienceTimeline() {
    return (
        <div className="max-w-(--breakpoint-sm) px-6 pt-6">
            <div className="relative ml-3">
                <div className="absolute top-4 bottom-0 left-0 border-l-2" />

                {experiences.map(
                    (
                        {
                            company,
                            description,
                            period,
                            program,
                            technologies,
                            title,
                        },
                        index,
                    ) => (
                        <div
                            className="relative pb-12 pl-8 last:pb-0"
                            key={index}
                        >
                            <div className="absolute top-3 left-px h-3 w-3 -translate-x-1/2 rounded-full border-2 border-primary bg-background" />
                            <div className="space-y-3">
                                <div className="flex items-center gap-2.5">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent">
                                        <Building2 className="h-5 w-5 text-black" />
                                    </div>
                                    <span className="font-medium text-base">
                                        {company}
                                    </span>
                                </div>
                                <div>
                                    <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border-2 border-primary/30 bg-primary/15 px-3 py-1 text-primary-foreground dark:text-primary dark:border-primary/30 dark:bg-primary/20">
                                        <GraduationCap className="h-4 w-4" />
                                        <span className="font-medium text-sm">
                                            {program}
                                        </span>
                                    </div>
                                    <h3 className="font-semibold text-xl tracking-[-0.01em]">
                                        {title}
                                    </h3>
                                    <div className="mt-2 flex items-center gap-2 text-sm">
                                        <Calendar className="h-4 w-4" />
                                        <span>{period}</span>
                                    </div>
                                </div>
                                <p className="text-pretty text-muted-foreground text-sm sm:text-base">
                                    {description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {technologies.map((tech) => (
                                        <Badge
                                            className="rounded-full"
                                            key={tech}
                                            variant="secondary"
                                        >
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ),
                )}
            </div>
        </div>
    );
}
