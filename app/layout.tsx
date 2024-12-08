import type { Metadata } from "next";
import { Space_Grotesk } from 'next/font/google'
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: "Yoga Dharma",
  description: "ida bagus yoga dharma putra portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.className} antialiased max-w-[430px] mx-auto lg:max-w-[480px] bg-lime-50`}
      >
        {children}
        <Toaster/>
      </body>
    </html>
  );
}
