"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Send,
} from "lucide-react"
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
    <section id="contact" className="py-12 sm:py-16 border-t border-border">
      <div className="editorial-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Details & Links */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                Have an interesting engineering problem? Let&apos;s talk.
              </h2>
              <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                Reach out for Full Stack AI Developer, Generative AI, or LLM/RAG roles and
                product builds.
              </p>
            </div>

            <dl className="divide-y divide-border border-y border-border text-sm">
              <div className="py-3 flex items-center justify-between gap-3">
                <dt className="font-mono text-xs text-muted-foreground shrink-0">
                  Email
                </dt>
                <dd className="flex items-center gap-2 min-w-0">
                  <a
                    href="mailto:akhilyadawa@gmail.com"
                    className="font-medium text-foreground underline underline-offset-4 decoration-border hover:decoration-primary transition-colors truncate"
                  >
                    akhilyadawa@gmail.com
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-1 text-muted-foreground hover:text-foreground transition-colors shrink-0"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </dd>
              </div>

              <div className="py-3 flex items-center justify-between gap-3">
                <dt className="font-mono text-xs text-muted-foreground shrink-0">
                  Location
                </dt>
                <dd className="text-foreground">Lucknow, India</dd>
              </div>

              <div className="py-3 flex items-center justify-between gap-3">
                <dt className="font-mono text-xs text-muted-foreground shrink-0">
                  Profiles
                </dt>
                <dd className="flex flex-wrap items-center justify-end gap-4">
                  <a
                    href="https://www.linkedin.com/in/akhilesh-yadav-61501b1b2/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://github.com/AkhilllYadav02"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-muted-foreground hover:text-foreground transition-colors"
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
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Structured Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-border bg-card p-5 sm:p-6 space-y-4"
            >
              {submitStatus === "success" && (
                <div className="p-3 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Message sent. I will get back to you shortly.</span>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="p-3 rounded-md bg-red-50 border border-red-200 text-red-700 text-sm">
                  Could not send message. Please email{" "}
                  <a href="mailto:akhilyadawa@gmail.com" className="underline">
                    akhilyadawa@gmail.com
                  </a>{" "}
                  directly.
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-muted-foreground"
                  >
                    Name
                  </label>
                  <Input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    disabled={isSubmitting}
                    className="bg-background"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-muted-foreground"
                  >
                    Email
                  </label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    required
                    disabled={isSubmitting}
                    className="bg-background"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs text-muted-foreground"
                >
                  Subject
                </label>
                <Input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Role opportunity, AI/RAG build, or project inquiry"
                  required
                  disabled={isSubmitting}
                  className="bg-background"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-muted-foreground"
                >
                  Message
                </label>
                <Textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share a brief overview of the role, problem, or timeline..."
                  rows={4}
                  required
                  disabled={isSubmitting}
                  className="bg-background resize-y"
                />
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-muted-foreground">
                  Sent directly to akhilyadawa@gmail.com
                </span>
                <Button
                  type="submit"
                  size="sm"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-5"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 mr-2 animate-spin" />
                      Sending
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5 mr-2" />
                      Send message
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
