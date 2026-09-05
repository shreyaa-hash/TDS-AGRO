export interface NavItem {
  label: string;
  href: string;
}

export interface SolutionItem {
  id: string;
  category: string;
  title: string;
  description: string;
  longDescription: string;
  benefits: string[];
  imageUrl: string;
  badge?: string;
}

export interface PricingTier {
  capacityKw: number;
  systemType: string;
  grossPrice: number;
  subsidy: number;
  netPrice: number;
  monthlyUnitEst: string;
  spaceRequiredSqFt: string;
  annualSavingsEst: string;
  recommendedFor: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  shortDescription: string;
  detailedPoints: string[];
  timeline: string;
  iconName: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'RESIDENTIAL' | 'COMMERCIAL' | 'ROOFTOP';
  location: string;
  capacity: string;
  type: string;
  imageUrl: string;
  summary: string;
  annualGeneration?: string;
  annualSavings?: string;
  co2Offset?: string;
  paybackPeriod?: string;
  modules?: string;
  inverter?: string;
  structure?: string;
  monitoring?: string;
  subsidyInfo?: string;
  highlights?: string[];
  detailedDescription?: string;
  recommendedFor?: string;
}

export interface LeadershipMember {
  name: string;
  role: string;
  department: string;
  focus: string;
  initials: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Installation' | 'Subsidy & Billing' | 'Commercial';
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  city: string;
  propertyType: 'Residential' | 'Commercial' | 'Industrial' | 'Agricultural';
  monthlyBill: string;
  estimatedCapacity?: string;
  message: string;
}
