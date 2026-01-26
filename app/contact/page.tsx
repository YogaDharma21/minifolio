import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import React from "react";

export default function page() {
    return (
        <>
            <Navbar />
            <main className="pb-10">
                <Contact />
            </main>
            <Footer />
        </>
    );
}
