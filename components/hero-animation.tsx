"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

export function HeroAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId = 0

    const setCanvasDimensions = () => {
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = width
      canvas.height = height
    }

    setCanvasDimensions()
    window.addEventListener("resize", setCanvasDimensions)

    class Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string
      originalX: number
      originalY: number
      density: number

      constructor(x: number, y: number) {
        this.x = x
        this.y = y
        this.originalX = x
        this.originalY = y
        this.size = Math.random() * 2.5 + 1.2
        this.speedX = 0
        this.speedY = 0
        const palette = [
          `rgba(56, 189, 248, ${Math.random() * 0.55 + 0.35})`,
          `rgba(129, 140, 248, ${Math.random() * 0.5 + 0.3})`,
          `rgba(255, 255, 255, ${Math.random() * 0.45 + 0.25})`,
        ]
        this.color = palette[Math.floor(Math.random() * palette.length)]
        this.density = Math.random() * 28 + 2
      }

      update(mouseX: number | null, mouseY: number | null, time: number) {
        // Gentle orbital drift
        const targetX = this.originalX + Math.sin(time * 0.0012 + this.originalY * 0.02) * 8
        const targetY = this.originalY + Math.cos(time * 0.0012 + this.originalX * 0.02) * 8

        if (mouseX !== null && mouseY !== null) {
          const dx = mouseX - this.x
          const dy = mouseY - this.y
          const distance = Math.sqrt(dx * dx + dy * dy) || 1
          const maxDistance = 120

          if (distance < maxDistance) {
            const force = (maxDistance - distance) / maxDistance
            this.speedX -= (dx / distance) * force * this.density * 0.35
            this.speedY -= (dy / distance) * force * this.density * 0.35
          }
        }

        this.speedX += (targetX - this.x) * 0.045
        this.speedY += (targetY - this.y) * 0.045
        this.speedX *= 0.88
        this.speedY *= 0.88

        this.x += this.speedX
        this.y += this.speedY
      }

      draw() {
        if (!ctx) return
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const particlesArray: Particle[] = []
    const particleCount = 55

    for (let i = 0; i < particleCount; i++) {
      const x = Math.random() * canvas.width
      const y = Math.random() * canvas.height
      particlesArray.push(new Particle(x, y))
    }

    function connectParticles() {
      if (!ctx) return
      const maxDistance = 115
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a + 1; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x
          const dy = particlesArray[a].y - particlesArray[b].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < maxDistance) {
            const opacity = 1 - distance / maxDistance
            ctx.strokeStyle = `rgba(56, 189, 248, ${opacity * 0.32})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y)
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y)
            ctx.stroke()
          }
        }
      }
    }

    let mouseX: number | null = null
    let mouseY: number | null = null

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseX = e.clientX - rect.left
      mouseY = e.clientY - rect.top
    }

    const handleMouseLeave = () => {
      mouseX = null
      mouseY = null
    }

    canvas.addEventListener("mousemove", handleMouseMove)
    canvas.addEventListener("mouseleave", handleMouseLeave)

    function animate(time: number) {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update(mouseX, mouseY, time)
        particlesArray[i].draw()
      }

      connectParticles()
      animationFrameId = requestAnimationFrame(animate)
    }

    animationFrameId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", setCanvasDimensions)
      canvas.removeEventListener("mousemove", handleMouseMove)
      canvas.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <motion.div
      className="relative w-full h-full rounded-2xl border border-cyan-500/25 bg-background/30 backdrop-blur-md shadow-2xl shadow-cyan-500/10 overflow-hidden"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
      transition={{
        opacity: { duration: 0.7 },
        scale: { duration: 0.7 },
        y: { duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-indigo-500/15" />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-lg border border-white/10 bg-background/60 px-4 py-2.5 backdrop-blur-md">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          Interactive Neural Mesh
        </div>
        <span className="text-xs font-mono text-cyan-400">Next.js · AI · Full-Stack</span>
      </div>
    </motion.div>
  )
}
