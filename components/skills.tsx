export function Skills() {
  const rows = [
    { label: "Languages", value: "Python, JavaScript, TypeScript, SQL" },
    { label: "Frontend", value: "React, Next.js, Tailwind CSS" },
    { label: "Backend", value: "Node.js, NestJS, FastAPI, REST APIs" },
    { label: "Databases", value: "PostgreSQL, Prisma, SQL, Vector Stores" },
    { label: "AI / ML", value: "TensorFlow, Keras, Scikit-learn, BERT, Pandas" },
    { label: "Generative AI", value: "LLMs, RAG, AI Agents, LangChain, LangGraph" },
    { label: "Engineering", value: "Git, Deployment, JWT Authentication, RBAC" },
  ]

  return (
    <section id="capabilities" className="py-12 sm:py-16 border-t border-border">
      <div className="editorial-container">
        <h2 className="text-lg font-semibold tracking-tight text-foreground mb-6 sm:mb-8">
          Technical stack
        </h2>

        <dl className="divide-y divide-border border-y border-border">
          {rows.map((row) => (
            <div
              key={row.label}
              className="py-3.5 grid sm:grid-cols-12 gap-1 sm:gap-6 items-baseline"
            >
              <dt className="sm:col-span-3 font-mono text-xs text-muted-foreground">
                {row.label}
              </dt>
              <dd className="sm:col-span-9 text-sm text-foreground">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
