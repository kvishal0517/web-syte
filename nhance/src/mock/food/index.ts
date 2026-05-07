import { DemoPortfolio } from '../../lib/demo-portfolios';

export const foodMocks: DemoPortfolio[] = [
  {
    id: 'food-1',
    name: 'Luminaire Fine Dining',
    owner: 'Chef Julian Rossi',
    ownerTitle: 'Executive Chef | 3 Michelin Stars',
    category: 'Food & Culinary',
    categoryId: 'cat-food',
    location: 'Paris, France',
    tagline: 'A symphony of flavor and light.',
    about: 'Luminaire is a three-Michelin-starred institution in the heart of Paris. Chef Julian Rossi, a protégé of Alain Ducasse, creates avant-garde French cuisine that respects tradition while embracing innovation. Our "Sensory Menu" is designed to engage all five senses, utilizing the finest seasonal ingredients sourced from our private gardens.',
    vision: 'To elevate the culinary experience into a work of art.',
    accentColor: '#991b1b',
    heroPattern: 'bg-gradient-to-br from-red-950 via-zinc-900 to-black',
    rating: 5.0,
    reviews: 4500,
    yearsExperience: 20,
    phoneSuffix: 'LUMINAIRE',
    email: 'chef@luminaire-paris.com',
    hours: 'Tue-Sat: 7:00 PM - 11:00 PM',
    badges: [
      { text: '3 Michelin Stars' },
      { text: 'World\'s 50 Best' },
      { text: 'Farm-to-Table' }
    ],
    highlights: [
      { value: '3', label: 'Stars' },
      { value: '12', label: 'Course Menu' },
      { value: 'Elite', label: 'Cellar' }
    ],
    offers: [
      { 
        title: 'The Sensory Tasting Menu', 
        description: '12-course avant-garde journey through French terroir.', 
        price: 450 
      },
      { 
        title: 'Chef\'s Table Experience', 
        description: 'Exclusive seating in the kitchen with Chef Rossi.', 
        price: 800 
      }
    ],
    timeline: [
      { year: '2005', title: 'Sous Chef, Le Meurice', org: 'Paris' },
      { year: '2012', title: 'Opened Luminaire', org: 'Paris' }
    ],
    testimonials: [
      { 
        quote: 'The most profound meal I have ever experienced. Rossi is a genius.', 
        name: 'Gordon Ramsay', 
        role: 'Chef & Critic' 
      }
    ],
    faqs: [
      { question: 'Is there a dress code?', answer: 'We require formal attire to maintain the elegance of the dining experience.' }
    ]
  },
  {
    id: 'food-2',
    name: 'Artisan Harvest',
    owner: 'Elena Thorne',
    ownerTitle: 'Chief Curator | Organic Producer',
    category: 'Food & Culinary',
    categoryId: 'cat-food',
    location: 'Napa Valley, CA',
    tagline: 'Pure ingredients, perfectly sourced.',
    about: 'Artisan Harvest is a premium organic food producer and subscription service based in Napa Valley. Elena Thorne, a fourth-generation farmer, curates "The Harvest Box"—a weekly selection of heirloom vegetables, artisanal cheeses, and small-batch pantry staples. We bridge the gap between the small-scale artisan and the discerning city dweller.',
    vision: 'To restore the connection between the land and the table.',
    accentColor: '#166534',
    heroPattern: 'bg-gradient-to-br from-green-950 via-emerald-900 to-black',
    rating: 4.9,
    reviews: 1200,
    yearsExperience: 15,
    phoneSuffix: 'HARVEST',
    email: 'elena@artisan-harvest.com',
    hours: 'Mon-Sat: 8:00 AM - 6:00 PM',
    badges: [
      { text: 'USDA Organic' },
      { text: 'Fair Trade Lead' },
      { text: 'B-Corp Certified' }
    ],
    highlights: [
      { value: '100%', label: 'Organic' },
      { value: '50+', label: 'Local Farms' },
      { value: 'Zero', label: 'Plastic' }
    ],
    offers: [
      { 
        title: 'The Estate Harvest Box', 
        description: 'Weekly delivery of premium heirloom produce and artisanal goods.', 
        price: 150 
      },
      { 
        title: 'Napa Valley Farm Tour', 
        description: 'Guided tour and gourmet lunch in our private orchards.', 
        price: 250 
      }
    ],
    timeline: [
      { year: '2008', title: 'Agri-Science Degree', org: 'UC Davis' },
      { year: '2015', title: 'Founded Artisan Harvest', org: 'Napa' }
    ],
    testimonials: [
      { 
        quote: 'The quality of the produce is unmatched. You can taste the care in every bite.', 
        name: 'Alice Waters', 
        role: 'Chef & Author' 
      }
    ],
    faqs: [
      { question: 'Do you deliver nationwide?', answer: 'We currently deliver to the West Coast and are expanding to select cities soon.' }
    ]
  }
];
