"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"

export const PRELOADED_PROMPT = `Review Akhilesh Kumar Yadav's profile and tell me why he is a strong fit for Full Stack AI Developer, AI Engineer, or Full-Stack Software Engineer roles:

- Name & Title: Akhilesh Kumar Yadav — Full Stack AI Developer (Lucknow, India)
- Experience:
  1. Full Stack Developer at Vatsin Certification Pvt. Ltd. (Nov 2025 – Present): Full-stack CRM platform, role-based dashboards, RBAC document sharing, REST APIs.
  2. Full Stack Developer at Redcube Digital Media Pvt. Ltd. (Jan 2025 – Aug 2025): Influencer Management System with Next.js, NestJS, PostgreSQL, JWT, RBAC, and SQL optimization.
  3. App Developer Intern at Wemonde (Jul 2023 – Sep 2023): Android apps in Java/XML with Firebase.
- Selected Projects:
  - RelioFlow (Live): https://relioflow.sbs — AI-powered website builder & SMB operations platform
  - EduWala (Live): https://eduwala.in — EdTech & admissions platform with Next.js, NestJS, PostgreSQL, LangGraph & RAG
  - PharmaComply AI (Open Source): https://github.com/AkhilllYadav02/PharmaComply_AI — AI-powered pharmaceutical complaint management workspace (React 19, FastAPI, LangGraph, Groq)
  - UK Financial RAG (Completed): https://github.com/AkhilllYadav02/UK_Financial_RAG
  - AI-Powered Customer Complaint Management System (In Progress): https://github.com/AkhilllYadav02/AI-Powered-Customer-Complaint-Management-System
  - Advanced Sentiment Analysis of Product Reviews (Completed): https://github.com/AkhilllYadav02/Advanced-Sentiment-Analysis-of-Product-Reviews-main
  - DataVerbit (In Development): API-first data-labeling infrastructure
- Stack: Python, TypeScript, JavaScript, React, Next.js, NestJS, Node.js, FastAPI, PostgreSQL, LLMs, RAG, AI Agents, LangChain, LangGraph, TensorFlow, Scikit-learn.
- Education: AI/ML for Industries (IIT Delhi, 2024–2025) & B.Tech CSE (AKTU, 2020–2024).
- Profiles: GitHub (https://github.com/AkhilllYadav02) · LinkedIn (https://www.linkedin.com/in/akhilesh-yadav-61501b1b2/)

Summarize his strengths, architecture depth, and ideal role fit concisely.`

function ChatGPTLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365 2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z" />
    </svg>
  )
}

function ClaudeLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07M8.17 2.76l7.66 18.48M15.83 2.76L8.17 21.24M2.76 8.17l18.48 7.66M21.24 8.17L2.76 15.83"
        stroke="#D97757"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  )
}

function GeminiLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="geminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="50%" stopColor="#9B72CB" />
          <stop offset="100%" stopColor="#D96570" />
        </linearGradient>
      </defs>
      <path
        d="M12 2C12 7.52 16.48 12 22 12C16.48 12 12 16.48 12 22C12 16.48 7.52 12 2 12C7.52 12 12 7.52 12 2Z"
        fill="url(#geminiGrad)"
      />
    </svg>
  )
}

function DeepSeekLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M19.5 11.5c0 4.14-3.36 7.5-7.5 7.5-3.1 0-5.76-1.88-6.9-4.56-.32-.75-.6-1.69-.6-2.94 0-3.87 3.13-7 7-7 2.4 0 4.52 1.21 5.78 3.05.33.48.95.62 1.44.32.45-.28.98-.16 1.25.29.36.6.53 1.48.53 3.34Z"
        fill="#4D6BFE"
        fillOpacity="0.14"
        stroke="#4D6BFE"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="13.5" cy="10.5" r="1.25" fill="#4D6BFE" />
      <path
        d="M4.5 12.5c-.9-.9-1.9-1.2-2.5-.8.4 1.3.9 2.3 2.1 2.9"
        stroke="#4D6BFE"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

interface AskAiStripProps {
  title?: string
  prompt?: string
  className?: string
}

export function AskAiStrip({
  title = "Ask an AI about my work",
  prompt = PRELOADED_PROMPT,
  className,
}: AskAiStripProps) {
  const [feedback, setFeedback] = useState<string | null>(null)

  const encodedPrompt = encodeURIComponent(prompt)

  const providers = [
    {
      name: "ChatGPT",
      href: `https://chatgpt.com/?q=${encodedPrompt}`,
      Logo: ChatGPTLogo,
    },
    {
      name: "Claude",
      href: `https://claude.ai/new?q=${encodedPrompt}`,
      Logo: ClaudeLogo,
    },
    {
      name: "Gemini",
      href: `https://gemini.google.com/app?q=${encodedPrompt}`,
      Logo: GeminiLogo,
    },
    {
      name: "DeepSeek",
      href: `https://chat.deepseek.com/?q=${encodedPrompt}`,
      Logo: DeepSeekLogo,
    },
  ]

  const handleCopyAndNotify = async (label: string) => {
    try {
      await navigator.clipboard.writeText(prompt)
      setFeedback(`Prompt copied for ${label}`)
      setTimeout(() => setFeedback(null), 2600)
    } catch {
      setFeedback(`Opening ${label}...`)
      setTimeout(() => setFeedback(null), 2200)
    }
  }

  return (
    <div className={cn("mt-9 pt-6 border-t border-border/80", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="font-mono text-xs text-muted-foreground">
          {title}
        </span>
        {feedback ? (
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-700">
            <Check className="h-3 w-3" />
            {feedback}
          </span>
        ) : (
          <button
            type="button"
            onClick={() => handleCopyAndNotify("clipboard")}
            className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-foreground transition-colors"
          >
            <Copy className="h-3 w-3" />
            Copy prompt
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5">
        {providers.map(({ name, href, Logo }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              void handleCopyAndNotify(name)
            }}
            className="inline-flex items-center justify-center sm:justify-start gap-2 px-3.5 py-2.5 sm:py-2 rounded-md border border-border bg-card text-xs font-medium text-foreground hover:border-foreground/30 hover:bg-muted/50 transition-colors"
          >
            <Logo />
            <span>{name}</span>
          </a>
        ))}
      </div>
    </div>
  )
}
