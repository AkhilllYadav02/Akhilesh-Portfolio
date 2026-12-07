"use client"

import React, { useState } from "react"
import { cn } from "@/lib/utils"

type SystemKey = "relioflow" | "eduwala" | "complaint" | "dataverbit"

export function ArchitectureDiagram() {
  const [active, setActive] = useState<SystemKey>("relioflow")

  const specs: Record<
    SystemKey,
    {
      label: string
      summary: string
      tiers: { name: string; stack: string; detail: string }[]
      flow: string[]
    }
  > = {
    relioflow: {
      label: "RelioFlow",
      summary:
        "Unified SMB platform combining AI site generation, embedded customer chatbot endpoints, and lead-management CRM APIs.",
      tiers: [
        {
          name: "Builder & Chatbot UI",
          stack: "Next.js · TypeScript",
          detail: "Site editor, live preview, and embedded customer chatbot widget",
        },
        {
          name: "CRM & Lead API",
          stack: "Node.js · PostgreSQL",
          detail: "Multi-tenant workspaces, enquiry capture, and follow-up tracking",
        },
        {
          name: "AI Workflows",
          stack: "Structured Prompts · LLMs",
          detail: "Layout JSON synthesis and contextual customer Q&A routing",
        },
      ],
      flow: [
        "Business prompt",
        "Site synthesis",
        "Visitor enquiry",
        "AI chatbot reply",
        "CRM lead capture",
      ],
    },
    eduwala: {
      label: "EduWala",
      summary:
        "Decoupled three-tier architecture: Next.js client portals, NestJS + PostgreSQL transactional API, and a FastAPI + LangGraph service for RAG guidance.",
      tiers: [
        {
          name: "Frontend",
          stack: "Next.js · Tailwind",
          detail: "Student portal, counselor CRM UI, and career clarity workflows",
        },
        {
          name: "Core API",
          stack: "NestJS · Prisma · PostgreSQL",
          detail: "Auth & RBAC, lead pipeline, and credit accounting",
        },
        {
          name: "AI Service",
          stack: "Python · FastAPI · LangGraph",
          detail: "Intent routing, profile memory, and RAG retrieval",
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
    complaint: {
      label: "Complaint AI",
      summary:
        "Full-stack complaint resolution architecture pairing a React 19 + Redux frontend with FastAPI, LangGraph + Groq agents, and PostgreSQL.",
      tiers: [
        {
          name: "Frontend App",
          stack: "React 19 · TypeScript · Redux",
          detail: "Ticket submission, document upload, and real-time status updates",
        },
        {
          name: "Backend API",
          stack: "FastAPI · SQLAlchemy · PostgreSQL",
          detail: "REST & WebSocket endpoints, Pydantic validation, ticket persistence",
        },
        {
          name: "Agent & Parsing",
          stack: "LangGraph · Groq · PyMuPDF",
          detail: "PDF/DOCX extraction, automated classification, and routing state",
        },
      ],
      flow: [
        "Ticket + PDF/DOCX",
        "Text extraction",
        "LangGraph triage",
        "Priority routing",
        "PostgreSQL + WS update",
      ],
    },
    dataverbit: {
      label: "DataVerbit",
      summary:
        "API-first ingestion and consensus design for dataset batch uploads, reviewer queues, and verified training exports.",
      tiers: [
        {
          name: "Gateway",
          stack: "REST APIs · Webhooks",
          detail: "Batch upload validation, API key scopes, and signed callbacks",
        },
        {
          name: "Queue Engine",
          stack: "Task Queues · Consensus",
          detail: "Ontology versioning, reviewer overlap, and pre-label hooks",
        },
        {
          name: "Storage",
          stack: "PostgreSQL · Object Store",
          detail: "Annotation audit trail and JSONL / COCO exports",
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
  const tabs: SystemKey[] = ["relioflow", "eduwala", "complaint", "dataverbit"]

  return (
    <div id="architecture" className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-border">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <h3 className="text-sm font-medium text-foreground">
          System architecture notes
        </h3>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono">
          {tabs.map((key, idx) => (
            <React.Fragment key={key}>
              <button
                type="button"
                onClick={() => setActive(key)}
                className={cn(
                  "py-1 transition-colors",
                  active === key
                    ? "text-foreground underline underline-offset-4 decoration-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {specs[key].label}
              </button>
              {idx < tabs.length - 1 && <span className="text-border">/</span>}
            </React.Fragment>
          ))}
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-5">{current.summary}</p>

      <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 py-4 border-y border-border/80">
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
