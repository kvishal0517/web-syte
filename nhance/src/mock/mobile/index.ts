import { DemoPortfolio } from '../../lib/demo-portfolios';

export const mobileMocks: DemoPortfolio[] = [
  {
    id: 'mobile-1',
    name: 'Velocity App Studio',
    owner: 'Arjun Rao',
    ownerTitle: 'Lead Mobile Architect | Flutter & Swift Expert',
    category: 'Mobile App Solutions',
    categoryId: 'cat-mobile',
    location: 'Bangalore, India',
    tagline: 'Buttery smooth mobile experiences.',
    about: 'Velocity App Studio is a premier mobile development firm specializing in high-performance cross-platform and native applications. Arjun Rao, with a background at Google, leads a team of engineers who build applications that don\'t just work—they fly. We focus on "Fluid UI"—ensuring that every interaction feels natural and every pixel is perfectly placed.',
    vision: 'To redefine the limits of mobile performance.',
    accentColor: '#f43f5e',
    heroPattern: 'bg-gradient-to-br from-rose-950 via-pink-900 to-black',
    rating: 5.0,
    reviews: 512,
    yearsExperience: 12,
    phoneSuffix: 'VELOCITY',
    email: 'arjun@velocity-apps.io',
    hours: 'Mon-Fri: 10:00 AM - 7:00 PM',
    badges: [
      { text: 'Google Play Excellence' },
      { text: 'Apple Design Lead' },
      { text: 'Flutter Experts' }
    ],
    highlights: [
      { value: '150+', label: 'Apps Launched' },
      { value: '50M+', label: 'Downloads' },
      { value: '99.9%', label: 'Crash-Free' }
    ],
    offers: [
      { 
        title: 'MVP Rapid Launch', 
        description: 'From idea to App Store in 8 weeks.', 
        price: 15000 
      },
      { 
        title: 'Enterprise App Overhaul', 
        description: 'Modernize your existing app for performance and UX.', 
        price: 25000 
      }
    ],
    timeline: [
      { year: '2012', title: 'Senior Engineer', org: 'Google' },
      { year: '2018', title: 'Founded Velocity', org: 'Bangalore' }
    ],
    testimonials: [
      { 
        quote: 'Velocity turned our complex logistics platform into a simple, beautiful app. Our drivers love it.', 
        name: 'Sanjay Gupta', 
        role: 'CEO, SwiftLog' 
      }
    ],
    faqs: [
      { question: 'Do you handle store optimization?', answer: 'Yes, our service includes full App Store Optimization (ASO) to maximize your organic reach.' }
    ]
  },
  {
    id: 'mobile-2',
    name: 'Flux Digital Studio',
    owner: 'Elena Vance',
    ownerTitle: 'Chief UX Designer | Mobile Strategy',
    category: 'Mobile App Solutions',
    categoryId: 'cat-mobile',
    location: 'Austin, TX',
    tagline: 'Design-first mobile innovation.',
    about: 'Flux Digital is a design-centric mobile studio focused on creating the next generation of social and fintech platforms. Elena Vance, an award-winning UX architect, leads a team that specializes in "Behavioral Design"—creating apps that are as intuitive as they are beautiful. We don\'t just build features; we build habits.',
    vision: 'To create digital experiences that feel like magic.',
    accentColor: '#8b5cf6',
    heroPattern: 'bg-gradient-to-br from-violet-950 via-purple-900 to-black',
    rating: 4.9,
    reviews: 280,
    yearsExperience: 10,
    phoneSuffix: 'FLUX-DEV',
    email: 'elena@flux-digital.co',
    hours: 'Mon-Fri: 9:00 AM - 6:00 PM',
    badges: [
      { text: 'Red Dot Winner' },
      { text: 'UX Research Lead' },
      { text: 'Startup Specialists' }
    ],
    highlights: [
      { value: '20+', label: 'Design Awards' },
      { value: '300%', label: 'User Retention' },
      { value: 'Elite', label: 'UX' }
    ],
    offers: [
      { 
        title: 'UX Strategy & Prototyping', 
        description: 'Deep-dive research and high-fidelity interactive prototypes.', 
        price: 8000 
      },
      { 
        title: 'Full Product Design', 
        description: 'End-to-end design and development for iOS and Android.', 
        price: 30000 
      }
    ],
    timeline: [
      { year: '2014', title: 'UX Lead', org: 'Airbnb' },
      { year: '2020', title: 'Launched Flux Digital', org: 'Austin' }
    ],
    testimonials: [
      { 
        quote: 'The design from Flux was a game-changer for our fundraising. Investors were blown away.', 
        name: 'Marcus Thorne', 
        role: 'Founder, PayStream' 
      }
    ],
    faqs: [
      { question: 'Do you use React Native?', answer: 'We specialize in React Native for high-performance cross-platform builds and Swift/Kotlin for pure native requirements.' }
    ]
  }
];
