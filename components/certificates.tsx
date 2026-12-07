import { ArrowUpRight } from "lucide-react"

export function Certificates() {
  const certificates = [
    {
      year: "2025",
      title: "Artificial Intelligence and Machine Learning for Industry",
      issuer: "IIT Delhi (Yardi School of AI & CEP)",
      url: "https://ceppay.iitd.ac.in/certificate/verification/70a190719265f16f4927fbe2bda6f21e",
    },
    {
      year: "2024",
      title: "IBM AI Developer Professional Certificate",
      issuer: "IBM via Coursera",
      url: "https://coursera.org/verify/professional-cert/IBM-AI-DEVELOPER",
    },
    {
      year: "2024",
      title: "The Complete 2024 Web Development Bootcamp",
      issuer: "Udemy",
      url: "https://www.udemy.com/certificate/UC-3aa28803-d239-41df-a37d-2225110c8a76/",
    },
    {
      year: "2023",
      title: "Java 17 Masterclass",
      issuer: "Udemy",
      url: "https://www.udemy.com/certificate/UC-39dc2830-bc11-46d8-b315-41f23f2ddd54/",
    },
  ]

  return (
    <div className="pt-8 border-t border-border/80 space-y-4">
      <h3 className="text-sm font-medium text-foreground">Certifications</h3>
      <div className="space-y-3">
        {certificates.map((cert) => (
          <div
            key={cert.title}
            className="grid sm:grid-cols-12 gap-1 sm:gap-6 items-baseline"
          >
            <div className="sm:col-span-3 font-mono text-xs text-muted-foreground">
              {cert.year}
            </div>
            <div className="sm:col-span-9 flex flex-wrap items-baseline justify-between gap-2 min-w-0">
              <div className="text-sm text-foreground min-w-0 flex-1">
                {cert.title}{" "}
                <span className="text-muted-foreground">· {cert.issuer}</span>
              </div>
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-mono text-xs text-primary hover:underline shrink-0"
              >
                Verify
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
