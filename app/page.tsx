'use client'
import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Major from "@/components/Major";
import Work from "@/components/Work";
import Lenis from "lenis";
import { useEffect } from "react";

export default function Home() {
    useEffect(()=>{
const lenis = new Lenis();

function raf(time:any) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);
    },[])
    return (
        <div className="py-20">
            <Hero/>
            <About/>
            <Work/>
            <Experience/>
            <Major/>
            <Contact/>
        </div>
    );
}
