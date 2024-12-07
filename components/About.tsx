import React from 'react'

export default function About() {
  return (
    <section className='flex flex-col items-center pt-10 mx-6'>
        <h1 className="text-2xl font-bold pt-4">About Me</h1>
        <div className="h-1 bg-orange-300 w-20"></div>
        <div className='pt-2 flex flex-col gap-3'>
            <p className='text-sm'>My name is Ida Bagus Yoga Dharma Putra and I work as a software engineer from Bali, Indonesia.</p>
            <p className='text-sm'>I have a 5-year experience in developing and optimizing web and mobile applications using Laravel, Next.js, Expo, and other advanced technologies. My area of interest is to provide dependably efficient solutions that might even go above and beyond what the customer requested.</p>
            <p className='text-sm'>I appreciate working in teams and am always willing to learn new things in order to be able to add value to all the projects I participate in. In pursuit of providing service of the highest standards, I assume that quality and flexibility are essential for the satisfaction of the customers.</p>
        </div>
    </section>
  )
}
