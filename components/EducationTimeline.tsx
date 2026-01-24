import { Building2, Calendar } from "lucide-react";

const experiences = [
    {
        title: "Information Technology",
        company: "Institut Teknologi dan Bisnis STIKOM Bali",
        period: "August 2024 - Present",
    },
    {
        title: "Vocational High School",
        company: "SMK TI Bali Global Denpasar",
        period: "July 2021 - June 2024",
    },
];

export default function EducationTimeline() {
    return (
        <div className="max-w-(--breakpoint-sm) px-6 pt-6">
            <div className="relative ml-3">
                <div className="absolute top-4 bottom-0 left-0 border-l-2" />

                {experiences.map(({ company, period, title }, index) => (
                    <div className="relative pb-12 pl-8 last:pb-0" key={index}>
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
                                <h3 className="font-semibold text-xl tracking-[-0.01em]">
                                    {title}
                                </h3>
                                <div className="mt-2 flex items-center gap-2 text-sm">
                                    <Calendar className="h-4 w-4" />
                                    <span>{period}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
