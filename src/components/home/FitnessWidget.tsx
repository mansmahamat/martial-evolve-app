import React from 'react';
import { Box, Heading, Text, HStack, VStack } from '../ui';
import { useColorScheme } from 'nativewind';

const FitnessWidget = () => {
  const { colorScheme } = useColorScheme();
  
  // Dummy data
  const stepsData = {
    current: 5863,
    goal: 8000,
    streak: 142,
    weeklyProgress: [
      { day: 'Mon', completed: true },
      { day: 'Tue', completed: true },
      { day: 'Wed', completed: false },
      { day: 'Thu', completed: false },
      { day: 'Fri', completed: false },
      { day: 'Sat', completed: true },
      { day: 'Sun', completed: false },
    ]
  };

  const progressPercentage = (stepsData.current / stepsData.goal) * 100;

  return (
    <Box className="bg-white dark:bg-gray-900 rounded-3xl p-6 mx-4 shadow-sm border border-gray-100 dark:border-gray-800">
      {/* Header with steps count and goal */}
      <HStack className="items-start justify-between mb-6">
        {/* Steps counter */}
        <VStack className="flex-1">
          <HStack className="items-baseline space-x-1">
            <Heading className="text-4xl font-bold text-gray-900 dark:text-white">
              {stepsData.current.toLocaleString()}
            </Heading>
            <Text className="text-lg text-gray-500 dark:text-gray-400 font-medium">
              / {stepsData.goal.toLocaleString()}
            </Text>
          </HStack>
          
          {/* Progress bar */}
          <Box className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full mt-3 overflow-hidden">
            <Box 
              className="h-full bg-gradient-to-r from-purple-400 to-purple-500 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            />
          </Box>
        </VStack>

        {/* Fire icon */}
        <Box className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl items-center justify-center ml-4">
          <Text className="text-2xl">🔥</Text>
        </Box>
      </HStack>

      {/* Bottom section */}
      <HStack className="items-end justify-between">
        {/* Streak counter */}
        <VStack className="items-start">
          <Heading className="text-2xl font-bold text-gray-900 dark:text-white">
            {stepsData.streak} trainings
          </Heading>
          <Text className="text-sm text-gray-500 dark:text-gray-400 font-medium">
              Since last promotion
          </Text>
        </VStack>

        {/* Weekly progress */}
        <VStack className="items-end">
          {/* Week progress circles */}
          <HStack className="space-x-8  mb-2">
            {stepsData.weeklyProgress.map((day, index) => (
              <Box
                key={index}
                className={`w-6 h-6 rounded-full mr-1 items-center justify-center ${
                  day.completed 
                    ? 'bg-purple-500' 
                    : 'bg-gray-200 dark:bg-gray-700'
                }`}
              >
                {day.completed && (
                  <Text className="text-white text-xs">✓</Text>
                )}
              </Box>
            ))}
          </HStack>
          
          {/* Day labels */}
          <HStack className="space-x-2">
            {stepsData.weeklyProgress.map((day, index) => (
              <Text 
                key={index}
                className={`text-xs font-medium w-6 text-center mr-1 ${
                  day.completed 
                    ? 'text-purple-500' 
                    : 'text-gray-400 dark:text-gray-500'
                }`}
              >
                {day.day.slice(0, 1)}
              </Text>
            ))}
          </HStack>
        </VStack>
      </HStack>
    </Box>
  );
};

export default FitnessWidget;
