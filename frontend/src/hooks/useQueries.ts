import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { PersonalityTraits, Prediction } from '../backend';

export function useGetPredictionHistory() {
  const { actor, isFetching } = useActor();

  return useQuery<Prediction[]>({
    queryKey: ['predictionHistory'],
    queryFn: async () => {
      if (!actor) return [];
      const history = await actor.getPredictionHistory();
      // Return last 10, most recent first
      return [...history].reverse().slice(0, 10);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000,
  });
}

export function usePredictPersonality() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation<PersonalityTraits, Error, string>({
    mutationFn: async (text: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.predictPersonality(text);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['predictionHistory'] });
    },
  });
}
