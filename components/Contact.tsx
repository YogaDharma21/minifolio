"use client";
import React from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from './ui/button'
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from './ui/textarea';
import { toast } from '@/hooks/use-toast';

const formSchema = z.object({
    email: z.string().min(2, {
        message: "email must be at least 2 characters.",
    }).email("Put a correct email address"),
    message: z.string().min(2, {
        message: "message must be at least 2 characters.",
    }).max(300, {
        message: "message must be less than 300 characters."
    }),
})

export default function Contact() {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            message: "",
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values)
        toast({
            title: "Success",
            description: "Message sent successfully"
        })
    }
    return (

        <section className='flex flex-col items-center pt-10 mx-6  lg:mx-0' id="contact">
            <h1 className="text-2xl font-bold pt-4">Get In Touch</h1>
            <div className="h-1 bg-orange-300 w-20"></div>
            <div className='flex flex-col gap-2 items-center pt-3 w-full'>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-2 w-full">
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className='font-bold text-base'>Email</FormLabel>
                                    <FormControl>
                                        <Input className='shadow-custom border-[3px] border-black rounded w-full h-[45px] pl-2' placeholder="youremail@email.com" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="message"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className='font-bold text-base'>Message</FormLabel>
                                    <FormControl>
                                        <Textarea className='shadow-custom border-[3px] border-black rounded w-full h-[200px] pl-2' placeholder="put your message for me here.." {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full h-[45px] bg-orange-300 border-[3px] border-black text-black font-bold shadow-custom hover:text-white rounded tracking-widest">Submit</Button>
                    </form>
                </Form>
            </div>
        </section>

    )
}
