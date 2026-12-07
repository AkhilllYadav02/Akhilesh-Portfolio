"use client"

import React, { useState } from "react"
import { cn } from "@/lib/utils"

export function ArchitectureDiagram() {
  const [active, setActive] = useState<"eduwala" | "dataverbit">("eduwala")

  const specs = {
    eduwala: {
      summary:
        "Decoupled three-tier setup: Next.js client portals, NestJS + PostgreSQL transactional API, and a FastAPI + LangGraph service for RAG counselling.",
      tiers: [
        {
          name: "Frontend",
          stack: "Next.js 15 · Tailwind",
          detail: "Student portal, counselor CRM UI, mock test interface",
        },
        {
          name: "Core API",
          stack: "NestJS · Prisma · PostgreSQL",
          detail: "Auth & RBAC, lead pipeline, credit accounting",
        },
        {
          name: "AI Service",
          stack: "Python · FastAPI · LangGraph",
          detail: "Intent routing, profile memory, RAG retrieval",
        },
      ],
      flow: [
        "Intent detection",
        "Profile extraction",
        "Memory update",
        "RAG retrieval",
        "Response",
      ],
    },
    dataverbit: {
      summary:
        "API-first ingestion and consensus design for dataset batch uploads, reviewer queues, and verified training exports.",
      tiers: [
        {
          name: "Gateway",
          stack: "REST APIs · Webhooks",
          detail: "Batch upload validation, API key scopes, signed callbacks",
        },
        {
          name: "Queue Engine",
          stack: "Task Queues · Consensus",
          detail: "Ontology versioning, reviewer overlap, pre-label hooks",
        },
        {
          name: "Storage",
          stack: "PostgreSQL · Object Store",
          detail: "Annotation audit trail, JSONL / COCO exports",
        },
      ],
      flow: [
        "Batch ingest",
        "Pre-labeling",
        "Reviewer queue",
        "Consensus check",
        "Export",
      ],
    },
  }

  const current = specs[active]

  return (
    <div id="architecture" className="mt-10 pt-8 border-t border-border">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h3 className="text-sm font-medium text-foreground">
          System architecture notes
        </h3>
        <div className="flex items-center gap-3 text-xs font-mono">
          <button
            type="button"
            onClick={() => setActive("eduwala")}
            className={cn(
              "transition-colors",
              active === "eduwala"
                ? "text-foreground underline underline-offset-4 decoration-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            EduWala
          </button>
          <span className="text-border">/</span>
          <button
            type="button"
            onClick={() => setActive("dataverbit")}
            className={cn(
              "transition-colors",
              active === "dataverbit"
                ? "text-foreground underline underline-offset-4 decoration-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            DataVerbit
          </button>
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-5">{current.summary}</p>

      <div className="grid sm:grid-cols-3 gap-6 py-4 border-y border-border/80">
        {current.tiers.map((tier) => (
          <div key={tier.name} className="space-y-1">
            <div className="text-xs font-medium text-foreground">{tier.name}</div>
            <div className="font-mono text-[11px] text-primary">{tier.stack}</div>
            <p className="text-xs text-muted-foreground leading-relaxed pt-0.5">
              {tier.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
        <span>Flow:</span>
        {current.flow.map((step, i) => (
          <React.Fragment key={step}>
            <span className="text-foreground">{step}</span>
            {i < current.flow.length - 1 && <span>→</span>}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
