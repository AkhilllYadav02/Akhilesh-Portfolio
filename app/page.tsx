import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects"
import { Experience } from "@/components/experience"
import { Skills } from "@/components/skills"
import { EngineeringLab } from "@/components/engineering-lab"
import { Education } from "@/components/education"
import { Certificates } from "@/components/certificates"
import { Blog } from "@/components/blog"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <EngineeringLab />

        <section id="education" className="py-12 sm:py-16 border-t border-border">
          <div className="editorial-container space-y-8 sm:space-y-10">
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Education
            </h2>
            <Education />
            <Certificates />
          </div>
        </section>

        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
