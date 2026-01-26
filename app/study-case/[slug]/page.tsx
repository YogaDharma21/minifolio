import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projects } from "@/lib/data";
import { ArrowLeft } from "lucide-react";

interface Props {
    params: Promise<{ slug: string }>;
}

export default async function StudyCasePage({ params }: Props) {
    const { slug } = await params;
    const caseStudy = projects.find((p) => p.id === slug);

    if (!caseStudy) {
        return (
            <>
                <Navbar />
                <main className="max-w-4xl mx-auto px-5 py-20 text-center">
                    <h1 className="text-4xl font-bold mb-4 text-foreground">
                        Case Study Not Found
                    </h1>
                    <p className="text-muted-foreground mb-8">
                        The case study you&apos;re looking for doesn&apos;t
                        exist.
                    </p>
                    <Link href="/">
                        <Button className="bg-accent text-accent-foreground hover:bg-accent/80">
                            Back to Home
                        </Button>
                    </Link>
                </main>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <main className="max-w-4xl mx-auto px-5 py-20">
                <div className="mb-12">
                    <Link href="/">
                        <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium mb-6 group">
                            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                            Back to Portfolio
                        </button>
                    </Link>
                    <h1 className="text-5xl md:text-6xl font-black mb-4 text-foreground">
                        {caseStudy.title}
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        {caseStudy.description}
                    </p>
                </div>

                <div className="mb-16 rounded-2xl overflow-hidden border border-border">
                    <Image
                        src={caseStudy.image || "/placeholder.svg"}
                        alt={caseStudy.title}
                        width={800}
                        height={400}
                        className="w-full h-96 object-cover"
                    />
                </div>

                <section className="mb-16">
                    <h2 className="text-3xl font-bold mb-4 border-l-4 border-accent pl-4 text-foreground">
                        The Challenge
                    </h2>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                        {caseStudy.challenge}
                    </p>
                </section>

                <section className="mb-16">
                    <h2 className="text-3xl font-bold mb-4 border-l-4 border-accent pl-4 text-foreground">
                        The Solution
                    </h2>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                        {caseStudy.solution}
                    </p>
                </section>

                <section className="mb-16">
                    <h2 className="text-3xl font-bold mb-6 border-l-4 border-accent pl-4 text-foreground">
                        Results & Impact
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {caseStudy.results?.map((result, idx) => (
                            <div
                                key={idx}
                                className="bg-secondary border border-border rounded-lg p-6 hover:border-accent transition-colors"
                            >
                                <p className="text-foreground font-semibold">
                                    {result}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mb-16">
                    <h2 className="text-3xl font-bold mb-6 border-l-4 border-accent pl-4 text-foreground">
                        Technologies Used
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        {caseStudy.technologies?.map((tech) => (
                            <div
                                key={tech}
                                className="bg-secondary border border-border rounded-lg px-4 py-2 flex items-center gap-2"
                            >
                                <div className="w-2 h-2 rounded-full bg-accent" />
                                <span className="text-sm font-medium text-foreground">
                                    {tech}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                {caseStudy.gallery && caseStudy.gallery.length > 0 && (
                    <section className="mb-6">
                        <h2 className="text-3xl font-bold mb-6 border-l-4 border-accent pl-4 text-foreground">
                            Gallery
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {caseStudy.gallery.map((image, idx) => (
                                <div
                                    key={idx}
                                    className="rounded-xl overflow-hidden border border-border hover:shadow-lg transition-all"
                                >
                                    <Image
                                        src={image}
                                        alt={`${caseStudy.title} gallery image ${idx + 1}`}
                                        width={800}
                                        height={600}
                                        className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <section className="border-t text-center border-border py-3 flex flex-col gap-2">
                    <p className="text-muted-foreground">
                        Interested in working together?
                    </p>
                    <Link href="/contact">
                        <Button
                            size="lg"
                            className="bg-accent text-accent-foreground hover:bg-accent/80"
                        >
                            Get in Touch
                        </Button>
                    </Link>
                </section>
            </main>
            <Footer />
        </>
    );
}
