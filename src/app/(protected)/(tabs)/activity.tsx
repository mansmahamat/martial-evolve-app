import React, { useContext, useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, View } from 'react-native';
import {
  Avatar,
  AvatarFallbackText,
  AvatarImage,
  Box,
  Heading,
  HStack,
  Text,
  VStack,
} from '@/components/ui';
import { SafeAreaView } from '@/components/ui/SafeAreaView';
import { SessionContext } from '@/provider/SessionProvider';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc.js';
import timezone from 'dayjs/plugin/timezone.js';
import { useUserSettingsStore } from '@/app/store/userSettingsStore';
import ProfileGymSwitch from '@/components/home/ProfileGymSwitch';
import { useClasses } from '@/hooks/useClass';
// import {Calendar, CalendarList, Agenda} from 'react-native-calendars';
import {
  Calendar,
  toDateId,
  CalendarTheme,
  useOptimizedDayMetadata,
  CalendarItemDayWithContainerProps,
  useCalendar,
} from '@marceloterreiro/flash-calendar';
import { type Database } from '@/lib/db/database.types';
import {
  CheckIcon,
  ChevronLeft,
  ChevronRight,
  MapPin,
  User2Icon,
} from 'lucide-react-native';
import { imageSport } from '@/helpers/imageSport';
import { SelectOption } from '@/types/shared';
import ScrollNavigator from '@/components/ScrollNavigator';
import { useGymSchedule } from '@/hooks/useGymSchedule';
import { useGymStore } from '@/app/store/gymStore';
import GymScheduleView from '@/components/calendar/GymScheduleView';
import { ScheduleClass } from '@/types/shared';
import WeeklyCalendar from '@/components/home/WeeklyCalendar';
dayjs.extend(utc);
dayjs.extend(timezone);

type AttendanceWithClassAndTeam =
  Database['public']['Tables']['team_class_attendance']['Row'] & {
    team_classes: Database['public']['Tables']['team_classes']['Row'] & {
      Team: Database['public']['Tables']['Team']['Row'];
    };
  };

const linearAccent = '#ad8bfa';

const CustomDayWithDot = ({
  metadata: baseMetadata,
  onPress,
  theme,
  dayHeight,
  daySpacing,
  containerTheme,
  calendarInstanceId,
  classesData = [],
}: CalendarItemDayWithContainerProps & {
  classesData?: AttendanceWithClassAndTeam[];
}) => {
  const metadata = useOptimizedDayMetadata(baseMetadata, calendarInstanceId);

  // Find classes for this date
  const classForDate = classesData.find(item => item.date === metadata.id);

  // Determine dot color and visibility
  const getDotStyle = () => {
    if (!classForDate) return null;

    const { status, checked_in } = classForDate;

    if (status === 'attending' && checked_in) {
      return {
        backgroundColor: '#ff7300',
        opacity: 1,
      };
    } else if (status === 'attending' && !checked_in) {
      return {
        backgroundColor: '#2a1065',
        opacity: 0.7,
      };
    }

    return null;
  };

  const dotStyle = getDotStyle();

  return (
    <Calendar.Item.Day.Container
      dayHeight={dayHeight}
      daySpacing={daySpacing}
      isStartOfWeek={metadata.isStartOfWeek}
      shouldShowActiveDayFiller={
        metadata.isRangeValid && !metadata.isEndOfWeek
          ? !metadata.isEndOfRange
          : false
      }
      theme={containerTheme}>
      <Calendar.Item.Day
        height={dayHeight}
        metadata={metadata}
        onPress={onPress}
        theme={theme}>
        <View
          style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
          <Text
            style={{
              color: metadata.state === 'active' ? '#ffffff' : '#000000',
              fontSize: 16,
              fontWeight: metadata.isToday ? 'bold' : 'normal',
            }}>
            {metadata.displayLabel}
          </Text>

          {/* Dot indicator */}
          {dotStyle && (
            <View
              style={{
                width: 6,
                height: 6,
                borderRadius: 3,
                marginTop: 2,
                ...dotStyle,
              }}
            />
          )}
        </View>
      </Calendar.Item.Day>
    </Calendar.Item.Day.Container>
  );
};

const linearTheme: CalendarTheme = {
  rowMonth: {
    content: {
      textAlign: 'center',
      color: '#8b5cf6',
      fontWeight: '900',
    },
  },
  rowWeek: {
    container: {
      borderBottomWidth: 1,
      borderBottomColor: 'transparent',
      borderStyle: 'solid',
    },
  },
  itemWeekName: { content: { color: '#2a1065', fontWeight: '600' } },
  itemDayContainer: {
    activeDayFiller: {
      backgroundColor: linearAccent,
    },
  },
  itemDay: {
    idle: ({ isPressed, isWeekend }) => ({
      container: {
        backgroundColor: isPressed ? linearAccent : 'transparent',
        borderRadius: 4,
      },
      content: {
        color: isWeekend && !isPressed ? '#2a1065' : '#2a1065',
      },
    }),
    today: ({ isPressed }) => ({
      container: {
        borderColor: linearAccent,
        borderRadius: isPressed ? 4 : 30,
        backgroundColor: isPressed ? linearAccent : 'transparent',
      },
      content: {
        color: isPressed ? '#ffffff' : 'rgba(255, 255, 255, 0.5)',
      },
    }),
    active: ({ isEndOfRange, isStartOfRange }) => ({
      container: {
        backgroundColor: linearAccent,
        borderTopLeftRadius: isStartOfRange ? 4 : 0,
        borderBottomLeftRadius: isStartOfRange ? 4 : 0,
        borderTopRightRadius: isEndOfRange ? 4 : 0,
        borderBottomRightRadius: isEndOfRange ? 4 : 0,
      },
      content: {
        color: '#ffffff',
      },
    }),
  },
};

enum Category {
  GymSchedule = 'Gym Schedule',
  MyActivity = 'My Activity',
}

const ActivityView = () => {
  const [selectedDay, setSelectedDay] = useState<number | null>(dayjs().day());

  const { session } = useContext(SessionContext);

  const { userSettingsData } = useUserSettingsStore();
  const { selectedGymId, selectedGymName, setSelectedGym, selectedGymAvatar } = useGymStore();


  const { data: schedule, isLoading: isLoadingSchedule, error: errorSchedule } = useGymSchedule(selectedGymId );

  const { data: classes } = useClasses(session?.user.id ?? '');

  const [selectedTraining, setSelectedTraining] = useState<
    AttendanceWithClassAndTeam[]
  >([]);

  const [activeTab, setActiveTab] = React.useState<Category>(
    Category.GymSchedule,
  );

  const options = useMemo<SelectOption[]>(() => {
    return Object.values(Category).map(category => ({
      label: category.charAt(0).toUpperCase() + category.slice(1),
      value: category,
    }));
  }, []);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab as Category);
  };

  const today = toDateId(new Date());
  const [selectedDate, setSelectedDate] = useState(today);

  const { weeksList, calendarRowMonth, weekDaysList } = useCalendar({
    calendarMonthId: selectedDate,
    calendarActiveDateRanges: [
      {
        startId: selectedDate,
        endId: selectedDate,
      },
    ],
  });

  const nextMonthFromSelected = () => {
    const selectedDateObj = new Date(selectedDate); // Convert selectedDate back to Date object
    const nextMonthDate = new Date(
      selectedDateObj.getFullYear(),
      selectedDateObj.getMonth() + 1,
      1,
    );
    setSelectedDate(toDateId(nextMonthDate));
  };

  const previousMonthFromSelected = () => {
    const selectedDateObj = new Date(selectedDate); // Convert selectedDate back to Date object
    const prevMonthDate = new Date(
      selectedDateObj.getFullYear(),
      selectedDateObj.getMonth() - 1,
      1,
    );
    setSelectedDate(toDateId(prevMonthDate));
  };

  // Custom render function for the calendar with dots
  const renderCustomCalendar = () => {
    return (
      <View>
        {/* Month Header */}
        <Calendar.Row.Month height={20} theme={linearTheme.rowMonth}>
          {calendarRowMonth}
        </Calendar.Row.Month>

        {/* Week Days Header */}
        <Calendar.Row.Week theme={linearTheme.rowWeek}>
          {weekDaysList.map((weekDay, index) => (
            <Calendar.Item.WeekName
              key={index}
              height={30}
              theme={linearTheme.itemWeekName}>
              {weekDay}
            </Calendar.Item.WeekName>
          ))}
        </Calendar.Row.Week>

        {/* Calendar Days with Dots */}
        {weeksList.map((week, weekIndex) => (
          <Calendar.Row.Week key={weekIndex} theme={linearTheme.rowWeek}>
            {week.map(day => {
              if (day.isDifferentMonth) {
                return (
                  <Calendar.Item.Empty
                    key={day.id}
                    height={32}
                    theme={linearTheme.itemEmpty}
                  />
                );
              }

              return (
                <CustomDayWithDot
                  key={day.id}
                  metadata={day}
                  onPress={() => {
                    setSelectedTraining(
                      classes?.filter(item => item.date === day.id) ?? [],
                    );
                    setSelectedDate(day.id);
                  }}
                  theme={linearTheme.itemDay}
                  dayHeight={32}
                  daySpacing={8}
                  containerTheme={linearTheme.itemDayContainer}
                  classesData={classes}
                />
              );
            })}
          </Calendar.Row.Week>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1">
      <ProfileGymSwitch user={userSettingsData} showActionsheet={false} />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 24 }}
        showsVerticalScrollIndicator={false}>
        <Box className="flex-row items-center justify-center">
          <ScrollNavigator
            activeTab={activeTab}
            setActiveTab={handleTabChange}
            options={options}
          />
        </Box>
        {activeTab === Category.MyActivity && <Box className="my-8 flex-row items-center justify-between">
          <ChevronLeft
            size={24}
            color="black"
            onPress={previousMonthFromSelected} // Use the corrected function
          />
          <Pressable
            onPress={() => {
              setSelectedDate(today);
              setSelectedTraining(
                classes?.filter(item => item.date === today) ?? [],
              );
            }}>
            <Text className="text-lg font-bold">Today</Text>
          </Pressable>
          <ChevronRight
            size={24}
            color="black"
            onPress={nextMonthFromSelected}
          />
        </Box>}

{activeTab === Category.MyActivity && <Box>
       {renderCustomCalendar()}

        {selectedTraining.length > 0 && (
          <Box className="mt-4 w-full flex-1">
            <Text className="mb-2 text-center text-lg font-bold">Details</Text>
            <Box className="w-100% flex-row items-center overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
              <Image
                source={{
                  uri: imageSport(selectedTraining[0].team_classes.type),
                }}
                className="h-full w-40 object-cover"
              />

              {/* Content Section */}
              {selectedTraining.length > 0 && (
                <Box className="p-4">
                  <VStack className="mb-4 flex-row items-center space-x-2">
                    <Avatar className="mr-3 h-10 w-10">
                      <AvatarFallbackText>
                        {selectedTraining[0].team_classes.Team.name.charAt(0)}
                      </AvatarFallbackText>
                      <AvatarImage
                        source={{
                          uri:
                            selectedTraining[0].team_classes.Team.avatarUrl ??
                            '',
                        }}
                      />
                    </Avatar>
                    {/* Title */}
                    <HStack className="flex-col">
                      <Text className="mb-1 text-lg font-bold">
                        {selectedTraining[0].team_classes.title}
                      </Text>
                      <Text className="mb-1 text-sm text-gray-500">
                        {selectedTraining[0].team_classes.start_time} -{' '}
                        {selectedTraining[0].team_classes.end_time}
                      </Text>
                    </HStack>
                  </VStack>

                  {/* Location */}
                  <Box className="mb-1 flex-row items-center">
                    <MapPin size={14} color="#666" />
                    <Text className="text-sm text-gray-600">
                      {selectedTraining[0].team_classes.Team.name}
                    </Text>
                  </Box>

                  {/* Category */}
                  {selectedTraining[0].team_classes.group_name && (
                    <Text className="mb-2 text-sm text-gray-600">
                      Group Class :{' '}
                      {selectedTraining[0].team_classes.group_name}
                    </Text>
                  )}

                  {/* Rating */}
                  {selectedTraining[0].checked_in && (
                    <Box className="mb-3 flex-row items-center">
                      <CheckIcon size={16} color="green" fill="green" />
                      <Text className="text-sm font-bold">Checked In</Text>
                    </Box>
                  )}

                  {/* Safety Guidelines Badge */}
                  <Box className="mb-2 w-full self-stretch">
                    <Box className="bg-medium-purple-300 border-medium-purple-600 w-full flex-row items-center justify-center rounded-lg border px-2 py-1">
                      <Text className="text-medium-purple-950 text-xs font-bold">
                        {selectedTraining[0].team_classes.type}
                      </Text>
                    </Box>
                  </Box>

                  {/* Popular Badge */}
                  {selectedTraining[0].team_classes.coach_name && (
                    <Box className="mb-2 w-full self-stretch">
                      <Box className="bg-medium-purple-300 border-medium-purple-600 w-full flex-row items-center justify-center rounded-lg border px-2 py-1">
                        <User2Icon size={14} color="#2A1065" fill="#2A1065" />
                        <Text className="text-medium-purple-950 ml-2 text-xs font-bold">
                          {selectedTraining[0].team_classes.coach_name}
                        </Text>
                      </Box>
                    </Box>
                  )}
                </Box>
              )}
            </Box>
          </Box>
        )}
        </Box>}
      
        {activeTab === Category.GymSchedule && (
  <WeeklyCalendar schedule={schedule as ScheduleClass[]} isLoading={isLoadingSchedule} error={errorSchedule} selectedDay={selectedDay} setSelectedDay={setSelectedDay} />
)}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ActivityView;
