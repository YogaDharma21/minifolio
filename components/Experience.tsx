import { experienceData } from '@/constant/data'
import React from 'react'

export default function Experience() {
    return (
        <section className='flex flex-col items-center pt-10 mx-6 lg:mx-0'>
            <h1 className="text-2xl font-bold pt-4">Experience</h1>
            <div className="h-1 bg-orange-300 w-20"></div>

            <div className='flex flex-col gap-4 items-center pt-3 w-full'>
                {experienceData.map((item) => (
                    <div className='flex gap-4 w-full' key={item.name}>
                        <div className='rounded border-[3px] border-black w-16'></div>
                        <div>
                            <h1>{item.name}</h1>
                            <p>{item.time}</p>
                            <p className='text-black/50'>{item.role}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
