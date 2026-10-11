import { Geist, Geist_Mono, Inter } from "next/font/google"

import "@workspace/ui/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { SmoothScroll } from "@/components/smooth-scroll"
import { PlayfulPress } from "@/components/playful-press"
import { ScrollReveals } from "@/components/scroll-reveals"
import { cn } from "@workspace/ui/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata = {
  title: "Yoga Dharma Portfolio",
  description: "Yoga Dharma, Software Engineer from Bali, Indonesia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("dark antialiased", fontMono.variable, "font-sans", inter.variable)}
    >
      <body suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js')`,
          }}
        />
        <ThemeProvider defaultTheme="dark" enableSystem={false} forcedTheme="dark">
          <SmoothScroll>
            {children}
          </SmoothScroll>
          <PlayfulPress />
          <ScrollReveals />
        </ThemeProvider>
      </body>
    </html>
  )
}
