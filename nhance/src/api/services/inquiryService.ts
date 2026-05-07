import { Inquiry, ServiceResponse } from '../models/types';

// Mock data storage
let inquiries: Inquiry[] = [
  {
    id: 'inq-1',
    subject: 'Partnership Opportunity',
    customerName: 'John Smith',
    customerEmail: 'john.smith@example.com',
    message: 'I\'m interested in partnering with your culinary services for my upcoming restaurant launch.',
    portfolioId: 'port-1',
    receivedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    status: 'New',
  },
  {
    id: 'inq-2',
    subject: 'Math Tutoring for Grade 10',
    customerName: 'Emily Chen',
    customerEmail: 'emily.chen@example.com',
    message: 'My daughter needs help with advanced mathematics. Can we schedule a consultation?',
    portfolioId: 'port-2',
    receivedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    status: 'Replied',
  },
  {
    id: 'inq-3',
    subject: 'Legal Consultation Request',
    customerName: 'Michael Brown',
    customerEmail: 'mbrown@company.com',
    message: 'We need legal advice regarding intellectual property rights for our new product.',
    portfolioId: 'port-3',
    receivedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    status: 'Closed',
  },
  {
    id: 'inq-4',
    subject: 'Annual Health Checkup',
    customerName: 'Sarah Johnson',
    customerEmail: 'sarah.j@example.com',
    message: 'I would like to book an appointment for my family\'s annual health checkup.',
    portfolioId: 'port-4',
    receivedDate: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    status: 'New',
  },
  {
    id: 'inq-5',
    subject: 'Building Design Consultation',
    customerName: 'Ahmed Ali',
    customerEmail: 'ahmed.ali@construction.ae',
    message: 'We have a new sustainable building project and need your expertise.',
    portfolioId: 'port-5',
    receivedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    status: 'Replied',
  },
  {
    id: 'inq-6',
    subject: 'Team Leadership Workshop',
    customerName: 'Lisa Anderson',
    customerEmail: 'landerson@techcorp.com',
    message: 'We\'re interested in a leadership workshop for our management team.',
    portfolioId: 'port-6',
    receivedDate: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    status: 'New',
  },
  {
    id: 'inq-7',
    subject: 'Custom Art Installation',
    customerName: 'David Lee',
    customerEmail: 'dlee@gallery.com',
    message: 'We\'re looking for a unique art installation for our new gallery opening.',
    portfolioId: 'port-7',
    receivedDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
    status: 'Closed',
  },
];

// ID counter for new inquiries
let nextId = 8;

// SharePoint / Power Automate Webhook URL
// In a real app, this would be in import.meta.env.VITE_SHAREPOINT_WEBHOOK_URL
const SHAREPOINT_WEBHOOK_URL = ''; 

export const inquiryService = {
  async getAll(): Promise<ServiceResponse<Inquiry[]>> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 400));
    return {
      success: true,
      data: inquiries.sort((a, b) => b.receivedDate.getTime() - a.receivedDate.getTime()),
    };
  },

  async getById(id: string): Promise<ServiceResponse<Inquiry>> {
    await new Promise(resolve => setTimeout(resolve, 200));
    const inquiry = inquiries.find(i => i.id === id);
    
    if (!inquiry) {
      return {
        success: false,
        error: 'Inquiry not found',
      };
    }
    
    return {
      success: true,
      data: inquiry,
    };
  },

  async create(data: Omit<Inquiry, 'id' | 'receivedDate' | 'status'> & { customerPhone?: string }): Promise<ServiceResponse<Inquiry>> {
    console.log('Submitting inquiry:', data);
    
    // If a webhook URL is provided, send the data to SharePoint/Power Automate
    if (SHAREPOINT_WEBHOOK_URL) {
      try {
        const response = await fetch(SHAREPOINT_WEBHOOK_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...data,
            submittedAt: new Date().toISOString(),
            source: 'Business Website',
          }),
        });
        
        if (!response.ok) {
          throw new Error('Failed to send to SharePoint');
        }
      } catch (error) {
        console.error('SharePoint submission error:', error);
        // We continue to save it locally for mock purposes even if webhook fails
      }
    }

    await new Promise(resolve => setTimeout(resolve, 800));
    
    const newInquiry: Inquiry = {
      ...data,
      id: `inq-${nextId++}`,
      receivedDate: new Date(),
      status: 'New',
    };
    
    inquiries.push(newInquiry);
    
    return {
      success: true,
      data: newInquiry,
    };
  },

  async updateStatus(id: string, status: Inquiry['status']): Promise<ServiceResponse<Inquiry>> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const inquiry = inquiries.find(i => i.id === id);
    if (!inquiry) {
      return {
        success: false,
        error: 'Inquiry not found',
      };
    }
    
    inquiry.status = status;
    
    return {
      success: true,
      data: inquiry,
    };
  },
};