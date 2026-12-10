import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Loader } from "@/components/loader"
import { TechBackground } from "@/components/tech-background"
import { PageTransition } from "@/components/page-transition"
import { CursorFollower } from "@/components/cursor-follower"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Lokesh Chopra | Software Developer",
  description:
    "Personal portfolio of Lokesh Chopra, a Software Developer specializing in building exceptional digital experiences",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lokeshchopra.com",
    title: "Lokesh Chopra | Software Developer",
    description:
      "Personal portfolio of Lokesh Chopra, a Software Developer specializing in building exceptional digital experiences",
    siteName: "Lokesh Chopra Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lokesh Chopra | Software Developer",
    description:
      "Personal portfolio of Lokesh Chopra, a Software Developer specializing in building exceptional digital experiences",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <TechBackground />
          <CursorFollower />
          <Loader />
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <PageTransition>{children}</PageTransition>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
