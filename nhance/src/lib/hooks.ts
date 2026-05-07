import { useQuery } from '@tanstack/react-query';
import { portfolioService } from '@/api/services/portfolioService';
import { categoryService } from '@/api/services/categoryService';
import { inquiryService } from '@/api/services/inquiryService';
import { metricService } from '@/api/services/metricService';

// Portfolio hooks
export const usePortfolios = () => {
  return useQuery({
    queryKey: ['portfolios'],
    queryFn: async () => {
      const response = await portfolioService.getAll();
      if (!response.success) {
        throw new Error(response.error || 'Failed to fetch portfolios');
      }
      return response.data;
    },
  });
};

export const usePortfolio = (id: string) => {
  return useQuery({
    queryKey: ['portfolio', id],
    queryFn: async () => {
      const response = await portfolioService.getById(id);
      if (!response.success) {
        throw new Error(response.error || 'Failed to fetch portfolio');
      }
      return response.data;
    },
    enabled: !!id,
  });
};

export const useFeaturedPortfolios = () => {
  return useQuery({
    queryKey: ['portfolios', 'featured'],
    queryFn: async () => {
      const response = await portfolioService.getFeatured();
      if (!response.success) {
        throw new Error(response.error || 'Failed to fetch featured portfolios');
      }
      return response.data;
    },
  });
};

// Category hooks
export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await categoryService.getAll();
      if (!response.success) {
        throw new Error(response.error || 'Failed to fetch categories');
      }
      return response.data;
    },
  });
};

export const useCategory = (id: string) => {
  return useQuery({
    queryKey: ['category', id],
    queryFn: async () => {
      const response = await categoryService.getById(id);
      if (!response.success) {
        throw new Error(response.error || 'Failed to fetch category');
      }
      return response.data;
    },
    enabled: !!id,
  });
};

// Inquiry hooks
export const useInquiries = () => {
  return useQuery({
    queryKey: ['inquiries'],
    queryFn: async () => {
      const response = await inquiryService.getAll();
      if (!response.success) {
        throw new Error(response.error || 'Failed to fetch inquiries');
      }
      return response.data;
    },
  });
};

// Metric hooks
export const useMetrics = () => {
  return useQuery({
    queryKey: ['metrics'],
    queryFn: async () => {
      const response = await metricService.getWeekly();
      if (!response.success) {
        throw new Error(response.error || 'Failed to fetch metrics');
      }
      return response.data;
    },
  });
};

export const useMetricsSummary = () => {
  return useQuery({
    queryKey: ['metrics', 'summary'],
    queryFn: async () => {
      const response = await metricService.getSummary();
      if (!response.success) {
        throw new Error(response.error || 'Failed to fetch metrics summary');
      }
      return response.data;
    },
  });
};