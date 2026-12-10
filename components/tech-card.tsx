"use client"

import type React from "react"
import { motion } from "framer-motion"

interface TechProps {
  tech: {
    name: string
    category: string
    experience?: string
    proficiency?: number
    icon?: React.ReactNode
  }
  index?: number
}

export function TechCard({ tech, index = 0 }: TechProps) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-xl border border-border/60 bg-card/80 backdrop-blur-md p-6 flex flex-col items-center justify-center text-center shadow-sm transition-colors hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/10 w-full min-h-[180px]"
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4) }}
      whileHover={{ y: -6, scale: 1.03 }}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-indigo-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {tech.icon ? (
        <div className="text-4xl mb-3 text-cyan-400">{tech.icon}</div>
      ) : (
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-lg font-bold text-cyan-400 transition-transform duration-300 group-hover:scale-110">
          {tech.name.slice(0, 2).toUpperCase()}
        </div>
      )}
      <h3 className="text-lg font-semibold tracking-tight">{tech.name}</h3>
      <p className="text-xs text-muted-foreground mt-1">{tech.category}</p>
      {tech.experience && (
        <p className="text-xs text-cyan-400/90 mt-2 font-medium">{tech.experience}</p>
      )}
      {typeof tech.proficiency === "number" && (
        <div className="w-full mt-3">
          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500"
              initial={{ width: 0 }}
              whileInView={{ width: `${tech.proficiency}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
            />
          </div>
        </div>
      )}
    </motion.div>
  )
}
