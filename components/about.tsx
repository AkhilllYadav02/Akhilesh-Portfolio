import { Card, CardContent } from "@/components/ui/card"
import { Linkedin, Github, Youtube, Code2, Terminal } from "lucide-react"

export function About() {
  const stats = [
    { number: "74", label: "Problems Solved", description: "LeetCode, GeeksforGeeks, HackerRank" },
    { number: "8+", label: "AI/ML Projects", description: "Model development and deployment" },
    { number: "5+", label: "Data Analysis Projects", description: "NumPy, Pandas, Matplotlib" },
    { number: "3+", label: "Backend Projects", description: "MongoDB and SQL databases" },
  ]

  return (
    <div className="w-full">
      <div className="mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
           About Me
        </h3>
      </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                Software Engineer with experience in designing and developing AI-driven full-stack applications using React.js, 
                Next.js, NestJS, Node.js, and PostgreSQL. Skilled in building scalable web applications, RESTful APIs, database 
                architectures, authentication systems, and end-to-end software solutions.
              </p>
              <p>
                Experienced in integrating Generative AI technologies including Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), Vector Databases, LangChain, LangGraph, embeddings, and prompt engineering into production environments. Strong expertise in developing intelligent automation workflows and AI-powered applications with modern software engineering practices.
              </p>
              <p>
                Passionate about building reliable, scalable, and innovative software solutions that solve real-world business challenges.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-4 flex flex-col items-center justify-center h-full bg-muted/20 border-border/50 transition-colors hover:bg-muted/50">
                  <div className="text-2xl font-bold text-primary mb-1">{stat.number}</div>
                  <div className="font-semibold text-foreground text-xs mb-1">{stat.label}</div>
                  <div className="text-[10px] text-muted-foreground leading-tight">{stat.description}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center pt-6 border-t border-border/50">
          <h3 className="text-sm font-semibold text-foreground mb-4">Connect With Me</h3>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://www.linkedin.com/in/akhilesh-yadav-61501b1b2/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-blue-600/10 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg transition-colors text-xs font-medium"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href="https://github.com/AkhilllYadav02"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-foreground/10 text-foreground hover:bg-foreground hover:text-background rounded-lg transition-colors text-xs font-medium"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://www.youtube.com/@Akhielesh_A"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-red-600/10 text-red-600 hover:bg-red-600 hover:text-white rounded-lg transition-colors text-xs font-medium"
            >
              <Youtube className="h-4 w-4" />
              YouTube
            </a>
            <a
              href="https://leetcode.com/u/akhilyadawa/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-orange-600/10 text-orange-600 hover:bg-orange-600 hover:text-white rounded-lg transition-colors text-xs font-medium"
            >
              <Code2 className="h-4 w-4" />
              LeetCode
            </a>
            <a
              href="https://www.hackerrank.com/profile/akhilyadawa"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-green-600/10 text-green-600 hover:bg-green-600 hover:text-white rounded-lg transition-colors text-xs font-medium"
            >
              <Terminal className="h-4 w-4" />
              HackerRank
            </a>
          </div>
        </div>
    </div>
  )
}
