import React from 'react';
import { ScrollView, Text } from 'react-native';
import { Box, Button, ButtonText, Heading, VStack } from '@/components/ui';
import { SafeAreaView } from '@/components/ui/SafeAreaView';
import { useCallLLM } from '@/hooks/useCallLLM';
import { i18n } from '@/i18n';

const AIPage = () => {
  const { mutate, isPending, data } = useCallLLM();

  const handleGenerateJoke = () => {
    mutate(undefined, {
      onSuccess: (data) => {
        console.log('AI Response:', data);
      },
      onError: (error) => {
        console.error('Error generating joke:', error);
      }
    });
  };

  return (
    <SafeAreaView className="flex-1">
      <ScrollView 
        className="flex-1" 
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <VStack space="lg" className="w-full items-center">
          <Heading className="text-center text-2xl font-bold text-primary-600 dark:text-primary-400 mb-6">
            {i18n.t("ai.page_title")}
          </Heading>
          
          <Button 
            className="w-full rounded-xl shadow-sm bg-primary-600 dark:bg-primary-500" 
            onPress={handleGenerateJoke} 
            isDisabled={isPending}
          >
            <ButtonText className="font-semibold px-2 py-1">
              {isPending ? i18n.t("ai.generating_button") : i18n.t("ai.generate_button")}
            </ButtonText>
          </Button>
          
          <Box className="mt-6 p-6 w-full min-h-[120px] bg-gray-50 dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
            {data ? (
              <Text className="text-gray-800 dark:text-gray-100 text-center text-lg">{data.content}</Text>
            ) : (
              <Text className="text-gray-500 dark:text-gray-400 text-center italic">
                {i18n.t("ai.joke_placeholder")}
              </Text>
            )}
          </Box>
        </VStack>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AIPage;
