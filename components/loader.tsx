"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function Loader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 280)

    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background pointer-events-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <div className="relative w-32 h-32">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-3xl font-bold tracking-tighter">LC</div>
            </div>
            <motion.svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, ease: "linear", repeat: Number.POSITIVE_INFINITY }}
            >
              <circle
                className="text-muted-foreground/20"
                cx="50"
                cy="50"
                r="45"
                strokeWidth="2"
                stroke="currentColor"
                fill="none"
              />
              <path
                className="text-primary"
                d="M50 5 A45 45 0 0 1 95 50"
                stroke="currentColor"
                strokeWidth="2.5"
                fill="none"
              />
            </motion.svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
