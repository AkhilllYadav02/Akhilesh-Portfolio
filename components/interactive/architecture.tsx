"use client";

import React from "react";
import { User, MessageSquareText, Server, Database, BrainCircuit, Users, Globe, Smartphone, ChevronRight, Layers, Bot, Zap, ArrowRight, ArrowDown } from "lucide-react";

export function ArchitectureDiagram() {
  const layers = [
    {
      id: "frontend",
      title: "Frontend Layer",
      tech: "Next.js 15, Tailwind, Shadcn",
      icon: Globe,
      color: "bg-blue-500/10 border-blue-500/20 text-blue-500",
      items: ["Student Dashboard", "Admin Panel", "Public Pages"],
    },
    {
      id: "backend",
      title: "Backend API Layer",
      tech: "NestJS, Prisma, PostgreSQL",
      icon: Server,
      color: "bg-red-500/10 border-red-500/20 text-red-500",
      items: ["Core Logic", "CRM & Leads", "Payments"],
    },
    {
      id: "ai",
      title: "AI Agent Service",
      tech: "Python, FastAPI, LangGraph",
      icon: BrainCircuit,
      color: "bg-purple-500/10 border-purple-500/20 text-purple-500",
      items: ["Intent Detection", "RAG Knowledge", "LLM Routing"],
    }
  ];

  const flowSteps = [
    "Intent Detection",
    "Profile Extraction",
    "Memory Update",
    "Knowledge Retrieval (RAG)",
    "Response Generation"
  ];

  return (
    <div className="w-full p-6 md:p-8 bg-background/50 backdrop-blur-md rounded-2xl border border-border/50 shadow-xl overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 mb-8">
        <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Layers className="h-6 w-6 text-primary" />
          System Architecture
        </h3>
        <p className="text-muted-foreground">High-level design and processing flow for the Eduwala platform.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10 mb-12">
        {layers.map((layer, idx) => (
          <div key={layer.id} className="relative group">
            <div className={`h-full p-6 rounded-xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${layer.color} bg-background/80 backdrop-blur-sm`}>
              <div className="flex items-center gap-4 mb-4">
                <div className={`p-3 rounded-lg shadow-sm border ${layer.color} bg-background`}>
                  <layer.icon className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground">{layer.title}</h4>
                  <p className="text-xs font-mono opacity-80">{layer.tech}</p>
                </div>
              </div>
              
              <ul className="space-y-2 mt-4">
                {layer.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                    <div className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Connector arrows (desktop) */}
            {idx < layers.length - 1 && (
              <div className="hidden lg:flex absolute top-1/2 -right-4 translate-x-1/2 -translate-y-1/2 z-20 items-center justify-center bg-background border rounded-full p-1 shadow-sm">
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </div>
            )}
            
            {/* Connector arrows (mobile) */}
            {idx < layers.length - 1 && (
              <div className="flex lg:hidden absolute -bottom-4 left-1/2 -translate-x-1/2 translate-y-1/2 z-20 items-center justify-center bg-background border rounded-full p-1 shadow-sm">
                <ArrowDown className="h-4 w-4 text-muted-foreground" />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="relative z-10 bg-muted/30 rounded-xl p-6 border border-border/50">
        <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Zap className="h-5 w-5 text-yellow-500" />
          AI Processing Flow
        </h4>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          {flowSteps.map((step, idx) => (
            <React.Fragment key={idx}>
              <div className="flex items-center gap-3 bg-background border rounded-lg px-4 py-3 shadow-sm w-full sm:w-auto relative group hover:border-primary/50 transition-colors">
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                  {idx + 1}
                </div>
                <span className="text-sm font-medium whitespace-nowrap">{step}</span>
              </div>
              
              {idx < flowSteps.length - 1 && (
                <>
                  <ChevronRight className="hidden sm:block h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <ArrowDown className="block sm:hidden h-5 w-5 text-muted-foreground flex-shrink-0 mx-auto w-full" />
                </>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
