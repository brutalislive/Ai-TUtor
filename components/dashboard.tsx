"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Brain } from "lucide-react"
import { Roadmap } from "@/components/roadmap"
import { MockTest } from "@/components/mock-test"
import { AiTutor } from "@/components/ai-tutor"

interface DashboardProps {
  onBack: () => void
}

export function Dashboard({ onBack }: DashboardProps) {
  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-primary" />
            <span className="font-semibold text-foreground">Data Scientist Path</span>
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-8">
            <Roadmap />
          </div>
          <div className="space-y-8">
            <MockTest />
            <AiTutor />
          </div>
        </div>
      </div>
    </div>
  )
}
