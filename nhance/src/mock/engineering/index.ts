import { DemoPortfolio } from '../../lib/demo-portfolios';

export const engineeringMocks: DemoPortfolio[] = [
  {
    id: 'eng-1',
    name: 'Apex Structural Systems',
    owner: 'David Thorne, P.E.',
    ownerTitle: 'Principal Structural Engineer | Skyscrapers & Bridges',
    category: 'Engineering',
    categoryId: 'cat-engineering',
    location: 'Chicago, IL',
    tagline: 'Engineering the landmarks of the future.',
    about: 'Apex Structural Systems is a premier engineering firm specializing in complex structural design for high-rise buildings and infrastructure. Led by David Thorne, a visionary with over 25 years of experience in the Windy City, we combine advanced computational modeling with deep material science to create structures that are both iconic and resilient.',
    vision: 'Building beyond the limits of current possibility.',
    accentColor: '#b45309',
    heroPattern: 'bg-gradient-to-br from-amber-900 via-orange-950 to-black',
    rating: 4.9,
    reviews: 210,
    yearsExperience: 25,
    phoneSuffix: 'APEX-ENG',
    email: 'thorne@apexstructural.com',
    hours: 'Mon-Fri: 8:00 AM - 6:00 PM',
    badges: [
      { text: 'P.E. Certified' },
      { text: 'AISC Member' },
      { text: 'Innovation Award' }
    ],
    highlights: [
      { value: '40+', label: 'High-rises' },
      { value: 'Zero', label: 'Failures' },
      { value: '15%', label: 'Steel Savings' }
    ],
    offers: [
      { 
        title: 'High-Rise Structural Design', 
        description: 'Comprehensive structural engineering for skyscrapers.', 
        price: 50000 
      },
      { 
        title: 'Seismic Retrofitting', 
        description: 'Advanced analysis and upgrading for earthquake resistance.', 
        price: 15000 
      }
    ],
    timeline: [
      { year: '1998', title: 'Senior Lead', org: 'SOM Chicago' },
      { year: '2010', title: 'Founded Apex Structural', org: 'Chicago' }
    ],
    testimonials: [
      { 
        quote: 'Thorne\'s team solved a structural puzzle that three other firms said was impossible.', 
        name: 'Sarah Jenkins', 
        role: 'Real Estate Developer' 
      }
    ],
    faqs: [
      { question: 'Do you work internationally?', answer: 'Yes, we consult on major infrastructure projects across five continents.' }
    ]
  },
  {
    id: 'eng-2',
    name: 'Vector Automation Labs',
    owner: 'Dr. Hiroshi Tanaka',
    ownerTitle: 'Chief Robotics Engineer | PhD in Mechatronics',
    category: 'Engineering',
    categoryId: 'cat-engineering',
    location: 'Tokyo, Japan',
    tagline: 'Precision robotics for industrial evolution.',
    about: 'Vector Automation Labs is at the forefront of the robotics revolution. Dr. Hiroshi Tanaka leads a world-class team developing bespoke automation solutions for manufacturing, logistics, and medical applications. We integrate AI with mechanical precision to create systems that don\'t just work—they evolve.',
    vision: 'A world where human potential is amplified by intelligent machines.',
    accentColor: '#334155',
    heroPattern: 'bg-gradient-to-br from-slate-800 via-zinc-900 to-black',
    rating: 5.0,
    reviews: 145,
    yearsExperience: 18,
    phoneSuffix: 'VECTOR-BOT',
    email: 'tanaka@vectorlabs.jp',
    hours: 'Mon-Fri: 9:00 AM - 7:00 PM',
    badges: [
      { text: 'IEEE Fellow' },
      { text: 'Mechatronics Lead' },
      { text: 'ISO 9001' }
    ],
    highlights: [
      { value: '120+', label: 'Patents' },
      { value: '300%', label: 'Efficiency Gain' },
      { value: 'Global', label: 'Presence' }
    ],
    offers: [
      { 
        title: 'Custom Industrial Robotics', 
        description: 'Bespoke robotic arms and mobile units for manufacturing.', 
        price: 75000 
      },
      { 
        title: 'Automation Workflow Audit', 
        description: 'Full analysis of your facility with ROI projections.', 
        price: 5000 
      }
    ],
    timeline: [
      { year: '2005', title: 'Lead Researcher', org: 'Fanuc Robotics' },
      { year: '2014', title: 'Established Vector Labs', org: 'Tokyo' }
    ],
    testimonials: [
      { 
        quote: 'The automation suite from Vector transformed our production line overnight.', 
        name: 'Kenji Sato', 
        role: 'Plant Manager, TechCore' 
      }
    ],
    faqs: [
      { question: 'Is the software proprietary?', answer: 'We use a modular stack that integrates with industry-standard protocols.' }
    ]
  }
];
