"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Briefcase, ChevronRight, Code, Database, Brain, Loader2, BookOpen } from "lucide-react"

// Define the shape of the roadmap data
interface WeekPlan {
  week: string
  title: string
  topics: string[]
}

const careers = [
  {
    id: "frontend",
    title: "Frontend Developer",
    icon: Code,
    description: "Build beautiful user interfaces with React and Next.js",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
  },
  {
    id: "backend",
    title: "Backend Developer",
    icon: Database,
    description: "Design robust APIs and server-side architecture",
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
  },
  {
    id: "ai-engineer",
    title: "AI Engineer",
    icon: Brain,
    description: "Create intelligent systems using Machine Learning",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
  },
]

export function CareerSelection() {
  const [selectedCareer, setSelectedCareer] = useState<string | null>(null)
  const [roadmap, setRoadmap] = useState<WeekPlan[]>([])
  const [loading, setLoading] = useState(false)

  const handleSelectCareer = async (careerId: string, careerTitle: string) => {
    // If clicking the same career, just toggle selection
    if (selectedCareer === careerId && roadmap.length > 0) return
    
    setSelectedCareer(careerId)
    setLoading(true)
    setRoadmap([]) // Clear old roadmap

    try {
      // Call the AI API we created earlier
      const res = await fetch("/api/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ careerPath: careerTitle }),
      })

      const data = await res.json()
      
      if (data.roadmap) {
        setRoadmap(data.roadmap)
      }
    } catch (error) {
      console.error("Failed to fetch roadmap", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      {/* Left Column: Career List */}
      <div className="lg:col-span-1 space-y-4">
        <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
          <Briefcase className="w-5 h-5" />
          Choose Your Path
        </h2>
        
        <div className="space-y-3">
          {careers.map((career) => (
            <div
              key={career.id}
              onClick={() => handleSelectCareer(career.id, career.title)}
              className={`p-4 rounded-xl border transition-all cursor-pointer hover:shadow-md ${
                selectedCareer === career.id
                  ? `${career.borderColor} ${career.bgColor} ring-1 ring-primary/20`
                  : "border-border bg-card hover:bg-secondary/50"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-2 rounded-lg bg-background ${career.color}`}>
                  <career.icon size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{career.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {career.description}
                  </p>
                </div>
                {selectedCareer === career.id && (
                  <ChevronRight className={`w-5 h-5 ${career.color}`} />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Dynamic AI Roadmap */}
      <Card className="lg:col-span-2 border-border bg-card h-full flex flex-col">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            {selectedCareer 
              ? `Learning Path: ${careers.find(c => c.id === selectedCareer)?.title}` 
              : "Select a Career"}
          </CardTitle>
          <CardDescription>
            {selectedCareer 
              ? "AI-generated study plan tailored for you" 
              : "Select a career path on the left to generate your personalized roadmap."}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="flex-1 min-h-[300px]">
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center space-y-4 text-muted-foreground">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p>Designing your curriculum...</p>
            </div>
          ) : !selectedCareer ? (
            <div className="h-full flex items-center justify-center text-muted-foreground/50 border-2 border-dashed border-border rounded-xl">
              <p>Waiting for selection...</p>
            </div>
          ) : roadmap.length > 0 ? (
            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-6">
                {roadmap.map((week, index) => (
                  <div key={index} className="relative pl-6 border-l-2 border-primary/20 pb-6 last:pb-0">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-primary" />
                    <div className="mb-2">
                      <Badge variant="outline" className="mb-1 text-primary border-primary/30">
                        {week.week}
                      </Badge>
                      <h4 className="text-lg font-semibold text-foreground">{week.title}</h4>
                    </div>
                    <ul className="space-y-2 mt-3">
                      {week.topics.map((topic, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-secondary-foreground/30" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </ScrollArea>
          ) : (
             <div className="h-full flex items-center justify-center text-red-400">
               <p>Failed to load roadmap. Check your API key.</p>
             </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}