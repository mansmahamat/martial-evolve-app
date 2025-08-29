
import { create } from 'zustand';
import { createJSONStorage, persist, subscribeWithSelector } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { type Database } from '@/lib/db/database.types';
import React from 'react';

// Types
type UserSettings = Database['public']['Tables']['user_settings']['Row'];

interface UserSettingsState {
  userSettingsData: UserSettings | null;
  isHydrated: boolean; // Track if store has loaded from AsyncStorage
  setUserSettings: (userSettings: UserSettings) => void;
  updateUserSettings: (updates: Partial<UserSettings>) => void;
  clearUserSettings: () => void;
  setHydrated: (state: boolean) => void;
}



// Enhanced User Settings Store
export const useUserSettingsStore = create<UserSettingsState>()(
  persist(
    subscribeWithSelector((set, get) => ({
      userSettingsData: null,
      isHydrated: false,
      
      setUserSettings: (userSettings: UserSettings) => 
        set({ userSettingsData: userSettings }),
      
      updateUserSettings: (updates: Partial<UserSettings>) => 
        set((state) => ({
          userSettingsData: state.userSettingsData 
            ? { ...state.userSettingsData, ...updates }
            : null
        })),
      
      clearUserSettings: () => 
        set({ userSettingsData: null }),
      
      setHydrated: (state: boolean) => 
        set({ isHydrated: state }),
    })),
    {
      name: 'user-settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
      // Only persist userSettingsData, not isHydrated
      partialize: (state) => ({ userSettingsData: state.userSettingsData }),
    }
  )
);


export const useUserSettingsSync = (serverUserSettings: UserSettings | undefined) => {
    const { userSettingsData, setUserSettings, isHydrated } = useUserSettingsStore();
    
    React.useEffect(() => {
      // Only sync if store is hydrated and we have server data
      if (isHydrated && serverUserSettings && 
          JSON.stringify(serverUserSettings) !== JSON.stringify(userSettingsData)) {
        setUserSettings(serverUserSettings);
      }
    }, [serverUserSettings, userSettingsData, isHydrated, setUserSettings]);
    
    // Return store data if available, otherwise server data
    return userSettingsData ?? serverUserSettings;
  };


  // Hook to wait for store hydration
export const useStoreHydration = () => {
    const isUserSettingsHydrated = useUserSettingsStore(state => state.isHydrated);
    return {
      isHydrated: isUserSettingsHydrated,
    };
  };