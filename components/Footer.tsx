"use client";

export default function Footer() {
    return (
        <footer className="bg-background/80 border-t border-border">
            <div className="max-w-4xl mx-auto px-5">
                <div className="flex justify-end gap-6 py-5">
                    <a
                        href="https://twitter.com"
                        className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                        Twitter
                    </a>
                    <a
                        href="https://linkedin.com"
                        className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                        LinkedIn
                    </a>
                    <a
                        href="https://github.com"
                        className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                        GitHub
                    </a>
                </div>
            </div>
        </footer>
    );
}
