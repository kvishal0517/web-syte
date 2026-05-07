import { Metric, ServiceResponse } from '../models/types';

// Mock data - 7 days of metrics
const metrics: Metric[] = [
  {
    id: 'metric-1',
    label: 'Monday',
    day: 'Mon',
    visits: 245,
    leads: 12,
  },
  {
    id: 'metric-2',
    label: 'Tuesday',
    day: 'Tue',
    visits: 312,
    leads: 18,
  },
  {
    id: 'metric-3',
    label: 'Wednesday',
    day: 'Wed',
    visits: 289,
    leads: 15,
  },
  {
    id: 'metric-4',
    label: 'Thursday',
    day: 'Thu',
    visits: 367,
    leads: 22,
  },
  {
    id: 'metric-5',
    label: 'Friday',
    day: 'Fri',
    visits: 425,
    leads: 28,
  },
  {
    id: 'metric-6',
    label: 'Saturday',
    day: 'Sat',
    visits: 198,
    leads: 8,
  },
  {
    id: 'metric-7',
    label: 'Sunday',
    day: 'Sun',
    visits: 156,
    leads: 6,
  },
];

export const metricService = {
  async getWeekly(): Promise<ServiceResponse<Metric[]>> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      success: true,
      data: metrics,
    };
  },

  async getSummary(): Promise<ServiceResponse<{
    totalVisits: number;
    totalLeads: number;
    avgRating: number;
    newInquiries: number;
  }>> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const totalVisits = metrics.reduce((sum, m) => sum + m.visits, 0);
    const totalLeads = metrics.reduce((sum, m) => sum + m.leads, 0);
    
    return {
      success: true,
      data: {
        totalVisits,
        totalLeads,
        avgRating: 4.8,
        newInquiries: 3,
      },
    };
  },
};