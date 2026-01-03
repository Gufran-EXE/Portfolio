import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  children: ReactNode
  className?: string
}

export function SectionHeading({ children, className }: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        "mb-12 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl text-pretty",
        className,
      )}
    >
      {children}
    </h2>
  )
}
