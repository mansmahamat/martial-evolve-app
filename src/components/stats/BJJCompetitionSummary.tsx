import React, { useState } from 'react';
import { Pressable, ScrollView } from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { Badge, Box, Card, Center, HStack, Heading, Text, VStack } from '../ui';
import { LinearGradient } from 'expo-linear-gradient';
import { CalendarIcon, TrophyIcon } from 'lucide-react-native';
import dayjs from 'dayjs';
import { Database } from '@/lib/db/database.types';

type Competition = {
  id: string;
  name: string;
  date: string;
  division: string;
  location: string;
  isGi: boolean;
  finalResult: string;
};

const BJJCompetitionSummary = ({
  competitionData,
}: {
  competitionData: Database['public']['Tables']['competitions']['Row'][];
}) => {
  const [showAllYears, setShowAllYears] = useState(false);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const getYear = (dateStr: string) => {
    return new Date(dateStr).getFullYear();
  };

  const isUpcoming = (dateStr: string) => {
    const compDate = new Date(dateStr);
    const today = new Date();
    return compDate > today;
  };

  const formatResult = (result: string) => {
    const resultMap = {
      first: '🥇 1st Place',
      second: '🥈 2nd Place',
      third: '🥉 3rd Place',
      noClassement: 'No Placement',
      None: 'No Result',
      '[missing "en.add_competition.form.final_result.none" translation]':
        'No Result',
    };
    return resultMap[result as keyof typeof resultMap] || result;
  };

  // Separate completed and upcoming competitions
  const completedComps = competitionData.filter(c => !isUpcoming(c.date));
  const upcomingComps = competitionData.filter(c => isUpcoming(c.date));

  // Group competitions by year
  const competitionsByYear = competitionData.reduce(
    (acc, comp) => {
      const year = getYear(comp.date);
      if (!acc[year]) acc[year] = [];
      acc[year].push(comp);
      return acc;
    },
    {} as Record<number, Database['public']['Tables']['competitions']['Row'][]>,
  );

  const sortedYears = Object.keys(competitionsByYear).sort(
    (a, b) => Number(b) - Number(a),
  );
  const currentYear = new Date().getFullYear();
  const currentYearComps = competitionsByYear[currentYear] || [];

  // Calculate stats (only for completed competitions)
  const totalComps = completedComps.length;
  const wins = completedComps.filter(c => c.finalResult === 'first').length;
  const podiums = completedComps.filter(c =>
    ['first', 'second', 'third'].includes(c.finalResult ?? ''),
  ).length;
  const currentYearCompleted = currentYearComps.filter(
    c => !isUpcoming(c.date),
  ).length;
  const currentYearUpcoming = currentYearComps.filter(c =>
    isUpcoming(c.date),
  ).length;

  // render if upcoming string
  const isUpcomingComp = (dateStr: string | null) => {
    if (!dateStr) return false;
    const compDate = new Date(dateStr);
    const today = new Date();
    return compDate > today && 'Upcoming';
  };

  return (
    <ScrollView className="flex-1">
      <VStack className="space-y-4 p-6">
        <VStack className="space-y-2">
        
          <HStack className="space-x-2">
            <Box className="flex-1 bg-gray-50">
              <Box className="p-4">
                <HStack className="items-center space-x-2">
                  <Box className="h-12 w-12 items-center justify-center rounded-full">
                    <LinearGradient
                      colors={['#e2d6fe', '#cbb5fd']}
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 24,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                      <CalendarIcon size={20} color="#421d95" />
                    </LinearGradient>
                  </Box>
                  <VStack className="ml-2 flex-1">
                    <Text className="mb-1 text-xs text-gray-600">
                      Total Competitions
                    </Text>
                    <Text className="text-lg font-semibold text-gray-900">
                      {totalComps}
                    </Text>
                    <Text className="text-sm text-gray-600">
                      {currentYearComps.length} this year
                    </Text>
                  </VStack>
                </HStack>
              </Box>
            </Box>

            <Box className="flex-1 bg-gray-50">
              <Box className="p-4">
                <HStack className="items-center space-x-2">
                  <Box className="h-12 w-12 items-center justify-center rounded-full">
                    <LinearGradient
                      colors={['#e2d6fe', '#cbb5fd']}
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 24,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                      <TrophyIcon size={24} color="#421d95" />
                    </LinearGradient>
                  </Box>
                  <VStack className="ml-2 flex-1">
                    <Text className="mb-1 text-xs text-gray-600">Wins</Text>
                    <Text className="text-lg font-semibold text-gray-900">
                      {wins}
                    </Text>
                    <Text className="text-sm text-gray-600">
                      {Math.round((wins / totalComps) * 100)}%
                    </Text>
                  </VStack>
                </HStack>
              </Box>
            </Box>
          </HStack>
        </VStack>

        {/* Current Year Section */}
        <VStack className="mt-8 space-y-2">
          <HStack className="items-center justify-between">
            <Text className="text-xl font-bold text-gray-900">
              {currentYear} Competitions
            </Text>
            <Badge className="bg-medium-purple-200 rounded-full">
              <Text className="text-medium-purple-950 text-xs">
                {currentYearComps.length} this year
              </Text>
            </Badge>
          </HStack>

          {currentYearComps.length > 0 ? (
            <VStack className="mt-4" space="sm">
              {currentYearComps.map((comp, index) => (
                // <Box key={comp.id} className="bg-white">
                //   <Box className="p-4">
                //     <HStack className="items-start justify-between">
                //       <VStack className="flex-1 space-y-1">
                //         <HStack className="items-center space-x-2">
                //           <Text className="text-md font-semibold text-gray-900">
                //             {comp.name}
                //           </Text>
                //           {comp.isGi ? (
                //             <Badge className="rounded-xl ml-2 bg-blue-100">
                //               <Text className="text-xs text-blue-700">Gi</Text>
                //             </Badge>
                //           ) : (
                //             <Badge className="rounded-xl ml-2 bg-purple-100">
                //               <Text className="text-xs text-purple-700">
                //                 No-Gi
                //               </Text>
                //             </Badge>
                //           )}
                //         </HStack>

                //         <HStack className="items-center space-x-2">
                //           <HStack className="items-center space-x-1">
                //             <Ionicons
                //               name="location-outline"
                //               size={14}
                //               color="#6b7280"
                //             />
                //             <Text className="text-xs text-gray-600">
                //               {comp.location}
                //             </Text>
                //           </HStack>
                //           <HStack className="items-center space-x-1">
                //             <Ionicons
                //               name="calendar-outline"
                //               size={14}
                //               color="#6b7280"
                //             />
                //             <Text className="text-xs text-gray-600">
                //               {formatDate(comp.date)}
                //             </Text>
                //           </HStack>
                //         </HStack>

                //         <Text className="text-xs text-gray-500">
                //           Division: {comp.division}
                //         </Text>
                //       </VStack>

                //       <Badge className={getResultColor(comp.finalResult)}>
                //         <Text
                //           className={getResultTextColor(comp.finalResult)}
                //           className="text-xs font-medium">
                //           {formatResult(comp.finalResult)}
                //         </Text>
                //       </Badge>
                //     </HStack>
                //   </Box>
                // </Box>
                <Box
                  key={comp.id}
                  className="mb-2 rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
                  <HStack className="items-start justify-between">
                    <HStack className="flex-1 items-start space-x-3">

                      <VStack className="ml-4 flex-1 2">
                        <HStack className="items-center flex-row justify-between">
                          <Text className="text-base font-semibold text-gray-900 dark:text-white">
                            {comp.name}
                          </Text>
                          <HStack className="flex-col items-end">
                            <Text className="text-sm font-medium text-gray-500 dark:text-gray-400">
                              {dayjs(comp.date).format('DD MMM YYYY')}
                            </Text>

                            <Text
                              className={`text-sm mt-2 font-semibold ${isUpcomingComp(comp.date) ? 'text-medium-purple-500' : 'text-gray-500 dark:text-gray-400'}`}>
                              {isUpcomingComp(comp.date)
                                ? 'Upcoming'
                                : formatResult(comp.finalResult ?? '')}
                            </Text>
                          </HStack>
                        </HStack>

                        <HStack className="items-center justify-between">
                          <Text className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            {comp.division}
                          </Text>
                        </HStack>

                        <HStack className="items-center justify-between">
                          <HStack className="items-center space-x-2">
                            <Box className="bg-medium-purple-200 dark:bg-medium-purple-950 mt-2 rounded-full px-2 py-1">
                              <Text className="text-medium-purple-950 dark:text-medium-purple-200 text-xs font-medium">
                                {comp.location}
                              </Text>
                            </Box>
                          </HStack>

                          {/* <StackedAvatars attendees={session.attendees} maxVisible={4} /> */}
                        </HStack>
                      </VStack>
                    </HStack>
                  </HStack>
                </Box>
              ))}
            </VStack>
          ) : (
            <Box className="bg-gray-50">
              <Box className="p-6">
                <VStack className="items-center space-y-1">
                  <Ionicons name="calendar-outline" size={32} color="#9ca3af" />
                  <Text className="text-sm text-gray-500">
                    No competitions in {currentYear}
                  </Text>
                </VStack>
              </Box>
            </Box>
          )}
        </VStack>

        {/* Toggle Button */}
        {/* <Pressable onPress={() => setShowAllYears(!showAllYears)}>
          <Box className="bg-blue-50">
            <Box className="p-4">
              <HStack className="items-center space-x-2">
                <Text className="text-sm font-medium text-blue-700">
                  {showAllYears ? 'Show Current Year Only' : 'Show All Years'}
                </Text>
                <Ionicons
                  name={showAllYears ? 'chevron-up' : 'chevron-down'}
                  size={16}
                  color="#1d4ed8"
                />
              </HStack>
            </Box>
          </Box>
        </Pressable> */}

        {/* All Years Section */}
        {showAllYears && (
          <VStack className="space-y-4">
            {sortedYears.map(year => (
              <VStack key={year} className="space-y-2">
                <HStack className="items-center justify-between">
                  <Text className="text-xl font-bold text-gray-900">
                    {year}
                  </Text>
                  <Badge
                    className={
                      Number(year) === currentYear
                        ? 'bg-blue-500'
                        : 'bg-gray-200'
                    }>
                    <Text
                      className={
                        Number(year) === currentYear
                          ? 'text-white'
                          : 'text-gray-700'
                      }>
                      {competitionsByYear[Number(year)].length} competitions
                    </Text>
                  </Badge>
                </HStack>

                <VStack className="space-y-1">
                  {competitionsByYear[Number(year)].map((comp, index) => (
                    <Box key={comp.id} className="bg-white">
                      <Box className="p-4">
                        <HStack className="items-start justify-between">
                          <VStack className="flex-1 space-y-1">
                            <HStack className="items-center space-x-2">
                              <Text className="text-md font-semibold text-gray-900">
                                {comp.name}
                              </Text>
                              {comp.isGi ? (
                                <Badge className="rounded-sm bg-blue-100">
                                  <Text className="text-xs text-blue-700">
                                    Gi
                                  </Text>
                                </Badge>
                              ) : (
                                <Badge className="rounded-sm bg-purple-100">
                                  <Text className="text-xs text-purple-700">
                                    No-Gi
                                  </Text>
                                </Badge>
                              )}
                            </HStack>

                            <HStack className="items-center space-x-2">
                              <HStack className="items-center space-x-1">
                                <Ionicons
                                  name="location-outline"
                                  size={14}
                                  color="#6b7280"
                                />
                                <Text className="text-xs text-gray-600">
                                  {comp.location}
                                </Text>
                              </HStack>
                              <HStack className="items-center space-x-1">
                                <Ionicons
                                  name="calendar-outline"
                                  size={14}
                                  color="#6b7280"
                                />
                                <Text className="text-xs text-gray-600">
                                  {formatDate(comp.date)}
                                </Text>
                              </HStack>
                            </HStack>

                            <Text className="text-xs text-gray-500">
                              Division: {comp.division}
                            </Text>
                          </VStack>

                          <Badge
                            className={
                              comp.finalResult === 'first'
                                ? 'bg-green-500'
                                : comp.finalResult === 'second'
                                  ? 'bg-yellow-500'
                                  : comp.finalResult === 'third'
                                    ? 'bg-red-500'
                                    : 'bg-gray-500'
                            }>
                            <Text className="text-xs font-medium text-white">
                              {formatResult(comp.finalResult ?? '')} pp
                            </Text>
                          </Badge>
                        </HStack>
                      </Box>
                    </Box>
                  ))}
                </VStack>
              </VStack>
            ))}
          </VStack>
        )}

        {/* Summary Stats */}
        {/* <Box className="bg-blue-50">
          <Box className="p-6">
            <VStack className="space-y-1">
              <Text className="text-center text-lg font-bold text-gray-900">
                Competition Summary
              </Text>
              <HStack className="justify-around">
                <VStack className="items-center">
                  <Text className="text-2xl font-bold text-yellow-600">
                    {
                      competitionData.filter(c => c.finalResult === 'first')
                        .length
                    }
                  </Text>
                  <Text className="text-xs text-gray-600">Gold Medals</Text>
                </VStack>
                <VStack className="items-center">
                  <Text className="text-2xl font-bold text-gray-500">
                    {
                      competitionData.filter(c => c.finalResult === 'second')
                        .length
                    }
                  </Text>
                  <Text className="text-xs text-gray-600">Silver Medals</Text>
                </VStack>
                <VStack className="items-center">
                  <Text className="text-2xl font-bold text-amber-600">
                    {
                      competitionData.filter(c => c.finalResult === 'third')
                        .length
                    }
                  </Text>
                  <Text className="text-xs text-gray-600">Bronze Medals</Text>
                </VStack>
                <VStack className="items-center">
                  <Text className="text-2xl font-bold text-blue-600">
                    {Math.round((podiums / totalComps) * 100)}%
                  </Text>
                  <Text className="text-xs text-gray-600">Podium Rate</Text>
                </VStack>
              </HStack>
            </VStack>
          </Box>
        </Box> */}
      </VStack>
    </ScrollView>
  );
};

// Utility functions for external use
export const getCompetitionStats = (
  competitions: Database['public']['Tables']['competitions']['Row'][],
) => {
  const total = competitions.length;
  const wins = competitions.filter(c => c.finalResult === 'first').length;
  const podiums = competitions.filter(c =>
    ['first', 'second', 'third'].includes(c.finalResult ?? ''),
  ).length;
  const currentYear = new Date().getFullYear();
  const currentYearComps = competitions.filter(
    c => new Date(c.date).getFullYear() === currentYear,
  );

  return {
    total,
    wins,
    podiums,
    podiumRate: Math.round((podiums / total) * 100),
    currentYearTotal: currentYearComps.length,
    winRate: Math.round((wins / total) * 100),
  };
};

export const getCurrentYearCompetitions = (
  competitions: Database['public']['Tables']['competitions']['Row'][],
) => {
  const currentYear = new Date().getFullYear();
  return competitions.filter(
    c => new Date(c.date).getFullYear() === currentYear,
  );
};

export default BJJCompetitionSummary;
