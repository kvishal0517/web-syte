import { DemoPortfolio } from '../../lib/demo-portfolios';

export const creativeMocks: DemoPortfolio[] = [
  {
    id: 'creative-1',
    name: 'Obsidian Design Studio',
    owner: 'Lucas Vane',
    ownerTitle: 'Creative Director | Brand Architect',
    category: 'Creative & Design',
    categoryId: 'cat-creative',
    location: 'Berlin, Germany',
    tagline: 'Minimalism with maximum impact.',
    about: 'Obsidian Design Studio is a global powerhouse for brand identity and digital experience. Lucas Vane, known for his "brutal-luxury" aesthetic, leads a team that has redefined the visual language of modern fintech and AI giants. We don\'t just design logos; we build cultural artifacts.',
    vision: 'To eliminate the unnecessary and elevate the essential.',
    accentColor: '#000000',
    heroPattern: 'bg-gradient-to-br from-zinc-900 via-neutral-900 to-black',
    rating: 4.9,
    reviews: 420,
    yearsExperience: 15,
    phoneSuffix: 'OBSIDIAN',
    email: 'vane@obsidian.studio',
    hours: 'Mon-Fri: 10:00 AM - 6:00 PM',
    badges: [
      { text: 'Red Dot Award' },
      { text: 'Awwwards Agency' },
      { text: 'Bespoke Typography' }
    ],
    highlights: [
      { value: '50+', label: 'Global Brands' },
      { value: '12', label: 'Design Awards' },
      { value: 'Elite', label: 'Aesthetic' }
    ],
    offers: [
      { 
        title: 'Full Brand Architecture', 
        description: 'Identity, strategy, and comprehensive visual guidelines.', 
        price: 25000 
      },
      { 
        title: 'High-Fidelity Digital Experience', 
        description: 'Bespoke web and app interface design for market leaders.', 
        price: 15000 
      }
    ],
    timeline: [
      { year: '2008', title: 'Senior Designer', org: 'Pentagram' },
      { year: '2015', title: 'Founded Obsidian', org: 'Berlin' }
    ],
    testimonials: [
      { 
        quote: 'Obsidian gave our brand a soul. Their work is timeless.', 
        name: 'Elena Rossi', 
        role: 'Founder, Aether AI' 
      }
    ],
    faqs: [
      { question: 'Do you take on small projects?', answer: 'We focus on comprehensive identity builds for established and high-growth ventures.' }
    ]
  },
  {
    id: 'creative-2',
    name: 'Chromatic Sound Lab',
    owner: 'Maya Sterling',
    ownerTitle: 'Sonic Brand Designer | Composer',
    category: 'Creative & Design',
    categoryId: 'cat-creative',
    location: 'Nashville, TN',
    tagline: 'How does your brand sound?',
    about: 'Chromatic Sound Lab specializes in the emerging field of sonic branding. Maya Sterling, a classically trained composer and sound engineer, creates unique auditory identities for brands—from UI sounds and startup jingles to full cinematic scores for global campaigns. In a world of visual noise, we make you heard.',
    vision: 'To harmonize the auditory and visual experience of every brand.',
    accentColor: '#ec4899',
    heroPattern: 'bg-gradient-to-br from-pink-950 via-purple-900 to-black',
    rating: 5.0,
    reviews: 215,
    yearsExperience: 10,
    phoneSuffix: 'SOUND',
    email: 'maya@chromatic.audio',
    hours: 'Mon-Sat: 11:00 AM - 8:00 PM',
    badges: [
      { text: 'Grammy Nominated' },
      { text: 'Sonic Expert' },
      { text: 'Custom UI Sound' }
    ],
    highlights: [
      { value: '100+', label: 'Sonic Logos' },
      { value: '20M+', label: 'Campaign Reach' },
      { value: 'Bespoke', label: 'Audio' }
    ],
    offers: [
      { 
        title: 'Sonic Identity Package', 
        description: 'Primary sonic logo and UI audio palette.', 
        price: 12000 
      },
      { 
        title: 'Custom Cinematic Score', 
        description: 'Full composition for high-end video campaigns.', 
        price: 8000 
      }
    ],
    timeline: [
      { year: '2013', title: 'Music Production', org: 'Berklee College' },
      { year: '2019', title: 'Launched Chromatic', org: 'Nashville' }
    ],
    testimonials: [
      { 
        quote: 'The auditory palette Maya created for our app is now iconic.', 
        name: 'Kevin Zhao', 
        role: 'Lead Designer, FlowApp' 
      }
    ],
    faqs: [
      { question: 'What is a sonic logo?', answer: 'A short, distinct sound that represents your brand, like the Intel bong or Netflix "ta-dum".' }
    ]
  }
];
