"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, User2, Code2, Briefcase, GraduationCap } from "lucide-react";
import { ChatMessage } from "./chat-message";
import { SystemLogs } from "./system-logs";
import { ChatResponse, processChatInput, suggestedPrompts } from "@/lib/chat-rules";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { ParticlesBg } from "@/components/interactive/particles-bg";
import { useMousePosition } from "@/lib/use-mouse-position";
import { audio } from "@/lib/audio";

export function ChatLayout() {
  const [messages, setMessages] = useState<ChatResponse[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const mouse = useMousePosition();

  const parallaxStyle = {
    transform: `perspective(1000px) rotateX(${mouse.normalizedY * -1.5}deg) rotateY(${mouse.normalizedX * 1.5}deg)`,
    transition: "transform 0.1s ease-out",
  };

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    audio.playSendSound();

    // Add user message
    const userMsg: ChatResponse = {
      id: Date.now().toString(),
      role: "user",
      content: text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = processChatInput(text);
      setMessages((prev) => [
        ...prev,
        {
          ...botResponse,
          id: (Date.now() + 1).toString(),
        },
      ]);
      setIsTyping(false);
    }, 800); // slightly longer for more realistic feel
  };

  const isInitialState = messages.length === 0;

  return (
    <div className="flex flex-col h-screen w-full bg-background relative overflow-hidden">
      <ParticlesBg />
      {/* Tech Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px] pointer-events-none"></div>

      <div className="flex flex-col h-full w-full relative z-10 origin-center" style={parallaxStyle}>
        <SystemLogs />

      {/* Premium Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b bg-background/70 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 z-20 sticky top-0 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full overflow-hidden shadow-lg shadow-primary/20 ring-2 ring-primary/20">
            <img src="/images/akhilesh-photo.png" alt="Akhilesh" className="h-full w-full object-cover" />
          </div>
          <div>
            <h1 className="text-base font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              Akhilesh AI
            </h1>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <p className="text-xs text-muted-foreground font-medium">Online</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-6 relative scroll-smooth" ref={scrollRef}>
        <div className="flex flex-col gap-6 max-w-5xl mx-auto w-full">
          
          {/* Empty State Hero */}
          {isInitialState && (
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="h-24 w-24 rounded-full overflow-hidden mb-6 ring-4 ring-primary/20 shadow-xl">
                <img src="/images/akhilesh-photo.png" alt="Akhilesh" className="h-full w-full object-cover" />
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight mb-3">
                Talk to Akhilesh
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto mb-10 text-lg">
                I'm an interactive AI portfolio. Ask me about my experience, projects, or technical skills.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl">
                {[
                  { icon: Code2, text: "What projects have you built?" },
                  { icon: Briefcase, text: "Show my experience" },
                  { icon: User2, text: "Why should I hire you?" },
                  { icon: GraduationCap, text: "Tell me your journey" }
                ].map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(prompt.text)}
                    className="flex flex-col items-start gap-2 p-4 rounded-xl border bg-card hover:bg-accent hover:text-accent-foreground transition-all duration-300 text-left shadow-sm hover:shadow-md group"
                  >
                    <prompt.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="font-medium text-sm">{prompt.text}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-center gap-4 py-4 animate-in fade-in">
              <div className="h-9 w-9 rounded-full overflow-hidden ring-2 ring-primary/20 shrink-0">
                <img src="/images/akhilesh-photo.png" alt="Akhilesh" className="h-full w-full object-cover" />
              </div>
              <div className="bg-muted/50 rounded-2xl px-4 py-4 flex items-center gap-1.5 w-fit">
                <div className="h-1.5 w-1.5 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="h-1.5 w-1.5 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="h-1.5 w-1.5 bg-primary/60 rounded-full animate-bounce"></div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 bg-background/80 backdrop-blur-xl border-t relative z-20">
        <div className="max-w-5xl mx-auto">
          {/* Mini Prompts when chatting */}
          {!isInitialState && (
            <div className="flex flex-wrap gap-2 mb-4 animate-in fade-in">
              {suggestedPrompts.map((prompt) => (
                <Button
                  key={prompt}
                  variant="outline"
                  size="sm"
                  className="rounded-full text-xs bg-background/50 hover:bg-muted"
                  onClick={() => handleSend(prompt)}
                >
                  {prompt}
                </Button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="flex items-center gap-2 relative group"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything..."
              className={cn(
                "rounded-full pl-6 pr-12 py-7 text-base shadow-sm transition-all duration-300",
                "bg-muted/30 border-muted-foreground/20 hover:border-primary/30",
                "focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary/50"
              )}
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-2 h-10 w-10 rounded-full shadow-sm group-focus-within:bg-primary transition-all duration-300"
              disabled={!input.trim() || isTyping}
            >
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </div>
      </div>
      </div>
    </div>
  );
}
