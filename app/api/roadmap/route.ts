import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

// I've put your key here directly to fix the error
const apiKey = "AIzaSyCxmeAIFWkgzMlI6i1QFrlbyZYEgCQdqY"; 
const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(req: Request) {
  try {
    const { careerPath } = await req.json();

    // Using gemini-1.5-flash which is fast and works with this key
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Create a 4-week learning roadmap for "${careerPath}".
    Return ONLY a valid JSON array. Do not add any conversational text.
    The structure must be:
    [
      {
        "week": "Week 1",
        "title": "Topic Title",
        "topics": ["Subtopic 1", "Subtopic 2", "Subtopic 3"]
      }
    ]`;

    const result = await model.generateContent(prompt);
    let text = result.response.text();
    
    // Cleanup JSON
    const firstBracket = text.indexOf('[');
    const lastBracket = text.lastIndexOf(']');
    
    if (firstBracket !== -1 && lastBracket !== -1) {
      text = text.substring(firstBracket, lastBracket + 1);
    }

    return NextResponse.json({ roadmap: JSON.parse(text) });
  } catch (error) {
    console.error("Roadmap API Error:", error);
    return NextResponse.json({ error: "Failed to generate roadmap" }, { status: 500 });
  }
}