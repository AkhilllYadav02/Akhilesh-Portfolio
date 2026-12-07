import { ArrowUpRight } from "lucide-react"

export function Blog() {
  const posts = [
    {
      date: "Apr 2025",
      title: "Building an AI-Powered Video Call Assistant for Laptop Troubleshooting",
      summary:
        "Combining conversational AI and visual context for interactive hardware and software support.",
      url: "https://open.substack.com/pub/akhileshyadav18/p/building-an-ai-powered-video-call?r=36ak4d&utm_campaign=post&utm_medium=web&showWelcomeOnShare=false",
    },
    {
      date: "Jan 2025",
      title: "Startup Idea: AI & SaaS",
      summary:
        "Notes on combining LLM workflows with multi-tenant SaaS architecture for education.",
      url: "https://open.substack.com/pub/akhileshyadav18/p/startup-idea-ai-and-saas?r=36ak4d&utm_campaign=post&utm_medium=web&showWelcomeOnShare=false",
    },
  ]

  return (
    <section id="writing" className="py-12 sm:py-16 border-t border-border">
      <div className="editorial-container">
        <div className="flex items-baseline justify-between gap-4 mb-6 sm:mb-8">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Writing
          </h2>
          <a
            href="https://substack.com/@akhileshyadav1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Substack
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        <div className="space-y-6">
          {posts.map((post) => (
            <article
              key={post.title}
              className="grid sm:grid-cols-12 gap-1 sm:gap-6 items-baseline"
            >
              <div className="sm:col-span-3 font-mono text-xs text-muted-foreground">
                {post.date}
              </div>
              <div className="sm:col-span-9 space-y-1">
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-base font-medium text-foreground hover:text-primary transition-colors inline-flex items-start gap-1"
                >
                  <span>{post.title}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 mt-1 text-muted-foreground shrink-0" />
                </a>
                <p className="text-sm text-muted-foreground">{post.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
