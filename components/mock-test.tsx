"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { FileQuestion, Trophy, Loader2, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"

// Define the shape of the question coming from the API
interface Question {
  question: string
  options: string[]
  correctAnswer: string
}

export function MockTest() {
  const [topic, setTopic] = useState("")
  const [loading, setLoading] = useState(false)
  const [testStarted, setTestStarted] = useState(false)
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showResults, setShowResults] = useState(false)

  const handleStartTest = async () => {
    if (!topic.trim()) return

    setLoading(true)
    setTestStarted(false)
    setShowResults(false)
    setScore(0)
    setCurrentQuestion(0)

    try {
      const res = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          topic: topic, 
          difficulty: "Intermediate" 
        }), 
      })

      const data = await res.json()

      if (data.questions && Array.isArray(data.questions)) {
        setQuestions(data.questions)
        setTestStarted(true)
      } else {
        console.error("Invalid question format received")
      }
    } catch (error) {
      console.error("Failed to fetch quiz:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAnswer = (selectedOption: string) => {
    if (selectedOption === questions[currentQuestion].correctAnswer) {
      setScore(score + 1)
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const resetTest = () => {
    setTestStarted(false)
    setShowResults(false)
    setQuestions([])
    setTopic("")
  }

  const progressPercentage = !questions.length 
    ? 0 
    : showResults
      ? 100
      : ((currentQuestion + 1) / questions.length) * 100

  return (
    <Card className="border-border bg-card w-full h-full min-h-[400px]">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <FileQuestion className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl text-foreground">Mock Test Generator</CardTitle>
            <CardDescription className="text-muted-foreground">
              AI-powered quizzes on any topic
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
            <p className="text-muted-foreground animate-pulse">Generating questions for {topic}...</p>
          </div>
        )}

        {/* Start Screen */}
        {!testStarted && !loading && !showResults && (
          <div className="flex flex-col space-y-6 py-4">
            <div className="text-center space-y-2">
              <Sparkles className="w-12 h-12 text-primary mx-auto mb-2 opacity-80" />
              <h3 className="text-lg font-medium">What do you want to learn?</h3>
              <p className="text-sm text-muted-foreground">
                Enter a subject (e.g., "React Hooks", "Indian History", "Calculus") and AI will generate a test for you.
              </p>
            </div>
            
            <div className="flex gap-2 max-w-md mx-auto w-full">
              <Input 
                placeholder="Enter topic..." 
                value={topic} 
                onChange={(e) => setTopic(e.target.value)}
                className="bg-background"
                onKeyDown={(e) => e.key === "Enter" && handleStartTest()}
              />
              <Button onClick={handleStartTest} disabled={!topic.trim()}>
                Generate
              </Button>
            </div>
          </div>
        )}

        {/* Results Screen */}
        {showResults && (
          <div className="text-center py-6">
            <div className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-primary/10 border border-primary/20">
                <Trophy className="w-8 h-8 text-primary" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">
              {score}/{questions.length}
            </h3>
            <p className="text-muted-foreground mb-4">
              {score / questions.length >= 0.8
                ? "Excellent work! You've mastered this topic."
                : score / questions.length >= 0.5
                  ? "Good job! Keep practicing to improve."
                  : "Keep learning! Review the materials and try again."}
            </p>
            <Progress value={(score / questions.length) * 100} className="h-2 mb-4" />
            <Button
              onClick={resetTest}
              variant="outline"
              className="border-border text-foreground hover:bg-secondary bg-transparent"
            >
              Take Another Test
            </Button>
          </div>
        )}

        {/* Active Quiz Screen */}
        {testStarted && !loading && !showResults && questions.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
              <span>
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span>{Math.round(progressPercentage)}%</span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
            
            <div className="py-4">
              <p className="text-foreground font-medium text-lg">
                {questions[currentQuestion].question}
              </p>
            </div>

            <div className="grid gap-3">
              {questions[currentQuestion].options.map((option, index) => (
                <Button
                  key={index}
                  variant="outline"
                  onClick={() => handleAnswer(option)}
                  className="w-full justify-start text-left h-auto py-3 border-border text-foreground hover:bg-secondary hover:border-primary/50 whitespace-normal"
                >
                  <span className="mr-3 w-6 h-6 flex-shrink-0 flex items-center justify-center rounded-full bg-muted text-sm text-muted-foreground">
                    {String.fromCharCode(65 + index)}
                  </span>
                  {option}
                </Button>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}