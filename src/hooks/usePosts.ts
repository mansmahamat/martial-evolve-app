import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTeamPosts, addReaction, removeReaction } from '@/lib/db/repository/posts';

export const usePosts = (teamId: string) => {
  return useQuery({
    queryKey: ['posts', teamId],
    queryFn: () => getTeamPosts(teamId),
    staleTime: 0, // always consider data stale
  //  refetchInterval: 40_000, // refetch every 40s
    // refetchOnWindowFocus: true,
    // refetchOnReconnect: true,
  });
};

export const usePostReactions = () => {
  const queryClient = useQueryClient();

  const addReactionMutation = useMutation({
    mutationFn: async ({ postId, userId, emoji }: { postId: string; userId: string; emoji: string }) => {
      const result = await addReaction(postId, userId, emoji);
      return { postId, result };
    },
    onSuccess: async (data) => {
      // Invalidate all team posts queries to ensure we get fresh data
      await queryClient.invalidateQueries({ 
        queryKey: ['posts'],
        refetchType: 'all'
      });
    },
    onError: (error) => {
      console.error('Error adding reaction:', error);
    }
  });

  const removeReactionMutation = useMutation({
    mutationFn: async (reactionId: string) => {
      await removeReaction(reactionId);
      return reactionId;
    },
    onSuccess: async () => {
      // Invalidate all team posts queries to ensure we get fresh data
      await queryClient.invalidateQueries({ 
        queryKey: ['posts'],
        refetchType: 'all'
      });
    },
    onError: (error) => {
      console.error('Error removing reaction:', error);
    }
  });

  return {
    addReaction: addReactionMutation.mutate,
    removeReaction: removeReactionMutation.mutate,
    isLoading: addReactionMutation.isPending || removeReactionMutation.isPending,
  };
};