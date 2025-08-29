
import { useQuery } from '@tanstack/react-query';
import { getCompetitions } from '@/lib/db/repository/competitions';

export const useCompetitions = (userId: string) => {
  return useQuery({
    queryKey: ['competitions', userId],
    queryFn: () => getCompetitions(userId),
  });
};

