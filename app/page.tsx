import { Button } from "@/components/ui/button";
import { social } from "@/constant/data";
import Image from "next/image";

export default function Home() {
    return (
        <div className="flex flex-col items-center pt-20">
            <div className="w-20 h-20 border-[3px] border-black rounded-full"></div>
            <h1 className="text-2xl font-bold pt-4">Yoga Dharma</h1>
            <p className="text-xl">Fullstack Software Engineer</p>
            <div className="flex gap-4 pt-3">
                {social.map((item) => (
                    <a key={item.id} href={item.link} className=" bg-orange-300 border-[3px] border-black shadow-custom rounded">
                    <h1>{item.name}</h1>
                    </a>
                ))}
            </div>
            <div className="flex items-center flex-col gap-2 pt-3 w-full">
                <Button className="w-full h-[45px] bg-orange-300 border-[3px] border-black text-black font-bold shadow-custom hover:text-white rounded">Download My CV</Button>
                <div className="h-1 bg-black w-20"></div>
                <Button className="w-full h-[45px] bg-white border-[3px] border-black text-black font-bold shadow-custom hover:text-white rounded">Email Me</Button>
            </div>
        </div>
    );
}
