import { DemoPortfolio } from '../../lib/demo-portfolios';

export const wellnessMocks: DemoPortfolio[] = [
  {
    id: 'wellness-1',
    name: 'Sanctum Holistic Health',
    owner: 'Dr. Amara Vance',
    ownerTitle: 'Chief Wellness Officer | ND, Lac',
    category: 'Wellness & Fitness',
    categoryId: 'cat-wellness',
    location: 'Sedona, AZ',
    tagline: 'Ancient wisdom, modern vitality.',
    about: 'Sanctum Holistic Health is a world-renowned destination for deep healing and revitalization. Dr. Amara Vance integrates Naturopathic medicine with traditional acupuncture and advanced nutritional science. Our approach addresses the root cause of imbalance, restoring the body\'s natural rhythm in the serene environment of the Sedona red rocks.',
    vision: 'To harmonize the mind, body, and spirit.',
    accentColor: '#065f46',
    heroPattern: 'bg-gradient-to-br from-emerald-950 via-teal-900 to-black',
    rating: 5.0,
    reviews: 840,
    yearsExperience: 22,
    phoneSuffix: 'HEAL',
    email: 'amara@sanctumwellness.com',
    hours: 'Mon-Sun: 9:00 AM - 7:00 PM',
    badges: [
      { text: 'Board Certified ND' },
      { text: 'Acupuncture Lead' },
      { text: 'Holistic Expert' }
    ],
    highlights: [
      { value: '98%', label: 'Patient Satisfaction' },
      { value: '15k+', label: 'Sessions' },
      { value: 'Eco', label: 'Certified' }
    ],
    offers: [
      { 
        title: '7-Day Revitalization Retreat', 
        description: 'Immersive healing experience with personalized protocols.', 
        price: 5500 
      },
      { 
        title: 'Naturopathic Strategy', 
        description: 'Comprehensive assessment and long-term wellness roadmap.', 
        price: 800 
      }
    ],
    timeline: [
      { year: '2001', title: 'ND, Bastyr University', org: 'Seattle' },
      { year: '2010', title: 'Founded Sanctum', org: 'Sedona' }
    ],
    testimonials: [
      { 
        quote: 'Sanctum is more than a clinic; it\'s a sanctuary. I found health I didn\'t know was possible.', 
        name: 'Sarah Lawrence', 
        role: 'Author' 
      }
    ],
    faqs: [
      { question: 'Do you offer virtual consultations?', answer: 'Yes, we provide ongoing support for our global clients via our secure portal.' }
    ]
  },
  {
    id: 'wellness-2',
    name: 'Prana Flow Studio',
    owner: 'Master Julian Thorne',
    ownerTitle: 'Lead Yoga Instructor | Mindfulness Guide',
    category: 'Wellness & Fitness',
    categoryId: 'cat-wellness',
    location: 'Ubud, Bali',
    tagline: 'Flow with purpose, live with presence.',
    about: 'Prana Flow Studio is a center for movement and mindfulness in the heart of Bali. Master Julian Thorne, with over 15 years of experience in Hatha and Vinyasa traditions, leads a team dedicated to the transformative power of the breath. We offer everything from beginner foundations to advanced teacher training in our open-air jungle shala.',
    vision: 'To awaken the world through conscious movement.',
    accentColor: '#ea580c',
    heroPattern: 'bg-gradient-to-br from-orange-900 via-amber-800 to-black',
    rating: 4.9,
    reviews: 1200,
    yearsExperience: 15,
    phoneSuffix: 'PRANA',
    email: 'hello@pranaflowbali.com',
    hours: 'Daily: 7:00 AM - 8:00 PM',
    badges: [
      { text: 'ERYT-500' },
      { text: 'Mindfulness Expert' },
      { text: 'Bali Lead' }
    ],
    highlights: [
      { value: '50k+', label: 'Students' },
      { value: '200+', label: 'Teachers Trained' },
      { value: 'Elite', label: 'Shala' }
    ],
    offers: [
      { 
        title: '300-Hour Teacher Training', 
        description: 'Advanced certification in the Prana Flow lineage.', 
        price: 3500 
      },
      { 
        title: 'Monthly Unlimited Membership', 
        description: 'Daily classes and access to workshop library.', 
        price: 150 
      }
    ],
    timeline: [
      { year: '2008', title: 'Certified in Rishikesh', org: 'India' },
      { year: '2014', title: 'Opened Prana Flow', org: 'Bali' }
    ],
    testimonials: [
      { 
        quote: 'Julian\'s teaching goes beyond the mat. It\'s a life-changing experience.', 
        name: 'Michelle Chen', 
        role: 'Yoga Teacher' 
      }
    ],
    faqs: [
      { question: 'Is the studio open to drop-ins?', answer: 'Yes, we welcome practitioners of all levels to our daily community classes.' }
    ]
  }
];
