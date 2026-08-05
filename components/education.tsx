"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react"

export function Education() {
  const education = [
    {
      institution: "IIT DELHI",
      degree: "AI/ML for Industries",
      location: "New Delhi",
      period: "2024 - 2025",
      type: "Professional Certification",
      subjects: ["Python", "Data Visualization", "EDA", "Deep Learning", "ANN", "CNN", "Generative AI"],
      logo: "https://images.seeklogo.com/logo-png/48/2/indian-institute-of-technology-delhi-logo-png_seeklogo-483677.png",
      degreeImage: "https://media.licdn.com/dms/image/v2/D562DAQGNHWQ8O8p3ug/profile-treasury-image-shrink_800_800/B56ZfuBUCFG0Ag-/0/1752045012273?e=1752660000&v=beta&t=dY2k9riczQv0BBK4omySWLAkqK1yj9Eo_bfsKLcwrZg",
    },
    {
      institution: "Dr. APJ Abdul Kalam Technical University",
      degree: "B.Tech in Computer Science & Engineering",
      location: "Lucknow, UP",
      period: "2020 - 2024",
      type: "Bachelor's Degree",
      subjects: ["Data Structures", "DBMS", "Software Engineering", "Operating Systems"],
      logo: "https://upload.wikimedia.org/wikipedia/en/9/98/Dr._A.P.J._Abdul_Kalam_Technical_University_logo.png",
      degreeImage: "https://media.licdn.com/dms/image/v2/D562DAQGRAQEewGUMGA/profile-treasury-image-shrink_1920_1920/B56Zalen5BGoAc-/0/1746532991592?e=1752660000&v=beta&t=94Ytdy-oiV7IgWnfEjZ0FeZZ5bgR0_FvHkWVbHJOna8",
    },
    {
      institution: "Pawanagar Mahaveer Intermediate College",
      degree: "Intermediate in Science",
      location: "Kushinagar, UP",
      period: "2019 - 2020",
      type: "Higher Secondary (UP Board)",
      subjects: ["Physics", "Chemistry", "Mathematics"],
      logo: "https://static.toiimg.com/thumb/msid-120301734,width-400,resizemode-4/UP-Board-result-2025-is-expected-to-release-on-this-date-Check-what-latest-updates-and-past-trends-suggest.jpg",
      degreeImage: "/placeholder.svg?height=300&width=400",
    },
    {
      institution: "Ramshewak High School",
      degree: "High School",
      location: "Kushinagar, UP",
      period: "2017 - 2018",
      type: "Secondary (UP Board)",
      subjects: ["Science", "Mathematics", "English"],
      logo: "https://static.toiimg.com/thumb/msid-120301734,width-400,resizemode-4/UP-Board-result-2025-is-expected-to-release-on-this-date-Check-what-latest-updates-and-past-trends-suggest.jpg",
      degreeImage: "/placeholder.svg?height=300&width=400",
    },
  ]

  return (
    <div className="w-full">
      <div className="mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <GraduationCap className="h-5 w-5" /> Education
        </h3>
      </div>

        <div className="space-y-4">
          {education.map((edu, index) => (
            <Card key={index} className="shadow-none border-border/50 hover:border-primary/50 transition-colors">
              <CardHeader className="p-4 pb-2">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden border bg-white p-1">
                    <img
                      src={edu.logo || "/placeholder.svg"}
                      alt={`${edu.institution} logo`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-foreground leading-tight truncate">
                      {edu.institution}
                    </h3>
                    <div className="text-xs text-primary font-medium mt-1">
                      {edu.degree}
                    </div>
                    <div className="flex flex-wrap gap-3 text-[10px] text-muted-foreground mt-2">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {edu.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {edu.location}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              {edu.subjects.length > 0 && (
                <CardContent className="px-4 pb-4 pt-0">
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {edu.subjects.slice(0, 4).map((subject, subIndex) => (
                      <span
                        key={subIndex}
                        className="px-2 py-0.5 bg-muted text-muted-foreground rounded text-[10px] font-medium"
                      >
                        {subject}
                      </span>
                    ))}
                    {edu.subjects.length > 4 && (
                      <span className="px-2 py-0.5 bg-muted/50 text-muted-foreground rounded text-[10px] font-medium">
                        +{edu.subjects.length - 4}
                      </span>
                    )}
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

    </div>
  )
}
