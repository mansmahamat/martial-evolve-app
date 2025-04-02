// @ts-nocheck
import { z } from 'https://deno.land/x/zod@v3.22.4/mod.ts';
import OpenAI from 'jsr:@openai/openai';
import { zodResponseFormat } from "jsr:@openai/openai/helpers/zod";

const openai = new OpenAI({
  apiKey: Deno.env.get('OPENAI_API_KEY'),
});

interface ChatCompletionParams<T> {
  schema: z.ZodType<T>;
  schemaName: string;
  systemPrompt: string;
  userPrompt: string;
  model?: "gpt-4o" | "gpt-4o-mini";
  temperature?: number;
  maxTokens?: number;
}

export async function createStructuredChatCompletion<T>({
  schema,
  schemaName,
  systemPrompt,
  userPrompt,
  model = "gpt-4o",
  temperature = 0.7,
  maxTokens = 2000,
}: ChatCompletionParams<T>): Promise<T> {  
  try {
    const response = await openai.beta.chat.completions.parse({
      model,
      messages: [
          {
              role: "system",
              content: systemPrompt,
          },
          {
              role: "user",
              content: userPrompt,
          },
      ],
      response_format: zodResponseFormat(schema, schemaName),
      max_tokens: maxTokens,
      temperature,
    });

    if (!response?.choices[0].message.parsed) {
      console.error("❌ [openai] Failed to get parsed response from OpenAI");
      throw new Error("Failed to generate chat completion");
    }

    return response.choices[0].message.parsed;
  } catch (error) {
    console.error(`❌ [openai] Error in chat completion`, {
      message: error.message,
      name: error.name,
      status: error.status,
      type: error.type,
    });
    
    throw error;
  }
}
