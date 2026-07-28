export type Patent = {
  id: number;
  title: string;
  slug: string;
  page_url: string;
  trl_score: number;
  idf: string | null;
  ip_status: string | null;
  description: string;
  keywords: string[];
  inventor_ids: number[];
};

export type Researcher = {
  id: number;
  name: string;
  person_url: string | null;
  title?: string;
  department?: string;
};

export type Company = {
  id: number;
  name: string;
  slug: string;
  category: string;
  categories: string[];
  detail_url: string;
  contact_name: string | null;
  website_url: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  intro: string;
};

export type MatchReason = {
  label: string;
  detail: string;
};

export type CompanyMatch = {
  company: Company;
  score: number;
  patent_id: number;
  reasons: MatchReason[];
};

export type PatentMatch = {
  patent: Patent;
  score: number;
  company_id: number;
  reasons: MatchReason[];
  inventors: Researcher[];
};

export type PatentListParams = {
  q?: string;
  keyword?: string;
  trl?: string;
  ip_status?: string;
};

export type CompanyListParams = {
  q?: string;
  category?: string;
};

export type ResearcherListParams = {
  q?: string;
};
