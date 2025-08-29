
import { useQuery } from '@tanstack/react-query';
import { getClasses } from '@/lib/db/repository/classes';

export const useClasses = (userId: string) => {
  return useQuery({
    queryKey: ['classes', userId],
    queryFn: () => getClasses(userId),
  });
};

