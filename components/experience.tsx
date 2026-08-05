import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, Calendar, MapPin, ExternalLink } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      company: "Vatsin Certification Pvt. Ltd.",
      position: "Software Engineer",
      type: "Full-time",
      location: "India",
      period: "Nov 2025 - July 2026",
      technologies: ["React", "Node.js", "PostgreSQL", "REST APIs", "RBAC"],
      logo: "https://www.google.com/s2/favicons?domain=vatsincertification.com&sz=128",
      website: "https://vatsincertification.com/",
      responsibilities: [
        "Developed and maintained a full-stack CRM platform using modern web technologies.",
        "Built responsive landing pages and role-based dashboards for multiple user types.",
        "Designed and implemented secure authentication and authorization mechanisms.",
        "Developed document management and sharing functionality with role-based access control (RBAC).",
        "Built RESTful APIs and integrated frontend, backend, and database components into scalable applications.",
        "Collaborated with stakeholders to gather requirements, implement features, and resolve production issues.",
        "Participated in deployment, testing, debugging, and performance optimization."
      ],
    },
    {
      company: "Redcube Digital Media Pvt. Ltd.",
      position: "Software Engineer",
      type: "Full-time",
      location: "New Delhi, India",
      period: "Jan 2025 - Aug 2025",
      technologies: ["Next.js", "NestJS", "PostgreSQL", "JWT"],
      logo: "https://mir-s3-cdn-cf.behance.net/projects/404/834820206199409.Y3JvcCwxMDgwLDg0NCwwLDExNw.png",
      website: "https://redcubedigital.com",
      responsibilities: [
        "Built a scalable Influencer Management System using Next.js, NestJS, and PostgreSQL.",
        "Developed secure RESTful APIs, JWT authentication, and RBAC for multi-role access.",
        "Optimized database design and application performance through efficient SQL queries and backend architecture.",
        "Collaborated in an Agile environment, contributing to deployment, debugging, and production releases."
      ],
    },
    {
      company: "Wemonde - We Build Trust Companies",
      position: "App Developer Intern",
      type: "Internship",
      location: "New Delhi, India",
      period: "July 2023 - Sep 2023",
      technologies: ["Java", "XML", "Firebase", "Android SDK"],
      logo: "https://wemonde.com/wp-content/uploads/2020/07/new_logo.png",
      website: "https://wemonde.com",
      responsibilities: [
        "Developed Android applications using Java and XML with Firebase integration for real-time database management and authentication.",
        "Collaborated with cross-functional teams to gather requirements and deliver solutions on time."
      ],
    },
  ]

  return (
    <div className="w-full">
      <div className="mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Briefcase className="h-5 w-5" /> Professional Experience
        </h3>
      </div>

      <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
        {experiences.map((exp, index) => (
          <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            {/* Timeline dot */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary/20 text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <Briefcase className="h-4 w-4" />
            </div>

            {/* Card */}
            <Card className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] hover:shadow-md transition-shadow">
              <CardHeader className="p-4 pb-2">
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-base font-bold">
                    <a
                      href={exp.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors flex items-center gap-1.5"
                    >
                      {exp.company}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </CardTitle>
                  <div className="w-8 h-8 rounded overflow-hidden shrink-0">
                    <img
                      src={exp.logo || "/placeholder.svg"}
                      alt={`${exp.company} logo`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="text-primary font-medium text-sm mb-1">{exp.position}</div>
                <div className="flex flex-col sm:flex-row gap-2 text-xs text-muted-foreground font-medium">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3 w-3" /> {exp.period}
                  </div>
                  <div className="hidden sm:block">•</div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3 w-3" /> {exp.location}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <div className="mb-4">
                  <ul className="list-disc list-inside space-y-1.5 text-muted-foreground text-xs">
                    {exp.responsibilities.map((resp, respIndex) => (
                      <li key={respIndex} className="leading-relaxed">
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded text-[10px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}
