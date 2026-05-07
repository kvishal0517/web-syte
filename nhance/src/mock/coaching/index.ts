import { DemoPortfolio } from '../../lib/demo-portfolios';

export const coachingMocks: DemoPortfolio[] = [
  {
    id: 'coach-1',
    name: 'Summit Executive Leadership',
    owner: 'Marcus Aurelius Thorne',
    ownerTitle: 'Executive Coach | PCC, ICF | Former Fortune 50 CEO',
    category: 'Coaching',
    categoryId: 'cat-coaching',
    location: 'London, UK',
    tagline: 'Leading from the front, thinking from the future.',
    about: 'Summit Executive Leadership is the premier advisory for C-suite executives and high-potential leaders. Marcus Aurelius Thorne, leveraging his tenure as a Fortune 50 CEO, provides a unique blend of tactical business acumen and psychological depth. We focus on "The Leader\'s Edge"—developing the mental models and emotional intelligence required to lead in an era of radical uncertainty.',
    vision: 'To cultivate leaders who inspire purpose and drive performance.',
    accentColor: '#1e3a8a',
    heroPattern: 'bg-gradient-to-br from-blue-950 via-slate-900 to-black',
    rating: 5.0,
    reviews: 180,
    yearsExperience: 30,
    phoneSuffix: 'SUMMIT',
    email: 'marcus@summit-leadership.co.uk',
    hours: 'By Appointment Only',
    badges: [
      { text: 'ICF Master Coach' },
      { text: 'Ex-Fortune 50 CEO' },
      { text: 'Forbes Council' }
    ],
    highlights: [
      { value: '200+', label: 'CEOs Coached' },
      { value: '$100B+', label: 'Combined Impact' },
      { value: 'Elite', label: 'Network' }
    ],
    offers: [
      { 
        title: 'C-Suite Intensive', 
        description: '6-month immersive leadership transformation program.', 
        price: 35000 
      },
      { 
        title: 'Board Advisory Session', 
        description: 'Strategic alignment and culture-building for executive boards.', 
        price: 10000 
      }
    ],
    timeline: [
      { year: '1995', title: 'CEO', org: 'Global Tech Corp' },
      { year: '2012', title: 'Founded Summit Coaching', org: 'London' }
    ],
    testimonials: [
      { 
        quote: 'Marcus didn\'t just change my leadership style; he changed my perspective on what\'s possible.', 
        name: 'James Harrison', 
        role: 'CEO, Fintech United' 
      }
    ],
    faqs: [
      { question: 'Is coaching confidential?', answer: 'Absolutely. We adhere to the highest standards of professional ethics and non-disclosure.' }
    ]
  },
  {
    id: 'coach-2',
    name: 'Metabolic Edge Performance',
    owner: 'Coach Sarah Miller',
    ownerTitle: 'High-Performance Specialist | MSc in Sports Science',
    category: 'Coaching',
    categoryId: 'cat-coaching',
    location: 'Austin, TX',
    tagline: 'Optimize your biology, maximize your output.',
    about: 'Metabolic Edge is not a fitness program; it\'s a biological performance lab. Coach Sarah Miller works with entrepreneurs, athletes, and high-performers to optimize their physiology for sustained energy and cognitive focus. We utilize blood work, wearable data, and nutritional science to build a "performance moat" around our clients.',
    vision: 'Unlocking human potential through biological optimization.',
    accentColor: '#16a34a',
    heroPattern: 'bg-gradient-to-br from-green-950 via-emerald-900 to-black',
    rating: 4.9,
    reviews: 350,
    yearsExperience: 12,
    phoneSuffix: 'BIO-EDGE',
    email: 'sarah@metabolic-edge.com',
    hours: 'Mon-Sat: 6:00 AM - 8:00 PM',
    badges: [
      { text: 'MSc Sports Science' },
      { text: 'Biohacking Expert' },
      { text: 'Elite Athlete Coach' }
    ],
    highlights: [
      { value: '25%', label: 'Energy Increase' },
      { value: '500+', label: 'Success Stories' },
      { value: 'Data', label: 'Driven' }
    ],
    offers: [
      { 
        title: 'The Biological Audit', 
        description: 'Comprehensive screening and 90-day optimization roadmap.', 
        price: 2500 
      },
      { 
        title: 'Elite Performance Retainer', 
        description: 'Ongoing physiological monitoring and coaching.', 
        price: 1500 
      }
    ],
    timeline: [
      { year: '2011', title: 'Head of Performance', org: 'Olympic Training Center' },
      { year: '2018', title: 'Launched Metabolic Edge', org: 'Austin' }
    ],
    testimonials: [
      { 
        quote: 'I\'ve never felt more capable, both mentally and physically. Sarah is a genius.', 
        name: 'Tim Ferriss', 
        role: 'Author & Investor' 
      }
    ],
    faqs: [
      { question: 'Do you work remotely?', answer: 'Yes, we have a robust digital tracking platform for global clients.' }
    ]
  }
];
