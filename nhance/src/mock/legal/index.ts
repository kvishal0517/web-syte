import { DemoPortfolio } from '../../lib/demo-portfolios';

export const legalMocks: DemoPortfolio[] = [
  {
    id: 'legal-1',
    name: 'Vanguard Corporate Law',
    owner: 'Jonathan Sterling, Esq.',
    ownerTitle: 'Managing Partner | M&A Specialist',
    category: 'Legal Services',
    categoryId: 'cat-legal',
    location: 'Wall Street, NY',
    tagline: 'Strategic counsel for the global enterprise.',
    about: 'Vanguard Corporate Law provides elite legal architecture for mergers, acquisitions, and international trade. Jonathan Sterling, with over two decades of experience on Wall Street, leads a team that specializes in navigating complex regulatory environments and securing high-stakes deals. We don\'t just practice law; we facilitate growth.',
    vision: 'To be the strategic backbone of global commerce.',
    accentColor: '#1e293b',
    heroPattern: 'bg-gradient-to-br from-slate-900 to-slate-800',
    rating: 4.8,
    reviews: 310,
    yearsExperience: 22,
    phoneSuffix: 'VANGUARD',
    email: 'sterling@vanguardlaw.com',
    hours: 'Mon-Fri: 8:00 AM - 8:00 PM',
    badges: [
      { text: 'Top M&A Advisor' },
      { text: 'Chambers Ranked' },
      { text: 'Global Lead' }
    ],
    highlights: [
      { value: '$40B+', label: 'Transaction Value' },
      { value: '500+', label: 'Deals Closed' },
      { value: '22', label: 'Years Exp' }
    ],
    offers: [
      { 
        title: 'M&A Strategic Advisory', 
        description: 'End-to-end guidance for domestic and international acquisitions.', 
        price: 15000 
      },
      { 
        title: 'Corporate Governance Audit', 
        description: 'Comprehensive compliance and board advisory services.', 
        price: 5000 
      }
    ],
    timeline: [
      { year: '2001', title: 'JD, Yale Law School', org: 'Yale University' },
      { year: '2008', title: 'Partner at Big Four Firm', org: 'New York' },
      { year: '2015', title: 'Founded Vanguard Law', org: 'Wall Street' }
    ],
    testimonials: [
      { 
        quote: 'Sterling\'s ability to simplify complex regulatory hurdles was instrumental in our European expansion.', 
        name: 'David Chen', 
        role: 'CFO, TechGlobal Inc.' 
      }
    ],
    faqs: [
      { question: 'Do you handle international arbitration?', answer: 'Yes, we have a specialized team for cross-border dispute resolution.' }
    ]
  },
  {
    id: 'legal-2',
    name: 'Ironclad IP Defense',
    owner: 'Sarah Kensington',
    ownerTitle: 'Chief IP Strategist | Patent Attorney',
    category: 'Legal Services',
    categoryId: 'cat-legal',
    location: 'Silicon Valley, CA',
    tagline: 'Protecting the ideas that power the future.',
    about: 'Ironclad IP Defense is dedicated to the protection of intellectual capital. From patent prosecution to aggressive trade secret litigation, Sarah Kensington and her team ensure that your innovations remain your competitive advantage. In the fast-paced world of Silicon Valley, we are the shield for your genius.',
    vision: 'Securing the future of innovation.',
    accentColor: '#b91c1c',
    heroPattern: 'bg-gradient-to-br from-red-950 via-zinc-900 to-black',
    rating: 4.9,
    reviews: 450,
    yearsExperience: 18,
    phoneSuffix: 'IRONCLAD',
    email: 'kensington@ironclad-ip.com',
    hours: 'Mon-Fri: 9:00 AM - 6:00 PM',
    badges: [
      { text: 'Patent Expert' },
      { text: 'Silicon Valley Lead' },
      { text: 'Litigation Powerhouse' }
    ],
    highlights: [
      { value: '1200+', label: 'Patents Filed' },
      { value: '98%', label: 'Litigation Success' },
      { value: '150+', label: 'Tech Clients' }
    ],
    offers: [
      { 
        title: 'Patent Portfolio Strategy', 
        description: 'Long-term planning for intellectual property dominance.', 
        price: 8000 
      },
      { 
        title: 'Trade Secret Enforcement', 
        description: 'Aggressive defense against intellectual property theft.', 
        price: 12000 
      }
    ],
    timeline: [
      { year: '2005', title: 'Senior Associate', org: 'Wilson Sonsini' },
      { year: '2012', title: 'Launched Ironclad IP', org: 'Palo Alto' }
    ],
    testimonials: [
      { 
        quote: 'Ironclad didn\'t just file our patents; they built a fortress around our technology.', 
        name: 'Marcus Thorne', 
        role: 'CEO, Quantum Robotics' 
      }
    ],
    faqs: [
      { question: 'Do you work with startups?', answer: 'Yes, we have specialized packages for early-stage companies to secure their core assets.' }
    ]
  }
];
