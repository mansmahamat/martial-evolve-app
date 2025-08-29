import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface GymState {
  selectedGymId: string;
  selectedGymName: string;
  setSelectedGym: (gymId: string, gymName: string, gymAvatar: string) => void;
  selectedGymAvatar: string;
  clearSelectedGym: () => void;
}

export const useGymStore = create<GymState>()(
  persist(
    (set) => ({
      selectedGymId: '',
      selectedGymName: '',
      selectedGymAvatar: '',
      setSelectedGym: (gymId: string, gymName: string, gymAvatar: string) => 
        set({ selectedGymId: gymId, selectedGymName: gymName, selectedGymAvatar: gymAvatar }),
      clearSelectedGym: () => 
        set({ selectedGymId: '', selectedGymName: '' }),
    }),
    {
      name: 'gym-storage', // unique name for AsyncStorage key
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);