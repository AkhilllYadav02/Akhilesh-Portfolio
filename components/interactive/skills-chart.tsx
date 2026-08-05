"use client";

import React from "react";
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip 
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const data = [
  { subject: 'Next.js / React', A: 95, fullMark: 100 },
  { subject: 'NestJS / Node', A: 85, fullMark: 100 },
  { subject: 'PostgreSQL', A: 80, fullMark: 100 },
  { subject: 'AI Integration', A: 90, fullMark: 100 },
  { subject: 'UI / UX Design', A: 85, fullMark: 100 },
  { subject: 'Cloud Deployment', A: 75, fullMark: 100 },
];

export function SkillsChart() {
  return (
    <Card className="w-full border-none shadow-none bg-transparent">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          Technical Expertise <Badge variant="secondary">Interactive</Badge>
        </CardTitle>
        <CardDescription>A quantitative breakdown of my core stack.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
              <PolarGrid stroke="currentColor" className="text-muted-foreground/30" />
              <PolarAngleAxis 
                dataKey="subject" 
                tick={{ fill: 'currentColor', fontSize: 12 }} 
                className="text-foreground font-medium"
              />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  borderColor: 'hsl(var(--border))',
                  borderRadius: '8px',
                  color: 'hsl(var(--foreground))'
                }} 
              />
              <Radar
                name="Proficiency"
                dataKey="A"
                stroke="hsl(var(--primary))"
                fill="hsl(var(--primary))"
                fillOpacity={0.4}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap gap-2 mt-4 justify-center">
          {data.map(skill => (
            <Badge key={skill.subject} variant="outline" className="bg-background">
              {skill.subject}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
