export interface TeamMemberProps {
    name: string
    role: string
    image: string
    bio: string
    email?: string
    telephone?: string
    orcid?: string
    github_url?: string
    research_interests?: string
    professional_career?: Array<{
      period: string
      position: string
    }>
    education?: Array<{
      period: string
      degree: string
    }>
  }

export interface Publication {
    title: string;
    authors: string;
    journal: string;
    volume?: string;
    issue?: string;
    pages?: string;
    date: string;
    year?: number;
    isOpenAccess?: boolean;
    isPreprint?: boolean;
    isReview?: boolean;
    doi?: string;
    pmid?: string;
    pmcid?: string;
    europePmc?: string;
  }