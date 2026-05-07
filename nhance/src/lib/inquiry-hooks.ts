import { useMutation, useQueryClient } from '@tanstack/react-query';
import { inquiryService } from '@/api/services/inquiryService';
import { Inquiry } from '@/api/models/types';

export const useCreateInquiry = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Omit<Inquiry, 'id' | 'receivedDate' | 'status'>) => {
      const response = await inquiryService.create(data);
      if (!response.success) {
        throw new Error(response.error || 'Failed to create inquiry');
      }
      return response.data;
    },
    onSuccess: () => {
      // Invalidate inquiries query to refetch the list
      queryClient.invalidateQueries({ queryKey: ['inquiries'] });
    },
  });
};