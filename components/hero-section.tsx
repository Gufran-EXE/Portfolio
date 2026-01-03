"use client"

import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { BeamsBackground } from "@/components/ui/beams-background"

export function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <BeamsBackground className="min-h-screen">
      <section className="relative flex min-h-screen items-center justify-center px-6 md:px-12 overflow-hidden bg-transparent">
        <div className="relative z-10 max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8 text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl text-balance"
          >
            Ansari Gufran Imam
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4 mb-12"
          >
            <p className="text-lg text-muted-foreground md:text-xl lg:text-2xl leading-relaxed text-pretty font-light tracking-wide">
              I am a Full Stack MERN Developer with a globally recognized{" "}
              <span className="text-primary font-medium">AZ-900 Microsoft Azure certification</span>. As a Computer
              Science student, I primarily solve DSA using Java and enjoy building scalable web solutions. I am deeply
              interested in AI/ML and continuously explore emerging technologies with a strong learning mindset.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col items-center justify-center gap-6 sm:flex-row"
          >
            <Button
              size="lg"
              className="h-14 px-8 text-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(var(--primary),0.3)] bg-primary text-primary-foreground"
              onClick={scrollToProjects}
            >
              View Projects
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-14 px-8 text-lg font-medium transition-all duration-300 hover:scale-105 border-primary/20 hover:border-primary/50 text-foreground hover:text-foreground bg-transparent hover:bg-white/5 active:bg-white/10"
            >
              <a
                href="https://blobs.vusercontent.net/blob/my_resume_2026_latest-N0nUvcYsF4ZTyzG5dYfUTQqfY36p67.pdf"
                download="Ansari_Gufran_Imam_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download Resume
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-24"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
              onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            >
              <ArrowDown className="mx-auto h-6 w-6 text-primary" />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </BeamsBackground>
  )
}
