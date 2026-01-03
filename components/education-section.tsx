import { Section } from "@/components/section"
import { SectionHeading } from "@/components/section-heading"
import { GlowCard } from "@/components/glow-card"
import { GraduationCap } from "lucide-react"

const education = [
  {
    degree: "BE in Computer Science",
    institution: "Sinhgad Institute of Technology and Science, Pune",
    year: "2022 - 2026",
    cgpa: "7.93 / 10",
  },
  {
    degree: "High School - Science Stream",
    institution: "Bhonsala Military College of Nashik",
    year: "2019 - 2021",
    cgpa: "73.83%",
  },
]

export function EducationSection() {
  return (
    <Section id="education">
      <SectionHeading>Education</SectionHeading>
      <div className="space-y-6">
        {education.map((edu, index) => (
          <GlowCard key={index}>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground">{edu.degree}</h3>
                <p className="mt-1 text-muted-foreground">{edu.institution}</p>
                <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{edu.year}</span>
                  <span className="h-1 w-1 rounded-full bg-muted-foreground" />
                  <span className="font-medium text-primary">{edu.cgpa}</span>
                </div>
              </div>
            </div>
          </GlowCard>
        ))}
      </div>
    </Section>
  )
}
