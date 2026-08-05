import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Award, ExternalLink, Download } from "lucide-react"

export function Certificates() {
  const certificates = [
    {
  title: "Artificial Intelligence and Machine Learning for Industry",
  issuer: "Indian Institute of Technology Delhi (IIT Delhi)",
  description:
    "A 6-month advanced certification program by IIT Delhi's Yardi School of Artificial Intelligence and Continuing Education Programme (CEP), covering machine learning, deep learning, generative AI, graph neural networks, and real-world industry applications.",
  year: "2025",
  image: "https://media.licdn.com/dms/image/v2/D562DAQGNHWQ8O8p3ug/profile-treasury-image-shrink_800_800/B56ZfuBUCFG0Ag-/0/1752045012273?e=1752660000&v=beta&t=dY2k9riczQv0BBK4omySWLAkqK1yj9Eo_bfsKLcwrZg", // Replace with actual certificate image path
  credentialUrl: "https://ceppay.iitd.ac.in/certificate/verification/70a190719265f16f4927fbe2bda6f21e", // Or a public certificate link if available
  skills: [
    "Python",
    "Machine Learning",
    "Deep Learning",
    "Generative AI",
    "Graph Neural Networks",
    "Natural Language Processing",
    "AI for Industry",
    "Data Science",
    "Transformers"
  ],
},

    {
      title: "IBM AI Developer Professional Certificate",
      issuer: "IBM via Coursera",
      description:
        "Comprehensive certification covering AI development, machine learning, and practical implementation of AI solutions.",
      year: "2024",
      image: "https://media.licdn.com/dms/image/v2/D562DAQESZ55LMFUx6Q/profile-treasury-image-shrink_800_800/B56ZfTVwp0HoAY-/0/1751597389044?e=1752660000&v=beta&t=WcErE1dkVr4XXfYVFE8QgE1rhQ5GIuXBcOge-SnRZl4",
      credentialUrl: "https://coursera.org/verify/professional-cert/IBM-AI-DEVELOPER",
      skills: ["Python", "Machine Learning", "Deep Learning", "AI Development", "TensorFlow"],
    },
    {
      title: "The Complete 2024 Web Development Bootcamp",
      issuer: "Dr. Angela Yu via Udemy",
      description: "Full-stack web development course covering modern technologies and best practices.",
      year: "2024",
      image: "https://udemy-certificate.s3.amazonaws.com/image/UC-3aa28803-d239-41df-a37d-2225110c8a76.jpg?v=1712639310000",
      credentialUrl: "https://www.udemy.com/certificate/UC-3aa28803-d239-41df-a37d-2225110c8a76/",
      skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
    },
    {
      title: "Java 17 Masterclass",
      issuer: "Tim Buchalka via Udemy",
      description: "Advanced Java programming course covering Java 17 features and enterprise development.",
      year: "2023",
      image: "https://udemy-certificate.s3.amazonaws.com/image/UC-39dc2830-bc11-46d8-b315-41f23f2ddd54.jpg?v=1711993510000",
      credentialUrl: "https://www.udemy.com/certificate/UC-39dc2830-bc11-46d8-b315-41f23f2ddd54/",
      skills: ["Java 17", "OOP", "Spring Framework", "Enterprise Development"],
    },
  ]

  return (
    <div className="w-full">
      <div className="mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Award className="h-5 w-5" /> Certifications
        </h3>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
          {certificates.map((cert, index) => (
            <Card
              key={index}
              className="h-full flex flex-col overflow-hidden hover:shadow-md transition-shadow border-border/50 shadow-none"
            >
              <div className="relative h-32 overflow-hidden bg-muted/20">
                <img
                  src={cert.image || "/placeholder.svg"}
                  alt={`${cert.title} certificate`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <CardHeader className="flex-grow p-4 pb-2">
                <CardTitle className="text-base font-bold leading-tight mb-1">{cert.title}</CardTitle>
                <p className="text-xs text-primary font-medium">{cert.issuer} • {cert.year}</p>
              </CardHeader>

              <CardContent className="p-4 pt-0">
                <div className="mb-4 mt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.slice(0, 3).map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded text-[10px] font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                    {cert.skills.length > 3 && (
                      <span className="px-2 py-0.5 bg-muted text-muted-foreground rounded text-[10px] font-medium">
                        +{cert.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 mt-auto">
                  <Button size="sm" variant="outline" className="flex-1 h-8 text-xs" asChild>
                    <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-3 w-3 mr-1.5" />
                      Verify
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
    </div>
  )
}
