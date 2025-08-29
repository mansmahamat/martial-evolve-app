
import { useQuery } from '@tanstack/react-query';
import { getBeltProgress } from '@/lib/db/repository/belt';

export const useBeltProgress = (userId: string) => {
  return useQuery({
    queryKey: ['beltProgress', userId],
    queryFn: () => getBeltProgress(userId),
  });
};

