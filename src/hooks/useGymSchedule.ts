import { useQuery } from '@tanstack/react-query';
import { getClassById, getGymScheduleByTeamId } from '@/lib/db/repository/gym-schedule';

export const useGymSchedule = (teamId: string | undefined) => {
  return useQuery({
    queryKey: ['gymSchedule', teamId],
    queryFn: () => getGymScheduleByTeamId(teamId!),
    enabled: !!teamId,
  });
};


export const useClassById = (classId: string | undefined) => {
  return useQuery({
    queryKey: ['classById', classId],
      queryFn: () => getClassById(classId!),
    enabled: !!classId,
  });
};
