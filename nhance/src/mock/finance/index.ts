import { DemoPortfolio } from '../../lib/demo-portfolios';

export const financeMocks: DemoPortfolio[] = [
  {
    id: 'fin-1',
    name: 'Sterling Capital Advisors',
    owner: 'Alexander Sterling, CFA',
    ownerTitle: 'Managing Director | Wealth Strategist',
    category: 'Finance & Accounting',
    categoryId: 'cat-finance',
    location: 'Geneva, Switzerland',
    tagline: 'Preserving wealth across generations.',
    about: 'Sterling Capital Advisors is a premier family office and wealth management firm. Alexander Sterling, a veteran of the Swiss private banking sector, leads a team dedicated to bespoke investment strategies, multi-generational estate planning, and tax optimization. We treat your legacy with the same precision and care that has defined Swiss banking for centuries.',
    vision: 'To be the trusted guardian of generational prosperity.',
    accentColor: '#1e3a8a',
    heroPattern: 'bg-gradient-to-br from-slate-900 via-blue-950 to-black',
    rating: 5.0,
    reviews: 140,
    yearsExperience: 25,
    phoneSuffix: 'STERLING',
    email: 'alexander@sterling-capital.ch',
    hours: 'By Appointment Only',
    badges: [
      { text: 'CFA Charterholder' },
      { text: 'Fiduciary Duty' },
      { text: 'Swiss Private Bank' }
    ],
    highlights: [
      { value: '$2B+', label: 'AUM' },
      { value: '100%', label: 'Discretion' },
      { value: 'Elite', label: 'Network' }
    ],
    offers: [
      { 
        title: 'Bespoke Portfolio Management', 
        description: 'Custom-tailored investment strategies for global markets.', 
        price: 5000 
      },
      { 
        title: 'Generational Estate Planning', 
        description: 'Comprehensive roadmap for wealth transfer and legacy.', 
        price: 15000 
      }
    ],
    timeline: [
      { year: '1998', title: 'VP, UBS', org: 'Zurich' },
      { year: '2012', title: 'Founded Sterling Capital', org: 'Geneva' }
    ],
    testimonials: [
      { 
        quote: 'The level of insight and personal service at Sterling is unparalleled in the industry.', 
        name: 'Richard Vance', 
        role: 'Entrepreneur & Philanthropist' 
      }
    ],
    faqs: [
      { question: 'What is your minimum entry?', answer: 'We typically partner with families and individuals with $10M+ in investable assets.' }
    ]
  },
  {
    id: 'fin-2',
    name: 'Venture Metrics',
    owner: 'Sarah Chen, CPA',
    ownerTitle: 'Fractional CFO | Startup Specialist',
    category: 'Finance & Accounting',
    categoryId: 'cat-finance',
    location: 'San Francisco, CA',
    tagline: 'Financial clarity for high-growth ventures.',
    about: 'Venture Metrics provides elite fractional CFO services and financial operations for venture-backed startups. Sarah Chen, an expert in unit economics and fundraising strategy, helps founders navigate the path from Seed to Series C. We turn your data into a narrative that investors love and a roadmap that your team can follow.',
    vision: 'To empower founders through financial mastery.',
    accentColor: '#059669',
    heroPattern: 'bg-gradient-to-br from-emerald-950 via-teal-900 to-black',
    rating: 4.9,
    reviews: 215,
    yearsExperience: 12,
    phoneSuffix: 'METRIC',
    email: 'sarah@venturemetrics.io',
    hours: 'Mon-Fri: 9:00 AM - 6:00 PM',
    badges: [
      { text: 'CPA Certified' },
      { text: 'Fundraising Expert' },
      { text: 'Startup Lead' }
    ],
    highlights: [
      { value: '50+', label: 'Exits Guided' },
      { value: '$500M+', label: 'Capital Raised' },
      { value: 'Data', label: 'Driven' }
    ],
    offers: [
      { 
        title: 'Fractional CFO Retainer', 
        description: 'Strategic financial leadership and board reporting.', 
        price: 3500 
      },
      { 
        title: 'Fundraising Readiness Audit', 
        description: 'Complete review of metrics, model, and pitch deck.', 
        price: 5000 
      }
    ],
    timeline: [
      { year: '2012', title: 'Finance Lead', org: 'Stripe' },
      { year: '2018', title: 'Launched Venture Metrics', org: 'San Francisco' }
    ],
    testimonials: [
      { 
        quote: 'Sarah was instrumental in our Series B. Her understanding of our metrics is deep.', 
        name: 'Jack Dorsey', 
        role: 'Founder, NextGen Tech' 
      }
    ],
    faqs: [
      { question: 'Do you handle bookkeeping?', answer: 'We focus on high-level strategy and CFO services, but we partner with elite bookkeeping firms to ensure data integrity.' }
    ]
  }
];
