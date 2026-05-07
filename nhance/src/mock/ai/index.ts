import { DemoPortfolio } from '../../lib/demo-portfolios';

export const aiMocks: DemoPortfolio[] = [
  {
    id: 'ai-1',
    name: 'NeuralNexus Systems',
    owner: 'Dr. Xavier Thorne',
    ownerTitle: 'Chief AI Scientist | PhD in Machine Learning',
    category: 'AI & Automation',
    categoryId: 'cat-ai',
    location: 'San Francisco, CA',
    tagline: 'Intelligence that evolves with your enterprise.',
    about: 'NeuralNexus Systems specializes in the deployment of custom Large Language Models (LLMs) and autonomous agent swarms for enterprise workflow automation. Dr. Xavier Thorne, a pioneer in neural architecture, leads a team that bridges the gap between raw compute and business value. We don\'t just build AI; we build the future of work.',
    vision: 'To amplify human potential through seamless cognitive automation.',
    accentColor: '#4f46e5',
    heroPattern: 'bg-gradient-to-br from-indigo-950 via-blue-900 to-black',
    rating: 5.0,
    reviews: 340,
    yearsExperience: 12,
    phoneSuffix: 'NEURAL',
    email: 'xavier@neuralnexus.ai',
    hours: '24/7 Cognitive Support',
    badges: [
      { text: 'Custom LLM Lead' },
      { text: 'GPU Cluster Pro' },
      { text: 'Security First AI' }
    ],
    highlights: [
      { value: '80%', label: 'Task Automation' },
      { value: '500k', label: 'Agent Tokens/sec' },
      { value: 'Zero', label: 'Data Leakage' }
    ],
    offers: [
      { 
        title: 'Enterprise Agent Swarm', 
        description: 'Bespoke autonomous agents for complex multi-step workflows.', 
        price: 25000 
      },
      { 
        title: 'Neural Architecture Audit', 
        description: 'Optimize your existing AI stack for performance and safety.', 
        price: 5000 
      }
    ],
    timeline: [
      { year: '2015', title: 'Senior Researcher', org: 'OpenAI' },
      { year: '2020', title: 'Founded NeuralNexus', org: 'San Francisco' }
    ],
    testimonials: [
      { 
        quote: 'The agent swarm from NeuralNexus handled our entire customer operations in a week. Breathtaking.', 
        name: 'Sarah Chen', 
        role: 'COO, Global Logistics' 
      }
    ],
    faqs: [
      { question: 'Is my data used for training?', answer: 'Never. We deploy on-prem or in your VPC with strict zero-retention policies.' }
    ]
  },
  {
    id: 'ai-2',
    name: 'Cognitive Concierge',
    owner: 'Julian Vane',
    ownerTitle: 'Chief Product Officer | AI UX Specialist',
    category: 'AI & Automation',
    categoryId: 'cat-ai',
    location: 'London, UK',
    tagline: 'The human touch, powered by AI.',
    about: 'Cognitive Concierge creates the world\'s most advanced AI-driven customer support and sales agents. Julian Vane, an expert in human-computer interaction, leads a studio focused on "Emotional Intelligence at Scale." Our agents don\'t just answer questions—they understand intent, tone, and context to provide a truly premium experience.',
    vision: 'To make every digital interaction feel human.',
    accentColor: '#0ea5e9',
    heroPattern: 'bg-gradient-to-br from-sky-950 via-slate-900 to-black',
    rating: 4.9,
    reviews: 420,
    yearsExperience: 8,
    phoneSuffix: 'CONCIERGE',
    email: 'julian@cog-concierge.ai',
    hours: 'Mon-Fri: 9:00 AM - 6:00 PM',
    badges: [
      { text: 'NLP Excellence' },
      { text: 'UX Innovation' },
      { text: 'Multi-Lingual' }
    ],
    highlights: [
      { value: '95%', label: 'CSAT Score' },
      { value: '50+', label: 'Languages' },
      { value: 'Instant', label: 'Deployment' }
    ],
    offers: [
      { 
        title: 'Elite Support Agent', 
        description: 'Multi-channel AI agent with deep domain knowledge.', 
        price: 8000 
      },
      { 
        title: 'Sales Navigator AI', 
        description: 'Proactive AI agent for lead qualification and scheduling.', 
        price: 12000 
      }
    ],
    timeline: [
      { year: '2016', title: 'Product Lead', org: 'Intercom' },
      { year: '2021', title: 'Launched Cognitive', org: 'London' }
    ],
    testimonials: [
      { 
        quote: 'Our customers can\'t tell they\'re talking to an AI. The empathy in the responses is incredible.', 
        name: 'Marcus Thorne', 
        role: 'CEO, LuxeTravel' 
      }
    ],
    faqs: [
      { question: 'Can it integrate with Salesforce?', answer: 'Yes, we have native integrations with Salesforce, HubSpot, and Zendesk.' }
    ]
  }
];
