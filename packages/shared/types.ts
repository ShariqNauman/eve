export interface CanonicalProfile {
  name: string;
  roles: string[];
  skills: string[];
  company_history: any[];
  education: any[];
  summary: string;
  interests: string[];
}

export interface ProfileEntity {
  id: string;
  type: string;
  profile_data: CanonicalProfile;
  last_updated: string;
  embedding_vector?: number[];
}

export interface EnrichProfileRequest {
  manualFormInput: {
    name: string;
    role: string;
    skills: string[];
    company: string;
    education: string;
    bio?: string;
  };
}

export interface RecommendationRequest {
  entity_id: string;
  type: 'mentor' | 'event' | 'sponsor';
}

export interface RecommendationResult {
  id: string;
  score: number;
  explanation: string;
  confidence: 'high' | 'medium' | 'low';
}

export interface RecommendationResponse {
  results: RecommendationResult[];
}

export interface GraphData {
  nodes: any[];
  edges: any[];
}
