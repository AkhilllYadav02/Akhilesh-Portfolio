import { ArrowUpRight } from "lucide-react"

export function EngineeringLab() {
  const items = [
    {
      title: "RAG pipeline experiments",
      description:
        "Evaluated recursive vs. semantic chunking, overlap ratios, metadata filtering, and dense vector retrieval to reduce hallucinations and keep answers grounded in source citations.",
      url: "https://github.com/AkhilllYadav02/UK_Financial_RAG",
      linkText: "UK_Financial_RAG",
    },
    {
      title: "AI agent orchestration",
      description:
        "Designed stateful multi-step agent graphs separating intent classification, structured profile extraction, short-term session memory, and long-term persistence using LangGraph patterns.",
    },
    {
      title: "LLM API gateway & rate limiting",
      description:
        "Architected request-throttling and credit-accounting patterns with per-user token/quota checks, exponential backoff retries, and multi-provider fallback routing.",
    },
    {
      title: "Data-labeling pipeline architecture",
      description:
        "Modeled API-first dataset ingestion, ontology/schema versioning, multi-reviewer consensus scoring, and signed webhook delivery contracts for the DataVerbit prototype.",
    },
    {
      title: "Algorithms & problem solving",
      description:
        "74+ algorithmic and SQL problems solved across LeetCode, GeeksforGeeks, and HackerRank—practicing graph traversal, dynamic programming, trees, and relational query logic.",
      url: "https://leetcode.com/u/akhilyadawa/",
      linkText: "LeetCode",
    },
    {
      title: "Backend & SQL optimization",
      description:
        "Applied composite indexing, query-plan profiling, N+1 query elimination, and strict JWT + RBAC middleware guards across production NestJS and PostgreSQL services.",
      url: "https://github.com/AkhilllYadav02",
      linkText: "GitHub",
    },
  ]

  return (
    <section id="lab" className="py-12 sm:py-16 border-t border-border">
      <div className="editorial-container">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Engineering lab
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Hands-on technical exploration across RAG retrieval, agent orchestration, backend reliability, and algorithms.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-6 sm:gap-y-7">
          {items.map((item) => (
            <div key={item.title} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-medium text-foreground">
                  {item.title}
                </h3>
                {item.url && item.linkText && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-xs text-primary hover:underline shrink-0"
                  >
                    {item.linkText}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
