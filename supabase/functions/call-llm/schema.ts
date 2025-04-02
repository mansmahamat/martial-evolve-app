// @ts-nocheck
import { z } from 'https://deno.land/x/zod@v3.22.4/mod.ts';

// Schema for the LLM response
export const llmResponseSchema = z.object({
  content: z.string().describe("The generated text content"),
  metadata: z.object({
    tokens: z.number().optional().describe("Number of tokens used"),
    model: z.string().optional().describe("Model used for generation"),
    processTime: z.number().optional().describe("Processing time in milliseconds"),
  }).optional(),
});

export type LLMResponse = z.infer<typeof llmResponseSchema>; 