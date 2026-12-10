"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import type { Project } from "@/lib/types"

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const item = {
    hidden: { opacity: 0, y: 28, scale: 0.97 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <motion.div
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border/60 bg-card/80 backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 project-card"
      variants={item}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <div className="relative aspect-video overflow-hidden project-card-image bg-muted">
        <Image
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />
      </div>
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-semibold text-xl mb-2 transition-colors group-hover:text-primary">{project.title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {project.techStack.map((tech, techIndex) => (
              <Badge
                key={techIndex}
                variant="outline"
                className="border-border/70 bg-background/50 transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.demoUrl && (
            <Link href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="default" size="sm" className="gap-1.5 group/btn">
                <ExternalLink className="h-4 w-4" />
                Live Demo
                <span className="inline-block transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
                  ↗
                </span>
              </Button>
            </Link>
          )}
          <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <Button variant={project.demoUrl ? "outline" : "default"} size="sm" className="gap-1.5">
              <Github className="h-4 w-4" />
              {project.demoUrl ? "Code" : "View on GitHub"}
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
