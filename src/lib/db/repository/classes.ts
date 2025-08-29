import { supabase } from '../../supabase';
import { type Database } from '../database.types';

type AttendanceWithClassAndTeam = Database['public']['Tables']['team_class_attendance']['Row'] & {
    team_classes: Database['public']['Tables']['team_classes']['Row'] & {
      Team: Database['public']['Tables']['Team']['Row'];
    };
  };

  export const getClasses = async (userId: string): Promise<AttendanceWithClassAndTeam[]> => {
    const { data, error } = await supabase
      .from('team_class_attendance')
      .select(`
        *,
        team_classes!inner (
          *,
          Team!inner (
            *
          )
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: true });
  
    if (error) throw error;
    return data;
  };