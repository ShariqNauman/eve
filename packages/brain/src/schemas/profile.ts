import { z } from 'zod';

export const EnrichProfileRequestSchema = z.object({
  manualFormInput: z.object({
    name: z.string(),
    role: z.string(),
    skills: z.array(z.string()),
    company: z.string(),
    education: z.string(),
    bio: z.string().optional()
  })
});

export const CanonicalProfileSchema = z.object({
  name: z.string(),
  roles: z.array(z.string()),
  skills: z.array(z.string()),
  company_history: z.array(z.any()),
  education: z.array(z.any()),
  summary: z.string(),
  interests: z.array(z.string())
});

export const ProfileEntitySchema = z.object({
  id: z.string(),
  type: z.string(),
  profile_data: CanonicalProfileSchema,
  last_updated: z.string(),
  embedding_vector: z.array(z.number()).optional()
});
