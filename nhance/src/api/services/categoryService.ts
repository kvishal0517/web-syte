import { Category, ServiceResponse } from '../models/types';

// Mock data
const categories: Category[] = [
  {
    id: 'cat-food',
    name: 'Food & Culinary',
    description: 'Chefs, restaurants, and culinary professionals',
    icon: 'Utensils',
    color: '#FF6B6B',
  },
  {
    id: 'cat-academic',
    name: 'Academic & Education',
    description: 'Schools, Colleges, IITs, IIMs, and Coaching Centers',
    icon: 'GraduationCap',
    color: '#4ECDC4',
  },
  {
    id: 'cat-legal',
    name: 'Legal Services',
    description: 'Lawyers, Advocates, and Legal Advisory Firms',
    icon: 'Scale',
    color: '#2D3748',
  },
  {
    id: 'cat-medical',
    name: 'Medical & Healthcare',
    description: 'Doctors, Specialists, Clinics, and Medical Institutes',
    icon: 'Heart',
    color: '#10B981',
  },
  {
    id: 'cat-engineering',
    name: 'Engineering',
    description: 'Engineers and technical consultants',
    icon: 'Wrench',
    color: '#F59E0B',
  },
  {
    id: 'cat-coaching',
    name: 'Coaching & Consulting',
    description: 'Life coaches, business consultants, and mentors',
    icon: 'Users',
    color: '#8B5CF6',
  },
  {
    id: 'cat-creative',
    name: 'Creative & Design',
    description: 'Artists, designers, and creative professionals',
    icon: 'Palette',
    color: '#EC4899',
  },
  {
    id: 'cat-wellness',
    name: 'Wellness & Fitness',
    description: 'Yoga instructors, personal trainers, and wellness coaches',
    icon: 'Activity',
    color: '#06B6D4',
  },
  {
    id: 'cat-tech',
    name: 'Technology',
    description: 'Software developers, IT consultants, and tech professionals',
    icon: 'Code',
    color: '#3B82F6',
  },
  {
    id: 'cat-finance',
    name: 'Finance & Accounting',
    description: 'Financial advisors, accountants, and investment consultants',
    icon: 'TrendingUp',
    color: '#059669',
  },
  {
    id: 'cat-media',
    name: 'Media & Publishing',
    description: 'Newspaper editors, journalists, and content creators',
    icon: 'Newspaper',
    color: '#6366F1',
  },
  {
    id: 'cat-ai',
    name: 'AI & Automation',
    description: 'Smart AI agents and business workflow automation',
    icon: 'Bot',
    color: '#8B5CF6',
  },
  {
    id: 'cat-mobile',
    name: 'Mobile App Solutions',
    description: 'Custom Android and iOS application showcases',
    icon: 'Smartphone',
    color: '#F43F5E',
  },
  {
    id: 'cat-hospitality',
    name: 'Hospitality & Tourism',
    description: 'Hotels, travel agencies, and tourism professionals',
    icon: 'Palmtree',
    color: '#F59E0B',
  },
];

export const categoryService = {
  async getAll(): Promise<ServiceResponse<Category[]>> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      success: true,
      data: categories,
    };
  },

  async getById(id: string): Promise<ServiceResponse<Category>> {
    await new Promise(resolve => setTimeout(resolve, 200));
    const category = categories.find(c => c.id === id);
    
    if (!category) {
      return {
        success: false,
        error: 'Category not found',
      };
    }
    
    return {
      success: true,
      data: category,
    };
  },
};