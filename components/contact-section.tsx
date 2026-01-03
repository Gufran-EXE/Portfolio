import { Section } from "@/components/section"
import { SectionHeading } from "@/components/section-heading"
import { Github, Linkedin, Mail, Phone } from "lucide-react"

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/Gufran-EXE",
    label: "github.com/Gufran-EXE",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/ansari-gufran-691409260/",
    label: "linkedin.com/in/ansari-gufran",
  },
  {
    name: "Email",
    icon: Mail,
    href: "mailto:gufran2098@gmail.com",
    label: "gufran2098@gmail.com",
  },
  {
    name: "Phone",
    icon: Phone,
    href: "tel:+919373277321",
    label: "+91 9373277321",
  },
]

export function ContactSection() {
  return (
    <Section id="contact" className="bg-secondary/30">
      <SectionHeading>Get In Touch</SectionHeading>
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-12 text-lg leading-relaxed text-muted-foreground">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Feel
          free to reach out!
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-6">
          {socialLinks.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-lg border border-border bg-card px-6 py-4 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px_-5px_rgba(130,210,235,0.4)]"
              >
                <Icon className="h-5 w-5 text-primary transition-transform duration-300 group-hover:scale-110" />
                <div className="text-left">
                  <p className="text-sm font-medium text-foreground">{link.name}</p>
                  <p className="text-xs text-muted-foreground">{link.label}</p>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
