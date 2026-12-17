# Akhilesh Kumar Yadav — Portfolio

Personal engineering portfolio and interactive resume of **Akhilesh Kumar Yadav**, a Full Stack AI Developer based in Lucknow, India. Built with Next.js, React, TypeScript, and Tailwind CSS.

**Live Site:** [akhilesh-portfolio-rouge.vercel.app](https://akhilesh-portfolio-rouge.vercel.app)  
**Resume:** [akhilesh-portfolio-rouge.vercel.app/resume](https://akhilesh-portfolio-rouge.vercel.app/resume)

---

## Features

- **Editorial Portfolio (`/`):** Clean, single-column editorial layout covering Hero, Selected Work, Experience, Skills, Engineering Lab, Education & Certifications, Writing, and Contact.
- **Filterable Project Showcase & Architecture Notes:** Filter projects across `All`, `AI`, `Full-Stack`, and `Data`, with expandable technical notes, module breakdowns, and architecture diagrams (`components/projects.tsx`, `components/interactive/architecture.tsx`, `lib/projects-data.ts`).
- **Interactive & Printable Resume (`/resume`):** Dedicated resume route (`app/resume/page.tsx`) with print styling and a zero-dependency client-side `.docx` generator (`lib/resume-docx.ts`) producing Word/Google Docs-compatible files with clickable hyperlinks.
- **Ask AI Strip:** One-click preloaded profile prompt launcher for ChatGPT, Claude, and Gemini (`components/ask-ai-strip.tsx`).
- **Contact Form:** Client-side contact form powered by `@emailjs/browser` (`components/contact.tsx`).
- **SEO & LLM Discovery:** Configured with Schema.org JSON-LD (`app/layout.tsx`), `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, and `public/llms.txt`.

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/), [TypeScript 5](https://www.typescriptlang.org/)
- **Styling & UI:** [Tailwind CSS](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/) (`shadcn/ui`), [Lucide Icons](https://lucide.dev/), `tailwindcss-animate`
- **Fonts:** `Inter` & `JetBrains Mono` via `next/font/google`
- **Interactive & Utilities:** `@emailjs/browser`, `recharts`, `@tsparticles/react`, `react-hook-form`, `zod`

---

## Project Structure

```text
Akhilesh-Portfolio/
├── app/
│   ├── globals.css           # Global styles and Tailwind tokens
│   ├── icon.svg              # Site favicon
│   ├── layout.tsx            # Root layout, fonts, OpenGraph metadata, JSON-LD
│   ├── manifest.ts           # Web app manifest
│   ├── page.tsx              # Main portfolio page
│   ├── robots.ts             # Robots directives
│   ├── sitemap.ts            # Dynamic XML sitemap
│   └── resume/
│       ├── layout.tsx        # Resume route metadata
│       └── page.tsx          # Printable & downloadable resume page
├── components/
│   ├── hero.tsx              # Intro, quick links, and Ask AI strip
│   ├── projects.tsx          # Filterable projects with architecture notes
│   ├── experience.tsx        # Work history
│   ├── skills.tsx            # Technical skills overview
│   ├── engineering-lab.tsx   # RAG, agent orchestration, and backend notes
│   ├── education.tsx         # Academic background
│   ├── certificates.tsx      # Certifications
│   ├── blog.tsx              # Substack writing links
│   ├── contact.tsx           # Direct details and EmailJS contact form
│   ├── ask-ai-strip.tsx      # Preloaded AI evaluation prompt bar
│   ├── navigation.tsx        # Top navigation
│   ├── footer.tsx            # Page footer
│   ├── interactive/          # Architecture diagrams, particles, skill charts
│   ├── chat/                 # Chat UI components
│   └── ui/                   # Reusable Radix / shadcn/ui primitives
├── lib/
│   ├── projects-data.ts      # Structured project catalog and module details
│   ├── resume-docx.ts        # Zero-dependency OOXML (.docx) resume builder
│   └── utils.ts              # Classname and helper utilities
├── public/
│   ├── images/               # Profile, certificate, and project assets
│   └── llms.txt              # LLM-friendly profile summary
├── next.config.mjs
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Featured Projects

| Project | Status | Focus | Link |
| --- | --- | --- | --- |
| **RelioFlow** | Live | AI website builder, customer chatbot & SMB CRM | [relioflow.sbs](https://relioflow.sbs) |
| **EduWala** | Live | EdTech & admissions platform with Next.js, NestJS, PostgreSQL & LangGraph RAG | [eduwala.in](https://eduwala.in) |
| **PharmaComply AI** | Open Source | Pharmaceutical complaint intake, LangGraph + Groq triage, CAPA drafts & human-in-the-loop review | [GitHub](https://github.com/AkhilllYadav02/PharmaComply_AI) |
| **UK Financial RAG** | Completed | Retrieval-Augmented Generation pipeline for UK financial documents | [GitHub](https://github.com/AkhilllYadav02/UK_Financial_RAG) |
| **AI-Powered Customer Complaint Management System** | In Progress | React 19, FastAPI, PostgreSQL, LangGraph & Groq complaint triage | [GitHub](https://github.com/AkhilllYadav02/AI-Powered-Customer-Complaint-Management-System) |
| **Advanced Sentiment Analysis of Product Reviews** | Completed | Benchmark of BERT, LSTM, SVM & XGBoost on Amazon Fine Food Reviews | [GitHub](https://github.com/AkhilllYadav02/Advanced-Sentiment-Analysis-of-Product-Reviews-main) |
| **DataVerbit** | In Development | API-first data-labeling infrastructure architecture | — |

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (or 20+ recommended)
- **npm** (uses `package-lock.json`; `.npmrc` is included)

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/AkhilllYadav02/Akhilesh-Portfolio.git
cd Akhilesh-Portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio, or [http://localhost:3000/resume](http://localhost:3000/resume) for the resume view.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Runs the Next.js development server |
| `npm run build` | Builds the production application |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs Next.js ESLint checks |

---

## Contact & Profiles

- **Email:** [akhilyadawa@gmail.com](mailto:akhilyadawa@gmail.com)
- **GitHub:** [github.com/AkhilllYadav02](https://github.com/AkhilllYadav02)
- **LinkedIn:** [linkedin.com/in/akhilesh-yadav-61501b1b2](https://www.linkedin.com/in/akhilesh-yadav-61501b1b2/)
- **LeetCode:** [leetcode.com/u/akhilyadawa](https://leetcode.com/u/akhilyadawa/)
- **Substack:** [substack.com/@akhileshyadav1](https://substack.com/@akhileshyadav1)
