import { ArrowUpRight } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      period: "Nov 2025 – Present",
      company: "Vatsin Certification Pvt. Ltd.",
      role: "Full Stack Developer",
      location: "India",
      website: "https://vatsincertification.com/",
      bullets: [
        "Built and maintained a full-stack CRM platform with role-based dashboards.",
        "Implemented authentication, authorization, and document sharing with RBAC.",
        "Developed REST APIs and handled deployment, testing, and performance tuning.",
      ],
      stack: "React · Node.js · PostgreSQL · REST APIs · RBAC",
    },
    {
      period: "Jan 2025 – Aug 2025",
      company: "Redcube Digital Media Pvt. Ltd.",
      role: "Full Stack Developer",
      location: "New Delhi",
      website: "https://redcubedigital.com",
      bullets: [
        "Engineered an Influencer Management System using Next.js, NestJS, and PostgreSQL.",
        "Built RESTful APIs, JWT authentication, and multi-role RBAC.",
        "Optimized SQL queries and relational schema design for campaign reporting.",
      ],
      stack: "Next.js · NestJS · PostgreSQL · JWT · RBAC",
    },
    {
      period: "Jul 2023 – Sep 2023",
      company: "Wemonde",
      role: "App Developer Intern",
      location: "New Delhi",
      website: "https://wemonde.com",
      bullets: [
        "Built Android applications in Java and XML backed by Firebase Auth and Realtime Database.",
      ],
      stack: "Java · XML · Firebase · Android SDK",
    },
  ]

  return (
    <section id="experience" className="py-16 border-t border-border">
      <div className="editorial-container">
        <h2 className="text-lg font-semibold tracking-tight text-foreground mb-8">
          Experience
        </h2>

        <div className="space-y-10">
          {experiences.map((exp) => (
            <div
              key={`${exp.company}-${exp.period}`}
              className="grid sm:grid-cols-12 gap-2 sm:gap-6"
            >
              <div className="sm:col-span-3 font-mono text-xs text-muted-foreground pt-1">
                <div>{exp.period}</div>
                <div className="mt-0.5">{exp.location}</div>
              </div>

              <div className="sm:col-span-9 space-y-2.5">
                <div>
                  <h3 className="text-base font-medium text-foreground">
                    {exp.role}{" "}
                    <span className="text-muted-foreground font-normal">at</span>{" "}
                    <a
                      href={exp.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 underline underline-offset-4 decoration-border hover:decoration-primary transition-colors"
                    >
                      {exp.company}
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                    </a>
                  </h3>
                </div>

                <ul className="space-y-1.5 text-sm text-muted-foreground leading-relaxed">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <p className="font-mono text-xs text-muted-foreground/85 pt-0.5">
                  {exp.stack}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
