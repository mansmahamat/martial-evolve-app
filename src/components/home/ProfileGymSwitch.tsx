import React from 'react';
import {
  Avatar,
  AvatarFallbackText,
  AvatarImage,
  Box,
  Heading,
  Text,
  HStack,
  VStack,
  Pressable,
} from '../ui';
import {
  UserTeamSettings,
  type UserTeamSettingsWithTeam,
} from '@/types/shared';
import { BellIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { useProfileImage } from '@/app/context/ProfileImageContext';
import { User } from '@supabase/supabase-js';
import { Database } from '@/lib/db/database.types';

const ProfileGymSwitch = ({
  user,
  userTeams,
  setShowActionsheet,
  selectedGymName,
  selectedGymAvatar,
  showActionsheet,
}: {
  user: Database['public']['Tables']['user_settings']['Row'] | null | undefined;
  userTeams?: UserTeamSettingsWithTeam[] | null | undefined;
  setShowActionsheet?: (show: boolean) => void;
  selectedGymName?: string;
  selectedGymAvatar?: string;
  showActionsheet: boolean;
}) => {
  const { colorScheme } = useColorScheme();
  const { imageVersion } = useProfileImage();

  const getImageUrl = (url: string | undefined | null) => {
    if (!url) return undefined;
    return url;
  };

  console.log('selectedGym', user);

  return (
    <Box className="px-6 pb-2 border-b border-gray-200 dark:border-gray-700 pt-4">
      {/* Header with Avatar and User Info */}
      <HStack className="mb-4 items-center justify-between">
        {userTeams && userTeams.length > 0 ? (
          <Pressable onPress={() => setShowActionsheet?.(true)}>
            <HStack className="flex-1 items-center space-x-3">
              {/* Avatar */}
              <Avatar className="h-12 w-12 border-2 border-gray-200 dark:border-gray-700">
                <AvatarFallbackText>
                  {userTeams?.[0].team.name?.charAt(0) ?? 'M'}
                </AvatarFallbackText>
                <AvatarImage
                  source={{ uri: selectedGymAvatar }}
                  className="rounded-full"
                />
              </Avatar>

              {/* User Info */}
              <HStack className="ml-2 items-center">
                <Heading className="text-lg font-bold text-gray-900 dark:text-white">
                  {selectedGymName ?? 'User'}
                </Heading>
                <Text className="text-sm font-black text-gray-500 dark:text-gray-400">
                  {showActionsheet ? (
                    <ChevronUpIcon
                      size={16}
                      color={colorScheme === 'dark' ? '#9CA3AF' : '#6B7280'}
                    />
                  ) : (
                    <ChevronDownIcon
                      size={16}
                      color={colorScheme === 'dark' ? '#9CA3AF' : '#6B7280'}
                    />
                  )}
                </Text>
              </HStack>
            </HStack>
          </Pressable>
        ) : (
          <HStack className="flex-1 items-center space-x-3" />
        )}

        <Box className="h-10 w-10 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
          <Avatar className="h-12 w-12 border-2 border-gray-200 dark:border-gray-700">
            <AvatarFallbackText>
              {user?.first_name?.charAt(0) ?? 'M'}
            </AvatarFallbackText>
            <AvatarImage
              source={{ uri: user?.profile_pic_url ?? '' }}
              className="rounded-full"
            />
          </Avatar>
        </Box>
      </HStack>
    </Box>
  );
};

export default ProfileGymSwitch;
