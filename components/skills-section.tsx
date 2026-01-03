import { Section } from "@/components/section"
import { SectionHeading } from "@/components/section-heading"
import { SkillBadge } from "@/components/skill-badge"

const skillCategories = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "Backend",
    skills: ["Java", "Node.js", "Express.js"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "SQL", "Supabase"],
  },
  {
    title: "Cloud & Tools",
    skills: ["Azure"],
  },
  {
    title: "Programming Languages",
    skills: ["HTML", "CSS", "Java", "JavaScript", "ReactJS", "Node.js", "Express.js", "MongoDB", "SQL", "Python"],
  },
]

export function SkillsSection() {
  return (
    <Section id="skills" className="bg-secondary/30">
      <SectionHeading>Skills & Technologies</SectionHeading>
      <div className="space-y-10">
        {skillCategories.map((category) => (
          <div key={category.title}>
            <h3 className="mb-4 text-xl font-semibold text-foreground">{category.title}</h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill) => (
                <SkillBadge key={skill}>{skill}</SkillBadge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
