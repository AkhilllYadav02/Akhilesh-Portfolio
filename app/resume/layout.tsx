import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Printable and downloadable DOCX/PDF resume of Akhilesh Kumar Yadav — Full Stack AI Developer experienced in Next.js, NestJS, PostgreSQL, LLMs, RAG, and AI agents.",
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: "Resume | Akhilesh Kumar Yadav — Full Stack AI Developer",
    description:
      "Full Stack AI Developer resume covering Vatsin Certification, Redcube Digital Media, RelioFlow, EduWala, UK Financial RAG, and IIT Delhi AI/ML.",
    url: "/resume",
    type: "profile",
  },
}

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
