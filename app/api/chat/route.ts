import { openai } from "@ai-sdk/openai"
import { streamText, convertToModelMessages } from "ai"

// Allow streaming responses up to 30 seconds
export const maxDuration = 30

export async function POST(req: Request) {
  const { messages, systemPrompt, figureName } = await req.json()

  const result = streamText({
    model: openai("gpt-4o"),
    system: systemPrompt || `You are a helpful AI assistant representing ${figureName || "a historical figure"}.`,
    messages: convertToModelMessages(messages),
    temperature: 0.7,
    maxTokens: 500,
  })

  return result.toDataStreamResponse()
}
