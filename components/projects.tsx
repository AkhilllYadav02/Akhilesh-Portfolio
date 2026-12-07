"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { ArchitectureDiagram } from "@/components/interactive/architecture"
import { cn } from "@/lib/utils"

type Filter = "All" | "AI" | "Full-Stack" | "Data"

interface Project {
  title: string
  status: string
  tags: Exclude<Filter, "All">[]
  description: string
  stack: string
  url?: string
  urlLabel?: string
  note?: string
}

export function Projects() {
  const projects: Project[] = [
    {
      title: "RelioFlow",
      status: "Live",
      tags: ["AI", "Full-Stack"],
      description:
        "AI-powered website builder and SMB operations product unifying site generation, customer workflows, and business automation.",
      stack: "Next.js · TypeScript · Node.js · PostgreSQL",
      url: "https://relioflow.sbs",
      urlLabel: "relioflow.sbs",
      note: "Structured prompt-to-layout synthesis paired with multi-tenant workspace APIs and automated follow-up workflows.",
    },
    {
      title: "EduWala",
      status: "Live",
      tags: ["Full-Stack", "AI"],
      description:
        "Education marketplace and admissions platform featuring AI mock tests, RAG-backed student counselling, and role-based institutional dashboards.",
      stack: "Next.js · NestJS · PostgreSQL · Prisma · LangGraph",
      url: "https://eduwala.in",
      urlLabel: "eduwala.in",
      note: "Three-tier setup separating the Next.js portal, NestJS/PostgreSQL CRM & credit ledger, and a FastAPI + LangGraph AI microservice.",
    },
    {
      title: "DataVerbit",
      status: "In development",
      tags: ["AI", "Data"],
      description:
        "API-first data-labeling infrastructure for AI teams to ingest datasets, route annotation queues, and export verified training corpora.",
      stack: "Python · REST APIs · PostgreSQL · Task Queues",
      note: "Active architectural prototype covering schema versioning, consensus scoring, and webhook contracts. Not yet deployed to production.",
    },
    {
      title: "AI-Powered Customer Complaint Management System",
      status: "In progress",
      tags: ["AI", "Full-Stack"],
      description:
        "Complaint intake, automated classification, priority routing, and SLA resolution tracking system backed by AI workflows.",
      stack: "Python · LLMs · REST APIs · Database Design",
      url: "https://github.com/AkhilllYadav02/AI-Powered-Customer-Complaint-Management-System",
      urlLabel: "GitHub",
      note: "Categorizes incoming tickets by intent and urgency before routing to resolution queues.",
    },
    {
      title: "UK Financial RAG",
      status: "Completed",
      tags: ["AI", "Data"],
      description:
        "Retrieval-Augmented Generation pipeline built for semantic querying and grounded Q&A over UK financial documents.",
      stack: "Python · RAG · Embeddings · Vector Search · LLMs",
      url: "https://github.com/AkhilllYadav02/UK_Financial_RAG",
      urlLabel: "GitHub",
      note: "Document chunking and dense vector retrieval tuned to keep generated financial answers grounded in source passages.",
    },
    {
      title: "Advanced Sentiment Analysis of Product Reviews",
      status: "Completed",
      tags: ["AI", "Data"],
      description:
        "Comparative evaluation of BERT, LSTM, SVM, and XGBoost models on the Amazon Fine Food Reviews dataset.",
      stack: "Python · BERT · LSTM · TensorFlow · Scikit-learn",
      url: "https://github.com/AkhilllYadav02/Advanced-Sentiment-Analysis-of-Product-Reviews-main",
      urlLabel: "GitHub",
      note: "Benchmarked classical TF-IDF classifiers against sequence and transformer encoders across multi-clause reviews.",
    },
  ]

  const filters: Filter[] = ["All", "AI", "Full-Stack", "Data"]
  const [activeFilter, setActiveFilter] = useState<Filter>("All")
  const [openNote, setOpenNote] = useState<string | null>(null)

  const visible =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(activeFilter))

  return (
    <section id="work" className="py-16 border-t border-border">
      <div className="editorial-container">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Selected work
          </h2>

          <div className="flex items-center gap-4 text-xs font-mono">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "transition-colors",
                  activeFilter === filter
                    ? "text-foreground underline underline-offset-4 decoration-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-border border-t border-b border-border">
          {visible.map((project) => {
            const isOpen = openNote === project.title
            return (
              <article key={project.title} className="py-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="flex flex-wrap items-baseline gap-3">
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-medium text-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                      >
                        {project.title}
                        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                      </a>
                    ) : (
                      <h3 className="text-base font-medium text-foreground">
                        {project.title}
                      </h3>
                    )}

                    {project.urlLabel && project.url && (
                      <span className="font-mono text-xs text-muted-foreground">
                        {project.urlLabel}
                      </span>
                    )}
                  </div>

                  <span
                    className={cn(
                      "font-mono text-xs",
                      project.status === "Live"
                        ? "text-emerald-700"
                        : project.status === "Completed"
                        ? "text-primary"
                        : "text-muted-foreground"
                    )}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                  {project.description}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-muted-foreground/90">
                    {project.stack}
                  </span>

                  {project.note && (
                    <button
                      type="button"
                      onClick={() => setOpenNote(isOpen ? null : project.title)}
                      className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {isOpen ? "Hide notes −" : "Engineering notes +"}
                    </button>
                  )}
                </div>

                {isOpen && project.note && (
                  <p className="mt-3 pl-3 border-l-2 border-primary/50 text-xs sm:text-sm text-foreground/85 leading-relaxed max-w-2xl">
                    {project.note}
                  </p>
                )}
              </article>
            )
          })}
        </div>

        <ArchitectureDiagram />
      </div>
    </section>
  )
}
