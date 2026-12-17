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

const SITE_URL = "https://akhilesh-portfolio-rouge.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Akhilesh Yadav | Full Stack AI Developer",
    template: "%s | Akhilesh Yadav",
  },
  description:
    "Portfolio of Akhilesh Kumar Yadav — Full Stack AI Developer in Lucknow, India specializing in Next.js, NestJS, PostgreSQL, LLMs, RAG pipelines, AI agents, and production web products.",
  keywords: [
    "Akhilesh Kumar Yadav",
    "Akhilesh Yadav",
    "Full Stack AI Developer",
    "Akhilesh Yadav AI Engineer",
    "Generative AI Engineer Portfolio",
    "Full-Stack Software Engineer",
    "RAG Engineer",
    "AI Agent Developer",
    "LangGraph Developer",
    "Python Developer",
    "Next.js Developer",
    "NestJS Developer",
    "PostgreSQL",
    "Lucknow India",
  ],
  authors: [{ name: "Akhilesh Kumar Yadav", url: SITE_URL }],
  creator: "Akhilesh Kumar Yadav",
  publisher: "Akhilesh Kumar Yadav",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Akhilesh Yadav | Full Stack AI Developer",
    description:
      "Full Stack AI Developer focused on Next.js, NestJS, PostgreSQL, RAG pipelines, AI agent orchestration, and production software systems.",
    url: SITE_URL,
    siteName: "Akhilesh Yadav",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/akhilesh-linkedin.jpg",
        width: 800,
        height: 800,
        alt: "Akhilesh Kumar Yadav — Full Stack AI Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Akhilesh Yadav | Full Stack AI Developer",
    description:
      "Full Stack AI Developer building production Next.js/NestJS/PostgreSQL platforms and LLM/RAG systems.",
    images: ["/images/akhilesh-linkedin.jpg"],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Akhilesh Kumar Yadav",
      alternateName: "Akhilesh Yadav",
      jobTitle: "Full Stack AI Developer",
      url: SITE_URL,
      image: `${SITE_URL}/images/akhilesh-linkedin.jpg`,
      email: "mailto:akhilyadawa@gmail.com",
      telephone: "+91-8948890610",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lucknow",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
      worksFor: {
        "@type": "Organization",
        name: "Vatsin Certification Pvt. Ltd.",
        url: "https://vatsincertification.com/",
      },
      alumniOf: [
        {
          "@type": "EducationalOrganization",
          name: "Indian Institute of Technology Delhi (IIT Delhi)",
        },
        {
          "@type": "EducationalOrganization",
          name: "Dr. APJ Abdul Kalam Technical University (AKTU)",
        },
      ],
      knowsAbout: [
        "Full-Stack Web Development",
        "Generative AI",
        "Retrieval-Augmented Generation (RAG)",
        "Large Language Models (LLMs)",
        "AI Agent Orchestration",
        "LangGraph",
        "LangChain",
        "Next.js",
        "React",
        "NestJS",
        "Node.js",
        "PostgreSQL",
        "Python",
        "TypeScript",
        "Deep Learning",
        "Natural Language Processing",
      ],
      sameAs: [
        "https://github.com/AkhilllYadav02",
        "https://www.linkedin.com/in/akhilesh-yadav-61501b1b2/",
        "https://leetcode.com/u/akhilyadawa/",
        "https://www.hackerrank.com/profile/akhilyadawa",
        "https://www.youtube.com/@Akhielesh_A",
        "https://substack.com/@akhileshyadav1",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Akhilesh Kumar Yadav — Portfolio",
      description:
        "Engineering portfolio, selected projects, system architecture notes, and resume of Akhilesh Kumar Yadav.",
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ItemList",
      name: "Selected Engineering Projects",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "SoftwareApplication",
            name: "RelioFlow",
            applicationCategory: "BusinessApplication",
            url: "https://relioflow.sbs",
            description:
              "AI-powered website builder and SMB operations platform unifying site generation and business automation.",
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "SoftwareApplication",
            name: "EduWala",
            applicationCategory: "EducationalApplication",
            url: "https://eduwala.in",
            description:
              "Education marketplace and admissions infrastructure with AI mock tests, RAG counselling, and RBAC dashboards.",
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "SoftwareSourceCode",
            name: "PharmaComply AI",
            codeRepository: "https://github.com/AkhilllYadav02/PharmaComply_AI",
            programmingLanguage: "TypeScript, Python",
            description:
              "Open-source AI-powered pharmaceutical customer complaint management workspace with React 19, FastAPI, LangGraph, Groq, IMAP intake, and human-in-the-loop review.",
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "SoftwareSourceCode",
            name: "UK Financial RAG",
            codeRepository: "https://github.com/AkhilllYadav02/UK_Financial_RAG",
            programmingLanguage: "Python",
            description:
              "Retrieval-Augmented Generation pipeline for semantic querying and grounded Q&A over UK financial documents.",
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "SoftwareSourceCode",
            name: "AI-Powered Customer Complaint Management System",
            codeRepository:
              "https://github.com/AkhilllYadav02/AI-Powered-Customer-Complaint-Management-System",
            description:
              "Complaint intake, automated classification, priority routing, and SLA resolution tracking workflow.",
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 6,
          item: {
            "@type": "SoftwareSourceCode",
            name: "Advanced Sentiment Analysis of Product Reviews",
            codeRepository:
              "https://github.com/AkhilllYadav02/Advanced-Sentiment-Analysis-of-Product-Reviews-main",
            programmingLanguage: "Python",
            description:
              "Comparative evaluation of BERT, LSTM, SVM, and XGBoost on the Amazon Fine Food Reviews dataset.",
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
      ],
    },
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
