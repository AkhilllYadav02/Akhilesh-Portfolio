import React, { useState, useEffect } from "react"
import { ChatResponse } from "@/lib/chat-rules"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { Bot, User2 } from "lucide-react"
import { audio } from "@/lib/audio"

interface ChatMessageProps {
  message: ChatResponse
}

function parseBold(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-primary">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return part
  })
}

function TypewriterText({ text, isBot }: { text: string; isBot: boolean }) {
  const [displayed, setDisplayed] = useState(isBot ? "" : text)

  useEffect(() => {
    if (!isBot) return

    const words = text.split(" ")
    let i = 0
    const interval = setInterval(() => {
      i += 2
      setDisplayed(words.slice(0, i).join(" "))

      if (i >= words.length) {
        clearInterval(interval)
        setDisplayed(text)
        audio.playReceiveSound()
      }
    }, 35)

    return () => clearInterval(interval)
  }, [text, isBot])

  return <>{parseBold(displayed)}</>
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isBot = message.role === "bot"

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-3 py-1.5 animate-in fade-in slide-in-from-bottom-2 duration-300",
        isBot ? "items-start" : "items-end"
      )}
    >
      <div
        className={cn(
          "flex w-full max-w-4xl gap-3.5",
          isBot ? "flex-row" : "flex-row-reverse justify-start"
        )}
      >
        <Avatar
          className={cn(
            "h-8 w-8 shrink-0 mt-1 shadow-sm",
            isBot ? "ring-2 ring-primary/20" : ""
          )}
        >
          {isBot ? (
            <>
              <AvatarImage src="/images/akhilesh-linkedin.jpg" className="object-cover" />
              <AvatarFallback className="bg-primary text-primary-foreground">
                <Bot className="h-4 w-4" />
              </AvatarFallback>
            </>
          ) : (
            <AvatarFallback className="bg-muted border text-muted-foreground">
              <User2 className="h-4 w-4" />
            </AvatarFallback>
          )}
        </Avatar>

        <div
          className={cn(
            "flex flex-col gap-3 min-w-0",
            isBot ? "flex-1" : "max-w-[80%] sm:max-w-[70%]"
          )}
        >
          <div
            className={cn(
              "rounded-2xl px-4 py-3 text-sm sm:text-[15px] leading-relaxed shadow-sm w-fit",
              isBot
                ? "bg-card border border-border text-card-foreground rounded-tl-sm"
                : "bg-primary text-primary-foreground rounded-tr-sm ml-auto"
            )}
          >
            <p className="whitespace-pre-wrap">
              <TypewriterText text={message.content} isBot={isBot} />
            </p>
          </div>

          {message.component && (
            <div className="w-full rounded-2xl border border-border bg-card/90 p-3 sm:p-4 shadow-sm animate-in fade-in duration-500">
              {message.component}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
