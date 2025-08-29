import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import type { UserSettings } from '@/types/shared';
import { getUserSettings, getUserSettingsById, updateUserSettings, createUserSettings } from '@/lib/db/repository/userSettings';

export const useUserSettings = () => {
  return useQuery({
    queryKey: ['userSettings'],
    queryFn: getUserSettings,
  });
};

export const useUserSettingsById = (id: string) => {
  return useQuery({
    queryKey: ['userSettings', id],
    queryFn: () => getUserSettingsById(id),
  });
};

export const useUpdateUserSettings = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updates }: { 
      id: string; 
      updates: Partial<Omit<UserSettings, 'id' | 'created_at' | 'updated_at'>> 
    }) => updateUserSettings(id, updates),
    onSuccess: (data) => {
      void queryClient.invalidateQueries({ queryKey: ['userSettings'] });
      void queryClient.invalidateQueries({ queryKey: ['userSettings', data.id] });
    },
  });
};

export const useCreateUserSettings = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ settings, email }: { 
      settings: Omit<UserSettings, 'id' | 'created_at' | 'updated_at'>,
      email: string
    }) => createUserSettings(settings, email),
    onSuccess: (data) => {
      void queryClient.invalidateQueries({ queryKey: ['userSettings'] });
      void queryClient.invalidateQueries({ queryKey: ['userSettings', data.id] });
    },
  });
}; 