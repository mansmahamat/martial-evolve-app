import { supabase } from '../../supabase';
import { type Database } from '../database.types';

type BeltHistory = Database['public']['Tables']['belt_history']['Row'];

  export const getBeltProgress = async (userId: string): Promise<BeltHistory[]> => {
    const { data, error } = await supabase
      .from('belt_history')
      .select(`
        *
       
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: true });
  
    if (error) throw error;
    return data;
  };