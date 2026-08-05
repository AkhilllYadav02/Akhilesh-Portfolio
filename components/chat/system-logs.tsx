"use client";

import React, { useEffect, useState } from "react";
import { Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogEntry {
  id: string;
  time: string;
  message: string;
  type: "info" | "success" | "warning";
}

let logListener: ((log: LogEntry) => void) | null = null;

// Global function to push logs from anywhere
export const pushLog = (message: string, type: "info" | "success" | "warning" = "info") => {
  if (logListener) {
    logListener({
      id: Math.random().toString(36).substr(2, 9),
      time: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit', fractionalSecondDigits: 2 }),
      message,
      type,
    });
  }
};

export function SystemLogs() {
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: "1", time: "00:00:00.00", message: "Akhilesh_AI Engine Initialized.", type: "success" },
    { id: "2", time: "00:00:00.05", message: "Awaiting user input...", type: "info" },
  ]);
  const [isOpen, setIsOpen] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    logListener = (log) => {
      setLogs((prev) => [...prev.slice(-15), log]); // Keep last 15 logs
    };
    return () => {
      logListener = null;
    };
  }, []);

  if (!isMounted) return null;

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-4 z-50 bg-background/80 backdrop-blur border p-2 rounded-lg shadow-lg hover:bg-muted text-xs font-mono flex items-center gap-2 transition-all"
      >
        <Terminal className="h-4 w-4" />
        <span className="hidden sm:inline">System Logs</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-24 right-4 z-50 w-72 sm:w-80 bg-black/90 backdrop-blur-md border border-primary/20 rounded-lg shadow-2xl overflow-hidden font-mono text-[10px] sm:text-xs flex flex-col animate-in slide-in-from-bottom-5">
      <div className="flex items-center justify-between px-3 py-1.5 bg-zinc-900 border-b border-zinc-800">
        <div className="flex items-center gap-2 text-zinc-400">
          <Terminal className="h-3 w-3" />
          <span>System Console</span>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-zinc-300">
          ✕
        </button>
      </div>
      <div className="p-3 h-48 overflow-y-auto flex flex-col gap-1 text-zinc-300">
        {logs.map((log) => (
          <div key={log.id} className="flex items-start gap-2 animate-in fade-in">
            <span className="text-zinc-600 shrink-0">[{log.time}]</span>
            <span className={cn(
              log.type === "success" && "text-emerald-400",
              log.type === "warning" && "text-amber-400",
              log.type === "info" && "text-zinc-300"
            )}>
              {log.message}
            </span>
          </div>
        ))}
        {/* Blinking cursor */}
        <div className="flex items-start gap-2">
          <span className="text-zinc-600 shrink-0">[{new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit'})}]</span>
          <span className="w-2 h-3 bg-primary/70 animate-pulse mt-0.5"></span>
        </div>
      </div>
    </div>
  );
}
