"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowUpRight, ArrowDownToLine, Check, Copy, Loader2 } from "lucide-react"
import emailjs from "@emailjs/browser"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [showForm, setShowForm] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("akhilyadawa@gmail.com")
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Clipboard may be unavailable
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      await emailjs.send(
        "service_idrbhb4",
        "template_yr3653e",
        {
          from_name: formData.name,
          reply_to: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        {
          publicKey: "kCLki2Ie3Fe0k4MEL",
        }
      )

      setSubmitStatus("success")
      setFormData({ name: "", email: "", subject: "", message: "" })
    } catch (error: any) {
      console.error("EmailJS Error:", error?.text || error?.message || error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-16 sm:py-20 border-t border-border">
      <div className="editorial-container">
        <div className="max-w-xl">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
            Have an interesting engineering problem? Let&apos;s talk.
          </h2>
          <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
            Reach out directly for Software Engineer, Generative AI, or LLM/RAG roles and
            product builds.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <span className="inline-flex items-center gap-2">
              <a
                href="mailto:akhilyadawa@gmail.com"
                className="font-medium text-foreground underline underline-offset-4 decoration-border hover:decoration-primary transition-colors"
              >
                akhilyadawa@gmail.com
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </span>

            <a
              href="https://www.linkedin.com/in/akhilesh-yadav-61501b1b2/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href="https://github.com/AkhilllYadav02"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <Link
              href="/resume"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              Resume
              <ArrowDownToLine className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setShowForm(!showForm)}
              className="font-mono text-xs text-primary hover:underline"
            >
              {showForm ? "Close form −" : "Send message +"}
            </button>
          </div>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-8 pt-6 border-t border-border max-w-xl space-y-4"
          >
            {submitStatus === "success" && (
              <p className="text-sm text-emerald-700">
                Message sent. I will get back to you shortly.
              </p>
            )}
            {submitStatus === "error" && (
              <p className="text-sm text-red-600">
                Could not send message. Please email akhilyadawa@gmail.com directly.
              </p>
            )}

            <div className="grid sm:grid-cols-2 gap-3">
              <Input
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                required
                disabled={isSubmitting}
                className="bg-card"
              />
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                required
                disabled={isSubmitting}
                className="bg-card"
              />
            </div>

            <Input
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
              required
              disabled={isSubmitting}
              className="bg-card"
            />

            <Textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message"
              rows={4}
              required
              disabled={isSubmitting}
              className="bg-card"
            />

            <Button type="submit" size="sm" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 mr-2 animate-spin" />
                  Sending
                </>
              ) : (
                "Send message"
              )}
            </Button>
          </form>
        )}
      </div>
    </section>
  )
}
