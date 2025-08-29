import React, { useState, useMemo, useCallback, useRef } from 'react';
import { Box, Heading, Text, HStack, VStack, Pressable, Avatar, AvatarImage, AvatarFallbackText } from '../ui';
import { ScrollView, Dimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, runOnJS } from 'react-native-reanimated';
import { type TeamClass } from '@/types/shared';
import dayjs from 'dayjs';
import { router } from 'expo-router';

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

const WeeklyCalendar = ({ schedule, isLoading: _isLoading, error: _error, selectedDay, setSelectedDay }: { schedule: TeamClass[], isLoading: boolean, error: Error | null, selectedDay: number | null, setSelectedDay: (day: number | null) => void | null }) => {
  
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DD'));


  
  // Use useRef to store selectedDate to avoid unnecessary re-renders
  const selectedDateRef = useRef(dayjs().format('YYYY-MM-DD'));

  // const formatted = dayjs(isoString).format("YYYY-MM-DD");

  // console.log('SELECTED DATE PLEIN',  selectedDate);
  const [weekOffset, setWeekOffset] = useState<number>(0); // 0 = current week, -1 = previous week, 1 = next week
  const translateX = useSharedValue(0);
  const screenWidth = Dimensions.get('window').width;

  // Generate week dates based on offset
  const getWeekData = (offset: number): DayData[] => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + 1 + (offset * 7)); // Monday + offset

    const week: DayData[] = [];
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(startOfWeek);
      currentDate.setDate(startOfWeek.getDate() + i);
      
      const isToday = currentDate.toDateString() === today.toDateString();

      // Get real training data for this day
      const trainingSessions = getTrainingSessionsForDay(i, schedule);

      week.push({
        date: currentDate,
        dayName: dayNames[i],
        dayNumber: currentDate.getDate(),
        monthName: monthNames[currentDate.getMonth()],
        fullDate: currentDate.toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
        isToday,
        trainingSessions,
      });
    }
    return week;
  };

  // Get training sessions for a specific day from real schedule data
  // Memoize the training sessions lookup to avoid recalculation
  const getTrainingSessionsForDay = useCallback((dayIndex: number, schedule: TeamClass[]): TrainingSession[] => {
    const dayOfWeek = dayIndex + 1;
    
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

   // Memoize week data generation
   const weekData = useMemo(() => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + 1 + (weekOffset * 7));

    const week: DayData[] = [];
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(startOfWeek);
      currentDate.setDate(startOfWeek.getDate() + i);
      
      const isToday = currentDate.toDateString() === today.toDateString();
      const trainingSessions = getTrainingSessionsForDay(i, schedule);

      week.push({
        date: currentDate,
        dayName: dayNames[i],
        dayNumber: currentDate.getDate(),
        monthName: monthNames[currentDate.getMonth()],
        fullDate: currentDate.toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
        isToday,
        trainingSessions,
      });
    }
    return week;
  }, [weekOffset, schedule, getTrainingSessionsForDay]);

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

  const navigateWeek = useCallback((direction: 'prev' | 'next') => {
    setWeekOffset(prev => direction === 'prev' ? prev - 1 : prev + 1);
    setSelectedDay(null);
  }, []);

  const goToToday = useCallback(() => {
    setWeekOffset(0);
    setSelectedDay(null);
    
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + 1);
    
    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(startOfWeek);
      currentDate.setDate(startOfWeek.getDate() + i);
      const isToday = currentDate.toDateString() === today.toDateString();
      if (isToday) {
        setTimeout(() => setSelectedDay(i), 100);
        break;
      }
    }
  }, []);

  const handleDayPress = useCallback((index: number) => {
    const newSelectedDay = selectedDay === index ? null : index;
    setSelectedDay(newSelectedDay);
    
    if (newSelectedDay !== null) {
      const formattedDate = dayjs(weekData[index].date).format('YYYY-MM-DD');
      selectedDateRef.current = formattedDate;
    }
  }, [selectedDay, weekData]);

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
              runOnJS(navigateWeek)('prev');
            } else {
              runOnJS(navigateWeek)('next');
            }
          }
          
          translateX.value = withSpring(0, {
            damping: 15,
            stiffness: 150,
          });
        })
        .activeOffsetX([-10, 10])
        .failOffsetY([-20, 20]),
    [screenWidth, navigateWeek]
  );
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  

  const getWeekTitle = useMemo(() => {
    const firstDay = weekData[0];
    const lastDay = weekData[6];
    const year = firstDay.date.getFullYear();
    
    if (firstDay.monthName === lastDay.monthName) {
      return `${firstDay.monthName} ${firstDay.dayNumber} - ${lastDay.dayNumber} ${year}`;
    } else {
      return `${firstDay.monthName} ${firstDay.dayNumber} - ${lastDay.monthName} ${lastDay.dayNumber} ${year}`;
    }
  }, [weekData]);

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
              <AvatarFallbackText >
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

    // Handle session press with current selected date
    const handleSessionPress = useCallback((sessionId: string, teamId: string) => {
      router.push(`/training-session/${sessionId}?date=${selectedDateRef.current}&teamId=${teamId}`);
    }, []);

  return (
   <Box className='mt-10' >
      {/* Header */}
      <HStack className="items-center justify-between mb-4">
        <VStack>
          {/* <Heading className="text-xl font-bold text-gray-900 dark:text-white">
            Weekly Schedule
          </Heading> */}
          <Text className="text-sm text-gray-500 dark:text-gray-400">
            {getWeekTitle}
          </Text>
          <Text className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            Swipe to change weeks
          </Text>
        </VStack>
      </HStack>

      {/* Week Indicator with Today Button */}
      <HStack className="items-center justify-center mb-4 space-x-3">
        {weekOffset !== 0 && (
          <Pressable
            onPress={goToToday}
            className="bg-purple-500 rounded-full px-3 py-1.5 ml-2"
          >
            <Text className="text-white text-xs font-medium">Today</Text>
          </Pressable>
        )}
      </HStack>

      {/* Calendar Days with Swipe Gesture */}
      <GestureDetector gesture={panGesture}>
        <Animated.View style={animatedStyle}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            className="mb-6"
            contentContainerStyle={{ paddingHorizontal: 4 }}
            scrollEnabled={false} 
          >
            <HStack className="space-x-4">
              {weekData.map((day, index) => (
                <Pressable
                  key={`${weekOffset}-${index}`}
                  onPress={() => handleDayPress(index)}
                  className={`mr-2 min-w-[50px] rounded-xl border-2 transition-all ${
                    day.isToday
                      ? 'bg-purple-500 border-purple-500'
                      : selectedDay === index
                      ? 'bg-purple-100 dark:bg-purple-900 border-purple-300 dark:border-purple-700'
                      : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <VStack className="items-center space-y-1">
                    <Text
                      className={`text-xs font-medium ${
                        day.isToday
                          ? 'text-white'
                          : selectedDay === index
                          ? 'text-purple-600 dark:text-purple-300'
                          : 'text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {day.dayName}
                    </Text>
                    <Text
                      className={`text-lg font-bold ${
                        day.isToday
                          ? 'text-white'
                          : selectedDay === index
                          ? 'text-purple-600 dark:text-purple-300'
                          : 'text-gray-900 dark:text-white'
                      }`}
                    >
                      {day.dayNumber}
                    </Text>
                    <Text
                      className={`text-xs ${
                        day.isToday
                          ? 'text-white opacity-80'
                          : selectedDay === index
                          ? 'text-purple-500 dark:text-purple-400'
                          : 'text-gray-400 dark:text-gray-500'
                      }`}
                    >
                      {day.monthName}
                    </Text>
                    
                    {/* Attendee indicator dots */}
                    {/* {day.trainingSessions.length > 0 && (
                      <HStack className="items-center justify-center mt-1 space-x-1">
                        {day.trainingSessions.slice(0, 3).map((session) => {
                          const attendeeCount = session.attendees.filter(a => a.status === "attending").length;
                          if (attendeeCount === 0) return null;
                          
                          return (
                            <View
                              key={session.id}
                              className="w-1.5 h-1.5 rounded-full"
                              style={{
                                backgroundColor: day.isToday 
                                  ? 'rgba(255,255,255,0.8)' 
                                  : session.color || '#8B5CF6'
                              }}
                            />
                          );
                        })}
                      </HStack>
                    )} */}
                  </VStack>
                </Pressable>
              ))}
            </HStack>
          </ScrollView>
        </Animated.View>
      </GestureDetector>

      {/* Training Sessions */}
      {selectedDay !== null && weekData[selectedDay].trainingSessions.length > 0 ? (
        <VStack className="space-y-3">
          <Text className="text-sm font-medium mb-2 text-gray-500 dark:text-gray-400">
            {weekData[selectedDay].fullDate} 
          </Text>
          
          {weekData[selectedDay].trainingSessions.map((session) => (
            <Pressable
              key={session.id}
              className="bg-gray-50 mb-2 dark:bg-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-700"
              onPress={() => handleSessionPress(session.id, schedule[0]?.team_id || '')}
            >
              <HStack className="items-start justify-between">
                <HStack className="items-start space-x-3 flex-1">
                  <Box className={`w-1 h-12 ${getTypeColor(session)} rounded-full`} />
                  
                  <VStack className="flex-1 space-y-2 ml-4">
                    <HStack className="items-center justify-between">
                      <Heading className="text-base font-semibold text-gray-900 dark:text-white">
                        {session.title}
                      </Heading>
                      <Text className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        {session.startTime} - {session.endTime}
                      </Text>
                    </HStack>
                    
                    {session.instructor && (
                      <Text className="text-sm text-gray-600 dark:text-gray-300">
                        with {session.instructor}
                      </Text>
                    )}
                    
                    <HStack className="items-center justify-between">
                      <HStack className="items-center space-x-2">
                        <Box className={`px-2 py-1 rounded-full ${getAgeGroupColor(session.ageGroup)}`}>
                          <Text className="text-xs font-medium">
                            {session.ageGroup}
                          </Text>
                        </Box>
                        <Box className="px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800">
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
      ) : selectedDay !== null ? (
        <VStack className="items-center py-8 space-y-2">
          <Text className="text-4xl">😴</Text>
          <Text className="text-gray-500 dark:text-gray-400 text-center">
            No training scheduled for {weekData[selectedDay].fullDate}
          </Text>
          <Text className="text-sm text-gray-400 dark:text-gray-500 text-center">
            Perfect day for rest and recovery!
          </Text>
        </VStack>
      ) : (
        <VStack className="items-center py-8 space-y-2">
          <Text className="text-4xl">👆</Text>
          <Text className="text-gray-500 dark:text-gray-400 text-center">
            Tap a day to see your training schedule
          </Text>
        </VStack>
      )}
    </Box>
  );
};

export default WeeklyCalendar;