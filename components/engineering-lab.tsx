import { ArrowUpRight } from "lucide-react"

export function EngineeringLab() {
  const items = [
    {
      title: "RAG pipeline experiments",
      description:
        "Chunking strategies, dense vector retrieval, and grounded prompting tested in UK Financial RAG.",
      url: "https://github.com/AkhilllYadav02/UK_Financial_RAG",
      linkText: "UK_Financial_RAG",
    },
    {
      title: "AI agent orchestration",
      description:
        "Stateful multi-step workflows separating intent detection, profile extraction, and session memory.",
    },
    {
      title: "LLM API gateway & rate limiting",
      description:
        "Token/credit quota enforcement, exponential backoff retries, and multi-provider routing design.",
    },
    {
      title: "Data-labeling pipeline architecture",
      description:
        "Ingestion validation, consensus scoring, and webhook export contracts designed for DataVerbit.",
    },
    {
      title: "Algorithms & problem solving",
      description:
        "74+ solved problems across LeetCode and HackerRank covering graphs, trees, DP, and SQL.",
      url: "https://leetcode.com/u/akhilyadawa/",
      linkText: "LeetCode",
    },
    {
      title: "Backend & SQL optimization",
      description:
        "Composite indexing, query tuning, and JWT + RBAC middleware guards in NestJS & PostgreSQL.",
      url: "https://github.com/AkhilllYadav02",
      linkText: "GitHub",
    },
  ]

  return (
    <section id="lab" className="py-16 border-t border-border">
      <div className="editorial-container">
        <h2 className="text-lg font-semibold tracking-tight text-foreground mb-8">
          Engineering lab
        </h2>

        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-7">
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
