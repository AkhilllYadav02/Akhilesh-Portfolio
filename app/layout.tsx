import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Akhilesh Yadav | Full Stack AI Developer",
  description:
    "Portfolio of Akhilesh Yadav — Full Stack AI Developer focused on AI/ML, Generative AI, RAG pipelines, agent orchestration, backend engineering and full-stack product development.",
  keywords: [
    "Akhilesh Yadav AI Engineer",
    "Generative AI Engineer Portfolio",
    "Full-Stack Software Engineer",
    "RAG Engineer",
    "AI Agent Developer",
    "Python Developer",
    "Next.js",
    "NestJS",
    "PostgreSQL",
  ],
  authors: [{ name: "Akhilesh Kumar Yadav" }],
  openGraph: {
    title: "Akhilesh Yadav | Full Stack AI Developer",
    description:
      "Full Stack AI Developer focused on AI/ML, Generative AI, RAG pipelines, agent orchestration, backend engineering and full-stack product development.",
    type: "website",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Akhilesh Kumar Yadav",
  jobTitle: "Full Stack AI Developer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lucknow",
    addressCountry: "IN",
  },
  email: "mailto:akhilyadawa@gmail.com",
  sameAs: [
    "https://github.com/AkhilllYadav02",
    "https://www.linkedin.com/in/akhilesh-yadav-61501b1b2/",
    "https://leetcode.com/u/akhilyadawa/",
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-background text-foreground selection:bg-primary/15 selection:text-primary">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
