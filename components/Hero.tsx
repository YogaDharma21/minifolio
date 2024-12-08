import React from 'react'
import { Button } from "@/components/ui/button";
import { social } from "@/constant/data";
import Image from "next/image";
import Link from 'next/link';
export default function Hero() {
  return (
    <section className="flex flex-col items-center mx-6 lg:mx-0">
            <div className="w-20 h-20 border-[3px] border-black rounded-full">
                <Image src="/profile.svg" alt="Profile" width={200} height={200} className="w-full h-full object-cover rounded-full"/>
            </div>
            <h1 className="text-2xl font-bold pt-4">Yoga Dharma</h1>
            <p className="text-xl">Fullstack Software Engineer</p>
            <div className="flex gap-4 pt-3">
                {social.map((item) => (
                    <a key={item.name} href={item.link} target="_blank">
                        <Button className=" bg-orange-300 border-[3px] border-black shadow-custom rounded p-3 group">
                            <Image src={item.icon} alt={item.name} width={20} height={20} className="fill-white group-hover:invert" />
                        </Button>
                    </a>

                ))}
            </div>
            <div className="flex items-center flex-col gap-2 pt-3 w-full">
                <Button className="w-full h-[45px] bg-orange-300 border-[3px] border-black text-black font-bold shadow-custom hover:text-white rounded">Download My CV</Button>
                <div className="h-1 bg-black w-20"></div>
                <Button className="w-full h-[45px] bg-white border-[3px] border-black text-black font-bold shadow-custom hover:text-white rounded" asChild>
                    <Link href="#contact">
                    Email Me
                    </Link>
                    </Button>
            </div>
        </section>
  )
}
