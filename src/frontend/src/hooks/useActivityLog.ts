import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ActivityLog } from '@/backend';

export function useActivityLog() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  const query = useQuery<ActivityLog[]>({
    queryKey: ['activityLog'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActivityLogs();
    },
    enabled: !!actor && !isFetching,
  });

  const addActivity = useMutation({
    mutationFn: async (description: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addActivityLog(description);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activityLog'] });
    },
  });

  return {
    data: query.data,
    isLoading: query.isLoading,
    addActivity,
  };
}

