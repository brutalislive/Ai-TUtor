import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const apiKey = "AIzaSyCxmeAIFWkgzMlI6i1QFrlbyZYEgCQdqY";
const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(req: Request) {
  try {
    const { topic, difficulty } = await req.json();

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Generate 5 multiple choice questions about "${topic}" at a "${difficulty}" level.
    Return ONLY a JSON array with this structure, no markdown formatting:
    [
      {
        "question": "Question text",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": "Option A"
      }
    ]`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    const cleanedText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
    const quizData = JSON.parse(cleanedText);

    return NextResponse.json({ questions: quizData });
  } catch (error) {
    console.error("Quiz Gen Error:", error);
    return NextResponse.json({ error: "Failed to generate quiz" }, { status: 500 });
  }
}