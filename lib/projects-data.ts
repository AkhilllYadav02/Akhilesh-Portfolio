export type ProjectDiscipline = "AI" | "Full-Stack" | "Data"

export interface ProjectRecord {
  slug: string
  title: string
  category: string
  status: "Live" | "Open source" | "In development" | "In progress" | "Completed"
  tags: ProjectDiscipline[]
  description: string
  overview: string
  stack: string
  stackItems: string[]
  url?: string
  urlLabel?: string
  architecture: string
  highlights: string[]
  modules: { label: string; detail: string }[]
}

export const PROJECTS: ProjectRecord[] = [
  {
    slug: "relioflow",
    title: "RelioFlow",
    category: "Product Engineering",
    status: "Live",
    tags: ["AI", "Full-Stack"],
    description:
      "AI CRM, website builder, and customer chatbot platform for Indian businesses—enabling teams to generate websites with AI, capture enquiries, answer customers automatically, and manage leads and follow-ups from one workspace.",
    overview:
      "RelioFlow brings together AI-assisted website generation, an embedded customer-facing AI chatbot, and an operational CRM pipeline so small and medium businesses can go from web presence to lead follow-up without stitching together separate tools.",
    stack: "Next.js · TypeScript · Node.js · PostgreSQL · AI Chatbot & Workflows",
    stackItems: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "AI Workflows", "CRM"],
    url: "https://relioflow.sbs",
    urlLabel: "relioflow.sbs",
    architecture:
      "Separates prompt-driven UI layout synthesis and conversational chatbot endpoints from multi-tenant SMB workspace state, lead capture APIs, and follow-up scheduling.",
    highlights: [
      "AI website builder generating structured, editable business sites from natural-language inputs.",
      "Integrated AI customer chatbot handling automated enquiry capture and customer Q&A.",
      "Unified lead pipeline and follow-up CRM deployed live at relioflow.sbs.",
    ],
    modules: [
      {
        label: "AI Site Synthesis",
        detail: "Prompt-to-layout generation producing structured, editable business sections.",
      },
      {
        label: "Customer Chatbot",
        detail: "Conversational assistant answering visitor questions and capturing enquiries.",
      },
      {
        label: "Lead & Follow-up CRM",
        detail: "Multi-tenant workspace tracking incoming leads, status stages, and follow-ups.",
      },
    ],
  },
  {
    slug: "eduwala",
    title: "EduWala",
    category: "Full-Stack & AI Platform",
    status: "Live",
    tags: ["Full-Stack", "AI"],
    description:
      "Industry-validated career clarity and admissions platform for MS in AI, MBA, Full Stack, Product Management, and MS Abroad—combining Next.js portals, a NestJS + PostgreSQL CRM, AI mock tests, and LangGraph RAG counselling.",
    overview:
      "EduWala is built around a three-tier architecture that cleanly separates user-facing portals, transactional CRM and credit accounting, and a stateful Python AI microservice for student guidance.",
    stack: "Next.js · NestJS · PostgreSQL · Prisma · FastAPI · LangGraph · RAG",
    stackItems: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "FastAPI", "LangGraph", "RAG"],
    url: "https://eduwala.in",
    urlLabel: "eduwala.in",
    architecture:
      "Decoupled three-tier setup: Next.js 15 frontend portals, NestJS + Prisma + PostgreSQL API for auth, admissions CRM & credit ledger, and a FastAPI + LangGraph AI agent microservice.",
    highlights: [
      "Live platform at eduwala.in serving career clarity across MS, MBA, and Tech tracks.",
      "LangGraph counselling pipeline combining intent detection, profile extraction, session memory, and RAG knowledge retrieval.",
      "Role-based access control (RBAC) across student, counselor, and admin dashboards.",
    ],
    modules: [
      {
        label: "Frontend Layer",
        detail: "Next.js portals for students, counselors, and administrators with mock test UI.",
      },
      {
        label: "Backend Core API",
        detail: "NestJS + Prisma + PostgreSQL managing authentication, RBAC, CRM leads, and credits.",
      },
      {
        label: "AI Agent Microservice",
        detail: "Python + FastAPI + LangGraph handling intent routing, memory, and RAG retrieval.",
      },
    ],
  },
  {
    slug: "pharmacomply-ai",
    title: "PharmaComply AI",
    category: "Open Source · AI + Full-Stack",
    status: "Open source",
    tags: ["AI", "Full-Stack"],
    description:
      "Open-source AI-powered pharmaceutical customer complaint management workspace supporting IMAP email/document intake, structured extraction, triage, CAPA drafts, and human-in-the-loop review.",
    overview:
      "Built with a controlled intake workflow where incoming emails and attachments (PDF, DOCX, TXT, EML) are parsed, checked for completeness and duplicates, and assessed via LangGraph + Groq before qualified human reviewers approve cases, root-cause hypotheses, or CAPA drafts.",
    stack: "React 19 · TypeScript · Redux Toolkit · FastAPI · PostgreSQL · LangGraph · Groq · Docker",
    stackItems: [
      "React 19",
      "TypeScript",
      "Redux Toolkit",
      "Vite",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "LangGraph",
      "Groq",
      "Docker",
    ],
    url: "https://github.com/AkhilllYadav02/PharmaComply_AI",
    urlLabel: "GitHub",
    architecture:
      "Modular React 19 + Redux Toolkit frontend communicating with a FastAPI backend featuring RBAC session auth, Fernet-encrypted IMAP ingestion, audit logging, and a LangGraph + Groq (llama-3.3-70b-versatile) extraction and assessment pipeline.",
    highlights: [
      "Controlled IMAP email sync & document parsing (PDF, DOCX, TXT, EML) with SHA-256 checksums and audit events.",
      "LangGraph + Groq complaint intelligence for field extraction, completeness scoring, duplicate detection, root-cause hypotheses, and CAPA drafts.",
      "RBAC security across 5 roles with PBKDF2-HMAC-SHA256 password hashing, Fernet-encrypted mailbox secrets, and human-in-the-loop guardrails.",
    ],
    modules: [
      {
        label: "Frontend Workspace",
        detail: "React 19, TypeScript, Vite, Redux Toolkit, and conversational AI assistant.",
      },
      {
        label: "Backend & Security",
        detail: "FastAPI, SQLAlchemy, PostgreSQL/SQLite, RBAC, Fernet IMAP encryption, and audit logs.",
      },
      {
        label: "LangGraph Intelligence",
        detail: "Groq (llama-3.3-70b-versatile) extraction, completeness, RCA, duplicate & CAPA nodes.",
      },
    ],
  },
  {
    slug: "ai-complaint-management",
    title: "AI-Powered Customer Complaint Management System",
    category: "AI + Full-Stack Systems",
    status: "In progress",
    tags: ["AI", "Full-Stack"],
    description:
      "Full-stack complaint intake, document parsing, and automated AI triage platform pairing a React 19 + TypeScript + Redux Toolkit frontend with a FastAPI, SQLAlchemy, PostgreSQL, and LangGraph + Groq backend.",
    overview:
      "Structured as a modular monorepo with dedicated frontend/ and backend/ services (agent, api, core, and models). Supports document ingestion (PDF/DOCX via PyMuPDF & python-docx), stateful LangGraph agent workflows backed by Groq LLMs, real-time WebSocket updates, and PostgreSQL persistence.",
    stack: "React 19 · TypeScript · Redux Toolkit · FastAPI · PostgreSQL · LangGraph · Groq",
    stackItems: [
      "React 19",
      "TypeScript",
      "Redux Toolkit",
      "Vite",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "LangGraph",
      "Groq",
      "WebSockets",
    ],
    url: "https://github.com/AkhilllYadav02/AI-Powered-Customer-Complaint-Management-System",
    urlLabel: "GitHub",
    architecture:
      "Split React/Vite/Redux frontend communicating via REST & WebSockets with a FastAPI service orchestrating LangGraph agent state, Groq inference, and SQLAlchemy + PostgreSQL persistence.",
    highlights: [
      "LangGraph + LangChain + Groq agent pipeline (backend/agent) for automated complaint classification and routing.",
      "Document attachment parsing supporting PDF and DOCX files via PyMuPDF and python-docx.",
      "Typed React 19 + Redux Toolkit dashboard with real-time WebSocket updates and Markdown rendering.",
    ],
    modules: [
      {
        label: "Frontend App",
        detail: "React 19, TypeScript, Vite, Redux Toolkit, React Router, and React Markdown.",
      },
      {
        label: "FastAPI & DB Layer",
        detail: "FastAPI, Pydantic v2, SQLAlchemy 2.0, psycopg2-binary (PostgreSQL), WebSockets.",
      },
      {
        label: "Agent & Parsing",
        detail: "LangGraph, LangChain-Groq, LangSmith, PyMuPDF, and python-docx.",
      },
    ],
  },
  {
    slug: "uk-financial-rag",
    title: "UK Financial RAG",
    category: "Generative AI & RAG",
    status: "Completed",
    tags: ["AI", "Data"],
    description:
      "Retrieval-Augmented Generation system focused on semantic search and grounded question answering over UK financial filings and regulatory documents.",
    overview:
      "Built to keep LLM answers strictly grounded in retrieved UK financial source passages through structured document chunking, dense vector embeddings, and context-constrained generation.",
    stack: "Python · RAG · Embeddings · Vector Search · LLMs",
    stackItems: ["Python", "RAG", "Embeddings", "Vector Search", "LLMs"],
    url: "https://github.com/AkhilllYadav02/UK_Financial_RAG",
    urlLabel: "GitHub",
    architecture:
      "Document ingestion and dense vector retrieval pipeline parsing financial text, generating embeddings, and synthesizing answers strictly from top-k retrieved context.",
    highlights: [
      "Document chunking tuned for dense numeric and financial regulatory passages.",
      "Dense semantic retrieval grounding LLM responses to minimize hallucinations.",
      "Published as a completed open-source repository on GitHub.",
    ],
    modules: [
      {
        label: "Ingestion & Chunking",
        detail: "Text segmentation preserving financial context across chunk boundaries.",
      },
      {
        label: "Vector Retrieval",
        detail: "Dense embedding indexing and top-k similarity lookup for query matching.",
      },
      {
        label: "Grounded Generation",
        detail: "Context-constrained LLM synthesis anchored to retrieved source snippets.",
      },
    ],
  },
  {
    slug: "sentiment-analysis",
    title: "Advanced Sentiment Analysis of Product Reviews",
    category: "Machine Learning & NLP",
    status: "Completed",
    tags: ["AI", "Data"],
    description:
      "Comparative machine learning and deep learning benchmark on Kaggle's Amazon Fine Food Reviews dataset—evaluating TF-IDF, Word2Vec, and BERT embeddings across classical ML, LSTM, and fine-tuned BERT (~93% accuracy).",
    overview:
      "Comprehensive end-to-end NLP study covering raw text cleaning, outlier/duplicate handling, three distinct feature representations (TF-IDF, Word2Vec, BERT embeddings), seven model families, and full metric evaluations (Accuracy, Precision, Recall, F1, Confusion Matrices).",
    stack: "Python · PyTorch · Transformers (BERT) · LSTM · SVM · XGBoost · Scikit-learn",
    stackItems: [
      "Python",
      "PyTorch",
      "BERT",
      "LSTM",
      "SVM",
      "XGBoost",
      "Scikit-learn",
      "TF-IDF",
      "Word2Vec",
    ],
    url: "https://github.com/AkhilllYadav02/Advanced-Sentiment-Analysis-of-Product-Reviews-main",
    urlLabel: "GitHub",
    architecture:
      "Reproducible Jupyter notebook pipeline benchmarking classical linear/ensemble models (Logistic Regression, Naive Bayes, Random Forest, SVM, XGBoost) against LSTM and fine-tuned BERT.",
    highlights: [
      "Fine-tuned BERT and SVM both achieved ~93% accuracy on Amazon Fine Food Reviews.",
      "SVM delivered a strong compute-to-accuracy tradeoff compared to transformer fine-tuning.",
      "Evaluated TF-IDF, Word2Vec (Gensim), and BERT embeddings with Confusion Matrix and F1 analysis.",
    ],
    modules: [
      {
        label: "Preprocessing & Features",
        detail: "Tokenization, lemmatization, stopword cleanup, TF-IDF, Word2Vec, and BERT embeddings.",
      },
      {
        label: "Classical & Ensemble ML",
        detail: "Logistic Regression, Naive Bayes, Random Forest, SVM, and XGBoost.",
      },
      {
        label: "Deep Learning",
        detail: "LSTM sequence network and fine-tuned BERT (PyTorch + Hugging Face Transformers).",
      },
    ],
  },
  {
    slug: "dataverbit",
    title: "DataVerbit",
    category: "AI + Data Infrastructure",
    status: "In development",
    tags: ["AI", "Data"],
    description:
      "API-first data-labeling infrastructure designed for AI teams to ingest raw datasets programmatically, orchestrate annotation queues, enforce reviewer consensus, and export verified training corpora.",
    overview:
      "An active architectural project addressing dataset ingestion, ontology versioning, quality consensus checks, and export pipelines for ML teams. Explicitly scoped as in development rather than a production deployment.",
    stack: "Python · REST APIs · PostgreSQL · Task Queues · JSONL / COCO",
    stackItems: ["Python", "REST APIs", "PostgreSQL", "Task Queues", "Webhooks", "JSONL / COCO"],
    architecture:
      "Queue-driven ingestion and consensus pipeline with API key scoping, label schema versioning, multi-reviewer overlap scoring, and signed webhook delivery.",
    highlights: [
      "Programmatic batch upload APIs with schema validation and pre-labeling inference hooks.",
      "Consensus quality scoring and immutable audit trails across reviewer annotations.",
      "Structured exports in JSONL, Parquet, and COCO formats (currently in development).",
    ],
    modules: [
      {
        label: "Ingestion Gateway",
        detail: "Batch dataset validation, scoped API keys, and signed webhook callbacks.",
      },
      {
        label: "Annotation Engine",
        detail: "Ontology versioning, reviewer queues, and consensus validation rules.",
      },
      {
        label: "Export Layer",
        detail: "Auditable PostgreSQL + object storage records exported to JSONL / COCO.",
      },
    ],
  },
]
