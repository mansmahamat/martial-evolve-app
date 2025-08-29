import React, { useContext, useEffect, useState } from 'react';
import Banner from '../../../components/Banner';
import { ScrollView } from 'react-native';
import { Avatar, AvatarFallbackText, AvatarImage, Box, Heading, HStack, VStack } from '@/components/ui';
import { Text } from '@/components/ui';
import { SafeAreaView } from '@/components/ui/SafeAreaView';
import * as WebBrowser from 'expo-web-browser';
import { Link, LinkText } from '@/components/ui';
import BottomSection from '../../../components/home/BottomSection';
import TopSection from '../../../components/home/TopSection';
import config from '../../../../config';
import { useProducts } from '@/hooks/product';
import { i18n } from '@/i18n';
import { useUserSettingsById } from '@/hooks/useUserSetting';
import { SessionContext } from '@/provider/SessionProvider';
import ProfileGymSwitch from '@/components/home/ProfileGymSwitch';
import { useUserTeams } from '@/hooks/useUserTeams';
import { Actionsheet, ActionsheetItem, ActionsheetDragIndicator, ActionsheetBackdrop, ActionsheetContent, ActionsheetDragIndicatorWrapper, ActionsheetItemText } from '@/components/ui/actionsheet';
import { MapPinIcon, PlusIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import FitnessWidget from '@/components/home/FitnessWidget';
import WeeklyCalendar from '@/components/home/WeeklyCalendar';
import { useGymSchedule } from '@/hooks/useGymSchedule';
import Feed from '@/components/home/Feed';
import { usePosts } from '@/hooks/usePosts';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc.js';
import timezone from 'dayjs/plugin/timezone.js';
import { router } from 'expo-router';
import { useGymStore } from '@/app/store/gymStore';
import { useStoreHydration, useUserSettingsStore, useUserSettingsSync } from '@/app/store/userSettingsStore';
import { Database } from '@/lib/db/database.types';
import DailyCalendar from '@/components/home/DailyCalendar';
dayjs.extend(utc);
dayjs.extend(timezone);

const MemoizedWeeklyCalendar = React.memo(WeeklyCalendar);

const Explorepage = () => {
  const { data: products } = useProducts();
  const { session } = useContext(SessionContext);
  
  // Server data
  const { data: serverUserSettings } = useUserSettingsById(session?.user.id ?? '');
   // Sync server data with store and get effective settings
   const userSettings = useUserSettingsSync(serverUserSettings as Database['public']['Tables']['user_settings']['Row'] | undefined);
  // const { data: userSettings } = useUserSettingsById( session?.user.id ?? '');
  const { data: userTeams } = useUserTeams(session?.user.id ?? '');

  const { selectedGymId, selectedGymName, setSelectedGym, selectedGymAvatar } = useGymStore();


  const { data: schedule, isLoading: isLoadingSchedule, error: errorSchedule } = useGymSchedule(selectedGymId ?? userTeams?.[0]?.team.id);
  const { data: posts, isLoading: isLoadingPosts } = usePosts(selectedGymId ?? userTeams?.[0]?.team.id);





  
  const { colorScheme } = useColorScheme();


  const [showActionsheet, setShowActionsheet] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number | null>(
    dayjs().day()
  );




    // Use Zustand store instead of local state
  

  const handleViewAllPosts = () => {
    // Navigate to the full feed screen
    // Assuming you have a route like /feed/[id] where id is the team id
    if (selectedGymId) {
      router.push(`/team/${selectedGymId}/feed`);
    }
  };



  return (
    <SafeAreaView >
      <ProfileGymSwitch user={userSettings} userTeams={userTeams} setShowActionsheet={setShowActionsheet} selectedGymName={selectedGymName ?? userTeams?.[0]?.team.name ?? ''} selectedGymAvatar={selectedGymAvatar ?? userTeams?.[0]?.team.avatarUrl  ?? '' }  showActionsheet={showActionsheet} />
      
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 mt-2 h-[1px]">
      <FitnessWidget />
     {schedule && schedule.length > 0 && <Box className="flex mt-10 flex-col gap-4">
        <Box className="bg-white dark:bg-gray-900 rounded-3xl p-6 mx-4 shadow-sm border border-gray-100 dark:border-gray-800">
       <DailyCalendar schedule={schedule ?? []} isLoading={isLoadingSchedule} error={errorSchedule} selectedDay={selectedDay} setSelectedDay={setSelectedDay} />
       </Box>
      </Box>}
      
      {posts && posts.length > 0 && <Box className="bg-white dark:bg-gray-900 lex mt-10 flex-col gap-4 rounded-3xl p-6 mx-4 shadow-sm border border-gray-100 dark:border-gray-800">
      <HStack className="items-center justify-between mb-4">
        <VStack>
          <Heading className="text-xl font-bold text-gray-900 dark:text-white">
            Feed
          </Heading>
          
        </VStack>
      </HStack>
      <Feed
          posts={posts ?? []}
          isLoading={isLoadingPosts}
          variant="home"
          limit={2} // Show only 2 latest posts
          showPinned={false} // Don't show pinned posts on home
          scrollEnabled={false} // Disable internal scrolling
          onLike={() => console.log('onLike')}
          onComment={() => console.log('onComment')}
          onLoadMoreComments={() => console.log('onLoadMoreComments')}
          onViewAllPosts={handleViewAllPosts} // Add navigation handler
        />
      </Box>}

       
      </ScrollView>
      <Actionsheet isOpen={showActionsheet} onClose={() => setShowActionsheet(false)}>
        <ActionsheetBackdrop />
        <ActionsheetContent className="z-50">
          <ActionsheetDragIndicatorWrapper>
            <ActionsheetDragIndicator />
          </ActionsheetDragIndicatorWrapper>
          
          <Box className="w-full p-4">
            <Heading className="text-xl font-bold text-center mb-4">
              Select Training Location
            </Heading>
            
            {/* Current Teams */}
            {userTeams && userTeams.length > 0 && (
              <VStack className="space-y-2 mb-6">
                <Text className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-2">
                  Your Teams
                </Text>
                {userTeams.map((userTeam) => (
                  <ActionsheetItem
                    key={userTeam.team.id}
                    onPress={() => {
                      setSelectedGym(userTeam.team.id ?? '', userTeam.team.name, userTeam.team.avatarUrl ?? '');
                      setShowActionsheet(false);
                    }}
                  >
                    <HStack className="items-center justify-between space-x-3 w-full">
                      <Avatar className="w-8 h-8">
                       
                        <AvatarFallbackText >
                         {userTeam.team.name.charAt(0)}
                        </AvatarFallbackText>
                        <AvatarImage source={{ uri: userTeam.team.avatarUrl }} className="rounded-full" />
                      </Avatar>
                      <VStack className="flex-1 ml-2">
                        <ActionsheetItemText className="font-semibold">
                          {userTeam.team.name}
                        </ActionsheetItemText>
                        
                      </VStack>
                      {selectedGymName === userTeam.team.name && (
                        <Box className="w-2 h-2 bg-green-500 rounded-full" />
                      )}
                    </HStack>
                  </ActionsheetItem>
                ))}
              </VStack>
            )}
            
            {/* Add New Team Option */}
            <ActionsheetItem
              onPress={() => {
                setShowActionsheet(false);
                // Navigate to team search/join flow
                console.log('Navigate to join team');
              }}
            >
              <HStack className="items-center space-x-3 w-full">
                <Box className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full items-center justify-center">
                  <PlusIcon size={16} color={colorScheme === 'dark' ? '#60A5FA' : '#3B82F6'} />
                </Box>
                <VStack className="flex-1">
                  <ActionsheetItemText className="font-semibold text-blue-600 dark:text-blue-400">
                    Join New Team
                  </ActionsheetItemText>
                  <Text className="text-gray-500 text-sm">
                    Find and request to join a team
                  </Text>
                </VStack>
              </HStack>
            </ActionsheetItem>
            
           
          </Box>
        </ActionsheetContent>
      </Actionsheet>
    </SafeAreaView>
  );
};

export default Explorepage;
