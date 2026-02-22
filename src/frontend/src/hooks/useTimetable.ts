import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { TimetableEntry } from '@/backend';

export function useTimetable() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  const query = useQuery<TimetableEntry[]>({
    queryKey: ['timetable'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTimetable();
    },
    enabled: !!actor && !isFetching,
  });

  const addEntry = useMutation({
    mutationFn: async (data: { activity: string; dayOfWeek: string; startTime: string; endTime: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addTimetableEntry(data.activity, data.dayOfWeek, data.startTime, data.endTime);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['timetable'] });
    },
  });

  const deleteEntry = useMutation({
    mutationFn: async (data: { activity: string; dayOfWeek: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.deleteTimetableEntry(data.activity, data.dayOfWeek);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['timetable'] });
    },
  });

  return {
    data: query.data,
    isLoading: query.isLoading,
    addEntry,
    deleteEntry,
  };
}

