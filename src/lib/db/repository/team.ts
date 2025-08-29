import { supabase } from '../../supabase';
import type { UserTeamSettings, UserTeamSettingsWithTeam } from '@/types/shared';

export const requestToJoinTeam = async (
  userSettingsId: string,
  teamId: string,
  userId: string,
  belt: string,
  weight?: number | null,
  goals?: string[] | null
): Promise<UserTeamSettings> => {
  const { data, error } = await supabase
    .from('user_team_settings')
    .insert({
      user_settings_id: userSettingsId,
      team_id: teamId,
      user_id: userId,
      belt,
      weight,
      goals,
      team_approval: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const getUserTeamSettings = async (userId: string): Promise<UserTeamSettings[]> => {
  const { data, error } = await supabase
    .from('user_team_settings')
    .select('*')
    .eq('user_id', userId);

  if (error) throw error;
  return data;
};

export const updateTeamApproval = async (
  id: string,
  approved: boolean
): Promise<UserTeamSettings> => {
  const { data, error } = await supabase
    .from('user_team_settings')
    .update({
      team_approval: approved,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteTeamRequest = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('user_team_settings')
    .delete()
    .eq('id', id);

  if (error) throw error;
};

export const deleteTeamRequestByUserAndTeam = async (
  userId: string,
  teamId: string
): Promise<void> => {
  const { error } = await supabase
    .from('user_team_settings')
    .delete()
    .eq('user_id', userId)
    .eq('team_id', teamId);

  if (error) throw error;
};

export const checkAllExistingTeamRequest = async (
  userId: string,
): Promise<boolean> => {
  const { data, error } = await supabase
    .from('user_team_settings')
    .select('id')
    .eq('user_id', userId)
    .single();

  if (error && error.code !== 'PGRST116') throw error; // PGRST116 is "no rows returned"
  return !!data;
};

export const getUserTeamSettingsWithTeam = async (userId: string): Promise<UserTeamSettingsWithTeam []> => {
  const { data, error } = await supabase
    .from('user_team_settings')
    .select(`
      *,
      team:Team (
        id,
        name,
        avatarUrl
      )
    `)
    .eq('user_id', userId)
    .eq('team_approval', true); // Only fetch approved team memberships

  if (error) throw error;
  return data;
};

export const checkForNewApprovedTeams = async (
  userId: string,
  lastCheckedTimestamp: string
): Promise<UserTeamSettings[]> => {
  // Get team settings that were approved after the last check
  const { data, error } = await supabase
    .from('user_team_settings')
    .select(`
      *,
      team:Team (
        id,
        name,
        avatarUrl
      )
    `)
    .eq('user_id', userId)
    .eq('team_approval', true)
    .gt('updated_at', lastCheckedTimestamp);

  if (error) throw error;
  return data;
};

export const getLatestTeamApproval = async (userId: string): Promise<string | null> => {
  const { data, error } = await supabase
    .from('user_team_settings')
    .select('updated_at')
    .eq('user_id', userId)
    .eq('team_approval', true)
    .order('updated_at', { ascending: false })
    .limit(1)
    .single();

  if (error && error.code !== 'PGRST116') return null; // PGRST116 is "no rows returned"
  return data?.updated_at ?? null;
}; 