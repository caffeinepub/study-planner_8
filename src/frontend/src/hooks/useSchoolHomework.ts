import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Homework } from '@/backend';

export function useSchoolHomework() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  const query = useQuery<Homework[]>({
    queryKey: ['schoolHomework'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSchoolHomework();
    },
    enabled: !!actor && !isFetching,
  });

  const addHomework = useMutation({
    mutationFn: async (description: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addSchoolHomework(description);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schoolHomework'] });
    },
  });

  const markAsDone = useMutation({
    mutationFn: async (hwid: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.markSchoolHomeworkAsDone(hwid);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schoolHomework'] });
    },
  });

  return {
    data: query.data,
    isLoading: query.isLoading,
    addHomework,
    markAsDone,
  };
}

