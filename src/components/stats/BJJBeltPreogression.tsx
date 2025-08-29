import React from 'react';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ScrollView       } from 'react-native';
import { Box, VStack, HStack, Text, Heading } from '../ui';
import { calculateCurrentBeltDuration } from '@/helpers/strings';
import type { BeltProgressForStats } from '@/types/shared';
import BJJBeltVisual from './BJJBeltVisual';
import { Skeleton, SkeletonText } from '../ui/skeleton';





const BJJBeltProgression = ({beltProgress, isLoadingBeltProgress }: {beltProgress: BeltProgressForStats[], isLoadingBeltProgress: boolean}) => {
  const beltStats = beltProgress;


  const beltColors = {
    "White": { primary: "#f8fafc", secondary: "#e2e8f0", accent: "#64748b" },
    "Blue": { primary: "#dbeafe", secondary: "#3b82f6", accent: "#1d4ed8" },
    "Purple": { primary: "#e9d5ff", secondary: "#8b5cf6", accent: "#7c3aed" },
    "Brown": { primary: "#fef3c7", secondary: "#d97706", accent: "#92400e" },
    "Black": { primary: "#1f2937", secondary: "#111827", accent: "#f9fafb" }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  

  // reduce can break
const totalYears = Array.isArray(beltStats)
  ? beltStats.reduce((acc: number, belt: BeltProgressForStats) => {
      const duration = parseFloat(belt.duration?.replace(' years', '') || '0');
      return acc + (isNaN(duration) ? 0 : duration);
    }, 0)
  : 0;

const totalStripes = Array.isArray(beltStats)
  ? beltStats.reduce((acc: number, belt: BeltProgressForStats) => acc + (belt.stripes || 0), 0)
  : 0;

const getLatestBeltByDate = (belts?: BeltProgressForStats[] | null) => {
  if (!Array.isArray(belts) || belts.length === 0) return null;
  return belts.reduce((latest: BeltProgressForStats, current: BeltProgressForStats) =>
    new Date(current.date) > new Date(latest.date) ? current : latest
  );
};

    const latestBelt = getLatestBeltByDate(beltStats || []);

  if (isLoadingBeltProgress) {
    return (
        <HStack className="items-center px-4 py-3">
            <Skeleton className="mr-3 h-14 w-14 rounded-full" />
            <VStack className="mr-3 flex-1">
              <SkeletonText _lines={1} className="mb-1 h-5 w-40" />
              <SkeletonText _lines={1} className="h-4 w-24" />
            </VStack>
          </HStack>
    )
  }

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
      <Box className="p-6 pb-8">
        {/* Header Section */}
        <VStack className="space-y-4 mb-8">
          {/* Title with Icon */}
          
          {/* Stats Cards */}
          <VStack className="space-y-2">
            <HStack className="space-x-2">
              <Box className="flex-1 bg-gray-50"  >
                <Box className="p-4">
                  <HStack className="space-x-2 items-center">
                    <Box
              className="w-12 h-12  rounded-full items-center justify-center"
            >
              <LinearGradient
                colors={['#e2d6fe', '#cbb5fd']}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 24,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="time-outline" size={20} color="#421d95" />
              </LinearGradient>
            </Box>
                    <VStack className="flex-1 ml-2">
                        <Text className="text-xs text-gray-600 mb-1">
                        Total Journey
                      </Text>
                      <Text className="text-lg font-semibold text-gray-900">
                        {totalYears.toFixed(1)} years
                      </Text>
                      <Text className="text-sm text-gray-600">
                        {totalStripes} stripes
                      </Text>
                    </VStack>
                  </HStack>
                    </Box>
              </Box>
              
              <Box className="flex-1 bg-gray-50"  >
                <Box className="p-4">
                  <HStack className="space-x-2 items-center">
                  <Box
              className="w-12 h-12  rounded-full items-center justify-center"
            >
              <LinearGradient
                colors={['#e2d6fe', '#cbb5fd']}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 24,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="medal" size={24} color="#421d95" />
              </LinearGradient>
            </Box>
                    <VStack className="flex-1 ml-2">
                      <Text className="text-xs text-gray-600 mb-1">
                        Current Belt
                      </Text>
                      <Text className="text-lg font-semibold text-gray-900">
                        {latestBelt?.belt  ?? ''} Belt
                      </Text>
                      <Text className="text-sm text-gray-600">
                        {calculateCurrentBeltDuration(beltStats)}
                      </Text>
                    </VStack>
                  </HStack>
                    </Box>
              </Box>
            </HStack>

            
          </VStack>
        </VStack>

        {/* Belt Cards */}
        <VStack className="space-y-4">
          {beltStats.map((belt, index) => (
            <Box
            key={index}
            className="bg-white dark:bg-gray-800 rounded-2xl p-4 mb-3 border border-gray-200 dark:border-gray-700 shadow-sm"
          >
            <HStack className="items-start justify-between">
              <HStack className="items-start space-x-3 flex-1">
                {/* <Box className={`w-1 h-16 ${getTypeColor(session)} rounded-full`} /> */}
                
                <VStack className="flex-1 space-y-3">
                  <VStack className="space-y-1">
                  <BJJBeltVisual belt={belt.belt} stripes={belt.stripes} size={80} showLabel={false} />
                    <Heading  style={{ color: beltColors[belt.belt as keyof typeof beltColors].accent }} className="text-lg font-semibold text-gray-900 dark:text-white">
                    {belt.belt} Belt
                    </Heading>
                   
                  </VStack>
                    <Text className="text-sm text-gray-600 dark:text-gray-300">
                      {formatDate(belt.date)}
                    </Text>
                  
                  <Text className="text-sm text-gray-600 dark:text-gray-300">
                      Duration: {belt.duration}
                    </Text>
                  
                  {/* <HStack className="items-center justify-between">
                    <HStack className="items-center space-x-2">
                      <Box className={`px-3 py-1.5 rounded-full ${getAgeGroupColor(belt.belt)}`}>    
                        <Text className="text-xs font-medium">
                          {belt.belt}
                        </Text>
                      </Box>
                      <Box className="px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-700">
                        <Text className="text-xs font-medium text-gray-600 dark:text-gray-300">
                          {session.groupName}
                        </Text>
                      </Box>
                    </HStack>
                    
                    <StackedAvatars attendees={session.attendees} maxVisible={4} />
                  </HStack> */}
                </VStack>
              </HStack>
            </HStack>
          </Box>
          ))}
        </VStack>

       
      </Box>
      </ScrollView>
  );
};

export default BJJBeltProgression;