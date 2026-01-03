"use client"

import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface SkillBadgeProps {
  children: string
  className?: string
}

export function SkillBadge({ children, className }: SkillBadgeProps) {
  return (
    <motion.span
      whileHover={{ y: -4, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
      className={cn(
        "inline-flex items-center rounded-lg border border-border bg-secondary/50 px-4 py-2 text-sm font-medium text-secondary-foreground transition-colors duration-300 cursor-default",
        "hover:border-primary/50 hover:bg-secondary hover:shadow-[0_0_20px_-5px_rgba(130,210,235,0.5)]",
        className,
      )}
    >
      {children}
    </motion.span>
  )
}
