import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Feed from '@/components/home/Feed';
import { usePosts } from '@/hooks/usePosts';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, TouchableOpacity } from 'react-native';
import { Box, Heading, HStack, VStack } from '@/components/ui';
import { i18n } from '@/i18n';
import { useUserSettingsStore } from '@/app/store/userSettingsStore';

export default function FeedScreen() {
  const { id } = useLocalSearchParams(); 



  const { userSettingsData } = useUserSettingsStore();

  const { 
    data: posts, 
    isLoading, 
  } = usePosts(id as string);

  const handleLike = (postId: string) => {
    // likePost(postId);
    console.log('likePost', postId);
  };

  const handleComment = (postId: string, content: string) => {
    // commentOnPost(postId, content);
    console.log('commentOnPost', postId, content);
  };

  const handleLoadMoreComments = (postId: string) => {
    // loadMoreComments(postId);
    console.log('loadMoreComments', postId);
  };

  console.log("BIG BEAR", userSettingsData);

  return (

    
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      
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
      <Box className="bg-white dark:bg-gray-900 px-6 py-4 border-b border-gray-100 dark:border-gray-800">
        <HStack className="items-center justify-between">
          <VStack>
            <Heading className="text-xl font-bold text-gray-900 dark:text-white">
              Feed
            </Heading>
          </VStack>
        </HStack>
      </Box>
      
      {/* Feed Component - Handles its own scrolling */}
      <Feed
        posts={posts ?? []}
        isLoading={isLoading}
        variant="full"
        showPinned={true} // Show pinned posts at top
        scrollEnabled={true} // Enable scrolling
        onLike={handleLike}
        onComment={handleComment}
        onLoadMoreComments={handleLoadMoreComments}
      />
    </SafeAreaView>
  );
}