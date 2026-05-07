import { allMocks } from '../mock';

export interface DemoPortfolio {
  id: string;
  name: string;
  owner: string;
  ownerTitle: string;
  category: string;
  categoryId: string;
  location: string;
  tagline: string;
  about: string;
  vision: string;
  accentColor: string;
  heroPattern: string;
  rating: number;
  reviews: number;
  yearsExperience: number;
  phoneSuffix: string;
  email: string;
  hours: string;
  badges: Array<{ text: string; icon?: string }>;
  highlights: Array<{ value: string; label: string }>;
  offers: Array<{
    title: string;
    description: string;
    price: number; // USD base price
  }>;
  timeline: Array<{
    year: string;
    title: string;
    org?: string;
  }>;
  testimonials: Array<{
    quote: string;
    name: string;
    role: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

const demoPortfolios: Record<string, DemoPortfolio> = allMocks.reduce((acc, mock) => {
  acc[mock.id] = mock;
  return acc;
}, {} as Record<string, DemoPortfolio>);

export function getDemoPortfolio(id: string): DemoPortfolio | null {
  return demoPortfolios[id] || null;
}

export function getAllDemoPortfolios(): DemoPortfolio[] {
  return Object.values(demoPortfolios);
}
