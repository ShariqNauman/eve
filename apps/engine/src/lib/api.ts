import { EnrichProfileRequest, ProfileEntity } from "@eve/shared/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export async function enrichProfile(data: EnrichProfileRequest): Promise<ProfileEntity> {
  const response = await fetch(`${API_BASE_URL}/enrich-profile`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to enrich profile');
  }

  return response.json();
}
