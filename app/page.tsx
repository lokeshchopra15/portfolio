"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { HeroAnimation } from "@/components/hero-animation"
import { FeaturedProjects } from "@/components/featured-projects"
import { FeaturedCodeSnippet } from "@/components/featured-code-snippet"
import { FeaturedTechnologies } from "@/components/featured-technologies"

const heroHighlights = ["React & Next.js", "Java · Spring Boot", "Python · Flask", "AI & LLMs"]

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 24, filter: "blur(4px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <main className="flex flex-col items-center justify-center w-full">
      {/* Hero Section */}
      <section className="relative w-full py-16 md:py-24 lg:py-32 xl:py-40 bg-transparent overflow-hidden">
        <div className="container relative z-10 px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:gap-12 xl:grid-cols-[1fr_560px] items-center">
            <motion.div
              className="flex flex-col justify-center space-y-6"
              variants={container}
              initial="hidden"
              animate="show"
            >
              <motion.div variants={item}>
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-400 backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  Full-Stack &amp; AI Software Developer
                </span>
              </motion.div>

              <motion.h1
                className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-7xl/none bg-gradient-to-r from-foreground via-foreground to-cyan-400 bg-clip-text text-transparent"
                variants={item}
              >
                Lokesh Chopra
              </motion.h1>

              <motion.p className="max-w-[600px] text-lg sm:text-xl text-muted-foreground leading-relaxed" variants={item}>
                Software Developer specializing in building high-performance full-stack applications, AI-powered tools, and exceptional digital experiences.
              </motion.p>

              <motion.div className="flex flex-wrap gap-2" variants={item}>
                {heroHighlights.map((skill, idx) => (
                  <motion.span
                    key={skill}
                    className="rounded-md border border-border/70 bg-background/50 px-2.5 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.45 + idx * 0.08 }}
                    whileHover={{ scale: 1.05, borderColor: "rgba(34,211,238,0.5)" }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>

              <motion.div className="flex flex-col gap-3 min-[400px]:flex-row pt-2" variants={item}>
                <Link href="/projects">
                  <Button size="lg" className="group shadow-lg shadow-primary/20">
                    View Projects
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="group border-border/70 bg-background/60 backdrop-blur-md hover:border-cyan-400/50"
                  >
                    Contact Me
                    <ArrowRight className="ml-2 h-4 w-4 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative h-[350px] lg:h-[440px] rounded-2xl"
              initial={{ opacity: 0, x: 30, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <HeroAnimation />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Me Section with Profile Picture */}
      <section className="w-full py-16 md:py-24 lg:py-32 bg-muted/35 backdrop-blur-sm border-y border-border/40">
        <div className="container px-4 md:px-6">
          <motion.div
            className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div>
              <motion.h2
                className="text-3xl font-bold tracking-tighter mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                About Me
              </motion.h2>
              <motion.p
                className="text-lg text-muted-foreground mb-6 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
              >
                Motivated Software Developer with <span className="text-foreground font-medium">3+ years of freelancing experience</span>, having built and delivered <span className="text-foreground font-medium">100+ web applications</span> across diverse domains.
                Skilled in Java, Python, JavaScript, TypeScript, and C++, with a strong foundation in full-stack development, RESTful API design, AI integrations, and database management using React, Next.js, Node.js, Express.js, Flask, Spring Boot, and MongoDB/PostgreSQL/MySQL.
              </motion.p>
              <motion.p
                className="text-lg text-muted-foreground leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Proficient in version control (Git/GitHub), containerization (Docker), and CI/CD pipelines, with a proven track record in competitive coding and shipping reliable, high-performance digital products for clients worldwide.
              </motion.p>
            </div>

            {/* Profile Picture Card */}
            <motion.div
              className="flex justify-center lg:justify-end"
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="relative w-[220px] h-[220px] md:w-[260px] md:h-[260px] rounded-full overflow-hidden drop-shadow-2xl border-4 border-cyan-500/30 bg-background/70"
                whileHover={{ scale: 1.04 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <img
                  src="https://res.cloudinary.com/dwuifkar4/image/upload/v1750062124/pp_xh8ywy.jpg"
                  alt="Lokesh Chopra Profile"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Additional Info Cards */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-12"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {[
              { title: "Location", main: "Panipat, Haryana" },
              { title: "Education", main: "B.Tech in Computer Science", sub: "CGC, Mohali" },
              { title: "Experience", main: "Freelancing", sub: "3+ Years" },
              { title: "Web Applications", main: "100+ Built", sub: "Full-Stack & AI" },
              { title: "DSA Problems", main: "500+ Solved" },
            ].map((card) => (
              <motion.div
                key={card.title}
                className="bg-background/70 backdrop-blur-md border border-border/60 p-6 rounded-xl shadow-sm hover:shadow-lg hover:border-cyan-500/40 transition-all duration-300"
                variants={item}
                whileHover={{ y: -5 }}
              >
                <h3 className="font-medium text-lg mb-2">{card.title}</h3>
                <p className="text-muted-foreground">{card.main}</p>
                {card.sub && <p className="text-sm text-muted-foreground">{card.sub}</p>}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="w-full py-16 md:py-24 lg:py-32 bg-transparent">
        <div className="container px-4 md:px-6">
          <motion.div
            className="flex flex-col items-center justify-center space-y-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Featured Projects</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Explore my latest full-stack and AI projects from GitHub
              </p>
            </div>
          </motion.div>
          <FeaturedProjects />
          <motion.div
            className="flex justify-center mt-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Link href="/projects">
              <Button variant="outline" className="group border-border/70 bg-background/60 backdrop-blur-sm">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Code Snippet */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/35 backdrop-blur-sm border-y border-border/40">
        <div className="container px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-col items-center justify-center space-y-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter">
                Code Snippets
              </h2>
              <p className="max-w-[90%] sm:max-w-[600px] md:max-w-[750px] lg:max-w-[900px] text-muted-foreground text-sm sm:text-base md:text-lg xl:text-xl">
                Explore some of my code solutions and implementations
              </p>
            </div>
          </motion.div>

          <motion.div
            className="w-full max-w-3xl mx-auto mt-6 sm:mt-8 md:mt-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <FeaturedCodeSnippet />
          </motion.div>

          <motion.div
            className="flex justify-center mt-6 sm:mt-8 md:mt-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Link href="/snippets">
              <Button variant="outline" className="group border-border/70 bg-background/60 backdrop-blur-sm">
                View More Snippets
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Technologies */}
      <section className="w-full py-16 md:py-24 lg:py-32 bg-transparent">
        <div className="container px-4 md:px-6">
          <motion.div
            className="flex flex-col items-center justify-center space-y-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Technologies</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Here are some of the technologies I work with
              </p>
            </div>
          </motion.div>
          <FeaturedTechnologies />
          <motion.div
            className="flex justify-center mt-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Link href="/technologies">
              <Button variant="outline" className="group border-border/70 bg-background/60 backdrop-blur-sm">
                View All Technologies
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 md:py-24 lg:py-32 bg-muted/35 backdrop-blur-sm border-t border-border/40">
        <div className="container px-4 md:px-6">
          <motion.div
            className="flex flex-col items-center justify-center space-y-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Let&apos;s Work Together</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                I&apos;m currently looking for new opportunities. Let&apos;s connect!
              </p>
            </div>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 mt-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Link href="/contact">
                <Button size="lg" className="group shadow-lg shadow-primary/20">
                  Contact Me
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
