export type Language = 'id' | 'en';

export interface NavItem {
  id: string;
  labelId: string;
  labelEn: string;
  href: string;
}

export interface MetricItem {
  value: string;
  labelId: string;
  labelEn: string;
  suffix?: string;
  descriptionId: string;
  descriptionEn: string;
}

export interface ServiceItem {
  id: string;
  titleId: string;
  titleEn: string;
  shortDescId: string;
  shortDescEn: string;
  fullDescId: string;
  fullDescEn: string;
  iconName: string;
  category: 'engineering' | 'ai' | 'cloud' | 'security' | 'design' | 'data';
  featuresId: string[];
  featuresEn: string[];
  techStack: string[];
  deliverablesId: string[];
  deliverablesEn: string[];
}

export interface ProductItem {
  id: string;
  name: string;
  badge: string;
  taglineId: string;
  taglineEn: string;
  descId: string;
  descEn: string;
  metrics: { labelId: string; labelEn: string; value: string }[];
  keyFeaturesId: string[];
  keyFeaturesEn: string[];
  architecturePreview: string[];
  codeSnippet: string;
  iconName: string;
  targetMarketId: string;
  targetMarketEn: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  industryId: string;
  industryEn: string;
  category?: 'fintech' | 'logistics' | 'health' | 'ecommerce' | 'energy';
  image?: string;
  logo: string;
  titleId: string;
  titleEn: string;
  summaryId: string;
  summaryEn: string;
  problemId: string;
  problemEn: string;
  solutionId: string;
  solutionEn: string;
  results: { metric: string; labelId: string; labelEn: string }[];
  techStack: string[];
  testimonial: {
    quoteId: string;
    quoteEn: string;
    author: string;
    role: string;
    avatar: string;
  };
}

export interface TeamMember {
  id: string;
  name: string;
  roleId: string;
  roleEn: string;
  bioId: string;
  bioEn: string;
  avatar: string;
  credentials: string[];
  social: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
}

export interface JobOpening {
  id: string;
  title: string;
  departmentId: string;
  departmentEn: string;
  locationId: string;
  locationEn: string;
  type: 'Full-time' | 'Contract' | 'Remote';
  experienceId: string;
  experienceEn: string;
  salaryRange: string;
  tags: string[];
  descriptionId: string;
  descriptionEn: string;
  requirementsId: string[];
  requirementsEn: string[];
  benefitsId: string[];
  benefitsEn: string[];
}

export interface BlogPost {
  id: string;
  titleId: string;
  titleEn: string;
  excerptId: string;
  excerptEn: string;
  contentId: string;
  contentEn: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  tags: string[];
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  contentId: string;
  contentEn: string;
  verified: boolean;
}

export interface OfficeLocation {
  city: string;
  badgeId: string;
  badgeEn: string;
  address: string;
  phone: string;
  email: string;
  hoursId: string;
  hoursEn: string;
  latLngText: string;
}

export interface FaqItem {
  id: string;
  questionId: string;
  questionEn: string;
  answerId: string;
  answerEn: string;
  category: 'general' | 'tech' | 'pricing' | 'security';
}
