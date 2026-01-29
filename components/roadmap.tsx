"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Circle, Lock } from "lucide-react"

const roadmapSteps = [
  { id: 1, title: "Python Basics", status: "completed", description: "Variables, loops, functions, OOP" },
  { id: 2, title: "Statistics", status: "completed", description: "Probability, distributions, hypothesis testing" },
  { id: 3, title: "SQL", status: "current", description: "Queries, joins, aggregations, optimization" },
  { id: 4, title: "Data Analysis", status: "locked", description: "Pandas, NumPy, data cleaning" },
  { id: 5, title: "Machine Learning", status: "locked", description: "Supervised, unsupervised, neural networks" },
  { id: 6, title: "Projects", status: "locked", description: "Real-world portfolio projects" },
]

export function Roadmap() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-xl text-foreground">Learning Roadmap</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {roadmapSteps.map((step, index) => (
            <div key={step.id} className="flex gap-4 pb-8 last:pb-0">
              <div className="flex flex-col items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    step.status === "completed"
                      ? "bg-primary/10 border-primary"
                      : step.status === "current"
                        ? "bg-primary border-primary"
                        : "bg-muted border-border"
                  }`}
                >
                  {step.status === "completed" ? (
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  ) : step.status === "current" ? (
                    <Circle className="w-5 h-5 text-primary-foreground fill-primary-foreground" />
                  ) : (
                    <Lock className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
                {index < roadmapSteps.length - 1 && (
                  <div
                    className={`w-0.5 flex-1 mt-2 ${
                      step.status === "completed" ? "bg-primary" : "bg-border"
                    }`}
                  />
                )}
              </div>
              <div className="flex-1 pt-1">
                <h3
                  className={`font-medium ${
                    step.status === "locked" ? "text-muted-foreground" : "text-foreground"
                  }`}
                >
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                {step.status === "current" && (
                  <span className="inline-block mt-2 px-2 py-1 text-xs font-medium rounded-md bg-primary/10 text-primary border border-primary/20">
                    In Progress
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
