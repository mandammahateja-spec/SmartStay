import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { roomsApi } from '../api/rooms';
import toast from 'react-hot-toast';

export function useRooms(page = 0, size = 10, showInactive = false) {
  return useQuery({
    queryKey: ['rooms', page, size, showInactive],
    queryFn: () => roomsApi.getAll(page, size, showInactive).then((r) => r.data.data),
  });
}

export function useRoom(id: number) {
  return useQuery({
    queryKey: ['room', id],
    queryFn: () => roomsApi.getById(id).then((r) => r.data.data),
    enabled: !!id,
  });
}

export function useRoomFeedback(roomId: number, page = 0) {
  return useQuery({
    queryKey: ['room-feedback', roomId, page],
    queryFn: () => roomsApi.getFeedback(roomId, page).then((r) => r.data.data),
    enabled: !!roomId,
  });
}

export function useUpdateRoom() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Record<string, unknown> }) =>
      roomsApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
    },
  });
}

export function useDeleteRoom() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => roomsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
      toast.success('Room deactivated');
    },
  });
}