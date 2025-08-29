import { supabase } from '../../supabase';
import type { UserSettings } from '@/types/shared';

export const getUserSettings = async (): Promise<UserSettings[]> => {
  const { data, error } = await supabase
    .from('user_settings')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) throw error;
  return data;
};

export const getUserSettingsById = async (id: string): Promise<UserSettings | null> => {
  const { data, error } = await supabase
    .from('user_settings')
    .select('*')
    .eq('user_id', id)
    .single();

  if (error) throw error;
  return data;
};

export const updateUserSettings = async (
  id: string, 
  updates: Partial<Omit<UserSettings, 'id' | 'created_at' | 'updated_at'>>
): Promise<UserSettings> => {
  const { data, error } = await supabase
    .from('user_settings')
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateOneSignalPlayerId = async (
  userId: string,
  oneSignalPlayerId: string
): Promise<void> => {
  const { error } = await supabase
    .from('user_settings')
    .update({
      onesignal_player_id: oneSignalPlayerId,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId);

  if (error) throw error;
};

export const createUserSettings = async (
  settings: Omit<UserSettings, 'id' | 'created_at' | 'updated_at'>,
  email: string
): Promise<UserSettings> => {

  if (!email) {
    console.error('Email missing');
    throw new Error('Email is required');
  }

  const { data: importedStudent } = await supabase
    .from('imported_students')
    .select('*')
    .eq('email', email)
    .single();

  const { data: userSettings, error: settingsError } = await supabase
    .from('user_settings')
    .insert([{
      ...settings,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }])
    .select()
    .single();

  if (settingsError) {
    console.error('Error creating user settings:', settingsError);
    throw settingsError;
  }

  if (importedStudent) {
    const { error: teamSettingsError } = await supabase
      .from('user_team_settings')
      .insert({
        user_settings_id: userSettings.id,
        user_id: settings.user_id,
        team_id: importedStudent.team_id,
        belt: settings.belt,
        weight: settings.weight,
        goals: settings.goals,
        team_approval: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

    if (teamSettingsError) {
      console.error('Error creating team settings:', teamSettingsError);
      throw teamSettingsError;
    }

    const { error: updateError } = await supabase
      .from('imported_students')
      .update({
        status: 'REGISTERED',
        user_id: settings.user_id,
        updated_at: new Date().toISOString(),
      })
      .eq('id', importedStudent.id);

    if (updateError) {
      console.error('Error updating imported student:', updateError);
      throw updateError;
    }
  }

  return userSettings;
}; 