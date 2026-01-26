"use client";

import Link from "next/link";

export default function Footer() {
    return (
        <footer className="fixed bottom-0 right-0 left-0 bg-background/80 border-t border-border">
            <div className="max-w-4xl mx-auto px-5">
                <div className="flex justify-end gap-6 py-5">
                    <Link
                        href="https://github.com/YogaDharma21"
                        className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                        GitHub
                    </Link>
                    <Link
                        href="https://www.linkedin.com/in/ida-bagus-yoga-dharma-putra"
                        className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                        LinkedIn
                    </Link>
                </div>
            </div>
        </footer>
    );
}
