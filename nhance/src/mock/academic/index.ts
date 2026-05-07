import { DemoPortfolio } from '../../lib/demo-portfolios';

export const academicMocks: DemoPortfolio[] = [
  {
    id: 'acad-1',
    name: 'Quantum Scholars Academy',
    owner: 'Dr. Elizabeth Sterling',
    ownerTitle: 'PhD in Theoretical Physics | Former NASA Research Fellow',
    category: 'Academic & Education',
    categoryId: 'cat-academic',
    location: 'Cambridge, MA',
    tagline: 'Mastering the fundamentals of tomorrow, today.',
    about: 'Quantum Scholars Academy isn\'t just a tutoring center; it\'s an incubator for the next generation of scientific pioneers. Founded by Dr. Elizabeth Sterling, we specialize in high-level physics, advanced calculus, and competitive science olympiad preparation. Our methodology emphasizes "First Principles Thinking," allowing students to deconstruct complex problems and build solutions from the ground up.',
    vision: 'To bridge the gap between classroom theory and real-world scientific breakthrough.',
    accentColor: '#0F172A',
    heroPattern: 'bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-950',
    rating: 4.9,
    reviews: 840,
    yearsExperience: 15,
    phoneSuffix: 'QUANTUM',
    email: 'admissions@quantumscholars.edu',
    hours: 'Mon-Fri: 3:00 PM - 9:00 PM, Sat: 9:00 AM - 5:00 PM',
    badges: [
      { text: 'Ivy League Prep' },
      { text: 'Olympiad Gold Record' },
      { text: 'Research Mentorship' }
    ],
    highlights: [
      { value: '95%', label: 'Ivy Acceptance' },
      { value: '12', label: 'Olympiad Medals' },
      { value: '1:4', label: 'Teacher-Student Ratio' }
    ],
    offers: [
      { 
        title: 'Elite Physics Mastery', 
        description: 'Advanced mechanics and electromagnetism for AP and beyond.', 
        price: 1200 
      },
      { 
        title: 'Research Fellowship Program', 
        description: 'Guided independent research project with publication support.', 
        price: 2500 
      }
    ],
    timeline: [
      { year: '2010', title: 'PhD, MIT', org: 'Massachusetts Institute of Technology' },
      { year: '2015', title: 'Founded Quantum Scholars', org: 'Cambridge' },
      { year: '2021', title: 'National Educator Award', org: 'STEM Foundation' }
    ],
    testimonials: [
      { 
        quote: 'Dr. Sterling changed the way I look at the universe. I didn\'t just pass the AP exam; I learned to think like a scientist.', 
        name: 'Julian Thorne', 
        role: 'Student, Harvard Class of 2027' 
      }
    ],
    faqs: [
      { question: 'Do you offer online sessions?', answer: 'Yes, we have a specialized digital classroom for international students.' }
    ]
  },
  {
    id: 'acad-2',
    name: 'Lexis Humanities Institute',
    owner: 'Prof. Alistair Vance',
    ownerTitle: 'Senior Fellow in Classical Literature & Rhetoric',
    category: 'Academic & Education',
    categoryId: 'cat-academic',
    location: 'Oxford, UK',
    tagline: 'The art of critical thought and persuasive expression.',
    about: 'At Lexis Humanities Institute, we believe that the ability to read deeply and write persuasively is the foundation of leadership. Prof. Alistair Vance leads a team dedicated to classical education, helping students master rhetoric, philosophy, and historical analysis. We prepare students for the world\'s most prestigious law and humanities programs.',
    vision: 'Reviving the classical tradition for the modern intellectual.',
    accentColor: '#451a03',
    heroPattern: 'bg-gradient-to-br from-amber-950 via-stone-900 to-black',
    rating: 5.0,
    reviews: 620,
    yearsExperience: 28,
    phoneSuffix: 'RHETORIC',
    email: 'dean@lexisinstitute.org',
    hours: 'Tue-Sun: 10:00 AM - 6:00 PM',
    badges: [
      { text: 'Oxford-Style Tutorials' },
      { text: 'Critical Thinking Lead' },
      { text: 'Debate Champions' }
    ],
    highlights: [
      { value: '100+', label: 'Scholarships Won' },
      { value: 'Top 1%', label: 'LSAT/GRE Scores' },
      { value: 'Elite', label: 'Network' }
    ],
    offers: [
      { 
        title: 'The Great Books Seminar', 
        description: 'Intensive analysis of foundational Western texts.', 
        price: 900 
      },
      { 
        title: 'Rhetoric & Persuasion', 
        description: 'Master the art of public speaking and argumentative writing.', 
        price: 1500 
      }
    ],
    timeline: [
      { year: '1995', title: 'Senior Tutor', org: 'Christ Church, Oxford' },
      { year: '2008', title: 'Established Lexis Institute', org: 'Oxford' }
    ],
    testimonials: [
      { 
        quote: 'The seminar at Lexis was the most intellectually stimulating experience of my life.', 
        name: 'Eleanor Rigby', 
        role: 'Lawyer, London' 
      }
    ],
    faqs: [
      { question: 'Is this only for university students?', answer: 'No, we offer advanced programs for secondary students and professionals.' }
    ]
  }
];
