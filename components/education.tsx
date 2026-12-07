export function Education() {
  const education = [
    {
      period: "2024 – 2025",
      institution: "IIT Delhi",
      program: "AI / ML for Industries (CEP)",
      detail: "Python, EDA, Deep Learning, ANN, CNN, Generative AI",
    },
    {
      period: "2020 – 2024",
      institution: "Dr. APJ Abdul Kalam Technical University (AKTU)",
      program: "B.Tech in Computer Science & Engineering",
      detail: "Data Structures, DBMS, Software Engineering, Operating Systems",
    },
  ]

  return (
    <div className="space-y-5">
      {education.map((edu) => (
        <div
          key={edu.institution}
          className="grid sm:grid-cols-12 gap-1 sm:gap-6 items-baseline"
        >
          <div className="sm:col-span-3 font-mono text-xs text-muted-foreground">
            {edu.period}
          </div>
          <div className="sm:col-span-9">
            <div className="text-sm font-medium text-foreground">
              {edu.program}{" "}
              <span className="text-muted-foreground font-normal">
                — {edu.institution}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">{edu.detail}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
