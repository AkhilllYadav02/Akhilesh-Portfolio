import Link from "next/link"
import { ArrowUpRight, ArrowDownToLine } from "lucide-react"
import { AskAiStrip } from "@/components/ask-ai-strip"

export function Hero() {
  return (
    <section id="home" className="pt-10 pb-12 sm:pt-20 sm:pb-18">
      <div className="editorial-container">
        <div className="flex items-center gap-3.5 sm:gap-4 mb-6 sm:mb-8">
          <img
            src="/images/akhilesh-linkedin.jpg"
            alt="Akhilesh Kumar Yadav"
            className="h-14 w-14 rounded-full object-cover object-top border border-border shrink-0"
          />
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
              Akhilesh Kumar Yadav
            </h1>
            <p className="text-sm text-muted-foreground">
              Full Stack AI Developer · Lucknow, India
            </p>
          </div>
        </div>

        <p className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground leading-[1.3] max-w-2xl">
          I build full-stack web products and applied AI systems.
        </p>

        <p className="mt-4 text-[15px] sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
          Focused on Next.js, NestJS, PostgreSQL, and Generative AI workflows—from RAG
          pipelines and LLM tooling to production CRM and EdTech platforms. Currently open to
          Full Stack AI Developer roles.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <a
            href="#work"
            className="inline-flex items-center gap-1 font-medium text-foreground underline underline-offset-4 decoration-border hover:decoration-primary transition-colors"
          >
            Selected work
            <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
          </a>
          <Link
            href="/resume"
            className="inline-flex items-center gap-1 font-medium text-foreground underline underline-offset-4 decoration-border hover:decoration-primary transition-colors"
          >
            Resume
            <ArrowDownToLine className="h-3.5 w-3.5 text-muted-foreground" />
          </Link>
          <a
            href="https://github.com/AkhilllYadav02"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://www.linkedin.com/in/akhilesh-yadav-61501b1b2/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="mailto:akhilyadawa@gmail.com"
            className="text-muted-foreground hover:text-foreground transition-colors break-all sm:break-normal"
          >
            akhilyadawa@gmail.com
          </a>
        </div>

        <AskAiStrip />
      </div>
    </section>
  )
}
