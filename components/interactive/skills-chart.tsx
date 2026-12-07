"use client"

import React from "react"
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const data = [
  { subject: "Next.js / React", A: 95, fullMark: 100 },
  { subject: "NestJS / Node", A: 85, fullMark: 100 },
  { subject: "PostgreSQL", A: 80, fullMark: 100 },
  { subject: "AI / RAG / LLMs", A: 90, fullMark: 100 },
  { subject: "UI / UX Design", A: 85, fullMark: 100 },
  { subject: "Cloud & DevOps", A: 75, fullMark: 100 },
]

export function SkillsChart() {
  return (
    <Card className="w-full h-full border-border/80 bg-card shadow-sm flex flex-col justify-between">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-base sm:text-lg font-bold">
            Core Competency Radar
          </CardTitle>
          <Badge variant="secondary" className="font-mono text-[11px]">
            Interactive
          </Badge>
        </div>
        <CardDescription className="text-xs sm:text-sm">
          Quantitative distribution across full-stack engineering and AI systems.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="68%" data={data}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
              />
              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                tick={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  borderColor: "hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "hsl(var(--foreground))",
                }}
              />
              <Radar
                name="Proficiency"
                dataKey="A"
                stroke="hsl(var(--primary))"
                fill="hsl(var(--primary))"
                fillOpacity={0.28}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2 justify-center">
          {data.map((skill) => (
            <span
              key={skill.subject}
              className="px-2.5 py-1 rounded-md bg-muted/70 border border-border/60 font-mono text-[11px] text-muted-foreground"
            >
              {skill.subject}: <strong className="text-foreground">{skill.A}%</strong>
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
