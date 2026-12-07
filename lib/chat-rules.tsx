import React, { ReactNode } from "react"
import { Projects } from "@/components/projects"
import { Experience } from "@/components/experience"
import { Education } from "@/components/education"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Certificates } from "@/components/certificates"
import { Skills } from "@/components/skills"
import { EngineeringLab } from "@/components/engineering-lab"
import { ArchitectureDiagram } from "@/components/interactive/architecture"
import { pushLog } from "@/components/chat/system-logs"

export type ChatResponse = {
  id: string
  role: "user" | "bot"
  content: string
  component?: ReactNode
}

export function processChatInput(input: string): Omit<ChatResponse, "id"> {
  const normalizedInput = input.toLowerCase().trim()

  pushLog(
    `Analyzing intent: "${input.substring(0, 24)}${input.length > 24 ? "..." : ""}"`,
    "info"
  )

  if (
    normalizedInput.includes("why should i hire you") ||
    normalizedInput.includes("why hire you") ||
    normalizedInput.includes("what makes you stand out")
  ) {
    pushLog("Intent matched: WHY_HIRE_ME", "success")
    return {
      role: "bot",
      content:
        "I combine production full-stack engineering (Next.js, NestJS, PostgreSQL) with hands-on Generative AI expertise (LLMs, RAG, LangGraph). I build complete systems end-to-end — from CRM platforms and RBAC APIs to live products like RelioFlow and EduWala.",
      component: <About compact />,
    }
  }

  if (normalizedInput.includes("eduwala") || normalizedInput.includes("architecture")) {
    pushLog("Intent matched: VIEW_ARCHITECTURE", "success")
    return {
      role: "bot",
      content: "Here is the system architecture for EduWala and DataVerbit:",
      component: <ArchitectureDiagram />,
    }
  }

  if (
    normalizedInput.includes("project") ||
    normalizedInput.includes("built") ||
    normalizedInput.includes("work")
  ) {
    pushLog("Intent matched: VIEW_PROJECTS", "success")
    return {
      role: "bot",
      content: "Here is my selected engineering work:",
      component: <Projects />,
    }
  }

  if (
    normalizedInput.includes("experience") ||
    normalizedInput.includes("job") ||
    normalizedInput.includes("resume")
  ) {
    pushLog("Intent matched: VIEW_EXPERIENCE", "success")
    return {
      role: "bot",
      content: "Here is my professional software engineering experience:",
      component: <Experience />,
    }
  }

  if (
    normalizedInput.includes("skill") ||
    normalizedInput.includes("tech stack") ||
    normalizedInput.includes("stack")
  ) {
    pushLog("Intent matched: VIEW_SKILLS", "success")
    return {
      role: "bot",
      content: "Here is my technical stack organized by discipline:",
      component: <Skills />,
    }
  }

  if (normalizedInput.includes("education") || normalizedInput.includes("degree")) {
    pushLog("Intent matched: VIEW_EDUCATION", "success")
    return {
      role: "bot",
      content: "Here is my academic background:",
      component: <Education />,
    }
  }

  if (normalizedInput.includes("certificate")) {
    pushLog("Intent matched: VIEW_CERTIFICATES", "success")
    return {
      role: "bot",
      content: "Here are my verified certifications:",
      component: <Certificates />,
    }
  }

  if (normalizedInput.includes("contact") || normalizedInput.includes("email")) {
    pushLog("Intent matched: VIEW_CONTACT", "success")
    return {
      role: "bot",
      content: "Feel free to reach out directly below:",
      component: <Contact />,
    }
  }

  if (normalizedInput.includes("lab") || normalizedInput.includes("rag")) {
    pushLog("Intent matched: VIEW_LAB", "success")
    return {
      role: "bot",
      content: "Here are my engineering lab experiments:",
      component: <EngineeringLab />,
    }
  }

  pushLog("No specific intent matched.", "warning")
  return {
    role: "bot",
    content:
      "Ask about my **projects**, **experience**, **stack**, **architecture**, **education**, or **contact** details.",
  }
}

export const suggestedPrompts = [
  "Show my architecture",
  "Show my tech stack",
  "What projects have you built?",
  "Show my experience",
  "Contact me",
]
