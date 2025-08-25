import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { question } = await req.json()

    if (!question) {
      return NextResponse.json({ error: "Question is required" }, { status: 400 })
    }

    const { text } = await generateText({
      model: openai("gpt-4o"),
      prompt: `You are a helpful yoga and wellness assistant. Answer the following question in a friendly, supportive manner: ${question}`,
      system:
        "You are a knowledgeable yoga and wellness assistant. Provide helpful, accurate information about yoga practices, wellness techniques, and health benefits. Always encourage users to consult healthcare professionals for medical advice.",
    })

    return NextResponse.json({ response: text })
  } catch (error) {
    console.error("AI Assistant error:", error)
    return NextResponse.json({ error: "Failed to generate response" }, { status: 500 })
  }
}
