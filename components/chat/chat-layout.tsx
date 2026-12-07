"use client"

import React, { useState, useRef, useEffect } from "react"
import {
  Send,
  User2,
  Code2,
  Briefcase,
  GraduationCap,
  RotateCcw,
  Layers,
} from "lucide-react"
import { ChatMessage } from "./chat-message"
import { SystemLogs } from "./system-logs"
import {
  ChatResponse,
  processChatInput,
  suggestedPrompts,
} from "@/lib/chat-rules"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { audio } from "@/lib/audio"

export function ChatLayout() {
  const [messages, setMessages] = useState<ChatResponse[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const handleSend = (text: string) => {
    if (!text.trim() || isTyping) return

    audio.playSendSound()

    const userMsg: ChatResponse = {
      id: Date.now().toString(),
      role: "user",
      content: text,
    }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setIsTyping(true)

    setTimeout(() => {
      const botResponse = processChatInput(text)
      setMessages((prev) => [
        ...prev,
        {
          ...botResponse,
          id: (Date.now() + 1).toString(),
        },
      ])
      setIsTyping(false)
    }, 500)
  }

  const isInitialState = messages.length === 0

  return (
    <div className="flex flex-col h-screen w-full bg-background relative overflow-hidden pt-16">
      <SystemLogs />

      {/* Sub-header for Chat Context */}
      <div className="border-b border-border/70 bg-card/60 backdrop-blur-md z-10">
        <div className="section-container py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full overflow-hidden ring-2 ring-primary/20 shrink-0">
              <img
                src="/images/akhilesh-linkedin.jpg"
                alt="Akhilesh"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <div className="text-sm font-bold text-foreground">
                Akhilesh AI Assistant
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>Interactive Portfolio Mode</span>
              </div>
            </div>
          </div>

          {!isInitialState && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMessages([])}
              className="text-xs text-muted-foreground hover:text-foreground gap-1.5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Chat
            </Button>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div
        className="flex-1 overflow-y-auto px-4 py-8 sm:px-6 relative z-10 scroll-smooth"
        ref={scrollRef}
      >
        <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full">
          {isInitialState && (
            <div className="flex flex-col items-center justify-center min-h-[52vh] text-center py-6">
              <div className="h-20 w-20 rounded-2xl overflow-hidden mb-5 ring-2 ring-primary/20 shadow-lg">
                <img
                  src="/images/akhilesh-linkedin.jpg"
                  alt="Akhilesh"
                  className="h-full w-full object-cover"
                />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-2">
                Ask Akhilesh AI
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto mb-8 text-sm sm:text-base">
                Query my projects, system architecture, engineering experience, or technical stack interactively.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl">
                {[
                  { icon: Code2, text: "What projects have you built?" },
                  { icon: Briefcase, text: "Show my experience" },
                  { icon: Layers, text: "Show Eduwala architecture" },
                  { icon: User2, text: "Why should I hire you?" },
                  { icon: GraduationCap, text: "Show my education & certificates" },
                ].slice(0, 4).map((prompt) => (
                  <button
                    key={prompt.text}
                    type="button"
                    onClick={() => handleSend(prompt.text)}
                    className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:bg-accent hover:border-primary/40 transition-all text-left shadow-sm group"
                  >
                    <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <prompt.icon className="h-4 w-4" />
                    </div>
                    <span className="font-medium text-sm text-foreground">
                      {prompt.text}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}

          {isTyping && (
            <div className="flex items-center gap-3.5 py-2">
              <div className="h-8 w-8 rounded-full overflow-hidden ring-2 ring-primary/20 shrink-0">
                <img
                  src="/images/akhilesh-linkedin.jpg"
                  alt="Akhilesh"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="bg-card border border-border rounded-2xl px-4 py-3 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 bg-primary/60 rounded-full animate-bounce" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 bg-background/90 backdrop-blur-xl border-t border-border relative z-20">
        <div className="max-w-4xl mx-auto">
          {!isInitialState && (
            <div className="flex flex-wrap gap-2 mb-3">
              {suggestedPrompts.map((prompt) => (
                <Button
                  key={prompt}
                  variant="outline"
                  size="sm"
                  className="rounded-full text-xs h-7 px-3"
                  onClick={() => handleSend(prompt)}
                >
                  {prompt}
                </Button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSend(input)
            }}
            className="flex items-center gap-2 relative"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, experience, skills, or contact..."
              className={cn(
                "rounded-full pl-5 pr-12 py-6 text-sm sm:text-base shadow-sm",
                "bg-card border-border focus-visible:ring-2 focus-visible:ring-primary/25"
              )}
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-1.5 h-9 w-9 rounded-full"
              disabled={!input.trim() || isTyping}
            >
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
