import React, { useState, useMemo } from "react";
import { FlatList, Image, TouchableOpacity, ActivityIndicator } from "react-native";
import { 
  Avatar, 
  AvatarImage, 
  AvatarFallbackText, 
  Box, 
  HStack, 
  VStack, 
  Text,
  Pressable
} from "@/components/ui";
import { 
  Heart, 
  MessageCircle, 
  ChevronDown, 
  ChevronUp, 
  Pin,
  MoreHorizontal 
} from "lucide-react-native";
import { formatDistanceToNow, parseISO } from "date-fns";
import dayjs from "dayjs";
import utc from 'dayjs/plugin/utc';
import relativeTime from 'dayjs/plugin/relativeTime';
import { Database } from "@/lib/db/database.types";
import { usePostReactions } from "@/hooks/usePosts";
import { useSession } from "@/hooks/useSession";



dayjs.extend(utc);
dayjs.extend(relativeTime);

type PostRow = Database['public']['Tables']['posts']['Row'];
type CommentRow = Database['public']['Tables']['comments']['Row'];
type ReactionRow = Database['public']['Tables']['reactions']['Row'];
type UserRow = Database['public']['Tables']['User']['Row'];

export interface Comment extends CommentRow {
  author?: {
    id: string;
    name: string | null;
    avatarUrl: string | null;
  };
}

export interface Post extends PostRow {
  author?: {
    id: string;
    name: string | null;
    avatarUrl: string | null;
  };
  reactions?: ReactionRow[];
  comments?: Comment[];
}

// For backward compatibility with your existing data structure
export interface LegacyPost {
  id: string;
  content: string;
  created_at: string;
  photo_url?: string | null;
  isPinned: boolean;
  author_id: string;
  team_id: string;
  author: {
    id: string;
    name: string;
    avatarUrl: string;
  };
  reactions: Array<{
    id: string;
    user_id: string;
    type: string;
  }>;
  comments: Array<{
    id: string;
    content: string;
    created_at: string;
    author: {
      id: string;
      name: string;
      avatarUrl: string;
    };
    post_id: string;
  }>;
}

interface FeedProps {
  posts: Database['public']['Tables']['posts']['Row'][];
  isLoading: boolean;
  variant?: 'home' | 'full'; // Determines display mode
  showPinned?: boolean; // Show pinned posts
  limit?: number; // Limit number of posts (for home view)
  onLike?: (postId: string) => void;
  onComment?: (postId: string, content: string) => void;
  onLoadMoreComments?: (postId: string) => void;
  onViewAllPosts?: () => void; // New prop for navigating to full feed
  scrollEnabled?: boolean;
}

interface CommentItemProps {
  comment: Comment;
  isLast: boolean;
}

const CommentItem: React.FC<CommentItemProps> = ({ comment, isLast }) => {
  const getImageUrl = (photoUrl: string) => {
    if (photoUrl?.startsWith('http')) {
      return photoUrl;
    }
    return `https://mvuwtdqojcescgykulmo.supabase.co/storage/v1/object/public/avatars/${photoUrl}`;
  };

  const timeAgo = (utcTime: string) => {
    return dayjs.utc(utcTime).local().fromNow();
  };

  return (
    <Box className={`${!isLast ? 'mb-3' : ''}`}>
      <HStack className="items-start space-x-2">
        <Avatar className="w-8 h-8 mr-2">
          <AvatarFallbackText>
            {comment.author?.name?.charAt(0) ?? "U"}
          </AvatarFallbackText>
          <AvatarImage source={{ uri: getImageUrl(comment.author?.avatarUrl ?? '') }} />
        </Avatar>
        
        <VStack className="flex-1">
          <Box className="bg-gray-100 dark:bg-gray-800 rounded-xl px-3 py-2">
            <Text className="font-semibold text-sm mb-1">
              {comment.author?.name ?? "Unknown"}
            </Text>
            <Text className="text-sm text-gray-900 dark:text-gray-100">
              {comment.content}
            </Text>
          </Box>
          
          <HStack className="mt-1 ml-2 space-x-4">
            <Text className="text-xs text-gray-500">
              {timeAgo(comment.created_at ?? '')}
            </Text>
            <TouchableOpacity>
              <Text className="text-xs text-gray-500 font-medium">Like</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text className="text-xs text-gray-500 font-medium">Reply</Text>
            </TouchableOpacity>
          </HStack>
        </VStack>
      </HStack>
    </Box>
  );
};

interface PostItemProps {
  item: Post;
  variant: 'home' | 'full';
  onLike?: (postId: string) => void;
  onComment?: (postId: string, content: string) => void;
  onLoadMoreComments?: (postId: string) => void;
}

const PostItem: React.FC<PostItemProps> = ({ 
  item, 
  variant, 
  onLike, 
  onComment, 
  onLoadMoreComments 
}) => {
  const { session } = useSession();
  const { addReaction, removeReaction } = usePostReactions();

  const [isExpanded, setIsExpanded] = useState(false);
  const [showAllComments, setShowAllComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isLiked, setIsLiked] = useState(item.reactions?.some((r: ReactionRow) => r.user_id === session?.user.id && r.emoji === '❤️') ?? false);

  const handleReactionPress = (postId: string) => {
    if (!session?.user.id ) return;

        const existingReaction = item.reactions?.find((r: ReactionRow) => {
        console.log('r', r);

      return r.user_id === session.user.id && r.emoji === '❤️'
    });
    
    if (existingReaction) {
      removeReaction(existingReaction.id);
      setIsLiked(false);
    } else {
      // Check if user has any other reaction with different emoji
        const otherReaction = item.reactions?.find((r: ReactionRow) => 
        r.user_id === session.user.id && r.emoji !== '❤️'
      );
      
      // If there's another reaction, remove it first
      if (otherReaction) {
        removeReaction(otherReaction.id);
      }
      setIsLiked(true);
      // Add the new reaction
      addReaction({
        postId,
        userId: session.user.id,
        emoji: '❤️'
      });
    }
  };

  const reactionCount = item.reactions?.length ?? 0;    
  const commentCount = item.comments?.length ?? 0;  
  const hasComments = commentCount > 0;
  const hasMoreComments = commentCount > 2;

  const visibleComments = useMemo(() => {
    if (!item.comments) return [];
    if (variant === 'home') return []; // No comments shown in home variant
    if (!isExpanded) return []; // Only show comments when expanded
    if (showAllComments) return item.comments;
    return item.comments.slice(-2); // Show last 2 comments
  }, [item.comments, showAllComments, variant, isExpanded]);

  

  const getImageUrl = (photoUrl: string) => {
    if (photoUrl?.startsWith('http')) {
      return photoUrl;
    }
    return `https://mvuwtdqojcescgykulmo.supabase.co/storage/v1/object/public/avatars/${photoUrl}`;
  };

  const getPostImageUrl = (photoUrl: string) => {
    if (photoUrl?.startsWith('http')) {
      return photoUrl;
    }
    return `https://mvuwtdqojcescgykulmo.supabase.co/storage/v1/object/public/social/${photoUrl}`;
  };

  const timeAgo = (utcTime: string) => {
    return dayjs.utc(utcTime).local().fromNow();
  };

  

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike?.(item.id);
  };

  const handleComment = () => {
    if (variant === 'full') {
      setIsExpanded(!isExpanded);
    }
  };

  const handleLoadMoreComments = () => {
    if (hasMoreComments && !showAllComments) {
      setShowAllComments(true);
      onLoadMoreComments?.(item.id);
    }
  };

  // Truncate content for home view
  const maxLength = variant === 'home' ? 150 : 500;
  const shouldTruncate = item.content.length > maxLength;
  const displayContent = shouldTruncate && variant === 'home' 
    ? `${item.content.substring(0, maxLength)}...` 
    : item.content;

  return (
    <Box className="bg-white dark:bg-gray-950 border-b mt-4 border-gray-100 dark:border-gray-800 pb-4 mb-6">
      {/* Pinned Indicator */}
      {item.isPinned && (
        <HStack className="items-center mb-3 px-1">
          <Pin size={14} color="#6b7280" />
          <Text className="text-xs text-gray-500 ml-1 font-medium">Pinned Post</Text>
        </HStack>
      )}

      {/* Header */}
      <HStack className="items-center justify-between mb-3">
        <HStack className="items-center space-x-3 flex-1">
          <Avatar className="w-10 h-10 mr-2">
            <AvatarFallbackText>
              {item.author?.name?.charAt(0) ?? "U"}
            </AvatarFallbackText>
            <AvatarImage source={{ uri: getImageUrl(item.author?.avatarUrl ?? '') }} />
          </Avatar>
          
          <VStack className="flex-1">
            <Text className="font-semibold text-sm">
              {item.author?.name ?? "Unknown"}
            </Text>
            <Text className="text-xs text-gray-500">
              {timeAgo(item.created_at ?? ''    )}
            </Text>
          </VStack>
        </HStack>
        
        <TouchableOpacity className="p-2">
          <MoreHorizontal size={16} color="#6b7280" />
        </TouchableOpacity>
      </HStack>

      {/* Content */}
      <VStack className="space-y-3">
        <Text className="text-base leading-5 text-gray-900 dark:text-gray-100">
          {displayContent}
        </Text>
        
        {shouldTruncate && variant === 'home' && (
          <TouchableOpacity>
            <Text className="text-sm text-blue-600 dark:text-blue-400 font-medium">
              See more
            </Text>
          </TouchableOpacity>
        )}
        
        {item.photo_url && (
          <TouchableOpacity>
            <Image
              source={{ uri: getPostImageUrl(item.photo_url) }}
              className="w-full mt-6 h-64 rounded-xl bg-gray-100"
              resizeMode="cover"
            />
          </TouchableOpacity>
        )}
      </VStack>

      {/* Engagement Stats */}
      {(reactionCount > 0 || commentCount > 0) && (
        <HStack className="justify-between items-center mt-3 pb-2 border-b border-gray-100 dark:border-gray-800">
         
          
          {/* {commentCount > 0 && (
            <TouchableOpacity onPress={handleComment}>
              <Text className="text-sm text-gray-500">
                {commentCount} {commentCount === 1 ? 'comment' : 'comments'}
              </Text>
            </TouchableOpacity>
          )} */}
        </HStack>
      )}

      {/* Action Buttons */}
      <HStack className="justify-around items-center pt-2">
        <TouchableOpacity 
          className={`flex-row items-center space-x-2 py-2 px-4 rounded-lg flex-1 justify-center ${
            isLiked ? 'bg-red-50 dark:bg-red-950' : ''
          }`}
          onPress={() => handleReactionPress(item.id)}
        >
          <Heart 
            size={18} 
            color={isLiked ? "#ef4444" : "#6b7280"}
            fill={isLiked ? "#ef4444" : "none"}
          />
          <Text className={`text-sm ml-1 font-medium ${
            isLiked ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400'
          }`}>
           {reactionCount > 0 && `${reactionCount} ${reactionCount === 1 ? 'Like' : 'Likes'}`}
          </Text>
        </TouchableOpacity>
        
        {/* <TouchableOpacity 
          className="flex-row items-center space-x-2 py-2 px-4 rounded-lg flex-1 justify-center"
          onPress={handleComment}
        >
          <MessageCircle size={18} color="#6b7280" />
          <Text className="text-sm font-medium ml-1 text-gray-600 dark:text-gray-400">
            Comment
          </Text>
        </TouchableOpacity> */}
      </HStack>

      {/* Comments Section - Only in full variant and when expanded */}
      {/* {variant === 'full' && isExpanded && (
        <VStack className="mt-4 space-y-3 border-t border-gray-100 dark:border-gray-800 pt-4">
          {hasMoreComments && !showAllComments && (
            <TouchableOpacity 
              className="py-2"
              onPress={handleLoadMoreComments}
            >
              <HStack className="items-center space-x-2">
                <ChevronDown size={16} color="#6b7280" />
                <Text className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  View {commentCount - 2} more comments
                </Text>
              </HStack>
            </TouchableOpacity>
          )}

          {visibleComments.map((comment, index) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              isLast={index === visibleComments.length - 1}
            />
          ))}

          {showAllComments && hasMoreComments && (
            <TouchableOpacity 
              className="py-2"
              onPress={() => setShowAllComments(false)}
            >
              <HStack className="items-center space-x-2">
                <ChevronUp size={16} color="#6b7280" />
                <Text className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Hide comments
                </Text>
              </HStack>
            </TouchableOpacity>
          )}
        </VStack>
      )} */}
    </Box>
  );
};

const Feed: React.FC<FeedProps> = ({
  posts,
  isLoading,
  variant = 'home',
  showPinned = false,
  limit,
  onLike,
  onComment,
  onLoadMoreComments,
  onViewAllPosts,
  scrollEnabled = true,
}) => {
  // Sort and filter posts based on variant
  const processedPosts = useMemo(() => {
    let filteredPosts = [...posts];

    if (variant === 'full') {
      // For full feed: show pinned first, then sort by date
      if (showPinned) {
        const pinnedPosts = filteredPosts.filter(post => post.isPinned);
        const regularPosts = filteredPosts.filter(post => !post.isPinned);
        
        // Sort pinned by creation date (newest first)
        pinnedPosts.sort((a, b) => 
          new Date(b.created_at ?? '').getTime() - new Date(a.created_at ?? '').getTime()
        );
        
        // Sort regular posts by creation date (newest first)
        regularPosts.sort((a, b) => 
          new Date(b.created_at ?? '').getTime() - new Date(a.created_at ?? '').getTime()
        );
        
        filteredPosts = [...pinnedPosts, ...regularPosts];
      } else {
        // Just sort by date
        filteredPosts.sort((a, b) => 
          new Date(b.created_at ?? '').getTime() - new Date(a.created_at ?? '').getTime()
        );
      }
    } else {
      // For home: get latest posts (excluding pinned unless specified)
      if (!showPinned) {
        filteredPosts = filteredPosts.filter(post => !post.isPinned);
      }
      
      filteredPosts.sort((a, b) => 
        new Date(b.created_at ?? '').getTime() - new Date(a.created_at ?? '').getTime()
      );
      
      // Apply limit for home view
      if (limit) {
        filteredPosts = filteredPosts.slice(0, limit);
      }
    }

    return filteredPosts;
  }, [posts, variant, showPinned, limit]);

  console.log('PROCESSED POSTS', processedPosts.length);

  const renderItem = ({ item }: { item: Post }) => (
    <PostItem
      item={item}
      variant={variant}
      onLike={onLike}
      onComment={onComment}
      onLoadMoreComments={onLoadMoreComments}
    />
  );

  if (isLoading) {
    return (
      <Box className="flex-1 justify-center items-center py-8">
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text className="text-gray-500 mt-2">Loading posts...</Text>
      </Box>
    );
  }

  if (processedPosts.length === 0) {
    return (
      <Box className="flex-1 justify-center items-center py-8 mt-10">
        <Text className="text-gray-500 text-center">
          {variant === 'home' ? 'No recent posts to show' : 'No posts yet'}
        </Text>
      </Box>
    );
  }

  return (
    <VStack className="flex-1">
      <FlatList
        data={processedPosts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        scrollEnabled={scrollEnabled}
        showsVerticalScrollIndicator={variant === 'full'}
        contentContainerStyle={{
          paddingHorizontal: variant === 'full' ? 16 : 0,
          paddingBottom: variant === 'full' ? 32 : 0,
        }}
        ItemSeparatorComponent={() => <Box className="h-0" />}
      />
      
      {/* View All Posts Link - Only shown in home variant */}
      {variant === 'home' && onViewAllPosts && (
        <Box className="px-4 py-3 border-t border-gray-100 dark:border-gray-800">
          <TouchableOpacity 
            onPress={onViewAllPosts}
            className="py-2"
          >
            <Text className="text-center text-blue-600 dark:text-blue-400 font-medium">
              View All Posts
            </Text>
          </TouchableOpacity>
        </Box>
      )}
    </VStack>
  );
};

export default Feed;