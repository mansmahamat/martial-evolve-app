import React from 'react';
import { View, Text, TouchableOpacity, SectionList, RefreshControl, ScrollView } from 'react-native';
import { 
  VStack, 
  HStack, 
  Avatar, 
  AvatarImage, 
  AvatarFallbackText,
  Box
} from '@/components/ui';
import { Skeleton, SkeletonText } from '@/components/ui/skeleton';
import { SafeAreaView } from '@/components/ui/SafeAreaView';
import { useLocalSearchParams, router } from 'expo-router';
import { useClassById } from '@/hooks/useGymSchedule';
import { 
  Check,
  Users,
  X} from 'lucide-react-native';
import { useSession } from '@/hooks/useSession';
import { getAttendanceByUserAndClass, useUpdateAttendance } from '@/hooks/useAttendance';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { type AttendanceStatus } from '@/types/shared';
import dayjs from 'dayjs';
import { usePosts } from '@/hooks/usePosts';

interface UserSettings {
  user_id: string;
  username: string;
  first_name: string;
  last_name: string;
  profile_pic_url: string | null;
  profilePicUri: string | null;
  age: number;
  gender: string;
  belt: string;
  weight: number;
  experience: number;
  martial_art: string[];
  is_child_account: boolean;
}

interface AttendeeData {
  id: string;
  date: string;
  status: string;
  user_id: string;
  checked_in: boolean;
  checked_in_at: string | null;
  user_settings: UserSettings;
}

interface ClassData {
  id: string;
  team_id: string;
  title: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  date: string;
  type: string;
  age_group: string;
  group_name: string;
  color: string;
  created_at: string;
  updated_at: string;
  recurrence: string;
  valid_from: string;
  valid_until: string | null;
  status: string;
  coach_name?: string;
  team_class_attendance: AttendeeData[];
}

interface AttendeeItemProps {
  attendee: AttendeeData;
  index: number;
}

const AttendeeItem: React.FC<AttendeeItemProps> = ({ attendee, index }) => {
  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase();
  };

  const getBeltColor = (belt: string) => {
    const colors = {
      'White': '#F8F9FA',
      'Blue': '#3B82F6',
      'Purple': '#8B5CF6',
      'Brown': '#8E6A37',
      'Black': '#1D1D1F',
    };
    return colors[belt as keyof typeof colors] || '#6B7280';
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'now';
    if (diffInMinutes < 60) return `${diffInMinutes}m`;
    const hours = Math.floor(diffInMinutes / 60);
    if (hours < 24) return `${hours}h`;
    const days = Math.floor(hours / 24);
    return `${days}d`;
  };

  return (
    <TouchableOpacity 
      activeOpacity={0.6}
      className="bg-white dark:bg-black"
    >
      <HStack className="items-center px-4 py-3">
        {/* Instagram-style Profile Picture */}
        <View className="relative mr-3">
                {attendee.user_settings.profile_pic_url ? (
            <Avatar size="md" className="w-14 h-14">
              <AvatarImage 
                source={{ uri: attendee.user_settings.profile_pic_url }} 
                className="rounded-full"
              />
              <AvatarFallbackText >
                <Text className="text-gray-600 dark:text-gray-300 font-semibold">
                      {getInitials(attendee.user_settings.first_name, attendee.user_settings.last_name)}
                </Text>
                    </AvatarFallbackText>
                  </Avatar>
                ) : (
                  <View 
              className="w-14 h-14 rounded-full items-center justify-center"
              style={{ backgroundColor: getBeltColor(attendee.user_settings.belt) }}
            >
              <Text className=" font-semibold text-lg">
                      {getInitials(attendee.user_settings.first_name, attendee.user_settings.last_name)}
                    </Text>
                  </View>
                )}
          
          {/* Online/Status indicator like Instagram */}
          <View 
            className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-white dark:border-black ${
              attendee.checked_in ? 'bg-green-500' : 'bg-gray-400'
            }`}
          />
              </View>
              
        {/* Instagram-style User Info */}
        <VStack className="flex-1 mr-3">
          <HStack className="items-center mb-1">
            <Text className="text-gray-900 dark: font-semibold text-base mr-2">
                  {attendee.user_settings.first_name} {attendee.user_settings.last_name}
                </Text>
            {/* Belt badge like Instagram verified */}
            <View 
              className="px-1.5 py-0.5 rounded"
                    style={{ backgroundColor: getBeltColor(attendee.user_settings.belt) }}
                  >
              <Text 
                className="text-xs font-medium"
                style={{ color: attendee.user_settings.belt === 'White' ? '#1D1D1F' : 'white' }}
              >
                {attendee.user_settings.belt} belt
                    </Text>
            </View>
                </HStack>
          
          {/* Instagram-style subtitle */}
          {/* <Text className="text-gray-500 dark:text-gray-400 text-sm">
            {attendee.checked_in 
              ? `Checked in ${attendee.checked_in_at ? formatTimeAgo(attendee.checked_in_at) + ' ago' : ''}`
              : `@${attendee.user_settings.username} • ${attendee.user_settings.experience}y experience`
            }
          </Text> */}
              </VStack>
              
        {/* Instagram-style Right Side */}
        {/* <VStack className="items-end">
                {attendee.checked_in_at && (
            <Text className="text-gray-400 dark:text-gray-500 text-xs mb-1">
              {formatTimeAgo(attendee.checked_in_at)}
                  </Text>
                )}
          
          {attendee.checked_in ? (
            <View className="w-2 h-2 bg-green-500 rounded-full" />
          ) : (
            <View className="w-6 h-6 border-2 border-gray-300 dark:border-gray-600 rounded-full" />
          )}
              </VStack> */}
            </HStack>
      
      {/* Instagram-style separator */}
      <View className="h-px bg-gray-100 dark:bg-gray-800 ml-17" />
      </TouchableOpacity>
  );
};

const TrainingSessionPage = () => {
  const { session } = useSession();
  const { id, date, teamId } = useLocalSearchParams(); 
  const { data: classData, isLoading: isLoadingClass, error } = useClassById(id as string);




  const { data: currentUserAttendance, isLoading: isLoadingAttendance } = useQuery({
    queryKey: ['attendance', session?.user.id, id, date],
    queryFn: () => getAttendanceByUserAndClass(
      session?.user.id ?? '', 
      id as string, 
      date as string
    ),
    enabled: !!(session?.user.id && id && date),
  });

  const updateAttendanceMutation = useUpdateAttendance();


  const isCurrentlyAttending = currentUserAttendance?.status === 'attending';
  const isUpdating = updateAttendanceMutation.isPending;

  const [refreshing, setRefreshing] = React.useState(false);
  
  // Extract data safely with default values
  const classInfo = classData as ClassData | undefined;
  

  
  

 

  // Extract data safely with default values
  const attendees = classInfo?.team_class_attendance ?? [];
  const attendeeFiltered = attendees.filter((attendee: AttendeeData) => attendee.status === 'attending');

  // Group attendees by status for SectionList - moved before early returns


  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Add your refresh logic here
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const handleAttendanceToggle = async () => {
    if (!session?.user.id ||  isUpdating) return;
    
    const newStatus = isCurrentlyAttending ? 'not_attending' : 'attending';
    updateAttendanceMutation.mutate({
      userId: session.user.id,
      classId: id as string,
      date: date as string,
      status: newStatus,
      teamId: teamId as string // pass teamId for gymSchedule
    });
  };

 

  // Early returns after all hooks
  if (isLoadingClass) {
    return (
      <SafeAreaView className="flex-1">
        <ScrollView
          className="flex-1" 
          contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 24 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Skeleton */}
          <Box className="px-6 pt-6 pb-8 rounded-b-3xl bg-gradient-to-br from-purple-400 to-purple-600 mb-4">
            <TouchableOpacity className="mb-4">
              <Text className="text-white text-lg font-medium">← Back</Text>
            </TouchableOpacity>
          </Box>

          {/* Training Info Card Skeleton */}
          <VStack space="sm" className="px-4 -mt-6 mb-6">
            <Box className="bg-white dark:bg-gray-900 rounded-3xl p-6 mx-0 shadow-sm border border-gray-100 dark:border-gray-800">
              {/* Title Skeleton */}
              <HStack className="items-center justify-between mb-4">
                <SkeletonText _lines={1} className="h-8 w-48" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </HStack>

              {/* Time Skeleton */}
              <VStack className="space-y-2 mb-6">
                <SkeletonText _lines={1} className="h-12 w-64" />
                <SkeletonText _lines={1} className="h-4 w-32" />
              </VStack>

              {/* Details Skeleton */}
              <VStack className="space-y-3 mb-6">
                <SkeletonText _lines={1} className="h-6 w-40" />
                <SkeletonText _lines={4} className="h-4 w-full" gap={3} />
              </VStack>

              {/* Button Skeleton */}
              <Skeleton className="w-full h-14 rounded-2xl" />
            </Box>

            {/* Stats Card Skeleton */}
            <Box className="bg-gray-50 dark:bg-gray-800 rounded-3xl p-6 mx-0 border border-gray-100 dark:border-gray-700">
              <HStack className="items-center justify-between">
                <VStack className="items-center flex-1">
                  <SkeletonText _lines={1} className="h-8 w-12" />
                  <SkeletonText _lines={2} className="h-4 w-16" />
                </VStack>
              </HStack>
            </Box>
          </VStack>

          {/* Attendees List Skeleton */}
          <View className="flex-1 bg-white dark:bg-black">
            <View className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
              <SkeletonText _lines={1} className="h-6 w-32" />
            </View>
            
            {/* Skeleton Attendee Items */}
            {Array.from({ length: 5 }).map((_, index) => (
              <View key={index}>
                <HStack className="items-center px-4 py-3">
                  <Skeleton className="w-14 h-14 rounded-full mr-3" />
                  <VStack className="flex-1 mr-3">
                    <SkeletonText _lines={1} className="h-5 w-40 mb-1" />
                    <SkeletonText _lines={1} className="h-4 w-24" />
                  </VStack>
                </HStack>
                <View className="h-px bg-gray-100 dark:bg-gray-800 ml-17" />
              </View>
            ))}
        </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView className="flex-1">
        <View className="flex-1 items-center justify-center">
          <Text className="text-lg text-red-600">Error loading class data</Text>
        </View>
      </SafeAreaView>
    );
  }

  const formatTime = (time: string) => {
    return new Date(`2000-01-01T${time}`).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const pastDate = () => {
    const isPast = dayjs(classInfo?.team_class_attendance[0]?.date ).isBefore(dayjs(), "day");
    return isPast;
  };


  const AttendanceButton = () => {
    if (isLoadingAttendance) {
      return (
        <Skeleton className="w-full h-14 rounded-2xl" />
      );
    }

    const buttonConfig = isCurrentlyAttending 
      ? {
          text: 'Leave Training',
          icon: <X size={20} color="white" />,
          backgroundColor: '#EF4444', // Red color for leave
        }
      : {
          text: 'Join Training', 
          icon: <Check size={20} color="white" />,
          backgroundColor: classInfo?.color ?? '#10B981', // Green color for join
        };

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        className={`w-full rounded-2xl p-4 items-center flex-row justify-center space-x-2 ${
          isUpdating ? 'opacity-60' : ''
        } ${pastDate() ? 'hidden' : ''}`}
        style={{ backgroundColor: buttonConfig.backgroundColor  }}
        onPress={handleAttendanceToggle}
        disabled={isUpdating || pastDate()}
      >
        {isUpdating ? (
          <>
            {/* You can add a loading spinner here */}
            <Text className="text-white text-lg font-semibold">
              Updating...
            </Text>
          </>
        ) : (
          <>
            {buttonConfig.icon}
            <Text className="text-white text-lg font-semibold">
              {buttonConfig.text}
            </Text>
          </>
        )}
      </TouchableOpacity>
    );
  };


  const getDayName = (dayOfWeek: number) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[dayOfWeek];
  };

  const getTypeColor = (type: string): [string, string] => {
    const colors: Record<string, [string, string]> = {
      'BJJ': ['#2A9D8F', '#21B5A0'],
      'MMA': ['#E63946', '#FF6B6B'],
      'Boxing': ['#F77F00', '#FCBF49'],
      'Muay Thai': ['#6F1D1B', '#BB9457'],
    };
    return colors[type] ?? ['#6B7280', '#9CA3AF'];
  };

  return (
    <SafeAreaView className="flex-1">
       <ScrollView
        className="flex-1" 
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 24 }}
        showsVerticalScrollIndicator={false}
      >
      {/* Header with Purple Gradient - matching your brand */}
      <Box
        className="px-6 pt-6 pb-8 rounded-b-3xl bg-gradient-to-br from-purple-400 to-purple-600"
      >
        <TouchableOpacity 
          onPress={() => router.back()}
          className="mb-4"
        >
          <Text className=" text-lg font-medium">← Back</Text>
        </TouchableOpacity>
        
        
      </Box>

      {/* Training Info Card - Subscription Style */}
      <VStack space="sm" className="px-4 -mt-6 mb-6">
        <Box className="bg-white dark:bg-gray-900 rounded-3xl p-6 mx-0 shadow-sm border border-gray-100 dark:border-gray-800">
          {/* Training Title with Badge */}
                      <HStack className="items-center justify-between mb-4">
              <HStack className="items-center space-x-3">
                <SkeletonText 
                  isLoaded={!!classInfo?.title}
                  _lines={1} 
                  className="h-8 w-48"
                >
                  <Text className="text-2xl font-bold text-gray-900 dark:text-white">
                    {classInfo?.title}
                  </Text>
                </SkeletonText>
              </HStack>
              <Skeleton 
                isLoaded={!!classInfo?.type}
                className="h-6 w-16 rounded-full"
              >
                <Box 
                  className="px-3 py-1 rounded-full"
                  style={{ backgroundColor: classInfo?.color ?? '#8B5CF6' }}
                >
                  <Text className="text-white text-xs font-semibold">
                    {classInfo?.type}
              </Text>
                </Box>
              </Skeleton>
            </HStack>

                      {/* Time and Duration */}
            <VStack className="space-y-2 mb-6">
              <HStack className="items-center justify-between">
                <SkeletonText 
                  isLoaded={!!(classInfo?.start_time && classInfo?.end_time)}
                  _lines={1} 
                  className="h-12 w-64"
                >
                  <Text className="text-4xl font-bold text-gray-900 dark:text-white">
                    {formatTime(classInfo?.start_time ?? '')} - {formatTime(classInfo?.end_time ?? '')}
                  </Text>
                </SkeletonText>
              </HStack>
              <SkeletonText 
                isLoaded={!!(classInfo?.start_time && classInfo?.end_time)}
                _lines={1} 
                className="h-4 w-32"
              >
                <Text className="text-sm text-gray-500 dark:text-gray-400">
                  {classInfo?.start_time && classInfo?.end_time ? 
                    Math.round((new Date(`2000-01-01T${classInfo.end_time}`).getTime() - new Date(`2000-01-01T${classInfo.start_time}`).getTime()) / (1000 * 60))
                    : 0
                  } minutes
                </Text>
              </SkeletonText>
            </VStack>

                      {/* Training Details */}
            <VStack className="space-y-3 mb-6">
              <SkeletonText 
                isLoaded={!!classInfo}
                _lines={1} 
                className="h-6 w-40"
              >
                <Text className="text-lg font-semibold text-gray-900 dark:text-white">
                  Training Details: 
                </Text>
              </SkeletonText>
            
           {classInfo?.coach_name && <HStack className="items-center space-x-3">
              <Box style={{ backgroundColor: classInfo?.color ?? '#8B5CF6' }} className="w-2 h-2 mr-1 rounded-full" />
              <Text className="text-gray-600 dark:text-gray-300">
                Instructor: {classInfo?.coach_name ?? 'Coach'}
              </Text>
            </HStack>}
            
          {classInfo?.group_name && <HStack className="items-center space-x-3">
              <Box style={{ backgroundColor: classInfo?.color ?? '#8B5CF6' }} className="w-2 h-2 mr-1 rounded-full" />
              <Text className="text-gray-600 dark:text-gray-300">
                Level: {classInfo?.group_name}
              </Text>
            </HStack>}
            
            {classInfo?.age_group && <HStack className="items-center space-x-3">
              <Box style={{ backgroundColor: classInfo?.color ?? '#8B5CF6' }} className="w-2 h-2 mr-1 rounded-full" />
              <Text className="text-gray-600 dark:text-gray-300">
                Age Group: {classInfo?.age_group}
              </Text>
            </HStack>}
            
           
        </VStack>

                      {/* CTA Button */}
            <Skeleton 
              isLoaded={!!classInfo}
              className="w-full h-14 rounded-2xl"
            >
              {/* <TouchableOpacity
                activeOpacity={0.8}
                className="w-full rounded-2xl p-4 items-center"
                style={{ backgroundColor: classInfo?.color ?? '#007AFF' }}
                onPress={() => handleAttendanceResponse(currentUserAttendance?.status === 'attending' ? 'absent' : 'attending')}
              >
                <Text className="text-white text-lg font-semibold">
                  {currentUserAttendance?.status === 'attending' ? 'Leave Training' : 'Join Training'}
                </Text>
              </TouchableOpacity> */}
              <AttendanceButton />
            </Skeleton>

         
      </Box>

        {/* Quick Stats Card */}
        <Box className="bg-gray-50 dark:bg-gray-800 rounded-3xl p-6 mx-0 border border-gray-100 dark:border-gray-700">
         {attendeeFiltered.length > 0 && <HStack className="items-center justify-between">
                <VStack className="items-center flex-1">
                  <Text className="text-3xl font-bold text-gray-900 dark:">
                      {attendeeFiltered.length}
                    </Text>
                  <Text className="text-sm text-gray-500 dark:text-gray-400 text-center">
                    Total{'\n'}Attendees
                    </Text>
                  </VStack>
                  
              
                  
                
                </HStack>}
        </Box>
      </VStack>

      {/* Instagram-style Attendees List */}
      <View className="flex-1 bg-white dark:bg-black">
        {/* Instagram-style header */}
       {attendeeFiltered.length > 0 && <View className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
          <Text className="text-gray-900 dark: font-semibold text-base">
            Attendees ({attendeeFiltered.length})
          </Text>
        </View>}
        
        <SectionList
          sections={[{ title: 'All', data: attendeeFiltered, key: 'all' }]}
          keyExtractor={(item: AttendeeData) => item.id}
          renderItem={({ item, index }) => (
            <AttendeeItem attendee={item} index={index} />
          )}
          stickySectionHeadersEnabled={false}
          showsVerticalScrollIndicator={false}
          className="bg-white dark:bg-black flex-1"
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#262626"
              colors={['#262626']}
            />
          }
          ListEmptyComponent={() => (
            <VStack className="items-center justify-center py-16 space-y-4">
              <View className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full items-center justify-center">
                <Users size={28} color="#8E8E93" />
              </View>
              <VStack className="items-center space-y-1">
                <Text className="text-lg font-medium text-gray-900 dark:">
                  No attendees yet
                </Text>
                <Text className="text-sm text-gray-500 dark:text-gray-400">
                  Pull down to refresh
                </Text>
              </VStack>
            </VStack>
          )}
        />
      </View>
      </ScrollView>
    </SafeAreaView>
  );
};

    export default TrainingSessionPage;
