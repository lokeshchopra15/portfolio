"use client"

import { motion } from "framer-motion"

export function TechBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* GPU-accelerated high-resolution technology background */}
      <motion.div
        className="absolute -inset-4 bg-cover bg-center bg-no-repeat will-change-transform"
        style={{ backgroundImage: "url('/images/hero-tech-bg.jpg')" }}
        animate={{
          scale: [1, 1.04, 1],
        }}
        transition={{
          duration: 28,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      {/* Theme-aware readability overlays */}
      <div className="absolute inset-0 bg-background/85 dark:bg-background/60 transition-colors duration-300" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/40 to-transparent" />

      {/* Subtle cyber grid */}
      <div
        className="absolute inset-0 opacity-[0.07] dark:opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(56, 189, 248, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.35) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Lightweight static radial ambient glows (zero per-frame blur repaint) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 15% 15%, rgba(6, 182, 212, 0.14), transparent 42%), radial-gradient(circle at 85% 40%, rgba(99, 102, 241, 0.14), transparent 45%)",
        }}
      />
    </div>
  )
}
