import React, { useState, useEffect } from "react";
import { ChatResponse } from "@/lib/chat-rules";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Bot, User2, CodeXml } from "lucide-react";
import { audio } from "@/lib/audio";

interface ChatMessageProps {
  message: ChatResponse;
}

// Simple markdown bold parser for **text**
function parseBold(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-semibold text-primary">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function TypewriterText({ text, isBot }: { text: string; isBot: boolean }) {
  const [displayed, setDisplayed] = useState(isBot ? "" : text);

  useEffect(() => {
    if (!isBot) return;
    
    const words = text.split(" ");
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(words.slice(0, i).join(" "));
      
      if (i <= words.length) {
        audio.playTypingSound();
      }
      
      if (i >= words.length) {
        clearInterval(interval);
        audio.playReceiveSound();
      }
    }, 60); // Speed of typing words
    
    return () => clearInterval(interval);
  }, [text, isBot]);

  return <>{parseBold(displayed)}</>;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isBot = message.role === "bot";

  return (
    <div className={cn(
      "flex w-full flex-col gap-4 py-2 animate-in fade-in slide-in-from-bottom-2 duration-500", 
      isBot ? "items-start" : "items-end"
    )}>
      <div className={cn("flex max-w-[85%] sm:max-w-[75%] gap-4", isBot ? "flex-row" : "flex-row-reverse")}>
        
        <Avatar className={cn(
          "h-9 w-9 shrink-0 mt-1 shadow-sm",
          isBot ? "ring-2 ring-primary/20" : ""
        )}>
          {isBot ? (
            <>
              <AvatarImage src="/images/akhilesh-photo.png" className="object-cover" />
              <AvatarFallback className="bg-gradient-to-tr from-primary to-primary/60 text-primary-foreground">
                <Bot className="h-5 w-5" />
              </AvatarFallback>
            </>
          ) : (
            <>
              <AvatarFallback className="bg-muted border text-muted-foreground">
                <User2 className="h-5 w-5" />
              </AvatarFallback>
            </>
          )}
        </Avatar>

        <div className="flex flex-col gap-2 min-w-0">
          <div
            className={cn(
              "rounded-2xl px-5 py-3.5 text-[15px] shadow-sm leading-relaxed",
              isBot 
                ? "bg-card border text-card-foreground rounded-tl-sm" 
                : "bg-primary text-primary-foreground rounded-tr-sm"
            )}
          >
            <p className="whitespace-pre-wrap"><TypewriterText text={message.content} isBot={isBot} /></p>
          </div>
          
          {message.component && (
            <div className="mt-2 w-full animate-in fade-in zoom-in-95 duration-700 delay-150 fill-mode-both">
              <div className="rounded-xl overflow-hidden border bg-background shadow-md ring-1 ring-black/5 relative group">
                <div className="absolute top-0 right-0 bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded-bl-lg flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <CodeXml className="h-3 w-3" /> UI Rendered
                </div>
                <div className="pointer-events-auto p-2 bg-gradient-to-b from-muted/30 to-background">
                  {message.component}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
