"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Check, Copy, FileText, Printer } from "lucide-react"
import { downloadResumeDocx } from "@/lib/resume-docx"
import { AskAiStrip } from "@/components/ask-ai-strip"

export default function ResumePage() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("akhilyadawa@gmail.com")
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard may be unavailable
    }
  }

  const skills = [
    { label: "Languages", value: "Python, JavaScript, TypeScript, SQL" },
    { label: "Frontend", value: "React, Next.js, Tailwind CSS" },
    { label: "Backend", value: "Node.js, NestJS, FastAPI, REST APIs" },
    { label: "Databases", value: "PostgreSQL, Prisma, SQL, Vector Stores" },
    { label: "AI / ML", value: "TensorFlow, Keras, Scikit-learn, BERT, Pandas" },
    { label: "Generative AI", value: "LLMs, RAG, AI Agents, LangChain, LangGraph" },
    { label: "Engineering", value: "Git, Deployment, JWT Authentication, RBAC" },
  ]

  const experience = [
    {
      role: "Full Stack Developer",
      company: "Vatsin Certification Pvt. Ltd.",
      period: "Nov 2025 – Present",
      location: "India",
      bullets: [
        "Developed and maintained a full-stack CRM platform with role-based dashboards across multiple user types.",
        "Implemented authentication, authorization, and document management & sharing with RBAC.",
        "Built RESTful APIs and handled deployment, testing, debugging, and performance optimization.",
      ],
    },
    {
      role: "Full Stack Developer",
      company: "Redcube Digital Media Pvt. Ltd.",
      period: "Jan 2025 – Aug 2025",
      location: "New Delhi",
      bullets: [
        "Engineered a scalable Influencer Management System using Next.js, NestJS, and PostgreSQL.",
        "Built RESTful APIs, JWT authentication, multi-role RBAC controls, and optimized SQL queries.",
      ],
    },
    {
      role: "App Developer Intern",
      company: "Wemonde",
      period: "Jul 2023 – Sep 2023",
      location: "New Delhi",
      bullets: [
        "Developed Android applications in Java and XML integrated with Firebase Authentication and Realtime Database.",
      ],
    },
  ]

  const projects = [
    {
      name: "RelioFlow",
      status: "Live",
      stack: "Next.js · TypeScript · Node.js · PostgreSQL · AI Chatbot",
      url: "https://relioflow.sbs",
      urlLabel: "relioflow.sbs",
      summary:
        "AI CRM, website builder, and chatbot for Indian businesses—AI site generation, enquiry capture, and lead follow-up CRM.",
    },
    {
      name: "EduWala",
      status: "Live",
      stack: "Next.js · NestJS · PostgreSQL · Prisma · FastAPI · LangGraph",
      url: "https://eduwala.in",
      urlLabel: "eduwala.in",
      summary:
        "Career clarity & admissions platform for MS, MBA & Tech roles featuring Next.js portals, RBAC CRM, and LangGraph RAG guidance.",
    },
    {
      name: "PharmaComply AI",
      status: "Open Source",
      stack: "React 19 · TypeScript · Redux · FastAPI · PostgreSQL · LangGraph · Groq",
      url: "https://github.com/AkhilllYadav02/PharmaComply_AI",
      urlLabel: "github.com/AkhilllYadav02/PharmaComply_AI",
      summary:
        "Open-source pharmaceutical complaint management workspace with IMAP/PDF/DOCX intake, RBAC, LangGraph + Groq extraction, triage, CAPA drafts, and human-in-the-loop review.",
    },
    {
      name: "AI-Powered Customer Complaint Management System",
      status: "In Progress",
      stack: "React 19 · TypeScript · Redux · FastAPI · PostgreSQL · LangGraph · Groq",
      url: "https://github.com/AkhilllYadav02/AI-Powered-Customer-Complaint-Management-System",
      urlLabel: "GitHub Repository",
      summary:
        "Full-stack complaint intake, PDF/DOCX parsing (PyMuPDF), LangGraph + Groq triage, and WebSocket tracking.",
    },
    {
      name: "UK Financial RAG",
      status: "Completed",
      stack: "Python · RAG · Embeddings · Vector Search · LLMs",
      url: "https://github.com/AkhilllYadav02/UK_Financial_RAG",
      urlLabel: "github.com/AkhilllYadav02/UK_Financial_RAG",
      summary:
        "Retrieval-Augmented Generation pipeline for semantic search and grounded Q&A over UK financial documents.",
    },
    {
      name: "Advanced Sentiment Analysis of Product Reviews",
      status: "Completed",
      stack: "Python · PyTorch · BERT · LSTM · SVM · XGBoost · Scikit-learn",
      url: "https://github.com/AkhilllYadav02/Advanced-Sentiment-Analysis-of-Product-Reviews-main",
      urlLabel: "GitHub Repository",
      summary:
        "Benchmark of ML & deep learning models on Amazon Fine Food Reviews; BERT and SVM achieved ~93% accuracy.",
    },
    {
      name: "DataVerbit",
      status: "In Development",
      stack: "Python · REST APIs · PostgreSQL · Task Queues · JSONL / COCO",
      summary:
        "API-first data-labeling infrastructure architecture for dataset ingestion, consensus validation, and exports.",
    },
  ]

  return (
    <div className="resume-page-wrapper min-h-screen bg-background py-8 sm:py-12 px-4 sm:px-6">
      <div className="resume-page-container max-w-[820px] mx-auto">
        {/* Top Utility Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors py-1.5"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Email copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy email
                </>
              )}
            </button>

            <button
              type="button"
              onClick={downloadResumeDocx}
              className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-md border border-border bg-card text-foreground text-xs font-medium hover:bg-muted transition-colors"
            >
              <FileText className="h-3.5 w-3.5" />
              Download DOCX
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-md bg-foreground text-background text-xs font-medium hover:bg-foreground/90 transition-colors"
            >
              <Printer className="h-3.5 w-3.5" />
              Save / Print PDF
            </button>
          </div>
        </div>

        {/* Print-Optimized Resume Sheet */}
        <main className="resume-sheet bg-card border border-border rounded-lg p-5 sm:p-10 space-y-5 print:space-y-2.5">
          {/* Header */}
          <header className="border-b border-border pb-4 print:pb-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <h1 className="text-2xl sm:text-[26px] print:text-[19px] font-semibold tracking-tight text-foreground leading-tight">
                Akhilesh Kumar Yadav
              </h1>
              <span className="font-mono text-xs print:text-[10px] text-muted-foreground">
                Lucknow, India
              </span>
            </div>

            <p className="text-sm print:text-[11px] text-primary font-medium mt-0.5">
              Full Stack AI Developer
            </p>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs print:text-[9.5px] font-mono text-muted-foreground mt-2 print:mt-1 break-words">
              <a
                href="mailto:akhilyadawa@gmail.com"
                className="underline decoration-border hover:text-foreground"
              >
                akhilyadawa@gmail.com
              </a>
              <span>·</span>
              <a href="tel:+918948890610" className="hover:text-foreground">
                +91 8948890610
              </a>
              <span>·</span>
              <a
                href="https://github.com/AkhilllYadav02"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-border hover:text-foreground"
              >
                github.com/AkhilllYadav02
              </a>
              <span>·</span>
              <a
                href="https://www.linkedin.com/in/akhilesh-yadav-61501b1b2/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-border hover:text-foreground"
              >
                linkedin.com/in/akhilesh-yadav-61501b1b2
              </a>
              <span>·</span>
              <a
                href="https://leetcode.com/u/akhilyadawa/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-border hover:text-foreground"
              >
                leetcode.com/u/akhilyadawa
              </a>
            </div>
          </header>

          {/* Summary */}
          <section>
            <h2 className="text-xs print:text-[10px] font-mono uppercase tracking-wider text-muted-foreground border-b border-border pb-1 mb-2 print:pb-0.5 print:mb-1">
              Summary
            </h2>
            <p className="text-[13px] print:text-[10px] text-foreground/90 leading-relaxed print:leading-[1.35]">
              Full Stack AI Developer experienced in building production full-stack web
              applications with React, Next.js, NestJS, Node.js, and PostgreSQL, and
              integrating Generative AI systems—including LLMs, Retrieval-Augmented Generation
              (RAG), Vector Databases, LangChain, and LangGraph—into reliable products.
            </p>
          </section>

          {/* Experience */}
          <section>
            <h2 className="text-xs print:text-[10px] font-mono uppercase tracking-wider text-muted-foreground border-b border-border pb-1 mb-2.5 print:pb-0.5 print:mb-1.5">
              Experience
            </h2>
            <div className="space-y-3 print:space-y-1.5">
              {experience.map((job) => (
                <div key={`${job.company}-${job.period}`} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="text-sm print:text-[11px] font-semibold text-foreground min-w-0">
                      {job.role}{" "}
                      <span className="font-normal text-muted-foreground">
                        — {job.company}
                      </span>
                    </h3>
                    <span className="font-mono text-xs print:text-[9.5px] text-muted-foreground shrink-0">
                      {job.period} · {job.location}
                    </span>
                  </div>
                  <ul className="mt-1 print:mt-0.5 pl-4 list-disc space-y-0.5 print:space-y-0 text-[13px] print:text-[10px] text-muted-foreground leading-relaxed print:leading-[1.35]">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Projects */}
          <section>
            <h2 className="text-xs print:text-[10px] font-mono uppercase tracking-wider text-muted-foreground border-b border-border pb-1 mb-2.5 print:pb-0.5 print:mb-1.5">
              Selected Projects
            </h2>
            <div className="space-y-2.5 print:space-y-1.5">
              {projects.map((project) => (
                <div key={project.name} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <div className="flex flex-wrap items-baseline gap-x-2 min-w-0 flex-1">
                      {project.url ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm print:text-[11px] font-semibold text-foreground hover:text-primary underline decoration-border hover:decoration-primary"
                        >
                          {project.name}
                        </a>
                      ) : (
                        <span className="text-sm print:text-[11px] font-semibold text-foreground">
                          {project.name}
                        </span>
                      )}

                      {project.url && project.urlLabel && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[11px] print:text-[9px] text-primary underline decoration-primary/40"
                        >
                          {project.urlLabel}
                        </a>
                      )}
                    </div>

                    <span className="font-mono text-[11px] print:text-[9.5px] text-muted-foreground shrink-0">
                      {project.status}
                    </span>
                  </div>
                  <p className="text-[13px] print:text-[10px] text-muted-foreground leading-relaxed print:leading-[1.35] mt-0.5 print:mt-0">
                    {project.summary}{" "}
                    <span className="font-mono text-[11px] print:text-[9px] text-foreground/75">
                      [{project.stack}]
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section>
            <h2 className="text-xs print:text-[10px] font-mono uppercase tracking-wider text-muted-foreground border-b border-border pb-1 mb-2 print:pb-0.5 print:mb-1">
              Technical Skills
            </h2>
            <dl className="grid sm:grid-cols-2 print:block print:space-y-0.5 gap-x-6 gap-y-1 text-[13px] print:text-[10px] leading-snug print:leading-[1.3]">
              {skills.map((item) => (
                <div key={item.label} className="break-inside-avoid">
                  <dt className="inline font-semibold text-foreground">
                    {item.label}:{" "}
                  </dt>
                  <dd className="inline text-muted-foreground">{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Education & Certifications */}
          <section>
            <h2 className="text-xs print:text-[10px] font-mono uppercase tracking-wider text-muted-foreground border-b border-border pb-1 mb-2 print:pb-0.5 print:mb-1">
              Education &amp; Certifications
            </h2>
            <div className="space-y-1 print:space-y-0.5 text-[13px] print:text-[10px] text-muted-foreground print:leading-[1.35]">
              <div className="flex flex-wrap justify-between gap-2 break-inside-avoid">
                <span>
                  <strong className="text-foreground">AI / ML for Industries</strong> — IIT
                  Delhi (CEP){" "}
                  <a
                    href="https://ceppay.iitd.ac.in/certificate/verification/70a190719265f16f4927fbe2bda6f21e"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] print:text-[9px] text-primary underline decoration-primary/40 ml-1"
                  >
                    Verify
                  </a>
                </span>
                <span className="font-mono text-xs print:text-[9.5px]">2024 – 2025</span>
              </div>

              <div className="flex flex-wrap justify-between gap-2 break-inside-avoid">
                <span>
                  <strong className="text-foreground">
                    B.Tech in Computer Science &amp; Engineering
                  </strong>{" "}
                  — Dr. APJ Abdul Kalam Technical University (AKTU)
                </span>
                <span className="font-mono text-xs print:text-[9.5px]">2020 – 2024</span>
              </div>

              <div className="flex flex-wrap justify-between gap-2 break-inside-avoid">
                <span>
                  <strong className="text-foreground">
                    IBM AI Developer Professional Certificate
                  </strong>{" "}
                  — Coursera{" "}
                  <a
                    href="https://coursera.org/verify/professional-cert/IBM-AI-DEVELOPER"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] print:text-[9px] text-primary underline decoration-primary/40 ml-1"
                  >
                    Verify
                  </a>
                </span>
                <span className="font-mono text-xs print:text-[9.5px]">2024</span>
              </div>

              <div className="pt-0.5 text-xs print:text-[9.5px] font-mono text-muted-foreground">
                Problem Solving: 74+ DSA &amp; SQL problems solved across LeetCode &amp;
                HackerRank
              </div>
            </div>
          </section>
        </main>

        <AskAiStrip
          title="Connect my resume to AI"
          className="no-print mt-6 pt-5 border-t border-border"
        />
      </div>
    </div>
  )
}
