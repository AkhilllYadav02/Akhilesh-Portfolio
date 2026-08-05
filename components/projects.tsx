"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink, Filter } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "Eduwala",
      description:
        "A full-stack AI-powered EdTech platform for students and educational institutions, featuring AI mock tests, chatbots, and dashboards.",
      technologies: ["Next.js", "NestJS", "PostgreSQL", "LLM", "Langchain"],
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1000&auto=format&fit=crop", // placeholder education image
      githubUrl: "#",
      liveUrl: "https://eduwala.in",
      category: "SaaS",
      highlights: [
        "Built AI-based mock test generation and evaluation",
        "Integrated AI chatbot using LLMs for student support",
        "Implemented role-based access control and credit usage"
      ],
    },
    {
      title: "Advanced Sentiment Analysis of Product Reviews",
      description:
        "A comparative evaluation of Machine Learning and Deep Learning models for sentiment analysis using Amazon Fine Food Reviews dataset.",
      technologies: ["Python", "BERT", "LSTM", "TF-IDF", "NLP", "Machine Learning"],
      image: "https://cdn.shulex-tech.com/blog-media/uploads/2022/12/sentiment-analysis.png",
      githubUrl: "https://github.com/AkhilllYadav02/Sentiment-Analysis-on-Product-Reviews",
      liveUrl: "https://github.com/AkhilllYadav02/Sentiment-Analysis-on-Product-Reviews",
      category: "AI/ML/LLM",
      highlights: [
        "BERT model significantly outperformed traditional approaches",
        "LSTM showed strong performance in capturing sequential patterns",
        "SVM and XGBoost achieved competitive results among traditional models",
      ],
    },
    {
      title: "Business Analytics Dashboard",
      description:
        "A comprehensive analytics dashboard built with Streamlit for visualizing and analyzing business metrics across sales, marketing, and customer reviews.",
      technologies: ["Python", "Streamlit", "Pandas", "Matplotlib", "Data Visualization"],
      image: "https://media.licdn.com/dms/image/v2/D562DAQF1VoCru2jz_A/profile-treasury-image-shrink_800_800/profile-treasury-image-shrink_800_800/0/1738779034658?e=1752663600&v=beta&t=-FNu_bE2lrxhFLZO-Oy4Vw2JdtXgS031Uhfngtmop0o",
      githubUrl: "https://github.com/AkhilllYadav02/Business-Analytics",
      liveUrl: "https://github.com/AkhilllYadav02/Business-Analytics",
      category: "SaaS",
      highlights: [
        "Interactive visualizations for business metrics",
        "Real-time data analysis capabilities",
        "Comprehensive reporting features",
      ],
    },
    {
      title: "Movie Data Analysis on Netflix",
      description:
        "Exploratory data analysis on Netflix's movie dataset to uncover trends and insights about popular genres, duration patterns, and ratings.",
      technologies: ["Python", "Pandas", "Matplotlib", "Seaborn"],
      image: "https://media.licdn.com/dms/image/v2/D562DAQFKznjT4QaRfw/profile-treasury-image-shrink_1920_1920/profile-treasury-image-shrink_1920_1920/0/1737094149093?e=1752663600&v=beta&t=Hz4nk2W7EVa9A-M09TThyFfupQ9FVBMwhOsXbpkfcbY",
      githubUrl: "https://github.com/AkhilllYadav02/Movie_Data_Analysis_Netflix",
      liveUrl: "https://github.com/AkhilllYadav02/Movie_Data_Analysis_Netflix",
      category: "AI/ML/LLM",
      highlights: [
        "Comprehensive EDA on Netflix dataset",
        "Genre and rating distribution analysis",
        "Data cleaning and visualization",
      ],
    },
  ]

  const categories = ["All", "AI/ML/LLM", "Website", "SaaS", "App"]
  const [activeFilter, setActiveFilter] = useState("All")

  const filteredProjects =
    activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter)

  const getCategoryColor = (category: string) => {
    const colors = {
      "AI/ML/LLM": "bg-purple-100 text-purple-700 border-purple-200",
      Website: "bg-blue-100 text-blue-700 border-blue-200",
      SaaS: "bg-green-100 text-green-700 border-green-200",
      App: "bg-orange-100 text-orange-700 border-orange-200",
    }
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-700 border-gray-200"
  }

  const getFilterButtonStyle = (category: string) => {
    if (activeFilter === category) {
      const activeColors = {
        All: "bg-gray-900 text-white border-gray-900",
        "AI/ML/LLM": "bg-purple-600 text-white border-purple-600",
        Website: "bg-blue-600 text-white border-blue-600",
        SaaS: "bg-green-600 text-white border-green-600",
        App: "bg-orange-600 text-white border-orange-600",
      }
      return activeColors[category as keyof typeof activeColors] || "bg-gray-900 text-white border-gray-900"
    }
    return "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
  }

  return (
    <div className="w-full">
      <div className="mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Github className="h-5 w-5" /> Featured Projects
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Recent work in AI, Data Science, and Full-Stack Development.
        </p>
      </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <div className="flex items-center gap-2 text-gray-600 mr-4">
            <Filter className="h-5 w-5" />
            <span className="lora-medium">Filter by:</span>
          </div>
          {categories.map((category) => (
            <Button
              key={category}
              variant="outline"
              size="sm"
              onClick={() => setActiveFilter(category)}
              className={`transition-all duration-200 ${getFilterButtonStyle(category)}`}
            >
              {category}
              {category !== "All" && (
                <span className="ml-2 text-xs bg-black bg-opacity-20 px-2 py-0.5 rounded-full">
                  {projects.filter((p) => p.category === category).length}
                </span>
              )}
            </Button>
          ))}
        </div>

        {/* Projects Count */}
        <div className="text-center mb-8">
          <p className="text-gray-600 lora-medium">
            Showing {filteredProjects.length} of {projects.length} projects
            {activeFilter !== "All" && <span className="text-gray-500"> in {activeFilter}</span>}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {filteredProjects.map((project, index) => (
            <Card
              key={index}
              className="h-full flex flex-col overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={`${project.title} screenshot`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs lora-semibold border ${getCategoryColor(project.category)}`}
                  >
                    {project.category}
                  </span>
                </div>

                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <Button size="sm" variant="secondary" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" variant="secondary" asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live
                    </a>
                  </Button>
                </div>
              </div>

              <CardHeader className="flex-grow p-4 pb-2">
                <CardTitle className="text-base font-bold leading-tight mb-2">{project.title}</CardTitle>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{project.description}</p>
              </CardHeader>

              <CardContent className="p-4 pt-0">
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {project.technologies.slice(0, 4).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-0.5 bg-primary/10 text-primary rounded-md text-[10px] font-mono font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 bg-muted text-muted-foreground rounded-md text-[10px] font-mono">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 mt-auto">
                  <Button size="sm" variant="outline" className="flex-1 h-8 text-xs" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-3 w-3 mr-1.5" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" className="flex-1 h-8 text-xs" asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-3 w-3 mr-1.5" />
                      Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results Message */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Filter className="h-16 w-16 mx-auto mb-4" />
            </div>
            <h3 className="heading-tertiary text-gray-600 mb-2">No projects found</h3>
            <p className="text-gray-500">Try selecting a different category filter.</p>
          </div>
        )}
    </div>
  )
}
