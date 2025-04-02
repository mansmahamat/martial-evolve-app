# Call LLM Serverless Function

This Supabase Edge Function provides a secure, authenticated endpoint for calling OpenAI's GPT models with structured output.

## Features

- 🔒 **Authentication Required**: Only authenticated users can access this endpoint
- 📏 **Input Validation**: Validates input parameters with Zod schema
- 🧩 **Structured Output**: Returns responses in a consistent, typed format
- ⏱️ **Performance Metrics**: Includes metadata about processing time
- 🛡️ **Error Handling**: Provides detailed error messages for debugging

## Implementation Notes

- Uses Deno-compatible imports with JSR registry
- Validates requests and responses with Zod
- OpenAI implementation adapted for Supabase Edge Functions
- Enforces JSON response format for consistent typing

## API Usage

### Endpoint

```
POST https://[your-project-ref].supabase.co/functions/v1/call-llm
```

### Headers

```
Authorization: Bearer [user_token]
Content-Type: application/json
```

### Request Body

```json
{
  "prompt": "Tell me a joke about programming",
  "systemPrompt": "You are a friendly AI assistant with a sense of humor.",
  "model": "gpt-4o",
  "temperature": 0.7,
  "maxTokens": 2000
}
```

#### Parameters

| Parameter     | Type     | Required | Default   | Description                         |
|---------------|----------|----------|-----------|-------------------------------------|
| prompt        | string   | Yes      | -         | The user's input prompt             |
| systemPrompt  | string   | No       | *See code | Instructions for the model          |
| model         | string   | No       | "gpt-4o"  | "gpt-4o" or "gpt-4o-mini"          |
| temperature   | number   | No       | 0.7       | Randomness (0.0-2.0)                |
| maxTokens     | number   | No       | 2000      | Maximum tokens in response          |

### Response

```json
{
  "content": "Why do programmers prefer dark mode? Because light attracts bugs!",
  "metadata": {
    "processTime": 1234,
    "model": "gpt-4o"
  }
}
```

### Error Responses

```json
{
  "error": "Error message"
}
```

Common error status codes:
- `400`: Invalid request (missing/invalid parameters)
- `401`: Unauthorized (missing/invalid token)
- `500`: Server error (OpenAI API failure, etc.)

## Local Development

### Setting Up Environment Variables

Create or update `.env` in the `supabase` directory:

```
OPENAI_API_KEY=your_openai_api_key
```

### Testing Locally

```bash
# Start Supabase locally
supabase start

# Test the function
curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/call-llm' \
  --header 'Authorization: Bearer [local_token]' \
  --header 'Content-Type: application/json' \
  --data '{"prompt":"Tell me a joke about programming"}'
```

### Deploying

```bash
supabase functions deploy call-llm
``` 