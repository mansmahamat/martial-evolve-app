import { type TeamClass } from '@/types/shared';
import { supabase } from '../../supabase';

export const getGymScheduleByTeamId = async (teamId: string) => {
    // First get the schedule with attendance
    const { data: scheduleData, error: scheduleError } = await supabase
      .from('team_classes')
      .select(`
        *,
        team_class_attendance(
          id,
          user_id,
          date,
          status,
          checked_in,
          checked_in_at
        )
      `)
      .eq('team_id', teamId);
    
    if (scheduleError) throw scheduleError;
    
    // Extract all unique user IDs from attendance records
    const userIds = new Set();
    scheduleData?.forEach(classItem => {
      classItem.team_class_attendance?.forEach(attendance => {
        if (attendance.user_id) {
          userIds.add(attendance.user_id);
        }
      });
    });
    
    // Get user settings for all these users
    const { data: userData, error: userError } = await supabase
      .from('user_settings')
      .select(`
        user_id,
        username,
        first_name,
        last_name,
        profile_pic_url,
        profilePicUri,
        age,
        gender,
        belt,
        weight,
        experience,
        martial_art,
        is_child_account
      `)
      .in('user_id', Array.from(userIds));
    
    if (userError) throw userError;
    
    // Create a user lookup map
    const userMap = {};
    userData?.forEach(user => {
      userMap[user.user_id] = user;
    });
    
    // Merge user data with attendance records
    const enrichedData = scheduleData?.map(classItem => ({
      ...classItem,
      team_class_attendance: classItem.team_class_attendance?.map(attendance => ({
        ...attendance,
        user_settings: userMap[attendance.user_id] || null
      }))
    }));

    
    return enrichedData;
  };


  export const getClassById = async (classId: string) => {
    // First get the schedule with attendance
    const { data: scheduleData, error: scheduleError } = await supabase
      .from('team_classes')
      .select(`
        *,
        team_class_attendance(
          id,
          user_id,
          date,
          status,
          checked_in,
          checked_in_at
        )
      `)
      .eq('id', classId);


    if (scheduleError) throw scheduleError;
    
    // Extract all unique user IDs from attendance records
    const userIds = new Set();
    scheduleData?.forEach(classItem => {
      classItem.team_class_attendance?.forEach(attendance => {
        if (attendance.user_id) {
          userIds.add(attendance.user_id);
        }
      });
    });

    
    // Get user settings for all these users
    const { data: userData, error: userError } = await supabase
      .from('user_settings')
      .select(`
        user_id,
        username,
        first_name,
        last_name,
        profile_pic_url,
        profilePicUri,
        age,
        gender,
        belt,
        weight,
        experience,
        martial_art,
        is_child_account
      `)
      .in('user_id', Array.from(userIds) as string[]    );
    
    if (userError) throw userError;
    
    // Create a user lookup map
    const userMap = {};
    userData?.forEach(user => {
      userMap[user.user_id] = user;
    });
    
    // Merge user data with attendance records
    const enrichedData = scheduleData?.map(classItem => ({
      ...classItem,
      team_class_attendance: classItem.team_class_attendance?.map(attendance => ({
        ...attendance,
        user_settings: userMap[ attendance.user_id] || null
      }))
    }));

    
    return enrichedData?.[0];
  };

