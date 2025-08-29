import { supabase } from '../../supabase';
import { type Database } from '../database.types';

type Competition = Database['public']['Tables']['competitions']['Row'];

  export const getCompetitions = async (userId: string): Promise<Competition[]> => {
    const { data, error } = await supabase
      .from('competitions')
      .select(`
        *
       
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: true });
  
    if (error) throw error;
    return data;
  };