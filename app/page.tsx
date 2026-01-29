"use client";

import { useState } from "react";
import AITutor from "@/components/ai-tutor";
import { MockTest } from "@/components/mock-test";
import { CareerSelection } from "@/components/career-selection";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">LearnAI Dashboard</h1>
        <p className="text-muted-foreground">Your personal AI-powered learning companion</p>
      </header>

      <Tabs defaultValue="tutor" className="space-y-6">
        <TabsList className="bg-secondary/50 p-1">
          <TabsTrigger value="tutor">AI Tutor</TabsTrigger>
          <TabsTrigger value="quiz">Mock Tests</TabsTrigger>
          <TabsTrigger value="roadmap">Career Roadmap</TabsTrigger>
        </TabsList>

        <TabsContent value="tutor" className="space-y-4">
          <AITutor />
        </TabsContent>

        <TabsContent value="quiz" className="space-y-4">
          <MockTest />
        </TabsContent>

        <TabsContent value="roadmap" className="space-y-4">
          <CareerSelection />
        </TabsContent>
      </Tabs>
    </div>
  );
}