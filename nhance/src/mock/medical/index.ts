import { DemoPortfolio } from '../../lib/demo-portfolios';

export const medicalMocks: DemoPortfolio[] = [
  {
    id: 'med-1',
    name: 'Aetheria Concierge Medicine',
    owner: 'Dr. Julian Sterling',
    ownerTitle: 'MD, PhD | Longevity Specialist',
    category: 'Medical & Healthcare',
    categoryId: 'cat-medical',
    location: 'Beverly Hills, CA',
    tagline: 'Precision health for the high-performance life.',
    about: 'Aetheria Concierge Medicine represents the pinnacle of personalized healthcare. Dr. Julian Sterling combines elite medical expertise with cutting-edge longevity protocols. We provide 24/7 access, comprehensive genomic mapping, and proactive wellness management for a limited roster of discerning patients.',
    vision: 'To extend the human healthspan through predictive precision.',
    accentColor: '#0d9488',
    heroPattern: 'bg-gradient-to-br from-teal-950 via-slate-900 to-black',
    rating: 5.0,
    reviews: 120,
    yearsExperience: 20,
    phoneSuffix: 'AETHERIA',
    email: 'private@aetheriahealth.com',
    hours: '24/7 Priority Access',
    badges: [
      { text: 'Board Certified' },
      { text: 'Longevity Expert' },
      { text: 'White Glove Service' }
    ],
    highlights: [
      { value: '24/7', label: 'Availability' },
      { value: 'Top 1%', label: 'Diagnostics' },
      { value: '50', label: 'Patient Limit' }
    ],
    offers: [
      { 
        title: 'Executive Longevity Protocol', 
        description: 'Deep-dive genomic and metabolic optimization.', 
        price: 15000 
      },
      { 
        title: 'Concierge Annual Membership', 
        description: 'Unlimited access and total health management.', 
        price: 25000 
      }
    ],
    timeline: [
      { year: '2004', title: 'MD, Johns Hopkins', org: 'Medicine' },
      { year: '2015', title: 'Fellowship in Anti-Aging', org: 'A4M' },
      { year: '2018', title: 'Founded Aetheria', org: 'Beverly Hills' }
    ],
    testimonials: [
      { 
        quote: 'Dr. Sterling is not just my doctor; he is my health architect.', 
        name: 'Richard Branson', 
        role: 'Entrepreneur' 
      }
    ],
    faqs: [
      { question: 'Do you offer house calls?', answer: 'Yes, our concierge service includes home and office visits.' }
    ]
  },
  {
    id: 'med-2',
    name: 'Luminary Neuro-Diagnostics',
    owner: 'Dr. Elena Rossi',
    ownerTitle: 'Chief Neurologist | Neuro-Imaging Expert',
    category: 'Medical & Healthcare',
    categoryId: 'cat-medical',
    location: 'Zurich, Switzerland',
    tagline: 'Unlocking the mysteries of the mind.',
    about: 'Luminary Neuro-Diagnostics is a world-class center specializing in advanced brain imaging and neurological assessment. Dr. Elena Rossi leads a team of experts utilizing ultra-high-field MRI and AI-assisted analysis to diagnose complex neurological conditions with unprecedented accuracy.',
    vision: 'Mapping the future of neurological health.',
    accentColor: '#4f46e5',
    heroPattern: 'bg-gradient-to-br from-indigo-950 via-blue-900 to-black',
    rating: 4.9,
    reviews: 580,
    yearsExperience: 15,
    phoneSuffix: 'LUMINARY',
    email: 'info@luminaryneuro.ch',
    hours: 'Mon-Fri: 9:00 AM - 5:00 PM',
    badges: [
      { text: 'Swiss Accredited' },
      { text: 'Neuro-Tech Leader' },
      { text: 'Research Partner' }
    ],
    highlights: [
      { value: '0.5mm', label: 'Imaging Res' },
      { value: '2000+', label: 'Scans/Year' },
      { value: 'Top 5', label: 'Global Ranking' }
    ],
    offers: [
      { 
        title: 'Comprehensive Neuro-Mapping', 
        description: 'Detailed structural and functional brain analysis.', 
        price: 3500 
      },
      { 
        title: 'Cognitive Health Screening', 
        description: 'Early detection for neurodegenerative markers.', 
        price: 1800 
      }
    ],
    timeline: [
      { year: '2010', title: 'Neuroscience Residency', org: 'Charité, Berlin' },
      { year: '2017', title: 'Lead Researcher', org: 'ETH Zurich' }
    ],
    testimonials: [
      { 
        quote: 'The clarity of Luminary\'s diagnostics changed my treatment path completely.', 
        name: 'Sofia Müller', 
        role: 'Patient' 
      }
    ],
    faqs: [
      { question: 'Is a referral required?', answer: 'We accept both referrals and direct private consultations.' }
    ]
  }
];
