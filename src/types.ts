export type PageRoute = 
  | 'home'
  | 'academic-research'
  | 'business-research'
  | 'about'
  | 'insights'
  | 'contact';

export interface ServiceItem {
  id: string;
  title: string;
  category: 'academic' | 'business';
  shortDesc: string;
  detailedDesc: string;
  deliverables: string[];
  idealFor: string;
  iconName: string;
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'Academic Methodology' | 'Business Intelligence' | 'Evidence-Based Strategy' | 'Research Mentorship';
  readTime: string;
  date: string;
  author: string;
  summary: string;
  content: string[];
  keyTakeaways: string[];
}

export interface AcademicEnquiryForm {
  name: string;
  email: string;
  whatsapp: string;
  degreeLevel: 'Masters' | 'PhD' | 'DBA' | 'PostDoc' | 'Faculty/Researcher' | 'Other';
  university: string;
  researchTopic: string;
  currentStage: 'Proposal & Topic Selection' | 'Literature Review' | 'Methodology & Design' | 'Data Collection' | 'Data Analysis' | 'Thesis Structuring' | 'Pre-defense Review' | 'Journal Publication';
  supportNeeded: string[];
  message: string;
}

export interface BusinessEnquiryForm {
  name: string;
  email: string;
  whatsapp: string;
  company: string;
  role: string;
  website: string;
  researchRequirement: 'Market Sizing & Opportunity' | 'Competitor Intelligence' | 'Customer & Industry Research' | 'Startup & Pitch Evidence' | 'Strategic Research Brief' | 'Custom Intelligence';
  businessChallenge: string;
  timeline: 'Immediate (< 2 weeks)' | '1 Month' | 'Quarterly Planning' | 'Flexible / Exploratory';
  message: string;
}
