"use client";
import Link from "next/link";
import React from "react";
import ThemeSwitcher from "./theme-switcher";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
            <div className="max-w-4xl mx-auto px-5">
                <nav className="flex justify-between items-center py-5">
                    <div className="flex gap-8">
                        <Link
                            href="/"
                            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                            Home
                        </Link>
                        <Link
                            href="/project"
                            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                            Projects
                        </Link>
                        <Link
                            href="/contact"
                            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                            Contact
                        </Link>
                    </div>
                    <div>
                        <ThemeSwitcher />
                    </div>
                </nav>
            </div>
        </header>
    );
}
