// @ts-nocheck
// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js/edge-runtime.d.ts"

import {
  authenticateUser, 
  respondWithError, 
  respondWithSuccess 
} from '../_utils/auth.ts';
import { createStructuredChatCompletion } from '../_utils/openai.ts';
import { llmResponseSchema } from './schema.ts';
import { z } from 'https://deno.land/x/zod@v3.22.4/mod.ts';

Deno.serve(async (req: Request) => {
  try {
    const { user } = await authenticateUser(req);
    
    // Add a timestamp to ensure different responses each time
    const timestamp = new Date().toISOString();
    const userPrompt = `Tell me a random joke. Make it different from previous jokes. Current timestamp: ${timestamp}`;
    
    const completionResult = await createStructuredChatCompletion({
      schema: llmResponseSchema,
      schemaName: "LLMResponse",
      systemPrompt: "You are a helpful AI assistant that specializes in humor. Always try to be original and not repeat jokes.",
      userPrompt,
      model: "gpt-4o",
      maxTokens: 500,
    });
    
    return respondWithSuccess(completionResult);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'An unknown error occurred';
    const status = message.includes('Failed to authenticate') || message.includes('User not found') 
      ? 401 
      : message.includes('Invalid request') 
        ? 400
        : 500;
    
    console.error("❌ [call-llm] Error:", {
      message,
      status,
      stack: error instanceof Error ? error.stack : undefined,
    });
        
    return respondWithError(message, status);
  }
});