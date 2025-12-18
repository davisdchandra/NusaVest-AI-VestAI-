
export interface Project {
  id: string;
  title: string;
  category: 'Infrastructure' | 'Technology' | 'Energy' | 'Social' | 'Environment';
  description: string;
  budget: string;
  roi: string;
  location: string;
  status: 'Open' | 'Funded' | 'Review';
  tags: string[];
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  groundingUrls?: { title: string; uri: string }[];
}

export interface InvestorProfile {
  name: string;
  riskTolerance: 'Low' | 'Medium' | 'High';
  sectors: string[];
  budgetRange: string;
}
