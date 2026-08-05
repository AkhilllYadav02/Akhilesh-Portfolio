"use client";

import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Linkedin, Github, Youtube, ArrowRight } from "lucide-react"
import { useEffect, useState } from "react";

export function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden bg-background">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-500 opacity-20 blur-[100px] animate-pulse duration-10000"></div>
      <div className="absolute right-10 bottom-10 -z-10 m-auto h-[250px] w-[250px] rounded-full bg-purple-500 opacity-20 blur-[100px] animate-pulse duration-7000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Content */}
          <div className={`space-y-8 transition-all duration-1000 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-sm font-medium text-blue-600 dark:text-blue-400">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400 mr-2 animate-ping"></span>
              Available for new opportunities
            </div>
            
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
                Hi, I'm <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                  Akhilesh Yadav
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Crafting intelligent solutions through AI, Machine Learning, and elegant Software Development.
              </p>
            </div>

            {/* Contact Info Chips */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Mail, text: "akhilyadawa@gmail.com" },
                { icon: Phone, text: "+91 8948890610" },
                { icon: MapPin, text: "New Delhi, India" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border backdrop-blur-sm hover:bg-secondary transition-colors duration-300">
                  <item.icon className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium text-secondary-foreground">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4 items-center pt-4">
              <Button size="lg" className="group h-12 px-8 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/25 transition-all hover:scale-105" asChild>
                <a href="#about">
                  Learn More 
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <div className="flex items-center gap-3">
                {[
                  { icon: Linkedin, href: "https://www.linkedin.com/in/akhilesh-yadav-61501b1b2/", label: "LinkedIn" },
                  { icon: Github, href: "https://github.com/AkhilllYadav02", label: "GitHub" },
                  { icon: Youtube, href: "https://www.youtube.com/@Akhielesh_A", label: "YouTube" }
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-secondary/50 border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 hover:-translate-y-1 shadow-sm"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right side - Photo */}
          <div className={`flex justify-center lg:justify-end transition-all duration-1000 delay-300 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-background shadow-2xl bg-secondary">
                <img
                  src="/images/akhilesh-photo.png"
                  alt="Akhilesh Kumar Yadav"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 sm:bottom-0 sm:-left-12 bg-background/80 backdrop-blur-md border border-border px-6 py-4 rounded-2xl shadow-xl transform transition-transform group-hover:-translate-y-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                    <span className="text-xl">✨</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">AI/ML Developer</p>
                    <p className="text-xs text-muted-foreground">Expert Problem Solver</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
