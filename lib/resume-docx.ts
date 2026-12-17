"use client"

/**
 * Zero-dependency OOXML (.docx) generator with real clickable hyperlinks
 * for Microsoft Word, Google Docs, and LibreOffice.
 */

interface LinkEntry {
  id: string
  url: string
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

function makeCrc32Table(): Uint32Array {
  const table = new Uint32Array(256)
  for (let i = 0; i < 256; i++) {
    let c = i
    for (let j = 0; j < 8; j++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
    table[i] = c >>> 0
  }
  return table
}

const CRC_TABLE = makeCrc32Table()

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8)
  }
  return (crc ^ 0xffffffff) >>> 0
}

function buildZip(files: Array<{ name: string; data: Uint8Array }>): Uint8Array {
  const encoder = new TextEncoder()
  const localParts: Uint8Array[] = []
  const centralParts: Uint8Array[] = []
  let offset = 0

  for (const file of files) {
    const nameBytes = encoder.encode(file.name)
    const crc = crc32(file.data)
    const size = file.data.length

    // Local file header (30 bytes + name)
    const localHeader = new Uint8Array(30 + nameBytes.length)
    const lv = new DataView(localHeader.buffer)
    lv.setUint32(0, 0x04034b50, true)
    lv.setUint16(4, 20, true)
    lv.setUint16(6, 0x0800, true) // UTF-8
    lv.setUint16(8, 0, true) // Stored (no compression)
    lv.setUint16(10, 0, true)
    lv.setUint16(12, 0, true)
    lv.setUint32(14, crc, true)
    lv.setUint32(18, size, true)
    lv.setUint32(22, size, true)
    lv.setUint16(26, nameBytes.length, true)
    lv.setUint16(28, 0, true)
    localHeader.set(nameBytes, 30)

    localParts.push(localHeader, file.data)

    // Central directory header (46 bytes + name)
    const centralHeader = new Uint8Array(46 + nameBytes.length)
    const cv = new DataView(centralHeader.buffer)
    cv.setUint32(0, 0x02014b50, true)
    cv.setUint16(4, 20, true)
    cv.setUint16(6, 20, true)
    cv.setUint16(8, 0x0800, true)
    cv.setUint16(10, 0, true)
    cv.setUint16(12, 0, true)
    cv.setUint16(14, 0, true)
    cv.setUint32(16, crc, true)
    cv.setUint32(20, size, true)
    cv.setUint32(24, size, true)
    cv.setUint16(28, nameBytes.length, true)
    cv.setUint16(30, 0, true)
    cv.setUint16(32, 0, true)
    cv.setUint16(34, 0, true)
    cv.setUint16(36, 0, true)
    cv.setUint32(38, 0, true)
    cv.setUint32(42, offset, true)
    centralHeader.set(nameBytes, 46)

    centralParts.push(centralHeader)
    offset += localHeader.length + size
  }

  const centralSize = centralParts.reduce((sum, p) => sum + p.length, 0)
  const endRecord = new Uint8Array(22)
  const ev = new DataView(endRecord.buffer)
  ev.setUint32(0, 0x06054b50, true)
  ev.setUint16(4, 0, true)
  ev.setUint16(6, 0, true)
  ev.setUint16(8, files.length, true)
  ev.setUint16(10, files.length, true)
  ev.setUint32(12, centralSize, true)
  ev.setUint32(16, offset, true)
  ev.setUint16(20, 0, true)

  const totalLength = offset + centralSize + endRecord.length
  const result = new Uint8Array(totalLength)
  let pos = 0
  for (const part of [...localParts, ...centralParts, endRecord]) {
    result.set(part, pos)
    pos += part.length
  }
  return result
}

export function buildResumeDocxBytes(): Uint8Array {
  const links: LinkEntry[] = []
  const registerLink = (url: string): string => {
    const id = `rId${links.length + 1}`
    links.push({ id, url })
    return id
  }

  const rRun = (
    text: string,
    opts?: { bold?: boolean; size?: number; color?: string; underline?: boolean }
  ) => {
    const props = [
      `<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/>`,
      opts?.bold ? `<w:b/>` : "",
      opts?.size ? `<w:sz w:val="${opts.size}"/><w:szCs w:val="${opts.size}"/>` : `<w:sz w:val="20"/><w:szCs w:val="20"/>`,
      opts?.color ? `<w:color w:val="${opts.color}"/>` : `<w:color w:val="171717"/>`,
      opts?.underline ? `<w:u w:val="single"/>` : "",
    ]
      .filter(Boolean)
      .join("")
    return `<w:r><w:rPr>${props}</w:rPr><w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r>`
  }

  const rLink = (text: string, url: string, size = 20) => {
    const rId = registerLink(url)
    return `<w:hyperlink r:id="${rId}" w:history="1">${rRun(text, {
      color: "315EF5",
      underline: true,
      size,
    })}</w:hyperlink>`
  }

  const p = (
    runs: string,
    opts?: { spaceBefore?: number; spaceAfter?: number; borderBottom?: boolean; indentLeft?: number }
  ) => {
    const spacing = `<w:spacing w:before="${opts?.spaceBefore ?? 0}" w:after="${opts?.spaceAfter ?? 60}"/>`
    const border = opts?.borderBottom
      ? `<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="3" w:color="D4D4D0"/></w:pBdr>`
      : ""
    const ind = opts?.indentLeft ? `<w:ind w:left="${opts.indentLeft}"/>` : ""
    return `<w:p><w:pPr>${spacing}${border}${ind}</w:pPr>${runs}</w:p>`
  }

  const sectionHeading = (title: string) =>
    p(rRun(title.toUpperCase(), { bold: true, size: 19, color: "315EF5" }), {
      spaceBefore: 160,
      spaceAfter: 70,
      borderBottom: true,
    })

  const bullet = (text: string) =>
    p(rRun(`•  ${text}`, { size: 19, color: "404040" }), {
      spaceAfter: 35,
      indentLeft: 180,
    })

  const bodyParagraphs: string[] = [
    // Name & Title
    p(rRun("Akhilesh Kumar Yadav", { bold: true, size: 34, color: "171717" }), {
      spaceAfter: 30,
    }),
    p(rRun("Full Stack AI Developer  ·  Lucknow, India", { size: 21, color: "315EF5", bold: true }), {
      spaceAfter: 50,
    }),
    p(
      [
        rLink("akhilyadawa@gmail.com", "mailto:akhilyadawa@gmail.com", 18),
        rRun("  ·  +91 8948890610  ·  ", { size: 18, color: "525252" }),
        rLink("GitHub", "https://github.com/AkhilllYadav02", 18),
        rRun("  ·  ", { size: 18, color: "525252" }),
        rLink("LinkedIn", "https://www.linkedin.com/in/akhilesh-yadav-61501b1b2/", 18),
        rRun("  ·  ", { size: 18, color: "525252" }),
        rLink("LeetCode", "https://leetcode.com/u/akhilyadawa/", 18),
      ].join(""),
      { spaceAfter: 80, borderBottom: true }
    ),

    // Summary
    sectionHeading("Summary"),
    p(
      rRun(
        "Full Stack AI Developer experienced in building production full-stack web applications with React, Next.js, NestJS, Node.js, and PostgreSQL, and integrating Generative AI systems—including LLMs, Retrieval-Augmented Generation (RAG), Vector Databases, LangChain, and LangGraph—into reliable products.",
        { size: 19, color: "262626" }
      ),
      { spaceAfter: 60 }
    ),

    // Experience
    sectionHeading("Experience"),
    p(
      [
        rRun("Full Stack Developer — Vatsin Certification Pvt. Ltd.", { bold: true, size: 20 }),
        rRun("   |   Nov 2025 – Present · India", { size: 18, color: "666666" }),
      ].join(""),
      { spaceBefore: 40, spaceAfter: 35 }
    ),
    bullet("Developed and maintained a full-stack CRM platform with role-based dashboards across multiple user types."),
    bullet("Implemented secure authentication, authorization, and document management & sharing with RBAC."),
    bullet("Built RESTful APIs and handled deployment, testing, debugging, and performance optimization."),

    p(
      [
        rRun("Full Stack Developer — Redcube Digital Media Pvt. Ltd.", { bold: true, size: 20 }),
        rRun("   |   Jan 2025 – Aug 2025 · New Delhi", { size: 18, color: "666666" }),
      ].join(""),
      { spaceBefore: 90, spaceAfter: 35 }
    ),
    bullet("Engineered a scalable Influencer Management System using Next.js, NestJS, and PostgreSQL."),
    bullet("Built RESTful APIs, JWT authentication, and multi-role RBAC access controls."),
    bullet("Optimized relational schema design and SQL query performance for campaign reporting."),

    p(
      [
        rRun("App Developer Intern — Wemonde", { bold: true, size: 20 }),
        rRun("   |   Jul 2023 – Sep 2023 · New Delhi", { size: 18, color: "666666" }),
      ].join(""),
      { spaceBefore: 90, spaceAfter: 35 }
    ),
    bullet("Developed Android applications in Java and XML integrated with Firebase Authentication and Realtime Database."),

    // Selected Projects
    sectionHeading("Selected Projects"),
    p(
      [
        rRun("RelioFlow ", { bold: true, size: 20 }),
        rRun("(Live) — ", { size: 18, color: "666666" }),
        rLink("https://relioflow.sbs", "https://relioflow.sbs", 18),
      ].join(""),
      { spaceBefore: 40, spaceAfter: 25 }
    ),
    p(
      rRun(
        "AI CRM, website builder, and customer chatbot platform for Indian businesses—unifying AI site generation, enquiry capture, and lead follow-ups. [Next.js · TypeScript · Node.js · PostgreSQL]",
        { size: 19, color: "404040" }
      ),
      { spaceAfter: 60, indentLeft: 180 }
    ),

    p(
      [
        rRun("EduWala ", { bold: true, size: 20 }),
        rRun("(Live) — ", { size: 18, color: "666666" }),
        rLink("https://eduwala.in", "https://eduwala.in", 18),
      ].join(""),
      { spaceBefore: 40, spaceAfter: 25 }
    ),
    p(
      rRun(
        "Career clarity & admissions platform for MS, MBA & Tech roles featuring Next.js portals, NestJS RBAC CRM, and FastAPI + LangGraph RAG guidance. [Next.js · NestJS · PostgreSQL · Prisma · FastAPI · LangGraph]",
        { size: 19, color: "404040" }
      ),
      { spaceAfter: 60, indentLeft: 180 }
    ),

    p(
      [
        rRun("PharmaComply AI ", { bold: true, size: 20 }),
        rRun("(Open Source) — ", { size: 18, color: "666666" }),
        rLink(
          "github.com/AkhilllYadav02/PharmaComply_AI",
          "https://github.com/AkhilllYadav02/PharmaComply_AI",
          18
        ),
      ].join(""),
      { spaceBefore: 40, spaceAfter: 25 }
    ),
    p(
      rRun(
        "Open-source AI-powered pharmaceutical complaint management workspace with IMAP/document intake, RBAC, LangGraph + Groq extraction, triage, CAPA drafts, and human-in-the-loop review. [React 19 · TypeScript · Redux · FastAPI · PostgreSQL · LangGraph · Groq]",
        { size: 19, color: "404040" }
      ),
      { spaceAfter: 60, indentLeft: 180 }
    ),

    p(
      [
        rRun("UK Financial RAG ", { bold: true, size: 20 }),
        rRun("(Completed) — ", { size: 18, color: "666666" }),
        rLink("github.com/AkhilllYadav02/UK_Financial_RAG", "https://github.com/AkhilllYadav02/UK_Financial_RAG", 18),
      ].join(""),
      { spaceBefore: 40, spaceAfter: 25 }
    ),
    p(
      rRun(
        "Retrieval-Augmented Generation pipeline built for semantic querying and grounded Q&A over UK financial documents. [Python · RAG · Embeddings · Vector Search · LLMs]",
        { size: 19, color: "404040" }
      ),
      { spaceAfter: 60, indentLeft: 180 }
    ),

    p(
      [
        rRun("AI-Powered Customer Complaint Management System ", { bold: true, size: 20 }),
        rRun("(In Progress) — ", { size: 18, color: "666666" }),
        rLink(
          "github.com/AkhilllYadav02/AI-Powered-Customer-Complaint-Management-System",
          "https://github.com/AkhilllYadav02/AI-Powered-Customer-Complaint-Management-System",
          18
        ),
      ].join(""),
      { spaceBefore: 40, spaceAfter: 25 }
    ),
    p(
      rRun(
        "Full-stack complaint intake, PDF/DOCX parsing (PyMuPDF), LangGraph + Groq triage, and real-time WebSocket tracking. [React 19 · TypeScript · Redux · FastAPI · PostgreSQL · LangGraph · Groq]",
        { size: 19, color: "404040" }
      ),
      { spaceAfter: 60, indentLeft: 180 }
    ),

    p(
      [
        rRun("Advanced Sentiment Analysis of Product Reviews ", { bold: true, size: 20 }),
        rRun("(Completed) — ", { size: 18, color: "666666" }),
        rLink(
          "github.com/AkhilllYadav02/Advanced-Sentiment-Analysis-of-Product-Reviews-main",
          "https://github.com/AkhilllYadav02/Advanced-Sentiment-Analysis-of-Product-Reviews-main",
          18
        ),
      ].join(""),
      { spaceBefore: 40, spaceAfter: 25 }
    ),
    p(
      rRun(
        "Comparative evaluation of ML & deep learning models on Amazon Fine Food Reviews (TF-IDF, Word2Vec, BERT embeddings); BERT and SVM achieved ~93% accuracy. [Python · PyTorch · BERT · LSTM · SVM · XGBoost · Scikit-learn]",
        { size: 19, color: "404040" }
      ),
      { spaceAfter: 60, indentLeft: 180 }
    ),

    p(
      [
        rRun("DataVerbit ", { bold: true, size: 20 }),
        rRun("(In Development)", { size: 18, color: "666666" }),
      ].join(""),
      { spaceBefore: 40, spaceAfter: 25 }
    ),
    p(
      rRun(
        "API-first data-labeling infrastructure architecture for dataset ingestion, consensus validation, and training corpus exports. [Python · REST APIs · PostgreSQL · Task Queues]",
        { size: 19, color: "404040" }
      ),
      { spaceAfter: 60, indentLeft: 180 }
    ),

    // Technical Skills
    sectionHeading("Technical Skills"),
    p([rRun("Languages: ", { bold: true, size: 19 }), rRun("Python, JavaScript, TypeScript, SQL", { size: 19, color: "404040" })].join(""), { spaceAfter: 30 }),
    p([rRun("Frontend & Backend: ", { bold: true, size: 19 }), rRun("React, Next.js, Tailwind CSS, Node.js, NestJS, FastAPI, REST APIs", { size: 19, color: "404040" })].join(""), { spaceAfter: 30 }),
    p([rRun("Databases & AI: ", { bold: true, size: 19 }), rRun("PostgreSQL, Prisma, Vector Stores, TensorFlow, Keras, Scikit-learn, BERT, LLMs, RAG, AI Agents, LangChain, LangGraph", { size: 19, color: "404040" })].join(""), { spaceAfter: 30 }),
    p([rRun("Engineering: ", { bold: true, size: 19 }), rRun("Git, Deployment, JWT Authentication, RBAC", { size: 19, color: "404040" })].join(""), { spaceAfter: 60 }),

    // Education & Certifications
    sectionHeading("Education & Certifications"),
    p(
      [
        rRun("AI / ML for Industries — IIT Delhi (CEP), 2024–2025  ·  ", { size: 19 }),
        rLink("Verify Certificate", "https://ceppay.iitd.ac.in/certificate/verification/70a190719265f16f4927fbe2bda6f21e", 18),
      ].join(""),
      { spaceAfter: 35 }
    ),
    p(
      rRun("B.Tech in Computer Science & Engineering — Dr. APJ Abdul Kalam Technical University (AKTU), 2020–2024", {
        size: 19,
      }),
      { spaceAfter: 35 }
    ),
    p(
      [
        rRun("IBM AI Developer Professional Certificate — Coursera, 2024  ·  ", { size: 19 }),
        rLink("Verify Certificate", "https://coursera.org/verify/professional-cert/IBM-AI-DEVELOPER", 18),
      ].join(""),
      { spaceAfter: 35 }
    ),
    p(
      rRun("Problem Solving: 74+ DSA & SQL problems solved across LeetCode & HackerRank.", {
        size: 18,
        color: "525252",
      }),
      { spaceAfter: 20 }
    ),
  ]

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:body>
    ${bodyParagraphs.join("\n    ")}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="720" w:right="840" w:bottom="720" w:left="840" w:header="400" w:footer="400" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`

  const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${links
    .map(
      (link) =>
        `<Relationship Id="${link.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${escapeXml(link.url)}" TargetMode="External"/>`
    )
    .join("\n  ")}
</Relationships>`

  const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`

  const encoder = new TextEncoder()
  return buildZip([
    { name: "[Content_Types].xml", data: encoder.encode(contentTypesXml) },
    { name: "_rels/.rels", data: encoder.encode(rootRelsXml) },
    { name: "word/document.xml", data: encoder.encode(documentXml) },
    { name: "word/_rels/document.xml.rels", data: encoder.encode(relsXml) },
  ])
}

export function downloadResumeDocx(): void {
  const bytes = buildResumeDocxBytes()
  const blob = new Blob([bytes.buffer as ArrayBuffer], {
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = "Akhilesh_Kumar_Yadav_Resume.docx"
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
