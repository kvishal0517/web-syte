import { DemoPortfolio } from '../../lib/demo-portfolios';

export const hospitalityMocks: DemoPortfolio[] = [
  {
    id: 'hosp-1',
    name: 'Aurelia Resort & Spa',
    owner: 'Julian Vane',
    ownerTitle: 'General Manager | Luxury Hospitality Veteran',
    category: 'Hospitality & Travel',
    categoryId: 'cat-hospitality',
    location: 'Amalfi Coast, Italy',
    tagline: 'Where the azure sky meets the deep blue sea.',
    about: 'Aurelia Resort & Spa is a sanctuary of refined elegance perched on the cliffs of the Amalfi Coast. Julian Vane, with a background in leading the world\'s most prestigious five-star properties, ensures a level of service that is both intuitive and invisible. We offer an experience of timeless luxury, from our private beach club to our Michelin-starred terrace dining.',
    vision: 'To redefine the art of Mediterranean living.',
    accentColor: '#0369a1',
    heroPattern: 'bg-gradient-to-br from-sky-900 via-blue-950 to-black',
    rating: 5.0,
    reviews: 2150,
    yearsExperience: 25,
    phoneSuffix: 'AURELIA',
    email: 'stay@aureliaresort.it',
    hours: '24/7 Concierge Service',
    badges: [
      { text: 'Forbes Five-Star' },
      { text: 'Leading Hotels' },
      { text: 'Michelin Star Dining' }
    ],
    highlights: [
      { value: '100%', label: 'Sea View' },
      { value: 'Elite', label: 'Beach Club' },
      { value: 'Top 10', label: 'Global Resort' }
    ],
    offers: [
      { 
        title: 'Ultimate Amalfi Escape', 
        description: '4 nights in a Cliffside Suite with private boat excursion.', 
        price: 8500 
      },
      { 
        title: 'Sunset Terrace Dining', 
        description: '7-course tasting menu with sommelier pairing.', 
        price: 450 
      }
    ],
    timeline: [
      { year: '2000', title: 'GM, Four Seasons', org: 'Paris' },
      { year: '2015', title: 'Reopened Aurelia', org: 'Amalfi' }
    ],
    testimonials: [
      { 
        quote: 'Aurelia is not just a hotel; it\'s a feeling. I haven\'t felt this relaxed in years.', 
        name: 'Richard Branson', 
        role: 'Entrepreneur' 
      }
    ],
    faqs: [
      { question: 'Do you offer private transfers?', answer: 'Yes, we provide luxury car and helicopter transfers from Naples and Rome.' }
    ]
  },
  {
    id: 'hosp-2',
    name: 'The Obsidian Collection',
    owner: 'Elena Rossi',
    ownerTitle: 'Chief Experience Officer | Boutique Curator',
    category: 'Hospitality & Travel',
    categoryId: 'cat-hospitality',
    location: 'Reykjavik, Iceland',
    tagline: 'Hyper-curated adventures for the modern explorer.',
    about: 'The Obsidian Collection is a bespoke travel agency specializing in high-end, off-grid experiences in the Arctic Circle. Elena Rossi, a pioneer in "Bespoke Exploration," curates journeys that combine extreme adventure with ultimate luxury—from private glacier dining to heli-skiing in the midnight sun. We don\'t just plan trips; we orchestrate lifelong memories.',
    vision: 'To connect the modern traveler with the raw power of nature.',
    accentColor: '#4b5563',
    heroPattern: 'bg-gradient-to-br from-zinc-900 via-slate-900 to-black',
    rating: 4.9,
    reviews: 340,
    yearsExperience: 12,
    phoneSuffix: 'OBSIDIAN',
    email: 'explore@obsidian-collection.com',
    hours: '24/7 Adventure Support',
    badges: [
      { text: 'Bespoke Travel Lead' },
      { text: 'Arctic Experts' },
      { text: 'Eco-Luxury' }
    ],
    highlights: [
      { value: '500+', label: 'Expeditions' },
      { value: '100%', label: 'Carbon Offset' },
      { value: 'Elite', label: 'Network' }
    ],
    offers: [
      { 
        title: 'Northern Lights Expedition', 
        description: 'Private glass igloo stay and heli-photography tour.', 
        price: 12000 
      },
      { 
        title: 'Glacier Culinary Experience', 
        description: 'Bespoke gourmet lunch on a private ice cap.', 
        price: 3500 
      }
    ],
    timeline: [
      { year: '2010', title: 'Expedition Lead', org: 'National Geographic' },
      { year: '2017', title: 'Founded Obsidian', org: 'Iceland' }
    ],
    testimonials: [
      { 
        quote: 'The most profound travel experience of my life. Obsidian handles every detail with perfection.', 
        name: 'Marcus Thorne', 
        role: 'Venture Capitalist' 
      }
    ],
    faqs: [
      { question: 'Is gear provided?', answer: 'Yes, we provide all high-end technical gear required for our arctic expeditions.' }
    ]
  }
];
