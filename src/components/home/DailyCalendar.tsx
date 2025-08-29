import React, { useState, useMemo, useCallback, useRef } from 'react';
import { Box, Heading, Text, HStack, VStack, Pressable, Avatar, AvatarImage, AvatarFallbackText } from '../ui';
import { ScrollView, Dimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, runOnJS } from 'react-native-reanimated';
import { type TeamClass } from '@/types/shared';
import dayjs from 'dayjs';
import { router } from 'expo-router';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';

interface TrainingSession {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  type: string;
  instructor?: string;
  ageGroup: string;
  groupName: string;
  color: string;
  attendees: any[];
}

interface DayData {
  date: Date;
  dayName: string;
  dayNumber: number;
  monthName: string;
  fullDate: string;
  isToday: boolean;
  trainingSessions: TrainingSession[];
}

const DailyCalendar = ({ 
  schedule, 
  isLoading: _isLoading, 
  error: _error 
}: { 
  schedule: TeamClass[], 
  isLoading: boolean, 
  error: Error | null 
}) => {
  
  const [dayOffset, setDayOffset] = useState<number>(0); // 0 = today, -1 = yesterday, 1 = tomorrow
  const translateX = useSharedValue(0);
  const screenWidth = Dimensions.get('window').width;
  
  // Use useRef to store selected date
  const selectedDateRef = useRef(dayjs().format('YYYY-MM-DD'));

  // Get training sessions for a specific day from real schedule data
  const getTrainingSessionsForDay = useCallback((dayOfWeek: number, schedule: TeamClass[]): TrainingSession[] => {
    const sessionsForDay = schedule.filter(
      (session) => session.day_of_week === dayOfWeek && session.status === 'active'
    );

    return sessionsForDay.map((session) => ({
      id: session.id,
      title: session.title,
      startTime: session.start_time,
      endTime: session.end_time,
      type: session.type,
      instructor: session.coach_name,
      ageGroup: session.age_group,
      groupName: session.group_name,
      color: session.color,
      attendees: session.team_class_attendance || [],
    }));
  }, []);

  // Generate current day data based on offset
  const currentDayData = useMemo((): DayData => {
    const today = new Date();
    const targetDate = new Date(today);
    targetDate.setDate(today.getDate() + dayOffset);
    
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const shortDayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                       'July', 'August', 'September', 'October', 'November', 'December'];
    
    const dayOfWeek = targetDate.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const adjustedDayOfWeek = dayOfWeek === 0 ? 7 : dayOfWeek; // Convert Sunday from 0 to 7 for our schedule
    const isToday = targetDate.toDateString() === today.toDateString();
    
    // Get training sessions for this day
    const trainingSessions = getTrainingSessionsForDay(adjustedDayOfWeek, schedule);

    // Update selected date ref
    selectedDateRef.current = dayjs(targetDate).format('YYYY-MM-DD');

    return {
      date: targetDate,
      dayName: shortDayNames[dayOfWeek],
      dayNumber: targetDate.getDate(),
      monthName: monthNames[targetDate.getMonth()],
      fullDate: targetDate.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      isToday,
      trainingSessions,
    };
  }, [dayOffset, schedule, getTrainingSessionsForDay]);

  const getTypeColor = useCallback((session: TrainingSession) => {
    if (session.color) {
      return `bg-[${session.color}]`;
    }
    
    const colors = {
      'BJJ': 'bg-blue-500',
      'MMA': 'bg-purple-500',
      'BJJ/MMA': 'bg-green-500',
      'boxing': 'bg-red-500',
      'muay-thai': 'bg-orange-500',
      'wrestling': 'bg-green-500',
    };
    return colors[session.type as keyof typeof colors] || 'bg-gray-500';
  }, []);

  const getAgeGroupColor = useCallback((ageGroup: string) => {
    const colors = {
      'Kids (6-12)': 'text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-300',
      'Adults': 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300',
      'Women': 'text-pink-600 bg-pink-100 dark:bg-pink-900 dark:text-pink-300',
      'Teens': 'text-purple-600 bg-purple-100 dark:bg-purple-900 dark:text-purple-300',
    };
    return colors[ageGroup as keyof typeof colors] || 'text-gray-600 bg-gray-100 dark:bg-gray-900 dark:text-gray-300';
  }, []);

  const navigateDay = useCallback((direction: 'prev' | 'next') => {
    setDayOffset(prev => direction === 'prev' ? prev - 1 : prev + 1);
  }, []);

  const goToToday = useCallback(() => {
    setDayOffset(0);
  }, []);

  const getDayTitle = useMemo(() => {
    if (dayOffset === 0) return 'Today';
    if (dayOffset === -1) return 'Yesterday';
    if (dayOffset === 1) return 'Tomorrow';
    
    const date = new Date();
    date.setDate(date.getDate() + dayOffset);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  }, [dayOffset]);

  const panGesture = useMemo(
    () =>
      Gesture.Pan()
        .onUpdate((event) => {
          translateX.value = event.translationX;
        })
        .onEnd((event) => {
          const threshold = screenWidth * 0.25;
          
          if (Math.abs(event.translationX) > threshold || Math.abs(event.velocityX) > 1000) {
            if (event.translationX > 0 || event.velocityX > 0) {
              runOnJS(navigateDay)('prev');
            } else {
              runOnJS(navigateDay)('next');
            }
          }
          
          translateX.value = withSpring(0, {
            damping: 15,
            stiffness: 150,
          });
        })
        .activeOffsetX([-10, 10])
        .failOffsetY([-20, 20]),
    [screenWidth, navigateDay]
  );

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  // Airbnb-style Stacked Avatars Component
  const StackedAvatars = React.memo(({ attendees, maxVisible = 4 }: { attendees: any[], maxVisible?: number }) => {
    const getInitials = (firstName: string, lastName: string) => {
      return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase();
    };

    const attendingAttendees = attendees.filter(attendee => attendee.status === "attending");
    const visibleAttendees = attendingAttendees.slice(0, maxVisible);
    const remainingCount = Math.max(0, attendingAttendees.length - maxVisible);

    if (attendingAttendees.length === 0) return null;

    return (
      <HStack className="items-center -space-x-2">
        {visibleAttendees.map((attendee, index) => (
          <View
            key={`${attendee.user_settings?.id || index}`}
            style={{
              zIndex: maxVisible - index,
              marginLeft: index > 0 ? -8 : 0,
            }}
          >
            <Avatar size="sm" className="w-7 h-7 border-2 border-white dark:border-gray-800">
              <AvatarFallbackText>
                <Text className="text-purple-600 dark:text-purple-300 text-xs font-semibold">
                  {getInitials(
                    attendee.user_settings?.first_name || '', 
                    attendee.user_settings?.last_name || ''
                  )}
                </Text>
              </AvatarFallbackText>
              <AvatarImage 
                source={{ uri: attendee.user_settings?.profile_pic_url as string }} 
                className="rounded-full"
              />
            </Avatar>
          </View>
        ))}
        
        {remainingCount > 0 && (
          <View
            className="w-7 h-7 bg-gray-100 dark:bg-gray-700 rounded-full border-2 border-white dark:border-gray-800 items-center justify-center"
            style={{
              zIndex: 0,
              marginLeft: -8,
            }}
          >
            <Text className="text-gray-600 dark:text-gray-300 text-xs font-semibold">
              +{remainingCount}
            </Text>
          </View>
        )}
      </HStack>
    );
  });

  // Handle session press
  const handleSessionPress = useCallback((sessionId: string, teamId: string) => {
    router.push(`/training-session/${sessionId}?date=${selectedDateRef.current}&teamId=${teamId}`);
  }, []);

  return (
    <Box>
      {/* Header with Navigation */}
      <HStack className="items-center justify-between mb-6">
        <VStack className="flex-1">
          <HStack className="items-center space-x-3">
            <Heading className="text-2xl font-bold text-gray-900 dark:text-white">
              {getDayTitle}
            </Heading>
            {dayOffset !== 0 && (
              <Pressable
                onPress={goToToday}
                className="bg-purple-500 ml-2 rounded-full px-3 py-1.5"
              >
                <Text className="text-white text-xs font-medium">Today</Text>
              </Pressable>
            )}
          </HStack>
         
          <Text className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            Swipe left/right to change days
          </Text>
        </VStack>

        {/* Navigation Buttons */}
        <HStack className="space-x-2">
          <Pressable
            onPress={() => navigateDay('prev')}
            className="bg-gray-100 mr-2 dark:bg-gray-800 rounded-full p-2 border border-gray-200 dark:border-gray-700"
          >
           <ChevronLeft
            size={16}
            color="black"
           />
          </Pressable>
          <Pressable
            onPress={() => navigateDay('next')}
            className="bg-gray-100 dark:bg-gray-800 rounded-full p-2 border border-gray-200 dark:border-gray-700"
          >
            <ChevronRight
            size={16}
            color="black"
           />
          </Pressable>
        </HStack>
      </HStack>

      {/* Day Display with Swipe Gesture */}
      <GestureDetector gesture={panGesture}>
        <Animated.View style={animatedStyle}>
          <VStack className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 mb-6 border border-gray-200 dark:border-gray-700">
            <HStack className="items-center justify-center space-x-4">
              {/* Day Circle */}
              <VStack className="items-center">
                <Box 
                  className={`w-16 h-16 rounded-full items-center justify-center ${
                    currentDayData.isToday 
                      ? 'bg-purple-500' 
                      : 'bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <Text
                    className={`text-2xl font-bold ${
                      currentDayData.isToday
                        ? 'text-white'
                        : 'text-gray-900 dark:text-white'
                    }`}
                  >
                    {currentDayData.dayNumber}
                  </Text>
                </Box>
                <Text
                  className={`text-sm font-medium mt-2 ${
                    currentDayData.isToday
                      ? 'text-purple-600 dark:text-purple-400'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {currentDayData.dayName}
                </Text>
              </VStack>

              {/* Sessions Summary */}
              <VStack className="flex-1 ml-4">
                <Text className="text-lg font-semibold text-gray-900 dark:text-white">
                  {currentDayData.trainingSessions.length === 0 
                    ? 'No training scheduled' 
                    : `${currentDayData.trainingSessions.length} ${
                        currentDayData.trainingSessions.length === 1 ? 'session' : 'sessions'
                      } today`
                  }
                </Text>
                {currentDayData.trainingSessions.length > 0 && (
                  <Text className="text-sm text-gray-500 dark:text-gray-400">
                    {currentDayData.trainingSessions[0].startTime} - {
                      currentDayData.trainingSessions[currentDayData.trainingSessions.length - 1].endTime
                    }
                  </Text>
                )}
              </VStack>
            </HStack>
          </VStack>
        </Animated.View>
      </GestureDetector>

      {/* Training Sessions */}
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {currentDayData.trainingSessions.length > 0 ? (
          <VStack className="space-y-3">
            <Text className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
              Training Sessions
            </Text>
            
            {currentDayData.trainingSessions.map((session) => (
              <Pressable
                key={session.id}
                className="bg-white dark:bg-gray-800 rounded-2xl p-4 mb-3 border border-gray-200 dark:border-gray-700 shadow-sm"
                onPress={() => handleSessionPress(session.id, schedule[0]?.team_id || '')}
              >
                <HStack className="items-start justify-between">
                  <HStack className="items-start space-x-3 flex-1">
                    <Box className={`w-1 h-16 ${getTypeColor(session)} rounded-full`} />
                    
                    <VStack className="flex-1 space-y-3">
                      <VStack className="space-y-1">
                        <Heading className="text-lg font-semibold text-gray-900 dark:text-white">
                          {session.title}
                        </Heading>
                        <Text className="text-base font-medium text-purple-600 dark:text-purple-400">
                          {session.startTime} - {session.endTime}
                        </Text>
                      </VStack>
                      
                      {session.instructor && (
                        <Text className="text-sm text-gray-600 dark:text-gray-300">
                          Instructor: {session.instructor}
                        </Text>
                      )}
                      
                      <HStack className="items-center justify-between">
                        <HStack className="items-center space-x-2">
                          <Box className={`px-3 py-1.5 rounded-full ${getAgeGroupColor(session.ageGroup)}`}>
                            <Text className="text-xs font-medium">
                              {session.ageGroup}
                            </Text>
                          </Box>
                          <Box className="px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-700">
                            <Text className="text-xs font-medium text-gray-600 dark:text-gray-300">
                              {session.groupName}
                            </Text>
                          </Box>
                        </HStack>
                        
                        <StackedAvatars attendees={session.attendees} maxVisible={4} />
                      </HStack>
                    </VStack>
                  </HStack>
                </HStack>
              </Pressable>
            ))}
          </VStack>
        ) : (
          <VStack className="items-center py-12 space-y-4">
            <Text className="text-6xl">😴</Text>
            <VStack className="items-center space-y-2">
              <Text className="text-lg font-medium text-gray-500 dark:text-gray-400 text-center">
                No training scheduled
              </Text>
              <Text className="text-sm text-gray-400 dark:text-gray-500 text-center max-w-xs">
                Perfect day for rest and recovery! Check back tomorrow for your next training session.
              </Text>
            </VStack>
            
            {dayOffset === 0 && (
              <Pressable
                onPress={() => navigateDay('next')}
                className="bg-purple-100 dark:bg-purple-900 rounded-full px-4 py-2 mt-4"
              >
                <Text className="text-purple-600 dark:text-purple-300 text-sm font-medium">
                  Check tomorrow →
                </Text>
              </Pressable>
            )}
          </VStack>
        )}
      </ScrollView>
    </Box>
  );
};

export default DailyCalendar;