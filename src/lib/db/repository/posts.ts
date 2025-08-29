import { supabase } from '@/lib/supabase';

export const getTeamPosts = async (teamId: string) => {
  console.log('Fetching posts for team:', teamId);
  
  try {
    const { data, error } = await supabase
      .from('posts')
      .select(`
        *,
        reactions(
          id,
          emoji,
          user_id,
          created_at
        ),
        comments(
          id,
          content,
          created_at,
          author_id
        ),
        author:User!author_id(
          id, 
          name, 
          avatarUrl
        )
      `)
      .eq('team_id', teamId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching posts:', error);
      throw new Error(`Failed to fetch posts: ${error.message}`);
    }

    if (!data) {
      console.log('No posts found for team:', teamId);
      return [];
    }

    console.log(`Successfully fetched ${data.length} posts for team:`, teamId);
    return data;
  } catch (error) {
    console.error('Unexpected error fetching posts:', error);
    throw error;
  }
};

export const addReaction = async (postId: string, userId: string, emoji: string) => {
  console.log('Adding reaction:', { postId, userId, emoji });
  
  try {
    const { data, error } = await supabase
      .from('reactions')
      .insert([
        {
          post_id: postId,
          user_id: userId,
          emoji: emoji,
        },
      ])
      .select();

    if (error) {
      console.error('Error adding reaction:', error);
      throw new Error(`Failed to add reaction: ${error.message}`);
    }

    console.log('Successfully added reaction:', data);
    return data;
  } catch (error) {
    console.error('Unexpected error adding reaction:', error);
    throw error;
  }
};

export const removeReaction = async (reactionId: string) => {
  console.log('Removing reaction:', reactionId);
  
  try {
    const { error } = await supabase
      .from('reactions')
      .delete()
      .eq('id', reactionId);

    if (error) {
      console.error('Error removing reaction:', error);
      throw new Error(`Failed to remove reaction: ${error.message}`);
    }

    console.log('Successfully removed reaction:', reactionId);
  } catch (error) {
    console.error('Unexpected error removing reaction:', error);
    throw error;
  }
};