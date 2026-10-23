export type PortalMode = 'domestic' | 'international';

export interface ServiceItem {
  id: string;
  number: string;
  category: 'Hero Service' | 'Allied Service';
  title: string;
  description: string;
  tags?: string[];
}

export interface TimelineMilestone {
  yearRange: string;
  badge: string;
  title: string;
  description: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  designation: string;
  organization: string;
  endorsementType: 'ENTERPRISE CLIENT ENDORSEMENT' | 'CANDIDATE TESTIMONIAL';
  rating: number;
  quote: string;
}

export interface SdgGoal {
  goalNumber: number;
  title: string;
  description: string;
  color: string;
}
