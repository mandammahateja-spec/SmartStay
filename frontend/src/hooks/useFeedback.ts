import { useMutation, useQueryClient } from '@tanstack/react-query';
import { feedbackApi } from '../api/feedback';
import toast from 'react-hot-toast';

export function useCreateFeedback() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ roomId, data }: { roomId: number; data: { rating: number; comment: string } }) =>
      feedbackApi.create(roomId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['room-feedback'] });
      toast.success('Thank you for your feedback!');
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || 'Failed to submit feedback');
    },
  });
}

export function useDeleteFeedback() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => feedbackApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['room-feedback'] });
      toast.success('Feedback deleted');
    },
  });
}