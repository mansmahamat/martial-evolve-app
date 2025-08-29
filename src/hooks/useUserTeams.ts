import { getUserTeamSettingsWithTeam } from '@/lib/db/repository/team';
import { useQuery } from '@tanstack/react-query';

export const useUserTeams = (userId: string | undefined) => {
  return useQuery({
    queryKey: ['userTeams', userId],
    queryFn: () => getUserTeamSettingsWithTeam(userId!),
    enabled: !!userId,
  });
}; 