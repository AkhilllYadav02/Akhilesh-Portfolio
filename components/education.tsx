export function Education() {
  const education = [
    {
      period: "2024 – 2025",
      institution: "Indian Institute of Technology Delhi (IIT Delhi)",
      program: "AI / ML for Industries (Yardi School of AI & CEP)",
      detail:
        "6-month advanced certification covering Python, Exploratory Data Analysis (EDA), Machine Learning, Deep Learning (ANN, CNN), Graph Neural Networks, NLP, Transformers, and Generative AI.",
    },
    {
      period: "2020 – 2024",
      institution: "Dr. APJ Abdul Kalam Technical University (AKTU), Lucknow",
      program: "B.Tech in Computer Science & Engineering",
      detail:
        "Core computer science coursework in Data Structures & Algorithms, Database Management Systems (DBMS), Software Engineering, and Operating Systems.",
    },
  ]

  return (
    <div className="space-y-6">
      {education.map((edu) => (
        <div
          key={edu.institution}
          className="grid sm:grid-cols-12 gap-1 sm:gap-6 items-baseline"
        >
          <div className="sm:col-span-3 font-mono text-xs text-muted-foreground">
            {edu.period}
          </div>
          <div className="sm:col-span-9 space-y-1">
            <div className="text-sm font-medium text-foreground">
              {edu.program}{" "}
              <span className="text-muted-foreground font-normal">
                — {edu.institution}
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {edu.detail}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
