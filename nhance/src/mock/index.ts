import { DemoPortfolio } from '../lib/demo-portfolios';
import { academicMocks } from './academic';
import { aiMocks } from './ai';
import { coachingMocks } from './coaching';
import { creativeMocks } from './creatives';
import { engineeringMocks } from './engineering';
import { financeMocks } from './finance';
import { foodMocks } from './food';
import { hospitalityMocks } from './hospitality';
import { legalMocks } from './legal';
import { mediaMocks } from './media';
import { medicalMocks } from './medical';
import { mobileMocks } from './mobile';
import { techMocks } from './tech';
import { wellnessMocks } from './wellness';

export const allMocks: DemoPortfolio[] = [
  ...academicMocks,
  ...aiMocks,
  ...coachingMocks,
  ...creativeMocks,
  ...engineeringMocks,
  ...financeMocks,
  ...foodMocks,
  ...hospitalityMocks,
  ...legalMocks,
  ...mediaMocks,
  ...medicalMocks,
  ...mobileMocks,
  ...techMocks,
  ...wellnessMocks,
];

export const mocksByCategory: Record<string, DemoPortfolio[]> = {
  academic: academicMocks,
  ai: aiMocks,
  coaching: coachingMocks,
  creatives: creativeMocks,
  engineering: engineeringMocks,
  finance: financeMocks,
  food: foodMocks,
  hospitality: hospitalityMocks,
  legal: legalMocks,
  media: mediaMocks,
  medical: medicalMocks,
  mobile: mobileMocks,
  tech: techMocks,
  wellness: wellnessMocks,
};

export * from './academic';
export * from './ai';
export * from './coaching';
export * from './creatives';
export * from './engineering';
export * from './finance';
export * from './food';
export * from './hospitality';
export * from './legal';
export * from './media';
export * from './medical';
export * from './mobile';
export * from './tech';
export * from './wellness';
