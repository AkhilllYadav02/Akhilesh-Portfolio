interface AboutProps {
  compact?: boolean
}

export function About({ compact = false }: AboutProps) {
  return (
    <div className={compact ? "space-y-3 text-sm text-muted-foreground" : "editorial-container py-16 border-t border-border space-y-4"}>
      {!compact && (
        <h2 className="text-lg font-semibold tracking-tight text-foreground mb-4">
          About
        </h2>
      )}
      <p className="text-sm text-muted-foreground leading-relaxed">
        Full Stack AI Developer with experience building full-stack applications using React,
        Next.js, NestJS, Node.js, and PostgreSQL—spanning scalable RESTful APIs, relational
        schema design, authentication, and RBAC.
      </p>
      <p className="text-sm text-muted-foreground leading-relaxed">
        Focused on integrating Generative AI into real products—including LLMs,
        Retrieval-Augmented Generation (RAG), Vector Databases, LangChain, and LangGraph.
      </p>
    </div>
  )
}
