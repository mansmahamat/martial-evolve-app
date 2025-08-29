import { getAttendanceByUserAndClass } from '@/hooks/useAttendance';
import { supabase } from '../../supabase';
import type {  ClassAttendance } from '@/types/shared';

// Update the UserProfile type to match the actual structure


// Create or update attendance
export const updateAttendance = async (
  userId: string,
  classId: string,
  date: string,
  status: string
): Promise<ClassAttendance> => {
  // First check if attendance record exists
  const existingAttendance = await getAttendanceByUserAndClass(userId, classId, date);
  
  if (existingAttendance) {
    // Update existing record
    const result = await supabase
      .from('team_class_attendance')
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq('id', existingAttendance.id)
      .select()
      .single();

    if (result.error) throw result.error;
    return result.data as ClassAttendance;
  } else {
    // Create new record
    const result = await supabase
      .from('team_class_attendance')
      .insert({
        class_id: classId,
        user_id: userId,
        date,
        status,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();


    console.log('RESULT PLEIN', result);
    if (result.error) throw result.error;
    return result.data as ClassAttendance;
  }
};

