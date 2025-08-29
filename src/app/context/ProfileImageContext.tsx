// src/contexts/ProfileImageContext.tsx
import React, { createContext, useState, useContext } from 'react';

type ProfileImageContextType = {
  imageVersion: number;
  updateImageVersion: () => void;
};

const ProfileImageContext = createContext<ProfileImageContextType>({
  imageVersion: Date.now(),
  updateImageVersion: () => {},
});

export const ProfileImageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [imageVersion, setImageVersion] = useState(Date.now());

  const updateImageVersion = () => {
    setImageVersion(Date.now());
  };

  return (
    <ProfileImageContext.Provider value={{ imageVersion, updateImageVersion }}>
      {children}
    </ProfileImageContext.Provider>
  );
};

export const useProfileImage = () => useContext(ProfileImageContext);