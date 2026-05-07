import { DemoPortfolio } from '../../lib/demo-portfolios';

export const techMocks: DemoPortfolio[] = [
  {
    id: 'tech-1',
    name: 'Nebula Cloud Systems',
    owner: 'Arjun Mehta',
    ownerTitle: 'Chief Cloud Architect | AWS & Azure Expert',
    category: 'Technology & Software',
    categoryId: 'cat-tech',
    location: 'Bangalore, India',
    tagline: 'Scaling your infrastructure to the stars.',
    about: 'Nebula Cloud Systems is a premier consultancy specializing in enterprise-grade cloud architecture and DevOps transformation. Arjun Mehta, with a background at AWS and Microsoft, leads a team of certified architects who build resilient, scalable, and cost-effective cloud ecosystems for high-growth startups and established enterprises alike.',
    vision: 'To make enterprise-scale infrastructure accessible to every innovator.',
    accentColor: '#3b82f6',
    heroPattern: 'bg-gradient-to-br from-blue-900 via-slate-900 to-black',
    rating: 4.9,
    reviews: 310,
    yearsExperience: 14,
    phoneSuffix: 'NEBULA',
    email: 'arjun@nebula-cloud.io',
    hours: '24/7 Infrastructure Support',
    badges: [
      { text: 'AWS Premier Partner' },
      { text: 'Azure Gold Lead' },
      { text: 'DevOps Experts' }
    ],
    highlights: [
      { value: '99.99%', label: 'Uptime' },
      { value: '40%', label: 'Cost Reduction' },
      { value: '100+', label: 'Migrations' }
    ],
    offers: [
      { 
        title: 'Cloud Transformation Suite', 
        description: 'End-to-end migration and architectural redesign.', 
        price: 15000 
      },
      { 
        title: 'Serverless Excellence Audit', 
        description: 'Optimize your stack for performance and cost.', 
        price: 2500 
      }
    ],
    timeline: [
      { year: '2010', title: 'Senior Architect', org: 'AWS' },
      { year: '2017', title: 'Founded Nebula', org: 'Bangalore' }
    ],
    testimonials: [
      { 
        quote: 'Nebula scaled our infrastructure from 10k to 1M users without a single hiccup.', 
        name: 'Rohan Sharma', 
        role: 'CTO, ShopFast' 
      }
    ],
    faqs: [
      { question: 'Do you handle multi-cloud setups?', answer: 'Yes, we specialize in hybrid and multi-cloud strategies for maximum resilience.' }
    ]
  },
  {
    id: 'tech-2',
    name: 'Cipher Security Labs',
    owner: 'Elena Vance',
    ownerTitle: 'Chief Information Security Officer | Ethical Hacker',
    category: 'Technology & Software',
    categoryId: 'cat-tech',
    location: 'Tel Aviv, Israel',
    tagline: 'Your digital fortress in an uncertain world.',
    about: 'Cipher Security Labs is at the forefront of cyber defense. Elena Vance, a renowned cybersecurity expert, leads a team of elite ethical hackers and security researchers. We provide deep-dive penetration testing, real-time threat monitoring, and incident response for organizations that cannot afford a breach.',
    vision: 'A secure digital future for every enterprise.',
    accentColor: '#ef4444',
    heroPattern: 'bg-gradient-to-br from-red-950 via-zinc-900 to-black',
    rating: 5.0,
    reviews: 185,
    yearsExperience: 16,
    phoneSuffix: 'CIPHER',
    email: 'ev@cipherlabs.security',
    hours: '24/7 Security Operations Center',
    badges: [
      { text: 'CISSP Certified' },
      { text: 'OSCP Experts' },
      { text: 'Cyber Lead' }
    ],
    highlights: [
      { value: 'Zero', label: 'Breaches' },
      { value: '1k+', label: 'Vulns Found' },
      { value: 'Global', label: 'Intelligence' }
    ],
    offers: [
      { 
        title: 'Enterprise Pentest', 
        description: 'Rigorous security testing across your entire surface.', 
        price: 12000 
      },
      { 
        title: 'Security-as-a-Service', 
        description: '24/7 managed detection and response (MDR).', 
        price: 3000 
      }
    ],
    timeline: [
      { year: '2008', title: 'Cyber Intelligence', org: 'IDF' },
      { year: '2015', title: 'Established Cipher Labs', org: 'Tel Aviv' }
    ],
    testimonials: [
      { 
        quote: 'The insights from Cipher were eye-opening. They found gaps we never knew existed.', 
        name: 'David Gold', 
        role: 'CIO, BankWorld' 
      }
    ],
    faqs: [
      { question: 'How often should we pentest?', answer: 'We recommend comprehensive testing at least twice a year or after any major architectural change.' }
    ]
  }
];
