import { DemoPortfolio } from '../../lib/demo-portfolios';

export const mediaMocks: DemoPortfolio[] = [
  {
    id: 'media-1',
    name: 'The Meridian Journal',
    owner: 'Silas Vane',
    ownerTitle: 'Editor-in-Chief | Former NYT Lead',
    category: 'Media & Publishing',
    categoryId: 'cat-media',
    location: 'London, UK',
    tagline: 'Journalism for the discerning mind.',
    about: 'The Meridian Journal is a global platform for high-quality investigative journalism, cultural critique, and economic analysis. Silas Vane, with a career spanning three decades at the world\'s most prestigious newsrooms, leads a collective of writers dedicated to truth, nuance, and depth. We don\'t just report the news; we contextualize the world.',
    vision: 'To restore depth and integrity to the global conversation.',
    accentColor: '#111827',
    heroPattern: 'bg-gradient-to-br from-zinc-900 via-slate-900 to-black',
    rating: 4.8,
    reviews: 15200,
    yearsExperience: 28,
    phoneSuffix: 'MERIDIAN',
    email: 'silas@meridian-journal.com',
    hours: '24/7 Global Newsroom',
    badges: [
      { text: 'Pulitzer Winners' },
      { text: 'Independent Press' },
      { text: 'Global Network' }
    ],
    highlights: [
      { value: '5M+', label: 'Monthly Readers' },
      { value: '50', label: 'Global Bureaus' },
      { value: '100%', label: 'Ad-Free' }
    ],
    offers: [
      { 
        title: 'Digital Premium Membership', 
        description: 'Unlimited access to investigative reports and deep-dives.', 
        price: 15 
      },
      { 
        title: 'Corporate Editorial Access', 
        description: 'Custom insights and briefings for leadership teams.', 
        price: 500 
      }
    ],
    timeline: [
      { year: '1995', title: 'Foreign Correspondent', org: 'BBC' },
      { year: '2015', title: 'Launched Meridian', org: 'London' }
    ],
    testimonials: [
      { 
        quote: 'The only publication that consistently challenges my thinking and provides real depth.', 
        name: 'Emma Thompson', 
        role: 'Professor, Oxford' 
      }
    ],
    faqs: [
      { question: 'Is your content translated?', answer: 'Yes, we provide editions in six major languages including Mandarin and Spanish.' }
    ]
  },
  {
    id: 'media-2',
    name: 'Prism Creative Agency',
    owner: 'Elena Rossi',
    ownerTitle: 'Chief Strategy Officer | Brand Storyteller',
    category: 'Media & Publishing',
    categoryId: 'cat-media',
    location: 'Milan, Italy',
    tagline: 'Elevating brands through cinematic storytelling.',
    about: 'Prism is a full-service creative and media agency specializing in high-end video production, digital campaigns, and social narrative. Elena Rossi, a visionary in visual strategy, leads a team of directors and designers who transform brand values into cinematic experiences. We don\'t just create content; we create impact.',
    vision: 'To bridge the gap between brand and audience through emotion.',
    accentColor: '#7c3aed',
    heroPattern: 'bg-gradient-to-br from-purple-950 via-indigo-900 to-black',
    rating: 4.9,
    reviews: 420,
    yearsExperience: 15,
    phoneSuffix: 'PRISM',
    email: 'elena@prism-media.it',
    hours: 'Mon-Fri: 10:00 AM - 7:00 PM',
    badges: [
      { text: 'Cannes Lions' },
      { text: 'Cinematic Lead' },
      { text: 'Viral Experts' }
    ],
    highlights: [
      { value: '1B+', label: 'Views Generated' },
      { value: '200+', label: 'Global Clients' },
      { value: 'Elite', label: 'Production' }
    ],
    offers: [
      { 
        title: 'Cinematic Brand Anthem', 
        description: 'Hero film and visual narrative suite.', 
        price: 25000 
      },
      { 
        title: 'Social Storytelling Retainer', 
        description: 'End-to-end social media strategy and content creation.', 
        price: 5000 
      }
    ],
    timeline: [
      { year: '2008', title: 'Creative Director', org: 'Vogue' },
      { year: '2016', title: 'Founded Prism', org: 'Milan' }
    ],
    testimonials: [
      { 
        quote: 'Prism understood our vision before we even spoke it. The results were breathtaking.', 
        name: 'Luca Moretti', 
        role: 'CEO, Ferrari' 
      }
    ],
    faqs: [
      { question: 'Do you handle global campaigns?', answer: 'Yes, we have production capabilities and strategic partners across four continents.' }
    ]
  }
];
