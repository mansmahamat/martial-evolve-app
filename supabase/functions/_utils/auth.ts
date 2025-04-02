// @ts-nocheck
import { createClient } from 'jsr:@supabase/supabase-js@2'

// Create the Supabase client
export const createSupabaseClient = () => {
  return createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_ANON_KEY') ?? '',
  )
}

// Create the Supabase admin client with service role
export const createSupabaseAdmin = () => {
  return createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    }
  )
}

// Authenticate the user from the request
export const authenticateUser = async (req: Request) => {
  const supabaseClient = createSupabaseClient()
  
  const authHeader = req.headers.get('Authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new Error('Missing or invalid authorization header')
  }
  
  const token = authHeader.replace('Bearer ', '')
  const { data: { user }, error } = await supabaseClient.auth.getUser(token)
  
  if (error) {
    throw new Error('Failed to authenticate user')
  }
  
  if (!user) {
    throw new Error('User not found')
  }
  
  return { user, supabaseClient }
}

// Utility function to respond with a JSON error
export const respondWithError = (message: string, status = 400) => {
  return new Response(JSON.stringify({ error: message }), {
    headers: { 'Content-Type': 'application/json' },
    status,
  })
}

// Utility function to respond with JSON success
export const respondWithSuccess = (data: any, status = 200) => {
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' },
    status,
  })
} 