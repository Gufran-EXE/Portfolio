import { Section } from "@/components/section"
import { SectionHeading } from "@/components/section-heading"
import { GlowCard } from "@/components/glow-card"
import { Briefcase } from "lucide-react"

const experiences = [
  {
    role: "Trainee",
    company: "Kasnet Technologies",
    duration: "Jan 2025 - Feb 2025",
    achievements: [
      "Azure Cloud Services: Focused on DP-900 (Azure Data Fundamentals), AI-900 (Azure AI Fundamentals), and AZ-900 (Azure Fundamentals).",
      "Power BI: Gained hands-on experience using Power BI for data visualization and reporting.",
      "Worked on live Power BI projects including UK-Bank Analysis, Pizza Sales Analysis, and Hospital Management Report.",
    ],
  },
]

export function ExperienceSection() {
  return (
    <Section id="experience">
      <SectionHeading>Experience</SectionHeading>
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <GlowCard key={index}>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Briefcase className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground">{exp.role}</h3>
                <p className="mt-1 text-muted-foreground">{exp.company}</p>
                <p className="mt-1 text-sm text-muted-foreground">{exp.duration}</p>
                <ul className="mt-4 space-y-2 text-muted-foreground">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span className="leading-relaxed">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GlowCard>
        ))}
      </div>
    </Section>
  )
}
