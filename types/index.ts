export interface Feature {
  icon: any;
  title: string;
  description: string;
  delay: number;
}

export interface PricingTier {
  tier: string;
  price: string;
  features: string[];
  highlighted?: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  image: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
