import React from 'react'
import { Button } from './ui/button'
import { workData } from '@/constant/data'
import Link from 'next/link'
import Image from 'next/image'

export default function Work() {
  return (
    <section className='flex flex-col items-center pt-10 mx-6  lg:mx-0'>
            <h1 className="text-2xl font-bold pt-4">Work</h1>
            <div className="h-1 bg-orange-300 w-20"></div>
            <div className='flex flex-col gap-4 items-center pt-3 w-full'>
                {workData.map((item,index) => (
                <Button key={item.slug} className={`border-[3px] flex flex-col border-black w-full h-full rounded px-5 py-5 shadow-custom group ${
                    index % 2 === 0 ? 'bg-white' : 'bg-orange-300'
                  }`} asChild>
                    <Link href={item.link}>
                <div className='flex justify-between items-center w-full'>
                        <h1 className='font-bold text-black group-hover:text-white'>{item.name}</h1>
                        <h1 className='font-bold text-black group-hover:text-white'>
                            {item.tech.map((tech) => (tech.name)).join(', ')}
                        </h1>
                    </div>
                    <div className='w-full h-48 lg:h-56 border-[3px] border-black rounded'>
                        <Image src={item.imageCover} alt={item.name} width={500} height={500} className="w-full h-full object-cover"/>
                    </div>
                    </Link>
                </Button>
                ))}
            </div>
    </section>
  )
}
