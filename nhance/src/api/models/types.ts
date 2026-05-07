// Portfolio model
export interface Portfolio {
  id: string;
  name: string;
  owner: string;
  tagline: string;
  about: string;
  vision: string;
  categoryId: string;
  location: string;
  phone: string;
  rating: number;
  yearsExperience: number;
  featured: boolean;
  status: 'Active' | 'Pending' | 'Draft';
  services: Array<'Consultation' | 'Booking' | 'Online' | 'InPerson' | 'Workshops' | 'Delivery'>;
  accentColor: string;
}

// Category model
export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string; // Lucide icon name
  color: string; // Hex color
}

// Inquiry model
export interface Inquiry {
  id: string;
  subject: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  message: string;
  portfolioId?: string;
  receivedDate: Date;
  status: 'New' | 'Replied' | 'Closed';
}

// Metric model
export interface Metric {
  id: string;
  label: string;
  day: string;
  visits: number;
  leads: number;
}

// Service response type
export interface ServiceResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}