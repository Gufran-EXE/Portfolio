import { Section } from "@/components/section"
import { SectionHeading } from "@/components/section-heading"

export function AboutSection() {
  return (
    <Section id="about">
      <SectionHeading>About Me</SectionHeading>
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-2xl bg-secondary/20 border border-border p-8 md:p-12 shadow-sm">
          <div className="absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-primary/50 to-transparent" />

          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              I am a Computer Science student and Full Stack MERN Developer with hands-on experience in building
              responsive, scalable web applications. I hold a globally recognized{" "}
              <span className="text-foreground font-semibold border-b border-primary/30">
                Microsoft Azure AZ-900 certification
              </span>
              and have a strong understanding of cloud fundamentals.
            </p>
            <p>
              My core programming language is{" "}
              <span className="text-foreground font-semibold border-b border-primary/30">Java</span>, which I use
              extensively for Data Structures and Algorithms problem-solving. I have a growing interest in Artificial
              Intelligence and Machine Learning and actively explore modern technologies while continuously improving my
              technical and problem-solving skills.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
