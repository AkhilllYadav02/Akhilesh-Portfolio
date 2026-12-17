"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { ArchitectureDiagram } from "@/components/interactive/architecture"
import { PROJECTS, type ProjectDiscipline } from "@/lib/projects-data"
import { cn } from "@/lib/utils"

type Filter = "All" | ProjectDiscipline

export function Projects() {
  const filters: Filter[] = ["All", "AI", "Full-Stack", "Data"]
  const [activeFilter, setActiveFilter] = useState<Filter>("All")
  const [openNote, setOpenNote] = useState<string | null>(null)

  const visible =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tags.includes(activeFilter))

  return (
    <section id="work" className="py-12 sm:py-16 border-t border-border">
      <div className="editorial-container">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Selected work
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Live products, completed open-source AI/RAG builds, and systems in development.
            </p>
          </div>

          <div
            className="flex items-center gap-4 text-xs font-mono"
            role="group"
            aria-label="Filter projects"
          >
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
            const isOpen = openNote === project.slug
            return (
              <article key={project.slug} className="py-5 sm:py-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 min-w-0 flex-1">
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

                    <span className="font-mono text-xs text-muted-foreground">
                      {project.category}
                      {project.urlLabel && project.url ? ` · ${project.urlLabel}` : ""}
                    </span>
                  </div>

                  <span
                    className={cn(
                      "font-mono text-xs shrink-0",
                      project.status === "Live"
                        ? "text-emerald-700"
                        : project.status === "Completed" || project.status === "Open source"
                        ? "text-primary"
                        : "text-muted-foreground"
                    )}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-3xl">
                  {project.description}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-muted-foreground/90">
                    {project.stack}
                  </span>

                  <button
                    type="button"
                    onClick={() => setOpenNote(isOpen ? null : project.slug)}
                    className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors py-1"
                  >
                    {isOpen ? "Hide details −" : "Project details +"}
                  </button>
                </div>

                {isOpen && (
                  <div className="mt-4 pl-3.5 border-l-2 border-primary/50 space-y-3 max-w-3xl">
                    <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                      {project.overview}
                    </p>
                    <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mr-2">
                        Architecture:
                      </span>
                      {project.architecture}
                    </p>
                    <div className="grid sm:grid-cols-3 gap-3 pt-1">
                      {project.modules.map((mod) => (
                        <div key={mod.label} className="space-y-0.5">
                          <div className="text-xs font-medium text-foreground">
                            {mod.label}
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {mod.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground list-disc pl-4">
                      {project.highlights.map((item) => (
                        <li key={item} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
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
