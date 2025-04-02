import { supabase } from "@/lib/supabase";
import { useMutation } from "@tanstack/react-query";

/**
 * Response type from the LLM API call
 */
export type CallLLMResponse = {
  content: string;
  metadata?: {
    tokens?: number;
    model?: string;
    processTime?: number;
  };
};

export const callLLM = async (): Promise<CallLLMResponse> => {
  const { data: { session }, error: sessionError } = await supabase.auth.getSession();

  if (sessionError) {
    console.error('Session Error:', sessionError);
    throw new Error('Failed to get session');
  }

  if (!session?.access_token) {
    throw new Error('No active session');
  }
  
  const { data, error } = await supabase.functions.invoke<CallLLMResponse>('call-llm', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${session.access_token}`,
    },
    // Empty body - extend this for your own use case
    body: {},
  });

  console.log('LLM API Response:', data);

  if (error) {
    console.error('LLM API Error:', error);
    throw new Error(`API call failed: ${error.message}`);
  }
  
  if (!data) {
    throw new Error('No data returned from API');
  }
  
  return data;
};

export const useCallLLM = () => {
  return useMutation({
    mutationFn: callLLM,
  });
};