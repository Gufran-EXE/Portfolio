import { Section } from "@/components/section"
import { SectionHeading } from "@/components/section-heading"
import { GlowCard } from "@/components/glow-card"
import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "AutoDocGPT",
    description:
      "Built AutoDocGPT, an AI full-stack application that automatically generates concise README documentation from Python source files using Google Gemini APIs. Integrated a Next.js + Tailwind frontend with a FastAPI backend for smooth file uploads, parsing, and AI-powered summaries.",
    techStack: ["Next.js", "Tailwind CSS", "FastAPI", "Python", "TypeScript"],
    githubUrl: "https://github.com/Gufran-EXE/autodocgpt-frontend.git",
    liveUrl: "https://autodocgpt.vercel.app",
  },
  {
    title: "Travel Voyage AI",
    description:
      "VoyageAI is an AI-powered travel planner that generates personalized day-wise itineraries based on destination, budget, and interests. Built with MERN, it features user authentication, trip management, AI itinerary generation, and a polished SaaS-style UI.",
    techStack: ["ReactJS", "MongoDB", "JavaScript", "Express.js", "NodeJS", "OpenAI"],
    githubUrl: "https://github.com/Gufran-EXE/Travel-AI.git",
    liveUrl: "https://travel-ai-rose.vercel.app/",
  },
  {
    title: "Spotify Clone",
    description:
      "Spotify Clone (HTML, CSS, JavaScript) – Developed a music streaming web application with a Spotify-inspired interface. Implemented custom audio player controls, playlists, and responsive UI using vanilla web technologies.",
    techStack: ["HTML5", "CSS", "JavaScript"],
    githubUrl: "#",
    liveUrl: "#",
  },
]

export function ProjectsSection() {
  return (
    <Section id="projects" className="bg-secondary/30">
      <SectionHeading>Featured Projects</SectionHeading>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <GlowCard key={index} className="flex flex-col">
            <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="rounded-md bg-primary/10 px-2 py-1 text-xs text-primary">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <Button size="sm" variant="outline" className="flex-1 bg-transparent" asChild>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" />
                  Code
                </a>
              </Button>
              <Button size="sm" className="flex-1" asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Live
                </a>
              </Button>
            </div>
          </GlowCard>
        ))}
      </div>
    </Section>
  )
}
