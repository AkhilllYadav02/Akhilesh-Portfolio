import React, { ReactNode } from "react";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Education } from "@/components/education";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Certificates } from "@/components/certificates";
import { SkillsChart } from "@/components/interactive/skills-chart";
import { ArchitectureDiagram } from "@/components/interactive/architecture";
import { pushLog } from "@/components/chat/system-logs";

export type ChatResponse = {
  id: string;
  role: "user" | "bot";
  content: string;
  component?: ReactNode;
};

// A simple rule engine that maps keywords to specific responses
export function processChatInput(input: string): Omit<ChatResponse, "id"> {
  const normalizedInput = input.toLowerCase().trim();
  
  pushLog(`Analyzing user intent for: "${input.substring(0, 20)}${input.length > 20 ? '...' : ''}"`, "info");

  // Keyword mapping
  if (
    normalizedInput.includes("project") ||
    normalizedInput.includes("built") ||
    normalizedInput.includes("portfolio") ||
    normalizedInput.includes("work")
  ) {
    pushLog("Intent matched: VIEW_PROJECTS", "success");
    pushLog("Mounting component: <Projects />", "info");
    return {
      role: "bot",
      content: "Here are some of the key projects I've built. I enjoy working on full-stack applications with Next.js and NestJS.",
      component: <Projects />,
    };
  }

  if (
    normalizedInput.includes("experience") ||
    normalizedInput.includes("work history") ||
    normalizedInput.includes("job") ||
    normalizedInput.includes("internship") ||
    normalizedInput.includes("resume")
  ) {
    pushLog("Intent matched: VIEW_EXPERIENCE", "success");
    pushLog("Mounting component: <Experience />", "info");
    return {
      role: "bot",
      content: "Here is a summary of my professional experience.",
      component: <Experience />,
    };
  }

  if (
    normalizedInput.includes("skill") ||
    normalizedInput.includes("tech stack") ||
    normalizedInput.includes("technology") ||
    normalizedInput.includes("tools") ||
    normalizedInput.includes("stack")
  ) {
    pushLog("Intent matched: VIEW_SKILLS", "success");
    pushLog("Mounting component: <SkillsChart />", "info");
    return {
      role: "bot",
      content: "I specialize in the modern web stack. Here is a quantitative breakdown of my technical expertise.",
      component: <SkillsChart />,
    };
  }

  if (
    normalizedInput.includes("education") ||
    normalizedInput.includes("college") ||
    normalizedInput.includes("university") ||
    normalizedInput.includes("study") ||
    normalizedInput.includes("degree")
  ) {
    pushLog("Intent matched: VIEW_EDUCATION", "success");
    pushLog("Mounting component: <Education />", "info");
    return {
      role: "bot",
      content: "Here is my educational background.",
      component: <Education />,
    };
  }

  if (
    normalizedInput.includes("about") ||
    normalizedInput.includes("who are you") ||
    normalizedInput.includes("introduce") ||
    normalizedInput.includes("journey")
  ) {
    pushLog("Intent matched: VIEW_ABOUT", "success");
    pushLog("Mounting component: <About />", "info");
    return {
      role: "bot",
      content: "I'm a full-stack developer passionate about building scalable web applications. Here's a bit more about me.",
      component: <About />,
    };
  }

  if (
    normalizedInput.includes("contact") ||
    normalizedInput.includes("hire") ||
    normalizedInput.includes("email") ||
    normalizedInput.includes("book") ||
    normalizedInput.includes("meeting")
  ) {
    pushLog("Intent matched: VIEW_CONTACT", "success");
    pushLog("Mounting component: <Contact />", "info");
    return {
      role: "bot",
      content: "I'm always open to discussing new opportunities or interesting projects. Feel free to reach out!",
      component: <Contact />,
    };
  }

  if (
    normalizedInput.includes("certificate") ||
    normalizedInput.includes("certification") ||
    normalizedInput.includes("achievements") ||
    normalizedInput.includes("course")
  ) {
    pushLog("Intent matched: VIEW_CERTIFICATES", "success");
    pushLog("Mounting component: <Certificates />", "info");
    return {
      role: "bot",
      content: "Here are some of the professional certifications I have earned.",
      component: <Certificates />,
    };
  }
  
  if (
    normalizedInput.includes("architecture") ||
    normalizedInput.includes("system") ||
    normalizedInput.includes("diagram")
  ) {
    pushLog("Intent matched: VIEW_ARCHITECTURE", "success");
    return {
      role: "bot",
      content: "Here is the high-level architecture diagram for the Eduwala platform.",
      component: <ArchitectureDiagram />,
    };
  }

  if (
    normalizedInput.includes("eduwala") 
  ) {
    pushLog("Intent matched: QUERY_SPECIFIC_PROJECT (Eduwala)", "success");
    pushLog("Fetching project details...", "info");
    return {
      role: "bot",
      content: "Eduwala is an AI-powered admission counselling platform I built using Next.js, NestJS, and PostgreSQL. It features a CRM, lead management, and payment automation.",
      // Later we can add a specific Architecture component here
      component: <Projects />,
    };
  }

  if (
    normalizedInput.includes("why should i hire you") ||
    normalizedInput.includes("why hire you") ||
    normalizedInput.includes("hire you") ||
    normalizedInput.includes("what makes you stand out")
  ) {
    pushLog("Intent matched: WHY_HIRE_ME", "success");
    pushLog("Mounting component: <About />", "info");
    return {
      role: "bot",
      content: "You should hire me because I bring a strong blend of traditional full-stack development (React, Node, PostgreSQL) and cutting-edge GenAI expertise (LLMs, RAG, Vector DBs). I don't just write code; I build scalable, intelligent solutions that solve real business problems, as demonstrated by my work on platforms like Eduwala. Plus, I'm constantly learning and solving complex problems—I've tackled 74+ algorithmic challenges and built over 8 AI/ML projects.",
      component: <About />,
    };
  }

  // Fallback response for unhandled inputs
  pushLog("No specific intent matched. Using fallback response.", "warning");
  return {
    role: "bot",
    content: "I'm the digital version of Akhilesh! You can ask me to show my **projects**, explain my **skills**, detail my **experience**, or how to **contact** me.",
  };
}

export const suggestedPrompts = [
  "Show my architecture",
  "Show my tech stack",
  "What projects have you built?",
  "Tell me your journey",
  "Show my experience",
  "Contact me",
];
