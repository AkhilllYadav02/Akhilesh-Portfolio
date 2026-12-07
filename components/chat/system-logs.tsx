"use client"

import React, { useEffect, useState } from "react"
import { Terminal, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface LogEntry {
  id: string
  time: string
  message: string
  type: "info" | "success" | "warning"
}

let logListener: ((log: LogEntry) => void) | null = null

export const pushLog = (
  message: string,
  type: "info" | "success" | "warning" = "info"
) => {
  if (logListener) {
    logListener({
      id: Math.random().toString(36).slice(2, 11),
      time: new Date().toLocaleTimeString([], {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
      message,
      type,
    })
  }
}

export function SystemLogs() {
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: "1",
      time: "00:00:00",
      message: "Akhilesh_AI Engine Initialized.",
      type: "success",
    },
    {
      id: "2",
      time: "00:00:01",
      message: "Awaiting user query...",
      type: "info",
    },
  ])
  const [isOpen, setIsOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    logListener = (log) => {
      setLogs((prev) => [...prev.slice(-14), log])
    }
    return () => {
      logListener = null
    }
  }, [])

  if (!isMounted) return null

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-4 sm:right-6 z-30 bg-card/90 backdrop-blur border border-border px-3 py-1.5 rounded-full shadow-sm hover:bg-accent text-xs font-mono text-muted-foreground hover:text-foreground flex items-center gap-2 transition-colors"
      >
        <Terminal className="h-3.5 w-3.5 text-primary" />
        <span className="hidden sm:inline">Console</span>
      </button>
    )
  }

  return (
    <div className="fixed bottom-24 right-4 sm:right-6 z-30 w-72 sm:w-80 bg-zinc-950/95 backdrop-blur-md border border-zinc-800 rounded-xl shadow-2xl overflow-hidden font-mono text-[11px] flex flex-col">
      <div className="flex items-center justify-between px-3 py-2 bg-zinc-900 border-b border-zinc-800">
        <div className="flex items-center gap-2 text-zinc-300">
          <Terminal className="h-3.5 w-3.5 text-primary" />
          <span>System Console</span>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close system console"
          className="text-zinc-500 hover:text-zinc-200 transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="p-3 h-44 overflow-y-auto flex flex-col gap-1.5 text-zinc-300">
        {logs.map((log) => (
          <div key={log.id} className="flex items-start gap-2">
            <span className="text-zinc-500 shrink-0">[{log.time}]</span>
            <span
              className={cn(
                log.type === "success" && "text-emerald-400",
                log.type === "warning" && "text-amber-400",
                log.type === "info" && "text-zinc-300"
              )}
            >
              {log.message}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
