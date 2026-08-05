"use client";

import React from "react";
import { User, MessageSquareText, Server, Database, CreditCard, Users, Headset, ArrowRight, ArrowDown } from "lucide-react";

export function ArchitectureDiagram() {
  const nodes = [
    { id: "student", label: "Student", icon: User, color: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
    { id: "ai", label: "AI Chat", icon: MessageSquareText, color: "bg-purple-500/10 text-purple-500 border-purple-500/20" },
    { id: "backend", label: "NestJS Backend", icon: Server, color: "bg-red-500/10 text-red-500 border-red-500/20" },
    { id: "db", label: "PostgreSQL", icon: Database, color: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20" },
    { id: "payment", label: "Payment Gateway", icon: CreditCard, color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" },
    { id: "crm", label: "Internal CRM", icon: Users, color: "bg-orange-500/10 text-orange-500 border-orange-500/20" },
    { id: "counsellor", label: "Counsellor", icon: Headset, color: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20" },
  ];

  return (
    <div className="w-full p-6 bg-background rounded-xl border border-border/50">
      <div className="mb-6">
        <h3 className="text-lg font-bold mb-1">Eduwala Architecture</h3>
        <p className="text-sm text-muted-foreground">High-level data flow and system components.</p>
      </div>

      <div className="flex flex-col items-center max-w-sm mx-auto w-full relative">
        {nodes.map((node, index) => (
          <React.Fragment key={node.id}>
            {/* Node */}
            <div className={`flex items-center gap-4 w-full p-4 rounded-xl border shadow-sm backdrop-blur-sm relative z-10 transition-transform hover:scale-105 duration-300 ${node.color}`}>
              <div className="p-2 bg-background rounded-lg shadow-sm border border-border/30">
                <node.icon className="h-6 w-6" />
              </div>
              <span className="font-semibold">{node.label}</span>
            </div>
            
            {/* Edge */}
            {index < nodes.length - 1 && (
              <div className="h-8 w-full flex justify-center items-center opacity-50 relative z-0">
                <div className="w-0.5 h-full bg-border absolute"></div>
                <ArrowDown className="h-4 w-4 text-muted-foreground bg-background z-10" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
