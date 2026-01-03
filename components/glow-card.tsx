"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface GlowCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function GlowCard({ children, className, hover = true }: GlowCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.01 } : undefined}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "relative rounded-xl border border-border bg-card p-6 transition-shadow duration-300",
        hover && "hover:border-primary/50 hover:shadow-[0_0_30px_-5px_rgba(130,210,235,0.3)]",
        className,
      )}
    >
      {children}
    </motion.div>
  )
}
