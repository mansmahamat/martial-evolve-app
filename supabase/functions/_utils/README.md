# Supabase Functions Shared Utilities

This directory contains shared utilities for Supabase Serverless Functions.

## Authentication Utilities (`auth.ts`)

Functions for handling authentication, client creation, and response formatting:

```typescript
import { 
  authenticateUser, 
  createSupabaseClient,
  createSupabaseAdmin,
  respondWithError,
  respondWithSuccess
} from '../_utils/auth.ts';
```

- `authenticateUser(req)`: Authenticate a request, returns `{ user, supabaseClient }`
- `createSupabaseClient()`: Create a standard Supabase client
- `createSupabaseAdmin()`: Create a Supabase admin client with service role
- `respondWithError(message, status)`: Respond with a formatted error
- `respondWithSuccess(data, status)`: Respond with formatted success data

## OpenAI Utilities (`openai.ts`)

Functions for interacting with OpenAI:

```typescript
import { createStructuredChatCompletion } from '../_utils/openai.ts';
import { z } from 'jsr:@std/zod@0.12.0/mod.ts';

// Define a Zod schema for the response
const mySchema = z.object({
  content: z.string(),
  // Other fields...
});

// Call the API with structured response
const result = await createStructuredChatCompletion({
  schema: mySchema,
  schemaName: "MyResponseType",
  systemPrompt: "You are a helpful assistant",
  userPrompt: "Tell me a joke",
  model: "gpt-4o", // optional, defaults to "gpt-4o"
  temperature: 0.7, // optional, defaults to 0.7
  maxTokens: 1000, // optional, defaults to 2000
});
```

## Creating a New Serverless Function

1. Create a directory for your function in `/supabase/functions/`
2. Use the shared utilities for auth and OpenAI interactions
3. Follow the pattern from existing functions for proper error handling and response formatting

### Example with Authentication and OpenAI:

```typescript
// @ts-nocheck
import { 
  authenticateUser, 
  respondWithError, 
  respondWithSuccess 
} from '../_utils/auth.ts';
import { createStructuredChatCompletion } from '../_utils/openai.ts';
import { z } from 'jsr:@std/zod@0.12.0/mod.ts';

// Define your input and output schemas
const requestSchema = z.object({
  // Request fields...
});

const responseSchema = z.object({
  // Response fields...
});

Deno.serve(async (req: Request) => {
  try {
    // 1. Authenticate the user
    const { user } = await authenticateUser(req);
    
    // 2. Parse and validate input
    const requestBody = await req.json();
    const result = requestSchema.safeParse(requestBody);
    if (!result.success) {
      return respondWithError('Invalid request: ' + result.error.message, 400);
    }
    
    // 3. Process the request
    // ...your function logic...
    
    // 4. Return a structured response
    return respondWithSuccess(responseData);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'An unknown error occurred';
    const status = message.includes('authentication') ? 401 : 500;
    return respondWithError(message, status);
  }
});
```

## Important Notes for Supabase Edge Functions

### Imports
When working with Supabase Edge Functions, all imports must follow Deno's module system:

- Use URL-based imports for external packages with version numbers
- Always include file extensions in local imports
- Example: 
  ```typescript
  import { z } from 'https://deno.land/x/zod@v3.22.4/mod.ts';
  import OpenAI from 'https://deno.land/x/openai@v4.24.0/mod.ts';
  ```

### Environment Variables
Access environment variables using Deno's API:
```typescript
const apiKey = Deno.env.get('OPENAI_API_KEY');
```

### Testing Locally
Remember to update your .env file with necessary credentials and run using Supabase CLI:
```bash
supabase start
supabase functions serve
``` 