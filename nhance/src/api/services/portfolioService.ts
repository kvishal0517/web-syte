import { Portfolio, ServiceResponse } from '../models/types';
import { getAllDemoPortfolios } from '../../lib/demo-portfolios';

// Map DemoPortfolio to Portfolio type for compatibility
const demoPortfolios = getAllDemoPortfolios();

const portfolios: Portfolio[] = demoPortfolios.map(demo => ({
  id: demo.id,
  name: demo.name,
  owner: demo.owner,
  tagline: demo.tagline,
  about: demo.about,
  vision: demo.vision,
  categoryId: demo.categoryId,
  location: demo.location,
  phone: `+${demo.phoneSuffix}`,
  rating: demo.rating,
  yearsExperience: demo.yearsExperience,
  featured: demo.rating >= 4.9,
  status: 'Active',
  services: ['Online', 'Consultation'],
  accentColor: demo.accentColor,
}));

export const portfolioService = {
  async getAll(): Promise<ServiceResponse<Portfolio[]>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      success: true,
      data: portfolios,
    };
  },

  async getById(id: string): Promise<ServiceResponse<Portfolio>> {
    await new Promise(resolve => setTimeout(resolve, 200));
    const portfolio = portfolios.find(p => p.id === id);
    
    if (!portfolio) {
      return {
        success: false,
        error: 'Portfolio not found',
      };
    }
    
    return {
      success: true,
      data: portfolio,
    };
  },

  async getByCategory(categoryId: string): Promise<ServiceResponse<Portfolio[]>> {
    await new Promise(resolve => setTimeout(resolve, 400));
    const filtered = portfolios.filter(p => p.categoryId === categoryId);
    
    return {
      success: true,
      data: filtered,
    };
  },

  async getFeatured(): Promise<ServiceResponse<Portfolio[]>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const featured = portfolios.filter(p => p.featured);
    
    return {
      success: true,
      data: featured,
    };
  },
};
