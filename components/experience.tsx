import { ArrowUpRight } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      period: "Nov 2025 – Present",
      company: "Vatsin Certification Pvt. Ltd.",
      role: "Full Stack Developer",
      type: "Full-time",
      location: "India",
      website: "https://vatsincertification.com/",
      bullets: [
        "Developed and maintained a production full-stack CRM platform with responsive landing pages and role-based dashboards across multiple user types.",
        "Designed and implemented secure authentication, authorization, and document management & sharing workflows enforced with role-based access control (RBAC).",
        "Built RESTful APIs integrating frontend, backend, and relational database layers into cohesive workflows.",
        "Collaborated directly with stakeholders on feature requirements and owned deployment, testing, debugging, and performance optimization.",
      ],
      stack: "React · Node.js · PostgreSQL · REST APIs · RBAC",
    },
    {
      period: "Jan 2025 – Aug 2025",
      company: "Redcube Digital Media Pvt. Ltd.",
      role: "Full Stack Developer",
      type: "Full-time",
      location: "New Delhi",
      website: "https://redcubedigital.com",
      bullets: [
        "Engineered a scalable Influencer Management System using Next.js, NestJS, and PostgreSQL.",
        "Implemented secure RESTful APIs, JWT authentication, and multi-role RBAC permissions across campaign and creator workflows.",
        "Optimized relational database schemas and SQL queries to improve backend throughput and reporting speed.",
        "Worked in an Agile sprint cadence contributing to production releases, debugging, and deployment stability.",
      ],
      stack: "Next.js · NestJS · PostgreSQL · REST APIs · JWT · RBAC",
    },
    {
      period: "Jul 2023 – Sep 2023",
      company: "Wemonde",
      role: "App Developer Intern",
      type: "Internship",
      location: "New Delhi",
      website: "https://wemonde.com",
      bullets: [
        "Built native Android applications using Java and XML integrated with Firebase Authentication and Realtime Database.",
        "Collaborated with cross-functional engineering and product teams to gather requirements and ship features on schedule.",
      ],
      stack: "Java · XML · Firebase · Android SDK",
    },
  ]

  return (
    <section id="experience" className="py-12 sm:py-16 border-t border-border">
      <div className="editorial-container">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Experience
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Production full-stack delivery across CRM platforms, campaign systems, and mobile applications.
          </p>
        </div>

        <div className="space-y-8 sm:space-y-10">
          {experiences.map((exp) => (
            <div
              key={`${exp.company}-${exp.period}`}
              className="grid sm:grid-cols-12 gap-2 sm:gap-6"
            >
              <div className="sm:col-span-3 font-mono text-xs text-muted-foreground pt-1">
                <div>{exp.period}</div>
                <div className="mt-0.5">
                  {exp.type} · {exp.location}
                </div>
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

                <ul className="space-y-1.5 text-sm text-muted-foreground leading-relaxed list-disc pl-4">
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
