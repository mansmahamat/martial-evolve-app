import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { type ClassAttendance } from '@/types/shared';
import { supabase } from '@/lib/supabase';
import { updateAttendance } from '@/lib/db/repository/attendance';


export const getAttendanceByUserAndClass = async (
  userId: string,
  classId: string,
  date: string 
): Promise<ClassAttendance | null> => {
  console.log('getAttendanceByUserAndClass called with:', { userId, classId, date });
  
  const result = await supabase
    .from('team_class_attendance')
    .select('*')
    .eq('user_id', userId)
    .eq('class_id', classId)
    .eq('date', date)
    .single();

  console.log('POUROU PLEIN', result);  

  if (result.error && result.error.code !== 'PGRST116') throw result.error; // PGRST116 is "no rows returned"
  return result.data as ClassAttendance | null;
};


// Hook to update attendance
export const useUpdateAttendance = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({
      userId,
      classId,
      date,
      status
    }: {
      userId: string;
      classId: string;
      date: string;
      status: string;
      teamId: string; // ✅ add this
    }) => await updateAttendance(userId, classId, date, status),
    
    onMutate: async (variables) => {
      const { userId, classId, date, status } = variables;
      
      await queryClient.cancelQueries({
        queryKey: ['attendance', userId, classId, date]
      });
      
      const previousAttendance = queryClient.getQueryData(['attendance', userId, classId, date]);
      
      queryClient.setQueryData(['attendance', userId, classId, date], (old: ClassAttendance | null) => {
        if (old) return { ...old, status };
        
        return {
          id: 'temp-' + Date.now(),
          user_id: userId,
          class_id: classId,
          date,
          status,
          checked_in: false,
          checked_in_at: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        } as ClassAttendance;
      });
      
      return { previousAttendance, userId, classId, date, teamId: variables.teamId };
    },
    
    onSuccess: async (data, variables) => {
      const { userId, classId, date, teamId } = variables;
      
      queryClient.setQueryData(['attendance', userId, classId, date], data);
      
      // Invalidate attendance-related queries
      await queryClient.invalidateQueries({ queryKey: ['classAttendances', classId, date] });
      await queryClient.invalidateQueries({ queryKey: ['attendancesWithProfiles', classId, date] });
      await queryClient.invalidateQueries({ queryKey: ['classById', classId] });
      
      // ✅ Invalidate schedule so Explorepage updates
      await queryClient.invalidateQueries({ queryKey: ['gymSchedule', teamId] });
    },
    
    onError: (error, variables, context) => {
      if (context) {
        queryClient.setQueryData(
          ['attendance', context.userId, context.classId, context.date],
          context.previousAttendance
        );
      }
      
      console.error('Failed to update attendance:', error);
    }
  });
};


// Hook to get current user's attendance for a specific class
export const useUserAttendance = (userId: string, classId: string, date: string) => {
  return useQuery({
    queryKey: ['attendance', userId, classId, date],
    queryFn: () => getAttendanceByUserAndClass(userId, classId, date),
    enabled: !!(userId && classId && date),
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes
  });
};