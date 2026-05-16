import { CanonicalProfile, ProfileEntity } from "@eve/shared/types";
import { geminiService } from "./gemini";
import { v4 as uuidv4 } from 'uuid';

export class EnrichmentService {
  async enrichProfile(manualFormInput: any): Promise<ProfileEntity> {
    // 1. Try AI enrichment
    const enrichedData = await geminiService.extractStructuredProfile(manualFormInput);

    // 2. Fallback or Normalize
    const canonicalProfile: CanonicalProfile = enrichedData || {
      name: manualFormInput.name || "Unknown",
      roles: manualFormInput.role ? [manualFormInput.role] : [],
      skills: manualFormInput.skills || [],
      company_history: [{ company: manualFormInput.company, role: manualFormInput.role, duration: "Current" }],
      education: [{ institution: manualFormInput.education, degree: "N/A", year: "N/A" }],
      summary: manualFormInput.bio || "No summary provided.",
      interests: []
    };

    // 3. Construct the full entity
    const entity: ProfileEntity = {
      id: uuidv4(),
      type: "participant",
      profile_data: canonicalProfile,
      last_updated: new Date().toISOString()
    };

    return entity;
  }
}

export const enrichmentService = new EnrichmentService();
